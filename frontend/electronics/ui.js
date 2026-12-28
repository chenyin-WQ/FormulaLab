;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...lvPresets[id].defaults,chkCrimp:false,chkLoom:false,code:'',owner:'',reviewer:''});
 let presetId='lv12',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const docs=[[],[['termL','左端 120 Ω'],['termR','右端 120 Ω']],[],[],[['chkCrimp','压接拉拔测试'],['chkLoom','热缩阻燃波纹管']]];
 const rules=[
  '回路线长按单程的两倍计算。压降超限时，可缩短线束或改用更粗的导线（更小的 AWG 编号）。',
  '每条 CAN 独立核算。两端各接 120 Ω，断电后并联等效为 60 Ω。按每帧 115 bit 估算，负载过高时先降低非关键报文频率。',
  '采样率按最高信号频率的 2.5 倍预留余量，采样前仍需模拟低通滤波。存储量未计时间戳与文件头。',
  '按四路平均电流恒定估算。电池容量请填降额后的可用值，另行验证泵扇启动时的瞬时压降。',
  '对照实车线束和试验记录逐项确认。五关通过后由两人签核，参数变更后请重新核对。'
 ];
 const sliders=[
  [['iLoad','负载电流 / A',.5,45,.5],['lenM','单程长度 / m',.1,10,.1]],
  [['framesPerSec','每秒帧数',0,10000,100]],
  [['channels','通道数',1,64,1],['fsHz','采样率 / Hz',10,5000,10],['fMaxHz','信号上限 / Hz',1,2000,1],
   ['bytesPerSample','字节 / 样本',1,8,1],['durationMin','记录时长 / min',1,180,1]],
  [['iEcu','ECU/VCU / A',0,10,.1],['iPump','泵扇 / A',0,20,.1],['iDash','仪表数采 / A',0,8,.1],
   ['iSdc','SDC / A',0,5,.1],['battAh','可用容量 / Ah',1,50,.5]],[]
 ];
 const selects=[
  [['vSys','系统电压 / V',[12,24]],['awg','线规 / AWG',Object.keys(lvAwgTable)]],
  [['baudKbps','速率 / kbps',[125,250,500,1000]]],[],[],[]
 ];
 const demos=[
  ['demoDropFault','细线过载',{awg:22,iLoad:12}],
  ['demoCanFault','终端断开与高帧率',{termR:false,framesPerSec:4800}],
  ['demoAliasFault','采样不足',{fsHz:80}],
  ['demoPwrFault','电池容量不足',{battAh:6}]
 ];
 const previous=[];
 const plan=()=>evaluateLv(s);
 function controls(){
  let html=sliders[step].map(([id,name,min,max,inc])=>
   `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
  for(const [id,name,options] of selects[step]){
   html+=`<label>${name}<select id="${id}">${options.map(v=>`<option>${v}</option>`).join('')}</select></label>`;
  }
  if(docs[step].length) html+='<div class="docs">'+docs[step].map(([k,name])=>
   `<label><input type="checkbox" id="${k}">${name}</label>`).join('')+'</div>';
  if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
  return html+`<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
   ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
   <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
   <small id="receipt" role="status"></small>`;
 }
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validLvCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validLvCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=plan();
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('electronics',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`LV-PRECHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=plan();
  el('diagram').innerHTML=drawLvView(s,r,step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=+s[k].toFixed(2);
  const reasons=[
   ['压降超过 5%','电流超过线规上限'],['终端电阻应为 60 Ω','总线负载超过 70%'],
   ['采样率低于信号上限的 2.5 倍'],['续航不足 90 min'],['压接拉拔待核对','阻燃护套待核对']
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.s4Checks][step];
  const failures=reasons[step].filter((_,i)=>checks[i]===false);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+lvSteps[step];
  el('detail').textContent=[
   `回路 ${(r.rWire*1000).toFixed(2)} mΩ · 压降 ${r.vDrop.toFixed(3)} V · 线损 ${r.pLossW.toFixed(2)} W`,
   `${s.baudKbps} kbps · ${s.framesPerSec} 帧/s · 负载 ${r.busLoadPct.toFixed(1)}%`,
   `建议 ≥ ${r.fsMin} Hz · 实际 ${s.fsHz} Hz · ${r.sizeMB.toFixed(2)} MB`,
   `合计 ${r.iTotal.toFixed(1)} A · 预计续航 ${r.runtimeMin.toFixed(1)} min`,
   lvPresets[presetId].name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
  ][step];
  if(step<4) el(demos[step][0]).textContent=previous[step]?'恢复演示前参数':'演示'+demos[step][1];
  if(step===4){
   el('summary').innerHTML=lvSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${lvSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#series/ev">电车专题</a><a href="/*MAIN*/#calc/5">计算器</a><a href="evpack.html">电车三电</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  function change(k,value){
   s[k]=value;
   if(step<4&&k in demos[step][2])previous[step]=null;
   update();
  }
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  for(const [k] of selects[step]){
   el(k).value=s[k];
   el(k).onchange=()=>change(k,+el(k).value);
  }
  for(const [k] of docs[step]){
   el(k).checked=s[k];
   el(k).onchange=()=>change(k,el(k).checked);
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
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(plan())};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().electronics;
   update();
   if(validLvCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(lvPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=lvSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  previous.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
