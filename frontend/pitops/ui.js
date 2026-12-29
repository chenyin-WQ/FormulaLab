;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...pitopsPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='endurSwap',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '按顺序记录六段用时。练习目标为 140 s 以内，超过 180 s 触发红线。裁判核查完成后再重启。',
  '四轮全部换装雨胎。冷胎压目标为 85–100 kPa，演练允许 80–105 kPa。检查沟槽并完成扭矩复核。',
  'A 类须全部到位，B 类至少备齐 80%。A、B、C 三类在加权就绪率中分别占 55%、30%、15%。',
  '逐项核对车辆和车手状态，六项全部确认后方可签核。虚线表示待确认。',
  '前四项达到教学目标后，填写项目编号和两名成员的代号，签核并导出记录。'
 ];
 const sliders=[
  [['killStopS','停机 / s',1,40,1],['egressS','离车 / s',1,45,1],['seatPedalS','调座椅与踏板 / s',1,90,1],
   ['enterBeltS','入座系带 / s',1,100,1],['judgeCheckS','裁判核查 / s',1,60,1],['restartS','重启 / s',1,40,1]],
  [['wetWheelCount','雨胎 / 条',0,4,1],['torqueCheckS','扭矩复核 / s',1,180,1],
   ['wetColdKpa','冷胎压 / kPa',60,130,1],['wetGrooveMm','沟槽深度 / mm',0,8,.1]],
  [['tierAPct','A 安全关键件 / %',0,100,1],['tierBPct','B 易损件 / %',0,100,1],['tierCPct','C 常用辅件 / %',0,100,1]],[],[]
 ];
 const demos=[
  ['demoSwapFault','换手超时',{seatPedalS:65,enterBeltS:78}],
  ['demoWetFault','沟槽过浅与胎压过高',{wetGrooveMm:1.9,wetColdKpa:112}],
  ['demoSpareFault','备件短缺',{tierAPct:80,tierBPct:60}],
  ['demoGridFault','漏检轮毂与安全带',{chkNutLock:false,chkHarness:false}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validPitopsCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validPitopsCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluatePitops(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('pitops', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`PIT-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=pitopsPresets[presetId];
  function controls(){
   const html=step===3?pitopsGrid.map(([id,label])=>
    `<label><input type="checkbox" id="${id}" ${s[id]?'checked':''}>${label}</label>`).join(''):sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluatePitops(s);
   el('diagram').innerHTML=drawPitopsView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.s0OK&&'换手超时 '+(r.swapTotalS-180)+' s'],
    [s.wetWheelCount<4&&'雨胎不足四条',!r.grooveOK&&'沟槽过浅',!r.pressureOK&&'冷胎压超出范围',!r.torqueOK&&'扭矩复核超时'],
    [s.tierAPct<100&&'A 类备件不足',s.tierBPct<80&&'B 类备件不足'],
    pitopsGrid.map(([,label],i)=>!r.gridChecks[i]&&label+'未确认'),
    pitopsSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+pitopsSteps[step];
   el('detail').textContent=[
    '总用时 '+r.swapTotalS+' s · '+(r.s0OK?'剩余 '+(180-r.swapTotalS)+' s':'超过 180 s 上限'),
    '已换装 '+s.wetWheelCount+' / 4 条 · 沟槽 '+s.wetGrooveMm+' mm · 冷胎压 '+s.wetColdKpa+' kPa · 复核 '+s.torqueCheckS+' s',
    '加权就绪率 '+r.weightedReadyPct.toFixed(2)+'% · C 类仅计入加权值',
    '发车预检已确认 '+r.gridCount+' / 6 项',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=pitopsSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${pitopsSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="testing.html">赛道测试</a><a href="tire.html">轮胎特性</a><a href="scrut.html">车检记录</a><a href="telemetry.html">遥测数采</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step===3) for(const [k] of pitopsGrid) el(k).onchange=()=>{s[k]=el(k).checked;update()};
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluatePitops(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().pitops;
   if(validPitopsCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(pitopsPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=pitopsSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
