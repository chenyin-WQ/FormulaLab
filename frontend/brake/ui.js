;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...brakePresets[id].defaults,chkLockup:false,chkBspd:false,code:'',owner:'',reviewer:''});
 let presetId='brakeCv',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const rules=[
  '前轴偏置应介于理想值与理想值加 14 个百分点之间。绿线为理想分配，虚线按后轴占比 100% − β 计算。红区提示后轮先抱死风险。',
  '以 400 N 脚力计算两路压力，教学上限 12 MPa。T7.1 的 2000 N 用于踏板结构校核。踏板比取 3.5–7。',
  '按每轮活塞总面积计算。前轮应先于后轮或同时抱死，后轮抱死脚力应 ≤ 450 N。实际顺序还受主缸和卡钳尺寸影响。',
  '每次从 80 km/h 刹停，按偏置分配动能。图示单侧前盘温度，超过 550 °C 提示热衰退风险。',
  '现场确认四轮抱死和 BSPD 动作。五关通过后，由负责人和复核人共同签核。'
 ];
 const sliders=[
  [['massKg','整车质量 / kg',180,360,1],['wbMm','轴距 / mm',1400,1800,5],['cgMm','质心高 / mm',180,350,5],
   ['frontStaticPct','静态前轴占比 / %',35,55,1],['decelG','减速度 / g',0,1.6,.05],['biasPct','前轴偏置 β / %',40,90,1]],
  [['pedalRatio','踏板比',3,8,.1],['mcFrontMm','前主缸直径 / mm',12,22,.1],['mcRearMm','后主缸直径 / mm',12,22,.1],
   ['pedalStructRatedN','踏板额定承载 / N',1500,3000,50]],
  [['calPistonsF','前卡钳活塞数',2,6,2],['calPistonsR','后卡钳活塞数',2,6,2],['calDiaMm','活塞直径 / mm',20,35,.1],
   ['discEffRadiusMm','有效盘半径 / mm',65,120,1],['padMu','摩擦片摩擦系数',.2,.65,.01],
   ['tireMu','轮胎摩擦系数',.8,2,.05],['tireRadiusMm','轮胎半径 / mm',180,280,1]],
  [['discMassKg','单盘质量 / kg',.5,2,.05],['stops','重刹次数',0,24,1],['coolEff','散热比例',0,.9,.05]],[]
 ];
 const demos=[
  ['demoBiasFault','后轴偏置过大',{biasPct:55}],
  ['demoHydFault','前路超压',{mcFrontMm:12.7,pedalRatio:6.8}],
  ['demoLockFault','摩擦片低摩擦',{padMu:.22}],
  ['demoHeatFault','轻盘连续重刹',{discMassKg:.55,stops:24}]
 ];
 function demoActive(){
  return Object.entries(demos[step][2]).every(([k,v])=>s[k]===v);
 }
 function controls(){
  let html=sliders[step].map(([id,name,min,max,inc])=>
   `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
  if(step===3) html+=`<label>盘材 · 比热 / J/(kg·K)<select id="discMat">${Object.entries(brakeMaterials).map(([key,[name]])=>
   `<option value="${key}" ${key===s.discMat?'selected':''}>${name}</option>`).join('')}</select></label>`;
  if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
  return html+`<label><input type="checkbox" id="chkLockup">已确认四轮直线抱死不跑偏</label>
   <label><input type="checkbox" id="chkBspd">已确认 BSPD ≥500 ms 锁存断电</label>
   <div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
   ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
   <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
   <small id="receipt" role="status"></small>`;
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validBrakeCode(s[k]))&&s.owner.toLowerCase()!==s.reviewer.toLowerCase();
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner.toLowerCase()===s.reviewer.toLowerCase();
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validBrakeCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateBrake(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('brake',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`BRAKE-PRECHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=evaluateBrake(s);
  el('diagram').innerHTML=drawBrakeView(s,r,step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
  const reasons=[
   ['前轴偏置低于理想值','前轴偏置超出上限'],
   ['前路超过 12 MPa','后路超过 12 MPa','踏板承载不足 2000 N','踏板比超出范围'],
   ['后轮先抱死','后轮抱死脚力超过 450 N'],['盘温超过 550 °C'],
   ['待确认四轮抱死','待确认 BSPD']
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.s4Checks][step];
  const failures=reasons[step].filter((_,i)=>!checks[i]);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+brakeSteps[step];
  el('detail').textContent=[
   `动态轴荷 · 前 ${r.wf.toFixed(0)} N / 后 ${r.wr.toFixed(0)} N · 理想前轴占比 ${r.idealBeta.toFixed(1)}%`,
   `平衡杆推力 ${r.fBar.toFixed(0)} N · 前路 ${r.pFrontMPa.toFixed(2)} MPa / 后路 ${r.pRearMPa.toFixed(2)} MPa`,
   `抱死脚力 · 前 ${r.fLockFrontN.toFixed(1)} N / 后 ${r.fLockRearN.toFixed(1)} N`,
   `单侧前盘每次分配 ${(r.eFrontDiscJ/1000).toFixed(1)} kJ · ${s.stops} 次后 ${r.tDiscC.toFixed(1)} °C`,
   r.stages.every(Boolean)?'五关通过':'待完成：'+brakeSteps.filter((_,i)=>!r.stages[i]).join('、')
  ][step];
  if(step<4) el(demos[step][0]).textContent=demoActive()?'恢复预设参数':'演示'+demos[step][1];
  if(step===4){
   el('summary').innerHTML=brakeSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${brakeSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#series/braking">制动系列</a><a href="/*MAIN*/#exam/TT/T7.1.1">规则自测</a><a href="/*MAIN*/#calc/3">轴荷转移试算</a></article>
   <aside>${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step===3) el('discMat').onchange=()=>{s.discMat=el('discMat').value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const restore=demoActive();
   for(const [k,v] of Object.entries(demos[step][2])) s[k]=restore?brakePresets[presetId].defaults[k]:v;
   render();
  };
  if(step===4){
   for(const k of ['chkLockup','chkBspd']){
    el(k).checked=s[k];
    el(k).onchange=()=>{s[k]=el(k).checked;update()};
   }
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateBrake(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().brake;
   update();
   if(validBrakeCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(brakePresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=brakeSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
