;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...ergoPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='uprightSeat',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  'T4.10.5 · 座椅调至最后，踏板调至最前。拆除无人驾驶执行器后，髋圆心至踏板后端的最小距离恢复为 915 mm。',
  'T6.1.2 / T6.4.1 · 从肩点向后量角，上正下负。此练习统一采用 45°–65° 腰带角。斜躺坐姿另查双反潜带、认证标签和锚点强度。',
  'T6.4.1 · 车手佩戴头盔正常就座，量后距及接触点至最近边缘的距离。逐一复核所有车手。',
  'T4.12.4 · 在全部转向位置检查轮缘最高点和水平距离。下视角 12° 为本练习目标。',
  '四项几何检查通过后，由负责人和复核人分别填写代号。签核记录仅供教学演练。'
 ];
 const sliders=[
  [['hipToPedalMm','髋至踏板 / mm',800,1100,1],['helmetClearMm','头盔净空 / mm',0,100,1],['hoopInnerWMm','主环内宽 / mm',320,480,1]],
  [['lapAngleDeg','腰带角 / °',25,80,1],['shoulderAngleDeg','肩带角 / °',-35,20,1],['shoulderGapMm','肩带中心距 / mm',140,280,1],
   ['bracketAreaMm2','固定环截面 / mm²',40,100,1],['bracketThickMm','固定环厚度 / mm',1,3,.1]],
  [['headrestThickMm','头枕厚度 / mm',20,70,1],['helmetGapMm','头盔后距 / mm',0,50,1],['edgeMarginMm','距边 / mm',20,90,1],['headrestAreaCm2','头枕面积 / cm²',150,350,1]],
  [['frontHoopToWheelMm','前环至方向盘 / mm',100,350,1],['sightDownDeg','下视角 / °',0,30,1]],[]
 ];
 const demos=[
  ['demoTemplateFault','踏板过近与净空不足',{hipToPedalMm:840,helmetClearMm:35}],
  ['demoHarnessFault','带角与间距超限',{lapAngleDeg:34,shoulderAngleDeg:-28,shoulderGapMm:260}],
  ['demoHeadrestFault','头枕过薄与后距过大',{headrestThickMm:28,helmetGapMm:38}],
  ['demoReachFault','方向盘越顶与视野不足',{frontHoopToWheelMm:290,wheelBelowHoop:false,sightDownDeg:8}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validErgoCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validErgoCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateErgo(s);
  if(!valid(r)) return;
  const report={presetId,...r};
  saveRelay('ergo', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`ERGO-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=ergoPresets[presetId];
  const checks=step===0?[['avActuator','装有无人驾驶执行器']]:step===3?[['wheelBelowHoop','方向盘轮缘不高于前环']]:[];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   for(const [id,name] of checks) html+=`<label class="docs"><input type="checkbox" id="${id}">${name}</label>`;
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateErgo(s);
   el('diagram').innerHTML=drawErgoView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const issues=[
    ['踏板距不足','头盔净空不足','主环内宽不足'],
    ['腰带角超限','肩带角超限','肩带中心距超限','固定环截面或厚度不足'],
    ['头枕过薄','头盔后距过大','距边不足','头枕面积不足'],
    ['方向盘过远或越顶','下视角不足'],
    ergoSteps.slice(0,4)
   ];
   const passed=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.stages][step];
   const failures=issues[step].filter((_,i)=>!passed[i]);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+ergoSteps[step];
   el('detail').textContent=[
    '踏板距余量 '+(s.hipToPedalMm-r.minHipMm)+' mm · 净空余量 '+(s.helmetClearMm-50)+' mm',
    '固定环截面 '+s.bracketAreaMm2+' mm² · 厚度 '+s.bracketThickMm+' mm',
    '后距余量 '+(25-s.helmetGapMm)+' mm · 距边余量 '+(s.edgeMarginMm-50)+' mm',
    '水平距离余量 '+(250-s.frontHoopToWheelMm)+' mm · 下视角余量 '+(s.sightDownDeg-12)+'°',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=ergoSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
    validate(r);
   }
  }
  function change(k,value){
   s[k]=value;
   update();
  }
  for(const b of el('presets').children) b.setAttribute('aria-pressed',String(b.dataset.preset===presetId));
  for(const b of el('steps').children){
   if(+b.dataset.step===step) b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  }
  el('prev').disabled=step===0;
  el('next').disabled=step===4;
  el('work').innerHTML=`<article><h2>${ergoSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TS/T4.10.5">T4.10.5 模板</a><a href="/*MAIN*/#exam/TS/T6.1.2">T6.1.2 安全带</a><a href="/*MAIN*/#exam/TS/T6.4.1">T6.4.1 头枕</a><a href="layout.html">总布置</a><a href="scrut.html">车检记录</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  for(const [k] of checks){
   el(k).checked=s[k];
   el(k).onchange=()=>change(k,el(k).checked);
  }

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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateErgo(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().ergo;
   if(validErgoCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(ergoPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=ergoSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
