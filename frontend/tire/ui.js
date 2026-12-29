;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...tirePresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='slick10in',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '超过 300 N 后，增加单轮载荷会降低有效摩擦系数。雨胎沟槽至少 2.4 mm，禁止使用暖胎器。',
  '缓慢增加侧偏角，观察侧向力何时开始回落。目标为峰值的 82% 以上，且侧偏角不超过峰值角加 2.5°。',
  '纵向和侧向共用抓地余量。保持侧向需求不变，降低纵向力，直到合力回到圆内。',
  '将冷胎压加上实测升压，与热胎目标区间比较。外倾角教学范围为 −3.5° 至 0°。',
  '四项检查均通过后，由负责人和复核人分别填写代号。签核记录仅供教学演练。'
 ];
 const sliders=[
  [['rimMm','轮辋直径 / mm',190,330,.1],['grooveMm','沟槽深度 / mm',0,8,.1],
   ['fzN','单轮载荷 / N',200,1200,10],['mu0','基准 μ',.8,2,.01],['loadSens','载荷敏感度 / N⁻¹',0,.001,.00001]],
  [['slipDeg','侧偏角 / °',0,16,.1],['peakSlipDeg','峰值角 / °',2,12,.1]],
  [['fxReqN','纵向需求 / N',0,1400,10],['fyReqN','侧向需求 / N',0,1400,10]],
  [['camberDeg','外倾角 / °',-6,2,.1],['coldKpa','冷胎压 / kPa',40,110,1],['hotGainKpa','升压 / kPa',0,30,1],
   ['targetHotMinKpa','热压下限 / kPa',50,100,1],['targetHotMaxKpa','热压上限 / kPa',70,130,1]],[]
 ];
 const demos=[
  ['demoRuleFault','违规使用暖胎器',{tireWarmerUsed:true}],
  ['demoSlipFault','侧偏角过大',{slipDeg:14.5}],
  ['demoCircleFault','合力超限',{fxReqN:880,fyReqN:880}],
  ['demoPressFault','高胎压与过大外倾',{coldKpa:102,camberDeg:-4.5}]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validTireCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validTireCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateTire(s);
  if(!valid(r)) return;
  const report={presetId,...r};
  saveRelay('tire', report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`TIRE-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const {name}=tirePresets[presetId];
  const checks=step===0?[['tireWarmerUsed','使用暖胎器']]:[];
  function controls(){
   let html=sliders[step].map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step===0) html+=`<label>胎型<select id="tireKind"><option value="slick">干胎</option><option value="wet">雨胎</option></select></label>`;
   for(const [id,name] of checks) html+=`<label class="docs"><input type="checkbox" id="${id}">${name}</label>`;
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>编号与人员代号限 1–48 位汉字、字母、数字、下划线或短横线。负责人和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['项目编号','负责人','复核人'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateTire(s);
   el('diagram').innerHTML=drawTireView(s,r,step);
   for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
   const failures=[
    [!r.rimOk&&'轮辋过小',!r.grooveOk&&'雨胎沟槽不足',!r.noWarmerOk&&'禁用暖胎器'],
    [s.slipDeg>s.peakSlipDeg+2.5&&'侧偏角过大',r.slipRatioPct<82&&'侧向力不足'],
    [!r.s2OK&&'合力超出摩擦圆'],
    [!r.pressOk&&'热胎压超窗',!r.camberOk&&'外倾角超限'],
    tireSteps.slice(0,4).filter((_,i)=>!r.stages[i])
   ][step].filter(Boolean);
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+tireSteps[step];
   el('detail').textContent=[
    '有效 μ '+r.muEff.toFixed(3)+' · 峰值侧向力 '+r.fyPeakN.toFixed(1)+' N',
    '侧向力 '+r.fyAtSlipN.toFixed(1)+' N · 峰值利用率 '+r.slipRatioPct.toFixed(1)+'%',
    '联合利用率 '+r.combUtilPct.toFixed(1)+'% · 抓地余量 '+(r.fyPeakN-r.fResN).toFixed(1)+' N',
    '热胎压 '+r.hotKpa+' kPa · 外倾推力 '+r.camberThrustN.toFixed(1)+' N',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=tireSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${tireSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#exam/TL/T2.6.1">T2.6.1 轮辋</a><a href="/*MAIN*/#exam/TL/T2.7.1">T2.7.1 轮胎</a><a href="wheel.html">车轮包络</a><a href="testing.html">赛道测试</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>change(k,+el(k).value);
  for(const [k] of checks){
   el(k).checked=s[k];
   el(k).onchange=()=>change(k,el(k).checked);
  }

  if(step===0){
   el('tireKind').value=s.tireKind;
   el('tireKind').onchange=()=>change('tireKind',el('tireKind').value);
  }
  if(step<4) el(demos[step][0]).onclick=()=>{
   const fault={...demos[step][2]};
   if(step===0) Object.assign(fault,s.tireKind==='wet'?{grooveMm:1.6}:{rimMm:195});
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
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateTire(s))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().tire;
   if(validTireCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(tirePresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=tireSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
