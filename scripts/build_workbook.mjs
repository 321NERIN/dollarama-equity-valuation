import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Workbook, SpreadsheetFile, FileBlob } from '@oai/artifact-tool';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = async name => JSON.parse(await fs.readFile(path.join(root, name), 'utf8'));
const annual = await read('data/processed/financial_statements.json');
const interim = await read('data/processed/interim_financials.json');
const operating = await read('data/processed/operating_inputs.json');
const interimOperating = await read('data/processed/interim_operating_inputs.json');
const sources = await read('data/source_register.json');
const outDir = path.join(root, 'model');
await fs.mkdir(outDir, { recursive: true });

const wb = Workbook.create({ defaultFont: 'Helvetica Neue' });
const names = ['Cover','Summary','Assumptions','Operating Model','Capital','Working Capital',
  'Forecast IS','Forecast BS','Forecast CF','Actuals IS','Actuals BS','Actuals CF',
  'Source Data','Source Register','Checks','Start Here'];
const sheets = Object.fromEntries(names.map(name => [name, wb.worksheets.add(name)]));
const q = name => `'${name}'`;
const cell = (s, a) => sheets[s].getRange(a);
const put = (s, a, v) => { cell(s,a).values = [[v]]; };
const formula = (s, a, f) => { cell(s,a).formulas = [[f]]; };
const R = (s,a) => `${q(s)}!${a}`;
const money = '#,##0;(#,##0);"-"';
const pct = '0.0%;(0.0%);0.0%';
const colors = { dark:'#133E35', light:'#E5EEEA', gray:'#F2F2F2', blue:'#0000FF',
  green:'#008000', black:'#18211E', amber:'#FFF2CC', red:'#9C0006' };
const columns = ['C','D','E','F','G','H','I','J','K'];
const forecastColumns = ['E','G','H','I','J','K'];
const prior = { E:'D', G:'F', H:'G', I:'H', J:'I', K:'J' };

function title(name, label, last='K', rows=220) {
  const s=sheets[name]; s.showGridLines=false;
  s.getRange(`A1:Q${rows}`).format.font={name:'Helvetica Neue',size:10,color:colors.black};
  s.getRange(`A1:Q${rows}`).format.verticalAlignment='center';
  s.getRange('A1:A220').format.columnWidth=2;
  s.getRange('B1:B220').format.columnWidth=43;
  s.getRange(`C1:${last}220`).format.columnWidth=14;
  s.getRange(`B1:${last}${rows}`).format.rowHeight=15;
  put(name,'B2',label); put(name,'B3',name);
  cell(name,'B2').format.font={size:14,bold:true,color:colors.dark};
  cell(name,`B2:${last}2`).format.borders={bottom:{style:'thin',color:'#A7BBB3'}};
  cell(name,'B2').format.rowHeight=23;
  cell(name,`C5:${last}${rows}`).format.horizontalAlignment='right';
  cell(name,`C5:${last}${rows}`).setNumberFormat(money);
}
function band(s,row,label,last='K') {
  put(s,`A${row}`,'x'); put(s,`B${row}`,label);
  cell(s,`A${row}`).format.font.color='#BBC8C1';
  cell(s,`B${row}:${last}${row}`).format.fill=colors.light;
  cell(s,`B${row}:${last}${row}`).format.font.bold=true;
}
function total(s,row,last='K') {
  cell(s,`B${row}:${last}${row}`).format.font.bold=true;
  cell(s,`B${row}:${last}${row}`).format.borders={top:{style:'thin',color:'#A7BBB3'}};
}
function link(s,a,target) { formula(s,a,`=${target}`); cell(s,a).format.font.color=colors.green; }
function calendar(s) {
  put(s,'B5','CAD thousands unless stated otherwise'); cell(s,'B5').format.font.italic=true;
  const labels=['FY2026A','Q3 FY2027A YTD','Q4 FY2027E','FY2027E','FY2028E','FY2029E','FY2030E','FY2031E','FY2032E'];
  labels.forEach((label,i)=>put(s,`${columns[i]}7`,label));
  for (const c of columns) {
    link(s,`${c}8`,R('Assumptions',`${c}8`));
    link(s,`${c}9`,R('Assumptions',`${c}9`));
    cell(s,`${c}8`).setNumberFormat('mm/dd/yy'); cell(s,`${c}9`).setNumberFormat('0.00');
  }
  put(s,'B8','Period end'); put(s,'B9','Days in reporting period');
  cell(s,'C7:K7').format.fill=colors.gray; cell(s,'F7').format.fill='#DDEBF7';
  cell(s,'C7:K9').format.horizontalAlignment='center';
  cell(s,'C7:K7').format.wrapText=true; cell(s,'C7:K7').format.rowHeight=30;
  sheets[s].freezePanes.freezeRows(9); sheets[s].freezePanes.freezeColumns(2);
}
for (const n of names.filter(n=>n!=='Cover')) title(n,
  n.startsWith('Actuals')?'Reported historical financial statements':
  n==='Source Data'?'Reported observations and calculation inputs':
  n==='Source Register'?'Official document register':
  n==='Summary'?'Dollarama financial forecast':n,
  n==='Summary'?'M':n==='Source Data'?'S':n==='Source Register'?'I':n.startsWith('Actuals')?'H':n==='Start Here'?'C':'K');

// Keep source observations intact. Statements and schedules link to column H.
const dataRows=[]; const sourceMap=new Map();
function addSource(prefix, record, statement, scope='Consolidated') {
  const key=`${prefix}|${record.fiscal_year}|${statement}|${scope}|${record.metric}`;
  if (sourceMap.has(key)) throw new Error(`Duplicate source key ${key}`);
  const row=12+dataRows.length;
  sourceMap.set(key,row);
  const classification=record.reported_or_derived || (record.status?.startsWith('reported')?'reported':record.classification||'reported');
  const url=(record.source_url||'')+(record.pdf_page?`#page=${record.pdf_page}`:'');
  dataRows.push([key,record.period_end||'',statement,scope,record.metric,record.label||record.metric,
    Number(record.value),record.unit,record.source_id,Number(record.printed_page)||null,
    Number(record.pdf_page)||null,record.source_section||'',classification,record.status||'',
    record.notes||'',url,record.raw_value??null,record.transformation||'']);
  return row;
}
for (const r of annual.observations) addSource('annual',r,r.statement);
for (const r of interim.observations) addSource('interim',r,r.statement);
for (const r of operating.observations) addSource('operating',r,'Operating',r.scope);
for (const r of interimOperating.observations) addSource('interimOperating',r,'Operating',r.scope);
for (const g of operating.guidance.filter(g=>g.lower!==null&&g.lower!==undefined)) {
  for (const bound of ['lower','upper']) addSource('guidance',{...g,metric:`${g.metric}_${bound}`,
    value:g[bound],status:'management_guidance',reported_or_derived:'management_guidance'},'Guidance',g.scope);
}
const atoSource=sources.find(s=>s.source_id==='ATO_COMPANY_TAX');
if (atoSource) addSource('tax',{fiscal_year:2026,period_end:'2026-06-30',metric:'standard_company_tax_rate',
  value:30,unit:'percent',source_id:atoSource.source_id,source_url:atoSource.url,
  source_section:'Companies other than base rate entities',status:'reported_verified',
  reported_or_derived:'reported',notes:'Current standard statutory rate. Holding it unchanged is a forecast assumption.'},'Tax','Australia');
const dataHeaders=['Observation key','Period end','Statement','Scope','Metric','Reported label','Value','Unit',
  'Source ID','Printed page','PDF page','Section','Classification','Review status','Qualification','Official document',
  'Original displayed value','Transformation'];
cell('Source Data','B11:S11').values=[dataHeaders];
cell('Source Data',`B12:S${11+dataRows.length}`).values=dataRows;
cell('Source Data','B11:S11').format.fill=colors.gray;
cell('Source Data','B11:S11').format.font.bold=true;
cell('Source Data',`H12:H${11+dataRows.length}`).format.font.color=colors.blue;
cell('Source Data',`H12:H${11+dataRows.length}`).setNumberFormat('#,##0.00;(#,##0.00);"-"');
cell('Source Data','B1:B900').format.columnWidth=52;
cell('Source Data','C1:G900').format.columnWidth=22;
cell('Source Data','P1:P900').format.columnWidth=70;
cell('Source Data','Q1:Q900').format.columnWidth=28;
for(let i=0;i<dataRows.length;i++) {
  const r=12+i; const url=dataRows[i][15];
  if(url){formula('Source Data',`Q${r}`,`=HYPERLINK("${url}","${dataRows[i][8]} p.${dataRows[i][10]||''}")`);
    cell('Source Data',`Q${r}`).format.font={color:colors.green,underline:'single'};}
}
sheets['Source Data'].freezePanes.freezeRows(11); sheets['Source Data'].freezePanes.freezeColumns(2);
const src=(prefix,year,statement,metric,scope='Consolidated')=>{
  const key=`${prefix}|${year}|${statement}|${scope}|${metric}`;
  if(!sourceMap.has(key)) throw new Error(`Missing source observation ${key}`);
  return R('Source Data',`H${sourceMap.get(key)}`);
};
const av=(y,st,m)=>src('annual',y,st,m);
const iv=(st,m)=>src('interim',2027,st,m);
const ov=(scope,m)=>src('operating',2026,'Operating',m,scope);
const yv=(scope,m)=>src('interimOperating',2027,'Operating',m,scope);

cell('Source Register','B7:I7').values=[['Source ID','Publisher','Title','Period end','Published','Reviewed','Type','Official link']];
sources.forEach((s,i)=>{
  const r=i+8;cell('Source Register',`B${r}:I${r}`).values=[[s.source_id,s.issuer,s.title,s.period_end||'',
    s.published_date||'',s.accessed_date,s.document_type,s.url]];
  formula('Source Register',`I${r}`,`=HYPERLINK("${s.url}","Open official document")`);
  cell('Source Register',`I${r}`).format.font={color:colors.green,underline:'single'};
});
cell('Source Register','D1:D40').format.columnWidth=62;
cell('Source Register','B1:C40').format.columnWidth=28;
cell('Source Register','I1:I40').format.columnWidth=28;

// Face-statement views preserve blanks for lines that were not presented.
const actualRows={};
const preferred={
 IS:['revenue','cost_of_sales','gross_profit','sga','depreciation_amortization_is','equity_accounted_earnings_raw',
 'operating_income','equity_derivative_gain_raw','net_financing_costs','earnings_before_tax','income_taxes','net_income'],
 BS:['cash','accounts_receivable','income_taxes_receivable','distributions_receivable','prepaid_expenses','inventories',
 'current_derivative_assets','total_current_assets','right_of_use_assets','ppe','intangible_assets','goodwill',
 'equity_accounted_investments','equity_derivative_asset','deferred_tax_assets','other_noncurrent_assets','total_assets',
 'accounts_payable_accruals','dividend_payable','current_derivative_liabilities','income_taxes_payable','current_debt',
 'current_lease_liabilities','total_current_liabilities','noncurrent_provisions_other','noncurrent_debt',
 'noncurrent_lease_liabilities','deferred_tax_liabilities','total_liabilities','share_capital','treasury_shares',
 'contributed_surplus','retained_earnings','aoci','total_equity','total_liabilities_equity'],
 CF:[]};
