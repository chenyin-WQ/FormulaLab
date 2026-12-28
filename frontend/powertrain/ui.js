;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...ptPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='ptCv',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const mode=()=>ptPresets[presetId].mode;
 const rules=[
  '目标极速为 95–130 km/h。增大终传比可提高轮端牵引力，同时降低转速上限对应的车速。图中未扣除风阻与打滑损失。',
  '75 m 目标用时 ≤ 4.80 s。起步时比较轮端牵引力与附着上限，提速后还要考虑功率限制和风阻。绿色横带表示恒定附着力上限，数值见图顶。',
  '三种工况都要满足散热能力 ≥ 排热需求。原地靠风扇送风，绕桩和全油门分别按 9 和 20 m/s 估算。计算温差下限为 5 °C。',
  '油车核对汽油限流阀和两档噪声，电车检查电机和电控温度。链条挠度与温度限值为教学目标，实车按部件规格复核。',
  '前四关通过后，填写项目编号，由两人分别签核。更改参数后请重新导出。'
 ];
 const sliders=[
  [['maxRpm','转速上限 / rpm',3000,15000,100],['primaryRatio','初级传动比',1,3,.05],
   ['finalRatio','终传比',2,7,.05],['tireRadiusMm','轮胎半径 / mm',180,280,1],
   ['peakTorqueNm','峰值扭矩 / N·m',30,300,1],['peakPowerKw','峰值功率 / kW',20,100,1]],
  [['massKg','整车质量 / kg',180,360,1],['frontPct','静态前轴占比 / %',35,55,1],
   ['cgMm','质心高 / mm',180,350,5],['wbMm','轴距 / mm',1400,1800,5],['tireMu','轮胎摩擦系数',.5,2,.05]],
  [['coreArea','散热器面积 / m²',.05,.25,.01],['ambientC','环境温度 / °C',10,45,1],
   ['targetC','冷却液目标温度 / °C',50,105,1],['vFanMs','风扇风速 / (m/s)',0,10,.5],
   ['qIdle','原地排热 / kW',1,15,.5],['qAuto','绕桩排热 / kW',2,35,.5],['qFull','全油门排热 / kW',5,60,.5]],
  [],[]
 ];
 const demos=[
  ['demoRatioFault','终传比过大',{finalRatio:6.2}],
  ['demoGripFault','低附着起步',{tireMu:.75}],
  ['demoCoolFault','散热不足',{coreArea:.08,vFanMs:1.5}],
  ['demoRuleFault','预检超限']
 ];
 function configureMode(){
  sliders[3]=mode()==='cv'
   ?[['restrictorMm','限流阀直径 / mm',16,24,.1],['noiseIdleDb','怠速噪声 / dB',80,120,1],['noiseTestDb','测试噪声 / dB',85,125,1]]
   :[['motorTempC','电机温度 / °C',50,145,1],['invTempC','电控温度 / °C',40,115,1]];
  sliders[3].push(['chainDeflMm','链条挠度 / mm',5,36,1]);
  demos[3][2]=mode()==='cv'?{restrictorMm:22,noiseTestDb:114}:{motorTempC:128,chainDeflMm:34};
 }
 function demoActive(){
  return Object.entries(demos[step][2]).every(([k,v])=>s[k]===v);
 }
 function controls(){
  let html=sliders[step].map(([id,name,min,max,inc])=>
   `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
  if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
  return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
   ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
   <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
   <small id="receipt" role="status"></small>`;
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validPtCode(s[k]))&&s.owner.toLowerCase()!==s.reviewer.toLowerCase();
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner.toLowerCase()===s.reviewer.toLowerCase();
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validPtCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluatePt(s,mode());
  if(!valid(r)) return;
  const report={presetId,mode:mode(),...s,...r};
  saveRelay('powertrain',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`PT-PRECHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=evaluatePt(s,mode());
  el('diagram').innerHTML=drawPtView(s,r,mode(),step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
  const reasons=[
   ['极速超出目标窗口'],['75 m 用时超过 4.80 s'],
   ['原地散热不足','绕桩散热不足','全油门散热不足'],
   mode()==='cv'?['限流阀过大','怠速噪声超限','测试噪声超限','链条挠度超限']:['电机过热','电控过热','链条挠度超限'],
   ptSteps.slice(0,4)
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.s4Checks][step];
  const failures=reasons[step].filter((_,i)=>!checks[i]);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+ptSteps[step];
  el('detail').textContent=[
   `总传动比 ${r.totalRatio.toFixed(2)} · 轮端峰值 ${r.wheelTorquePeakNm.toFixed(1)} N·m · 极速 ${r.vMaxKmh.toFixed(1)} km/h`,
   `${r.x<75?'12 s 未跑完 75 m':'75 m 用时 '+r.t75.toFixed(2)+' s'} · 轮端峰值 ${Math.round(r.fPeakDriveN)} N · 附着上限 ${Math.round(r.fTracMax)} N`,
   '散热余量（原地 / 绕桩 / 全油门） · '+[r.capIdle-s.qIdle,r.capAuto-s.qAuto,r.capFull-s.qFull].map(v=>v.toFixed(2)).join(' / ')+' kW',
   `${mode().toUpperCase()} · ${r.s3Checks.filter(Boolean).length} / ${r.s3Checks.length} 项达标 · 链条挠度 ${s.chainDeflMm} mm`,
   r.s4OK?'五关通过':'请返回标红的关卡调整参数'
  ][step];
  if(step<4) el(demos[step][0]).textContent=demoActive()?'恢复预设参数':'演示'+demos[step][1];
  if(step===4){
   el('summary').innerHTML=ptSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${ptSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#series/powertrain">动力系列</a><a href="/*MAIN*/#exam/CV/CV1.1.1">规则自测</a><a href="/*MAIN*/#calc/4">计算器 04</a></article>
   <aside>${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const restore=demoActive();
   for(const [k,v] of Object.entries(demos[step][2])) s[k]=restore?ptPresets[presetId].defaults[k]:v;
   render();
  };
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluatePt(s,mode()))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().powertrain;
   update();
   if(validPtCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(ptPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=ptSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;configureMode();render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 configureMode();
 render();
})();
