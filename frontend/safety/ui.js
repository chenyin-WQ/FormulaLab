;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...safetyPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='fsec400v',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '高侧串联回路中，任一节点断开都会使 AIR 线圈失电。AMS 或 IMD 故障须锁存，排障后由专人手动复位。',
  '将系统电压乘以 500 Ω/V，换算为 kΩ。实测绝缘低于门槛时，IMD 触发安全回路断开。',
  '模拟强制动与驱动功率同时出现。用至少 5 kW 测试冲突，检查 BSPD 是否在 500–650 ms 窗口内锁存断开。',
  '从断开时刻起，母线须在 5.0 s 内降至 60 VDC 以下。曲线按输入时间拟合指数衰减，另核对 TSAL 闪烁频率。',
  '四项检查均通过后，由负责人和复核人共同签核。'
 ];
 const controlsByStep=[
  [['sdcOpenNodes','断开节点数',0,8,1],['highSideSeries','高侧串联',0,1,1],['manualResetOnly','仅手动复位',0,1,1]],
  [['tsVoltageV','系统电压 / V',100,600,10],['imdMeasuredKohm','实测绝缘 / kΩ',0,800,1]],
  [['bspdDelayMs','锁存延时 / ms',0,900,10],['bspdPowerKw','冲突功率 / kW',0,12,.1]],
  [['dischargeSec','降至 60 V 以下 / s',.1,6,.1],['tsalHz','TSAL 闪烁 / Hz',0,8,.1]],[]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validSafetyCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validSafetyCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateSafety(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('safety', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`SFT-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=controlsByStep[step];
  const demos=[
   ['demoSdcFault','SDC 断路',{sdcOpenNodes:1}],
   ['demoImdFault','IMD 绝缘不足',{imdMeasuredKohm:40}],
   ['demoBspdFault','BSPD 锁存超时',{bspdDelayMs:780}],
   ['demoDisFault','放电超时',{dischargeSec:5.8}]
  ];
  const {name}=safetyPresets[presetId];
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
   const r=evaluateSafety(s);
   el('diagram').innerHTML=drawSafetyView(s,r,step);
   for(const [k] of sliders) el(k+'Val').textContent=['highSideSeries','manualResetOnly'].includes(k)?(s[k]?'是':'否'):s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=safetySteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+safetySteps[step]:'红线 · '+(step===4?failed.join('，'):[
    s.sdcOpenNodes?'SDC 断路':!s.highSideSeries?'未采用高侧串联':'缺少手动复位锁存',
    'IMD 绝缘不足',s.bspdPowerKw<5?'BSPD 测试功率不足':'BSPD 锁存延时越界',
    s.dischargeSec>5?'放电超时':'TSAL 频率越界'
   ][step]);
   el('detail').textContent=[
    '断开 '+s.sdcOpenNodes+' 处 · '+(s.highSideSeries?'高侧串联':'高侧配置错误')+' · '+(s.manualResetOnly?'手动复位':'允许自动复位'),
    '实测 '+s.imdMeasuredKohm+' kΩ · 门槛 '+r.imdThresholdKohm+' kΩ · '+r.imdOhmPerV.toFixed(1)+' Ω/V',
    '强制动 · '+s.bspdPowerKw+' kW · 锁存延时 '+s.bspdDelayMs+' ms',
    '放电 '+s.dischargeSec+' s / 5.0 s · TSAL '+s.tsalHz+' Hz / 2–5 Hz',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=safetySteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${safetySteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/EV/EV6.1.1">EV6.1.1</a><a href="evpack.html">电车三电</a><a href="electronics.html">低压电控</a><a href="mastery.html">全景矩阵</a></article>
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateSafety(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().safety;
   if(validSafetyCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(safetyPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=safetySteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
