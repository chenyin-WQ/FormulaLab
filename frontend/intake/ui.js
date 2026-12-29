;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...intakePresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='single450',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '喉部达到 Mach 1 后，继续降低下游压力也无法增加质量流量。排量上限 710 cc，汽油限流直径上限 20.0 mm。',
  '歧管越长、稳压腔越大，谐振频率越低。检查容积 1.5–5.0 L 和频率 25–140 Hz。以峰值转速的一半作为比较基准。',
  '按阻塞流量和汽油密度 0.745 kg/L 估算。目标 λ 为 0.83–0.95。增大喷嘴流量或增加喷嘴数量可降低占空比。',
  '按 22 km 匀耗估算用油量。D8.18.1 零分线为 26 L/100 km，教学判定允许等于限值。',
  '四项校核均通过后，由负责人和复核人共同签核。'
 ];
 const inputs=[
  [['dispCc','排量 / cc',250,800,5],['restrictorMm','限流直径 / mm',12,24,0.1],
   ['cd','流量系数 Cd',0.6,1,0.01],['ambientTempC','环境温度 / °C',-10,50,1]],
  [['plenumL','稳压腔 / L',0.5,6,0.1],['runnerLenMm','歧管长度 / mm',100,600,5],
   ['runnerDMm','歧管直径 / mm',20,50,1],['peakRpm','峰值转速 / rpm',4000,16000,100]],
  [['injectors','喷嘴数量',1,8,1],['injCcMin','单嘴流量 / cc/min',100,900,5],
   ['lambda','过量空气系数 λ',0.75,1.1,0.01],['dutyTargetMax','占空比上限 / %',60,95,1]],
  [['avgFuelLPer100','油耗 / L/100 km',5,35,0.1]],[]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validIntakeCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validIntakeCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateIntake(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('intake', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`INT-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=inputs[step];
  const demos=[
   ['demoRestrFault','排量或限流直径超限',{restrictorMm:22,dispCc:750}],
   ['demoPlenumFault','稳压腔容积或频率越界',{plenumL:0.9}],
   ['demoInjFault','占空比或 λ 越界',{injCcMin:120,lambda:1.02}],
   ['demoFuelFault','耐久油耗超限',{avgFuelLPer100:29.5}]
  ];
  const {name}=intakePresets[presetId];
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
   const r=evaluateIntake(s);
   el('diagram').innerHTML=drawIntakeView(s,r,step);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=intakeSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+intakeSteps[step]:'红线 · '+(step===4?failed.join('，'):demos[step][1]);
   el('detail').textContent=[
    '阻塞流量 '+r.mdotMaxKgS.toFixed(5)+' kg/s · 估算功率 '+r.estMaxKw.toFixed(1)+' kW',
    '谐振 '+r.helmHz.toFixed(1)+' Hz · 等效转速 '+Math.round(r.tuneRpm)+' rpm · 偏差 '+r.rpmDiffPct.toFixed(1)+'%',
    '空燃比 '+r.afr.toFixed(2)+' · 占空比 '+r.dutyPct.toFixed(1)+'% · 每只喷嘴至少需 '+Math.ceil(r.fuelCcMin*100/s.dutyTargetMax/s.injectors)+' cc/min',
    '22 km 用油 '+r.enduranceL.toFixed(3)+' L · 距零分线 '+(5.72-r.enduranceL).toFixed(3)+' L',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=intakeSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${intakeSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/CV/CV1.1.1">CV1.1.1</a><a href="thermal.html">电池热管理</a><a href="powertrain.html">动力冷却</a><a href="mastery.html">全景矩阵</a></article>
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateIntake(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().intake;
   if(validIntakeCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(intakePresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=intakeSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
