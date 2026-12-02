import {NextRequest,NextResponse} from 'next/server';
import {createClient} from '@/lib/supabase';
import {commissionReport} from '@/lib/partner-commissions';
export const dynamic='force-dynamic';export const runtime='nodejs';
const reply=(x:unknown,status=200)=>NextResponse.json(x,{status,headers:{'Cache-Control':'private, no-store'}});
function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());}
async function member(){
 const db=await createClient();const {data:{user}}=await db.auth.getUser();
 if(!user)throw Error('Sign in required');
 const {data:m,error}=await db.from('workspace_members').select('workspace_id,role').eq('user_id',user.id).limit(1).maybeSingle();
 if(error||!m||m.role!=='owner')throw Error('Owner access required');
 return {db,w:m.workspace_id};
}
const names=['borrowers','loans','payments','outflows','partner_commission_rules','partner_commission_payouts','partner_commission_cash_splits'] as const;
export async function GET(request:NextRequest){
 try{
  const asOf=request.nextUrl.searchParams.get('as_of')||today();
  if(!/^\d{4}-\d{2}-\d{2}$/.test(asOf)||asOf>today()||Number.isNaN(Date.parse(asOf)))return reply({error:'Invalid as-of date'},400);
  const {db,w}=await member();
  const data=await Promise.all(names.map(async table=>{
    const {data,error}=await db.from(table).select('*').eq('workspace_id',w).limit(10000);
    if(error)throw Error(error.message);if((data||[]).length===10000)throw Error('Reporting capacity reached');
    return data||[];
  }));
  return reply(commissionReport(asOf,data[0],data[1],data[2],data[3],data[4],data[5],data[6]));
 }catch(e){return reply({error:e instanceof Error?e.message:'Unable to load commission summary'},500)}
}
export async function POST(request:NextRequest){
 try{
  if(request.headers.get('x-cove-request')!=='1'||request.headers.get('content-type')?.split(';')[0]!=='application/json')return reply({error:'Invalid request'},403);
  if(request.headers.get('origin')&&request.headers.get('origin')!==request.nextUrl.origin)return reply({error:'Invalid origin'},403);
  const {db,w}=await member();const body=await request.json();
  if(!body||typeof body.values!=='object'||Array.isArray(body.values))return reply({error:'Invalid payload'},400);
  const {data,error}=await db.rpc('cove_record_partner_commission',{w,v:body.values});
  if(error)return reply({error:error.message},422);
  return reply(data,201);
 }catch(e){return reply({error:e instanceof Error?e.message:'Unable to record payout'},500)}
}