for (const st of ['IS','BS','CF']) {
  const name=`Actuals ${st}`; const records=annual.observations.filter(r=>r.statement===st);
  const metrics=[...new Set([...preferred[st],...records.map(r=>r.metric)])].filter(m=>records.some(r=>r.metric===m));
  actualRows[st]={}; put(name,'B5','CAD thousands. EPS and share denominators use separately stated units.');
  for(let i=0;i<5;i++){put(name,`${String.fromCharCode(67+i)}7`,`FY${2022+i}A`);}
  put(name,'H7','Unit'); cell(name,'C7:H7').format.fill=colors.gray;
  cell(name,'C7:H7').format.horizontalAlignment='center';
  metrics.forEach((metric,i)=>{
    const r=i+9;actualRows[st][metric]=r;
    const first=records.find(x=>x.metric===metric);put(name,`B${r}`,first.label);put(name,`H${r}`,first.unit);
    for(let k=0;k<5;k++){
      const year=2022+k; const item=records.find(x=>Number(x.fiscal_year)===year&&x.metric===metric);
      if(item)link(name,`${String.fromCharCode(67+k)}${r}`,av(year,st,metric));
    }
    if(first.unit==='CAD_per_share')cell(name,`C${r}:G${r}`).setNumberFormat('0.00');
    if(/total_|cash_flow_|net_income|gross_profit|operating_income|cash_ending/.test(metric))total(name,r,'H');
  });
  sheets[name].freezePanes.freezeRows(7);sheets[name].freezePanes.freezeColumns(2);
  cell(name,'B1:B140').format.columnWidth=57;
  cell(name,'H1:H140').format.columnWidth=22;
}

// One quarterly stub and five complete years. FY2027 totals combine actual YTD and the stub.
put('Assumptions','B5','Editable analyst assumptions. Guidance-based values are formulas.');
const labels=['FY2026A','Q3 FY2027A YTD','Q4 FY2027E','FY2027E','FY2028E','FY2029E','FY2030E','FY2031E','FY2032E'];
labels.forEach((label,i)=>put('Assumptions',`${columns[i]}7`,label));
formula('Assumptions','C8','=DATE(2026,2,1)');
formula('Assumptions','D8','=DATE(2026,11,1)');
formula('Assumptions','E8','=DATE(2027,1,31)');
formula('Assumptions','F8','=E8');
for (const [c,y] of [['G',2028],['H',2029],['I',2030],['J',2031],['K',2032]])
  formula('Assumptions',`${c}8`,`=DATE(${y},1,31)+3-MOD(WEEKDAY(DATE(${y},1,31),2)+3,7)`);
put('Assumptions','C9',364);formula('Assumptions','D9','=D8-C8');formula('Assumptions','E9','=E8-D8');
formula('Assumptions','F9','=F8-C8');
for(const c of ['G','H','I','J','K'])formula('Assumptions',`${c}9`,`=${c}8-${prior[c]}8`);
cell('Assumptions','C8:K8').setNumberFormat('mm/dd/yy'); cell('Assumptions','C7:K9').format.horizontalAlignment='center';
cell('Assumptions','C7:K7').format.fill=colors.gray;cell('Assumptions','F7').format.fill='#DDEBF7';
cell('Assumptions','C7:K7').format.wrapText=true;cell('Assumptions','C7:K7').format.rowHeight=30;
put('Assumptions','B8','Period end');put('Assumptions','B9','Days in reporting period');
sheets.Assumptions.freezePanes.freezeRows(9);sheets.Assumptions.freezePanes.freezeColumns(2);
const driverRows={};const driverSpecs=[];let driverRow=13;
function driver(id,label,unit,values,rationale,bounds=[0,1],guidance=null) {
  const r=driverRow;driverRow+=3; driverRows[id]=r;
  put('Assumptions',`B${r}`,label);put('Assumptions',`B${r+1}`,'Input');put('Assumptions',`B${r+2}`,'Input status');
  put('Assumptions',`M${r}`,rationale);cell('Assumptions',`M${r}`).format.wrapText=true;
  cell('Assumptions',`M${r}`).format.rowHeight=32;
  forecastColumns.forEach((c,i)=>{
    const raw=`${c}${r+1}`, status=`${c}${r+2}`, active=`${c}${r}`;
    if(i===0&&guidance){
      const lo=src('guidance',2027,'Guidance',`${guidance}_lower`,'Canada');
      const hi=src('guidance',2027,'Guidance',`${guidance}_upper`,'Canada');
      formula('Assumptions',raw,`=IF(AND(COUNT(${lo},${hi})=2,${lo}<=${hi}),AVERAGE(${lo},${hi})${unit==='percent'?'/100':''},NA())`);
      cell('Assumptions',raw).format.font.color=colors.green;
    } else {put('Assumptions',raw,values[i]);cell('Assumptions',raw).format.font.color=colors.blue;}
    formula('Assumptions',status,`=IF(COUNT(${raw})=0,"Input needed",IF(AND(${raw}>=${bounds[0]},${raw}<=${bounds[1]}),"OK","Out of range"))`);
    formula('Assumptions',active,`=IF(${status}="OK",${raw},NA())`);
    cell('Assumptions',raw).format.fill=colors.amber;
    cell('Assumptions',active).format.font.bold=true;
    cell('Assumptions',status).format.font={italic:true,color:'#777777'};
    cell('Assumptions',status).conditionalFormats.addCustom(`=${status}<>"OK"`,{fill:'#FCE4D6',font:{color:colors.red,bold:true}});
    if(unit==='percent')cell('Assumptions',`${c}${r}:${c}${r+1}`).setNumberFormat(pct);
    else if(unit==='CAD_per_share')cell('Assumptions',`${c}${r}:${c}${r+1}`).setNumberFormat('0.0000');
  });
  driverSpecs.push({id,label,unit,values,rationale,guidance,row:r});
  return r;
}
band('Assumptions',11,'Operating drivers');
driver('canada_stores','Canada net new stores','stores',[70,65,60,55,50,50],
  'FY2027 full-year guidance midpoint. Later years are analyst assumptions.',[0,200],'net_new_stores');
driver('canada_sss','Canada comparable sales growth','percent',[.0445,.035,.03,.03,.025,.025],
  'FY2027 full-year guidance midpoint. Later growth moderates toward maturity.',[-.3,.3],'comparable_sales_growth');
driver('new_store_ramp','Opening-period sales fraction for new stores','percent',[.5,.5,.5,.5,.5,.5],
  'Analyst timing assumption: half the opening year or quarter, at mature productivity.',[0,1]);
driver('canada_gm','Canada gross margin','percent',[.455,.455,.454,.452,.45,.45],
  'FY2027 full-year guidance midpoint. Later margins assume mild cost pressure.',[0,1],'gross_margin');
driver('canada_sga','Canada SG&A / sales','percent',[.1435,.144,.144,.145,.146,.146],
  'FY2027 full-year guidance midpoint. Later operating-cost ratios are estimates.',[0,1],'sga_percent');
driver('canada_capex','Canada FY2027 full-year cash capex','CAD_thousands',[395000,0,0,0,0,0],
  'FY2027 guidance midpoint, less actual YTD capex to obtain the remaining quarter.',[0,1000000],'capital_expenditures');
driver('canada_capex_pct','Canada later-year capex / sales','percent',[.04,.04,.035,.032,.03,.03],
  'Analyst estimate after the current logistics investment cycle. FY2027 uses guidance.',[0,.5]);
driver('aus_q4_season','Australia Q4 premium to YTD quarterly average','percent',[.15,.15,.15,.15,.15,.15],
  'Analyst seasonality assumption. Used only for the FY2027 remaining quarter.',[-.5,1]);
driver('aus_stores','Australia net new stores','stores',[5,35,40,40,40,40],
  'Analyst expansion assumptions. Q4 value is the remaining-quarter opening count.',[0,200]);
driver('aus_sss','Australia comparable sales assumption','percent',[.02,.03,.03,.03,.025,.025],
  'Analyst assumption. Company comparable-sales guidance is not supplied for Australia.',[-.5,.5]);
driver('aus_gm','Australia gross margin','percent',[.32,.33,.345,.36,.375,.39],
  'Analyst transformation assumptions. Q4 margin starts near the latest YTD margin.',[0,1]);
driver('aus_sga','Australia SG&A / sales','percent',[.30,.29,.28,.27,.26,.25],
  'Analyst transformation assumptions. Not company guidance.',[0,1]);
driver('aus_capex_pct','Australia capex / sales','percent',[.10,.10,.08,.06,.05,.04],
  'Analyst estimate: elevated refurbishment spending tapers over the forecast.',[0,.5]);
driver('aus_da_share','Australia share of standalone D&A','percent',[.20,.19,.18,.17,.16,.15],
  'Analyst allocation anchored near the latest YTD share. It declines as sales scale.',[0,1]);
driver('associate_growth','Dollarcity equity-income growth','percent',[.10,.12,.11,.10,.09,.08],
  'Q4 premium to average YTD quarterly equity income, then annual analyst growth.',[-.5,1]);
driver('associate_payout','Dollarcity distribution / equity income','percent',[0,.50,.50,.50,.50,.50],
  'Q4 assumes no further distribution. Later payouts are analyst assumptions.',[0,2]);
driver('associate_contribution','Dollarcity cash capital contribution','CAD_thousands',[0,50000,40000,30000,20000,20000],
  'Analyst investment assumptions. Q4 assumes no additional call after actual YTD funding.',[0,500000]);
driver('ppe_da_rate','PP&E depreciation rate','percent',[.09,.09,.09,.09,.09,.09],
  'Aggregate half-period capex convention, anchored to FY2026 depreciation.',[0,1]);
driver('int_da_rate','Intangible amortization rate','percent',[.14,.14,.14,.14,.14,.14],
  'Aggregate half-period additions convention. Not an asset-by-asset useful-life schedule.',[0,1]);
driver('rou_da_rate','ROU depreciation rate','percent',[.14,.14,.14,.14,.14,.14],
  'Analyst annual rate applied to opening ROU assets plus half-period additions.',[0,1]);
driver('intang_capex_share','Intangible share of retail capex','percent',[.09,.09,.09,.09,.09,.09],
  'Analyst split near the FY2026 cash-capex mix. Remaining capex is PP&E.',[0,1]);
driver('lease_add_pct','New lease assets and liabilities / sales','percent',[.052,.052,.052,.052,.052,.052],
  'Analyst assumption near FY2026 additions. ROU and liability additions are equal.',[0,.5]);
driver('lease_payment_rate','Annual lease cash payment rate','percent',[.16,.16,.16,.16,.16,.16],
  'Opening lease liability plus half-period additions. Includes lease interest.',[0,1]);
driver('lease_interest','Annual lease interest rate','percent',[.04,.04,.04,.04,.04,.04],
  'Analyst estimate near FY2026 lease interest divided by opening lease debt.',[0,.5]);
driver('cogs_da_share','Share of total D&A in cost of sales','percent',[.068,.068,.068,.068,.068,.068],
  'Analyst allocation near latest YTD 27,853 / 408,821. Remaining D&A is standalone.',[0,1]);
driver('debt_rate','Borrowing cash interest rate','percent',[.045,.045,.045,.045,.045,.045],
  'Analyst interest assumption. Borrowings are held at the latest carrying value.',[0,.5]);
driver('cash_yield','Cash interest yield','percent',[.02,.02,.02,.02,.02,.02],
  'Analyst assumption on opening cash only, avoiding a cash-interest circularity.',[0,.3]);
driver('aus_fin_share','Australia share of financing cost','percent',[.10,.10,.10,.10,.10,.10],
  'Analyst allocation for tax calculation. No legal-entity tax model is implied.',[0,1]);
driver('can_tax','Canada marginal tax rate','percent',[.265,.265,.265,.265,.265,.265],
  'FY2026 statutory rate. Holding the rate unchanged is an analyst assumption.',[0,.6]);
driver('aus_tax','Australia marginal tax rate','percent',[.30,.30,.30,.30,.30,.30],
  'ATO standard company rate. No new tax benefit or tax-loss utilization is assumed.',[0,.6]);
