/* Cove Lending Studio Cloud — private authenticated Next.js API with Supabase financial ledger. */
const ICONS={
'layout-dashboard':'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
'layers':'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
'users':'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
'arrow-left-right':'<path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/>',
'chart-no-axes-combined':'<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
'shield-check':'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
'chevrons-up-down':'<path d="m7 10 5-5 5 5m-10 4 5 5 5-5"/>',
'lock-keyhole':'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/>',
'refresh-cw':'<path d="M20 11a8 8 0 0 0-14-5L4 8m0-5v5h5M4 13a8 8 0 0 0 14 5l2-2m0 5v-5h-5"/>',
'menu':'<path d="M4 6h16M4 12h16M4 18h16"/>',
'calendar-days':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
'plus':'<path d="M12 5v14M5 12h14"/>',
'arrow-up-right':'<path d="M7 17 17 7M7 7h10v10"/>',
'arrow-down-left':'<path d="M17 7 7 17M17 17H7V7"/>',
'wallet':'<path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v13a3 3 0 0 0 3 3h16V7ZM2 7h19"/><path d="M16 14h3"/>',
'piggy-bank':'<path d="M19 5a5 5 0 0 0-2.5.7A8 8 0 0 0 4 11H2v5h3l2 4h3l1-2h4l1 2h3l1-4a8 8 0 0 0 1-4V9h-2V5Z"/><path d="M9 9h.01"/>',
'hand-coins':'<path d="M8 14h.01M2 12v6h5l4 2 9-4a2 2 0 0 0-2-3l-6 2"/><path d="M2 12h5l4 2h4a2 2 0 0 0 0-4h-5l-3-2H2M17 6a3 3 0 1 0-3-3"/>',
'activity':'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
'arrow-right':'<path d="M5 12h14m-6-6 6 6-6 6"/>',
'banknote':'<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/>',
'alert-triangle':'<path d="m10.3 3.4-8.4 14A2 2 0 0 0 3.6 20h16.8a2 2 0 0 0 1.7-2.6l-8.4-14a2 2 0 0 0-3.4 0ZM12 9v4m0 4h.01"/>',
'check-circle-2':'<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
'circle-help':'<circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 1 1 4.4 1.6c-1 1-1.9 1.3-1.9 3M12 17h.01"/>',
'info':'<circle cx="12" cy="12" r="10"/><path d="M12 11v5m0-8h.01"/>',
'download':'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
'filter':'<path d="M4 7h16M7 12h10m-7 5h4"/>',
'search':'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
'x':'<path d="M18 6 6 18M6 6l12 12"/>',
'file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
'landmark':'<path d="m3 10 9-7 9 7M3 10h18M5 10v9m5-9v9m5-9v9m4-9v9M2 21h20"/>',
'credit-card':'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 10h20"/>',
'edit-3':'<path d="m13 5 6 6M3 21l4.5-1 12-12a2 2 0 0 0-4-4l-12 12L3 21Z"/>',
'circle-dollar-sign':'<circle cx="12" cy="12" r="10"/><path d="M12 6v12M16 9a4 4 0 0 0-4-2c-2 0-4 1-4 3s2 2 4 2 4 0 4 3-2 3-4 3a4 4 0 0 1-4-2"/>',
'bar-chart-3':'<path d="M3 3v18h18M7 17v-6m5 6V7m5 10V4"/>',
'eye':'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
'bell':'<path d="M15 17H5a2 2 0 0 1-2-2c0-1.4.7-2.6 1.8-3.3V9a5.2 5.2 0 1 1 10.4 0v2.7c1.1.7 1.8 1.9 1.8 3.3a2 2 0 0 1-2 2Z"/><path d="M9 20a2 2 0 0 0 4 0"/>',
'moon':'<path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z"/>',
'sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/>'};
const icon=(name,extra='')=>`<svg ${extra} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]||ICONS.info}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)});
/* V3.10.4: light-first appearance with an optional persisted Nocturne mode.
   A missing or blocked localStorage does not prevent the dashboard from loading. */
(function initCoveAppearance(){
  const shell=document.getElementById('cove-shell');
  const control=document.getElementById('theme-toggle');
  if(!shell||!control||!shell.dataset||typeof control.setAttribute!=='function'||typeof control.addEventListener!=='function')return;
  function applyTheme(mode,persist){
    const theme=mode==='dark'?'dark':'light';
    shell.dataset.coveTheme=theme;
    const next=theme==='light'?'dark':'light';
    const label=`Switch to ${next} theme`;
    control.setAttribute('aria-label',label);
    control.setAttribute('title',label);
    control.setAttribute('aria-pressed',String(theme==='dark'));
    const drawing=typeof control.querySelector==='function'?control.querySelector('[data-icon]'):null;
    if(drawing){drawing.dataset.icon=theme==='light'?'moon':'sun';drawing.innerHTML=icon(drawing.dataset.icon)}
    if(persist){try{window.localStorage.setItem('cove-appearance',theme)}catch{}}
  }
  let saved='light';
  try{saved=window.localStorage.getItem('cove-appearance')||'light'}catch{}
  applyTheme(saved,false);
  control.addEventListener('click',()=>applyTheme(shell.dataset.coveTheme==='light'?'dark':'light',true));
})();

const esc=(value)=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PHP=new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',minimumFractionDigits:0,maximumFractionDigits:2});
const fmt=n=>PHP.format(Number(n||0)).replace('PHP','₱');
// Display only: dashboard KPIs use rounded pesos; transactions and reports retain cents.
const PHP_DASHBOARD=new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',minimumFractionDigits:0,maximumFractionDigits:0});
const fmtDashboard=n=>PHP_DASHBOARD.format(Number(n||0)).replace('PHP','₱');
const nfmt=n=>new Intl.NumberFormat('en-PH',{maximumFractionDigits:2}).format(Number(n||0));
const short=(str)=>str?new Date(str+'T12:00:00').toLocaleDateString('en-PH',{month:'short',day:'numeric',year:'numeric'}):'—';
const monthLabel=(s)=>new Date(s+'-02T12:00:00').toLocaleDateString('en-US',{month:'short'});
const daysBetween=(from,to)=>Math.round((Date.parse(to+'T12:00:00Z')-Date.parse(from+'T12:00:00Z'))/86400000);
const initials=s=>String(s||'').split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
const today=()=>{let d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const initialPage=typeof location==='undefined'?'':location.hash.slice(1);
const UI={page:['dashboard','loans','borrowers','collections','transactions','schedule','reports','controls'].includes(initialPage)?initialPage:'dashboard',data:null,asof:today(),filter:'All',query:'',cashFilter:'All',collectionFilter:'All',scheduleFilter:'Next 7 days',scheduleSearch:'',chartRange:12,assetRange:'all',interestChartMode:'received',loanId:null};
const main=document.getElementById('main');
const modRoot=document.getElementById('modal-root');
const drawRoot=document.getElementById('drawer-root');
function toast(message,error=false){let el=document.createElement('div');el.className='toast'+(error?' error':'');el.textContent=message;document.getElementById('toast-root').appendChild(el);setTimeout(()=>el.remove(),4500)}
async function load(refresh=false){try{let response=await fetch('/api/state?as_of='+encodeURIComponent(UI.asof));let json=await response.json();if(!response.ok)throw new Error(json.error||'Unable to read records');UI.data=json;render();if(refresh)toast('Portfolio is up to date')}catch(e){main.innerHTML=`<div class="empty">Unable to load your data: ${esc(e.message)}</div>`;toast(e.message,true)}}
async function post(path,payload){let r=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json','X-Cove-Request':'1'},body:JSON.stringify(payload)});let result=await r.json();if(!r.ok)throw new Error(result.error||'Unable to save');return result}
function navigate(page){if(!['dashboard','loans','borrowers','collections','transactions','schedule','reports','controls'].includes(page))return;UI.page=page;UI.query='';UI.filter='All';document.querySelector('.sidebar').classList.remove('open');document.getElementById('sidebar-scrim')?.classList.remove('open');document.getElementById('mobile-menu')?.setAttribute('aria-expanded','false');render();window.scrollTo({top:0,behavior:'smooth'})}
const HEADINGS={dashboard:'Dashboard',loans:'Loans',borrowers:'Borrowers',collections:'Collections',transactions:'Cashbook',schedule:'Collection planner',reports:'Insights & reports',controls:'Reconciliation'};
function pageHeader(kicker,title,desc='',action=''){return `<section class="page-head"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1>${desc?`<p>${desc}</p>`:''}</div><div class="page-actions">${action}</div></section>`}
const dateControl=()=>`<label class="asof" title="View portfolio as of selected date">${icon('calendar-days')}<input type="date" id="date-asof" value="${UI.asof}" max="${today()}" aria-label="Portfolio as-of date"></label>`;
const actionButton=(title,mode,cls='primary',ic='plus')=>`<button class="btn ${cls}" data-modal="${mode}">${icon(ic)} ${title}</button>`;
function kpi(label,value,ic,foot,footStrong=''){return `<div class="kpi"><div class="kpi-top"><span>${label}</span><span class="kpi-icon">${icon(ic)}</span></div><div class="kpi-value">${value}</div><div class="kpi-foot">${footStrong?`<strong>${footStrong}</strong>`:''}${foot}</div></div>`}
function badge(status){let type=(status==='Settled'||status==='Voided'||status==='Cancelled')?'gray':status==='Overdue'?'red':status==='Reversed'?'warn':'';return `<span class="badge ${type}">${esc(status)}</span>`}
const panelTitle=(title,description,action='')=>`<div class="panel-head"><div><h3>${title}</h3><p>${description}</p></div>${action}</div>`;
function chartSVG(months){
  const data=months.slice(-UI.chartRange), w=760,h=260,top=18,left=45,right=15,bottom=37,inner=w-left-right,scaleH=h-top-bottom;
  if(!data.length)return `<div class="empty">Add a loan or payment to start seeing monthly performance.</div>`;
  const high=Math.max(...data.flatMap(x=>[x.collections,x.releases]),1)*1.18;
  const grid=[0,.25,.5,.75,1].map(t=>{let y=top+scaleH*(1-t);return `<line class="subtle-line" x1="${left}" y1="${y}" x2="${w-right}" y2="${y}"/><text class="axis-label" x="${left-9}" y="${y+4}" text-anchor="end">${high*t>=1000?Math.round(high*t/1000)+'k':Math.round(high*t)}</text>`}).join('');
  const gap=inner/data.length;
  const bars=data.map((x,i)=>{let center=left+gap*(i+.5),rw=Math.min(17,gap*.27),v1=x.releases/high*scaleH,v2=x.collections/high*scaleH;return `<g><rect x="${center-rw-2}" y="${top+scaleH-v1}" rx="4" width="${rw}" height="${Math.max(v1,0)}" fill="#b9ced5"><title>${esc(x.month)} · Releases ${fmtDashboard(x.releases)}</title></rect><rect x="${center+2}" y="${top+scaleH-v2}" rx="4" width="${rw}" height="${Math.max(v2,0)}" fill="#0e897c"><title>${esc(x.month)} · Collections ${fmtDashboard(x.collections)}</title></rect><text class="axis-label" text-anchor="middle" x="${center}" y="${h-8}">${monthLabel(x.month)}${i===0||x.month.endsWith('01')?` '${String(x.month).slice(2,4)}`:''}</text></g>`}).join('');
  return `<svg role="img" aria-label="Monthly loan releases versus collections in Philippine pesos" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">${grid}${bars}</svg>`;
}
// Asset bridge preserves the original spreadsheet's prior balance + additions
// - disbursements, with explicit loan-level rounding/allocation adjustments.
function assetBridgeChart(){
 const all=UI.data.asset_bridge||[];
 const rows=UI.assetRange==='all'?all:all.slice(-Number(UI.assetRange));
 if(!rows.length)return `<div class="v32-no-data">Post a capital, loan or collection transaction to see how assets change.</div>`;
 const end=rows.at(-1),totals={capital:0,interest:0,outflows:0,adjustment:0};
 for(const r of rows){totals.capital+=r.capital_infusion;totals.interest+=r.interest_collected;totals.outflows+=r.outflows;totals.adjustment+=r.allocation_adjustment}
 const w=Math.max(960,rows.length*67+95),h=340,left=57,right=25,top=25,bottom=51,zero=214;
 const maxPos=Math.max(1,...rows.map(r=>Math.max(0,r.opening_assets)+Math.max(0,r.capital_infusion)+Math.max(0,r.interest_collected)+Math.max(0,r.allocation_adjustment)),...rows.map(r=>r.closing_assets));
 const maxNeg=Math.max(1,...rows.map(r=>Math.max(0,r.outflows)+Math.max(0,-r.interest_collected)+Math.max(0,-r.allocation_adjustment)));
 const upScale=Math.min(1,(zero-top-12)/maxPos),downScale=Math.min(1,(h-bottom-zero-4)/maxNeg);
 // Nonlinear chart size is never used: all columns share a common linear scale
 // across positive and negative values, so bar heights remain comparable.
 const scale=Math.min(upScale,downScale),plotW=w-left-right,slot=plotW/rows.length,bar=Math.min(32,slot*.56);
 const tick=Math.max(1000,Math.ceil(maxPos/4000)*1000);
 const yAxis=[0,1,2,3,4].map(i=>i*tick).map(n=>{
   const y=zero-n*scale;return `<line x1="${left}" y1="${y}" x2="${w-right}" y2="${y}" class="v32-grid"/><text x="${left-12}" y="${y+4}" class="v32-axis" text-anchor="end">${n===0?'0':`${Math.round(n/1000)}k`}</text>`;
 }).join('');
 const closingPath=rows.map((r,i)=>`${i?'L':'M'}${(left+slot*(i+.5)).toFixed(1)} ${(zero-r.closing_assets*scale).toFixed(1)}`).join(' ');
 const bars=rows.map((r,i)=>{
  const center=left+slot*(i+.5),x=center-bar/2;
  let up=0,down=0;const segments=[];
  const positive=[['opening_assets','opening'],['capital_infusion','capital'],['interest_collected','interest']];
  for(const [key,css] of positive){const n=Math.max(0,Number(r[key]||0));if(!n)continue;
   const ht=n*scale;up+=ht;segments.push(`<rect class="v32-bar v32-${css}" x="${x}" y="${zero-up}" width="${bar}" height="${ht}"><title>${esc(r.month)} · ${esc(key.replaceAll('_',' '))}: ${fmtDashboard(n)}</title></rect>`);
  }
  const posAdjustment=Math.max(0,Number(r.allocation_adjustment||0));
  if(posAdjustment){const ht=posAdjustment*scale;up+=ht;segments.push(`<rect class="v32-bar v32-adjustment" x="${x}" y="${zero-up}" width="${bar}" height="${ht}"><title>${esc(r.month)} · historical adjustment: ${fmtDashboard(posAdjustment)}</title></rect>`)}
  const negativeInterest=Math.max(0,-Number(r.interest_collected||0));if(negativeInterest){const ht=negativeInterest*scale;segments.push(`<rect class="v32-bar v32-interest" x="${x}" y="${zero+down}" width="${bar}" height="${ht}"><title>${esc(r.month)} · interest collection reversal: −${fmtDashboard(negativeInterest)}</title></rect>`);down+=ht;}
  const out=Number(r.outflows||0);if(out>0){const ht=out*scale;segments.push(`<rect class="v32-bar v32-outflow" x="${x}" y="${zero+down}" width="${bar}" height="${ht}"><title>${esc(r.month)} · withdrawals and expenses: −${fmtDashboard(out)}</title></rect>`);down+=ht;}
  if(r.allocation_adjustment<0){const ht=-r.allocation_adjustment*scale;segments.push(`<rect class="v32-bar v32-adjustment" x="${x}" y="${zero+down}" width="${bar}" height="${ht}"><title>${esc(r.month)} · negative allocation adjustment: ${fmtDashboard(r.allocation_adjustment)}</title></rect>`)}
  const yr=(i===0||r.month.endsWith('-01'))?` '${r.month.slice(2,4)}`:'';
  const title=`${r.month}: opening ${fmtDashboard(r.opening_assets)} + capital ${fmtDashboard(r.capital_infusion)} + interest ${fmtDashboard(r.interest_collected)} − outflows ${fmtDashboard(r.outflows)} + adjustment ${fmtDashboard(r.allocation_adjustment)} = ${fmtDashboard(r.closing_assets)}`;
  return `<g><title>${esc(title)}</title>${segments.join('')}<text x="${center}" y="${h-14}" text-anchor="middle" class="v32-axis">${monthLabel(r.month)}${yr}</text></g>`;
 }).join('');
 const points=rows.map((r,i)=>`<circle cx="${left+slot*(i+.5)}" cy="${zero-r.closing_assets*scale}" r="3.4" class="v32-closing-point"><title>${esc(r.month)} · Closing assets ${fmtDashboard(r.closing_assets)}</title></circle>`).join('');
 const rangeButtons=[['6','6 months'],['12','12 months'],['all','All history']].map(([value,label])=>`<button type="button" class="${UI.assetRange===value?'active':''}" data-asset-range="${value}" aria-pressed="${UI.assetRange===value}">${label}</button>`).join('');
 const fullTable=rows.map(r=>`<tr><td>${esc(r.month)}</td><td>${fmt(r.opening_assets)}</td><td>${fmt(r.capital_infusion)}</td><td>${fmt(r.interest_collected)}</td><td>−${fmt(r.outflows)}</td><td>${fmt(r.allocation_adjustment)}</td><td><strong>${fmt(r.closing_assets)}</strong></td></tr>`).join('');
 const note=totals.adjustment?`<span class="v32-adjustment-note">${fmtDashboard(totals.adjustment)} net historical allocation adjustment shown separately.</span>`:'';
 return `<section class="panel v32-asset-panel" aria-label="Monthly factors increasing assets">
 <header class="v32-header"><div><span class="v31-eyebrow">ASSET DEVELOPMENT</span><h3>Factors increasing assets</h3><p>Your original Google Sheets asset-movement chart, rebuilt from Cove's transaction ledger.</p></div><div class="v32-controls">${rangeButtons}<button id="download-asset-csv" class="v32-export">${icon('download')} Export</button></div></header>
 <div class="v32-summary"><div><span>Period opening</span><strong>${fmtDashboard(rows[0].opening_assets)}</strong></div><div><span>Capital introduced</span><strong>+${fmtDashboard(totals.capital)}</strong></div><div><span>Interest received</span><strong>+${fmtDashboard(totals.interest)}</strong></div><div><span>Cash outflows</span><strong>−${fmtDashboard(totals.outflows)}</strong></div><div><span>Closing assets</span><strong>${fmtDashboard(end.closing_assets)}</strong></div></div>
 <div class="v32-legend"><span><i class="v32-legend-opening"></i> Prior month's assets</span><span><i class="v32-legend-capital"></i> Capital infusion</span><span><i class="v32-legend-interest"></i> Interest collected (net)</span><span><i class="v32-legend-outflow"></i> Withdrawals / expenses</span><span><i class="v32-legend-closing"></i> Closing assets</span>${totals.adjustment?'<span><i class="v32-legend-adjustment"></i> Allocation adjustment</span>':''}</div>
 <div class="v32-chart-scroll" tabindex="0" aria-label="Scrollable monthly asset movement chart"><svg class="v32-asset-svg" width="${w}" height="${h}" style="width:${w}px;min-width:${w}px;height:${h}px;max-width:none" viewBox="0 0 ${w} ${h}" role="img" aria-label="Monthly stacked portfolio assets, positive capital and interest, negative cash outflows, and closing asset line"><line x1="${left}" y1="${zero}" x2="${w-right}" y2="${zero}" class="v32-zero"/>${yAxis}${bars}<path d="${closingPath}" class="v32-closing-line"/>${points}</svg></div>
 <div class="v32-chart-footer"><span>Loan releases and principal collections transfer value between cash and receivables; they do not independently increase assets.</span>${note}</div>
 <details class="v32-breakdown"><summary>See exact monthly breakdown <span>${icon('arrow-right')}</span></summary><div class="v32-table-wrap"><table><thead><tr><th>Month</th><th>Opening</th><th>Capital</th><th>Interest</th><th>Outflows</th><th>Adjustment</th><th>Closing</th></tr></thead><tbody>${fullTable}</tbody></table></div></details>
 </section>`;
}
function exportAssetBridge(){
 const all=UI.data?.asset_bridge||[];
 const rows=UI.assetRange==='all'?all:all.slice(-Number(UI.assetRange));
 const keys=['month','opening_assets','capital_infusion','interest_collected','outflows','allocation_adjustment','closing_assets','closing_cash','closing_principal'];
 const csv=[keys.join(','),...rows.map(r=>keys.map(k=>JSON.stringify(r[k]??'')).join(','))].join('\r\n');
 const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download=`cove-asset-movement-${UI.asof}.csv`;link.click();URL.revokeObjectURL(url);
}
function productMix(){const d=UI.data;let groups=d.products.map(p=>({id:p.id,name:p.name,value:d.loans.filter(l=>l.product_id===p.id&&l.status!=='Settled'&&l.status!=='Voided').reduce((v,l)=>v+l.principal_outstanding,0)})).filter(x=>x.value>0),total=groups.reduce((v,x)=>v+x.value,0);let palette=['#0c766f','#3da89a','#8fbdb5','#d6e7e2'];let current=0;let gradient=groups.map((x,i)=>{let start=current;current+=total?x.value/total*100:0;return `${palette[i%palette.length]} ${start}% ${current}%`}).join(',');let mix=groups.map((x,i)=>`<div class="mix-row"><label><span class="dot" style="background:${palette[i%palette.length]}"></span>${esc(x.name)}</label><strong>${total?(x.value/total*100).toFixed(1):'0'}%</strong></div>`).join('');return `<div class="donut-wrap"><div class="donut" style="background:conic-gradient(${gradient||'#eff3ef 0% 100%'})"><div class="donut-center"><strong>${d.summary.active_loans}</strong><small>live loans</small></div></div><div class="mix-list">${mix||'<div class="small-muted">No active loan products</div>'}</div></div>`}
function upcomingTable(){let list=UI.data.upcoming.slice(0,5);if(!list.length)return `<div class="empty">${icon('check-circle-2')}No upcoming installments on the selected date.</div>`;return `<table class="compact-table"><thead><tr><th>Borrower / Loan</th><th>Due</th><th>Amount</th></tr></thead><tbody>${list.map(x=>`<tr><td><div class="person"><span class="person-icon">${initials(x.borrower)}</span><span><strong>${esc(x.borrower)}</strong><small>${esc(x.loan_id)}</small></span></div></td><td class="muted">${short(x.due_date)}</td><td class="mono">${fmtDashboard(x.amount)}</td></tr>`).join('')}</tbody></table>`}
function activityList(){let list=UI.data.activity.slice(0,5);return list.map(x=>`<div class="activity-row"><span class="activity-symbol ${x.amount<0?'outflow':''}">${icon(x.amount>=0?'arrow-down-left':'arrow-up-right')}</span><span class="activity-data"><strong>${esc(x.title)}</strong><small>${short(x.date)} &nbsp;·&nbsp; ${esc(x.subtitle)}</small></span><span class="activity-amount ${x.amount<0?'minus':''}">${x.amount<0?'-':'+'}${fmtDashboard(Math.abs(x.amount))}</span></div>`).join('')}
function monthlyCollection(asof){return UI.data.monthly.find(x=>x.month===asof.slice(0,7))?.collections||0;}
function assetSourceMix(){
 const m=UI.data.asset_sources;
 if(!m)return '';
 const gross=Number(m.gross_capital_infusion||0),borrowed=Number(m.external_funding||0),draws=Number(m.owner_draws||0),unknown=Number(m.unclassified_funding||0),converted=Number(m.external_conversions||0);
 const netOwner=Number(m.net_owner_capital||0),earnings=Number(m.retained_cash_earnings||0),debt=Number(m.external_liability||0);
 const actualAssets=Number(m.portfolio_assets||0);
 const rows=[
  {label:'Net owner capital',amount:netOwner,color:'#c8fa38'},
  {label:'Retained lending earnings',amount:earnings,color:'#18cfa8'},
  {label:'Outstanding borrowed capital',amount:debt,color:'#71bbc8'}
 ];
 // Never draw a negative funding component as a positive doughnut slice.
 const hasNegative=rows.some(row=>row.amount<0);
 const positiveTotal=rows.reduce((sum,row)=>sum+Math.max(0,row.amount),0);
 const classifiedTotal=rows.reduce((sum,row)=>sum+row.amount,0);
 const pct=(amount)=>positiveTotal>0?amount/positiveTotal*100:0;
 const chart=hasNegative?(()=>{
  const scale=Math.max(1,...rows.map(row=>Math.abs(row.amount)));
  return `<div class="v310-signed-position"><div class="v310-signed-heading">Signed funding position <span>Negative capital shown separately</span></div>${rows.map(row=>{
   const percent=Math.min(100,Math.abs(row.amount)/scale*100);
   return `<div class="v37-source-chart-row"><div class="v37-source-chart-label"><span class="v37-source-dot" style="background:${row.color}"></span><b>${row.label}</b><strong class="${row.amount<0?'v37-negative':''}">${fmtDashboard(row.amount)}</strong></div>
    <div class="v37-diverging-bar" role="img" aria-label="${esc(row.label)} ${fmtDashboard(row.amount)}"><div class="v37-bar-negative">${row.amount<0?`<span class="v37-bar-fill" style="width:${percent}%"></span>`:''}</div><div class="v37-bar-positive">${row.amount>0?`<span class="v37-bar-fill" style="width:${percent}%;background:${row.color}"></span>`:''}</div></div></div>`;
  }).join('')}</div>`;
 })():positiveTotal>0?(()=>{
  let offset=0;
  const stops=rows.filter(row=>row.amount>0).map(row=>{
   const start=offset;offset+=pct(row.amount);
   return `${row.color} ${start.toFixed(5)}% ${offset.toFixed(5)}%`;
  });
  const gradient=`conic-gradient(${stops.join(', ')})`;
  return `<div class="v310-donut" role="img" aria-label="Asset funding composition: ${rows.map(row=>`${row.label} ${fmtDashboard(row.amount)} ${pct(row.amount).toFixed(1)} percent`).join('; ')}" style="background:${gradient}">
    <div class="v310-donut-core"><strong>${fmtDashboard(classifiedTotal)}</strong><small>Identified funding</small></div>
   </div>`;
 })():`<div class="v310-donut v310-donut-empty" role="img" aria-label="No positive classified funding"><div class="v310-donut-core"><strong>${fmtDashboard(0)}</strong><small>No funding yet</small></div></div>`;
 const legend=hasNegative?'':`<div class="v310-mix-legend">${rows.map(row=>`<div class="v310-mix-row"><span class="v310-mix-dot" style="background:${row.color}"></span><span class="v310-mix-label">${row.label}</span><strong class="${row.amount<0?'v37-negative':''}">${fmtDashboard(row.amount)}</strong><span class="v310-mix-percent">${positiveTotal>0?pct(Math.max(0,row.amount)).toFixed(1)+'%':'—'}</span></div>`).join('')}</div>`;
 const adjustment=unknown?`<div><span>Funding classification adjustment</span><strong>−${fmtDashboard(unknown)}</strong></div>`:'';
 return `<section class="v35-source v310-asset-mix panel" aria-label="Asset source mix">
  <div class="v35-source-head"><div><span class="v31-eyebrow">ASSET OWNERSHIP & SOURCES</span><h2>Asset source mix</h2></div><div class="v310-total-assets"><span>Total portfolio assets</span><strong>${fmtDashboard(actualAssets)}</strong></div></div>
  <div class="v310-mix-main ${hasNegative?'v310-mix-main-signed':''}">${chart}${legend}</div>
  <div class="v310-capital-strip" aria-label="Net owner capital calculation">
   <div><span>Capital infusion <small>(incl. borrowed)</small></span><strong>${fmtDashboard(gross)}</strong></div>
   <div><span>Less borrowed capital</span><strong>−${fmtDashboard(borrowed)}</strong></div>
   ${adjustment}
   ${converted?`<div><span>Debt converted to owner capital</span><strong>+${fmtDashboard(converted)}</strong></div>`:''}
   <div><span>Less owner withdrawals</span><strong>−${fmtDashboard(draws)}</strong></div>
   <div class="v310-capital-net"><span>Net owner capital</span><strong class="${netOwner<0?'v37-negative':''}">${fmtDashboard(netOwner)}</strong></div>
  </div>
 </section>`;
}

