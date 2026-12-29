;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...dynoPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='single450',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const inputs=[
  [['torque','平台扭矩 / N·m',20,90,1],['low','起始转速 / rpm',2000,6500,100],['high','终止转速 / rpm',7000,15000,100]],
  [['lambda','满负荷 λ',.75,1.05,.01],['egt','排温 / °C',650,1000,5]],
  [['spark','当前角 / °',0,50,.5],['mbt','最佳扭矩角 / °',0,50,.5],['knock','爆震极限角 / °',5,50,.5]],
  [['enrich','急开加浓 / %',0,35,1],['idle','重启偏差 / rpm',-400,400,10]],[]
 ];
 const demos=[
  ['demoPowerFault','功率超限',{torque:90,high:12000}],
  ['demoAfrFault','混合气偏稀、排温超限',{lambda:.98,egt:950}],
  ['demoKnockFault','爆震裕量不足',{spark:36,knock:35}],
  ['demoTransFault','急开加浓不足、重启波动',{enrich:5,idle:260}]
 ];
 const samePerson=()=>s.owner.toLowerCase()===s.reviewer.toLowerCase();
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validDynoCode(s[k]))&&!samePerson();
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&samePerson();
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validDynoCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateDyno(s,dynoPresets[presetId]);
  if(!valid(r)) return;
  const report={presetId,...r,signedAt:new Date().toISOString()};
  saveRelay('dynoecu', report);
  el('receipt').textContent=JSON.stringify(readRelay().dynoecu)===JSON.stringify(report)?'已签核 · '+s.code:'本地签核保存失败';
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([csv?'\ufeff':'',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`ECU-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=inputs[step];
  const p=dynoPresets[presetId];
  const rules=[
   `P = T·n/9549。扭矩升至平台后保持，红虚线为 ${p.maxPower} kW 上限。有效转速窗须 ≥3500 rpm。`,
   `汽油理论空燃比按 14.7 估算，AFR = 14.7 × λ。满负荷 λ 取 0.84–0.92，实测排温 ≤${p.maxEgt} °C。`,
   '虚线为最佳扭矩所需的最小提前角 MBT。爆震极限独立测得，减去当前提前角须 ≥2.0°。',
   '急开节气门后加浓应在 8–22% 之间，再逐渐回落。热机重启后，稳态转速与目标怠速之差须在 ±150 rpm 内。',
   '前四关全部通过后，请标定师与复核员核对参数并签核。'
  ];
  function controls(){
   const html=sliders.map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>版号和人员代号限 1–48 位汉字、字母、数字、下划线，可在首位后使用点和短横线。两人须不同。</p>
    ${fields.map((k,i)=>`<label>${['标定版号','标定师','复核员'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateDyno(s,dynoPresets[presetId]);
   el('diagram').innerHTML=drawDynoView(r,step,p);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=dynoSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+dynoSteps[step]:'红线 · '+(step===4?failed.join('，'):'参数超出本关窗口');
   el('detail').textContent=[
    `峰值 ${r.power.toFixed(2)} kW · 转速窗 ${r.windowRpm} rpm · 目标扭矩 ${p.target} N·m`,
    `AFR ${r.afr.toFixed(2)} ∶ 1 · 排温余量 ${p.maxEgt-r.egt} °C`,
    `距 MBT ${r.mbt-r.spark}° · 爆震裕量 ${r.margin.toFixed(1)}°`,
    `瞬态加浓 ${r.enrich}% · 怠速绝对偏差 ${r.idleError} rpm`,
    `${p.name} · 已通过 ${r.stages.filter(Boolean).length} / 5 关`
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=dynoSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${dynoSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   if(active[step]){
    Object.assign(s,active[step]);
    active[step]=null;
   }else{
    const fault=demos[step][2];
    active[step]=Object.fromEntries(Object.keys(fault).map(k=>[k,s[k]]));
    Object.assign(s,fault);
   }
   render();
  };
  update();
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateDyno(s,dynoPresets[presetId]))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().dynoecu;
   if(validDynoCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(dynoPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>目标 ${p.target} N·m · ≤${p.maxPower} kW · EGT ≤${p.maxEgt} °C</span></button>`).join('');
 el('steps').innerHTML=dynoSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