driver('ar_days','Receivable days','days',[2.45,2.45,2.45,2.45,2.45,2.45],
  'Analyst calibration to latest balance / annualized YTD sales.',[0,180]);
driver('inventory_days','Inventory days','days',[97.2,97.2,97.2,97.2,97.2,97.2],
  'Analyst calibration to latest balance / annualized YTD cost of sales.',[0,365]);
driver('prepaid_pct','Current prepaid expenses / annual sales','percent',[.003,.003,.003,.003,.003,.003],
  'Analyst assumption using the latest current-only prepaid presentation.',[0,.2]);
driver('ap_days','Payable and accrual days','days',[47.4,47.4,47.4,47.4,47.4,47.4],
  'Analyst calibration to latest payables / annualized YTD cost of sales.',[0,365]);
driver('tax_pay_pct','Closing taxes payable / annual tax expense','percent',[.14,.14,.14,.14,.14,.14],
  'Analyst payment-timing assumption near the FY2026 closing ratio.',[0,1]);
driver('sbc_pct','Share-based compensation / sales','percent',[.0022,.0022,.0022,.0022,.0022,.0022],
  'Analyst ratio near FY2026. Added to contributed surplus; no cash settlement after Q3.',[0,.2]);
driver('quarter_dps','Declared quarterly dividend per share','CAD_per_share',[.12,.12,.12,.12,.12,.12],
  'Latest declared quarterly dividend. The stub assumes the same per-share amount.',[0,10]);
driver('dividend_growth','Annual dividend growth','percent',[.10,.10,.10,.10,.10,.10],
  'Analyst assumption from the FY2027 annualized dividend. Share count stays constant.',[-1,1]);
driver('current_debt_share','Current portion of total borrowings','percent',[.108,.108,.108,.108,.108,.108],
  'Presentation assumption near the latest split. Maturities are assumed refinanced.',[0,1]);
driver('current_lease_share','Current portion of lease liabilities','percent',[.136,.136,.136,.136,.136,.136],
  'Presentation assumption near the latest lease-liability split.',[0,1]);
cell('Assumptions','M1:M180').format.columnWidth=74;
put('Assumptions','M11','Basis and rationale');
for(const n of ['Operating Model','Capital','Working Capital','Forecast IS','Forecast BS','Forecast CF','Checks'])calendar(n);

const A=(id,c)=>R('Assumptions',`${c}${driverRows[id]}`);
const days=c=>R('Assumptions',`${c}9`);
const yearDays=c=>c==='E'?R('Assumptions','F9'):days(c);
// Annual rates are calibrated to a 52-week year; the 53-week year receives 371/364.
const fraction=c=>`${days(c)}/364`;
const opRows={canOpen:12,canStores:13,canNew:14,canSSS:15,canRamp:16,canExisting:17,canNewSales:18,canRevenue:19,
 canGM:20,canGP:21,canSgaRate:22,canSGA:23,canDA:24,canEBIT:25,canCapex:26,
 ausStores:30,ausNew:31,ausSSS:32,ausExisting:33,ausNewSales:34,ausRevenue:35,
 ausGM:36,ausGP:37,ausSgaRate:38,ausSGA:39,ausDA:40,ausEBIT:41,ausCapex:42,
 revenue:46,cogs:47,gp:48,sga:49,standDA:50,retailEBIT:51,associateIncome:52,EBIT:53,
 associateDividend:54,associateContribution:55,retailCapex:56,canDaily:59,ausDaily:60};
const capRows={ppeOpen:13,ppeCapex:14,ppeDA:15,ppeClose:16,intOpen:20,intCapex:21,intDA:22,intClose:23,
 rouOpen:27,rouAdd:28,rouDA:29,rouClose:30,leaseOpen:34,leaseAdd:35,leaseInterest:36,leasePayment:37,leaseClose:38,
 debtOpen:42,debtNet:43,debtClose:44,debtInterest:45,cashOpen:49,cashInterest:50,
 totalDA:54,cogsDA:55,standDA:56,ausDA:57,ppeOther:17,intOther:24,rouOther:31,leaseOther:39,debtOther:46};
const wcRows={ar:13,inventory:14,prepaid:15,ap:16,nwc:17,delta:18,taxPay:22,taxRecv:23,
 taxDelta:24,otherCurrentAssets:28,otherNCA:29};
const isRows={revenue:13,cogs:14,gp:15,sga:16,DA:17,retailEBIT:18,associateIncome:19,EBIT:20,
 debtInterest:24,leaseInterest:25,interestIncome:26,netFin:27,derivativeGain:28,EBT:29,
 canadaTaxBase:33,ausTaxBase:34,canadaTax:35,ausTax:36,tax:37,NI:38,
 sbc:42,divDeclared:43,shares:44,dpsAnnual:45,ausNI:46};
const bsRows={cash:13,ar:14,taxRecv:15,distributions:16,prepaid:17,inventory:18,derivAsset:19,currentAssets:20,
 rou:24,ppe:25,intangible:26,goodwill:27,investments:28,equityDerivative:29,DTA:30,otherNCA:31,assets:32,
 ap:36,divPay:37,derivLiab:38,taxPay:39,currentDebt:40,currentLease:41,currentLiab:42,
 otherLiab:46,longDebt:47,longLease:48,DTL:49,liabilities:50,
 shareCapital:54,treasury:55,surplus:56,RE:57,AOCI:58,equity:59,liabEquity:60,difference:62};
const cfRows={NI:13,DA:14,SBC:15,associate:16,netFin:17,interestReceived:18,deferredTax:19,
 derivative:20,otherOperating:21,WC:22,taxWC:23,CFO:24,ppe:28,intangible:29,rouDirect:30,
 acquisition:31,distributions:32,contributions:33,disposals:34,CFI:35,
 debtNet:39,debtInterest:40,leases:41,dividends:42,shareIssues:43,buybacks:44,treasury:45,
 psu:46,otherFin:47,CFF:48,cashChange:52,cashOpen:53,cashClose:54};
const O=(key,c)=>R('Operating Model',`${c}${opRows[key]}`);
const C=(key,c)=>R('Capital',`${c}${capRows[key]}`);
const W=(key,c)=>R('Working Capital',`${c}${wcRows[key]}`);
const I=(key,c)=>R('Forecast IS',`${c}${isRows[key]}`);
const B=(key,c)=>R('Forecast BS',`${c}${bsRows[key]}`);
const F=(key,c)=>R('Forecast CF',`${c}${cfRows[key]}`);
function labelRows(s, labels, map) {for(const [key,label] of Object.entries(labels))put(s,`B${map[key]}`,label);}
labelRows('Operating Model',{canOpen:'Canada stores at beginning of period',canStores:'Canada stores at period end',canNew:'Net new Canadian stores',canSSS:'Comparable sales growth',canRamp:'Opening-period sales fraction for new stores',
 canExisting:'Sales from existing stores',canNewSales:'Sales from new stores',canRevenue:'Canada sales',canGM:'Gross margin',canGP:'Canada gross profit',canSgaRate:'SG&A / sales',canSGA:'Canada SG&A',canDA:'Canada standalone D&A',canEBIT:'Canada retail operating income',canCapex:'Canada cash capex',
 ausStores:'Australia stores at period end',ausNew:'Net new Australian stores',ausSSS:'Comparable sales assumption',ausExisting:'Sales from existing stores',ausNewSales:'Sales from new stores',ausRevenue:'Australia sales',ausGM:'Gross margin',ausGP:'Australia gross profit',ausSgaRate:'SG&A / sales',ausSGA:'Australia SG&A',ausDA:'Australia standalone D&A',ausEBIT:'Australia operating income',ausCapex:'Australia cash capex',
 revenue:'Consolidated sales',cogs:'Consolidated cost of sales',gp:'Consolidated gross profit',sga:'Consolidated SG&A',standDA:'Standalone D&A',retailEBIT:'Retail operating income',associateIncome:'Dollarcity equity-accounted earnings',EBIT:'Operating income including equity earnings',associateDividend:'Dollarcity cash distributions',associateContribution:'Dollarcity cash capital contribution',retailCapex:'Consolidated retail cash capex',canDaily:'Canada mature-store daily sales (CAD 000s)',ausDaily:'Australia mature-store daily sales (CAD 000s)'},opRows);
band('Operating Model',11,'Canadian retail');band('Operating Model',28,'Australian retail');band('Operating Model',44,'Group totals and equity investments');
labelRows('Capital',{ppeOpen:'Opening PP&E',ppeCapex:'PP&E cash additions',ppeDA:'PP&E depreciation',ppeClose:'Closing PP&E',
 intOpen:'Opening intangible assets',intCapex:'Intangible cash additions',intDA:'Intangible amortization',intClose:'Closing intangible assets',
 rouOpen:'Opening ROU assets',rouAdd:'ROU additions',rouDA:'ROU depreciation',rouClose:'Closing ROU assets',
 leaseOpen:'Opening lease liabilities',leaseAdd:'New lease liabilities',leaseInterest:'Lease interest',leasePayment:'Lease cash payments including interest',leaseClose:'Closing lease liabilities',
 debtOpen:'Opening borrowings',debtNet:'Net borrowing proceeds / repayments',debtClose:'Closing borrowings',debtInterest:'Borrowing interest expense',cashOpen:'Opening cash',cashInterest:'Interest income',
 totalDA:'Total D&A',cogsDA:'D&A included in cost of sales',standDA:'Standalone D&A',ausDA:'Australia share of standalone D&A',
 ppeOther:'Other PP&E changes, historical reconciliation',intOther:'Other intangible changes, historical reconciliation',
 rouOther:'Other ROU changes, historical reconciliation',leaseOther:'Other lease changes, historical reconciliation',debtOther:'Other borrowing changes, historical reconciliation'},capRows);
for(const [r,l] of [[11,'Property, plant and equipment'],[18,'Intangible assets'],[25,'Right-of-use assets'],[32,'Lease liabilities'],[40,'Borrowings'],[47,'Cash interest'],[52,'Depreciation allocation']])band('Capital',r,l);
labelRows('Working Capital',{ar:'Accounts receivable',inventory:'Inventories',prepaid:'Current prepaid expenses',ap:'Accounts payable and accruals',nwc:'Operating net working capital',delta:'Increase in operating working capital',taxPay:'Income taxes payable',taxRecv:'Income taxes receivable',taxDelta:'Tax working-capital cash contribution',otherCurrentAssets:'Current derivatives and distributions',otherNCA:'Other non-current assets'},wcRows);
band('Working Capital',11,'Operating balances');band('Working Capital',20,'Income tax timing');band('Working Capital',26,'Balances held constant');
labelRows('Forecast IS',{revenue:'Sales',cogs:'Cost of sales',gp:'Gross profit',sga:'SG&A',DA:'Standalone depreciation and amortization',retailEBIT:'Retail operating income',associateIncome:'Equity-accounted earnings',EBIT:'Operating income',
 debtInterest:'Borrowing interest',leaseInterest:'Lease interest',interestIncome:'Interest income',netFin:'Net financing costs',derivativeGain:'Equity-investment derivative gain',EBT:'Earnings before income taxes',
 canadaTaxBase:'Canada estimated taxable earnings',ausTaxBase:'Australia estimated taxable earnings',canadaTax:'Canada tax expense',ausTax:'Australia tax expense',tax:'Total income tax expense',NI:'Net earnings',
 sbc:'Share-based compensation in expenses',divDeclared:'Dividends declared',shares:'Period-end shares (thousands)',dpsAnnual:'Annual dividend per share (CAD)',ausNI:'Australia estimated net earnings'},isRows);
