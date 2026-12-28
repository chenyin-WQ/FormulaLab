;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...aeroPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='aeroHigh',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const rules=[
  'T9.3.1 / T2.1.1 · 干胎直行、无车手，从轮胎最外端量外伸。另查头枕分区、局部限高与宽度。',
  '攻角超过 15° 后气流分离，下压力衰减，阻力增加。目标升阻比 ≥ 2.5。',
  '前轴气动载荷占比减去静态前轴载荷占比，建议保持在 −12 至 +4 个百分点之间。',
  '净收益目标 ≥ 0.05 g。下压力随车速平方增长，低速时增重可能抵消收益。',
  '支架在 200 N 静载下的挠度应 ≤ 10.0 mm。五关通过后由两人签核。'
 ];
 const sliders=[
  [['frontOverhang','前外伸 / mm',300,850,5],['frontHeight','前高 / mm',150,650,5],
   ['rearOverhang','后外伸 / mm',80,400,5],['rearHeight','后高 / mm',800,1350,5],['tireClearance','轮胎净距 / mm',30,150,5]],
  [['aoaDeg','攻角 / °',0,22,.5],['endplateMm','端板高度 / mm',100,400,5]],
  [['areaFront','前翼面积 / m²',.1,.9,.01],['areaRear','尾翼面积 / m²',.1,1,.01],
   ['areaDiff','扩散器面积 / m²',.1,.6,.01],['cgFrontPct','静态前轴占比 / %',35,60,1]],
  [['aeroMassKg','套件增重 / kg',3,40,.5],['speedKmh','车速 / km/h',0,120,1],
   ['baseMu','基础摩擦系数',.8,2,.05],['carMassKg','原车质量 / kg',180,350,1]],
  [['deflMm','支架挠度 / mm',1,16,.2]]
 ];
 const demos=[
  ['demoEnvFault','包络超限',{frontOverhang:760,rearHeight:1260}],
  ['demoStallFault','失速',{aoaDeg:18}],
  ['demoCopFault','压力中心前移',{areaFront:.80,areaRear:.25}],
  ['demoWeightFault','低速增重',{aeroMassKg:34,speedKmh:42}]
 ];
 function demoActive(){
  return Object.entries(demos[step][2]).every(([k,v])=>s[k]===v);
 }
 function controls(){
  let html=sliders[step].map(([id,name,min,max,inc])=>
   `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
  if(step===1) html+=`<label>翼片数量<select id="elements">${[1,2,3].map(n=>
   `<option value="${n}" ${n===s.elements?'selected':''}>${n} 片</option>`).join('')}</select></label>`;
  if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
  return html+`<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
   ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
   <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
   <small id="receipt" role="status"></small>`;
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validAeroCode(s[k]))&&s.owner.toLowerCase()!==s.reviewer.toLowerCase();
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner.toLowerCase()===s.reviewer.toLowerCase();
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validAeroCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateAero(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('aero',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`AERO-PRECHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=evaluateAero(s);
  el('diagram').innerHTML=drawAeroView(s,r,step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
  const reasons=[
   ['前外伸 > 700 mm','前高 > 500 mm','后外伸 > 250 mm','后高 > 1200 mm','轮胎净距 < 75 mm'],
   ['攻角过大，翼面失速','升阻比 < 2.5'],
   [r.copBias>4?'压力中心偏前，易转向过度':'压力中心偏后，易转向不足'],
   ['净收益不足 0.05 g'],['支架挠度 > 10.0 mm']
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.s4Checks][step];
  const failures=reasons[step].filter((_,i)=>!checks[i]);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+aeroSteps[step];
  el('detail').textContent=[
   `轮胎净距余量 ${s.tireClearance-75} mm · 图示尺寸单位 mm`,
   `下压力系数 ${r.cl.toFixed(2)} · 阻力系数 ${r.cd.toFixed(2)} · 升阻比 ${r.ld.toFixed(2)}`,
   `前轴气动载荷占比 ${r.copFrontPct.toFixed(1)}% · 偏差 ${r.copBias.toFixed(1)} 个百分点`,
   `${s.speedKmh} km/h · 动压 ${r.q.toFixed(1)} Pa · 总面积 ${r.areaTotal.toFixed(2)} m²`,
   r.stages.every(Boolean)?'五关通过':'待完成：'+aeroSteps.filter((_,i)=>!r.stages[i]).join('、')
  ][step];
  if(step<4) el(demos[step][0]).textContent=demoActive()?'恢复预设参数':'演示'+demos[step][1];
  if(step===4){
   el('summary').innerHTML=aeroSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${aeroSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#series/aero">空动系列</a><a href="/*MAIN*/#exam/TT/T9.3.1">规则自测</a><a href="/*MAIN*/#calc/6">力的量级试算</a></article>
   <aside>${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step===1) el('elements').onchange=()=>{s.elements=+el('elements').value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const restore=demoActive();
   for(const [k,v] of Object.entries(demos[step][2])) s[k]=restore?aeroPresets[presetId].defaults[k]:v;
   render();
  };
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateAero(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().aero;
   update();
   if(validAeroCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(aeroPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=aeroSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
