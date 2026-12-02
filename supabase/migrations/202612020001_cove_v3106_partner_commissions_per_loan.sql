-- V3.10.6: partner commission reporting, per-LOAN cap (NOT combined borrower exposure).
-- Schema and policy only. Historical Cashbook adjustments follow in migration 002.
CREATE TABLE IF NOT EXISTS public.partner_commission_rules (
 workspace_id uuid NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
 borrower_id text NOT NULL, partner_label text NOT NULL DEFAULT 'Partner',
 rate_bps integer NOT NULL CHECK(rate_bps BETWEEN 0 AND 10000),
 effective_from date NOT NULL,
 PRIMARY KEY(workspace_id,borrower_id),
 FOREIGN KEY(workspace_id,borrower_id) REFERENCES public.borrowers(workspace_id,id)
);
CREATE TABLE IF NOT EXISTS public.partner_commission_payouts (
 workspace_id uuid NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
 outflow_id text NOT NULL, loan_id text NOT NULL,
 partner_label text NOT NULL DEFAULT 'Partner',
 evidence_reference text,
 PRIMARY KEY(workspace_id,outflow_id),
 FOREIGN KEY(workspace_id,outflow_id) REFERENCES public.outflows(workspace_id,id),
 FOREIGN KEY(workspace_id,loan_id) REFERENCES public.loans(workspace_id,id)
);
CREATE TABLE IF NOT EXISTS public.partner_commission_cash_splits(
 workspace_id uuid NOT NULL REFERENCES public.workspaces(id) ON DELETE CASCADE,
 outflow_id text NOT NULL, borrower_id text NOT NULL,
 amount_cents bigint NOT NULL CHECK(amount_cents>0),
 attribution_basis text NOT NULL CHECK(length(attribution_basis) BETWEEN 12 AND 500),
 recorded_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(workspace_id,outflow_id,borrower_id),
 FOREIGN KEY(workspace_id,outflow_id) REFERENCES public.outflows(workspace_id,id),
 FOREIGN KEY(workspace_id,borrower_id) REFERENCES public.borrowers(workspace_id,id)
);
CREATE TABLE IF NOT EXISTS public.workspace_lending_policies (
 workspace_id uuid PRIMARY KEY REFERENCES public.workspaces(id) ON DELETE CASCADE,
 max_loan_principal_cents bigint NOT NULL CHECK(max_loan_principal_cents>0),
 effective_from date NOT NULL,updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.partner_commission_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_commission_payouts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partner_commission_cash_splits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workspace_lending_policies ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.partner_commission_rules,public.partner_commission_payouts,public.partner_commission_cash_splits,public.workspace_lending_policies FROM PUBLIC,anon,authenticated;
GRANT SELECT ON public.partner_commission_rules,public.partner_commission_payouts,public.partner_commission_cash_splits,public.workspace_lending_policies TO authenticated;
DROP POLICY IF EXISTS cove_commission_rules_owner_read ON public.partner_commission_rules;
CREATE POLICY cove_commission_rules_owner_read ON public.partner_commission_rules FOR SELECT TO authenticated USING(
 EXISTS(SELECT 1 FROM public.workspace_members m WHERE m.workspace_id=partner_commission_rules.workspace_id AND m.user_id=(select auth.uid()) AND m.role='owner'));
DROP POLICY IF EXISTS cove_commission_payouts_owner_read ON public.partner_commission_payouts;
CREATE POLICY cove_commission_payouts_owner_read ON public.partner_commission_payouts FOR SELECT TO authenticated USING(
 EXISTS(SELECT 1 FROM public.workspace_members m WHERE m.workspace_id=partner_commission_payouts.workspace_id AND m.user_id=(select auth.uid()) AND m.role='owner'));
DROP POLICY IF EXISTS cove_commission_splits_owner_read ON public.partner_commission_cash_splits;
CREATE POLICY cove_commission_splits_owner_read ON public.partner_commission_cash_splits FOR SELECT TO authenticated USING(
 EXISTS(SELECT 1 FROM public.workspace_members m WHERE m.workspace_id=partner_commission_cash_splits.workspace_id AND m.user_id=(select auth.uid()) AND m.role='owner'));
DROP POLICY IF EXISTS cove_lending_policy_owner_read ON public.workspace_lending_policies;
CREATE POLICY cove_lending_policy_owner_read ON public.workspace_lending_policies FOR SELECT TO authenticated USING(
 EXISTS(SELECT 1 FROM public.workspace_members m WHERE m.workspace_id=workspace_lending_policies.workspace_id AND m.user_id=(select auth.uid()) AND m.role='owner'));

CREATE OR REPLACE FUNCTION public.cove_enforce_loan_principal_cap() RETURNS trigger
LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $function$
DECLARE cap bigint; prodmax bigint;
BEGIN
 IF TG_OP='UPDATE' AND NEW.principal_cents=OLD.principal_cents AND NEW.product_id=OLD.product_id THEN RETURN NEW;END IF;
 SELECT max_loan_principal_cents INTO cap FROM public.workspace_lending_policies WHERE workspace_id=NEW.workspace_id AND effective_from<=(now() at time zone 'Asia/Manila')::date;
 IF cap IS NOT NULL AND NEW.principal_cents>cap THEN RAISE EXCEPTION 'Maximum per individual loan is % pesos',cap/100.0;END IF;
 SELECT max_per_loan_cents INTO prodmax FROM public.products WHERE workspace_id=NEW.workspace_id AND id=NEW.product_id;
 IF prodmax IS NOT NULL AND NEW.principal_cents>prodmax THEN RAISE EXCEPTION 'Selected loan product has a smaller maximum';END IF;
 RETURN NEW;
END $function$;
DROP TRIGGER IF EXISTS cove_guard_loan_principal_cap ON public.loans;
CREATE TRIGGER cove_guard_loan_principal_cap BEFORE INSERT OR UPDATE OF principal_cents,product_id ON public.loans
FOR EACH ROW EXECUTE FUNCTION public.cove_enforce_loan_principal_cap();

CREATE OR REPLACE FUNCTION public.cove_guard_application_request_cap() RETURNS trigger
LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $function$
DECLARE cap bigint;
BEGIN
 SELECT max_loan_principal_cents INTO cap FROM public.workspace_lending_policies WHERE workspace_id=NEW.workspace_id AND effective_from<=(now() at time zone 'Asia/Manila')::date;
 IF cap IS NOT NULL AND NEW.requested_amount_cents>cap THEN RAISE EXCEPTION 'Applications exceed maximum loan amount';END IF;
 RETURN NEW;
END $function$;
DROP TRIGGER IF EXISTS cove_guard_application_request_cap ON public.loan_applications;
CREATE TRIGGER cove_guard_application_request_cap BEFORE INSERT OR UPDATE OF requested_amount_cents ON public.loan_applications
FOR EACH ROW EXECUTE FUNCTION public.cove_guard_application_request_cap();

CREATE OR REPLACE FUNCTION public.cove_guard_allocated_partner_outflow() RETURNS trigger
LANGUAGE plpgsql SECURITY INVOKER SET search_path=public,pg_temp AS $function$
BEGIN
 IF EXISTS(SELECT 1 FROM public.partner_commission_cash_splits sp WHERE sp.workspace_id=OLD.workspace_id AND sp.outflow_id=OLD.id) THEN
  IF TG_OP='DELETE' THEN RAISE EXCEPTION 'Cannot delete cash transaction with historical commission split';END IF;
  IF NEW.amount_cents<>OLD.amount_cents OR NEW.occurred_on<>OLD.occurred_on OR NEW.classification<>OLD.classification THEN RAISE EXCEPTION 'Partner split exists; use audited split correction before altering source cash record';END IF;
 END IF;
 IF TG_OP='DELETE' THEN RETURN OLD;END IF;
 RETURN NEW;
END $function$;
DROP TRIGGER IF EXISTS cove_guard_partner_outflow ON public.outflows;
CREATE TRIGGER cove_guard_partner_outflow BEFORE DELETE OR UPDATE OF amount_cents,occurred_on,classification ON public.outflows
FOR EACH ROW EXECUTE FUNCTION public.cove_guard_allocated_partner_outflow();

-- New actual commission payout, authenticated OWNER-ONLY through existing cove_assert_owner.
-- Includes both loan-linked historical payouts and pooled source withdrawals in prior-paid test.
CREATE OR REPLACE FUNCTION public.cove_record_partner_commission(w uuid,v jsonb) RETURNS jsonb
LANGUAGE plpgsql SECURITY DEFINER SET search_path=public,pg_temp AS $function$
DECLARE loan_id text; ref text; reason text; loanrow public.loans%rowtype;
 amt bigint; paid_on date; today_ph date:=(now() at time zone 'Asia/Manila')::date;
 rate integer; interest bigint; prior bigint; rid text; beneficiary text;
BEGIN
 PERFORM public.cove_assert_owner(w);
 PERFORM pg_advisory_xact_lock(hashtext(w::text));
 loan_id:=trim(coalesce(v->>'loan_id',''));ref:=trim(coalesce(v->>'evidence_reference',''));reason:=trim(coalesce(v->>'reason',''));
 IF loan_id='' OR v->>'confirm_loan_id' IS DISTINCT FROM loan_id THEN RAISE EXCEPTION 'Confirm exact loan reference';END IF;
 IF length(ref)<5 OR length(ref)>160 OR length(reason)<12 OR length(reason)>500 THEN RAISE EXCEPTION 'Provide bank evidence and a detailed reason';END IF;
 IF coalesce(v->>'amount','')!~'^[0-9]{1,12}(\.[0-9]{1,2})?$' THEN RAISE EXCEPTION 'Invalid amount';END IF;
 amt:=round((v->>'amount')::numeric*100)::bigint;
 IF amt<=0 THEN RAISE EXCEPTION 'Amount must be positive';END IF;
 IF coalesce(v->>'date','')!~'^\d{4}-\d{2}-\d{2}$' THEN RAISE EXCEPTION 'Invalid payout date';END IF;
 paid_on:=(v->>'date')::date;
 IF paid_on>today_ph THEN RAISE EXCEPTION 'Future payouts not allowed';END IF;
 SELECT * INTO loanrow FROM public.loans WHERE workspace_id=w AND id=loan_id;
 IF NOT FOUND OR loanrow.release_date>paid_on THEN RAISE EXCEPTION 'Loan not eligible';END IF;
 SELECT r.rate_bps,r.partner_label INTO rate,beneficiary FROM public.partner_commission_rules r
 WHERE r.workspace_id=w AND r.borrower_id=loanrow.borrower_id AND r.effective_from<=paid_on;
 IF NOT FOUND THEN RAISE EXCEPTION 'Loan has no commission agreement';END IF;
 SELECT coalesce(sum(p.interest_cents),0) INTO interest FROM public.payments p
 JOIN public.loans l ON l.workspace_id=p.workspace_id AND l.id=p.loan_id
 WHERE l.workspace_id=w AND l.borrower_id=loanrow.borrower_id AND p.paid_on<=paid_on;
 SELECT coalesce(sum(o.amount_cents),0) INTO prior FROM public.partner_commission_payouts x
 JOIN public.outflows o ON o.workspace_id=x.workspace_id AND o.id=x.outflow_id
 JOIN public.loans l ON l.workspace_id=x.workspace_id AND l.id=x.loan_id
 WHERE x.workspace_id=w AND l.borrower_id=loanrow.borrower_id AND o.occurred_on<=paid_on;
 prior:=prior+coalesce((SELECT sum(x.amount_cents) FROM public.partner_commission_cash_splits x
 JOIN public.outflows o ON o.workspace_id=x.workspace_id AND o.id=x.outflow_id
 WHERE x.workspace_id=w AND x.borrower_id=loanrow.borrower_id AND o.occurred_on<=paid_on),0);
 IF amt>round(interest*rate/10000.0)::bigint-prior THEN RAISE EXCEPTION 'Commission already allocated or exceeds interest-backed entitlement';END IF;
 IF public.cove_cash(w,today_ph)<amt THEN RAISE EXCEPTION 'Insufficient recorded cash';END IF;
 rid:=public.cove_next_id(w,'outflows','D',6);
 INSERT INTO public.outflows(workspace_id,id,occurred_on,amount_cents,category,classification,description,notes)
 VALUES(w,rid,paid_on,amt,'Partner commission','Operating expense','Partner commission settlement',loan_id);
 INSERT INTO public.partner_commission_payouts(workspace_id,outflow_id,loan_id,partner_label,evidence_reference)
 VALUES(w,rid,loan_id,beneficiary,ref);
 INSERT INTO public.audit_log(workspace_id,actor_id,action,entity,entity_id,details)
 VALUES(w,auth.uid(),'PARTNER_COMMISSION_PAID','outflow',rid,jsonb_build_object('amount_cents',amt,'loan_id',loan_id,'reason',reason,'evidence_reference',ref));
 RETURN jsonb_build_object('ok',true,'id',rid,'cash_outflow_cents',amt);
END $function$;
REVOKE ALL ON FUNCTION public.cove_record_partner_commission(uuid,jsonb) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.cove_record_partner_commission(uuid,jsonb) TO authenticated;