band('Forecast IS',11,'Operating earnings');band('Forecast IS',22,'Financing');band('Forecast IS',31,'Income taxes and net earnings');band('Forecast IS',40,'Equity and dividend assumptions');
labelRows('Forecast BS',{cash:'Cash and cash equivalents',ar:'Accounts receivable',taxRecv:'Income taxes receivable',distributions:'Distributions receivable',prepaid:'Current prepaid expenses',inventory:'Inventories',derivAsset:'Current derivative assets',currentAssets:'Total current assets',
 rou:'Right-of-use assets',ppe:'Property, plant and equipment',intangible:'Intangible assets',goodwill:'Goodwill',investments:'Equity-accounted investments',equityDerivative:'Derivative on equity-accounted investments',DTA:'Deferred tax assets',otherNCA:'Other non-current assets',assets:'Total assets',
 ap:'Accounts payable and accruals',divPay:'Dividends payable',derivLiab:'Current derivative liabilities',taxPay:'Income taxes payable',currentDebt:'Current borrowings',currentLease:'Current lease liabilities',currentLiab:'Total current liabilities',
 otherLiab:'Other non-current provisions and liabilities',longDebt:'Non-current borrowings',longLease:'Non-current lease liabilities',DTL:'Deferred tax liabilities',liabilities:'Total liabilities',
 shareCapital:'Share capital',treasury:'Treasury shares',surplus:'Contributed surplus',RE:'Retained earnings',AOCI:'Accumulated other comprehensive income',equity:'Total shareholders’ equity',liabEquity:'Total liabilities and equity',difference:'Assets less liabilities and equity'},bsRows);
for(const [r,l]of[[11,'Current assets'],[22,'Non-current assets'],[34,'Current liabilities'],[44,'Non-current liabilities'],[52,'Equity']])band('Forecast BS',r,l);
labelRows('Forecast CF',{NI:'Net earnings',DA:'Total D&A',SBC:'Share-based compensation',associate:'Equity-accounted earnings adjustment',netFin:'Net financing costs added back',interestReceived:'Interest received',deferredTax:'Deferred tax adjustment',derivative:'Derivative gain adjustment',otherOperating:'Other operating adjustments',WC:'Operating working-capital cash contribution',taxWC:'Tax working-capital cash contribution',CFO:'Cash from operating activities',
 ppe:'PP&E cash additions',intangible:'Intangible cash additions',rouDirect:'Initial direct ROU costs',acquisition:'Business acquisitions',distributions:'Equity-investment distributions',contributions:'Equity-investment contributions',disposals:'Asset disposal proceeds',CFI:'Cash from investing activities',
 debtNet:'Net borrowing proceeds / repayments',debtInterest:'Debt and financing cash payments',leases:'Lease cash payments including interest',dividends:'Cash dividends paid',shareIssues:'Share issuance',buybacks:'Common share repurchases',treasury:'Treasury share repurchases',psu:'Performance-unit cash settlements',otherFin:'Other financing cash flows',CFF:'Cash from financing activities',cashChange:'Change in cash',cashOpen:'Opening cash',cashClose:'Closing cash'},cfRows);
band('Forecast CF',11,'Operating activities');band('Forecast CF',26,'Investing activities');band('Forecast CF',37,'Financing activities');band('Forecast CF',50,'Cash reconciliation');

// Reported columns. No estimated amounts are inserted into the source ledger.
for(const [c,prefix,year]of[['C','annual',2026],['D','interim',2027]]){
  const sr=(st,m)=>src(prefix,year,st,m);
  const opSource=c==='C'?ov:yv;
  for(const [key,scope,metric]of[['canStores','Canada','store_count'],['canRevenue','Canada','revenue'],['canGP','Canada','gross_profit'],['canSGA','Canada','sga'],['canDA','Canada','standalone_da'],['canCapex','Canada','capital_expenditures'],['ausStores','Australia','store_count'],['ausRevenue','Australia','revenue'],['ausGP','Australia','gross_profit'],['ausSGA','Australia','sga'],['ausDA','Australia','standalone_da'],['ausCapex','Australia','capital_expenditures']])link('Operating Model',`${c}${opRows[key]}`,opSource(scope,metric));
  for(const [out,num,den]of[['canGM','canGP','canRevenue'],['canSgaRate','canSGA','canRevenue'],['ausGM','ausGP','ausRevenue'],['ausSgaRate','ausSGA','ausRevenue']])formula('Operating Model',`${c}${opRows[out]}`,`=${c}${opRows[num]}/${c}${opRows[den]}`);
  formula('Operating Model',`${c}${opRows.canEBIT}`,`=${c}21-${c}23-${c}24`);formula('Operating Model',`${c}${opRows.ausEBIT}`,`=${c}37-${c}39-${c}40`);
  for(const [key,st,metric,negative]of[['revenue','IS','revenue'],['cogs','IS','cost_of_sales'],['gp','IS','gross_profit'],['sga','IS','sga'],['standDA','IS','depreciation_amortization_is'],['associateIncome','IS','equity_accounted_earnings_raw',true],['EBIT','IS','operating_income'],['associateDividend','CF','equity_investment_distributions'],['associateContribution','CF','equity_investment_additions',true]])formula('Operating Model',`${c}${opRows[key]}`,`=${negative?'-':''}${sr(st,metric)}`);
  formula('Operating Model',`${c}${opRows.retailEBIT}`,`=${c}53-${c}52`);formula('Operating Model',`${c}${opRows.retailCapex}`,`=SUM(${c}26,${c}42)`);
  const capRaw={ppeClose:['BS','ppe'],intClose:['BS','intangible_assets'],rouClose:['BS','right_of_use_assets'],totalDA:['CF','depreciation_amortization_total'],standDA:['IS','depreciation_amortization_is'],cashOpen:['CF','cash_beginning']};
  for(const[k,[st,m]]of Object.entries(capRaw))formula('Capital',`${c}${capRows[k]}`,`=${sr(st,m)}`);
  formula('Capital',`${c}${capRows.debtInterest}`,`=SUM(${opSource('Consolidated','long_term_debt_interest_expense')},${opSource('Consolidated','short_term_interest_expense')},${opSource('Consolidated','banking_fees_other_interest')})`);
  formula('Capital',`${c}${capRows.cashInterest}`,`=-${opSource('Consolidated','interest_revenue')}`);
  for(const[k,m]of[['ppeCapex','ppe_additions'],['intCapex','intangible_additions'],['leasePayment','lease_payments']])formula('Capital',`${c}${capRows[k]}`,`=-${sr('CF',m)}`);
  for(const[k,m]of[['ppeDA',c==='C'?'ppe_depreciation_expense':'ppe_depreciation_expense_derived'],['intDA','intangible_amortization_expense'],['rouDA','rou_depreciation_expense'],['rouAdd','rou_additions'],['leaseAdd','lease_additions'],['leaseInterest','lease_interest'],['leaseClose','lease_liabilities_closing'],['cogsDA','cost_of_sales_da']])link('Capital',`${c}${capRows[k]}`,opSource('Consolidated',m));
  formula('Capital',`${c}${capRows.debtClose}`,`=SUM(${sr('BS','current_debt')},${sr('BS','noncurrent_debt')})`);
  link('Capital',`${c}${capRows.ausDA}`,opSource('Australia','standalone_da'));
  for(const[key,metric]of[['ar','accounts_receivable'],['inventory','inventories'],['prepaid','prepaid_expenses'],['ap','accounts_payable_accruals'],['taxPay','income_taxes_payable'],['taxRecv','income_taxes_receivable']])link('Working Capital',`${c}${wcRows[key]}`,sr('BS',metric));
  formula('Working Capital',`${c}${wcRows.nwc}`,`=SUM(${c}13:${c}15)-${c}16`);
  const isMap={revenue:'revenue',cogs:'cost_of_sales',gp:'gross_profit',sga:'sga',DA:'depreciation_amortization_is',EBIT:'operating_income',netFin:'net_financing_costs',EBT:'earnings_before_tax',tax:'income_taxes',NI:'net_income'};
  for(const[k,m]of Object.entries(isMap))link('Forecast IS',`${c}${isRows[k]}`,sr('IS',m));
  formula('Forecast IS',`${c}${isRows.associateIncome}`,`=-${sr('IS','equity_accounted_earnings_raw')}`);
  formula('Forecast IS',`${c}${isRows.derivativeGain}`,`=-${sr('IS','equity_derivative_gain_raw')}`);
  formula('Forecast IS',`${c}${isRows.retailEBIT}`,`=${c}20-${c}19`);
  link('Forecast IS',`${c}${isRows.sbc}`,sr('CF','share_based_compensation'));
  formula('Forecast IS',`${c}${isRows.shares}`,`=${sr('EQ','common_shares_outstanding')}/1000`);
  link('Forecast IS',`${c}${isRows.ausNI}`,opSource('Australia','net_income'));
  for(const[k,key]of[['debtInterest','debtInterest'],['leaseInterest','leaseInterest'],['interestIncome','cashInterest']])link('Forecast IS',`${c}${isRows[k]}`,C(key,c));
  const bsMap={cash:'cash',ar:'accounts_receivable',taxRecv:'income_taxes_receivable',distributions:'distributions_receivable',prepaid:'prepaid_expenses',inventory:'inventories',derivAsset:'current_derivative_assets',currentAssets:'total_current_assets',rou:'right_of_use_assets',ppe:'ppe',intangible:'intangible_assets',goodwill:'goodwill',investments:'equity_accounted_investments',equityDerivative:'equity_derivative_asset',DTA:'deferred_tax_assets',otherNCA:'other_noncurrent_assets',assets:'total_assets',ap:'accounts_payable_accruals',divPay:'dividend_payable',derivLiab:'current_derivative_liabilities',taxPay:'income_taxes_payable',currentDebt:'current_debt',currentLease:'current_lease_liabilities',currentLiab:'total_current_liabilities',otherLiab:'noncurrent_provisions_other',longDebt:'noncurrent_debt',longLease:'noncurrent_lease_liabilities',DTL:'deferred_tax_liabilities',liabilities:'total_liabilities',shareCapital:'share_capital',treasury:'treasury_shares',surplus:'contributed_surplus',RE:'retained_earnings',AOCI:'aoci',equity:'total_equity',liabEquity:'total_liabilities_equity'};
  for(const[k,m]of Object.entries(bsMap)){
    const raw=c==='C'?annual.years['2026'].BS:interim.statements.BS;
    if(m in raw)link('Forecast BS',`${c}${bsRows[k]}`,sr('BS',m));
  }
  const cfMap={NI:'net_income',DA:'depreciation_amortization_total',SBC:'share_based_compensation',associate:'equity_accounted_earnings_adjustment',netFin:'net_financing_costs',interestReceived:'interest_received',deferredTax:'deferred_income_taxes',derivative:'equity_derivative_gain_adjustment',otherOperating:'other_operating_adjustments',WC:'working_capital_change',CFO:'cash_flow_operations',ppe:'ppe_additions',intangible:'intangible_additions',rouDirect:'rou_initial_direct_costs',acquisition:'business_acquisition_net_cash',distributions:'equity_investment_distributions',contributions:'equity_investment_additions',disposals:'ppe_disposal_proceeds',CFI:'cash_flow_investing',debtInterest:'debt_interest_paid',leases:'lease_payments',dividends:'dividends_paid',shareIssues:'share_issuance',buybacks:'share_repurchases',treasury:'treasury_share_repurchases',psu:'psu_settlement',CFF:'cash_flow_financing',cashChange:'cash_change',cashOpen:'cash_beginning',cashClose:'cash_ending'};
  for(const[k,m]of Object.entries(cfMap))link('Forecast CF',`${c}${cfRows[k]}`,sr('CF',m));
  formula('Forecast CF',`${c}${cfRows.debtNet}`,`=SUM(${sr('CF','debt_proceeds')},${sr('CF','debt_repayments')})`);
  formula('Forecast CF',`${c}${cfRows.otherFin}`,`=${sr('CF','debt_issue_costs')}${c==='D'?`+${sr('CF','treasury_dividends_received')}`:''}`);
}

