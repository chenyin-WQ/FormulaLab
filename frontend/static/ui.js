;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...staticPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='seasonRookie',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const rules=[
  '六项合计至少 85 分，验证实测至少 15 分。答辩时用台架或赛道数据说明设计取舍。',
  'A8.3.1 教学示例按每天 10 分、最多 70 分扣减。迟交超过 2 天触发预警，超过 7 天有取消资格风险。BOM 金额与基础分分别估算。',
  '固定投入除以单车毛利得到盈亏平衡销量。虚线标出计划销量，圆点标出 60 辆以内的收支交点。',
  '静态满分 325，动态满分 675。以 500 分为本练习目标，检查动态赛还有多少余量。',
  '核对六份文件并通过前四关，再由两人签核。更改参数后请重新导出。'
 ];
 const sliders=[
  designFields.map(([k,name])=>[k,name,0,25,1]),
  [...bomFields.map(([k,name])=>[k,name+' / 万元',0,100,1]),['costBasePts','成本基础分',0,100,1],['lateDays','迟交天数',0,14,1]],
  [['bizScore','商业答辩分',0,75,1],['unitCost','单车成本 / 万元',1,25,.5],['unitPrice','单车售价 / 万元',1,30,.5],
   ['fixedInvest','固定投入 / 万元',0,500,5],['volume','计划销量 / 辆',0,60,1]],
  [['dynamicPts','动态得分',0,675,'any']],[]
 ];
 const demos=[
  ['demoDesignFault','验证不足',{verify:8,arch:12,susp:12}],
  ['demoLateFault','迟交 8 天',{lateDays:8}],
  ['demoBizFault','低价亏损',{unitPrice:8.5,volume:18}],
  ['demoScoreFault','动态失分',{dynamicPts:180}]
 ];
 const plan=()=>evaluateStatic(s);
 function demoActive(){
  return Object.entries(demos[step][2]).every(([k,v])=>s[k]===v);
 }
 function controls(){
  let html=sliders[step].map(([id,name,min,max,inc])=>
   `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
  if(step===3){
   const pts=readRelay().testing?.dynamicTotal;
   if(Number.isFinite(pts))html+=`<p><button id="syncTestingPts">导入赛道测试 · ${+pts.toFixed(2)} 分</button>${pts<0||pts>675?'（按 0–675 分范围导入）':''}</p>`;
  }
  if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
  return `<div class="docs">${staticDocs.map(([k,name])=>`<label><input type="checkbox" id="${k}">${name}</label>`).join('')}</div><div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
   ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
   <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
   <small id="receipt" role="status"></small>`;
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validStaticCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validStaticCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=plan();
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('static',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`STATIC-PLAN-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=plan();
  el('diagram').innerHTML=drawStaticView(s,r,step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=+s[k].toFixed(2);
  const reasons=[
   ['设计低于 85 分','验证实测低于 15 分'],['存在 DQ 风险','迟交超过 2 天'],
   ['单车毛利非正','销量未达平衡点'],['赛季总分低于 500 分'],['六份文件尚未全部核对']
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.s4Checks][step];
  const failures=reasons[step].filter((_,i)=>checks[i]===false);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+staticSteps[step];
  el('detail').textContent=[
   `设计 ${r.designPts} / 150 · 验证实测 ${s.verify} / 25`,
   `BOM 合计 ${r.bomTotalK} 万元 · 迟交扣 ${r.latePenalty} 分 · 成本净分 ${r.costNetPts}`,
   `单车毛利 ${r.margin} 万元 · 净利润 ${r.netProfit} 万元 · ${Number.isFinite(r.qBe)?'至少销售 '+Math.ceil(r.qBe)+' 辆保本':'无法保本'}`,
   `静态 ${r.staticTotal} + 动态 ${+s.dynamicPts.toFixed(2)} = ${+r.seasonTotal.toFixed(2)} / 1000`,
   staticPresets[presetId].name+' · 赛季总分 '+ +r.seasonTotal.toFixed(2)
  ][step];
  if(step<4) el(demos[step][0]).textContent=demoActive()?'恢复预设参数':'演示'+demos[step][1];
  if(step===4){
   el('summary').innerHTML=staticSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
   validate(r);
  }
 }
 function render(){
  for(const b of el('presets').children) b.setAttribute('aria-pressed',String(b.dataset.preset===presetId));
  for(const b of el('steps').children){
   if(+b.dataset.step===step) b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  }
  el('prev').disabled=step===0;
  el('next').disabled=step===4;
  el('work').innerHTML=`<article><h2>${staticSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#series/testing/5">设计答辩</a><a href="/*MAIN*/#exam/S/S1.1">静态积分</a><a href="/*MAIN*/#quiz">规则自测</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const restore=demoActive();
   for(const [k,v] of Object.entries(demos[step][2])) s[k]=restore?staticPresets[presetId].defaults[k]:v;
   render();
  };
  if(el('syncTestingPts')) el('syncTestingPts').onclick=()=>{
   const pts=readRelay().testing?.dynamicTotal;
   if(Number.isFinite(pts))s.dynamicPts=Math.max(0,Math.min(675,pts));
   render();
  };
  if(step===4){
   for(const [k] of staticDocs){
    el(k).checked=!!s[k];
    el(k).onchange=()=>{s[k]=el(k).checked;update()};
   }
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(plan())};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().static;
   update();
   if(validStaticCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(staticPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=staticSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
