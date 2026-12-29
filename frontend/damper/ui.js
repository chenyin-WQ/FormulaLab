;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...damperPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='autoxAero',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '偏频目标 2.0–4.8 Hz。提高轮心刚度会升高偏频，增加角簧上质量会降低偏频。运动比仅记录，输入刚度与阻尼均按轮心等效值计算。',
  '低速阻尼比 ζ = 低速阻尼系数 ÷ 临界阻尼系数。压缩目标 0.45–0.85，回弹目标 0.65–1.15。',
  '压缩与回弹阻尼系数之比应在 0.55–0.78。调整后请复查两项低速阻尼比。',
  '速度指悬架运动速度。拐点目标 40–80 mm/s，越过拐点后压缩力继续上升，斜率降至低速段的 20%–45%。',
  '四项校核均通过后，由负责人和复核人共同签核。'
 ];
 const damping=[['cLowBump','低速压缩 / N·s/m',500,4500,50],['cLowReb','低速回弹 / N·s/m',1000,5500,50]];
 function renderSliders(){
  return [
   [['cornerMassKg','角簧上质量 / kg',30,100,1],['wheelRateNmm','轮心刚度 / N/mm',10,80,1],['motionRatio','运动比（记录）',.5,1.2,.01]],
   damping,damping,
   [['vKneeMms','拐点 / mm/s',20,120,1],['hsSlopeRatio','高速斜率比',.1,.8,.01]],[]
  ][step];
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validDamperCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validDamperCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateDamper(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('damper', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`DMP-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=renderSliders();
  const demos=[
   ['demoFreqFault','偏频过高',{wheelRateNmm:75}],
   ['demoZetaFault','低速阻尼不足',{cLowBump:900,cLowReb:1400}],
   ['demoRatioFault','压伸比过高',{cLowBump:2050,cLowReb:2500}],
   ['demoKneeFault','拐点过晚',{vKneeMms:105}]
  ];
  const {name}=damperPresets[presetId];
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
   const r=evaluateDamper(s);
   el('diagram').innerHTML=drawDamperView(s,r,step);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=damperSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+damperSteps[step]:'红线 · '+(step===4?failed.join('，'):damperSteps[step]+' 超出目标范围');
   el('detail').textContent=[
    '偏频 '+r.rideHz.toFixed(3)+' Hz · 临界阻尼 '+r.cCrit.toFixed(1)+' N·s/m',
    '压缩 ζ '+r.zetaBump.toFixed(3)+' · 回弹 ζ '+r.zetaReb.toFixed(3),
    '压伸比 B/R '+r.brRatio.toFixed(3)+' · 目标 0.55–0.78',
    '拐点压缩力 '+r.fKneeBump.toFixed(1)+' N · 高速斜率 '+r.cHighBump.toFixed(1)+' N·s/m',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=damperSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${damperSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="suspension.html">悬架几何</a><a href="tire.html">轮胎特性</a><a href="telemetry.html">遥测数采</a></article>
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateDamper(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().damper;
   if(validDamperCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(damperPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=damperSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