// Historical timing normalization is an analytical calibration, not reported store productivity.
link('Operating Model','C12',src('operating',2025,'Operating','store_count','Canada'));
formula('Operating Model','C14','=C13-C12');
formula('Operating Model','D12','=C13');formula('Operating Model','D14','=D13-D12');
for(const c of ['C','D'])formula('Operating Model',`${c}15`,`=${c==='C'?ov('Canada','comparable_sales_growth'):yv('Canada','comparable_sales_growth')}/100`);
const historicRamp=driverRows.new_store_ramp;
put('Assumptions',`C${historicRamp+1}`,.5);
formula('Assumptions',`C${historicRamp+2}`,`=IF(COUNT(C${historicRamp+1})=0,"Input needed",IF(AND(C${historicRamp+1}>=0,C${historicRamp+1}<=1),"OK","Out of range"))`);
formula('Assumptions',`C${historicRamp}`,`=IF(C${historicRamp+2}="OK",C${historicRamp+1},NA())`);
cell('Assumptions',`C${historicRamp+1}`).format.fill=colors.amber;
cell('Assumptions',`C${historicRamp+1}`).format.font.color=colors.blue;
cell('Assumptions',`C${historicRamp}:C${historicRamp+1}`).setNumberFormat(pct);
formula('Operating Model','C16',`=${A('new_store_ramp','C')}`);
formula('Operating Model','C59',`=C19/(${days('C')}*(C12+C14*C16))`);
// The first Australian annual base is the completed FY2027 estimate, avoiding annualizing its partial FY2026 acquisition period.
formula('Operating Model','D60',`=D35/${days('D')}/D30`);
for(const [key,close,open,add,dep]of [['ppeOther','ppeClose','ppeOpen','ppeCapex','ppeDA'],['intOther','intClose','intOpen','intCapex','intDA'],['rouOther','rouClose','rouOpen','rouAdd','rouDA']]){
  const sourceMetric={ppeOpen:'ppe',intOpen:'intangible_assets',rouOpen:'right_of_use_assets'}[open];
  formula('Capital',`C${capRows[open]}`,`=${av(2025,'BS',sourceMetric)}`);
  formula('Capital',`C${capRows[key]}`,`=C${capRows[close]}-C${capRows[open]}-C${capRows[add]}+C${capRows[dep]}`);
  formula('Capital',`D${capRows[open]}`,`=C${capRows[close]}`);
  formula('Capital',`D${capRows[key]}`,`=D${capRows[close]}-D${capRows[open]}-D${capRows[add]}+D${capRows[dep]}`);
}
formula('Capital','D34','=C38');formula('Capital','D39','=D38-D34-D35-D36+D37');
formula('Capital','C34',`=SUM(${av(2025,'BS','current_lease_liabilities')},${av(2025,'BS','noncurrent_lease_liabilities')})`);
formula('Capital','C39','=C38-C34-C35-C36+C37');
formula('Capital','C42',`=SUM(${av(2025,'BS','current_debt')},${av(2025,'BS','noncurrent_debt')})`);
formula('Capital','D42','=C44');
for(const c of ['C','D']){
  formula('Capital',`${c}43`,`=${F('debtNet',c)}`);
  formula('Capital',`${c}46`,`=${c}44-${c}42-${c}43`);
}
put('Capital','M13','Actual YTD PP&E and intangible residuals are unallocated book changes, not forecast plugs.');
cell('Capital','M13').format.wrapText=true;cell('Capital','M1:M80').format.columnWidth=66;

// Forecast schedules use the latest reported closing balance, then roll forward.
for(const c of forecastColumns){
  const p=prior[c];const stub=c==='E';const f=(s,r,x)=>formula(s,`${c}${r}`,x);
  const o=(k,x)=>f('Operating Model',opRows[k],x);
  o('canNew',stub?`=${A('canada_stores',c)}-(${O('canStores','D')}-${O('canStores','C')})`:`=${A('canada_stores',c)}`);
  o('canOpen',`=${O('canStores',p)}`);o('canStores',`=${c}12+${c}14`);o('canSSS',`=${A('canada_sss',c)}`);o('canRamp',`=${A('new_store_ramp',c)}`);
  if(stub){
    o('canExisting',`=${O('canDaily','C')}*(1+${c}15)*${O('canStores','C')}*${yearDays(c)}`);
    o('canNewSales',`=${O('canDaily','C')}*(1+${c}15)*${A('canada_stores',c)}*${c}16*${yearDays(c)}`);
    o('canRevenue',`=SUM(${c}17:${c}18)-${O('canRevenue','D')}`);
    o('canGP',`=SUM(${c}17:${c}18)*${A('canada_gm',c)}-${O('canGP','D')}`);
    o('canSGA',`=SUM(${c}17:${c}18)*${A('canada_sga',c)}-${O('canSGA','D')}`);
    o('canCapex',`=${A('canada_capex',c)}-${O('canCapex','D')}`);
  }else{
    o('canExisting',`=${O('canDaily',p)}*(1+${c}15)*${c}12*${days(c)}`);
    o('canNewSales',`=${O('canDaily',p)}*(1+${c}15)*${c}14*${c}16*${days(c)}`);
    o('canRevenue',`=SUM(${c}17:${c}18)`);o('canGP',`=${c}19*${A('canada_gm',c)}`);
    o('canSGA',`=${c}19*${A('canada_sga',c)}`);o('canCapex',`=${c}19*${A('canada_capex_pct',c)}`);
  }
  o('canGM',`=${c}21/${c}19`);o('canSgaRate',`=${c}23/${c}19`);
  o('canDA',`=${C('standDA',c)}-${C('ausDA',c)}`);o('canEBIT',`=${c}21-${c}23-${c}24`);
  o('ausNew',`=${A('aus_stores',c)}`);o('ausStores',`=${O('ausStores',p)}+${c}31`);
  o('ausSSS',`=${A('aus_sss',c)}`);
  if(stub){o('ausExisting',`=${O('ausRevenue','D')}/3*(1+${A('aus_q4_season',c)})*(1+${c}32)`);o('ausNewSales',`=${O('ausRevenue','D')}/3/${O('ausStores','D')}*${c}31*${A('new_store_ramp',c)}`);}
  else {o('ausExisting',`=${O('ausDaily',p)}*(1+${c}32)*${O('ausStores',p)}*${days(c)}`);o('ausNewSales',`=${O('ausDaily',p)}*(1+${c}32)*${c}31*${A('new_store_ramp',c)}*${days(c)}`);}
  o('ausRevenue',`=SUM(${c}33:${c}34)`);o('ausGM',`=${A('aus_gm',c)}`);o('ausGP',`=${c}35*${c}36`);
  o('ausSgaRate',`=${A('aus_sga',c)}`);o('ausSGA',`=${c}35*${c}38`);o('ausDA',`=${C('ausDA',c)}`);
  o('ausEBIT',`=${c}37-${c}39-${c}40`);o('ausCapex',`=${c}35*${A('aus_capex_pct',c)}`);
  o('revenue',`=SUM(${c}19,${c}35)`);o('gp',`=SUM(${c}21,${c}37)`);o('cogs',`=${c}46-${c}48`);
  o('sga',`=SUM(${c}23,${c}39)`);o('standDA',`=${C('standDA',c)}`);o('retailEBIT',`=${c}48-${c}49-${c}50`);
  o('associateIncome',stub?`=${O('associateIncome','D')}/3*(1+${A('associate_growth',c)})`:`=${O('associateIncome',p)}*(1+${A('associate_growth',c)})`);
  o('EBIT',`=SUM(${c}51:${c}52)`);o('associateDividend',`=${c}52*${A('associate_payout',c)}`);
  o('associateContribution',`=${A('associate_contribution',c)}`);o('retailCapex',`=SUM(${c}26,${c}42)`);
  if(!stub){o('canDaily',`=${c}19/(${days(c)}*(${c}12+${c}14*${c}16))`);o('ausDaily',`=${c}35/(${days(c)}*(${O('ausStores',p)}+${c}31*${A('new_store_ramp',c)}))`);}
  const k=(key,x)=>f('Capital',capRows[key],x);
  k('ppeOpen',`=${B('ppe',p)}`);k('intOpen',`=${B('intangible',p)}`);k('rouOpen',`=${B('rou',p)}`);
  k('intCapex',`=${O('retailCapex',c)}*${A('intang_capex_share',c)}`);k('ppeCapex',`=${O('retailCapex',c)}-${c}21`);
  k('ppeDA',`=MIN(SUM(${c}13:${c}14),(${c}13+${c}14/2)*${A('ppe_da_rate',c)}*${fraction(c)})`);
  k('ppeClose',`=SUM(${c}13:${c}14)-${c}15`);
  k('intDA',`=MIN(SUM(${c}20:${c}21),(${c}20+${c}21/2)*${A('int_da_rate',c)}*${fraction(c)})`);
  k('intClose',`=SUM(${c}20:${c}21)-${c}22`);k('rouAdd',`=${O('revenue',c)}*${A('lease_add_pct',c)}`);
  k('rouDA',`=MIN(SUM(${c}27:${c}28),(${c}27+${c}28/2)*${A('rou_da_rate',c)}*${fraction(c)})`);
  k('rouClose',`=SUM(${c}27:${c}28)-${c}29`);k('leaseOpen',`=SUM(${B('currentLease',p)},${B('longLease',p)})`);
  k('leaseAdd',`=${c}28`);k('leaseInterest',`=(${c}34+${c}35/2)*${A('lease_interest',c)}*${fraction(c)}`);
  k('leasePayment',`=(${c}34+${c}35/2)*${A('lease_payment_rate',c)}*${fraction(c)}`);
  k('leaseClose',`=SUM(${c}34:${c}36)-${c}37`);k('debtOpen',`=SUM(${B('currentDebt',p)},${B('longDebt',p)})`);
  k('debtNet','=0');k('debtClose',`=SUM(${c}42:${c}43)`);k('debtInterest',`=${c}42*${A('debt_rate',c)}*${fraction(c)}`);
  k('cashOpen',`=${B('cash',p)}`);k('cashInterest',`=${c}49*${A('cash_yield',c)}*${fraction(c)}`);
  k('totalDA',`=SUM(${c}15,${c}22,${c}29)`);k('cogsDA',`=${c}54*${A('cogs_da_share',c)}`);
  k('standDA',`=${c}54-${c}55`);k('ausDA',`=${c}56*${A('aus_da_share',c)}`);
  for(const key of ['ppeOther','intOther','rouOther','leaseOther','debtOther'])k(key,'=0');
  const income=(key,x)=>f('Forecast IS',isRows[key],x);
  for(const[k1,k2]of[['revenue','revenue'],['cogs','cogs'],['gp','gp'],['sga','sga'],['DA','standDA'],['retailEBIT','retailEBIT'],['associateIncome','associateIncome'],['EBIT','EBIT']])income(k1,`=${O(k2,c)}`);
  income('debtInterest',`=${C('debtInterest',c)}`);income('leaseInterest',`=${C('leaseInterest',c)}`);income('interestIncome',`=${C('cashInterest',c)}`);
  income('netFin',`=SUM(${c}24:${c}25)-${c}26`);income('derivativeGain','=0');income('EBT',`=${c}20-${c}27+${c}28`);
  income('canadaTaxBase',`=${O('canEBIT',c)}-${c}27*(1-${A('aus_fin_share',c)})`);
  income('ausTaxBase',`=${O('ausEBIT',c)}-${c}27*${A('aus_fin_share',c)}`);
  income('canadaTax',`=MAX(0,${c}33)*${A('can_tax',c)}`);income('ausTax',`=MAX(0,${c}34)*${A('aus_tax',c)}`);
  income('tax',`=SUM(${c}35:${c}36)`);income('NI',`=${c}29-${c}37`);income('sbc',`=${c}13*${A('sbc_pct',c)}`);
  income('shares',`=${I('shares',p)}`);
  income('dpsAnnual',stub?`=${A('quarter_dps',c)}*4`:`=${I('dpsAnnual',p)}*(1+${A('dividend_growth',c)})`);
  income('divDeclared',`=${c}44*${c}45*${stub?'1/4':'1'}`);income('ausNI',`=${c}34-${c}36`);
  const w=(key,x)=>f('Working Capital',wcRows[key],x);
  const annualRevenue=stub?`${O('revenue','D')}+${O('revenue',c)}`:O('revenue',c);
  const annualCogs=stub?`${O('cogs','D')}+${O('cogs',c)}`:O('cogs',c);
  const annualTax=stub?`${I('tax','D')}+${I('tax',c)}`:I('tax',c);
  w('ar',`=(${annualRevenue})/${yearDays(c)}*${A('ar_days',c)}`);
  w('inventory',`=(${annualCogs})/${yearDays(c)}*${A('inventory_days',c)}`);
  w('prepaid',`=(${annualRevenue})*${A('prepaid_pct',c)}`);
  w('ap',`=(${annualCogs})/${yearDays(c)}*${A('ap_days',c)}`);
  w('nwc',`=SUM(${c}13:${c}15)-${c}16`);w('delta',`=${c}17-${W('nwc',p)}`);
  w('taxPay',`=(${annualTax})*${A('tax_pay_pct',c)}`);w('taxRecv',`=${B('taxRecv',p)}`);
  w('taxDelta',`=${c}22-${B('taxPay',p)}-(${c}23-${B('taxRecv',p)})`);
  w('otherCurrentAssets',`=SUM(${B('derivAsset',p)},${B('distributions',p)})`);w('otherNCA',`=${B('otherNCA',p)}`);
  const b=(key,x)=>f('Forecast BS',bsRows[key],x);
  b('cash',`=${F('cashClose',c)}`);for(const key of ['ar','taxRecv','prepaid','inventory','ap','taxPay','otherNCA'])b(key,`=${W(key,c)}`);
  b('distributions','=0');
  for(const key of ['derivAsset','goodwill','equityDerivative','DTA','derivLiab','otherLiab','DTL','shareCapital','treasury','AOCI'])b(key,`=${B(key,p)}`);
  b('currentAssets',`=SUM(${c}13:${c}19)`);b('rou',`=${C('rouClose',c)}`);b('ppe',`=${C('ppeClose',c)}`);b('intangible',`=${C('intClose',c)}`);
  b('investments',`=${B('investments',p)}+${O('associateIncome',c)}+${O('associateContribution',c)}-${O('associateDividend',c)}`);
  b('assets',`=SUM(${c}20,${c}24:${c}31)`);b('divPay',`=${I('divDeclared',c)}${stub?'':'/4'}`);
  b('currentDebt',`=${C('debtClose',c)}*${A('current_debt_share',c)}`);b('longDebt',`=${C('debtClose',c)}-${c}40`);
  b('currentLease',`=${C('leaseClose',c)}*${A('current_lease_share',c)}`);b('longLease',`=${C('leaseClose',c)}-${c}41`);
  b('currentLiab',`=SUM(${c}36:${c}41)`);b('liabilities',`=SUM(${c}42,${c}46:${c}49)`);
  b('surplus',`=${B('surplus',p)}+${I('sbc',c)}`);b('RE',`=${B('RE',p)}+${I('NI',c)}-${I('divDeclared',c)}`);
  b('equity',`=SUM(${c}54:${c}58)`);b('liabEquity',`=SUM(${c}50,${c}59)`);b('difference',`=${c}32-${c}60`);
  const cf=(key,x)=>f('Forecast CF',cfRows[key],x);
  cf('NI',`=${I('NI',c)}`);cf('DA',`=${C('totalDA',c)}`);cf('SBC',`=${I('sbc',c)}`);cf('associate',`=-${O('associateIncome',c)}`);
  cf('netFin',`=${I('netFin',c)}`);cf('interestReceived',`=${I('interestIncome',c)}`);
  for(const key of ['deferredTax','derivative','otherOperating','rouDirect','acquisition','disposals','shareIssues','buybacks','treasury','psu','otherFin'])cf(key,'=0');
  cf('WC',`=-${W('delta',c)}`);cf('taxWC',`=${W('taxDelta',c)}`);cf('CFO',`=SUM(${c}13:${c}23)`);
  cf('ppe',`=-${C('ppeCapex',c)}`);cf('intangible',`=-${C('intCapex',c)}`);
  cf('distributions',`=${O('associateDividend',c)}`);cf('contributions',`=-${O('associateContribution',c)}`);cf('CFI',`=SUM(${c}28:${c}34)`);
  cf('debtNet',`=${C('debtNet',c)}`);cf('debtInterest',`=-${C('debtInterest',c)}`);cf('leases',`=-${C('leasePayment',c)}`);
  cf('dividends',`=-(${B('divPay',p)}+${I('divDeclared',c)}-${B('divPay',c)})`);cf('CFF',`=SUM(${c}39:${c}47)`);
  cf('cashChange',`=SUM(${c}24,${c}35,${c}48)`);cf('cashOpen',`=${B('cash',p)}`);cf('cashClose',`=SUM(${c}52:${c}53)`);
}

