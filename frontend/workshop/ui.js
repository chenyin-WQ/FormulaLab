;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...workshopPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='lugSteel',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  'T = K × F × d。扭矩相同时，K 越小，预紧力越大。绿色区为保证载荷的 50%–90%，超过 90% 需复核屈服风险。',
  '只计完整牙的有效旋合长度。钢座至少 1.0d，铝座至少 2.0d，同时检查螺纹剪应力。',
  '最坏情况按四项偏差同向叠加，最小间隙须 ≥ 0。RSS 假定各项独立，最小间隙须 ≥ 0.02 mm。',
  '等边角焊缝按喉厚 × 有效长度计算受剪面积。球轴承按恒载恒速估算，等效载荷翻倍时寿命降至 1/8。',
  '核对装配实测值和锁紧照片。四项核算通过后，由负责人和复核人分别填写代号。'
 ];
 const sliders=[
  [['boltD','公称直径 / mm',4,16,1],['pitch','螺距 / mm',.5,2,.05],
   ['nutFactor','扭矩系数 K',.1,.35,.01],['torqueNm','扭矩 / N·m',0,120,.5]],
  [['engageMm','有效旋合 / mm',1,40,.5],['loadKN','轴向载荷 / kN',0,50,.5]],
  [['nomGapMm','名义间隙 / mm',0,1.5,.01],...[1,2,3,4].map(i=>['tol'+i,`件 ${i} 公差 / ±mm`,0,.3,.01])],
  [['weldLegMm','焊脚 / mm',1,10,.5],['weldLenMm','有效焊长 / mm',5,150,1],
   ['weldLoadKN','剪力 / kN',0,40,.5],['weldAllowMPa','许用剪应力 / MPa',50,300,5],
   ['dynCapKN','额定动载荷 C / kN',1,30,.1],['eqLoadKN','等效载荷 P / kN',.25,10,.05],
   ['rpm','转速 / rpm',100,10000,50],['targetHours','目标寿命 / h',50,10000,50]],[]
 ];
 const demos=[
  ['demoBoltFault','低等级螺栓过紧',{grade:4.6,torqueNm:60}],
  ['demoThreadFault','铝座旋合不足',{targetBase:'aluminum',engageMm:6,loadKN:18}],
  ['demoStackFault','公差干涉',{nomGapMm:.18,tol1:.12,tol2:.12}],
  ['demoFatigueFault','焊脚不足与轴承过载',{weldLegMm:1.5,eqLoadKN:4.2}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validWorkshopCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validWorkshopCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateWorkshop(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('workshop', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`WORKSHOP-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name,defaults}=workshopPresets[presetId];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step===0) html+=`<label>强度等级<select id="grade"><option>4.6</option><option>8.8</option><option>10.9</option><option>12.9</option></select></label>
    <label class="docs"><input type="checkbox" id="lockedVisually">已确认可视锁紧</label>`;
   if(step===1) html+='<label>母材<select id="targetBase"><option value="steel">钢材</option><option value="aluminum">铝材</option></select></label>';
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateWorkshop(s);
   el('diagram').innerHTML=drawWorkshopView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.gradeOk&&'等级低于 8.8',!r.utilOk&&'预紧力超出 50%–90% 范围',!r.lockOk&&'未确认锁紧'],
    [r.ldRatio<r.minLd&&'旋合不足',r.shearTauMPa>r.baseAllowMPa&&'滑牙风险'],
    [r.wcMin<0&&'WC 干涉',r.rssMin<.02&&'RSS 间隙不足'],
    [r.weldTauMPa>s.weldAllowMPa&&'焊缝剪应力超限',r.l10h<s.targetHours&&'轴承寿命不足'],
    workshopSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+workshopSteps[step];
   el('detail').textContent=[
    `应力面积 ${r.As.toFixed(2)} mm² · 保证应力 ${r.proofMPa} MPa · 利用率 ${r.utilPct.toFixed(1)}%`,
    `旋合 ${r.ldRatio.toFixed(2)}d · 剪应力 ${r.shearTauMPa.toFixed(1)} / ${r.baseAllowMPa} MPa`,
    `WC ±${r.sumTol.toFixed(3)} mm · RSS ±${r.rssTol.toFixed(3)} mm · 最坏间隙 ${r.wcMin.toFixed(3)} mm`,
    `焊缝 ${r.weldTauMPa.toFixed(1)} MPa · L10h ${r.l10h.toFixed(1)} h`,
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复预设演示参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=workshopSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
    validate(r);
   }
  }
  function change(k,value){
   s[k]=value;
   if(k in demos[step][2]) active[step]=false;
   update();
  }
  for(const b of el('presets').children) b.setAttribute('aria-pressed',String(b.dataset.preset===presetId));
  for(const b of el('steps').children){
   if(+b.dataset.step===step) b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  }
  el('prev').disabled=step===0;
  el('next').disabled=step===4;
  el('work').innerHTML=`<article><h2>${workshopSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TT/T11.1.1">T11.1.1 条款</a><a href="partflow.html">零件实战</a><a href="scrut.html">车检记录</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  if(step===0){
   el('grade').value=s.grade;
   el('grade').onchange=()=>change('grade',+el('grade').value);
   el('lockedVisually').checked=s.lockedVisually;
   el('lockedVisually').onchange=()=>change('lockedVisually',el('lockedVisually').checked);
  }
  if(step===1){
   el('targetBase').value=s.targetBase;
   el('targetBase').onchange=()=>change('targetBase',el('targetBase').value);
  }
  if(step<4) el(demos[step][0]).onclick=()=>{
   const fault=demos[step][2];
   active[step]=!active[step];
   for(const k of Object.keys(fault)) s[k]=active[step]?fault[k]:defaults[k];
   render();
  };
  update();
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateWorkshop(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().workshop;
   if(validWorkshopCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(workshopPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=workshopSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
