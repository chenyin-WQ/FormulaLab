;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...costbomPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='firstYearCv',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '整车总成本不得超过预算。单件方案与整车成本独立输入，调整采购方案后请同步更新总额。',
  '自制总价 = 材料与加工费 × 数量 + 一次性工装费。自制不高于外购即可通过。',
  '将全部零件的加工时间计入车间总工时，排程不得超过团队可用工时。',
  'BOM 覆盖率至少 95%，且须按时提交。迟交每天扣 10 分，最多扣 70 分，超过 7 天取消资格。附录项数仅记录。',
  '四项校核均通过后，由负责人和复核人共同签核。'
 ];
 const groups=[
  [['totalCostUsd','整车成本 / $',0,40000,100],['budgetUsd','预算上限 / $',100,40000,100]],
  [['qty','数量 / 件',1,12,1],['buyUnitUsd','外购单价 / $',0,1200,5],
   ['matUnitUsd','单件材料 / $',0,600,5],['cncHrsPerUnit','单件 CNC / h',0,16,.5],
   ['rateUsdHr','加工费率 / $/h',0,120,1],['fixtureUsd','工装费 / $',0,2000,10]],
  [['totalShopHrs','车间总工时 / h',0,800,5],['teamCapHrs','可用工时 / h',10,800,5]],
  [['bomCoveragePct','BOM 覆盖率 / %',0,100,1],['addendumItems','附录项数',0,50,1],['lateDays','迟交天数',0,14,1]],[]
 ];
 const demos=[
  ['demoBudgetFault','预算超支',{totalCostUsd:26000,budgetUsd:22000}],
  ['demoMakeBuyFault','自制亏损',{buyUnitUsd:150,fixtureUsd:2000}],
  ['demoHoursFault','工时超限',{totalShopHrs:550,teamCapHrs:480}],
  ['demoBomFault','BOM 覆盖不足或迟交',{bomCoveragePct:90,lateDays:8}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validCostbomCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validCostbomCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateCostbom(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('costbom', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`CST-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=groups[step];
  const {name}=costbomPresets[presetId];
  function controls(){
   const html=sliders.map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateCostbom(s);
   el('diagram').innerHTML=drawCostbomView(s,r,step);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=costbomSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+costbomSteps[step]:'红线 · '+(step===4?failed.join('，'):demos[step][1]);
   el('detail').textContent=[
    '预算余额 $'+r.budgetMarginUsd+' · 使用率 '+r.budgetUtilPct.toFixed(1)+'%',
    '自制 $'+r.makeTotal+' · 外购 $'+r.buyTotal+' · 自制'+(r.savingsUsd>=0?'节省':'多支出')+' $'+Math.abs(r.savingsUsd),
    '本批 CNC '+s.qty*s.cncHrsPerUnit+' h · 车间剩余 '+(s.teamCapHrs-s.totalShopHrs)+' h',
    '覆盖率 '+s.bomCoveragePct+'% · 附录 '+s.addendumItems+' 项 · 迟交 '+s.lateDays+' 天 · 扣 '+r.penaltyPts+' 分'+(r.dq?' · DQ 取消资格':''),
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=costbomSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
    validate(r);
   }
  }
  for(const b of el('presets').children) b.setAttribute('aria-pressed',String(b.dataset.preset===presetId));
  for(const b of el('steps').children){
   if(+b.dataset.step===step) b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  }
  el('prev').disabled=step===0;
  el('next').disabled=step===4;
  el('work').innerHTML=`<article><h2>${costbomSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="static.html">静态总分</a><a href="workshop.html">车间紧固</a><a href="scrut.html">赛场车检</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const fault=demos[step][2];
   if(active[step]){
    Object.assign(s,active[step]);
    active[step]=null;
   }else{
    active[step]=Object.fromEntries(Object.keys(fault).map(k=>[k,s[k]]));
    Object.assign(s,fault);
   }
   render();
  };
  update();
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateCostbom(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().costbom;
   if(validCostbomCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(costbomPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=costbomSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
