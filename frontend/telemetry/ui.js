;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...telemetryPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='autoXFast',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '负值表示快于参考圈。沿曲线找出损失时间的赛段，全圈累计 Δt 不超过 +0.25 s 即通过。',
  '重叠应不超过 6%，滑行不超过 14%。堆叠条将重叠计入刹车，油门段仅计未制动时间。',
  '用前轮转角减去几何转角，再除以横向加速度。稳态弯教学目标为 −0.5 至 +2.2 °/g。',
  '低速指减震器活塞低速运动。低速三区合计目标为 55–82%，压缩与回弹占比差不超过 8 个百分点。',
  '四项检查通过后，填写项目编号和两名成员的代号，签核并导出复盘记录。'
 ];
 const sliders=[
  [['refLapS','参考圈 / s',45,100,.1],['s1DeltaS','S1 圈速差 / s',-1,1,.05],
   ['s2DeltaS','S2 圈速差 / s',-1,1,.05],['s3DeltaS','S3 圈速差 / s',-.7,.7,.05]],
  [['throttlePct','油门 / %',30,55,1],['brakePct','刹车 / %',15,25,1],
   ['overlapPct','油刹重叠 / %',0,15,.5],['coastPct','滑行 / %',0,20,.5]],
  [['steerDeg','前轮转角 / °',2,14,.1],['wheelbaseM','轴距 / m',1.4,1.9,.01],
   ['cornerRadiusM','弯道半径 / m',8,40,1],['latG','横向加速度 / g',.4,2,.05]],
  [['lowSpeedPct','低速 / %',30,90,1],['highSpeedPct','高速 / %',10,70,1],['symDiffPct','压缩回弹差 / %',0,20,.5]],[]
 ];
 const demos=[
  ['demoDeltaFault','前两段掉速',{s1DeltaS:.65,s2DeltaS:.45}],
  ['demoOverlapFault','油刹重叠与长滑行',{overlapPct:11.5,coastPct:19}],
  ['demoBalanceFault','弯中推头',{steerDeg:10.5,latG:.95}],
  ['demoDamperFault','减震失衡',{lowSpeedPct:42,highSpeedPct:58,symDiffPct:14.5}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validTelemetryCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validTelemetryCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateTelemetry(s);
  if(!valid(r)) return;
  const report={presetId,...r};
  saveRelay('telemetry', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`TEL-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=telemetryPresets[presetId];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateTelemetry(s);
   el('diagram').innerHTML=drawTelemetryView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.s0OK&&'累计圈速差超过 +0.25 s'],
    [s.overlapPct>6&&'油刹重叠过多',s.coastPct>14&&'滑行过长'],
    [!r.s2OK&&r.balance],
    [(s.lowSpeedPct<55||s.lowSpeedPct>82)&&'低速占比超窗',s.symDiffPct>8&&'减震不对称'],
    telemetrySteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+telemetrySteps[step];
   el('detail').textContent=[
    '本圈 '+r.lapS.toFixed(2)+' s · 累计 Δt '+r.totalDeltaS.toFixed(2)+' s',
    '油刹占比之和 '+r.fullLoadPct+'% · 去重后 '+(r.fullLoadPct-s.overlapPct)+'%',
    'K_us '+r.kUsDegPerG.toFixed(2)+' °/g · '+r.balance,
    '低速 '+s.lowSpeedPct+'% · 高速 '+s.highSpeedPct+'% · 压缩回弹差 '+s.symDiffPct+'%',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=telemetrySteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
    validate(r);
   }
  }
  function change(k,value){
   s[k]=value;
   if(k==='lowSpeedPct'||k==='highSpeedPct'){
    const other=k==='lowSpeedPct'?'highSpeedPct':'lowSpeedPct';
    el(other).value=s[other]=100-value;
   }
   update();
  }
  for(const b of el('presets').children) b.setAttribute('aria-pressed',String(b.dataset.preset===presetId));
  for(const b of el('steps').children){
   if(+b.dataset.step===step) b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  }
  el('prev').disabled=step===0;
  el('next').disabled=step===4;
  el('work').innerHTML=`<article><h2>${telemetrySteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="testing.html">赛道测试</a><a href="tire.html">轮胎特性</a><a href="steering.html">转向几何</a><a href="electronics.html">低压电控</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateTelemetry(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().telemetry;
   if(validTelemetryCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(telemetryPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=telemetrySteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
