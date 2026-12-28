;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...steeringPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='tightAutoX',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '轴距至少 1525 mm。练习目标为外前轮转弯半径 ≤5.5 m、阿克曼比例 0–110%。虚线表示理想内轮方向。',
  '练习范围为主销内倾 4–14°、偏移距绝对值 ≤25 mm、机械拖距 8–38 mm。图中地面偏移已放大。',
  '自由行程须 ≤7°，并确认机械限位。单手力目标 ≤85 N。减小每弧度齿条行程可降低手力，但需要更大的方向盘转角。',
  '按线性变化估算前束。单侧跳动至少 25 mm，练习目标为每 25 mm 前束变化不超过 ±0.35°。实车需逐点测量。',
  '四项技术条件通过后，由负责人和复核人分别填写代号。签核记录仅供教学演练。'
 ];
 const sliders=[
  [['wheelbaseMm','轴距 / mm',1400,1900,5],['trackFrontMm','前轮距 / mm',1000,1500,5],
   ['outerDeg','外轮转角 / °',10,35,.5],['ackermannPct','阿克曼比例 / %',-20,130,1]],
  [['scrubMm','主销偏移距 / mm',-50,50,1],['kpiDeg','主销内倾 / °',0,18,.5],
   ['casterDeg','主销后倾 / °',0,14,.5],['tireRadiusMm','轮胎半径 / mm',180,280,1]],
  [['steeringArmMm','转向臂长 / mm',40,100,1],['wheelRadMm','方向盘半径 / mm',90,170,1],
   ['rackRatioMmPerRad','齿条行程 / mm/rad',12,35,1],['fyFrontN','前轮侧向力 / N',500,2200,10],
   ['freePlayDeg','自由行程 / °',0,12,.1]],
  [['bumpToeDegPer25','前束变化 / ° 每 25 mm',-1,1,.01],['jounceMm','单侧跳动 / mm',10,50,1]],[]
 ];
 const checks=[[],[],[['mechStopOk','已确认机械限位']],[],[]];
 const demos=[
  ['demoAckFault','短轴距与转角不足',{wheelbaseMm:1480,outerDeg:14}],
  ['demoScrubFault','偏移距与拖距过大',{scrubMm:42,casterDeg:10.5}],
  ['demoPlayFault','自由行程与限位失效',{freePlayDeg:9.5,mechStopOk:false}],
  ['demoBumpFault','前束变化过大',{bumpToeDegPer25:.75}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validSteeringCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validSteeringCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateSteering(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('steering', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`STEER-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=steeringPresets[presetId];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   for(const [id,name] of checks[step]) html+=`<label class="docs"><input type="checkbox" id="${id}">${name}</label>`;
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateSteering(s);
   el('diagram').innerHTML=drawSteeringView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.wbOk&&'轴距不足',r.turnRadiusM>5.5&&'转弯半径过大',(s.ackermannPct<0||s.ackermannPct>110)&&'阿克曼比例超限'],
    [!r.kpiOk&&'内倾角超限',!r.scrubOk&&'偏移距超限',!r.trailOk&&'拖距超限'],
    [!r.playOk&&'自由行程超限',!r.stopOk&&'未确认机械限位',!r.effortOk&&'单手切向力超过 85 N'],
    [Math.abs(s.bumpToeDegPer25)>.35&&'前束变化超限',s.jounceMm<25&&'跳动行程不足'],
    steeringSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+steeringSteps[step];
   el('detail').textContent=[
    `内轮 ${r.innerDeg.toFixed(2)}° · 理想内轮 ${r.idealInnerDeg.toFixed(2)}° · 外前轮半径 ${r.turnRadiusM.toFixed(2)} m`,
    `偏移距 ${s.scrubMm} mm · 机械拖距 ${r.mechTrailMm.toFixed(2)} mm · 等效力臂 ${(r.totalTrailM*1000).toFixed(2)} mm`,
    `主销力矩 ${r.kpTorqueNm.toFixed(2)} N·m · 齿条力 ${r.rackForceN.toFixed(1)} N · 方向盘力矩 ${r.handTorqueNm.toFixed(2)} N·m · 手力 ${r.handForceN.toFixed(2)} N`,
    `±25 mm 前束总变化 ${r.bumpTotalDeg.toFixed(2)}° · 可用总行程 ${2*s.jounceMm} mm`,
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=steeringSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${steeringSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TL/T2.3.1">T2.3.1 轴距</a><a href="/*MAIN*/#exam/TL/T3.1.1">T3.1.1 自由行程</a><a href="wheel.html">车轮包络</a><a href="suspension.html">悬架几何</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  for(const [k] of checks[step]){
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateSteering(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().steering;
   if(validSteeringCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(steeringPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=steeringSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