// Full-year FY2027: sum flows, take the closing stock, calculate ratios from totals.
const opStocks=new Set(['canStores','ausStores']);
const opRatios={canGM:['canGP','canRevenue'],canSgaRate:['canSGA','canRevenue'],ausGM:['ausGP','ausRevenue'],ausSgaRate:['ausSGA','ausRevenue']};
for(const [key,r] of Object.entries(opRows)){
  if(opStocks.has(key))formula('Operating Model',`F${r}`,`=E${r}`);
  else if(opRatios[key])formula('Operating Model',`F${r}`,`=F${opRows[opRatios[key][0]]}/F${opRows[opRatios[key][1]]}`);
  else if(key==='canNew')formula('Operating Model',`F${r}`,`=F13-C13`);
  else if(key==='ausNew')formula('Operating Model',`F${r}`,`=F30-C30`);
  else if(key==='canSSS')formula('Operating Model',`F${r}`,`=${A('canada_sss','E')}`);
  else if(key==='canOpen')formula('Operating Model',`F${r}`,'=C13');
  else if(key==='canRamp')formula('Operating Model',`F${r}`,`=${A('new_store_ramp','E')}`);
  else if(key==='canDaily')formula('Operating Model',`F${r}`,`=F19/(${days('F')}*(C13+F14*F16))`);
  else if(key==='ausDaily')formula('Operating Model',`F${r}`,`=F35/(${days('F')}*(C30+F31*${A('new_store_ramp','E')}))`);
  else if(['ausSSS','canExisting','canNewSales','ausExisting','ausNewSales'].includes(key))continue;
  else formula('Operating Model',`F${r}`,`=SUM(D${r}:E${r})`);
}
const capitalStocks=new Set(['ppeClose','intClose','rouClose','leaseClose','debtClose']);
const capitalOpens={ppeOpen:'ppe',intOpen:'intangible',rouOpen:'rou',leaseOpen:null,debtOpen:null,cashOpen:'cash'};
for(const[key,r]of Object.entries(capRows)){
  if(capitalStocks.has(key))formula('Capital',`F${r}`,`=E${r}`);
  else if(key in capitalOpens){
    if(capitalOpens[key])formula('Capital',`F${r}`,`=${B(capitalOpens[key],'C')}`);
    else formula('Capital',`F${r}`,`=C${key==='leaseOpen'?38:44}`);
  }
  else formula('Capital',`F${r}`,`=SUM(D${r}:E${r})`);
}
for(const[key,r]of Object.entries(wcRows)){
  if(['delta','taxDelta'].includes(key))continue;
  formula('Working Capital',`F${r}`,`=E${r}`);
}
for(const[key,r]of Object.entries(isRows)){
  if(['shares','dpsAnnual'].includes(key))formula('Forecast IS',`F${r}`,`=E${r}`);
  else if(key==='divDeclared')formula('Forecast IS',`F${r}`,`=-${iv('EQ','dividends_declared')}+E${r}`);
  else if(['canadaTaxBase','ausTaxBase','canadaTax','ausTax'].includes(key))continue;
  else formula('Forecast IS',`F${r}`,`=SUM(D${r}:E${r})`);
}
for(const r of Object.values(bsRows))formula('Forecast BS',`F${r}`,`=E${r}`);
for(const[key,r]of Object.entries(cfRows)){
  if(key==='cashOpen')formula('Forecast CF',`F${r}`,`=C54`);
  else if(key==='cashClose')formula('Forecast CF',`F${r}`,`=E54`);
  else formula('Forecast CF',`F${r}`,`=SUM(D${r}:E${r})`);
}
// Reported columns have no separate tax-WC split; that amount stays in reported WC.
for(const c of ['C','D']){
  formula('Forecast BS',`${c}62`,`=${c}32-${c}60`);
}

// Summary presents annual periods only, with estimates visually distinct.
put('Summary','B5','CAD thousands. Latest actual: November 1, 2026. FY2027 combines 39 actual weeks and the estimated final quarter.');
cell('Summary','B5').format.wrapText=true;cell('Summary','B5').format.rowHeight=32;
const sumPeriods=[2022,2023,2024,2025,2026,2027,2028,2029,2030,2031,2032];
const summaryMetrics={sales:10,gross:11,ebit:12,earnings:13,cfo:16,capex:17,leases:18,cash:21,debt:22,equity:23};
labelRows('Summary',{sales:'Sales',gross:'Gross profit',ebit:'Operating income including equity earnings',earnings:'Net earnings',cfo:'Operating cash flow',capex:'Retail cash capex',leases:'Lease cash payments including interest',cash:'Closing cash',debt:'Borrowings excluding leases',equity:'Shareholders’ equity'},summaryMetrics);
sumPeriods.forEach((y,i)=>{
  const c=String.fromCharCode(67+i);put('Summary',`${c}7`,`FY${y}${y<=2026?'A':'E'}`);
  if(y<=2026){
    for(const[k,st,m,neg]of[['sales','IS','revenue'],['gross','IS','gross_profit'],['ebit','IS','operating_income'],['earnings','IS','net_income'],['cfo','CF','cash_flow_operations'],['leases','CF','lease_payments',true],['cash','BS','cash'],['equity','BS','total_equity']])formula('Summary',`${c}${summaryMetrics[k]}`,`=${neg?'-':''}${av(y,st,m)}`);
    formula('Summary',`${c}17`,`=-SUM(${av(y,'CF','ppe_additions')},${av(y,'CF','intangible_additions')})`);
    formula('Summary',`${c}22`,`=SUM(${av(y,'BS','current_debt')},${av(y,'BS','noncurrent_debt')})`);
  }else{
    const modelCol=String.fromCharCode(70+y-2027);
    for(const[k,target]of[['sales',I('revenue',modelCol)],['gross',I('gp',modelCol)],['ebit',I('EBIT',modelCol)],['earnings',I('NI',modelCol)],['cfo',F('CFO',modelCol)],['capex',O('retailCapex',modelCol)],['leases',C('leasePayment',modelCol)],['cash',B('cash',modelCol)],['debt',C('debtClose',modelCol)],['equity',B('equity',modelCol)]])formula('Summary',`${c}${summaryMetrics[k]}`,`=${target}`);
  }
});
cell('Summary','C7:M7').format.fill=colors.gray;cell('Summary','H7').format.fill='#DDEBF7';
cell('Summary','C10:M23').setNumberFormat(money);
cell('Summary','C7:M7').format.horizontalAlignment='center';cell('Summary','C10:M23').format.font.color=colors.black;
cell('Summary','C1:M60').format.columnWidth=13;
put('Summary','B27','Forecast assumptions and limits');
put('Summary','B29','Canada FY2027 uses guidance midpoints.');
put('Summary','B31','Later years and Australia are analyst forecasts.');
put('Summary','B33','Cash accumulates after Q3. No further buybacks.');
put('Summary','B35','Borrowing principal is held constant.');
put('Summary','B37','Tax losses and FX gains are not forecast.');
put('Summary','B39','DCF and target price are the next stage.');
for(const r of [29,31,33,35,37]){cell('Summary',`B${r}`).format.wrapText=true;cell('Summary',`B${r}`).format.rowHeight=29;}
cell('Summary','B1:B65').format.columnWidth=55;
const chart=sheets.Summary.charts.add('line',{});
for(const [label,row,color]of[['Sales',10,colors.dark],['Net earnings',13,'#B49042']]){
  const series=chart.series.add(label);series.categoryFormula="'Summary'!$C$7:$M$7";series.formula=`'Summary'!$C$${row}:$M$${row}`;series.fill=color;
}
chart.title='Annual financial history and forecast';chart.titleTextStyle.typeface='Helvetica Neue';chart.titleTextStyle.fontSize=14;
chart.legend={position:'bottom',textStyle:{typeface:'Helvetica Neue',fontSize:10}};
chart.xAxis={axisType:'textAxis',textStyle:{typeface:'Helvetica Neue',fontSize:10},majorGridlines:null,minorGridlines:null};
chart.yAxis={numberFormatCode:'#,##0,,"B"',numberFormatSourceLinked:false,textStyle:{typeface:'Helvetica Neue',fontSize:10},majorGridlines:{fill:'#EEEEEE',width:1},minorGridlines:null};
chart.setPosition('D27','M44');

