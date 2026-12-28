;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...compPresets[id].defaults,coreType:id==='compWing'?'foam':'honeycomb',chkBend:false,chkInsert:false,code:'',owner:'',reviewer:''});
 let presetId='compMono',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const docs=[['chkBend','三点弯样件'],['chkInsert','预埋件拉拔样件']];
 const rules=[
  '两侧面板承担拉压。面板中心距增大，EI 按中心距的平方增大。此处忽略芯材自身的弯曲刚度。',
  '从中面向两侧逐层核对角度。后缀 s 表示镜像铺层。方向示例独立于第一关的厚度输入，不自动换算模量。',
  '跨中加载时，两支座各承担一半载荷。平均剪应力 τ = F / [2b(h芯 + t面)]。跨距影响弯矩，本式只校核剪切。',
  '从模具向外铺放湿层、脱模布、隔离膜、透气毡和真空袋，封边后检漏。估算采用树脂与纤维密度 1.15 和 1.75 g/cm³，未计损耗。固化温度仅作记录。',
  '核对两类试件与实际铺层、芯材和固化批次是否一致。五关通过后由两人签核，参数变更后请重新核对。'
 ];
 const sliders=[
  [['pliesPerSide','单侧层数',1,12,1],['plyMm','单层厚 / mm',.1,.4,.01],['efGpa','面板模量 / GPa',20,140,1],
   ['coreMm','芯厚 / mm',3,35,1],['widthMm','试件宽 / mm',100,500,5]],[],
  [['loadN','跨中载荷 / N',100,40000,100],['spanMm','跨距 / mm',200,600,5],['coreTauMpa','芯材许用剪应力 / MPa',.1,5,.1]],
  [['dryFabricG','干布质量 / g',50,2000,10],['vfPct','纤维体积分数 / %',30,75,1],['vacKpa','真空压差 / kPa',0,100,1],['cureTempC','固化温度 / °C',20,180,1]],[]
 ];
 const demos=[
  ['demoEiFault','薄面板与薄芯',{pliesPerSide:1,coreMm:5}],
  ['demoSymFault','非对称铺层',{symLayup:'asym'}],
  ['demoShearFault','芯材剪切超限',{loadN:30000,coreTauMpa:.4}],
  ['demoVacFault','漏气与富树脂',{vacKpa:55,vfPct:35}]
 ];
 const previous=[];
 const plan=()=>evaluateComp(s,compPresets[presetId].eiTarget);
 function controls(){
  let html=sliders[step].map(([id,name,min,max,inc])=>
   `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
  if(step===1)html='<label>铺层顺序<select id="symLayup">'+Object.entries(compLayups).map(([id,[name]])=>
   `<option value="${id}">${name}</option>`).join('')+'</select></label>';
  if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
  return `<div class="docs">${docs.map(([k,name])=>`<label><input type="checkbox" id="${k}">${name}</label>`).join('')}</div><div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
   ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
   <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
   <small id="receipt" role="status"></small>`;
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validCompCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validCompCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=plan();
  if(!valid(r)) return;
  const report={presetId,eiTarget:compPresets[presetId].eiTarget,...s,...r};
  saveRelay('composites',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`COMP-PRECHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=plan();
  el('diagram').innerHTML=drawCompView(s,r,compPresets[presetId].eiTarget,step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=+s[k].toFixed(2);
  const reasons=[
   ['EI 低于目标'],['铺层不对称'],['芯材剪应力超过许用值'],
   ['纤维体积分数应为 45%–62%','真空压差低于 85 kPa'],['三点弯样件待核对','预埋件拉拔样件待核对']
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.s4Checks][step];
  const failures=reasons[step].filter((_,i)=>checks[i]===false);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+compSteps[step];
  el('detail').textContent=[
   `单侧厚度 ${r.tf.toFixed(2)} mm · EI 为目标的 ${r.eiRatio.toFixed(2)} 倍`,
   compLayups[s.symLayup][0],
   `支座反力各 ${s.loadN/2} N · 剪应力 ${r.tauMpa.toFixed(3)} MPa`,
   `干布 ${s.dryFabricG} g · 树脂 ${r.resinMassG.toFixed(1)} g · 真空压差 ${s.vacKpa} kPa`,
   compPresets[presetId].name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
  ][step];
  if(step<4) el(demos[step][0]).textContent=previous[step]?'恢复演示前参数':'演示'+demos[step][1];
  if(step===4){
   el('summary').innerHTML=compSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
   validate(r);
  }
 }
 function render(){
  for(const b of el('presets').children) b.setAttribute('aria-pressed',String(b.dataset.preset===presetId));
  for(const b of el('steps').children){
   if(+b.dataset.step===step) b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  }
  el('prev').disabled=step===0;
  el('next').disabled=step===4;
  el('work').innerHTML=`<article><h2>${compSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/M/M6.1.1">侵入检测</a><a href="/*MAIN*/#series/chassis">车架专题</a><a href="aero.html">空动套件</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  function change(k,value){
   s[k]=value;
   if(k in demos[step][2])previous[step]=null;
   update();
  }
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  if(step===1){
   el('symLayup').value=s.symLayup;
   el('symLayup').onchange=()=>change('symLayup',el('symLayup').value);
  }
  if(step<4) el(demos[step][0]).onclick=()=>{
   if(previous[step]){
    Object.assign(s,previous[step]);
    previous[step]=null;
   }else{
    const fault=demos[step][2];
    previous[step]=Object.fromEntries(Object.keys(fault).map(k=>[k,s[k]]));
    Object.assign(s,fault);
   }
   render();
  };
  if(step===4){
   for(const [k] of docs){
    el(k).checked=!!s[k];
    el(k).onchange=()=>{s[k]=el(k).checked;update()};
   }
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(plan())};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().composites;
   update();
   if(validCompCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(compPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=compSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  previous.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
