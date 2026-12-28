;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...scrutPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='scrutCv',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const specs={
  cv:{ranges:[['noiseIdleDb','怠速 / dB(C)',70,125,1],['noiseTestDb','测试转速 / dB(C)',70,125,1]],
   fault:{noiseTestDb:114},errors:['怠速超过 103 dB(C)','测试噪声超过 110 dB(C)'],rule:'分别记录怠速与指定测试转速下的读数，两项都要达标。'},
  ev:{ranges:[['insulOhmPerV','绝缘 / Ω/V',0,1200,10]],
   fault:{insulOhmPerV:320,rainPass:false},errors:['绝缘低于 500 Ω/V','淋雨未通过'],rule:'绝缘读数与淋雨结果分开记录。请由具备资质的人员核对电检记录。'},
  av:{ranges:[['ebsMs','EBS 响应 / ms',0,400,5],['ebsDecel','减速度 / m/s²',0,20,.1]],
   fault:{ebsMs:260,ebsDecel:8.2},errors:['响应超过 200 ms','减速度低于 10 m/s²'],rule:'记录紧急制动的响应时间与减速度幅值。本演练按 ≥10 m/s² 判定。'}
 };
 const previous=[];
 const plan=()=>evaluateScrut(s,scrutPresets[presetId].mode);
 function render(){
  const {mode,name}=scrutPresets[presetId],spec=specs[mode];
  const docs=[[],[['leak45Ok','45° 无泄漏']],mode==='ev'?[['rainPass','淋雨通过']]:[],
   [['lock4','四轮抱死'],['noPull','无跑偏'],['brakeLight','制动灯正常'],['bspdOk','BSPD 正常']],[]];
  const rules=[
   '按车手实测时间记录逃生结果。前后轴称重用于计算配重，净空和离地高度分别核对。',
   '虚线为 60° 界限。按质心横向居中估算侧翻角，未计悬架变形。45° 泄漏须独立检查。',
   spec.rule,'四轮同时抱死且车辆不跑偏。另行确认制动灯和制动系统合理性装置（BSPD）的测试记录。',
   'TECH 对应头盔净空与离地高度，EGRESS 对应逃生时间。全部通过后由两人签核。'
  ];
  const sliders=[
   [['egressS','逃生 / s',1,10,.1],['helmetMm','头盔净空 / mm',0,100,1],['rideMm','静态离地 / mm',0,80,1],
    ['frontKg','前轴 / kg',50,250,1],['rearKg','后轴 / kg',50,250,1]],
   [['trackMm','轮距 / mm',900,1600,10],['cgMm','质心高 / mm',150,550,5]],spec.ranges,[],[]
  ];
  const demos=[
   ['demoEgressFault','逃生超时与净空不足',{egressS:6.2,helmetMm:38}],
   ['demoTiltFault','质心过高与泄漏',{cgMm:380,leak45Ok:false}],
   ['demoSpecFault','专项不合格',spec.fault],['demoBrakeFault','未同时抱死',{lock4:false}]
  ];
  function controls(){
   let html=sliders[step].map(([id,name,min,max,inc])=>
    `<label>${name} · <output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(docs[step].length) html+='<div class="docs">'+docs[step].map(([k,name])=>
    `<label><input type="checkbox" id="${k}">${name}</label>`).join('')+'</div>';
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return html+`<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function valid(r){
   return r.stages.every(Boolean)&&fields.every(k=>validScrutCode(s[k]))&&s.owner!==s.reviewer;
  }
  function validate(r){
   for(const k of fields){
    const duplicate=k==='reviewer'&&s.owner===s.reviewer;
    el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validScrutCode(s[k])||duplicate)));
   }
   for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
   el('receipt').textContent='';
  }
  function sign(format){
   const r=plan();
   if(!valid(r)) return;
   const report={presetId,mode,...s,...r};
   saveRelay('scrut', report);
   el('receipt').textContent='已签核 · '+s.code;
   if(format==='sign') return;
   const csv=format==='csv';
   const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
   const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
   const link=document.createElement('a');
   link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
   link.download=`SCRUT-PASS-${s.code}.${format}`;
   link.click();
   setTimeout(()=>URL.revokeObjectURL(link.href),1000);
  }
  function update(){
   const r=plan();
   el('diagram').innerHTML=drawScrutView(s,r,mode,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=+s[k].toFixed(2);
   const reasons=[
    ['逃生超过 5 秒','净空不足 50 mm','离地不足 30 mm'],['45° 泄漏检查未通过','侧翻角不足 60°'],spec.errors,
    ['未四轮抱死','车辆跑偏','制动灯异常','BSPD 未通过'],scrutSteps.slice(0,4)
   ];
   const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.stages][step];
   const failures=reasons[step].filter((_,i)=>checks[i]===false);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+scrutSteps[step];
   el('detail').textContent=[
    `总重 ${r.totalKg} kg · 前轴占比 ${r.frontPct.toFixed(1)}%`,
    `理论侧翻角 ${r.tiltDeg.toFixed(2)}° · 相对 60° 余量 ${(r.tiltDeg-60).toFixed(2)}°`,
    name+' · '+scrutPresets[presetId].sub,
    '制动检查通过 '+r.s3Checks.filter(Boolean).length+' / 4 项',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=previous[step]?'恢复演示前参数':'演示'+demos[step][1];
   if(step===4){
    el('summary').innerHTML=scrutSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${scrutSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#library/scrut">车检资料</a><a href="/*MAIN*/#exam/S/S2.7.1">倾斜条款</a><a href="brake.html">制动液压</a><a href="evpack.html">电车三电</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  function change(k,value){
   s[k]=value;
   if(step<4&&k in demos[step][2])previous[step]=null;
   update();
  }
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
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
   const prior=readRelay().scrut;
   update();
   if(validScrutCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(scrutPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=scrutSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  previous.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
