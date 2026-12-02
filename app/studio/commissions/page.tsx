'use client';
import {useEffect,useState} from 'react';
import './commissions.css';
type Line={borrower_id:string;borrower_name:string;rate_bps:number;interest_received:number;partner_share:number;allocated:number;unmatched:number};
type R={as_of:string;partner_lines:Line[];loan_lines:Array<{loan_id:string;borrower_name:string;borrower_id:string;settled:boolean;interest_received:number;pending_interest:number;partner_share:number}>;net_interest:number;partner_share:number;verified_payouts:number;unmatched_share:number;cashouts:{owner_withdrawals:number;partner_commissions:number;actual_lending_expenses:number;capital_repayments:number;other_unclassified:number;total_cash_outflows:number}};
const money=(x:number)=>new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',minimumFractionDigits:2,maximumFractionDigits:2}).format(x).replace('PHP','₱');
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export default function PartnerCommissions(){
 const [asOf,setAsOf]=useState(today());const [data,setData]=useState<R|null>(null);
 const [error,setError]=useState('');const [open,setOpen]=useState(false);const [busy,setBusy]=useState(false);
 const [details,setDetails]=useState(false);
 async function load(date:string){setError('');try{const res=await fetch('/api/commissions?as_of='+encodeURIComponent(date),{cache:'no-store',credentials:'same-origin'});const body=await res.json();if(!res.ok)throw Error(body.error||'Unable to load');setData(body);}catch(e){setError(e instanceof Error?e.message:'Request failed');}}
 useEffect(()=>{void load(asOf)},[asOf]);
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setBusy(true);setError('');
  try{const form=e.currentTarget;const values=Object.fromEntries(new FormData(form));const res=await fetch('/api/commissions',{method:'POST',headers:{'Content-Type':'application/json','x-cove-request':'1'},body:JSON.stringify({values})});const result=await res.json();if(!res.ok)throw Error(result.error||'Payout was not recorded');setOpen(false);await load(asOf);}catch(e){setError(e instanceof Error?e.message:'Failed to record payout');}finally{setBusy(false);}
 }
 return <main className="cp-shell"><header className="cp-header"><div><a href="/studio">← Cove Studio</a><p className="cp-eyebrow">CASH MANAGEMENT</p><h1>Partner commissions</h1><p>Commission earned only when each covered loan is fully settled</p></div><label>As of <input type="date" value={asOf} max={today()} onChange={e=>setAsOf(e.target.value)}/></label></header>
 {error&&<div className="cp-alert">{error}</div>}
 {!data?<p>Loading authorized workspace records…</p>:<>
 <section className="cp-grid">
 <div className="cp-tile"><span>Your withdrawals</span><strong>{money(data.cashouts.owner_withdrawals)}</strong></div>
 <div className="cp-tile"><span>Partner commissions paid</span><strong>{money(data.cashouts.partner_commissions)}</strong></div>
 <div className="cp-tile"><span>Actual lending expenses</span><strong>{money(data.cashouts.actual_lending_expenses)}</strong></div>
 <div className="cp-tile"><span>Borrowed capital repaid</span><strong>{money(data.cashouts.capital_repayments)}</strong></div>
 </section>
 <section className="cp-panel"><div className="cp-head"><div><h2>Commission allocation</h2><p>50% of net interest collected on fully settled loans only</p></div><button type="button" onClick={()=>setOpen(v=>!v)}>{open?'Close':'Record verified payment'}</button></div>
 <p>Interest from settled loans: <b>{money(data.net_interest)}</b> · Partner entitlement: <b>{money(data.partner_share)}</b> · Assigned payouts: <b>{money(data.verified_payouts)}</b> · Unmatched: <b>{money(data.unmatched_share)}</b></p>
 <div className="cp-scroll"><table><thead><tr><th>Borrower</th><th>Settled-loan interest</th><th>Partner 50%</th><th>Allocated cash-outs</th><th>Unmatched</th></tr></thead><tbody>{data.partner_lines.map(r=><tr key={r.borrower_id}><td>{r.borrower_name}</td><td>{money(r.interest_received)}</td><td>{money(r.partner_share)}</td><td>{money(r.allocated)}</td><td>{money(r.unmatched)}</td></tr>)}</tbody></table></div>
 <p className="cp-fine">Retrospective bulk allocations are owner-directed and remain linked to the original Cashbook entries; no additional cash was posted. They are not independently bank-verified.</p>
 {open&&<form onSubmit={submit} className="cp-form"><label>Source loan<select name="loan_id" required>{data.loan_lines.filter(l=>l.settled&&l.partner_share>0&&data.partner_lines.some(p=>p.borrower_id===l.borrower_id&&p.unmatched>0)).map(l=><option key={l.loan_id} value={l.loan_id}>{l.borrower_name} — {l.loan_id}</option>)}</select></label><label>Amount<input name="amount" type="number" min="0.01" step="0.01" required/></label><label>Payout date<input name="date" type="date" max={today()} defaultValue={today()} required/></label><label>Bank/transfer reference<input name="evidence_reference" minLength={5} required/></label><label className="cp-wide">Reason<input name="reason" required minLength={12} maxLength={500}/></label><label>Confirm exact loan ID<input name="confirm_loan_id" required/></label><button type="submit" disabled={busy}>{busy?'Posting…':'Post actual cash outflow'}</button><small>Only record an actual additional payout; do not enter historical payouts again.</small></form>}
 </section>
 <section className="cp-panel"><div className="cp-head"><h2>Linked loans</h2><button type="button" onClick={()=>setDetails(v=>!v)}>{details?'Hide':'Show'} loan breakdown</button></div>{details&&<div className="cp-scroll"><table><thead><tr><th>Loan</th><th>Borrower</th><th>Status</th><th>Eligible interest</th><th>Pending interest</th><th>50% share</th></tr></thead><tbody>{data.loan_lines.filter(l=>l.interest_received||l.pending_interest||l.partner_share).map(l=><tr key={l.loan_id}><td>{l.loan_id}</td><td>{l.borrower_name}</td><td>{l.settled?'Settled':'Unsettled'}</td><td>{money(l.interest_received)}</td><td>{money(l.pending_interest)}</td><td>{money(l.partner_share)}</td></tr>)}</tbody></table></div>}</section>
 <section className="cp-panel"><h2>Policy: ₱20,000 maximum per individual loan</h2><p>Applies to each new loan, not the combined outstanding balance of a borrower. Product-specific smaller limits remain in force. Existing historical contracts are unchanged.</p><p className="cp-fine">All cash-out categories sum to {money(data.cashouts.total_cash_outflows)}; borrowed principal repayments are financing movements, not lending expenses.</p></section>
 </>}
 </main>;
}
