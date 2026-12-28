;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...autonomousPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='trackdrive',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '雷达量程须覆盖 1.4 倍停车距，雷达与相机视场分别至少为 90° 和 60°。锥桶间距用于观察前方可见的标记数量。',
  '200 ms 限制的是触发到开始减速的时间。停车距还要加上制动距离。干燥平均减速度须大于 10 m/s²，驻车须在至少 15% 坡度保持。',
  '每撞倒一桶加 2 秒。曲线表示均速达标时的得分，圆点为实际得分。低于 1.5 m/s 时按均速比例折算 70 分。',
  '检查 ASMS、EBS 和人员到场情况。进入 EMERGENCY 时须断开 SDC。红灯仅示意 SDC 闭合状态。',
  '四项技术条件通过后，由负责人和复核人分别填写代号。签核记录仅供教学演练。'
 ];
 const sliders=[
  [['lidarRangeM','雷达量程 / m',5,60,1],['lidarFovDeg','雷达视场 / °',40,160,1],
   ['camFovDeg','相机视场 / °',30,120,1],['coneSpacingM','锥桶间距 / m',2,10,.5],['cruiseMs','巡航速度 / m/s',1,24,.5]],
  [['ebsMs','触发响应 / ms',0,400,1],['ebsDecel','平均减速度 / m/s²',2,16,.1],['gradePct','驻车坡度 / %',0,30,1]],
  [['tMinS','最快时间 / s',100,300,1],['tYourS','本车时间 / s',100,500,1],['avgSpeedMs','平均速度 / m/s',0,20,.1],['conesHit','撞桶数',0,30,1]],[],[]
 ];
 const checks=[[],[['holdOk','驻车保持不滚动']],[],[
  ['asmsOn','ASMS 已开启'],['ebsArmed','EBS 已就绪'],['sdcClosed','SDC 已闭合'],['asrEsoPresent','ASR 与 ESO 同时在场']
 ],[]];
 const demos=[
  ['demoFovFault','高速视距不足',{lidarRangeM:12,cruiseMs:18}],
  ['demoEbsFault','响应超时与驻车失效',{ebsMs:260,ebsDecel:8.5,holdOk:false}],
  ['demoSpeedFault','低速与撞桶罚时',{avgSpeedMs:1.1,conesHit:8}],
  ['demoAssiFault','紧急状态互锁失效',{asState:'EMERGENCY',sdcClosed:true,asrEsoPresent:false}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validAutonomousCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validAutonomousCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateAutonomous(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('autonomous', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`AUTO-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=autonomousPresets[presetId];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step===3) html+=`<label class="docs">AS 状态<select id="asState">${Object.entries(ASSI_STATES).map(([id,name])=>`<option value="${id}">${name}</option>`).join('')}</select></label>`;
   for(const [id,name] of checks[step]) html+=`<label class="docs"><input type="checkbox" id="${id}">${name}</label>`;
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateAutonomous(s);
   el('diagram').innerHTML=drawAutonomousView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [s.lidarRangeM<1.4*r.stopDistM&&'量程不足停车距的 1.4 倍',s.lidarFovDeg<90&&'雷达视场过窄',s.camFovDeg<60&&'相机视场过窄'],
    [!r.ebsMsOk&&'响应超时',!r.decelOk&&'减速度不足',!r.gradeOk&&'坡道驻车未达标'],
    [!r.speedOk&&'平均速度不足',r.penalizedT>=r.tMaxS&&'含罚时间达到或超过上限'],
    [!s.asmsOn&&'ASMS 未开启',!s.ebsArmed&&'EBS 未就绪',!s.asrEsoPresent&&'人员未到齐',!r.safeEmergency&&'紧急状态须断开 SDC'],
    autonomousSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+autonomousSteps[step];
   el('detail').textContent=[
    `停车距 ${r.stopDistM.toFixed(2)} m · 所需量程 ≥ ${(1.4*r.stopDistM).toFixed(2)} m · 实际 ${s.lidarRangeM} m`,
    `巡航 ${s.cruiseMs} m/s · 反应 ${r.reactionM.toFixed(2)} m + 制动 ${r.brakingM.toFixed(2)} m`,
    `罚时 ${s.conesHit*2} s · 总计 ${r.penalizedT} s / 上限 ${r.tMaxS} s · ${r.score.toFixed(2)} 分`,
    s.asState+' · '+ASSI_STATES[s.asState],
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=autonomousSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${autonomousSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/AV/AV2.3.1">AV2.3.1 制动</a><a href="/*MAIN*/#exam/AV/AV4.1.1">AV4.1.1 作业</a><a href="/*MAIN*/#exam/D/D9.1.1">D9.1.1 循迹</a><a href="scrut.html">车检记录</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  for(const [k] of checks[step]){
   el(k).checked=s[k];
   el(k).onchange=()=>change(k,el(k).checked);
  }
  if(step===3){
   el('asState').value=s.asState;
   el('asState').onchange=()=>change('asState',el('asState').value);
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateAutonomous(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().autonomous;
   if(validAutonomousCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(autonomousPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=autonomousSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
