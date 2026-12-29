;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const cloneDefaults=id=>({...regenPresets[id].defaults,code:'',owner:'',reviewer:''});
 let presetId='rwd15kw',step=0,s=cloneDefaults(presetId);
 const fields=['code','owner','reviewer'];
 const active=[];
 const rules=[
  '电机峰值与电池侧限功率分开标定。倍率 = 电流 / 安时容量，硬上限 2 C。按内阻 0.15 Ω 估算端电压，须 ≤420 V。竖线标出各项限值。',
  '按制动强度 z 取 I 曲线后轴占比 54% − 18% × z，再留 2 个百分点防后轮先抱死。液压前轴比例仅作用于液压部分。',
  '退出车速 ≥5 km/h。强制动下回充须在 450 ms 内断开，距 500 ms 锁存至少留 50 ms。',
  '22 km 内按等效满负荷制动时间估算，入包功率取电机峰值 × 效率与回充限值中的较小值。效率 55–85%，损耗的 25% 加热电池，热容按 50 kJ/°C，温升 ≤8 °C。',
  '第五关检查前四项是否全部通过。签核记录另需版本和两名不同人员。'
 ];
 const inputs=[
  [['power','回充限值 / kW',1,30,.1],['voltage','包电压 / V',300,420,1],['capacity','包容量 / kWh',4,12,.1]],
  [['front','液压前轴 / %',40,90,1],['electric','电制动占比 / %',0,60,1],['decel','制动强度 / g',.2,1.5,.05]],
  [['exit','退出车速 / km/h',0,20,1],['delay','断开响应 / ms',0,700,5]],
  [['eff','回收效率 / %',40,95,1],['minutes','等效制动 / min',.5,8,.5]],[]
 ];
 function valid(r){
  return r.stages.every(Boolean)&&fields.every(k=>validRegenCode(s[k]))&&s.owner.toLowerCase()!==s.reviewer.toLowerCase();
 }
 function validate(r){
  for(const k of fields){
   const duplicate=k==='reviewer'&&s.owner.toLowerCase()===s.reviewer.toLowerCase();
   el(k).setAttribute('aria-invalid',String(!!s[k]&&(!validRegenCode(s[k])||duplicate)));
  }
  for(const k of ['sign','json','csv']) el(k).disabled=!valid(r);
  el('receipt').textContent='';
 }
 function sign(format){
  const r=evaluateRegen(s,regenPresets[presetId]);
  if(!valid(r)) return;
  const report={presetId,...s,...r};
  saveRelay('regen', report);
  const saved=JSON.stringify(readRelay().regen)===JSON.stringify(report);
  el('receipt').textContent=saved?'已签核 · '+s.code:'本地保存失败，请导出备份';
  if(format==='sign') return;
  const csv=format==='csv';
  const values=Object.entries(report).filter(([,v])=>typeof v!=='object'&&typeof v!=='function');
  const contents=csv?[0,1].map(i=>values.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([csv?'\ufeff':'',contents],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`REGEN-CHECK-${s.code}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function render(){
  const sliders=inputs[step];
  const demos=[
   ['demoPowerFault','倍率或端电压超限',()=>({voltage:420})],
   ['demoBiasFault','后轴制动力过高',()=>({front:40,electric:0})],
   ['demoBspdFault','退出过晚或断开延迟',()=>({delay:550})],
   ['demoRangeFault','效率或温升越界',()=>({eff:40,minutes:8})]
  ];
  const {name}=regenPresets[presetId];
  function controls(){
   const html=sliders.map(([id,label,min,max,inc])=>
    `<label>${label}<output id="${id}Val"></output><input type="range" id="${id}" min="${min}" max="${id==='power'?regenPresets[presetId].peak:max}" step="${inc}" value="${s[id]}"></label>`).join('');
   if(step<4) return html+`<button id="${demos[step][0]}"></button>`;
   return `<div id="summary"></div><p>版本与人员代号限 1–48 位，以汉字、字母或数字开头，可含点、下划线或短横线。电控和复核人须不同。</p>
    ${fields.map((k,i)=>`<label>${['标定版本','电控','安全复核员'][i]}<input type="text" id="${k}"></label>`).join('')}
    <div class="actions"><button id="sign">签核</button><button id="json">JSON</button><button id="csv">CSV</button></div>
    <small id="receipt" role="status"></small>`;
  }
  function update(){
   const r=evaluateRegen(s,regenPresets[presetId]);
   el('diagram').innerHTML=drawRegenView(s,r,step,regenPresets[presetId]);
   for(const [k] of sliders) el(k+'Val').textContent=s[k];
   const status=el('status');
   status.style.color=r.stages[step]?'var(--ok)':'var(--bad)';
   const failed=regenSteps.slice(0,4).filter((_,i)=>!r.stages[i]);
   status.textContent=r.stages[step]?'通过 · '+regenSteps[step]:'红线 · '+(step===4?failed.join('，'):demos[step][1]);
   el('detail').textContent=[
    r.amps.toFixed(2)+' A / '+r.ah.toFixed(2)+' Ah · 电压裕量 '+r.margin.toFixed(2)+' V',
    '后轴液压 '+r.rearHyd.toFixed(2)+'% + 电制动 '+r.rearElec.toFixed(2)+'% · 电制动力中后轴占 '+regenPresets[presetId].eRear*100+'%',
    '距 450 ms 响应上限 '+(450-s.delay)+' ms · 锁存裕量 '+r.headroom+' ms',
    '回收占包容量 '+r.percent.toFixed(2)+'% · 转换损耗 '+(r.input-r.recovered).toFixed(3)+' kWh',
    name+' · 已通过 '+r.stages.filter(Boolean).length+' / 5 关'
   ][step];
   if(step<4) el(demos[step][0]).textContent=active[step]?'恢复演示前参数':'演示'+demos[step][1];
   else{
    el('summary').innerHTML=regenSteps.map((name,i)=>`<div>${name} · ${r.stages[i]?'通过':'未通过'}</div>`).join('');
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
  el('work').innerHTML=`<article><h2>${regenSteps[step]}</h2><div id="diagram"></div>
   <div class="badge" role="status" id="status" style="display:block;white-space:normal"></div><p id="detail"></p>
   <p class="rule">${rules[step]}</p><a href="brake.html">制动系统</a><a href="evpack.html">电池包</a></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  for(const [k] of sliders) el(k).oninput=()=>{s[k]=+el(k).value;update()};
  if(step<4) el(demos[step][0]).onclick=()=>{
   if(active[step]){
    Object.assign(s,active[step]);
    active[step]=null;
   }else{
    const fault=demos[step][2]();
    active[step]=Object.fromEntries(Object.keys(fault).map(k=>[k,s[k]]));
    Object.assign(s,fault);
   }
   render();
  };
  update();
  if(step===4){
   for(const k of fields){
    el(k).value=s[k];
    el(k).oninput=()=>{s[k]=el(k).value;validate(evaluateRegen(s,regenPresets[presetId]))};
   }
   for(const k of ['sign','json','csv']) el(k).onclick=()=>sign(k);
   const prior=readRelay().regen;
   if(validRegenCode(prior?.code)) el('receipt').textContent='上次签核 · '+prior.code;
  }
 }
 el('presets').innerHTML=Object.entries(regenPresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>${p.sub}</span></button>`).join('');
 el('steps').innerHTML=regenSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>{
  active.length=0;presetId=b.dataset.preset;s=cloneDefaults(presetId);step=0;render();
 };
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 render();
})();
