;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...setupPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='autoxGrip',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '带车手测量前后离地高，最低点须 ≥30 mm。后高前低为正 Rake，教学窗口 −0.5° 至 2.0°。',
  '轮顶向车内倾为负。按同轴平均值检查，前轴 −3.5° 至 −0.8°，后轴 −3.0° 至 −0.5°。',
  '轮前缘内收为正，发散为负。左右相加，前轴总束 −0.6° 至 +0.4°，后轴总束 0° 至 +0.8°。',
  '同轴左右外倾差与束角差均须 ≤0.30°，胎温差 ≤15 °C。超限时复查胎压、载荷与定位读数。',
  '确认四轮数据和锁紧状态后，由负责人和复核人共同签核。'
 ];
 const wheels=['FL','FR','RL','RR'];
 const angles=(key,title,min,max,inc)=>wheels.map((w,i)=>
  [key+w,['左前','右前','左后','右后'][i]+title+' / °',min,max,inc]);
 const camber=angles('cam','外倾',-5,1,0.1);
 const groups=[
  [['rhFrontMm','前离地高 / mm',15,90,1],['rhRearMm','后离地高 / mm',15,90,1],['wheelbaseMm','轴距 / mm',1200,2000,10]],
  camber,angles('toe','束角',-0.6,0.6,0.05),
  [...camber,['tireTempDeltaC','胎温差 / °C',0,30,1]],[]
 ];
 const demos=[
  ['demoRhFault','前离地不足',{rhFrontMm:24}],
  ['demoCamFault','前负外倾过大',{camFL:-4.4,camFR:-4.2}],
  ['demoToeFault','后束发散',{toeRL:-0.35,toeRR:-0.35}],
  ['demoSymFault','左右外倾失衡',{camFL:-3,camFR:-1.6}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validSetupCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validSetupCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateSetup(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('setup', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`STP-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=groups[step];
  const {name}=setupPresets[presetId];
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
   const r=evaluateSetup(s);
   el('diagram').innerHTML=drawSetupView(s,r,step);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=setupSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+setupSteps[step]:'红线 · '+(step===4?failed.join('，'):['离地高或 Rake 超限','外倾角超限','总束角超限','左右偏差或胎温差超限'][step]);
   el('detail').textContent=[
    '最低离地 '+r.minRhMm+' mm · Rake '+r.rakeDeg.toFixed(3)+'°',
    '平均外倾 · 前 '+r.camFrontAvg.toFixed(2)+'° · 后 '+r.camRearAvg.toFixed(2)+'°',
    '总束角 · 前 '+r.toeFrontSum.toFixed(2)+'° · 后 '+r.toeRearSum.toFixed(2)+'°',
    '最大左右差 '+r.maxSymDiff.toFixed(2)+'° · 胎温差 '+s.tireTempDeltaC+' °C',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=setupSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${setupSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TL/T3.1.1">T3.1.1</a><a href="suspension.html">悬架几何</a><a href="steering.html">转向几何</a><a href="tire.html">轮胎特性</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const fault=demos[step][2];
   if(active[step]){
    Object.assign(s,active[step]);
    active[step]=null;
   }else{
    // Both camber demos share a single restore point.
    const other=step===1?3:step===3?1:null;
    if(other!==null && active[other]){
     Object.assign(s,active[other]);
     active[other]=null;
    }
    active[step]=Object.fromEntries(Object.keys(fault).map(k=>[k,s[k]]));
    Object.assign(s,fault);
   }
   render();
  };
  update();
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateSetup(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().setup;
   if(validSetupCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(setupPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=setupSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
