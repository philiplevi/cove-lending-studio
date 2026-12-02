import type {SupabaseClient} from '@supabase/supabase-js';
import type {LedgerDataset} from './ledger';

async function selectAll(client:SupabaseClient,table:string,workspace:string,limit=10000){
  const rows:Record<string,unknown>[]=[];
  for(let offset=0;offset<limit;offset+=1000){
    const query=client.from(table).select('*').eq('workspace_id',workspace);
    // Some V3.10.6 tables use composite primary keys and have no `id` column.
    // Sorting them by `id` causes PostgREST to reject the entire state request.
    const orderKey=table==='legacy_baselines'||table==='workspace_lending_policies'?'workspace_id':table==='loan_voids'?'loan_id':table==='partner_commission_cash_splits'?'outflow_id':'id';
    const sorted=table==='installments'?query.order('loan_id').order('installment_no'):table==='partner_commission_cash_splits'?query.order('outflow_id').order('borrower_id'):query.order(orderKey);
    const {data,error}=await sorted.range(offset,offset+999);
    if(error){
      // V3.8 tables are additive. Keep existing ledger views available if deployment precedes migration.
      if(['funding_conversions','cashbook_corrections','workspace_lending_policies','partner_commission_cash_splits'].includes(table)&&(/PGRST205|42P01/.test(String(error.code||''))||/schema cache|does not exist/i.test(error.message)))return [];
      throw Error('500|Could not load '+table+': '+error.message);
    }
    rows.push(...(data||[])); if(!data||data.length<1000) return rows;
  }
  throw Error('422|Portfolio exceeds current client projection capacity. Upgrade to paginated SQL reporting.');
}
export async function fullDataset(ctx:{client:SupabaseClient; workspace:string}){
  const {client,workspace}=ctx;
  const names=['borrowers','products','loans','installments','payments','capital','outflows','audit_log','legacy_baselines','loan_voids','loan_extensions','loan_corrections','cash_accounts','cash_allocations','account_reconciliations','collection_followups','servicing_notes','funding_conversions','cashbook_corrections','workspace_lending_policies','partner_commission_cash_splits'] as const;
  const arrays=await Promise.all(names.map(name=>selectAll(client,name,workspace,name==='audit_log'?1000:10000)));
  const out:Record<string,Record<string,unknown>[]>={};names.forEach((key,i)=>out[key]=arrays[i]);
  return {...out,baseline:out.legacy_baselines?.[0]||null} as unknown as LedgerDataset;
}
