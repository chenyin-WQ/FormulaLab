;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...coolingPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='singleSidepod',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '空气温升须 ≤45 °C，入口水温须在限值内。风扇流量与来流有效流量取较大值。试将来流调至 30 m/s，观察温升变化。',
  '进风口面积取芯体迎风面积的 35%–75%，出口面积取入口的 1.15–1.90 倍。按单个风道计算。',
  '迎风速度须在 3–9.5 m/s，压降不超过堵转静压的 85%。曲线仅示意，芯厚变化后须重新实测压降。',
  '怠速按热负荷的 38% 校核。风扇散热量须覆盖需求，电功率不得超过 250 W。',
  '四项校核均通过后，由负责人和复核人共同签核。'
 ];
 const controlsByStep=[
  [['heatKW','热负荷 / kW',1,80,1],['ambientC','环温 / °C',0,50,1],
   ['inletCoolantC','入口水温 / °C',20,130,1],['coolantLimitC','水温限值 / °C',45,120,1],
   ['airSpeedMs','来流速度 / m/s',0,60,1]],
  [['ductInletCm2','进风口 / cm²',50,800,1],['ductOutletCm2','出风口 / cm²',50,1000,1],
   ['coreWmm','芯宽 / mm',100,450,1],['coreHmm','芯高 / mm',100,400,1],['coreThickMm','芯厚 / mm',15,80,1]],
  [['dpCorePa','芯体压降 / Pa',0,550,1],['fanStallPa','堵转静压 / Pa',50,500,1],['fanFlowM3s','风量 / m³/s',0,1,0.01]],
  [['fanFlowM3s','风量 / m³/s',0,1,0.01],['fanPowerW','电功率 / W',0,400,1]],[]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validCoolingCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validCoolingCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateCooling(s);
  if(!valid(r)) return;
  const report={presetId,mode:coolingPresets[presetId].mode,...s,...r};
  saveRelay('cooling', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`CLG-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=controlsByStep[step];
  const demos=[
   ['demoHeatFault','热负荷过高',()=>({heatKW:s.heatKW+28,inletCoolantC:s.coolantLimitC+4})],
   ['demoDuctFault','风道收窄',()=>({ductInletCm2:95,ductOutletCm2:90})],
   ['demoDpFault','压降过大',()=>({dpCorePa:s.fanStallPa+45})],
   ['demoFanFault','风量不足',()=>({fanFlowM3s:0.08})]
  ];
  const {name}=coolingPresets[presetId];
  function controls(){
   const html=sliders.map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${Math.max(max,s[id])}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateCooling(s);
   el('diagram').innerHTML=drawCoolingView(s,r,step);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=coolingSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+coolingSteps[step]:'红线 · '+(step===4?failed.join('，'):active[step]?demos[step][1]:coolingSteps[step]);
   el('detail').textContent=[
    '空气质量流量 '+r.mdotAirKgS.toFixed(3)+' kg/s · 温升 '+r.airDeltaTC.toFixed(1)+' °C',
    '迎风面积 '+Math.round(r.coreAreaM2*10000)+' cm² · 进风 '+s.ductInletCm2+' cm² · 出风 '+s.ductOutletCm2+' cm²',
    '压降占比 '+(100*r.dpRatio).toFixed(1)+'% · 风量 '+s.fanFlowM3s+' m³/s',
    '怠速散热裕量 '+r.fanMarginPct.toFixed(1)+'%',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=coolingSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${coolingSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/CV/CV1.1.1">CV1.1.1</a><a href="aero.html">空动套件</a><a href="thermal.html">电池热管理</a><a href="powertrain.html">动力冷却</a><a href="mastery.html">全景矩阵</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const fault=demos[step][2]();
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateCooling(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().cooling;
   if(validCoolingCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(coolingPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=coolingSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