// V3.10.2 compact seven-month chart. Cash receipts and contractual
// scheduled interest are different concepts and are never mixed.
function monthlyInterestSeries(asOf,assetBridge,loans,mode='received'){
 const yyyy=Number(String(asOf).slice(0,4)),mm=Number(String(asOf).slice(5,7));
 const keys=Array.from({length:7},(_,i)=>{
  const date=new Date(Date.UTC(yyyy,mm-1-(6-i),1));
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth()+1).padStart(2,'0')}`;
 });
 const totals=new Map(keys.map(month=>[month,0]));
 if(mode==='scheduled'){
  for(const loan of loans||[]){
   const schedule=Array.isArray(loan.schedule)?loan.schedule:[];
   if(!schedule.length)continue;
   const totalCents=Math.round(Number(loan.interest||0)*100);
   const base=Math.trunc(totalCents/schedule.length);
   schedule.forEach((inst,i)=>{
    const due=String(inst.due_date||'').slice(0,10),key=due.slice(0,7);
    if(!totals.has(key)||due>asOf||(loan.voided_on&&due>=String(loan.voided_on).slice(0,10)))return;
    const cents=i===schedule.length-1?totalCents-base*(schedule.length-1):base;
    totals.set(key,totals.get(key)+cents);
   });
  }
  return keys.map(month=>({month,value:Math.round(totals.get(month))/100}));
 }
 for(const row of assetBridge||[]){
  if(totals.has(row.month))totals.set(row.month,totals.get(row.month)+Math.round(Number(row.interest_collected||0)*100));
 }
 return keys.map(month=>({month,value:Math.round(totals.get(month))/100}));
}
function monthlyInterestChart(){
 const mode=UI.interestChartMode==='scheduled'?'scheduled':'received';
 const rows=monthlyInterestSeries(UI.asof,UI.data.asset_bridge||[],UI.data.loans||[],mode);
 const max=Math.max(0,...rows.map(x=>x.value));
 const min=Math.min(0,...rows.map(x=>x.value));
 const nice=(n)=>n<=0?0:n<=100?Math.ceil(n/25)*25:n<=1000?Math.ceil(n/250)*250:n<=10000?Math.ceil(n/2500)*2500:Math.ceil(n/5000)*5000;
 const topValue=nice(max)||((min===0)?1:0),bottomValue=nice(Math.abs(min));
 const range=Math.max(1,topValue+bottomValue);
 const w=440,h=228,left=43,top=17,right=9,bottom=37,inner=w-left-right,plot=h-top-bottom;
 const zeroY=top+plot*(topValue/range);
 const label=v=>Math.abs(v)>=1000?`${Number((v/1000).toFixed(1))}k`:String(Math.round(v));
 const guides=[0,.25,.5,.75,1].map(frac=>{
  const value=-bottomValue+range*frac;
  const y=top+plot*(1-frac);
  return `<line x1="${left}" y1="${y}" x2="${w-right}" y2="${y}" class="v3102-chart-guide"/><text x="${left-8}" y="${y+3.5}" text-anchor="end" class="v3102-axis-label">${label(value)}</text>`;
 }).join('');
 const col=inner/rows.length,bw=Math.min(36,col*.62);
 const bars=rows.map((r,i)=>{
  const barHeight=Math.abs(r.value)/range*plot;
  const x=left+i*col+(col-bw)/2, y=r.value>=0?zeroY-barHeight:zeroY;
  const last=i===rows.length-1;
  return `<g><rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${bw.toFixed(2)}" height="${barHeight.toFixed(2)}" rx="${Math.min(6,barHeight/2).toFixed(2)}" class="v3102-interest-bar ${r.value<0?'is-negative':last?'is-current':''}"><title>${esc(r.month)} · ${mode==='received'?'Interest received':'Scheduled contract interest'}: ${fmtDashboard(r.value)}</title></rect><text x="${(x+bw/2).toFixed(2)}" y="${h-9}" text-anchor="middle" class="v3102-month-label">${monthLabel(r.month)}</text></g>`;
 }).join('');
 const seriesTotal=rows.reduce((n,r)=>n+r.value,0);
 return `<div class="v3102-interest-chart-wrap">
   <div class="v3102-chart-head"><span>${mode==='received'?'Interest received by month':'Contract interest by due month'}</span><div class="v3102-chart-toggle" role="group" aria-label="Monthly interest chart view"><button type="button" data-interest-view="received" aria-pressed="${mode==='received'}" class="${mode==='received'?'active':''}">Received</button><button type="button" data-interest-view="scheduled" aria-pressed="${mode==='scheduled'}" class="${mode==='scheduled'?'active':''}">Scheduled</button></div></div>
   <svg class="v3102-interest-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Seven-month ${mode==='received'?'interest collected':'contract interest scheduled'} chart, ${fmtDashboard(seriesTotal)} total">${guides}${bars}</svg>
   <span class="v3102-chart-foot">${mode==='received'?'Cash-basis interest receipts':'Contractual amounts scheduled through the selected date'}</span>
  </div>`;
}
function capitalSnapshot(){
 const s=UI.data.summary;
 return `<section class="v35-contract-block v3102-interest-panel" aria-label="Monthly interest performance and contractual maturity">
  <div class="v35-contract-heading"><div><span class="v31-eyebrow">EARNINGS & MATURITY</span><h2>Scheduled interest & maturity</h2></div></div>
  <div class="v3102-interest-main"><div class="v31-earnings-feature v3102-contract-card"><div class="v31-feature-decor" aria-hidden="true"></div><div class="v31-overline">${icon('circle-dollar-sign')} MONTHLY CONTRACTUAL INTEREST</div><div class="v31-feature-value">${fmtDashboard(s.monthly_interest_run_rate)}</div><small>${s.active_loans} active agreements · as of ${short(UI.asof)}</small></div>
  ${monthlyInterestChart()}</div>
  <div class="v3102-maturity-row"><div>${icon('calendar-days')} <span>FINAL SCHEDULED DUE DATE</span><strong>${s.scheduled_final_collection_date?short(s.scheduled_final_collection_date):'No open loans'}</strong></div><button type="button" data-page="schedule">Collection planner ${icon('arrow-right')}</button></div>
  ${contractualInterestBreakdown()}
 </section>`;
}
function contractualInterestBreakdown(){
 const rows=UI.data.contractual_interest_loans||[];
 const total=rows.reduce((sum,row)=>sum+Number(row.monthly_interest||0),0);
 return `<details class="v36-interest-details" aria-label="Monthly contractual interest breakdown">
 <summary>${icon('layers')} <span>View interest breakdown <small>${rows.length} active loan${rows.length===1?'':'s'}</small></span> ${icon('arrow-right')}</summary>
 <div class="v36-interest-table-wrap"><table class="v36-interest-table"><thead><tr><th>Borrower / loan</th><th>Principal</th><th>Rate / month</th><th>Monthly interest</th></tr></thead><tbody>
 ${rows.map(r=>`<tr><td><button class="table-text-link" data-loan-id="${esc(r.loan_id)}">${esc(r.borrower_name)}</button><small>${esc(r.loan_id)} · ${esc(r.product_name)}</small></td><td>${fmtDashboard(r.principal)}</td><td>${(Number(r.monthly_rate)*100).toFixed(2).replace(/\.00$/,'')}%</td><td><strong>${fmtDashboard(r.monthly_interest)}</strong></td></tr>`).join('')||'<tr><td colspan="4">No active loans for this date.</td></tr>'}
 </tbody><tfoot><tr><th colspan="3">Total monthly contractual interest</th><th>${fmtDashboard(total)}</th></tr></tfoot></table></div>
 <p class="v36-interest-caption">Calculated using each active loan's original principal × contractual monthly rate. Flat-rate projection, not receipts.</p>
 </details>`;
}
function scheduleRows(list){return list.map(x=>`<tr><td><strong>${short(x.due_date)}</strong><span class="cell-sub">#${esc(x.installment_no)}</span></td><td><button class="table-text-link" data-loan-id="${esc(x.loan_id)}">${esc(x.loan_id)}</button><span class="cell-sub">${esc(x.borrower)}</span></td><td class="mono">${fmt(x.scheduled)}</td><td class="mono">${fmt(x.paid)}</td><td class="mono"><strong>${fmt(x.amount)}</strong></td><td>${badge(x.status)}${x.status==='Overdue'?`<span class="cell-sub">${x.days_past_due} day(s)</span>`:''}</td><td><button class="panel-link" data-modal="payment" data-pay-loan="${esc(x.loan_id)}">Post receipt ${icon('arrow-right')}</button></td></tr>`).join('');}
function filteredSchedule(){return (UI.data.schedule_items||[]).filter(x=>{
 const days=daysBetween(UI.asof,x.due_date);
 const chosen=UI.scheduleFilter==='All open'||UI.scheduleFilter==='Overdue'&&x.status==='Overdue'||UI.scheduleFilter==='Due today'&&x.status==='Due today'||UI.scheduleFilter==='Next 7 days'&&days>=0&&days<=7||UI.scheduleFilter==='Next 30 days'&&days>=0&&days<=30;
 return chosen&&(`${x.borrower} ${x.loan_id} ${x.installment_no}`).toLowerCase().includes(UI.scheduleSearch.toLowerCase());
 });}
