;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...weldjigPresets[id].defaults,code:'',welder:'',inspector:''});
 let presetId='chromoly4130',step=0,s=cloneDefaults(presetId);
 const fields=['code','welder','inspector'];
 const active=[];
 const inputs=[
  [['gapMm','最大间隙 / mm',0,1,.01],['coveragePct','包角覆盖 / %',50,100,1]],
  [['flatness','平面度 / (mm/m)',0,1,.01],['clampN','锁紧力 / N',0,800,10],['tacks','均布点固 / 点',2,8,2]],
  [['currentA','电流 / A',40,200,1],['voltageV','电压 / V',8,20,.1],['speed','焊速 / (mm/s)',.4,4,.05],['interpassC','层间温度 / °C',20,350,1]],
  [['offsetMm','硬点偏差 / mm',-2,2,.01],['diagonalMm','对角线差 / mm',0,4,.1]],[]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validWeldjigCode(s[k]))&&s.welder.toLowerCase()!==s.inspector.toLowerCase();
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='inspector'&&s.welder.toLowerCase()===s.inspector.toLowerCase();
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validWeldjigCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateWeldjig(s,weldjigPresets[presetId]);
  if(!valid(r)) return;
  const report={presetId,...s,...r,signedAt:new Date().toISOString(),passed:r.stages.filter(Boolean).length};
  try{
   saveRelay('weldjig', report);
   if(readRelay().weldjig?.code!==s.code) throw Error();
  }catch{
   el('receipt').textContent='保存失败，请检查浏览器本地存储权限。';
   return;
  }
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`WELD-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=inputs[step];
  const demos=[
   ['demoGapFault','间隙过大', {gapMm:.8}],
   ['demoJigFault','基准失平',{flatness:.75}],
   ['demoHeatFault','焊速过低',{speed:.4,currentA:150,voltageV:12}],
   ['demoWarpFault','硬点超差',{offsetMm:-1.45}]
  ];
  const {name,heatLimit,tempLimit}=weldjigPresets[presetId];
  const rules=[
   '沿鱼嘴周向检查，最大间隙 ≤0.50 mm，包角覆盖 ≥85%。局部超差应先修整管端。',
   '平台平面度 ≤0.50 mm/m。施加锁紧力后按编号对称点固，至少 4 点均布。图中每两点为一对。',
   `热输入 = 电流 × 电压 × 0.65 ÷ 焊速 ÷ 1000。控制热影响区（HAZ），热输入 ≤${heatLimit.toFixed(2)} kJ/mm，层间温度 ≤${tempLimit} °C。`,
   '冷却脱胎后复测。硬点偏差须在 ±1.00 mm 内，左右对角线长度差 ≤2.0 mm。',
   '前四关全部通过即具备签核条件。核对批号和人员后签核，导出也会保存本次记录。'
  ];
  function controls(){
   const html=sliders.map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${Math.max(max,s[id])}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>批号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线，首位不能为短横线。焊工与检验员须不同。</p>
    ${fields.map((k,i)=>`<label>${['焊装批号','焊工','检验员'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateWeldjig(s,weldjigPresets[presetId]);
   el('diagram').innerHTML=drawWeldjigView(s,r,step,weldjigPresets[presetId]);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=weldjigSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?(step===4?'通过 · 可签核':'通过 · '+weldjigSteps[step]):'红线 · '+(step===4?failed.join('，'):weldjigSteps[step]);
   el('detail').textContent=[
    `最大间隙 ${s.gapMm.toFixed(2)} mm · 覆盖 ${s.coveragePct}%`,
    `平面度 ${s.flatness.toFixed(2)} mm/m · 锁紧力 ${s.clampN} N · ${s.tacks} 点`,
    `热输入 ${r.heat.toFixed(4)} kJ/mm · 层间温度 ${s.interpassC} °C`,
    `硬点偏差 ${s.offsetMm.toFixed(2)} mm · 对角线差 ${s.diagonalMm.toFixed(1)} mm`,
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=weldjigSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${weldjigSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="suspension.html">悬架几何</a><a href="scrut.html">赛场车检</a></article>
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateWeldjig(s,weldjigPresets[presetId]))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().weldjig;
   if(validWeldjigCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(weldjigPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=weldjigSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
