;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...stiffnessPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='steelSpaceframe',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '把车架与悬架视为串联弹簧。扭刚比达到 5 倍时，保留约 83% 的侧倾刚度。继续加固前，比较刚度收益和增重。',
  '热影响区按 Goodman 安全系数 ≥ 1.5、峰值屈服安全系数 ≥ 1.2 筛查。图中两条极限线均未计入安全系数。疲劳极限须用同工艺试件校准。',
  '一阶扭转频率目标至少为轮跳频率的 2.2 倍。频率接近时，结合振型和实测响应检查耦合。',
  '三角化须达到 100%，车架质量不超过 38 kg。减重后重新测量扭刚，再比较单位质量的刚度。',
  '前四项达到教学目标后，填写项目编号和两名成员的代号，签核并导出记录。'
 ];
 const sliders=[
  [['chassisKt','车架扭刚 / N·m/deg',500,3600,10],['suspRollK','侧倾刚度 / N·m/deg',250,500,5]],
  [['sigmaMeanMPa','平均应力 / MPa',0,250,1],['sigmaAmpMPa','应力幅 / MPa',0,180,1],
   ['syHazMPa','焊缝屈服强度 / MPa',120,200,1],['suHazMPa','焊缝抗拉强度 / MPa',220,400,1],
   ['seMPa','疲劳极限 / MPa',60,180,1]],
  [['firstModalHz','一阶扭转 / Hz',16,60,.5],['wheelHopHz','轮跳 / Hz',6,15,.5]],
  [['triangulatedPct','节点三角化 / %',0,100,1],['chassisMassKg','车架质量 / kg',15,50,1]],[]
 ];
 const demos=[
  ['demoSoftFault','车架偏软',{chassisKt:950,suspRollK:320}],
  ['demoFatigueFault','焊缝过载',{sigmaMeanMPa:110,sigmaAmpMPa:85}],
  ['demoModalFault','模态接近',{firstModalHz:19,wheelHopHz:13}],
  ['demoMassFault','缺少斜撑与超重',{triangulatedPct:85,chassisMassKg:42}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validStiffnessCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validStiffnessCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateStiffness(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('stiffness', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`STIFF-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=stiffnessPresets[presetId];
  function controls(){
   const html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateStiffness(s);
   el('diagram').innerHTML=drawStiffnessView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.s0OK&&'扭刚比低于 5 倍'],
    [r.sfGoodman<1.5&&'疲劳裕量不足',r.sfYield<1.2&&'屈服裕量不足'],
    [!r.s2OK&&'模态频率比低于 2.2 倍'],
    [s.triangulatedPct<100&&'三角化不完整',s.chassisMassKg>38&&'车架超重'],
    stiffnessSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+stiffnessSteps[step];
   el('detail').textContent=[
    '扭刚比 '+r.stiffRatio.toFixed(2)+'× · 有效侧倾刚度 '+r.effRollK.toFixed(1)+' N·m/deg · 损失 '+r.lossPct.toFixed(1)+'%',
    'Goodman 安全系数 '+r.sfGoodman.toFixed(2)+' · 屈服安全系数 '+r.sfYield.toFixed(2),
    '频率比 '+r.modalRatio.toFixed(2)+'× · 目标一阶扭转频率 ≥ '+(2.2*s.wheelHopHz).toFixed(1)+' Hz',
    '比扭刚 '+r.specKt.toFixed(1)+' N·m/(deg·kg) · 剩余质量预算 '+(38-s.chassisMassKg)+' kg',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=stiffnessSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${stiffnessSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TS/T4.4.1">T4.4.1 材料</a><a href="layout.html">总布置</a><a href="suspension.html">悬架几何</a><a href="workshop.html">车间紧固</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;update()};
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateStiffness(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().stiffness;
   if(validStiffnessCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(stiffnessPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=stiffnessSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