function schedulePage(){const i=UI.data.collection_intelligence||{},list=filteredSchedule();
 return `${pageHeader('COLLECTION OPERATIONS','Collection planner','Installments adjusted for receipts already posted; always based on your selected date.',`${dateControl()} ${actionButton('Post collection','payment')}`)}
 <div class="schedule-stat-grid">${kpi('Due today',fmt(i.due_today),'calendar-days','Unpaid installments due on selected date')}${kpi('Past due',fmt(i.past_due),'alert-triangle','Unpaid installments before selected date')}${kpi('Next 7 days',fmt(i.due_next_7_days),'hand-coins','Upcoming, excluding today')}${kpi('Contract coverage',i.collection_coverage_pct==null?'—':i.collection_coverage_pct.toFixed(1)+'%','chart-no-axes-combined','Posted amounts applied against cumulative scheduled dues')}</div>
 <div class="toolbar"><div class="searchbox">${icon('search')}<input id="schedule-search" placeholder="Search loan or borrower..." aria-label="Search collection schedule" value="${esc(UI.scheduleSearch)}"></div><div class="filters">${['Next 7 days','Due today','Overdue','Next 30 days','All open'].map(x=>`<button class="pill ${UI.scheduleFilter===x?'active':''}" data-schedule-filter="${x}">${x}</button>`).join('')}</div></div>
 <section class="panel table-card"><div class="table-section-header"><h3>Unpaid installment schedule</h3><span>${list.length} installment${list.length===1?'':'s'} · ${fmt(list.reduce((a,x)=>a+x.amount,0))} remaining</span></div><div class="schedule-scroll"><table class="data-table"><thead><tr><th>Due date</th><th>Borrower / loan</th><th>Scheduled</th><th>Applied</th><th>Remaining</th><th>Status</th><th>Action</th></tr></thead><tbody>${scheduleRows(list)}</tbody></table></div>${list.length?'':'<div class="empty">No unpaid installments match this view.</div>'}</section><p class="footnote">The schedule uses oldest-first application of net posted receipts. It does not change the receipt ledger or interest/principal allocation. The projected final due date is not a promise of repayment.</p>`;
}
function portfolioRisk(){
 const s=UI.data.summary;
 const value=s.par30_pct==null?'—':s.par30_pct.toFixed(1)+'%';
 const risk=s.principal_at_risk_30||0;
 const ages=s.principal_aging||[];
 const total=s.principal_outstanding||0;
 return `<section class="v31-risk-panel panel" aria-label="Loan portfolio quality">
 <div class="v31-risk-heading"><div><span class="v31-eyebrow">RISK MONITOR</span><h3>Portfolio quality</h3></div><button class="v31-text-button" data-page="schedule">Follow up ${icon('arrow-right')}</button></div>
 <div class="v31-risk-top"><div><span class="v31-risk-label">PAR30 · principal at risk</span><strong class="v31-risk-value ${risk>0?'v31-risk-alert':''}">${value}</strong><small>${fmtDashboard(risk)} in loans over 30 days past due</small></div><div class="v31-risk-divide"></div><div><span class="v31-risk-label">Loans past due</span><strong class="v31-risk-value">${nfmt(s.overdue_loans)}</strong><small>${fmtDashboard(s.overdue_amount)} unpaid installments</small></div></div>
 <div class="v31-risk-bar" role="img" aria-label="Outstanding principal by days past due">${ages.map((b,i)=>`<span class="v31-aging-part v31-aging-${i}" style="width:${total?b.principal/total*100:0}%" title="${esc(b.label)}: ${fmtDashboard(b.principal)}"></span>`).join('')}</div>
 <div class="v31-aging-labels">${ages.map((b,i)=>`<div><span class="v31-aging-swatch v31-aging-${i}"></span><span>${esc(b.label)}</span><b>${fmtDashboard(b.principal)}</b></div>`).join('')}</div>
 <div class="v31-risk-small-metrics"><div><span>Collection coverage*</span><strong>${UI.data.collection_intelligence?.collection_coverage_pct==null?'—':Number(UI.data.collection_intelligence.collection_coverage_pct).toFixed(1)+'%'}</strong></div><div><span>PAR60</span><strong>${s.par60_pct==null?'—':Number(s.par60_pct).toFixed(1)+'%'}</strong></div><div><span>PAR90</span><strong>${s.par90_pct==null?'—':Number(s.par90_pct).toFixed(1)+'%'}</strong></div></div>
 <div class="v31-risk-disclaimer">${icon('info')} PAR30/60/90 proxies use all unpaid principal of loans with installments beyond each lateness threshold. *Collection coverage is applied receipts ÷ cumulative dues through the selected date. Restructured-loan risk adjustments are not included.</div>
 </section>`;
}
function collectionPriorities(){
 const items=(UI.data.schedule_items||[]).filter(x=>x.status==='Overdue'||x.status==='Due today'||(x.due_date>UI.asof&&daysBetween(UI.asof,x.due_date)<=7))
 .sort((a,b)=>{const rank=x=>x.status==='Overdue'?0:x.status==='Due today'?1:2;return rank(a)-rank(b)||a.due_date.localeCompare(b.due_date)||a.loan_id.localeCompare(b.loan_id)}).slice(0,5);
 return `<section class="panel v31-queue"><div class="v31-section-head"><div><span class="v31-eyebrow">ACTION QUEUE</span><h3>Collections to prioritize</h3><p>Past due first, then today and the next seven days.</p></div><button data-page="schedule" class="v31-text-button">Full schedule ${icon('arrow-right')}</button></div>
 ${items.length?`<div class="v31-queue-rows">${items.map(x=>`<div class="v31-queue-row"><span class="v31-due-status ${x.status==='Overdue'?'v31-overdue':x.status==='Due today'?'v31-today':''}">${esc(x.status)}</span><button class="v31-queue-borrower" data-loan-id="${esc(x.loan_id)}"><strong>${esc(x.borrower)}</strong><small>${esc(x.loan_id)} · Due ${short(x.due_date)}</small></button><strong class="v31-queue-amount">${fmtDashboard(x.amount)}</strong><button class="v31-queue-action" aria-label="Record payment for ${esc(x.loan_id)}" data-modal="payment" data-pay-loan="${esc(x.loan_id)}">${icon('arrow-right')}</button></div>`).join('')}</div>`:'<div class="v31-queue-empty">No overdue or near-term installments for the selected date.</div>'}
 </section>`;
}
function dashboard(){
 const d=UI.data,{summary:s,monthly,concentration,reconciliation}=d;
 const activeBorrowers=s.active_borrowers??concentration.filter(x=>x.active_loans>0).length;
 const m=monthly.find(x=>x.month===UI.asof.slice(0,7))||{};
 const colInt=d.collection_intelligence||{};
 const empty=!d.loans.length;
 return `${pageHeader('YOUR PORTFOLIO','Lending <span class="cove-lime">overview</span>','',`${dateControl()} <button class="btn outline" data-modal="payment">${icon('hand-coins')} Record collection</button> ${actionButton('New loan','loan')}`)}
 ${empty?`<div class="onboard-bar">${icon('info')} <div><strong>Set up your portfolio</strong><span>Import historical transactions or create your first loan.</span></div><a class="btn primary" href="/import">Import data ${icon('arrow-right')}</a></div>`:''}
 <div class="v31-dashboard-root">
  <section class="v31-hero" aria-label="Portfolio summary"><div class="v31-hero-primary"><span class="v31-overline"><i class="v31-hero-dot"></i> TOTAL PORTFOLIO ASSETS · ${short(UI.asof).toUpperCase()}</span><div class="v31-hero-total">${fmtDashboard(s.portfolio_assets)}</div></div><div class="v31-hero-secondary"><div><span>${icon('wallet')} Cash available</span><strong>${fmtDashboard(s.cash)}</strong><small>Fund cashbook balance</small></div><div><span>${icon('layers')} Principal outstanding</span><strong>${fmtDashboard(s.principal_outstanding)}</strong><small>Lent capital yet to recover</small></div></div></section>
  <section class="v31-metric-grid" aria-label="Key lending indicators">
    <div class="v31-metric"><div class="v31-metric-eyebrow">${icon('hand-coins')} Collections · this month</div><strong>${fmtDashboard(m.collections||0)}</strong></div>
    <div class="v31-metric"><div class="v31-metric-eyebrow">${icon('banknote')} Total receivables</div><strong>${fmtDashboard(s.gross_outstanding)}</strong></div>
    <div class="v31-metric"><div class="v31-metric-eyebrow">${icon('users')} Active borrowers</div><strong>${nfmt(activeBorrowers)}</strong><p>${nfmt(s.active_loans)} open loans</p></div>
    <div class="v31-metric v31-metric-accent"><div class="v31-metric-eyebrow">${icon('calendar-days')} Due next 7 days</div><strong>${fmtDashboard(colInt.due_next_7_days||0)}</strong></div>
  </section>
  <div class="v35-dashboard-funding">${assetSourceMix()}${capitalSnapshot()}</div>
  <div class="v31-analytical-grid"><section class="panel v31-chart-panel"><div class="v31-section-head"><div><span class="v31-eyebrow">PORTFOLIO ACTIVITY</span><h3>Collections & disbursements</h3></div><div class="range-toggle" aria-label="Chart time range"><button data-range="6" class="${UI.chartRange===6?'active':''}" aria-pressed="${UI.chartRange===6}">6M</button><button data-range="12" class="${UI.chartRange===12?'active':''}" aria-pressed="${UI.chartRange===12}">12M</button></div></div><div class="v31-chart-stats"><span><i class="v31-chart-dot teal"></i> Collections <strong>${fmtDashboard(s.collections)}</strong></span><span><i class="v31-chart-dot pale"></i> Net loan releases <strong>${fmtDashboard(s.net_releases)}</strong></span></div><div class="chart-shell">${chartSVG(monthly)}</div></section>
  ${portfolioRisk()}</div>
  ${assetBridgeChart()}
  <div class="v31-operations-grid">${collectionPriorities()}<section class="panel v31-mix-panel"><div class="v31-section-head"><div><span class="v31-eyebrow">EXPOSURE</span><h3>Portfolio allocation</h3></div><button class="v31-text-button" data-page="loans">All loans ${icon('arrow-right')}</button></div>${productMix()}<div class="v31-utilization-stat"><span>Capital in active principal</span><strong>${Number(s.capital_deployed_pct).toFixed(1)}%</strong></div><div class="v31-bar-track"><span style="width:${Math.max(0,Math.min(100,s.capital_deployed_pct))}%"></span></div></section></div>
  <div class="v31-bottom-grid"><section class="panel v31-compact-panel"><div class="v31-section-head"><div><span class="v31-eyebrow">ACTIVITY</span><h3>Recent transactions</h3></div><button data-page="transactions" class="v31-text-button">Cashbook ${icon('arrow-right')}</button></div>${activityList()||'<div class="v31-queue-empty">No transactions recorded yet.</div>'}</section><section class="panel v31-compact-panel"><div class="v31-section-head"><div><span class="v31-eyebrow">CONCENTRATION</span><h3>Largest borrower exposure</h3></div><button data-page="borrowers" class="v31-text-button">Borrowers ${icon('arrow-right')}</button></div>${concentration.filter(x=>x.amount>0).slice(0,4).map(x=>`<div class="v31-exposure-row"><div><strong>${esc(x.name)}</strong><span>${fmtDashboard(x.amount)} <b>${x.share.toFixed(1)}%</b></span></div><div class="v31-bar-track"><span style="width:${Math.max(0,Math.min(100,x.share))}%"></span></div></div>`).join('')||'<div class="v31-queue-empty">No outstanding borrower exposure.</div>'}</section></div>
 </div>`;
}
function loanCards(){let s=UI.data.summary;return `<div class="metric-strip"><div class="metric-tile"><small>Outstanding principal</small><strong>${fmt(s.principal_outstanding)}</strong><em>Investment at risk</em></div><div class="metric-tile"><small>Gross receivables</small><strong>${fmt(s.gross_outstanding)}</strong><em>Principal + unpaid contract interest</em></div><div class="metric-tile"><small>Live loans</small><strong>${s.active_loans}</strong><em>${s.settled_loans} fully settled · ${s.voided_loans||0} cancelled / voided</em></div><div class="metric-tile"><small>Past-due installments</small><strong>${fmt(s.overdue_amount)}</strong><em>${s.overdue_loans} affected loans</em></div></div>`}
function filteredLoans(){return UI.data.loans.filter(l=>(UI.filter==='All'||l.status===UI.filter)&&(`${l.id} ${l.borrower_name} ${l.product_name}`).toLowerCase().includes(UI.query.toLowerCase()))}
function loansPage(){let filtered=filteredLoans();return `${pageHeader('PORTFOLIO OPERATIONS','Loan ledger','Every contract, repayment, and outstanding balance in one place.',`${dateControl()} ${actionButton('Create loan','loan')}`)}${loanCards()}<div class="toolbar"><div class="searchbox">${icon('search')}<input id="loan-search" placeholder="Search borrower, loan ID, type..." value="${esc(UI.query)}"></div><div class="filters">${['All','Active','Overdue','Settled','Voided'].map(x=>`<button class="pill ${UI.filter===x?'active':''}" data-filter="${x}">${x==='Voided'?'Cancelled / voided':x}</button>`).join('')}</div></div><section class="panel table-card"><table class="data-table"><thead><tr><th>Loan / Borrower</th><th>Product</th><th>Released</th><th>Principal</th><th>Collected</th><th>Outstanding</th><th>Progress</th><th>Status</th></tr></thead><tbody>${filtered.map(l=>`<tr class="selectable" data-loan-id="${l.id}" tabindex="0" role="button" aria-label="Open loan ${esc(l.id)}"><td><div class="person"><span class="person-icon">${initials(l.borrower_name)}</span><span><strong>${esc(l.borrower_name)}</strong><small>${l.id}</small></span></div></td><td>${esc(l.product_name)}</td><td class="muted">${short(l.release_date)}</td><td class="mono">${fmt(l.principal)}</td><td class="mono">${fmt(l.paid)}</td><td class="mono">${fmt(l.gross_outstanding)}</td><td><span class="small-muted">${Math.min(100,l.payable?l.paid/l.payable*100:0).toFixed(0)}%</span><div class="progressbar"><span style="width:${Math.min(100,l.payable?l.paid/l.payable*100:0)}%"></span></div></td><td>${badge(l.status==='Voided'&&l.void_kind==='Cancellation'?'Cancelled':l.status)}</td></tr>`).join('')}</tbody></table>${filtered.length?'':'<div class="empty">No loans match your filters.</div>'}</section><p class="footnote">Click a row to see the full loan agreement, installment calendar, and repayment receipts.</p>`}
function borrowersPage(){let b=UI.data.borrowers.filter(x=>(x.name+' '+x.contact).toLowerCase().includes(UI.query.toLowerCase()));return `${pageHeader('CLIENT RELATIONSHIPS','Your borrowers','A centralized view of clients, their borrowing history, and open exposure.',`${dateControl()} ${actionButton('Add borrower','borrower')}`)}<div class="toolbar"><div class="searchbox">${icon('search')}<input id="borrower-search" value="${esc(UI.query)}" placeholder="Search borrowers or contacts..."></div><div class="small-muted">${b.length} registered borrowers</div></div><section class="panel table-card"><table class="data-table"><thead><tr><th>Borrower</th><th>Contact / Channel</th><th>Lifetime loans</th><th>Active loans</th><th>Principal exposure</th><th>Portfolio share</th><th>Status</th></tr></thead><tbody>${b.map(x=>{let c=UI.data.concentration.find(y=>y.id===x.id)||{lifetime_loans:0,active_loans:0,amount:0,share:0};return `<tr><td><div class="person"><span class="person-icon">${initials(x.name)}</span><span><strong>${esc(x.name)}</strong><small>${x.id}</small></span></div></td><td>${esc(x.contact)}</td><td class="mono">${c.lifetime_loans}</td><td class="mono">${c.active_loans}</td><td class="mono">${fmt(c.amount)}</td><td>${c.share}%</td><td>${badge(x.status)}</td></tr>`}).join('')}</tbody></table>${b.length?'':'<div class="empty">No matching borrowers.</div>'}</section><div class="insight-note">${icon('info')}<div><strong>Built for relationship lending</strong><p>Borrowers have permanent IDs and can hold multiple loans. Their exposure is rolled up automatically, eliminating duplicate borrower summaries and manual updates.</p></div></div>`}
function collectionsPage(){
 const s=UI.data.summary;
 const filtered=UI.data.payments.filter(x=>`${x.borrower_name} ${x.loan_id} ${x.id} ${x.source_ref||''} ${x.method||''}`.toLowerCase().includes(UI.query.toLowerCase())&&(UI.collectionFilter==='All'||(UI.collectionFilter==='This month'&&String(x.paid_on).startsWith(UI.asof.slice(0,7)))||(UI.collectionFilter==='Reversals'&&x.amount<0)));
 const thisMonth=monthlyCollection(UI.asof);
 return `${pageHeader('REPAYMENT OPERATIONS','Collections','Capture repayments, review allocation, and track every receipt.',`${dateControl()} ${actionButton('Post collection','payment')}`)}
 <section class="metric-strip"><div class="metric-tile"><small>Collected to date</small><strong>${fmt(s.collections)}</strong><em>Net cash receipts</em></div><div class="metric-tile"><small>This month</small><strong>${fmt(thisMonth)}</strong><em>Through ${short(UI.asof)}</em></div><div class="metric-tile"><small>Principal recovered</small><strong>${fmt(s.principal_collected)}</strong><em>Allocated principal</em></div><div class="metric-tile"><small>Interest collected</small><strong>${fmt(s.interest_collected)}</strong><em>Received interest, cash-basis</em></div></section>
 <div class="collection-helper">${icon('info')} <span>Enter a receipt once. Cove allocates the amount to principal and interest and updates the loan, cashbook, and dashboard together.</span><button class="panel-link" data-modal="payment">New receipt ${icon('arrow-right')}</button></div>
 <div class="toolbar"><div class="searchbox">${icon('search')}<input id="collection-search" aria-label="Search collections" placeholder="Search name, loan or receipt..." value="${esc(UI.query)}"></div><div class="filters">${['All','This month','Reversals'].map(x=>`<button class="pill ${UI.collectionFilter===x?'active':''}" data-collection-filter="${x}">${x}</button>`).join('')}</div></div>
 <section class="panel table-card"><div class="table-section-header"><h3>Repayment register</h3><span>${filtered.length} receipt${filtered.length===1?'':'s'}</span><button class="panel-link" id="download-csv">${icon('download')} Export CSV</button></div><table class="data-table"><thead><tr><th>Receipt / borrower</th><th>Loan</th><th>Date</th><th>Payment method</th><th>Principal</th><th>Interest</th><th>Amount</th></tr></thead><tbody>${filtered.map(x=>`<tr><td><strong>${esc(x.borrower_name)}</strong><span class="cell-sub">${esc(x.source_ref||x.id)}${x.source_ref&&x.source_ref!==x.id?' · '+esc(x.id):''}</span></td><td><button class="table-text-link" data-loan-id="${esc(x.loan_id)}">${esc(x.loan_id)}</button></td><td>${short(x.paid_on)}</td><td>${esc(x.method||'—')}</td><td class="mono">${fmt(x.principal)}</td><td class="mono">${fmt(x.interest)}</td><td class="mono ${x.amount<0?'negative':'positive'}"><strong>${fmt(x.amount)}</strong></td></tr>`).join('')}</tbody></table>${filtered.length?'':'<div class="empty">No collections match the current filters.</div>'}</section>
 <p class="footnote">Reversals remain in the transaction history. To correct a receipt, open its loan and use the reversal action rather than deleting the original entry.</p>`;
}
function editCashbookClassification(kind,id){
 const row=kind==='Capital'?UI.data.capital.find(x=>x.id===id):UI.data.outflows.find(x=>x.id===id);
 if(!row||UI.asof!==today()){toast('Open the current period to edit this entry.',true);return;}
 const current=kind==='Capital'?row.source_type:row.classification;
 const options=(kind==='Capital'?['Personal','Loan']:['Owner withdrawal','Operating expense','Financing cost','Capital repayment','Other cash outflow']);
 if(!options.includes(current)){toast('This legacy source cannot be reclassified here. Review it manually.',true);return;}
 modal('Correct classification · '+esc(id),'Audited financial classification only; cash amount and transaction date stay unchanged.',
 `<form id="form-cashbook-classification" data-kind="${esc(kind.toLowerCase())}" data-ref="${esc(id)}">
 <p class="small-muted">Amount: <strong>${fmt(row.amount)}</strong> · Current classification: <strong>${esc(current)}</strong></p>
 <div class="field full"><label for="correct-cash-class">Correct classification</label><select id="correct-cash-class" required>${options.map(o=>`<option value="${esc(o)}" ${o===current?'selected':''}>${esc(o)}</option>`).join('')}</select></div>
 <div class="field full"><label for="correct-cash-reason">Reason (12+ characters)</label><textarea id="correct-cash-reason" required minlength="12" maxlength="500" placeholder="Why was the original accounting classification incorrect?"></textarea></div>
 <div class="field full"><label for="confirm-cash-id">Type ${esc(id)} to confirm</label><input id="confirm-cash-id" required autocomplete="off"/></div>
 <div class="void-warning"><strong>Historical restatement:</strong> the classification of this existing entry changes on earlier reports. The original classification is retained in the audit log.</div>
 <div class="form-footer"><button type="button" class="btn outline" data-close-modal>Cancel</button><button class="btn primary" type="submit">Save audited classification</button></div></form>`);
}
function showOwnerSettlement(){
 const funds=(UI.data.capital||[]).filter(c=>c.source_type==='Loan');
 if(UI.asof!==today()){toast('Switch to today before recording a settlement.',true);return;}
 modal('Owner-paid debt settlement','Use only if you personally paid the lender outside Cove and the business debt was released.',
 `<form id="form-owner-settlement"><div class="field full"><label for="settle-source">Borrowed funding record</label><select id="settle-source" required>${funds.map(c=>`<option value="${esc(c.id)}">${esc(c.id)} · ${fmt(c.amount)}</option>`).join('')}</select></div>
 <div class="field"><label for="settle-amount">Amount settled personally (₱)</label><input id="settle-amount" type="number" min="0.01" step="0.01" required/></div>
 <div class="field"><label for="settle-date">Settlement date</label><input id="settle-date" type="date" value="${today()}" max="${today()}" required/></div>
 <div class="field full"><label for="settle-evidence">Evidence reference</label><input id="settle-evidence" minlength="6" maxlength="160" required placeholder="Personal bank payment / lender release document reference"/></div>
 <div class="field full"><label for="settle-reason">Reason</label><textarea id="settle-reason" minlength="12" maxlength="500" required placeholder="Document how the obligation was legally discharged"></textarea></div>
 <div class="field full"><label for="settle-confirm">Type the funding record ID to confirm</label><input id="settle-confirm" required/></div>
 <label class="void-confirm-check"><input id="settle-personal" type="checkbox" required/> The debt was paid with my personal funds, not Cove cash.</label>
 <label class="void-confirm-check"><input id="settle-release" type="checkbox" required/> The external creditor released the lending business from this obligation.</label>
 <label class="void-confirm-check"><input id="settle-equity" type="checkbox" required/> I am contributing this amount permanently as owner capital; the business does not owe me reimbursement as a loan.</label>
 <div class="void-warning">This records a noncash change from outstanding borrowing to contributed owner capital. Cash, collections and total portfolio assets do not change. Never use it to conceal an unpaid external debt.</div>
 <div class="form-footer"><button type="button" class="btn outline" data-close-modal>Cancel</button><button type="submit" class="btn primary">Record noncash settlement</button></div></form>`);
}
async function submitFundingForm(e){
 const f=e.target;if(!['form-cashbook-classification','form-owner-settlement'].includes(f.id))return false;
 e.preventDefault();const btn=f.querySelector('[type=submit]');btn.disabled=true;
 const classify=f.id==='form-cashbook-classification';
 const payload=classify?{action:'classify',values:{kind:f.dataset.kind,id:f.dataset.ref,classification:val('correct-cash-class'),reason:val('correct-cash-reason'),confirm_id:val('confirm-cash-id')}}:
 {action:'settle',values:{capital_id:val('settle-source'),amount:val('settle-amount'),date:val('settle-date'),evidence_reference:val('settle-evidence'),reason:val('settle-reason'),confirm_id:val('settle-confirm'),confirm_personal_settlement:document.getElementById('settle-personal')?.checked===true,confirm_creditor_release:document.getElementById('settle-release')?.checked===true,confirm_equity_contribution:document.getElementById('settle-equity')?.checked===true}};
 try{await post('/api/funding',payload);modRoot.innerHTML='';UI.asof=today();await load();toast(classify?'Classification corrected with audit history.':'Noncash debt settlement recorded; fund cash unchanged.');}
 catch(e){toast(e.message,true);btn.disabled=false;}return true;
}
function transactionsPage(){let d=UI.data,s=d.summary,m=d.asset_sources||{},entries=d.activity.filter(x=>UI.cashFilter==='All'||x.kind===UI.cashFilter);return `${pageHeader('CASH MANAGEMENT','Cashbook','One reliable history of money entering and leaving the business.',`${dateControl()} ${actionButton('Capital infusion','capital','outline','plus')} ${actionButton('Record outflow','outflow','primary','arrow-up-right')} <button class="btn outline" data-funding-settle>Owner-paid debt settlement</button>`)}<div class="metric-strip"><div class="metric-tile"><small>Capital received</small><strong>${fmt(s.capital)}</strong><em>Includes borrowed funding</em></div><div class="metric-tile"><small>Net loan releases</small><strong>${fmt(s.net_releases)}</strong><em>Gross less voided releases</em></div><div class="metric-tile"><small>Collection receipts</small><strong>${fmt(s.collections)}</strong><em>All principal + interest</em></div><div class="metric-tile"><small>Other cash outflows</small><strong>${fmt(s.outflows)}</strong><em>Withdrawal, fees and repayments</em></div></div><div class="metric-strip"><div class="metric-tile"><small>Your withdrawals</small><strong>${fmt(m.owner_draws||0)}</strong></div><div class="metric-tile"><small>Partner commissions paid</small><strong>${fmt(m.partner_commissions_paid||0)}</strong></div><div class="metric-tile"><small>Actual lending expenses</small><strong>${fmt(Math.max(0,(m.operating_expenses||0)-(m.partner_commissions_paid||0))+(m.financing_costs||0))}</strong></div><div class="metric-tile"><small>Debt principal repayments</small><strong>${fmt(m.external_repayments||0)}</strong></div></div><div class="callout">${icon('info')}<div><strong>Cash bridge</strong><p>${fmt(s.capital)} capital − ${fmt(s.releases)} gross releases + ${fmt(s.release_reversals||0)} voided releases + ${fmt(s.collections)} net receipts − ${fmt(s.outflows)} other outflows = <strong style="display:inline">${fmt(s.cash)} cash</strong>. Owner withdrawals and capital repayments are not automatically treated as operating expenses.</p></div></div><section class="panel panel-pad">${panelTitle('Cash movements','Source-linked, auditable transaction history',`<button class="panel-link" id="download-csv">${icon('download')} Export CSV</button>`)}<div class="cash-ledger-tabs">${['All','Collection','Release','Loan void','Capital','Outflow'].map(x=>`<button data-cash-filter="${x}" class="${UI.cashFilter===x?'active':''}">${x}</button>`).join('')}</div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Transaction</th><th>Date</th><th>Reference</th><th>Type</th><th class="text-right">Cash impact</th><th>Correction</th></tr></thead><tbody>${entries.map(x=>`<tr><td><strong>${esc(x.title)}</strong><span class="cell-sub">${esc(x.subtitle)}</span></td><td>${short(x.date)}</td><td class="mono">${esc(x.id)}</td><td>${badge(x.kind)}</td><td class="mono ${x.amount<0?'negative':'positive'} text-right">${x.amount<0?'−':'+'}${fmt(Math.abs(x.amount))}</td><td>${UI.asof===today()&&['Capital','Outflow'].includes(x.kind)?`<button class="v38-action-btn" data-cash-edit="${esc(x.kind)}" data-cash-id="${esc(x.id)}">Edit classification</button>`:'—'}</td></tr>`).join('')}</tbody></table></div>${entries.length?'':'<div class="empty">No matching transactions.</div>'}</section>`}
function reportsPage(){let {summary:s,monthly,concentration}=UI.data;let loanSummary=UI.data.products.map(p=>{let list=UI.data.loans.filter(l=>l.product_id===p.id);return {...p,count:list.length,active:list.filter(l=>l.status!=='Settled'&&l.status!=='Voided').length,principal:list.reduce((a,l)=>a+l.principal_outstanding,0),interest:list.reduce((a,l)=>a+l.paid_interest,0)}});return `${pageHeader('BUSINESS INTELLIGENCE','The performance room','Deeper insights into profitability, liquidity, lending activity, and concentration.',`${dateControl()} <button class="btn outline" id="download-csv">${icon('download')} Export report</button>`)}
 <div class="schedule-stat-grid">${kpi('Monthly contractual interest',fmt(s.monthly_interest_run_rate),'circle-dollar-sign','Active loans · flat monthly run-rate')}${kpi('Scheduled final due',s.scheduled_final_collection_date?short(s.scheduled_final_collection_date):'—','calendar-days','Latest maturity among active contracts')}${kpi('Capital utilization',s.capital_deployed_pct.toFixed(2)+'%','layers',fmt(s.principal_outstanding)+' principal / '+fmt(s.available_capital)+' assets')}${kpi('Collection coverage',UI.data.collection_intelligence.collection_coverage_pct==null?'—':UI.data.collection_intelligence.collection_coverage_pct.toFixed(1)+'%','chart-no-axes-combined','Amount applied to scheduled dues through as-of')}</div>
 <section class="panel panel-pad aging-panel">${panelTitle('Past-due aging','Unpaid installment balances grouped by days past contractual due date',`<button class="panel-link" data-page="schedule">Open collection planner ${icon('arrow-right')}</button>`)}
 <div class="aging-columns">${UI.data.collection_intelligence.aging.map(x=>`<div><span>${x.label}</span><strong>${fmt(x.amount)}</strong><small>${x.installments} installment(s)</small></div>`).join('')}</div></section>
 <div class="cards3"><div class="small-card"><div class="top">${icon('circle-dollar-sign')} Realized interest receipts</div><p>Interest actually received from borrowers; not accrued or projected earnings.</p><strong>${fmt(s.interest_collected)}</strong></div><div class="small-card"><div class="top">${icon('banknote')} Funding finance cost</div><p>Recorded financing charges attributable to borrowed capital.</p><strong>${fmt(s.financing_cost)}</strong></div><div class="small-card"><div class="top">${icon('activity')} Interest less financing charges</div><p>Cash-basis margin before other operating expenses, credit losses, and taxes.</p><strong>${fmt(s.net_interest_cash)}</strong></div></div><div class="split"><section class="panel panel-pad">${panelTitle('Principal distribution','Client-level lending concentration')}${concentration.map(x=>`<div class="bar-entry"><div class="bar-entry-top"><strong>${esc(x.name)}</strong><span>${fmt(x.amount)}</span></div><div class="bar-track"><span style="width:${Math.min(x.share,100)}%"></span></div><small>${x.active_loans} live loan(s) · ${x.share}% of outstanding portfolio</small></div>`).join('')}</section><section class="panel panel-pad">${panelTitle('Products performance','Contractual product families')}<table class="compact-table"><thead><tr><th>Product</th><th>Loans</th><th>Exposure</th></tr></thead><tbody>${loanSummary.map(p=>`<tr><td><strong>${esc(p.name)}</strong><span class="cell-sub">${(p.monthly_rate*100).toFixed(0)}% monthly, flat</span></td><td>${p.count}</td><td class="mono">${fmt(p.principal)}</td></tr>`).join('')}</tbody></table><div class="insight-note">${icon('info')}<div><strong>Interest method retained</strong><p>Imported loans use flat interest: principal × monthly rate × contract months. Historical installment dates and payment allocation are preserved.</p></div></div></section></div><section class="panel panel-pad">${panelTitle('Monthly financial movement','Transaction-backed time series from September 2025')}<div style="overflow:auto"><table class="data-table"><thead><tr><th>Period</th><th>Capital</th><th>Gross releases</th><th>Loan voids</th><th>Collections</th><th>Other outflows</th><th>Closing cash</th></tr></thead><tbody>${monthly.slice().reverse().map(x=>`<tr><td><strong>${esc(x.month)}</strong></td><td>${fmt(x.capital)}</td><td>${fmt(x.releases)}</td><td>${fmt(x.release_reversals||0)}</td><td>${fmt(x.collections)}</td><td>${fmt(x.outflows)}</td><td><strong>${fmt(x.cash)}</strong></td></tr>`).join('')}</tbody></table></div></section><p class="footnote">Reports are calculated from posted transactions as of the selected date. These are management reports, not a full IFRS financial statement. Loan loss provisioning, accrual income, and taxes require separately defined accounting policies.</p>`}
