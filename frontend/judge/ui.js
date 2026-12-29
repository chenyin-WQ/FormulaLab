;(()=>{
 initLabTheme();
 const el=id=>document.getElementById(id);
 const fields=['round','owner','reviewer'];
 const demos=[
  ['demoScoreFault','测试验证失分','testing',0],
  ['demoChainFault','赛道证据缺位','track',0],
  ['demoDrillFault','第三问失守','feedback',5],
  ['demoTimeFault','方案讲解超时','proposal',12]
 ];
 const rules=[
  '虚线为目标均分。先从最低分维度找一个设计取舍，说明备选方案和淘汰依据。',
  '按核心论断统计各级完成率，四级取平均。台架、赛道均须有记录。核对仿真和实测是否使用同一工况。',
  '每问至少 6 分。用失效工况解释方案边界，再用一次实测偏差说明改了哪个设计参数。',
  '总计 ≤15 分钟，问答 ≥4 分钟。至少准备一页核心图册，证据附件准备度 ≥90%。',
  '前四关通过后可签核。轮次填 1–999999，主答人和模拟裁判须不同。代号限 1–48 位汉字、字母、数字、下划线或非首位短横线。'
 ];
 let presetId,step,s;
 const previous=[];
 function select(id){
  presetId=id;
  step=0;
  previous.length=0;
  s={...judgePresets[id].defaults,round:'',owner:'',reviewer:''};
  render();
 }
 function submit(format){
  const r=evaluateJudge(s,judgePresets[presetId]);
  if(!r.stages[4]||!judgeSignature(s).every(Boolean)) return;
  const report={presetId,...s,...r,signedAt:new Date().toISOString()};
  saveRelay('judge',report);
  el('receipt').textContent=readRelay().judge?.signedAt===report.signedAt?
   `第 ${s.round} 轮已签核 · ${s.owner} / ${s.reviewer}`:'本地签核保存失败';
  if(format==='sign') return;
  const csv=format==='csv';
  const entries=Object.entries(report).filter(([,v])=>!Array.isArray(v));
  r.stages.forEach((ok,i)=>entries.push(['stage'+(i+1),ok]));
  const data=csv?'\ufeff'+[0,1].map(i=>entries.map(pair=>pair[i]).join(',')).join('\r\n'):JSON.stringify(report,null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([data],{type:(csv?'text/csv':'application/json')+';charset=utf-8'}));
  link.download=`JUDGE-${presetId}-${s.round}.${format}`;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function update(){
  const r=evaluateJudge(s,judgePresets[presetId]);
  el('diagram').innerHTML=drawJudgeView(r,step);
  el('status').style.color=r.stages[step]?'var(--good)':'var(--bad)';
  el('status').textContent=(r.stages[step]?'通过':'红线 · '+r.issues[step])+` · ${r.passed}/5 关`;
  el('detail').textContent=[
   `总分 ${r.total}/150 · 目标 ${r.target} · 短板 ${r.weakest.join('、')}`,
   `平均支撑率 ${r.support}% · 目标 ≥${r.threshold}%`,
   `追问合计 ${r.drill.reduce((a,b)=>a+b,0)}/30 · 最低 ${Math.min(...r.drill)} 分`,
   `${r.time} 分钟 · 问答 ${r.minutes[3]} 分钟 · 图册 ${r.pages} 页 · 附件 ${r.attachments}%`,
   `${judgePresets[presetId].name} · 四关达标后填写双人签核`
  ][step];
  if(step<4){
   for(const [key] of judgeInputs[step]) el(key+'Val').textContent=s[key];
   return;
  }
  const valid=judgeSignature(s);
  fields.forEach((key,i)=>el(key).setAttribute('aria-invalid',String(!!s[key]&&!valid[i])));
  for(const key of ['sign','json','csv']) el(key).disabled=!r.stages[4]||!valid.every(Boolean);
  el('receipt').textContent=s.owner&&s.reviewer&&s.owner.toLowerCase()===s.reviewer.toLowerCase()?'请由不同人员签核':'';
 }
 function controls(){
  if(step===4) return fields.map((key,i)=>`<label>${['演练轮次','主答人','模拟裁判'][i]}<input type="text" id="${key}"></label>`).join('')+
   `<div class="actions"><button id="sign">双人签核</button><button id="json">导出 JSON</button><button id="csv">导出 CSV</button></div><small id="receipt" role="status"></small>`;
  const [id,title]=demos[step];
  return judgeInputs[step].map(([key,name],i)=>{
   const [max,unit,inc]=[[25,'分',1],[100,'%',1],[10,'分',1],i<4?[15,'min',.5]:i===4?[100,'页',1]:[100,'%',1]][step];
   return `<label>${name} / ${unit}<output id="${key}Val"></output><input type="range" id="${key}" min="0" max="${max}" step="${inc}" value="${s[key]}"></label>`;
  }).join('')+`<button id="${id}">${previous[step]===undefined?'演示'+title:'恢复演示前参数'}</button>`;
 }
 function render(){
  for(const b of el('presets').children) b.setAttribute('aria-pressed',String(b.dataset.preset===presetId));
  for(const b of el('steps').children){
   if(+b.dataset.step===step) b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  }
  el('prev').disabled=step===0;
  el('next').disabled=step===4;
  el('work').innerHTML=`<article><h2>${judgeSteps[step]}</h2><div id="diagram"></div>
   <div id="status" role="status"></div><p id="detail"></p><p class="rule">${rules[step]}</p></article>
   <aside class="stage-${step}">${controls()}</aside>`;
  if(step<4){
   for(const [key] of judgeInputs[step]) el(key).oninput=()=>{s[key]=+el(key).value;update()};
   const [id,,key,value]=demos[step];
   el(id).onclick=()=>{
    if(previous[step]===undefined){
     previous[step]=s[key];
     s[key]=value;
    }else{
     s[key]=previous[step];
     delete previous[step];
    }
    render();
   };
  }else{
   for(const key of fields){
    el(key).value=s[key];
    el(key).oninput=()=>{s[key]=el(key).value;update()};
   }
   for(const key of ['sign','json','csv']) el(key).onclick=()=>submit(key);
  }
  update();
 }
 el('presets').innerHTML=Object.entries(judgePresets).map(([id,p])=>
  `<button data-preset="${id}">${p.name}<span>目标 ${p.target}/150 · 实测支撑率 ≥${p.threshold}%</span></button>`).join('');
 el('steps').innerHTML=judgeSteps.map((name,i)=>`<button data-step="${i}">${name}</button>`).join('');
 for(const b of el('presets').children) b.onclick=()=>select(b.dataset.preset);
 for(const b of el('steps').children) b.onclick=()=>{step=+b.dataset.step;render()};
 el('prev').onclick=()=>{if(step>0){step--;render()}};
 el('next').onclick=()=>{if(step<4){step++;render()}};
 select('rookie115');
})();
