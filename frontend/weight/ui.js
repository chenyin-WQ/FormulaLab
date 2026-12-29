;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...weightPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='fscc220kg',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '六项相加得到干重。车手只计入上车总重，预算余量为目标干重减去实际干重。',
  '前轴占比目标 44%–52%，质心高 ≤320 mm。质心距前轴的距离等于轴距乘以后轴占比。',
  '以较窄轮距估算，忽略悬架侧倾与轮胎变形。临界角 ≥60°，窄轮距至少为宽轮距的 75%，轴距 ≥1525 mm。',
  '车手就位，地磅调平后独立录入四轮读数。右前与左后合计应占 49%–51%，左右质量差不超过总重的 2%。',
  '四项通过后可签核。请核对地磅总重与含车手预算的差异。'
 ];
 const height=['cgHeightMm','质心高 / mm',180,450,1];
 const base=['wheelbaseMm','轴距 / mm',1450,1800,5];
 const inputs=[
  [['chassisKg','车架 / kg',15,65,1],['powerKg','动力 / kg',30,170,1],['suspKg','悬架 / kg',20,80,1],
   ['aeroKg','空动 / kg',0,40,1],['elecKg','电控 / kg',0,35,1],['bodyKg','车身 / kg',15,85,1],['driverKg','车手 / kg',45,110,1]],
  [base,['frontPct','前轴占比 / %',35,60,.5],height],
  [['trackFrontMm','前轮距 / mm',900,1450,5],['trackRearMm','后轮距 / mm',900,1450,5],height,base],
  [['flKg','左前 FL / kg',10,150,.1],['frKg','右前 FR / kg',10,150,.1],
   ['rlKg','左后 RL / kg',10,150,.1],['rrKg','右后 RR / kg',10,150,.1]],[]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validWeightCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validWeightCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateWeight(s,weightPresets[presetId]);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('weight', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`WGT-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=inputs[step];
  const demos=[
   ['demoMassFault','干重超预算',()=>({powerKg:s.powerKg+32})],
   ['demoCgFault','质心与轴荷偏差',()=>({cgHeightMm:355,frontPct:41})],
   ['demoTiltFault','侧翻风险',()=>({cgHeightMm:365})],
   ['demoCrossFault','角重失衡',()=>({flKg:100,frKg:55,rlKg:55,rrKg:100})]
  ];
  const {name}=weightPresets[presetId];
  function controls(){
   const html=sliders.map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${Math.max(max,s[id])}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateWeight(s,weightPresets[presetId]);
   el('diagram').innerHTML=drawWeightView(s,r,step,weightPresets[presetId]);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=weightSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+weightSteps[step]:'红线 · '+(step===4?failed.join('，'):demos[step][1]);
   el('detail').textContent=[
    '干重 '+r.dryKg+' kg · 余量 '+r.marginKg+' kg · 含车手 '+r.wetWithDriverKg+' kg',
    '距前轴 '+r.cgFromFrontMm.toFixed(1)+' mm · 前 / 后轴 '+(r.wetWithDriverKg*s.frontPct/100).toFixed(1)+' / '+(r.wetWithDriverKg*(1-s.frontPct/100)).toFixed(1)+' kg',
    '临界角 '+r.tiltDeg.toFixed(2)+'° · 余量 '+r.tiltMarginDeg.toFixed(2)+'° · 轮距比 '+(100*r.minTrackMm/Math.max(s.trackFrontMm,s.trackRearMm)).toFixed(1)+'%',
    '地磅 '+r.cornerTotalKg.toFixed(1)+' kg · 对角比 '+r.crossPct.toFixed(2)+'% · 左右差 '+r.lrDiffPct.toFixed(2)+'%',
    '地磅与预算差值 '+(r.cornerTotalKg-r.wetWithDriverKg).toFixed(1)+' kg · '+name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=weightSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${weightSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TL/T3.6.1">T3.6.1</a><a href="wheel.html">轮距包络</a><a href="scrut.html">赛场车检</a><a href="mastery.html">全景矩阵</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   if(active[step]){
    Object.assign(s,active[step]);
    active[step]=null;
   }else{
    const other=3-step;
    if((step===1||step===2)&&active[other]){
     Object.assign(s,active[other]);
     active[other]=null;
    }
    const fault=demos[step][2]();
    active[step]=Object.fromEntries(Object.keys(fault).map(k=>[k,s[k]]));
    Object.assign(s,fault);
   }
   render();
  };
  update();
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateWeight(s,weightPresets[presetId]))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().weight;
   if(validWeightCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(weightPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=weightSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