function controlsPage(){
 const d=UI.data,live=d.live_integrity||{checks:[],clear_checks:0,total_checks:0,receipt_split_issues:[],allocation_issues:[],duplicate_references:[]};
 const issueCount=live.checks.reduce((n,c)=>n+Number(c.issues||0),0);
 const checks=live.checks.map(c=>`<div class="v36-check ${c.passed?'v36-check-pass':'v36-check-review'}"><span class="v36-check-icon">${icon(c.passed?'check-circle-2':'alert-triangle')}</span><span><strong>${esc(c.label)}</strong><small>${esc(c.note)}</small></span><span class="v36-check-status">${c.passed?'Clear':`${c.issues} review`}</span></div>`).join('');
 const allocation=(live.allocation_issues||[]).map(x=>`<tr><td><button class="table-text-link" data-loan-id="${esc(x.loan_id)}">${esc(x.loan_id)}</button><span class="cell-sub">${esc(x.borrower_name)}</span></td><td>${fmt(x.principal_over)}</td><td>${fmt(x.interest_over)}</td><td>${fmt(x.gross_over)}</td></tr>`).join('');
 const receipts=(live.receipt_split_issues||[]).map(x=>`<tr><td>${esc(x.receipt_id)}</td><td>${esc(x.loan_id)}</td><td>${fmt(x.amount)}</td><td>${fmt(x.allocated)}</td></tr>`).join('');
 const duplicates=(live.duplicate_references||[]).map(x=>`<div class="v36-ref-line"><strong>${esc(x.reference)}</strong><small>${x.ids.map(esc).join(' · ')}</small></div>`).join('');
 return `${pageHeader('ASSURANCE & TRACEABILITY','Data integrity center','Checks based on posted transactions as of the selected date.',`${dateControl()} <a class="btn outline" href="/api/export" download>${icon('download')} Export JSON</a> <a class="btn outline" href="/api/backup" download>${icon('download')} Ledger backup</a>`)}
 <section class="v36-integrity-summary panel"><div><span class="v31-eyebrow">LIVE LEDGER HEALTH</span><strong>${live.clear_checks} / ${live.total_checks} checks clear</strong><p>${issueCount?`${issueCount} item(s) for review from current transaction records.`:'No exceptions detected by the current automated checks.'}</p></div><div class="v36-integrity-badges"><span>${d.loans.length} loans</span><span>${d.payments.length} receipt entries</span><span>As of ${short(UI.asof)}</span></div></section>
 <section class="panel v36-check-panel"><div class="v36-head"><h3>Current ledger checks</h3><p>These checks validate recorded arithmetic and allocations; they do not replace independent bank reconciliation.</p></div><div class="v36-check-grid">${checks}</div></section>
 <div class="v36-integrity-sections"><section class="panel v36-integrity-exceptions"><div class="v36-head"><h3>Issues to review</h3><p>Investigate the underlying receipts before making corrections.</p></div>
 ${allocation?`<h4>Loan allocation limits · ${(live.allocation_issues||[]).length}</h4><div class="v36-table-wrap"><table class="data-table"><thead><tr><th>Loan</th><th>Principal over</th><th>Interest over</th><th>Gross over</th></tr></thead><tbody>${allocation}</tbody></table></div>`:''}
 ${receipts?`<h4>Receipt splits · ${(live.receipt_split_issues||[]).length}</h4><div class="v36-table-wrap"><table class="data-table"><thead><tr><th>Receipt</th><th>Loan</th><th>Gross amount</th><th>Principal + interest</th></tr></thead><tbody>${receipts}</tbody></table></div>`:''}
 ${duplicates?`<h4>Repeated external receipt references · ${(live.duplicate_references||[]).length}</h4><div>${duplicates}</div>`:''}
 ${!allocation&&!receipts&&!duplicates?'<div class="v36-clean">No live transaction exceptions detected.</div>':''}
 </section><section class="panel v36-integrity-journal"><div class="v36-head"><h3>Recent audit activity</h3><p>Changes are retained for traceability.</p></div>${d.audit_log.slice(0,12).map(x=>`<div class="activity-row"><span class="activity-symbol">${icon('shield-check')}</span><span class="activity-data"><strong>${esc(x.action)} · ${esc(x.entity)}</strong><small>${esc(x.entity_id)} · ${esc(x.actor)}</small></span><span class="small-muted">${esc(String(x.occurred_at).slice(0,10))}</span></div>`).join('')||'<p class="small-muted">No audit events recorded.</p>'}</section></div>
 <p class="v36-integrity-foot">Imported historical receipt references are checked against current entries. Prior workbook summary figures are not used as the target for today's ledger balances.</p>`;
}

