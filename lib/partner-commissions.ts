/** Read-only receipt-backed partner commission reconciliation. Cents throughout. */
type Row=Record<string,any>;
const n=(v:unknown)=>Math.round(Number(v||0));
const dt=(v:unknown)=>String(v||'').slice(0,10);
const peso=(c:number)=>Math.round(c)/100;
export function commissionReport(asOf:string, borrowers:Row[],loans:Row[],payments:Row[],outflows:Row[],rules:Row[],links:Row[],splits:Row[]){
 const persons=new Map(borrowers.map(b=>[String(b.id),String(b.name)]));
 const covered=new Map(rules.filter(r=>dt(r.effective_from)<=asOf).map(r=>[String(r.borrower_id),r]));
 const lines=new Map<string,{borrower_id:string;borrower_name:string;rate_bps:number;interest_cents:number;paid_cents:number;partner_share:number;interest_received:number;allocated:number;unmatched:number}>([...covered].map(([id,r])=>[id,{borrower_id:id,borrower_name:persons.get(id)||id,rate_bps:n(r.rate_bps),interest_cents:0,paid_cents:0,partner_share:0,interest_received:0,allocated:0,unmatched:0}]));
 const lookup=new Map(loans.map(l=>[String(l.id),l]));
 const payouts=new Map(links.map(x=>[String(x.outflow_id),x]));
 const outflowMap=new Map(outflows.filter(x=>dt(x.occurred_on)<=asOf).map(x=>[String(x.id),x]));
 const loanLines:Row[]=[];
 for(const l of loans){
  if(dt(l.release_date)>asOf)continue;
  const entry=lines.get(String(l.borrower_id));if(!entry)continue;
  const rule=covered.get(String(l.borrower_id));
  const loanPayments=payments.filter(p=>String(p.loan_id)===String(l.id)&&dt(p.paid_on)<=asOf);
  const totalPaid=loanPayments.reduce((a,p)=>a+n(p.amount_cents),0);
  const settled=n(l.payable_cents)>0&&totalPaid>=n(l.payable_cents);
  const collectedInterest=loanPayments.filter(p=>dt(p.paid_on)>=dt(rule!.effective_from)).reduce((a,p)=>a+n(p.interest_cents),0);
  // Commission becomes eligible only after the full contractual loan payable is settled.
  // Partial collections remain visible in the loan breakdown but earn no commission.
  const eligibleInterest=settled?collectedInterest:0;
  entry.interest_cents+=eligibleInterest;
  loanLines.push({loan_id:l.id,borrower_id:l.borrower_id,borrower_name:entry.borrower_name,settled,interest_received:peso(eligibleInterest),pending_interest:peso(settled?0:collectedInterest),partner_share:peso(Math.round(eligibleInterest*entry.rate_bps/10000))});
 }
 for(const [id,link] of payouts){const o=outflowMap.get(id);const loan=lookup.get(String(link.loan_id));if(!o||!loan)continue;const entry=lines.get(String(loan.borrower_id));if(entry)entry.paid_cents+=n(o.amount_cents);}
 for(const split of splits){const o=outflowMap.get(String(split.outflow_id));if(!o||o.classification!=='Owner withdrawal')continue;const entry=lines.get(String(split.borrower_id));if(entry)entry.paid_cents+=n(split.amount_cents);}
 for(const entry of lines.values()){
  const share=Math.round(entry.interest_cents*entry.rate_bps/10000);
  entry.partner_share=peso(share);entry.interest_received=peso(entry.interest_cents);entry.allocated=peso(entry.paid_cents);entry.unmatched=peso(share-entry.paid_cents);
 }
 const arr=[...lines.values()].map(({interest_cents,paid_cents,...rest})=>rest);
 const total=(key:string)=>arr.reduce((v,p)=>v+Number((p as any)[key]||0),0);
 const classify=(c:string)=>outflows.filter(o=>dt(o.occurred_on)<=asOf&&o.classification===c).reduce((a,o)=>a+n(o.amount_cents),0);
 const direct=outflows.filter(o=>dt(o.occurred_on)<=asOf&&o.classification==='Operating expense'&&o.category==='Partner commission').reduce((a,o)=>a+n(o.amount_cents),0);
 const pooled=splits.filter(s=>{const o=outflowMap.get(String(s.outflow_id));return o&&o.classification==='Owner withdrawal';}).reduce((a,s)=>a+n(s.amount_cents),0);
 const otherOp=classify('Operating expense')-direct+classify('Financing cost');
 const owners=classify('Owner withdrawal')-pooled;
 const debt=classify('Capital repayment');
 const known=direct+pooled+owners+otherOp+debt;
 const gross=outflows.filter(o=>dt(o.occurred_on)<=asOf).reduce((a,o)=>a+n(o.amount_cents),0);
 return {as_of:asOf,partner_lines:arr,loan_lines:loanLines,
 net_interest:Math.round(total('interest_received')*100)/100,partner_share:Math.round(total('partner_share')*100)/100,
 verified_payouts:Math.round(total('allocated')*100)/100,unmatched_share:Math.round(total('unmatched')*100)/100,
 cashouts:{owner_withdrawals:peso(owners),partner_commissions:peso(direct+pooled),actual_lending_expenses:peso(otherOp),capital_repayments:peso(debt),other_unclassified:peso(gross-known),total_cash_outflows:peso(gross)}};
}
