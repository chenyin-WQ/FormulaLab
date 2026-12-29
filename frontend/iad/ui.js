;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...iadPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='stdHoneycomb',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  'T4.23.8 / T4.24.1 · 长、宽、高分别至少 200、200、100 mm。动能按 ½mv² 计算，达到 7350 J 仍需核验实际吸能证据。',
  '有效行程 = 长度 × 压溃效率。平均减速度按 v²/(2s) 估算，峰值按倍率推算。复材须在非车队自建设备上动态测试，标准件须核对免数据条件。',
  'T4.22.1 · 钢板至少 1.5 mm，铝板至少 4.0 mm。更换材料后请重新核对板厚。',
  '至少 8 颗 M8、8.8 级螺栓，任两中心距至少 50 mm。向后塑变不得超过 25 mm，后方刚性平面净距至少 50 mm。',
  '四项技术条件通过后，由负责人和复核人分别填写代号。签核记录仅供教学演练。'
 ];
 const sliders=[
  [['lenMm','长度 / mm',150,320,1],['widthMm','宽度 / mm',150,320,1],['heightMm','高度 / mm',70,180,1],
   ['massKg','质量 / kg',200,400,1],['speedMs','速度 / m/s',5,10,.1]],
  [['crushEff','压溃效率',.3,1,.01],['peakFactor','峰值倍率',1,3,.05]],
  [['aipThickMm','板厚 / mm',1,8,.1]],
  [['boltCount','M8 数量',4,16,1],['boltSpacingMm','最小中心距 / mm',30,100,1],
   ['plasticDefMm','向后塑变 / mm',0,50,1],['rearClearMm','后方净距 / mm',0,100,1]],[]
 ];
 const selects=[
  ['iaType','缓冲类型',[['standard','标准铝蜂窝'],['composite','自制复材']]],
  null,['aipMat','防侵板材料',[['steel','钢'],['aluminum','铝']]],
  ['boltGrade','螺栓等级',[[6.8,'6.8'],[8.8,'8.8'],[10.9,'10.9']]]
 ];
 const demos=[
  ['demoEnergyFault','长度与动能不足',{lenMm:170,speedMs:6.2}],
  ['demoDecelFault','压溃行程不足',{crushEff:.45,peakFactor:2.1}],
  ['demoAipFault','铝板过薄',{aipMat:'aluminum',aipThickMm:2.5}],
  ['demoBoltDefFault','螺栓不足与塑变超限',{boltCount:6,plasticDefMm:32,rearClearMm:35}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validIadCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validIadCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateIad(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('iad', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`IAD-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=iadPresets[presetId];
  const checks=step===1&&s.iaType==='composite'?[['dynTestConfirmed','已确认复材动态测试']]:[];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(selects[step]){
    const [id,label,options]=selects[step];
    html+=`<label>${label}<select id="${id}">${options.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label>`;
   }
   for(const [id,name] of checks) html+=`<label class="docs"><input type="checkbox" id="${id}">${name}</label>`;
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateIad(s);
   el('diagram').innerHTML=drawIadView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.dimOk&&'包络尺寸不足',!r.keOk&&'动能不足'],
    [r.avgG>20&&'平均减速度超限',r.peakG>40&&'峰值减速度超限',!r.dynOk&&'未确认动态测试'],
    [!r.thickOk&&'防侵板过薄'],
    [!r.boltsOk&&'螺接不合格',!r.defOk&&'塑变超限',!r.rearOk&&'后方净距不足'],
    iadSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+iadSteps[step];
   el('detail').textContent=[
    `动能 ${r.keJ.toFixed(1)} J · 相对门槛 ${(r.keJ-7350).toFixed(1)} J`,
    `有效行程 ${(r.strokeM*1000).toFixed(1)} mm · 平均力 ${r.avgForceKN.toFixed(2)} kN · 平均 ${r.avgG.toFixed(2)}g · 峰值 ${r.peakG.toFixed(2)}g`,
    `板厚 ${s.aipThickMm.toFixed(1)} mm · 余量 ${(s.aipThickMm-r.minThickMm).toFixed(1)} mm`,
    `塑变余量 ${25-s.plasticDefMm} mm · 净距余量 ${s.rearClearMm-50} mm`,
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=iadSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${iadSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TS/T4.24.1">T4.24.1 吸能</a><a href="/*MAIN*/#exam/TS/T4.22.1">T4.22.1 防侵板</a><a href="layout.html">总布置</a><a href="workshop.html">车间紧固</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  if(selects[step]){
   const [k]=selects[step];
   el(k).value=s[k];
   el(k).onchange=()=>change(k,k==='boltGrade'?+el(k).value:el(k).value);
  }
  for(const [k] of checks){
   el(k).checked=s[k];
   el(k).onchange=()=>change(k,el(k).checked);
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateIad(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().iad;
   if(validIadCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(iadPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=iadSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
