;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...testPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='trackCvEv',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const mode=()=>testPresets[presetId].mode;
 const rules=[
  '每碰倒一个锥桶加 2 秒。八字绕环按时间比平方计分，其余项目按时间比计分。四项合计目标 ≥ 300 分。',
  '横轴为横向加速度，纵轴为纵向加速度。向量超出附着圆时，尝试减小制动或转向需求。绕环按直径 17.10 m 和未罚时圈速估算。',
  '竖线标出各项上限。效率时限用未罚时的耐久时间计算。净电耗扣除 90% 的回收电量。',
  '中冠与两肩均温相差超过 8 °C 时复查胎压。内肩比外肩高 0–12 °C 为示例目标。回站后按相同顺序测量三点。',
  '前四关通过后，填写项目编号，由两人分别签核。更改参数后请重新导出。'
 ];
 const sliders=[
  [['acc','加速',3,8,.05],['skid','绕环',3,9,.05],['auto','避障',35,100,.1],['endur','耐久 / 循迹',900,2200,1]]
   .flatMap(([key,label,min,max,inc])=>[
    [key+'T',label+'用时 / s',min,max,inc],[key+'Min',label+'最快 / s',min,max,inc],[key+'Doo',label+'倒桶数',0,15,1]
   ]),
  [['latG','横向加速度 / g',-2,2,.05],['lonG','纵向加速度 / g',-2,2,.05],['tireMu','轮胎摩擦系数 μ',.5,2,.05]],
  [['swapMin','换手时间 / min',0,5,.1],['fuelL100','油耗 / (L/100km)',0,40,.1],
   ['evKwh','驱动电耗 / kWh',0,12,.1],['evRegen','回收电量 / kWh',0,6,.1]],
  [['tIn','内肩 / °C',20,100,1],['tMid','中冠 / °C',20,100,1],['tOut','外肩 / °C',20,100,1]],[]
 ];
 const demos=[
  ['demoConeFault','连续倒桶',{accDoo:2,autoDoo:5,endurDoo:8}],
  ['demoGgFault','超出附着圆',{latG:1.25,lonG:1.10}],
  ['demoEffFault','换手与油耗超限',{swapMin:3.8,fuelL100:28.5}],
  ['demoTempFault','胎温异常',{tIn:85,tMid:82,tOut:54}]
 ];
 let coneDemo=false;
 function plan(){
  const r=evaluateTesting(s,mode());
  // 无人组倒桶演示仍可能得分达标。演示期间暂停签核，保留原始计分结果。
  if(coneDemo){
   r.s0Checks.push(false);
   r.s4Checks[0]=r.stages[0]=r.stages[4]=r.s4OK=false;
  }
  return r;
 }
 function demoActive(){
  if(step===0)return coneDemo;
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
  return r.stages.every(Boolean)&&fields.every(k=>validTestCode(s[k]))&&s.owner!==s.reviewer;
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner===s.reviewer;
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validTestCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=plan();
  if(!valid(r)) return;
  const report={presetId,mode:mode(),...s,...r};
  saveRelay('testing',report);
  el('receipt').textContent='已签核 · '+s.code;
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\ufeff',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`TEST-PLAN-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=plan();
  el('diagram').innerHTML=drawTestingView(s,r,mode(),step);
  for(const [k] of sliders[step]) el(k+'Val').textContent=s[k];
  const reasons=[
   ['四项合计低于 300 分','倒桶演示中，请恢复后签核'],['合成加速度超出附着圆'],
   ['换手超过 3 分钟','效率时限比超限','油耗超过 26 L/100km'],
   [r.crownNote,r.camberNote],testSteps.slice(0,4)
  ];
  const checks=[r.s0Checks,r.s1Checks,r.s2Checks,r.s3Checks,r.s4Checks][step];
  const failures=reasons[step].filter((_,i)=>checks[i]===false);
  const status=el('status');
  status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
  status.textContent=failures.length?'红线 · '+failures.join('，'):'通过 · '+testSteps[step];
  el('detail').textContent=[
   '修正用时（加速 / 绕环 / 避障 / '+(mode()==='av'?'循迹':'耐久')+'） · '+[r.tAcc,r.tSkid,r.tAuto,r.tEndur].map(v=>v.toFixed(2)).join(' / ')+' s',
   '合成 '+r.gComb.toFixed(3)+' g · 附着余量 '+(s.tireMu-r.gComb).toFixed(3)+' g',
   (mode()==='cvev'?'效率满分 100 分，另计。':'无人组仅作效率教学对照。')+'电车净电耗 '+r.evNetKwh.toFixed(2)+' kWh',
   '中冠相对两肩均温 '+r.crownDelta+' °C · 内外肩温差 '+r.camberDelta+' °C',
   testPresets[presetId].name+' · 四项合计 '+r.dynamicTotal.toFixed(2)+' / '+r.maxDynamic
  ][step];
  if(step<4) el(demos[step][0]).textContent=demoActive()?'恢复预设参数':'演示'+demos[step][1];
  if(step===4){
   el('summary').innerHTML=testSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${testSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="/*MAIN*/#series/testing">赛道测试系列</a><a href="/*MAIN*/#exam/D/D6.4.1">绕环计分</a><a href="/*MAIN*/#exam/D/D8.18.1">耐久与效率</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders[step]) el(k).oninput=()=>{s[k]=+el(k).value;if(demos[0][2].hasOwnProperty(k))coneDemo=false;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   const restore=demoActive();
   if(step===0)coneDemo=!restore;
   for(const [k,v] of Object.entries(demos[step][2])) s[k]=restore?testPresets[presetId].defaults[k]:v;
   render();
  };
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(plan())};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().testing;
   update();
   if(validTestCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }else update();
 }
 el('presets').innerHTML=Object.entries(testPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=testSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;coneDemo=false;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
