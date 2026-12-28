;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...evPresets[id].defaults,...defaultSdcState(),code:'',owner:'',reviewer:''});
 let presetId='pack400',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const rules=[
  '整包 ≤ 600 V，每段 ≤ 120 V、6.0 MJ、12 kg，至少分两段。',
  '峰值功率 ≤ 80 kW。按最低包电压计算峰值电流，峰值电流 ≤ 熔断器额定值 ≤ 导线载流量。',
  '预充至 90% 需 0.10–2.50 s，浪涌 ≤ 2 A。断电后须在 5.0 s 内降至 60 V。',
  '断开任一开关检查 AIR 释放，排除粘连后复位，并确认锁存保护。',
  '22 km 净耗能须留出至少 5% 可用能量。五关通过后由两人签核。'
 ];
 const sliders=[
  [['ns','串数',48,144,2],['np','并数',2,12,1],['segs','分段数',2,10,1]],
  [['pPeakKw','峰值功率 / kW',20,95,1],['iFuseA','熔断器 / A',100,350,10],['wireLenM','单程线长 / m',1,5,.2]],
  [['cBusUf','母线电容 / μF',200,2000,50],['rPreOhm','预充电阻 / Ω',100,1500,25],['rDisKohm','放电电阻 / kΩ',.8,5,.1]],
  [],
  [['pAvgKw','平均功率 / kW',8,28,1],['vAvgKmh','平均车速 / km/h',40,80,2],['regenPct','能量回收 / %',0,30,1],['socUsePct','可用 SOC / %',60,95,1]]
 ];
 const demos=[
  ['demoSegFault','分段',{segs:4}],['demoFuseFault','熔断',{iFuseA:300,wireMm2:35}],
  ['demoDisFault','放电',{rDisKohm:3.5}]
 ];
 function demoActive(){
  return Object.entries(demos[step][2]).every(([k,v])=>s[k]===v);
 }
 function controls(){
  let html=sliders[step].map(([id,name,min,max,inc])=>
   `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
  if(step===1) html+=`<label>导线截面<select id="wireMm2">${Object.entries(evWireTable).map(([k,w])=>
   `<option value="${k}" ${+k===s.wireMm2?'selected':''}>${k} mm² · ${w.ampacity} A</option>`).join('')}</select></label>`;
  if(step<3) return html+`<button id="${demos[step][0]}"></button>`;
  if(step===3) return `<button id="toggleTs"></button>
   <label><input type="checkbox" id="toggleWeld"> AIR 粘连故障</label>
   <div class="switches">${evSdcNodes.map(([k,name])=>`<label><input type="checkbox" data-sdc="${k}"> ${name}</label>`).join('')}</div>
   <div class="actions"><button id="tripImd">触发 IMD</button><button id="resetSdc">复位 SDC</button></div>
   <label><input type="checkbox" id="latchConfirmed"> 已确认故障锁存与手动复位</label>`;
  return html+`<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
   ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
   <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
   <small id="receipt" role="status"></small>`;
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validEvCode(s[k]))&&s.owner.toLowerCase()!==s.reviewer.toLowerCase();
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner.toLowerCase()===s.reviewer.toLowerCase();
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validEvCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateEvPack(s);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('evpack',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`EV-PRECHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=evaluateEvPack(s);
  el('diagram').innerHTML=drawEvView(s,r,step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
  const reasons=[
   ['整包 > 600 V','段电压 > 120 V','段能量 > 6.0 MJ','段质量 > 12 kg','不足两段'],
   ['峰值 > 80 kW','熔断器低于峰值电流','熔断器超过导线载流量'],
   ['预充时间越界','浪涌 > 2 A','放电时间 > 5.0 s'],
   ['断开：'+r.openNodes.join('、'),'AIR 粘连','待触发故障','待确认锁存'],
   ['余量 < 5%']
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,[r.s4OK]][step];
  const failures=reasons[step].filter((_,i)=>!checks[i]);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+evSteps[step];
  el('detail').textContent=[
   r.evenSplit?s.ns/s.segs+' 串 / 段':'串数无法均分，图示为均值，请复核最大段。',
   `压降 ${r.vDrop.toFixed(2)} V · 线损 ${r.pWireLossW.toFixed(0)} W`,
   `浪涌 ${r.iSurge.toFixed(2)} A · 预充能量 ${r.ePreJ.toFixed(1)} J`,
   r.hvLive?'高压母线带电':'高压母线断电',
   r.stages.every(Boolean)?'五关通过':'待完成：'+evSteps.filter((_,i)=>!r.stages[i]).join('、')
  ][step];
  if(step<3) el(demos[step][0]).textContent=demoActive()?'恢复预设参数':'演示'+demos[step][1]+'故障';
  if(step===3){
   el('toggleTs').textContent=s.tsEnabled?'TS 下电':'TS 上电';
   el('toggleWeld').checked=s.airWelded;
   el('latchConfirmed').checked=s.latchConfirmed;
   for(const node of document.querySelectorAll('[data-sdc]')) node.checked=s.sdc[node.dataset.sdc];
  }
  if(step===4){
   el('summary').innerHTML=evSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${evSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#series/ev">电车系列</a><a href="/*MAIN*/#exam">规则自测</a></article>
   <aside>${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step===1) el('wireMm2').onchange=()=>{s.wireMm2=+el('wireMm2').value;update()};
  if(step<3) el(demos[step][0]).onclick=()=>{
   const restore=demoActive();
   for(const [k,v] of Object.entries(demos[step][2])) s[k]=restore?evPresets[presetId].defaults[k]:v;
   render();
  };
  if(step===3){
   el('toggleTs').onclick=()=>{s.tsEnabled=!s.tsEnabled;update()};
   el('toggleWeld').onchange=()=>{s.airWelded=el('toggleWeld').checked;s.testedFault=true;update()};
   el('latchConfirmed').onchange=()=>{s.latchConfirmed=el('latchConfirmed').checked;update()};
   for(const node of document.querySelectorAll('[data-sdc]')) node.onchange=()=>{
    s.sdc[node.dataset.sdc]=node.checked;
    if(!node.checked) s.testedFault=true;
    update();
   };
   el('tripImd').onclick=()=>{s.sdc.imd=false;s.testedFault=true;update()};
   el('resetSdc').onclick=()=>{s.sdc=defaultSdcState().sdc;s.airWelded=false;update()};
  }
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateEvPack(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay('evpack');
   update();
   if(validEvCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(evPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=evSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