// Independent arithmetic checks never feed a build or a forecast assumption.
put('Checks','B5','Reconciliation differences are CAD thousands. Zero is required within 0.01.');
const checkDefs=[];let checkRow=13;
function check(label, perColumn, cols=forecastColumns){
  const r=checkRow++;put('Checks',`B${r}`,label);
  for(const c of cols)formula('Checks',`${c}${r}`,perColumn(c));
  cell('Checks',`C${r}:K${r}`).setNumberFormat('0.00;(0.00);0.00');
  cell('Checks',`C${r}:K${r}`).format.font.color=colors.black;
  cell('Checks',`C${r}:K${r}`).conditionalFormats.addCustom(`=ABS(C${r})>0.01`,{fill:'#FCE4D6',font:{bold:true,color:colors.red}});
  checkDefs.push({row:r,label,columns:cols});
}
band('Checks',11,'Forecast reconciliations');
check('Balance sheet',c=>`=${B('assets',c)}-${B('liabEquity',c)}`,columns);
check('Cash-flow closing cash equals balance sheet',c=>`=${F('cashClose',c)}-${B('cash',c)}`,columns);
check('CFO + CFI + CFF equals cash change',c=>`=SUM(${F('CFO',c)},${F('CFI',c)},${F('CFF',c)})-${F('cashChange',c)}`,columns);
check('Opening cash + change equals closing cash',c=>`=SUM(${F('cashOpen',c)},${F('cashChange',c)})-${F('cashClose',c)}`,columns);
check('Canada plus Australia sales equals group',c=>`=SUM(${O('canRevenue',c)},${O('ausRevenue',c)})-${I('revenue',c)}`,columns);
check('PP&E roll-forward',c=>`=SUM(${C('ppeOpen',c)},${C('ppeCapex',c)})-${C('ppeDA',c)}-${B('ppe',c)}`);
check('Intangible roll-forward',c=>`=SUM(${C('intOpen',c)},${C('intCapex',c)})-${C('intDA',c)}-${B('intangible',c)}`);
check('ROU asset roll-forward',c=>`=SUM(${C('rouOpen',c)},${C('rouAdd',c)})-${C('rouDA',c)}-${B('rou',c)}`);
check('Lease liability roll-forward',c=>`=SUM(${C('leaseOpen',c)},${C('leaseAdd',c)},${C('leaseInterest',c)})-${C('leasePayment',c)}-SUM(${B('currentLease',c)},${B('longLease',c)})`);
check('Equity investment roll-forward',c=>`=${B('investments',prior[c])}+${O('associateIncome',c)}+${O('associateContribution',c)}-${O('associateDividend',c)}-${B('investments',c)}`);
check('Retained earnings roll-forward',c=>`=${B('RE',prior[c])}+${I('NI',c)}-${I('divDeclared',c)}-${B('RE',c)}`);
check('SBC credited to contributed surplus',c=>`=${B('surplus',prior[c])}+${I('sbc',c)}-${B('surplus',c)}`);
check('Total D&A equals expense components',c=>`=SUM(${C('ppeDA',c)},${C('intDA',c)},${C('rouDA',c)})-${F('DA',c)}`);
check('Cost-of-sales and standalone D&A reconcile',c=>`=SUM(${C('cogsDA',c)},${I('DA',c)})-${F('DA',c)}`);
check('Dividend payable / payment roll-forward',c=>`=${B('divPay',prior[c])}+${I('divDeclared',c)}+${F('dividends',c)}-${B('divPay',c)}`);
check('Borrowing roll-forward',c=>`=SUM(${C('debtOpen',c)},${C('debtNet',c)})-SUM(${B('currentDebt',c)},${B('longDebt',c)})`);
band('Checks',32,'FY2027 known-data and annualization checks');
put('Checks','B34','Canada FY2027 new-store remainder');formula('Checks','E34',`=IF(${O('canNew','E')}>=0,0,1)`);
put('Checks','B35','Canada FY2027 capex remainder');formula('Checks','E35',`=IF(${O('canCapex','E')}>=0,0,1)`);
put('Checks','B36','Canada FY2027 sales remainder');formula('Checks','E36',`=IF(${O('canRevenue','E')}>=0,0,1)`);
put('Checks','B37','FY2027 full-year revenue');formula('Checks','F37',`=SUM(${I('revenue','D')},${I('revenue','E')})-${I('revenue','F')}`);
put('Checks','B38','FY2027 full-year cash change');formula('Checks','F38',`=${B('cash','C')}+${F('cashChange','F')}-${B('cash','F')}`);
put('Checks','B39','Australia FY2027 loss matches guidance');formula('Checks','F39',`=IF(${I('ausNI','F')}<0,0,1)`);
put('Checks','B41','FY2028 is exactly 52 weeks');formula('Checks','G41',`=${days('G')}-364`);
put('Checks','B42','FY2030 is exactly 53 weeks');formula('Checks','I42',`=${days('I')}-371`);
put('Checks','B43','FY2031 returns to 52 weeks');formula('Checks','J43',`=${days('J')}-364`);
put('Checks','B45','FY2027 PP&E including actual other changes');formula('Checks','F45','=Capital!F13+Capital!F14-Capital!F15+Capital!F17-Capital!F16');
put('Checks','B46','FY2027 intangible including actual other changes');formula('Checks','F46','=Capital!F20+Capital!F21-Capital!F22+Capital!F24-Capital!F23');
put('Checks','B47','FY2027 ROU including actual other changes');formula('Checks','F47','=Capital!F27+Capital!F28-Capital!F29+Capital!F31-Capital!F30');
put('Checks','B48','FY2027 lease debt including actual other changes');formula('Checks','F48','=Capital!F34+Capital!F35+Capital!F36-Capital!F37+Capital!F39-Capital!F38');
put('Checks','B49','FY2027 borrowings including actual other changes');formula('Checks','F49','=Capital!F42+Capital!F43+Capital!F46-Capital!F44');

// Cover and update guide.
const cover=sheets.Cover;cover.showGridLines=false;
cover.getRange('A1:M28').format.fill='#F3F7F4';cover.getRange('A1:M28').format.font={name:'Helvetica Neue',size:10,color:colors.dark};
cover.getRange('A1:A28').format.columnWidth=3;cover.getRange('B1:M28').format.columnWidth=14;
put('Cover','B7','Three-statement financial model');put('Cover','B10','Dollarama Inc.');
put('Cover','B13','Information cutoff: December 21, 2026');
cell('Cover','B7').format.font={size:28,bold:true,color:colors.dark};cell('Cover','B10').format.font={size:17,color:colors.dark};
cell('Cover','B13').format.font={size:10,italic:true,color:colors.dark};
put('Start Here','B5','Refresh the original sources before changing the forecast.');
const instructions=[
 ['Historical record','Update the checked CSV, retain source ID and pages, then run prepare_financials.py.'],
 ['Latest quarter','Update interim_financials.csv and run prepare_interim.py. Keep YTD flows and ending stocks distinct.'],
 ['Operating detail','Update operating_inputs.json and interim_operating_inputs.json from the named official documents.'],
 ['Assumptions','Yellow input cells are editable. The first row of each group is the value used by the model.'],
 ['Canada FY2027','Guidance applies to the full year. The remaining-quarter sales, gross profit, SG&A and capex deduct actual YTD.'],
 ['Store productivity','Prior new stores mature into full-year sales. Daily productivity normalizes the 53-week calendar. Opening timing is assumed.'],
 ['Forecast cash','Cash comes from operating, investing and financing flows. No cash or equity balancing plug is used.'],
 ['Capital policy','No additional buybacks, issuance or acquisitions after Q3. Excess cash accumulates; borrowing principal is refinanced.'],
 ['Historical asset bridges','Other book changes reconcile reported opening/closing balances and disclosed cash additions/D&A. Unallocated actual differences are not forecast.'],
 ['Leases','Statements retain IFRS leases. Payments include interest; do not deduct supplemental interest twice.'],
 ['Tax','Regional taxable earnings use an estimated financing allocation. No new Australian tax-loss benefit or loss usage is forecast.'],
 ['Valuation','Dollarcity remains equity accounted. A later retail DCF must exclude equity income before adding its separately assessed value.'],
 ['Reconciliation','Checks show live differences. Historical source checks are reproduced by the Python preparation scripts.'],
 ['Builder','build_workbook.mjs requires the Artifact Tool Node runtime. The delivered XLSX remains editable in Excel.'],
];
instructions.forEach(([a,b],i)=>{put('Start Here',`B${8+i*3}`,a);put('Start Here',`C${8+i*3}`,b);cell('Start Here',`C${8+i*3}`).format.wrapText=true;cell('Start Here',`C${8+i*3}`).format.rowHeight=32;});
cell('Start Here','C1:C60').format.columnWidth=115;

for(const name of ['Operating Model','Capital','Working Capital','Forecast IS','Forecast BS','Forecast CF']){
  const map= name==='Operating Model'?opRows:name==='Capital'?capRows:name==='Working Capital'?wcRows:name==='Forecast IS'?isRows:name==='Forecast BS'?bsRows:cfRows;
  for(const r of Object.values(map)){
    const formulas=cell(name,`C${r}:K${r}`).formulas[0];
    for(let i=0;i<formulas.length;i++) if(formulas[i]) cell(name,`${columns[i]}${r}`).format.font.color=formulas[i].includes('!')?colors.green:colors.black;
  }
}
for(const r of [15,16,20,22,32,36,38])cell('Operating Model',`C${r}:K${r}`).setNumberFormat(pct);
for(const r of [13,14,30,31])cell('Operating Model',`C${r}:K${r}`).setNumberFormat('#,##0');
cell('Forecast IS','C45:K45').setNumberFormat('0.00');cell('Forecast IS','C44:K44').setNumberFormat('#,##0.0');
for(const [name,rows]of Object.entries({'Operating Model':[19,25,35,41,46,51,53,56],Capital:[16,23,30,38,44,54,56],
 'Working Capital':[17,18,24],'Forecast IS':[15,18,20,29,37,38], 'Forecast BS':[20,32,42,50,59,60],
 'Forecast CF':[24,35,48,52,54],Summary:[10,13,16,21,22,23]}))for(const r of rows)total(name,r,name==='Summary'?'M':'K');
