;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...harnessPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='lvMain12v',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '30 °C 以上每升高 1 °C，载流量降低额定值的 0.8%，最低保留 55%。更换截面时，请按手册同步更新额定载流量和外径。',
  '单程线长乘二得到回路长度。铜阻按环境温度修正，压降百分比按电源电压计算。',
  '工作电流不得超过保险丝额定值的 85%，保险丝额定值不得超过降额载流量。实车还需核对直流分断能力和时间电流曲线。',
  '弯曲半径至少为线缆外径的 6 倍，相邻扎带间距最多 200 mm。',
  '四项校核均通过后，由负责人和复核人共同签核。'
 ];
 function renderSliders(){
  return [
   [['currentA','工作电流 / A',1,330,1],['wireAmpacityA','额定载流量 / A',1,300,1],
    ['ambientC','环境温度 / °C',-20,100,1],['wireAreaMm2','导体截面 / mm²',.2,100,.1]],
   [['voltageV','电源电压 / V',1,600,1],['wireLengthM','单程线长 / m',.1,50,.1],
    ['wireAreaMm2','导体截面 / mm²',.2,100,.1],['currentA','工作电流 / A',1,330,1]],
   [['fuseRatingA','熔断额定值 / A',1,420,1]],
   [['wireOdMm','线缆外径 / mm',1,30,.1],['bendRadiusMm','弯曲半径 / mm',1,250,1],
    ['zipSpacingMm','扎带间距 / mm',10,400,1]],[]
  ][step];
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validHarnessCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validHarnessCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateHarness(s,harnessPresets[presetId]);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('harness', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`HRN-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=renderSliders();
  const hv=presetId==='hvTractive400v';
  const demos=()=>[
   ['demoAmpFault','过流',{currentA:Math.round(s.wireAmpacityA*1.1)}],
   ['demoDropFault',hv?'压降超限（四倍线长、8 mm² 错线）':'压降超限（四倍线长）',
    {wireLengthM:Math.round(s.wireLengthM*40)/10,...(hv?{wireAreaMm2:8}:{})}],
   ['demoFuseFault','熔断器选型不当',{fuseRatingA:Math.round(s.wireAmpacityA*1.4)}],
   ['demoBendFault','弯径或束扎不合格',{bendRadiusMm:Math.round(s.wireOdMm*3),zipSpacingMm:280}]
  ];
  const {name}=harnessPresets[presetId];
  function controls(){
   const html=sliders.map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${Math.max(max,s[id])}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos()[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateHarness(s,harnessPresets[presetId]);
   el('diagram').innerHTML=drawHarnessView(s,r,step,harnessPresets[presetId]);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=harnessSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+harnessSteps[step]:'红线 · '+(step===4?failed.join('，'):harnessSteps[step]);
   el('detail').textContent=[
    '降额载流量 '+r.allowAmpA.toFixed(2)+' A · 负载率 '+r.loadRatioPct.toFixed(1)+'%',
    '回路电阻 '+(r.loopResOhm*1000).toFixed(2)+' mΩ · 压降 '+r.dropV.toFixed(3)+' V（'+r.dropPct.toFixed(3)+'%）· 损耗 '+r.lossW.toFixed(2)+' W',
    r.minFuseA>r.allowAmpA?'无可用窗口，请降低负载或提高导线载流量。':'保险丝范围 '+r.minFuseA.toFixed(2)+' 至 '+r.allowAmpA.toFixed(2)+' A',
    '最小弯曲半径 '+r.minBendMm.toFixed(1)+' mm · 实际间距 '+s.zipSpacingMm+' mm',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos()[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos()[step][1];
   else{
    el('summary').innerHTML=harnessSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${harnessSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/EV/EV6.1.1">EV6.1.1</a><a href="evpack.html">电车三电</a><a href="electronics.html">低压电控</a><a href="mastery.html">全景矩阵</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos()[step][0]).onclick=()=>{
   const fault=demos()[step][2];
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateHarness(s,harnessPresets[presetId]))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().harness;
   if(validHarnessCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(harnessPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=harnessSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