function render(){if(!UI.data)return;document.getElementById('breadcrumb').textContent=HEADINGS[UI.page];document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x.dataset.page===UI.page));document.getElementById('nav-warning').style.display=UI.data.live_integrity?.checks?.some(c=>!c.passed)?'block':'none';if(main.dataset)main.dataset.coveView=UI.page;main.innerHTML=({dashboard,loans:loansPage,borrowers:borrowersPage,collections:collectionsPage,transactions:transactionsPage,reports:reportsPage,schedule:schedulePage,controls:controlsPage}[UI.page])();if(typeof main.querySelector==='function')removeDuplicateTableTitles(main)}
// A table with the exact same title as its page should not repeat that title.
// Distinct section names remain visible and semantic tables keep their column headings.
function removeDuplicateTableTitles(root){
 const normalize=s=>String(s||'').replace(/\s+/g,' ').trim().toLowerCase();
 const title=normalize(root.querySelector('.page-head h1')?.textContent);
 if(!title)return;
 root.querySelectorAll('.table-card > .table-section-header h3, .table-card > .panel-head h3').forEach(heading=>{
  if(normalize(heading.textContent)!==title)return;
  const wrapper=heading.closest('.table-section-header, .panel-head');
  heading.remove();
  if(wrapper && !normalize(wrapper.textContent) && !wrapper.querySelector('button,a,input,select'))wrapper.remove();
 });
}
function modal(title,subtitle,body){modRoot.innerHTML=`<div class="modal-backdrop" id="modal-backdrop"><div class="dialog" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-head"><div><h2>${title}</h2><p>${subtitle}</p></div><button class="close" data-close-modal aria-label="Close dialog">${icon('x')}</button></div><div class="modal-content">${body}</div></div></div>`}
function fld(name,label,type='text',value='',opts=''){return `<div class="field"><label for="${name}">${label}</label><input type="${type}" name="${name}" id="${name}" value="${esc(value)}" ${opts}></div>`}
function sel(name,label,options,selected=''){return `<div class="field"><label for="${name}">${label}</label><select id="${name}" name="${name}">${options.map(x=>`<option value="${esc(x[0])}" ${String(x[0])===String(selected)?'selected':''}>${esc(x[1])}</option>`).join('')}</select></div>`}
function footer(save='Save entry'){return `<div class="form-footer"><button class="btn outline" type="button" data-close-modal>Cancel</button><button type="submit" class="btn primary">${icon('check-circle-2')} ${save}</button></div>`}
function openModal(mode,loanId){if(mode==='borrower')modal('Add a borrower','Start a new client relationship.',`<form id="form-borrower"><div class="form-grid"><div class="field full">${fld('name','Full borrower name','text','','required minlength="2" maxlength="120"')}</div><div class="field full">${fld('contact','Contact number / messaging channel','text','','placeholder="Mobile, Messenger, etc."')}</div></div>${footer('Create borrower')}</form>`);
if(mode==='loan'){let d=UI.data;modal('Create a new loan','Define the loan agreement. Calculations are automatic.',`<form id="form-loan"><div class="form-grid">${sel('borrower_id','Borrower',d.borrowers.map(b=>[b.id,b.name]))}${sel('product_id','Loan product',d.products.map(p=>[p.id,`${p.name} · ${(p.monthly_rate*100).toFixed(0)}% / month`]))}${fld('principal','Loan principal (₱)','number','5000','required min="1" step="0.01"')}${fld('term_months','Term (months)','number','3','required min="1" max="36"')}${fld('release_date','Release date','date',today(),`required max="${today()}"`)}${fld('first_due_date','First installment date','date',addDays(today(),15),'required')}${sel('frequency','Payment frequency',[['Semi-monthly','Twice per month · 15-day intervals'],['Monthly','Monthly']])}</div><div id="loan-preview" class="form-preview"></div><div class="form-hint">Product limits are enforced. Interest is calculated using the same flat-rate method as your existing loan records. Original loan records are never overwritten.</div>${footer('Release & create loan')}</form>`);updateLoanPreview()}
if(mode==='payment'){let active=UI.data.loans.filter(l=>l.status!=='Settled'&&l.status!=='Voided');let target=loanId||active[0]?.id;if(!active.length){toast('No open loans to collect',true);return}modal('Record a repayment','Each receipt is permanently linked to a loan.',`<form id="form-payment"><div class="form-grid">${sel('loan_id','Loan account',active.map(l=>[l.id,`${l.id} · ${l.borrower_name}`]),target)}${fld('date','Collection date','date',today(),`required max="${today()}"`)}${fld('amount','Total received (₱)','number','','required min="0.01" step="0.01"')}${sel('method','Payment method',[['GCash','GCash'],['BPI','BPI bank transfer'],['Bank Transfer','Other bank transfer'],['Cash','Cash'],['Other','Other']])}${fld('principal','Allocated principal (₱)','number','','required step="0.01" min="0"')}${fld('interest','Allocated interest (₱)','number','','required step="0.01" min="0"')}<div class="field full"><label>Remarks</label><textarea name="notes" id="notes" placeholder="Payment reference, notes, or collector..."></textarea></div></div><div id="payment-preview" class="form-preview"></div>${footer('Post collection')}</form>`);updatePaymentPreview(true)}
if(mode==='capital')modal('Add capital infusion','Record additional capital introduced to the lending fund.',`<form id="form-capital"><div class="form-grid">${fld('date','Transaction date','date',today(),`required max="${today()}"`)}${fld('amount','Cash received (₱)','number','','required min="0.01" step="0.01"')}${sel('source','Funding source',[['Personal','Personal / owner capital'],['Loan','Borrowed funding'],['Investor','Outside investor'],['Other','Other']])}<div class="field full"><label for="notes">Notes</label><textarea id="notes" name="notes" placeholder="Source, purpose, and supporting reference..."></textarea></div></div>${footer('Post capital')}</form>`);
if(mode==='outflow')modal('Record a cash outflow','Classify withdrawals separately from business expenses.',`<form id="form-outflow"><div class="form-grid">${fld('date','Transaction date','date',today(),`required max="${today()}"`)}${fld('amount','Amount (₱)','number','','required min="0.01" step="0.01"')}${sel('classification','Accounting classification',[['Owner withdrawal','Owner withdrawal'],['Operating expense','Operating expense'],['Financing cost','Financing cost'],['Capital repayment','Capital repayment'],['Other cash outflow','Other cash outflow']])}${sel('category','Transaction type',[['Withdrawal','Withdrawal'],['Service Charge','Service charge'],['Expense','Expense'],['Other','Other']])}<div class="field full">${fld('description','Description','text','','required maxlength="240"')}</div><div class="field full"><label for="notes">Reference / notes</label><textarea id="notes" name="notes" placeholder="Loan ID, invoice or bank reference..."></textarea></div></div>${footer('Post cash outflow')}</form>`);
const map=({borrower:'borrower',loan:'loan',payment:'payment',capital:'capital',outflow:'outflow'});if(mode in map)document.querySelector('.modal-content input:not([type=hidden])')?.focus()}
function addDays(date,n){let d=new Date(date+'T12:00:00');d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function val(id){return document.getElementById(id)?.value||''}
function updateLoanPreview(){let p=UI.data.products.find(x=>x.id===val('product_id'));let principal=Number(val('principal')),term=Number(val('term_months'));if(!p)return;let interest=principal*p.monthly_rate*term;let count=term*(val('frequency')==='Monthly'?1:2);let cap=Number(UI.data.lending_policy?.max_loan_principal||20000),allowed=Math.min(cap,Number(p.max_per_loan||cap));let el=document.getElementById('loan-preview');if(el)el.innerHTML=`<div><small>Contract interest</small><strong>${fmt(interest)}</strong></div><div><small>Each installment · ${count} payments</small><strong>${fmt(count?(principal+interest)/count:0)}</strong></div><div><small>Total payable</small><strong>${fmt(principal+interest)}</strong></div><div><small>Maximum for this loan</small><strong>${fmt(allowed)}</strong></div>${principal>allowed?'<span class="badge warn">Over per-loan maximum</span>':''}`}
function updatePaymentPreview(setAmount=false){let loan=UI.data.loans.find(x=>x.id===val('loan_id'));if(!loan)return;let el=document.getElementById('payment-preview');let amt=document.getElementById('amount');if(setAmount){let next=loan.schedule.find(s=>s.due_date>=UI.asof);let valDue=next?next.amount:loan.gross_outstanding;amt.value=Math.min(loan.gross_outstanding,valDue||loan.gross_outstanding).toFixed(2)}let amount=Number(amt.value||0);let remainingGross=loan.gross_outstanding,interest=loan.remaining_interest,principal=loan.principal_outstanding;let frac=loan.payable?loan.interest/loan.payable:0;let allocatedInterest=Math.min(interest,Math.max(0,Math.round(amount*frac*100)/100));let allocatedPrincipal=Math.min(principal,Math.max(0,Math.round((amount-allocatedInterest)*100)/100));allocatedInterest=Math.min(interest,Math.max(0,Math.round((amount-allocatedPrincipal)*100)/100));document.getElementById('principal').value=allocatedPrincipal.toFixed(2);document.getElementById('interest').value=allocatedInterest.toFixed(2);if(el)el.innerHTML=`<div><small>Loan remaining due</small><strong>${fmt(remainingGross)}</strong></div><div><small>Principal remaining</small><strong>${fmt(principal)}</strong></div><div><small>Uncollected interest</small><strong>${fmt(interest)}</strong></div>`}
function showLoan(id){let loan=UI.data.loans.find(l=>l.id===id);if(!loan)return;UI.loanId=id;let receipts=UI.data.payments.filter(x=>x.loan_id===id).sort((a,b)=>b.paid_on.localeCompare(a.paid_on));let s=UI.data.summary;drawRoot.innerHTML=`<div class="drawer-backdrop"><div class="drawer" role="dialog" aria-label="Loan ${id}" aria-modal="true"><div class="drawer-head"><button class="close" data-close-drawer aria-label="Close loan details">${icon('x')}</button><span class="eyebrow">LOAN ACCOUNT · ${loan.id}</span><h2>${esc(loan.borrower_name)}</h2><p>${esc(loan.product_name)} · ${short(loan.release_date)} &nbsp;&nbsp; ${badge(loan.status==='Voided'&&loan.void_kind==='Cancellation'?'Cancelled':loan.status)}</p></div><div class="drawer-body"><div class="drawer-metrics"><div class="drawer-metric"><small>Original principal</small><strong>${fmt(loan.principal)}</strong></div><div class="drawer-metric"><small>Gross balance left</small><strong>${fmt(loan.gross_outstanding)}</strong></div><div class="drawer-metric"><small>Principal remaining</small><strong>${fmt(loan.principal_outstanding)}</strong></div><div class="drawer-metric"><small>Total repaid</small><strong>${fmt(loan.paid)}</strong></div></div><div class="detail-grid"><div><small>Monthly interest · flat</small><strong>${(loan.monthly_rate*100).toFixed(0)}%</strong></div><div><small>Term / maturity</small><strong>${loan.term_months} mo. · ${short(loan.schedule.at(-1)?.due_date)}</strong></div><div><small>Contract interest</small><strong>${fmt(loan.interest)}</strong></div><div><small>Total contractual receivable</small><strong>${fmt(loan.payable)}</strong></div></div>${(UI.data.loan_corrections||[]).some(x=>x.loan_id===loan.id)?`<div class="correction-history"><strong>${(UI.data.loan_corrections||[]).filter(x=>x.loan_id===loan.id).length} audited correction(s)</strong><p>Previous agreement terms and repayment allocations are preserved in the audit trail. Figures are restated to the corrected original agreement.</p>${(UI.data.loan_corrections||[]).filter(x=>x.loan_id===loan.id).slice(-3).reverse().map(c=>`<div>${short(String(c.corrected_at).slice(0,10))} · ${esc(c.reason)}</div>`).join('')}</div>`:''}${loan.status==='Voided'?`<div class="notice" style="margin-top:18px"><strong>${loan.void_kind==='Cancellation'?'Cancelled':'Voided'} ${short(loan.voided_on)}</strong> — ${esc(loan.void_reason||'No reason recorded')}.${loan.void_cash_disposition?` Proceeds: ${esc(loan.void_cash_disposition)}.`:''} Original agreement and receipts remain for audit.</div>`:''}${loan.overdue>0?`<div class="notice" style="margin-top:18px">${fmt(loan.overdue)} in scheduled repayments are past due (${loan.days_past_due} days past due).</div>`:''}<div class="drawer-action">${loan.status!=='Voided'&&UI.asof===today()?`<button class="btn outline" data-edit-loan="${esc(loan.id)}">${icon('edit-3')} Edit loan details</button>`:''}${loan.status!=='Settled'&&loan.status!=='Voided'?`<button class="btn primary" data-modal="payment" data-pay-loan="${loan.id}">${icon('plus')} Record payment</button>`:''}${loan.source==='New entry'&&loan.status!=='Voided'&&UI.asof===today()?`<button class="btn outline void-loan-button" data-void-loan="${esc(loan.id)}">Void test loan</button>`:''}${loan.status!=='Voided'&&UI.asof===today()?`<button class="btn outline cancel-loan-button" data-cancel-loan="${esc(loan.id)}">Cancel loan</button>`:''}<button class="btn outline" data-close-drawer>${icon('arrow-right')} Back to portfolio</button></div><div class="divider"></div><h3 class="section-title">Repayment schedule</h3><table class="drawer-table"><thead><tr><th>Installment</th><th>Due date</th><th>Scheduled</th></tr></thead><tbody>${loan.schedule.map(x=>`<tr><td>Payment ${x.number}</td><td>${short(x.due_date)}</td><td>${fmt(x.amount)}</td></tr>`).join('')}</tbody></table><h3 class="section-title">Collection receipts (${receipts.length})</h3>${receipts.length?`<table class="drawer-table"><thead><tr><th>Reference / Date</th><th>Payment method</th><th>Received</th></tr></thead><tbody>${receipts.map(p=>`<tr><td><strong>${esc(p.id)}</strong><span class="cell-sub">${short(p.paid_on)}</span></td><td>${esc(p.method)}<span class="cell-sub">P ${fmt(p.principal)} · I ${fmt(p.interest)}</span></td><td>${fmt(p.amount)}${p.amount>0&&loan.status!=='Voided'&&!receipts.some(x=>x.reverses_id===p.id)?`<button class="panel-link" style="display:block;margin-top:5px" data-reverse-id="${esc(p.id)}">Reverse</button>`:''}</td></tr>`).join('')}</tbody></table>`:'<p class="small-muted">No payments recorded yet.</p>'}<div class="notice">Payment corrections use a reversal entry and retain the original receipt for audit. Imported source transactions are never physically deleted.</div></div></div></div>`}
// Administrative correction: review server-calculated restatement before writing.
function showEditLoan(id){
 const loan=UI.data.loans.find(l=>l.id===id);
 if(!loan||loan.status==='Voided'||UI.asof!==today()){toast('Open the current, non-voided loan to correct its details.',true);return}
 const monthly=Number(loan.monthly_rate)*100;
 const frequency=loan.schedule.length===loan.term_months?'Monthly':'Semi-monthly';
 UI.correctionDraft=null;UI.correctionPlan=null;
 drawRoot.innerHTML='';
 modal('Correct loan details · '+esc(id), 'Preview a full contractual recomputation before applying changes.',
 `<div class="correction-banner">${icon('shield-check')}<div><strong>Audit-protected correction</strong><p>Use this for data-entry errors, including imported loans. The original agreement and prior receipt allocations are archived. The revised terms restate past reports; this is not a new loan or cash receipt.</p></div></div>
 <form id="form-correct-loan" data-loan="${esc(id)}">
 <div class="form-grid">
 ${sel('correct_borrower_id','Borrower',UI.data.borrowers.map(b=>[b.id,b.name]),loan.borrower_id)}
 ${sel('correct_product_id','Product',UI.data.products.map(p=>[p.id,p.name]),loan.product_id)}
 ${fld('correct_principal','Loan amount (₱)','number',loan.principal,'required min="0.01" step="0.01"')}
 ${fld('correct_monthly_rate_pct','Monthly flat interest (%)','number',Number(monthly.toFixed(6)),'required min="0" max="100" step="0.000001"')}
 ${fld('correct_term_months','Term (months)','number',loan.term_months,'required min="1" max="36" step="1"')}
 ${sel('correct_frequency','Repayment frequency',[['Semi-monthly','Semi-monthly (15 days apart)'],['Monthly','Monthly']],frequency)}
 ${fld('correct_release_date','Original release date','date',loan.release_date,`required max="${today()}"`)}
 ${fld('correct_first_due_date','First installment due','date',loan.schedule[0]?.due_date||addDays(loan.release_date,15),'required')}
 <div class="field full"><label for="correct_reason">Reason for correction (required)</label><textarea name="reason" id="correct_reason" minlength="10" maxlength="500" required placeholder="Explain which loan details were incorrectly encoded, and what evidence supports the correction."></textarea></div>
 </div>
 <div class="correction-hint">Cove will regenerate all installments from the new agreement and recompute remaining balances. Recorded receipt amounts and dates are not changed. If allocations no longer fit, Cove proposes the minimum reallocation needed.</div>
 <div class="form-footer"><button type="button" class="btn outline" data-close-modal>Cancel</button><button class="btn primary" type="submit">${icon('eye')} Preview recalculation</button></div>
 </form><div id="correction-preview" aria-live="polite"></div>`);
}
async function submitLoanCorrection(e){
 const f=e.target;
 if(f.id==='form-correct-loan'){
  e.preventDefault(); const id=f.dataset.loan;const payload={
   borrower_id:f.querySelector('#correct_borrower_id').value,product_id:f.querySelector('#correct_product_id').value,
   principal:f.querySelector('#correct_principal').value,monthly_rate_pct:f.querySelector('#correct_monthly_rate_pct').value,
   term_months:f.querySelector('#correct_term_months').value,frequency:f.querySelector('#correct_frequency').value,
   release_date:f.querySelector('#correct_release_date').value,first_due_date:f.querySelector('#correct_first_due_date').value,
   reason:f.querySelector('#correct_reason').value.trim()
  };
  const btn=f.querySelector('button[type=submit]');btn.disabled=true;
  try{
   const plan=await post('/api/loans/'+encodeURIComponent(id)+'/correction/preview',payload);
   UI.correctionDraft=payload;UI.correctionPlan=plan;
   const pi=plan.receipt_reallocations||[];
   document.getElementById('correction-preview').innerHTML=`<div class="correction-result"><h3>Before saving: financial impact</h3><div class="correction-compare"><div><small>Original principal</small><strong>${fmt(plan.old_loan.principal_cents/100)}</strong></div><div><small>Corrected principal</small><strong>${fmt(plan.new_loan.principal_cents/100)}</strong></div><div><small>Original contract total</small><strong>${fmt(plan.old_loan.payable_cents/100)}</strong></div><div><small>Corrected contract total</small><strong>${fmt(plan.new_loan.payable_cents/100)}</strong></div><div><small>Current balance before</small><strong>${fmt(plan.old_balance_cents/100)}</strong></div><div><small>Current balance after</small><strong>${fmt(plan.new_balance_cents/100)}</strong></div></div><p><strong>Fund cash movement:</strong> ${fmt(plan.cash_change_cents/100)} · ${plan.receipt_count} active receipt(s), ${pi.length} allocation change(s) · ${plan.new_schedule.length} recalculated installment(s).</p>
   ${pi.length?`<details><summary>Inspect ${pi.length} receipt reallocation(s)</summary><table class="drawer-table"><thead><tr><th>Receipt</th><th>Principal before → after</th><th>Interest before → after</th></tr></thead><tbody>${pi.map(x=>`<tr><td>${esc(x.receipt_id)}</td><td>${fmt(x.old_principal_cents/100)} → ${fmt(x.new_principal_cents/100)}</td><td>${fmt(x.old_interest_cents/100)} → ${fmt(x.new_interest_cents/100)}</td></tr>`).join('')}</tbody></table></details>`:''}
   <details><summary>View regenerated repayment schedule</summary><table class="drawer-table"><thead><tr><th>#</th><th>Due date</th><th>Amount</th></tr></thead><tbody>${plan.new_schedule.map(x=>`<tr><td>${x.installment_no}</td><td>${short(x.due_date)}</td><td>${fmt(x.amount_cents/100)}</td></tr>`).join('')}</tbody></table></details>
   <div class="correction-warning">${icon('alert-triangle')} <div><strong>Historical restatement</strong><p>Past dashboard figures and contractual reports will be recalculated from the corrected loan start date. Earlier versions remain accessible in the audit journal. Download a backup before applying to a real loan.</p></div></div>
   <form id="form-confirm-correction" data-loan="${esc(id)}"><div class="field"><label for="correct-confirm-id">Type ${esc(id)} to approve</label><input id="correct-confirm-id" required autocomplete="off" placeholder="${esc(id)}" /></div><label class="void-confirm-check"><input id="correct-acknowledge" type="checkbox" required /> I reviewed the recalculated agreement, prior payments and effect on fund cash.</label><div class="form-footer"><button class="btn outline" type="button" data-close-modal>Cancel</button><button class="btn primary" type="submit">Save audited correction</button></div></form></div>`;
  }catch(err){toast(err.message,true);UI.correctionDraft=null;UI.correctionPlan=null;
    document.getElementById('correction-preview').innerHTML='';}
  finally{btn.disabled=false}
  return true;
 }
 if(f.id==='form-confirm-correction'){
  e.preventDefault();const id=f.dataset.loan;
  if(f.querySelector('#correct-confirm-id').value.trim()!==id){toast('Loan ID confirmation does not match.',true);return true;}
  if(!f.querySelector('#correct-acknowledge').checked){toast('Please acknowledge the financial restatement.',true);return true;}
  if(!UI.correctionDraft||!UI.correctionPlan){toast('Preview the correction again.',true);return true;}
  const btn=f.querySelector('button[type=submit]');btn.disabled=true;
  try{
   const result=await post('/api/loans/'+encodeURIComponent(id)+'/correct',{
    ...UI.correctionDraft,expected_revision:UI.correctionPlan.revision,
    confirm_loan_id:id,acknowledge_restatement:true
   });
   modRoot.innerHTML='';UI.correctionDraft=null;UI.correctionPlan=null;UI.asof=today();await load();showLoan(id);
   toast(`${id} corrected. Original terms and ${result.reallocated_receipts} changed receipt allocation(s) archived.`);
  }catch(err){toast(err.message,true);btn.disabled=false;}
  return true;
 }
 return false;
}
// Cancellation is deliberately distinct from TEST-only voiding. It never reverses real receipts.
// All collection receipts must have an audit-linked reversal before the loan can be cancelled.
function showCancelLoan(id){
 const loan=UI.data.loans.find(l=>l.id===id);
 if(!loan||loan.status==='Voided'||UI.asof!==today()){
   toast('Open the current non-voided loan to request cancellation.',true);return;
 }
 const receipts=UI.data.payments.filter(p=>p.loan_id===id);
 const active=receipts.filter(p=>p.amount>0&&!receipts.some(r=>r.reverses_id===p.id));
 const mapped=(UI.data.cash_allocations||[]).some(x=>(x.source_kind==='loan'&&x.source_id===id)||(x.source_kind==='payment'&&receipts.some(r=>r.id===x.source_id)));
 const extended=(loan.extensions||[]).length>0;
 const linked=(UI.data.outflows||[]).some(o=>String(o.description||'').includes(id)||String(o.notes||'').includes(id));
 const imported=loan.source!=='New entry';
 modal('Cancel loan · '+esc(id),'Audit-preserved cancellation, not permanent deletion.',
 `<form id="form-cancel-loan" data-loan="${esc(id)}">
  <div class="void-warning">${icon('alert-triangle')}<div><strong>Cancellation changes portfolio and cash balances</strong><p>The original loan and payments stay in the audit trail. This adds a dated reversal of the original loan release; previous reporting dates are not silently rewritten. Do not cancel a genuinely outstanding loan.</p></div></div>
  <div class="void-steps"><div><span>1</span> Original loan release <strong>−${fmt(loan.principal)}</strong></div>
  <div><span>2</span> Release reversal if confirmed <strong>+${fmt(loan.principal)}</strong></div>
  <div><span>3</span> Outstanding installments after cancellation <strong>₱0</strong></div></div>
  ${active.length?`<div class="void-warning"><div><strong>Cancellation blocked: ${active.length} active receipt(s)</strong><p>Reverse these receipts individually in the loan details first, only after verifying any money collected was refunded or the postings were fictitious.</p><div class="void-receipts">${active.map(p=>`<div>${esc(p.id)} · ${short(p.paid_on)} <strong>${fmt(p.amount)}</strong></div>`).join('')}</div></div></div>`:''}
  ${mapped?`<div class="void-warning"><strong>Cancellation blocked:</strong> This loan or one of its receipts is assigned to a cash account. Resolve the mapping first.</div>`:''}
  ${extended?`<div class="void-warning"><strong>Cancellation blocked:</strong> An approved loan extension exists. Review its terms first.</div>`:''}
  ${linked?`<div class="void-warning"><strong>Cancellation blocked:</strong> A withdrawal or expense references this loan. Reconcile the related cash entry first.</div>`:''}
  ${imported?`<label class="void-confirm-check"><input id="cancel-imported" type="checkbox" required> I understand this is an imported historical loan; cancelling it will create a difference from the original spreadsheet baseline.</label>`:''}
  <div class="field full"><label for="cancel-funds-state">What happened to the release funds?</label>
   <select id="cancel-funds-state" required><option value="">Choose a verified outcome</option><option value="Never disbursed">No funds were actually disbursed (entry error)</option><option value="Returned in full">All released principal was physically returned to the fund</option></select></div>
  <div class="field full"><label for="cancel-reason">Cancellation reason (12–500 characters)</label><textarea id="cancel-reason" minlength="12" maxlength="500" required placeholder="Explain the incorrect loan entry or return of loan proceeds"></textarea></div>
  <div class="field full"><label for="cancel-confirm-id">Type ${esc(id)} to confirm</label><input id="cancel-confirm-id" type="text" required autocomplete="off" placeholder="${esc(id)}"></div>
  <label class="void-confirm-check"><input id="cancel-cash-confirmed" type="checkbox" required> I verified the cash outcome and confirm that no unsettled loan principal or borrower collections remain.</label>
  <div class="form-footer"><button type="button" class="btn outline" data-close-modal>Keep loan</button><button type="submit" class="btn danger-void" ${active.length||mapped||extended||linked?'disabled title="Resolve blocking transactions first"':''}>Cancel loan · retain audit record</button></div>
 </form>`);
 modRoot.querySelector('#cancel-reason')?.focus();
}
async function submitCancelLoan(e){
 const f=e.target;
 if(f.id!=='form-cancel-loan')return false;
 e.preventDefault();
 const id=f.dataset.loan;
 if(val('cancel-confirm-id').trim()!==id){toast('The confirmation loan ID does not match.',true);return true;}
 const loan=UI.data.loans.find(l=>l.id===id);
 if(!loan){toast('Loan no longer exists in the current snapshot. Refresh.',true);return true;}
 const receipts=UI.data.payments.filter(p=>p.loan_id===id);
 const active=receipts.filter(p=>p.amount>0&&!receipts.some(r=>r.reverses_id===p.id));
 if(active.length){toast('Reverse active receipts first; no cancellation was posted.',true);return true;}
 const submit=f.querySelector('[type=submit]');submit.disabled=true;
 try{
   await post('/api/loans/'+encodeURIComponent(id)+'/cancel',{
    confirm_loan_id:id,expected_principal_cents:Math.round(loan.principal*100),
    expected_active_receipt_ids:[],reason:val('cancel-reason').trim(),
    cash_disposition:val('cancel-funds-state'),funds_confirmed:document.getElementById('cancel-cash-confirmed').checked,
    confirm_imported:loan.source!=='New entry'&&document.getElementById('cancel-imported')?.checked===true
   });
   modRoot.innerHTML='';drawRoot.innerHTML='';UI.asof=today();await load();showLoan(id);
   toast(id+' cancelled with a dated release reversal; loan and receipts retained for audit.');
 }catch(err){toast(err.message,true);submit.disabled=false;}
 return true;
}
function showVoidLoan(id){
 const loan=UI.data.loans.find(l=>l.id===id);
 if(!loan||loan.source!=='New entry'||loan.status==='Voided'||UI.asof!==today()){
   toast('Only a current, newly entered test loan can be voided. Open today’s portfolio first.',true);return;
 }
 const receipts=UI.data.payments.filter(p=>p.loan_id===id);
 const active=receipts.filter(p=>p.amount>0&&!receipts.some(r=>r.reverses_id===p.id)).sort((a,b)=>a.id.localeCompare(b.id));
 const reversal=active.reduce((total,p)=>total+p.amount,0);
 modal('Void test loan · '+esc(id),'This cannot be undone. Cove will preserve all original records.',
 `<form id="form-void-loan" data-loan="${esc(id)}">
  <div class="void-warning">${icon('alert-triangle')} <div><strong>Test entries only</strong><p>Do not use this if funds were actually released, received, or refunded. Reconcile real cash movements separately. Imported loans cannot be voided.</p></div></div>
  <div class="void-steps"><div><span>1</span> Reverse ${active.length} open test receipt(s) <strong>${fmt(reversal)}</strong></div>
  <div><span>2</span> Void original loan release <strong>+${fmt(loan.principal)}</strong></div>
  <div><span>3</span> Expected change in cash <strong>${fmt(loan.principal-reversal)}</strong></div></div>
  <p class="small-muted">Each reversal posts on today's Philippine date. Older as-of reports remain unchanged. The system completes both actions atomically or makes no changes.</p>
  <div class="void-receipts"><strong>Receipts to reverse</strong>${active.length?active.map(p=>`<div>${esc(p.id)} · ${short(p.paid_on)} <strong>${fmt(p.amount)}</strong></div>`).join(''):'<div>No unreversed test receipts remain.</div>'}</div>
  <div class="field full"><label for="void-reason">Reason for void (10–500 characters)</label><textarea id="void-reason" required minlength="10" maxlength="500" placeholder="Example: Test loan and test collections created during acceptance testing"></textarea></div>
  <div class="field full"><label for="void-confirm-id">Type ${esc(id)} to confirm</label><input id="void-confirm-id" type="text" required autocomplete="off" placeholder="${esc(id)}"></div>
  <label class="void-confirm-check"><input id="void-test-only" type="checkbox" required> I confirm all related entries are tests and no unsettled real funds changed hands.</label>
  <div class="form-footer"><button class="btn outline" type="button" data-close-modal>Keep loan</button><button class="btn danger-void" type="submit">Void loan and reverse receipts</button></div>
 </form>`);
 modRoot.querySelector('#void-reason')?.focus();
}
async function submitVoidLoan(e){
 const f=e.target;
 if(f.id!=='form-void-loan')return false;
 e.preventDefault();
 const id=f.dataset.loan;
 if(val('void-confirm-id').trim()!==id){toast('The confirmation ID does not match',true);return true;}
 if(!document.getElementById('void-test-only').checked){toast('Test-only confirmation is required',true);return true;}
 const loan=UI.data.loans.find(l=>l.id===id);
 const receipts=UI.data.payments.filter(p=>p.loan_id===id);
 const active=receipts.filter(p=>p.amount>0&&!receipts.some(r=>r.reverses_id===p.id)).map(p=>p.id).sort();
 const submit=f.querySelector('[type=submit]');submit.disabled=true;
 try{
   const result=await post('/api/loans/'+encodeURIComponent(id)+'/void',{
     confirm_loan_id:id,expected_principal_cents:Math.round(loan.principal*100),
     expected_active_receipt_ids:active,reason:val('void-reason').trim(),test_only:true
   });
   modRoot.innerHTML='';drawRoot.innerHTML='';UI.asof=today();await load();showLoan(id);
   toast(`${id} voided; ${result.reversed_receipts_count} receipt(s) reversed.`);
 }catch(err){toast(err.message,true);submit.disabled=false;}
 return true;
}
async function submitForm(e){if(await submitFundingForm(e))return;if(await submitLoanCorrection(e))return;if(await submitVoidLoan(e))return;if(await submitCancelLoan(e))return;if(!e.target.id.startsWith('form-'))return;e.preventDefault();let f=e.target,kind=f.id.replace('form-','');let payload=Object.fromEntries(new FormData(f));let paths={borrower:'/api/borrowers',loan:'/api/loans',payment:'/api/payments',capital:'/api/capital',outflow:'/api/outflows'};let button=f.querySelector('[type=submit]');button.disabled=true;try{let result=await post(paths[kind],payload);modRoot.innerHTML='';drawRoot.innerHTML='';UI.asof=today();await load();toast(`${kind[0].toUpperCase()+kind.slice(1)} ${result.id} saved to the ledger`);if(kind==='loan')showLoan(result.id)}catch(error){toast(error.message,true);button.disabled=false}}
function downloadCSV(){
 const forReports=UI.page==='reports',forCollections=UI.page==='collections';
 const list=forReports?UI.data.monthly:forCollections?UI.data.payments:UI.data.activity;
 const headings=forReports?['month','capital','releases','release_reversals','collections','outflows','cash']:forCollections?['id','source_ref','borrower_name','loan_id','paid_on','method','amount','principal','interest']:['id','date','title','subtitle','kind','amount'];
 const safeCell=value=>{let str=String(value??'');if(/^[\s]*[=+@-]/.test(str)&&!/^-[0-9]+(?:\.[0-9]+)?$/.test(str))str="'"+str;return '"'+str.replaceAll('"','""')+'"'};
 const csv=[headings.map(safeCell).join(','),...list.map(x=>headings.map(y=>safeCell(x[y])).join(','))].join('\r\n');
 const url=URL.createObjectURL(new Blob(['\uFEFF',csv],{type:'text/csv;charset=utf8'}));let a=document.createElement('a');a.href=url;a.download=forReports?'cove-monthly-report.csv':forCollections?'cove-collection-register.csv':'cove-transaction-ledger.csv';a.click();URL.revokeObjectURL(url);
}
document.addEventListener('click',async e=>{let t=e.target.closest('[data-page],[data-modal],[data-loan-id],[data-close-modal],[data-close-drawer],[data-filter],[data-cash-filter],[data-collection-filter],[data-schedule-filter],[data-range],[data-asset-range],[data-interest-view],[data-reverse-id],[data-void-loan],[data-cancel-loan],[data-edit-loan],[data-cash-edit],[data-funding-settle],#download-csv,#download-asset-csv,#quick-refresh,#mobile-menu,#sidebar-scrim');if(!t)return;if(t.dataset.page){navigate(t.dataset.page);return}if(t.dataset.closeModal!==undefined){modRoot.innerHTML='';return}if(t.dataset.closeDrawer!==undefined){drawRoot.innerHTML='';return}if(t.dataset.modal){if(t.dataset.modal==='payment')drawRoot.innerHTML='';openModal(t.dataset.modal,t.dataset.payLoan);return}if(t.dataset.loanId){showLoan(t.dataset.loanId);return}if(t.dataset.filter){UI.filter=t.dataset.filter;render();return}if(t.dataset.cashFilter){UI.cashFilter=t.dataset.cashFilter;render();return}if(t.dataset.collectionFilter){UI.collectionFilter=t.dataset.collectionFilter;render();return}if(t.dataset.scheduleFilter){UI.scheduleFilter=t.dataset.scheduleFilter;render();return}if(t.dataset.range){UI.chartRange=Number(t.dataset.range)===6?6:12;render();return}if(t.dataset.assetRange){UI.assetRange=['6','12','all'].includes(t.dataset.assetRange)?t.dataset.assetRange:'all';render();return}if(t.dataset.interestView){UI.interestChartMode=t.dataset.interestView==='scheduled'?'scheduled':'received';render();return}if(t.id==='download-asset-csv'){exportAssetBridge();return}if(t.id==='download-csv'){downloadCSV();return}if(t.id==='quick-refresh'){await load(true);return}if(t.id==='sidebar-scrim'){document.querySelector('.sidebar').classList.remove('open');t.classList.remove('open');document.getElementById('mobile-menu')?.setAttribute('aria-expanded','false');return}if(t.id==='mobile-menu'){let expanded=document.querySelector('.sidebar').classList.toggle('open');document.getElementById('sidebar-scrim')?.classList.toggle('open',expanded);t.setAttribute('aria-expanded',String(expanded));return}if(t.dataset.cashEdit){editCashbookClassification(t.dataset.cashEdit,t.dataset.cashId);return}if(t.dataset.fundingSettle!==undefined){showOwnerSettlement();return}if(t.dataset.editLoan){showEditLoan(t.dataset.editLoan);return}if(t.dataset.cancelLoan){showCancelLoan(t.dataset.cancelLoan);return}if(t.dataset.voidLoan){showVoidLoan(t.dataset.voidLoan);return}if(t.dataset.reverseId){let reason=window.prompt(`Enter correction reason for ${t.dataset.reverseId}. The original receipt will remain in the audit history:`);if(reason===null)return;try{await post('/api/payments/'+t.dataset.reverseId+'/reverse',{reason});drawRoot.innerHTML='';await load();toast('Reversal posted to the ledger')}catch(err){toast(err.message,true)}return}});
document.addEventListener('change',e=>{if(e.target.closest('#form-correct-loan')){UI.correctionDraft=null;UI.correctionPlan=null;const out=document.getElementById('correction-preview');if(out)out.innerHTML='';}let id=e.target.id;if(id==='date-asof'){UI.asof=e.target.value||today();load();return}if(['product_id','principal','term_months','frequency'].includes(id))updateLoanPreview();if(id==='loan_id'){updatePaymentPreview(true);return}if(id==='amount'&&e.target.closest('#form-payment'))updatePaymentPreview(false)});
document.addEventListener('input',e=>{if(e.target.closest('#form-correct-loan')){UI.correctionDraft=null;UI.correctionPlan=null;const out=document.getElementById('correction-preview');if(out)out.innerHTML='';}if(['loan-search','borrower-search','collection-search','schedule-search'].includes(e.target.id)){let cursor=e.target.selectionStart;if(e.target.id==='schedule-search')UI.scheduleSearch=e.target.value;else UI.query=e.target.value;let tbody=e.target.closest('.toolbar');if(UI.page==='loans'){let filtered=filteredLoans();let current=document.getElementById('main');let focused=e.target;let pos=focused.selectionStart;render();let replacement=document.getElementById('loan-search');replacement.focus();replacement.setSelectionRange(pos,pos)}else{render();let replacement=document.getElementById(e.target.id);replacement?.focus();replacement?.setSelectionRange(cursor,cursor)}return}if(['principal','term_months'].includes(e.target.id)&&e.target.closest('#form-loan'))updateLoanPreview();if(e.target.id==='amount'&&e.target.closest('#form-payment'))updatePaymentPreview(false)});
document.addEventListener('submit',submitForm);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('tr[data-loan-id]')){e.preventDefault();showLoan(e.target.dataset.loanId);return}if(e.key==='Escape'){modRoot.innerHTML='';drawRoot.innerHTML=''}});
load();