cell('Forecast BS','C62:K62').setNumberFormat('0.00;(0.00);0.00');
cell('Forecast BS','C62:K62').conditionalFormats.addCustom('=ABS(C62)>0.01',{fill:'#FCE4D6',font:{bold:true,color:colors.red}});
// Keep long explanatory labels readable without shrinking the numeric body.
for(const name of ['Forecast BS','Forecast CF','Forecast IS','Capital','Operating Model','Working Capital'])cell(name,'B1:B80').format.columnWidth=49;
for(const st of ['IS','BS','CF']){
  const name=`Actuals ${st}`;
  for(const r of Object.values(actualRows[st])){
    const label=cell(name,`B${r}`).values[0][0];
    if(String(label).length>55){cell(name,`B${r}`).format.wrapText=true;cell(name,`B${r}`).format.rowHeight=30;}
  }
}
cell('Source Data',`B11:S${11+dataRows.length}`).format.font={name:'Helvetica Neue',size:10};
cell('Source Data',`H12:H${11+dataRows.length}`).format.font.color=colors.blue;
cell('Source Data',`Q12:Q${11+dataRows.length}`).format.font={color:colors.green,underline:'single'};
cell('Source Data',`F12:G${11+dataRows.length}`).format.horizontalAlignment='left';
cell('Source Data',`F12:G${11+dataRows.length}`).format.wrapText=true;
cell('Source Data',`G1:G${11+dataRows.length}`).format.columnWidth=38;
cell('Source Data',`B12:S${11+dataRows.length}`).format.rowHeight=30;
cell('Source Data',`M1:M${11+dataRows.length}`).format.columnWidth=40;
cell('Source Data',`N1:N${11+dataRows.length}`).format.columnWidth=28;
cell('Source Data',`O1:O${11+dataRows.length}`).format.columnWidth=42;
const sourceTable=sheets['Source Data'].tables.add(`B11:S${11+dataRows.length}`,true,'SourceObservations');
sourceTable.showFilterButton=true;sourceTable.style='TableStyleLight1';
cell('Source Register','H8:H40').format.wrapText=true;cell('Source Register','H8:H40').format.rowHeight=30;
cell('Summary','B5').format.rowHeight=45;
cell('Operating Model','C59:K60').setNumberFormat('0.000');

wb.recalculate();
const checks=[];
for(const def of checkDefs)for(const c of def.columns){
  const value=cell('Checks',`${c}${def.row}`).values[0][0];
  checks.push({check:def.label,cell:`Checks!${c}${def.row}`,value,passed:typeof value==='number'&&Math.abs(value)<.01});
}
for(const address of ['E34','E35','E36','F37','F38','F39','G41','I42','J43','F45','F46','F47','F48','F49']){
  const value=cell('Checks',address).values[0][0];checks.push({check:address,cell:`Checks!${address}`,value,passed:typeof value==='number'&&Math.abs(value)<.01});
}
const errorScan=await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:25},maxChars:3500});
console.log('Formula scan',errorScan.ndjson);
const failed=checks.filter(c=>!c.passed);
if(failed.length){console.log(JSON.stringify(failed,null,2));throw new Error(`${failed.length} forecast reconciliations failed`);}

const file=path.join(outDir,'Dollarama_Three_Statement_Model.xlsx');
await (await SpreadsheetFile.exportXlsx(wb)).save(file);
const reopened=await SpreadsheetFile.importXlsx(await FileBlob.load(file));
reopened.recalculate();
const baselineSales=reopened.worksheets.getItem('Forecast IS').getRange('G13').values[0][0];
const baselineCash=reopened.worksheets.getItem('Forecast BS').getRange('G13').values[0][0];
const baselineActual=reopened.worksheets.getItem('Actuals IS').getRange(`G${actualRows.IS.revenue}`).values[0][0];
const testInput=`G${driverRows.canada_sss+1}`;
const original=reopened.worksheets.getItem('Assumptions').getRange(testInput).values[0][0];
reopened.worksheets.getItem('Assumptions').getRange(testInput).values=[[original+.01]];
reopened.recalculate();
const changedSales=reopened.worksheets.getItem('Forecast IS').getRange('G13').values[0][0];
const changedCash=reopened.worksheets.getItem('Forecast BS').getRange('G13').values[0][0];
const changedActual=reopened.worksheets.getItem('Actuals IS').getRange(`G${actualRows.IS.revenue}`).values[0][0];
const inputTests=[{input:`Assumptions!${testInput}`,change:'Increase comparable sales by 1 percentage point',
  baselineSales,changedSales,baselineCash,changedCash,actualsUnchanged:changedActual===baselineActual,
  passed:changedSales>baselineSales&&changedCash!==baselineCash&&changedActual===baselineActual}];
reopened.worksheets.getItem('Assumptions').getRange(testInput).values=[[null]];reopened.recalculate();
const missingSales=reopened.worksheets.getItem('Forecast IS').getRange('G13').values[0][0];
inputTests.push({input:`Assumptions!${testInput}`,change:'Clear a required forecast input',observed:missingSales,
  passed:typeof missingSales!=='number'});
reopened.worksheets.getItem('Assumptions').getRange(testInput).values=[[0]];reopened.recalculate();
const zeroSales=reopened.worksheets.getItem('Forecast IS').getRange('G13').values[0][0];
inputTests.push({input:`Assumptions!${testInput}`,change:'Use a valid zero growth rate',observed:zeroSales,
  passed:typeof zeroSales==='number'&&Number.isFinite(zeroSales)});
reopened.worksheets.getItem('Assumptions').getRange(testInput).values=[[original]];reopened.recalculate();
const lateInput=`K${driverRows.aus_gm+1}`;
const lateOriginal=reopened.worksheets.getItem('Assumptions').getRange(lateInput).values[0][0];
const lateBefore=reopened.worksheets.getItem('Forecast IS').getRange('K38').values[0][0];
const earlierBefore=reopened.worksheets.getItem('Forecast IS').getRange('J38').values[0][0];
reopened.worksheets.getItem('Assumptions').getRange(lateInput).values=[[lateOriginal+.01]];reopened.recalculate();
const lateAfter=reopened.worksheets.getItem('Forecast IS').getRange('K38').values[0][0];
const earlierAfter=reopened.worksheets.getItem('Forecast IS').getRange('J38').values[0][0];
inputTests.push({input:`Assumptions!${lateInput}`,change:'Raise the final-year Australia margin by 1 percentage point',
  before:lateBefore,after:lateAfter,earlierYearUnchanged:earlierBefore===earlierAfter,
  passed:lateAfter>lateBefore&&earlierBefore===earlierAfter});
reopened.worksheets.getItem('Assumptions').getRange(lateInput).values=[[lateOriginal]];reopened.recalculate();
const originalGuide=`H${sourceMap.get('guidance|2027|Guidance|Canada|gross_margin_lower')}`;
reopened.worksheets.getItem('Source Data').getRange(originalGuide).values=[[null]];reopened.recalculate();
const missingGuideIncome=reopened.worksheets.getItem('Forecast IS').getRange('F38').values[0][0];
const unaffectedRevenue=reopened.worksheets.getItem('Forecast IS').getRange('F13').values[0][0];
inputTests.push({input:`Source Data!${originalGuide}`,change:'Clear an original required gross-margin guidance bound',
  netIncome:missingGuideIncome,revenue:unaffectedRevenue,
  passed:typeof missingGuideIncome!=='number'&&typeof unaffectedRevenue==='number'});
if(inputTests.some(t=>!t.passed))throw new Error('Saved-workbook input test failed');

const previewDir=path.join(outDir,'previews');await fs.mkdir(previewDir,{recursive:true});
for(const name of names){
  const range=name==='Cover'?'A1:M22':name==='Summary'?'A1:M44':name==='Source Data'?'A1:K25':
    name==='Source Register'?'A1:I27':name==='Start Here'?'A1:C43':'A1:K45';
  const preview=await wb.render({sheetName:name,range,scale:1.5,format:'png'});
  await fs.writeFile(path.join(previewDir,`${name.replaceAll(' ','_')}.png`),new Uint8Array(await preview.arrayBuffer()));
}
for(const [name,ranges]of Object.entries({Assumptions:['A43:K85','A85:K127','A127:K150'],Capital:['A32:K60'],
 'Operating Model':['A28:K62'],'Forecast BS':['A34:K64'],'Forecast CF':['A28:K56'],Checks:['A30:K51'],
 'Start Here':['A25:C52']})){
  for(const range of ranges){
    const preview=await wb.render({sheetName:name,range,scale:1.5,format:'png'});
    await fs.writeFile(path.join(previewDir,`${name.replaceAll(' ','_')}_${range.replace(':','-')}.png`),new Uint8Array(await preview.arrayBuffer()));
  }
}
const forecastRows=[];
for(const c of ['F','G','H','I','J','K']){
  const fy=2027+['F','G','H','I','J','K'].indexOf(c);
  const row={fiscal_year:fy,classification:'analyst_forecast_with_reported_YTD_for_FY2027'};
  for(const [key,ref]of [['revenue',I('revenue',c)],['net_income',I('NI',c)],['cash_flow_operations',F('CFO',c)],
    ['cash_capex',O('retailCapex',c)],['lease_cash_payments',C('leasePayment',c)],['cash',B('cash',c)],
    ['total_assets',B('assets',c)],['total_liabilities_equity',B('liabEquity',c)]]){
    const [sheetName,address]=ref.split('!');row[key]=sheets[sheetName.replaceAll("'",'')].getRange(address).values[0][0];
  }
  forecastRows.push(row);
}
await fs.writeFile(path.join(root,'reports/forecast_summary.json'),JSON.stringify({as_of:'2026-12-21',
  actual_cutoff:'2026-11-01',unit:'CAD_thousands',forecast:forecastRows},null,2)+'\n');
await fs.writeFile(path.join(root,'reports/model_checks.json'),JSON.stringify({
  as_of:'2026-12-21',forecast_reconciliations:checks,input_tests:inputTests,all_passed:true,
  native_Excel_application_recalculation:'Not tested. Saved XLSX reopened and recalculated with Artifact Tool.',
  source_status:'Annual statements audited; FY2027 YTD interim statements unaudited.',
},null,2)+'\n');
await fs.writeFile(path.join(root,'data/processed/forecast_assumptions.json'),JSON.stringify({
  as_of:'2026-12-21',periods:['Q4 FY2027','FY2028','FY2029','FY2030','FY2031','FY2032'],drivers:driverSpecs,
  fixed_policy_assumptions:['No additional buybacks, issuance, cash PSU settlement or acquisition after Q3',
    'Borrowing principal refinanced and held constant','No FX or derivative gains forecast',
    'Goodwill, derivatives, deferred taxes and other non-operating balances held constant',
    'Australia losses receive no new tax benefit; tax-loss utilization excluded'],
},null,2)+'\n');
console.log(JSON.stringify({file,sourceObservations:dataRows.length,forecastChecks:checks.length,
  inputTests:inputTests.length,forecast:forecastRows.map(r=>({year:r.fiscal_year,sales:r.revenue,cash:r.cash}))},null,2));
