-- V3.10.6 owner-directed historical reclassification; no new cash or receipt postings.
-- Run after setup migration. Guards exact 2026-12-02 review totals; not repeatable.
DO $reclass$
DECLARE w uuid; own uuid; x record; prior_row jsonb; new_row jsonb;
 joan_interest bigint; keanah_interest bigint; n int; gross bigint;
 BEGIN
 SELECT b.workspace_id INTO STRICT w FROM public.borrowers b WHERE b.id='C001' AND b.name='Joan Arlalejo'
  AND EXISTS(SELECT 1 FROM public.borrowers kk WHERE kk.workspace_id=b.workspace_id AND kk.id='C004' AND kk.name='Keanah Dumago');
 PERFORM pg_advisory_xact_lock(hashtext(w::text));
 SELECT user_id INTO own FROM public.workspace_members WHERE workspace_id=w AND role='owner' ORDER BY user_id LIMIT 1;
 IF own IS NULL THEN RAISE EXCEPTION 'Workspace owner not found';END IF;
 IF EXISTS(SELECT 1 FROM public.partner_commission_cash_splits WHERE workspace_id=w)
  OR EXISTS(SELECT 1 FROM public.partner_commission_payouts WHERE workspace_id=w) THEN RAISE EXCEPTION 'Historical partner allocation already installed';END IF;
 SELECT coalesce(sum(p.interest_cents),0) INTO joan_interest FROM public.payments p JOIN public.loans l
 ON l.workspace_id=p.workspace_id AND l.id=p.loan_id WHERE p.workspace_id=w AND l.borrower_id='C001' AND p.paid_on<='2026-12-02';
 SELECT coalesce(sum(p.interest_cents),0) INTO keanah_interest FROM public.payments p JOIN public.loans l
 ON l.workspace_id=p.workspace_id AND l.id=p.loan_id WHERE p.workspace_id=w AND l.borrower_id='C004' AND p.paid_on<='2026-12-02';
 IF joan_interest<>4496953 OR keanah_interest<>130000 THEN RAISE EXCEPTION 'Interest changed since the reviewed allocation; recalculate before applying';END IF;
 SELECT count(*) INTO n FROM public.products WHERE workspace_id=w AND id IN('LT01','LT02') AND name IN('Regular Loan A','Regular Loan B') AND max_per_loan_cents=1000000;
 IF n<>2 THEN RAISE EXCEPTION 'Regular products have changed since the preflight';END IF;
 -- Confirm original eight partner-linked Cashbook references and four pooled withdrawals.
 FOR x IN SELECT * FROM (VALUES
  ('D000001','LN0005',25000::bigint),
  ('D000003','LN0003',150000::bigint),
  ('D000004','LN0007',100000::bigint),
  ('D000006','LN0009',20000::bigint),
  ('D000007','LN0010',50000::bigint),
  ('D000008','LN0014',25000::bigint),
  ('D000009','LN0015',5000::bigint),
  ('D000010','LN0013',150000::bigint)
 ) a(id,loan_id,expected_cents) LOOP
  IF NOT EXISTS(SELECT 1 FROM public.outflows o JOIN public.loans l ON l.workspace_id=o.workspace_id AND l.id=x.loan_id
   WHERE o.workspace_id=w AND o.id=x.id AND o.classification='Owner withdrawal' AND o.category='Withdrawal'
   AND o.notes=x.loan_id AND o.amount_cents=x.expected_cents AND l.borrower_id IN('C001','C004'))
   OR EXISTS(SELECT 1 FROM public.cashbook_corrections c WHERE c.workspace_id=w AND c.entry_kind='outflow' AND c.entry_id=x.id)
  THEN RAISE EXCEPTION 'Outflow source % changed since review',x.id;END IF;
 END LOOP;
 FOR x IN SELECT * FROM (VALUES
 ('D000011',705000::bigint,'Other Inactive Loans as of July 17'),
 ('D000012',370000::bigint,'Other Inactive Loans as of Oct 6'),
 ('D000014',400000::bigint,'Other Inactive Loans as of Oct 16'),
 ('D000013',1645000::bigint,'Restart. For Payment')
 ) a(id,expected_cents,expected_note) LOOP
  IF NOT EXISTS(SELECT 1 FROM public.outflows o WHERE o.workspace_id=w AND o.id=x.id
   AND o.classification='Owner withdrawal' AND o.category='Withdrawal' AND o.notes=x.expected_note AND o.amount_cents=x.expected_cents)
   OR EXISTS(SELECT 1 FROM public.cashbook_corrections c WHERE c.workspace_id=w AND c.entry_kind='outflow' AND c.entry_id=x.id)
  THEN RAISE EXCEPTION 'Bulk source % changed since review',x.id;END IF;
 END LOOP;
 INSERT INTO public.workspace_lending_policies(workspace_id,max_loan_principal_cents,effective_from)
 VALUES(w,2000000,'2026-12-02')
 ON CONFLICT(workspace_id) DO UPDATE SET max_loan_principal_cents=excluded.max_loan_principal_cents,effective_from=excluded.effective_from,updated_at=now();
 UPDATE public.products SET max_per_loan_cents=2000000 WHERE workspace_id=w AND id IN('LT01','LT02') AND max_per_loan_cents=1000000;
 GET DIAGNOSTICS n=ROW_COUNT;
 IF n<>2 THEN RAISE EXCEPTION 'Product limit update changed unexpectedly';END IF;
 INSERT INTO public.partner_commission_rules(workspace_id,borrower_id,partner_label,rate_bps,effective_from)
 VALUES(w,'C001','Partner',5000,'2025-01-01'),(w,'C004','Partner',5000,'2025-01-01');
 FOR x IN SELECT * FROM (VALUES
  ('D000001','LN0005'),('D000003','LN0003'),('D000004','LN0007'),('D000006','LN0009'),
  ('D000007','LN0010'),('D000008','LN0014'),('D000009','LN0015'),('D000010','LN0013')
 ) a(outflow_id,loan_id) LOOP
  SELECT to_jsonb(o) INTO prior_row FROM public.outflows o WHERE o.workspace_id=w AND o.id=x.outflow_id FOR UPDATE;
  UPDATE public.outflows SET classification='Operating expense',category='Partner commission',
  description='Partner commission · '||(SELECT b.name FROM public.loans l JOIN public.borrowers b ON b.workspace_id=l.workspace_id AND b.id=l.borrower_id WHERE l.workspace_id=w AND l.id=x.loan_id)
  WHERE workspace_id=w AND id=x.outflow_id;
  SELECT to_jsonb(o) INTO new_row FROM public.outflows o WHERE o.workspace_id=w AND o.id=x.outflow_id;
  INSERT INTO public.cashbook_corrections(workspace_id,entry_kind,entry_id,previous_values,corrected_values,reason,corrected_by)
  VALUES(w,'outflow',x.outflow_id,prior_row,new_row,'Owner-approved historical commission compensation; same cash amount and original loan reference',own);
  INSERT INTO public.partner_commission_payouts(workspace_id,outflow_id,loan_id,partner_label,evidence_reference)
  VALUES(w,x.outflow_id,x.loan_id,'Partner','Owner-approved 2026-12-02');
  INSERT INTO public.audit_log(workspace_id,actor_id,action,entity,entity_id,details)
  VALUES(w,own,'PARTNER_COMMISSION_RECLASSIFIED','outflow',x.outflow_id,
  jsonb_build_object('before',prior_row,'after',new_row,'loan_id',x.loan_id,'cash_change_cents',0,'basis','owner historical attribution'));
 END LOOP;
 -- Split four existing outflow rows without rewriting amounts, dates, IDs or notes.
 INSERT INTO public.partner_commission_cash_splits(workspace_id,outflow_id,borrower_id,amount_cents,attribution_basis)
 VALUES(w,'D000011','C001',705000,'Owner directed allocation from bulk inactive loan withdrawal'),
       (w,'D000012','C001',370000,'Owner directed allocation from bulk inactive loan withdrawal'),
       (w,'D000014','C001',400000,'Owner directed allocation from bulk inactive loan withdrawal'),
       (w,'D000013','C001',273477,'Owner directed partial allocation of mixed withdrawal to Joan'),
       (w,'D000013','C004',40000,'Owner directed partial allocation of mixed withdrawal to Keanah');
 IF (SELECT sum(amount_cents) FROM public.partner_commission_cash_splits WHERE workspace_id=w)<>1788477 THEN RAISE EXCEPTION 'Split total mismatch'; END IF;
 FOR x IN SELECT o.id,o.amount_cents,coalesce(sum(sp.amount_cents),0) commission_cents
 FROM public.outflows o JOIN public.partner_commission_cash_splits sp ON sp.workspace_id=o.workspace_id AND sp.outflow_id=o.id
 WHERE o.workspace_id=w GROUP BY o.id,o.amount_cents LOOP
   IF x.commission_cents>x.amount_cents THEN RAISE EXCEPTION 'Commission exceeds source outflow';END IF;
   INSERT INTO public.audit_log(workspace_id,actor_id,action,entity,entity_id,details)
   VALUES(w,own,'PARTNER_COMMISSION_CASH_SPLIT','outflow',x.id,
   jsonb_build_object('original_outflow_cents',x.amount_cents,'partner_commission_cents',x.commission_cents,
   'personal_withdrawal_cents',x.amount_cents-x.commission_cents,'source_cash_change_cents',0,
   'basis','Owner-directed retrospective allocation; recipient not independently bank-verified'));
 END LOOP;
 IF (SELECT sum(o.amount_cents) FROM public.outflows o WHERE o.workspace_id=w)<>4795000 THEN RAISE EXCEPTION 'Gross Cashbook no longer matches recorded baseline';END IF;
 IF (SELECT sum(o.amount_cents) FROM public.outflows o WHERE o.workspace_id=w AND o.classification='Owner withdrawal')-
    (SELECT sum(s.amount_cents) FROM public.partner_commission_cash_splits s WHERE s.workspace_id=w)<>1381523 THEN RAISE EXCEPTION 'Owner withdrawal residual mismatch';END IF;
 IF (SELECT sum(o.amount_cents) FROM public.outflows o WHERE o.workspace_id=w AND o.category='Partner commission' AND o.classification='Operating expense')+
    (SELECT sum(s.amount_cents) FROM public.partner_commission_cash_splits s WHERE s.workspace_id=w)<>2313477 THEN RAISE EXCEPTION 'Commission payout total mismatch';END IF;
 IF (SELECT count(*) FROM public.partner_commission_payouts WHERE workspace_id=w)<>8 THEN RAISE EXCEPTION 'Original eight partner records missing';END IF;
END $reclass$;
