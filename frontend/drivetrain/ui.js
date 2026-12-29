;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...drivetrainPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='chain600',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '剪应力随半径增大，在外表面达到峰值。安全系数 SF 为许用剪应力与峰值之比，目标至少 1.5。',
  '临界转速须达到最高转速的 2 倍，扭角不超过 4.5°。从原始预设试着把轴长缩至 340 mm，观察两项变化。',
  '预紧扭矩取 20–90 N·m，加速坡角取 30–65°。外侧轮扭矩上限按内侧轮牵引扭矩加两倍预紧估算。减速坡角仅作对照。',
  '教学目标为全周覆盖，钢板至少 2.0 mm，铝板至少 3.0 mm。链条节距仅用于示意，封闭齿轮箱另需核查壳体。',
  '前四项通过后，填写项目编号和两名成员的代号，签核并导出记录。'
 ];
 const sliders=[
  [['torqueWheelNm','轮端扭矩 / N·m',100,1200,10],['allowShearMPa','许用剪应力 / MPa',200,700,10],
   ['outerDMm','外径 / mm',18,40,1],['innerDMm','内径 / mm',0,38,1]],
  [['lengthMm','半轴长度 / mm',250,800,5],['maxRpm','最高转速 / rpm',500,6000,50]],
  [['lsdPreloadNm','预紧扭矩 / N·m',0,150,1],['innerWheelTractionNm','内轮牵引 / N·m',50,500,10],
   ['rampAccelDeg','加速坡角 / °',15,80,1],['rampDecelDeg','减速坡角 / °',15,80,1]],
  [['chainPitchMm','链条节距 / mm',10,20,.025],['guardThickMm','防护厚度 / mm',.5,6,.1],
   ['guardCoveragePct','覆盖率 / %',0,100,1]],[]
 ];
 const demos=[
  ['demoTorsionFault','高扭矩细轴',{torqueWheelNm:980,outerDMm:20}],
  ['demoWhirlFault','长轴高速涡动',{lengthMm:680,maxRpm:4200}],
  ['demoLsdFault','过度锁止',{lsdPreloadNm:115,rampAccelDeg:22}],
  ['demoGuardFault','防护不足',{guardThickMm:1.2,guardCoveragePct:70}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validDrivetrainCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validDrivetrainCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateDrivetrain(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('drivetrain', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`DRV-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=drivetrainPresets[presetId];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step===3) html+='<label>防护材料<select id="guardMat"><option value="steel">钢</option><option value="aluminum">铝</option></select></label>';
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateDrivetrain(s);
   el('diagram').innerHTML=drawDrivetrainView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.s0OK&&'扭转安全系数不足'],
    [r.whirlMargin<2&&'临界转速裕量不足',r.twistDeg>4.5&&'扭角过大'],
    [(s.lsdPreloadNm<20||s.lsdPreloadNm>90)&&'预紧扭矩超限',(s.rampAccelDeg<30||s.rampAccelDeg>65)&&'加速坡角超限'],
    [s.guardThickMm<r.minGuardMm&&'防护厚度不足',s.guardCoveragePct<100&&'防护覆盖不足'],
    drivetrainSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+drivetrainSteps[step];
   el('detail').textContent=[
    '极惯性矩 J = '+r.J.toFixed(1)+' mm⁴ · SF = '+r.sfTorsion.toFixed(2),
    '临界转速 '+Math.round(r.critRpm)+' rpm · 裕量 '+r.whirlMargin.toFixed(2)+'× · 扭角 '+r.twistDeg.toFixed(3)+'°',
    '加速锁止系数 '+r.lockCoeff.toFixed(2)+' · 外侧轮上限 '+r.maxBiasNm+' N·m',
    '最低厚度 '+r.minGuardMm.toFixed(1)+' mm · 未覆盖 '+(100-s.guardCoveragePct)+'%',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=drivetrainSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
    validate(r);
   }
  }
  function change(k,value){
   s[k]=value;
   if(k==='outerDMm'){
    el('innerDMm').max=value-2;
    s.innerDMm=+el('innerDMm').value;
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
  el('work').innerHTML=`<article><h2>${drivetrainSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="powertrain.html">动力冷却</a><a href="workshop.html">车间紧固</a><a href="testing.html">赛道测试</a><a href="scrut.html">车检记录</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  if(step===0) el('innerDMm').max=s.outerDMm-2;
  if(step===3){
   el('guardMat').value=s.guardMat;
   el('guardMat').onchange=()=>change('guardMat',el('guardMat').value);
  }
  if(step<4) el(demos[step][0]).onclick=()=>{
   const fault={...demos[step][2]};
   if(step===0) fault.innerDMm=Math.min(s.innerDMm,fault.outerDMm-2);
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateDrivetrain(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().drivetrain;
   if(validDrivetrainCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(drivetrainPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=drivetrainSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
