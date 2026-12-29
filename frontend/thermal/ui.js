;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...thermalPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='airCooled18650',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '按并联数均分整包有效电流。单芯电流翻倍，焦耳热增至四倍。整包教学上限为 4.0 kW。',
  '温差 ΔT = 产热功率 ÷（质量流量 × 比热容）。风冷限值 20 °C，液冷限值 8 °C。',
  '从环境温度起算，假设恒定热负荷。总热导独立设定，调整流量后需按台架数据更新热导。峰值不得超过 60 °C。',
  '按产热功率的 1.25 倍选取散热能力，预留 25% 裕量。',
  '四项热校核均通过后，由负责人和复核人共同签核。'
 ];
 function renderSliders(){
  const air=s.packMode==='air';
  return [
   [['rmsCurrentA','整包有效电流 / A',10,150,1],['cellResMohm','单芯内阻 / mΩ',5,50,1]],
   [['flowRate','体积流量 / m³/s',air ? .01:.00001,air ? .2:.0005,air ? .001:.00001],
    ['fluidCp','比热容 / J/(kg·K)',air?900:2500,air?1200:4200,5],
    ['density','密度 / kg/m³',air ? .9:950,air?1.4:1150,air ? .01:1]],
   [['ambientC','环境温度 / °C',10,50,1],['htcWPerK','总热导 / W/K',30,350,1],
    ['thermalMassKJ','热容 / kJ/K',20,90,1],['enduranceMin','耐久时间 / min',12,48,1]],
   [['radCapKW','散热能力 / kW',.1,10,.1]],[]
  ][step];
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validThermalCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validThermalCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateThermal(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('thermal', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`THM-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=renderSliders();
  const demos=[
   ['demoHeatFault','过流产热',{rmsCurrentA:115}],
   ['demoFlowFault','流量不足',{flowRate:s.packMode==='air' ? .04 : .00005}],
   ['demoTempFault','高温与换热衰减',{ambientC:42,htcWPerK:42}],
   ['demoRadFault','散热不足',{radCapKW:1.4}]
  ];
  const {name}=thermalPresets[presetId];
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
   const r=evaluateThermal(s);
   el('diagram').innerHTML=drawThermalView(s,r,step);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=thermalSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+thermalSteps[step]:'红线 · '+(step===4?failed.join('，'):demos[step][1]);
   el('detail').textContent=[
    '单芯 '+r.iCellA.toFixed(2)+' A · 整包产热 '+r.heatKW.toFixed(2)+' kW',
    '质量流量 '+r.mdotKgS.toFixed(4)+' kg/s · 温差 '+r.deltaTC.toFixed(2)+' °C',
    '峰值 '+r.tPeakC.toFixed(2)+' °C · 稳态 '+r.tSteadyC.toFixed(2)+' °C · 时间常数 '+r.tauS.toFixed(1)+' s',
    '所需散热 '+r.reqKW.toFixed(2)+' kW · 裕量 '+r.marginPct.toFixed(1)+'%',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=thermalSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${thermalSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/EV/EV5.3.1">EV5.3.1</a><a href="evpack.html">电车三电</a><a href="powertrain.html">动力冷却</a><a href="mastery.html">全景矩阵</a></article>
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateThermal(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().thermal;
   if(validThermalCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(thermalPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=thermalSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
