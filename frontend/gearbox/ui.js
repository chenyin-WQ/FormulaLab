;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...gearboxPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='cv6speed',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '红线升档后，转速保留率等于后一档齿比除以前一档齿比。各档应依次递减，保留率至少 68%。',
  '按轮胎滚动周长换算红线车速。末档目标为 105–135 km/h，增大终传比会降低车速。',
  '用直线测试或仿真数据填写换挡次数和尾速。75 m 内最多换挡 2 次，尾速至少 95 km/h。',
  '按传动效率 92% 估算一档牵引力。牵引力与后轮附着极限之比应为 0.70–1.25。',
  '前四项均通过后，由负责人和复核人共同签核。'
 ];
 function renderSliders(){
  const gears=Array.from({length:presetId==='ev2speed'?2:6},(_,i)=>['g'+(i+1),(i+1)+' 档齿比',.8,4,.01]);
  return [
   [...gears,['redlineRpm','红线 / rpm',8000,22000,100]],
   [['finalDrive','终传比',2,6,.01],['primaryRatio','初级减速比',1,3,.01],['tireRadiusM','轮胎半径 / m',.18,.30,.001]],
   [['shiftsIn75m','换挡次数',0,5,1],['est75mSpeedKmh','尾速 / km/h',50,160,1]],
   [['engineTorqueNm','输入扭矩 / N·m',5,100,1],['rearWeightN','后轮载荷 / N',900,3000,10],['tireMu','附着系数',.8,2.2,.01]],[]
  ][step];
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validGearboxCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validGearboxCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateGearbox(s,presetId);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('gearbox', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`GBX-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=renderSliders();
  const demos=[
   ['demoDropFault','转速落差过大',{g1:4,g2:1.55}],
   ['demoSpeedFault','末档车速越界',{finalDrive:6,primaryRatio:3,tireRadiusM:.18}],
   ['demoShiftFault','换挡过多',{shiftsIn75m:4,est75mSpeedKmh:88}],
   ['demoTractFault','牵引不足',{engineTorqueNm:5}]
  ];
  const {name}=gearboxPresets[presetId];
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
   const r=evaluateGearbox(s,presetId);
   el('diagram').innerHTML=drawGearboxView(s,r,step,gearboxPresets[presetId]);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=gearboxSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+gearboxSteps[step]:'红线 · '+(step===4?failed.join('，'):['转速落差过大','末档车速越界','换挡次数或尾速不达标','牵引比越界'][step]);
   el('detail').textContent=[
    '最低保留率 '+(100*r.minRpmRatio).toFixed(2)+'% · 换挡后最低 '+Math.round(r.minDropRpm)+' rpm',
    '末档红线车速 '+r.topSpeedKmh.toFixed(2)+' km/h',
    '换挡 '+s.shiftsIn75m+' 次 · 尾速 '+s.est75mSpeedKmh+' km/h',
    '一档牵引力 '+Math.round(r.wheelForce1N)+' N · 附着极限 '+Math.round(r.tractionLimitN)+' N',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=gearboxSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${gearboxSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="drivetrain.html">驱动传动</a><a href="tire.html">轮胎特性</a><a href="mastery.html">全景矩阵</a></article>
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateGearbox(s,presetId))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().gearbox;
   if(validGearboxCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(gearboxPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=gearboxSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
