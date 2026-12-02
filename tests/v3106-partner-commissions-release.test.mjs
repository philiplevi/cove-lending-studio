import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {assetSourcePosition,buildFinancialStatements} from '../lib/financial-statements.ts';
import {commissionReport} from '../lib/partner-commissions.ts';
const original=[['D000001',25000],['D000003',150000],['D000004',100000],['D000006',20000],['D000007',50000],['D000008',25000],['D000009',5000],['D000010',150000]];
const linked=original.map(([id,c])=>({id,amount_cents:c,classification:'Operating expense',category:'Partner commission',occurred_on:'2026-04-01'}));
const bulk=[['D000011',705000],['D000012',370000],['D000013',1645000],['D000014',400000],['D000016',50000]].map(([id,c])=>({id,amount_cents:c,classification:'Owner withdrawal',category:'Withdrawal',occurred_on:'2026-10-06'}));
const splits=[['D000011','C001',705000],['D000012','C001',370000],['D000014','C001',400000],['D000013','C001',273477],['D000013','C004',40000]].map(([outflow_id,borrower_id,amount_cents])=>({outflow_id,borrower_id,amount_cents}));
const outflows=[...linked,...bulk,{id:'D000005',amount_cents:1000000,classification:'Capital repayment',category:'Capital Infusion Cancellation'},{id:'D000002',amount_cents:30000,classification:'Financing cost'},{id:'D000015',amount_cents:70000,classification:'Financing cost'}];
const snap={as_of:'2026-12-02',summary:{interest_collected:48300.15,portfolio_assets:67350.15,cash:67350.15,collections:0,net_releases:0,principal_outstanding:0},outflows,partner_commission_cash_splits:splits,capital:[{source_type:'Personal',amount_cents:5200000},{source_type:'Loan',amount_cents:1500000}],funding_conversions:[]};
test('Historical Cashbook amounts remain exactly 47,950 and split into four categories',()=>{
 const p=assetSourcePosition(snap);
 assert.equal(outflows.reduce((s,x)=>s+x.amount_cents,0),4795000);
 assert.equal(p.owner_draws,13815.23);assert.equal(p.partner_commissions_paid,23134.77);
 assert.equal(p.financing_costs,1000);assert.equal(p.external_repayments,10000);
 assert.equal(p.net_owner_capital,38184.77);assert.equal(p.reconciliation_balance,0);
});
test('A commission split does not create a duplicate cash flow',()=>{
 const empty={...snap,outflows:[],capital:[],partner_commission_cash_splits:[],summary:{...snap.summary,portfolio_assets:0,cash:0,interest_collected:0}};
 const f=buildFinancialStatements(empty,snap);
 assert.equal(f.metrics.owner_net,38184.77);
 assert.ok(f.cash_flow.some(x=>x.label==='Partner commissions paid'&&x.amount===-23134.77));
 assert.ok(f.cash_flow.some(x=>x.label==='Owner withdrawals / distributions'&&x.amount===-13815.23));
});
test('Receipt-backed partner share nets reversals, includes linked and pooled payouts',()=>{
 const people=[{id:'C001',name:'Joan Arlalejo'},{id:'C004',name:'Keanah Dumago'}];
 const loans=[{id:'L1',borrower_id:'C001',release_date:'2025-01-01'},{id:'L2',borrower_id:'C004',release_date:'2025-01-01'}];
 const payments=[{loan_id:'L1',interest_cents:4496953,paid_on:'2026-12-02'},{loan_id:'L2',interest_cents:130000,paid_on:'2026-12-02'}];
 const links=original.map(([outflow_id],i)=>({outflow_id,loan_id:[3,6].includes(i)?'L2':'L1'}));
 const rules=[{borrower_id:'C001',rate_bps:5000,effective_from:'2025-01-01'},{borrower_id:'C004',rate_bps:5000,effective_from:'2025-01-01'}];
 const r=commissionReport('2026-12-02',people,loans,payments,outflows,rules,links,splits);
 assert.equal(r.partner_share,23134.77);assert.equal(r.verified_payouts,23134.77);assert.equal(r.unmatched_share,0);
 assert.equal(r.cashouts.total_cash_outflows,47950);
});
test('SQL enforces 20k per individual loan without aggregate borrower limit',()=>{
 const schema=readFileSync(new URL('../supabase/migrations/202612020001_cove_v3106_partner_commissions_per_loan.sql',import.meta.url),'utf8');
 assert.match(schema,/max_loan_principal_cents/);
 assert.match(schema,/NEW.principal_cents>cap/);
 assert.doesNotMatch(schema,/exposure\+fresh_balance/);
 assert.match(schema,/prior:=prior\+coalesce/);
});
