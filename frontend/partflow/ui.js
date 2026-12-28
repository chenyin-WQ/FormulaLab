initLabTheme();
const $=id=>document.getElementById(id);
const steps=['尺寸基线','DFM 自检','车间工序','公差配合','量具选型','FAI 签核'];
const fields={code:'件号',operator:'操作人',reviewer:'复核人',record:'实测记录号'};
const states={};
let id='upright',part,s,step=0;
function selectPart(key){
 id=key;
 part=parts[id];
 s=states[id]??={
  ...Object.fromEntries(part.sliders.map(([k,,value])=>[k,value])),
  fit:Object.keys(part.shafts)[0],hole:10,shaft:id==='tab'?-9:10,
  resolution:1,confirmed:false,reference:'',form:{}
 };
 show(0);
}
function links(list,route='instruments'){
 return list.map(([key,name])=>`<a href="/*MAIN*/#${route}/${key}" target="_blank" rel="noopener">${name} ↗</a>`).join('');
}
function references(){
 const data=readRelay(),hard=data.suspension||data.hard;
 const tags=[];
 for(const [name,v] of [['前环顶高',data.layout?.inputs?.ay],['主环顶高',data.layout?.inputs?.by],
  ['上内点高度',hard?.当前?.H??hard?.inputs?.H??hard?.静态?.H],['轮跳',hard?.当前?.travel??hard?.inputs?.travel]]){
  if(Number.isFinite(v))tags.push(name+' '+v+' mm');
 }
 if(data.layout||hard)return tags.join(' · ')||'上游草稿缺少可识别尺寸';
 return '';
}
function slider([key,title,,min,max,inc,unit='mm']){
 return `<label><output id="${key}Out"></output>${title}（${unit}）<input type="range" id="${key}" min="${min}" max="${max}" step="${inc}" value="${s[key]}"></label>`;
}
function show(index){
 step=index;
 $('cases').innerHTML=Object.keys(parts).map(k=>`<button data-case="${k}" ${id===k?'aria-current="true"':''}>${parts[k].title}</button>`).join('');
 $('steps').innerHTML=steps.map((name,i)=>`<button data-step="${i}" ${i===step?'aria-current="step"':''}>0${i+1} ${name}</button>`).join('');
 $('prev').hidden=!step;
 $('next').hidden=step===5;
 let controls='',intro='',sliders=[];
 if(step===0){
  sliders=part.sliders;
  intro=id==='upright'?'轴系载荷经轴承座传到悬架。检查薄壁和圆角，另行校核疲劳强度。':'悬架力经销孔传向车架焊缝。e 从孔中心量到折弯线，随板厚复查。';
  const ref=references();
  if(ref)controls=`<p>上游草稿 · ${ref}</p><button id="cite">引用参考尺寸</button>`;
 }else if(step===1){
  controls=`<button id="dfmFault" aria-pressed="${!!s.original}">${s.original?'恢复原参数':'切换典型违章反例'}</button><div id="rules"></div>`;
  intro='红色标出越线区域。返回尺寸基线可逐项修正。';
 }else if(step===2){
  intro=part.ops.map(([machine,name,guide,safety],i)=>`<section><b>0${i+1}　${name}</b><br>${links([[machine,'3D 机床']])}${links([[guide,'工艺指南 '+guide]],'machining')}<div class="fail">安全红线 · ${safety}</div></section>`).join('');
  controls=`<p>逐道核对设备、装夹与安全红线。</p><label><input type="checkbox" id="confirmOps" ${s.confirmed?'checked':''}> 已完成工序与安全核对</label>`;
 }else if(step===3){
  controls=`<label>配合轴 / 销<select id="fit">${Object.keys(part.shafts).map(k=>`<option value="${k}" ${k===s.fit?'selected':''}>${k} · ${k==='k6'?'过渡配合':'间隙配合'}</option>`).join('')}</select></label>`;
  sliders=[['hole','实测孔偏差',0,-10,38,1,'μm'],['shaft','实测轴偏差',0,-35,30,1,'μm']];
  intro='纵线标记实测偏差。孔偏差减轴偏差，正值为间隙，负值为过盈。';
 }else if(step===4){
  controls=`<label>孔径定量测量<select id="resolution"><option value="1">内径比较仪 · 0.001 mm</option><option value="20">游标卡尺 · 0.02 mm</option></select></label>${links(part.gauges)}`;
  intro='两条标尺按相同格宽展开。20 °C 均温后，用环规校零，多截面扫测。分辨力只作初筛，还需核对量程、示值误差和不确定度。'+(id==='tab'?'通止规仅判极限，不能提供偏差读数。':'跳动与平面度分开检验。');
 }else{
  controls=Object.entries(fields).map(([k,title])=>`<label>${title}<input type="text" id="${k}" maxlength="48" autocomplete="off"></label>`).join('')+
   '<small>每项 1–48 字，仅限中文、英文字母、数字、下划线和短横线。</small><p id="note" role="status"></p><div class="actions"><button id="sign">签核</button><button id="json">导出 JSON</button><button id="csv">导出 CSV</button></div>';
 }
 $('work').innerHTML=`<article><h2>0${step+1} / ${steps[step]}　·　${part.feature} Ø${part.diameter} H7</h2><div id="diagram"></div><div>${intro}</div><div id="summary"></div></article>
 <aside>${controls}${sliders.map(slider).join('')}<div class="stat" id="status" aria-live="polite"></div></aside>`;
 for(const [key] of sliders){
  $(key).oninput=()=>{
   s[key]=+$(key).value;
   if(!step){s.original=null;s.confirmed=false}
   update();
  };
 }
 if($('cite'))$('cite').onclick=()=>{s.reference=references();update()};
 if(step===1)$('dfmFault').onclick=()=>{
  if(s.original){Object.assign(s,s.original);s.original=null}
  else{
   s.original=Object.fromEntries(part.sliders.map(([k])=>[k,s[k]]));
   Object.assign(s,part.fault);
   if(id==='tab')s.edge=+(1.2*s.t).toFixed(2);
  }
  s.confirmed=false;
  show(1);
 };
 if(step===2)$('confirmOps').onchange=e=>{s.confirmed=e.target.checked;update()};
 if(step===3)$('fit').onchange=e=>{
  s.fit=e.target.value;
  const [a,b]=part.shafts[s.fit];
  $('shaft').value=s.shaft=(a+b)/2;
  update();
 };
 if(step===4){
  $('resolution').value=s.resolution;
  $('resolution').onchange=e=>{s.resolution=+e.target.value;update()};
 }
 if(step===5){
  for(const k in fields){
   $(k).value=s.form[k]||'';
   $(k).oninput=()=>{s.form[k]=$(k).value;update()};
  }
  for(const type of ['sign','json','csv'])$(type).onclick=()=>sign(type);
 }
 update();
}
function badge(ok,msg){
 return `<b class="${ok?'ok':'fail'}">${msg||(ok?'通过':'红线')}</b>`;
}
function update(){
 const r=inspect(part,s);
 for(const el of $('work').querySelectorAll('input[type=range]'))$(el.id+'Out').textContent=s[el.id];
 if(step!==2&&step!==5)$('diagram').innerHTML=drawing(part,s,r,step);
 const issues=part.rules.map(([title,,why],i)=>`<section>${badge(r.checks[i])}　${title}${r.checks[i]?'':'<br>'+why}</section>`);
 const fit=`理论范围 ${r.min} ～ ${r.max} μm · 实际${r.clearance<0?'过盈':'间隙'} ${Math.abs(r.clearance)} μm`;
 const gauge=`10:1 初筛 · ${part.T} ÷ 10 = ${r.threshold} μm`;
 let detail='';
 if(step===0||step===1){
  if(step===1)$('rules').innerHTML=issues.join('');
  else detail=issues.filter((_,i)=>!r.checks[i]).join('');
  $('summary').textContent=(id==='tab'?`e = ${s.edge} mm（${(s.edge/s.t).toFixed(2)}t） · 焊口 ${s.gap} mm`:`壁厚 ${s.wall} mm · R ${s.radius} mm`)+(s.reference?' ｜ 参考 · '+s.reference:'');
 }else if(step===2)detail=s.confirmed?'已核对':'待核对';
 else if(step===3)detail=fit+'<br>'+r.verdict;
 else if(step===4)detail=gauge+'<br>'+(s.resolution===20?'高风险 · 卡尺刻度太粗':'1 μm 满足分辨力要求');
 else{
  $('summary').innerHTML=r.stages.map((ok,i)=>`<section>${badge(ok,ok?'通过':'待处理')}　${steps[i]}<br>${[
   part.sliders.map(([k,title,,,,,unit])=>title+' '+s[k]+' '+(unit||'mm')).join(' · '),
   r.checks.filter(Boolean).length+' / 4 项通过',s.confirmed?'安全已核对':'请核对安全红线',
   s.fit+' · '+fit+' · '+r.verdict,gauge+' · 已选 '+s.resolution+' μm'
  ][i]}</section>`).join('')+s.reference;
  const invalid=Object.keys(fields).filter(k=>!validCode(s.form[k]));
  for(const k in fields)$(k).setAttribute('aria-invalid',invalid.includes(k));
  $('note').textContent=invalid.length?'请填写或修正'+invalid.map(k=>fields[k]).join('、'):'';
  $('sign').disabled=$('json').disabled=$('csv').disabled=!!invalid.length||!r.stages.every(Boolean);
  $('status').innerHTML=badge(!$('sign').disabled,$('sign').disabled?'待补齐记录或处理前关问题':'可签核 · 导出时同步签核');
  return;
 }
 $('status').innerHTML=badge(r.stages[step],step===2&&!s.confirmed?'待确认':'')+' '+detail;
}
function sign(type){
 const r=inspect(part,s);
 if(!r.stages.every(Boolean)||!Object.keys(fields).every(k=>validCode(s.form[k])))return;
 const report={version:'FormulaLab v50 教学签核',part:id,...s.form,reference:s.reference,
  ...Object.fromEntries(part.sliders.map(([k,,,,,,unit])=>[k+'_'+(unit||'mm'),s[k]])),
  diameter_mm:part.diameter,fit:'H7/'+s.fit,hole_um:s.hole,shaft_um:s.shaft,clearance_um:r.clearance,
  min_um:r.min,max_um:r.max,resolution_um:s.resolution,threshold_um:r.threshold,
  ...Object.fromEntries(steps.slice(0,5).map((name,i)=>[name,r.stages[i]])),signedAt:new Date().toISOString()};
 saveRelay('partflow',report);
 $('note').textContent=readRelay().partflow?.signedAt===report.signedAt?'已签核并保存摘要':'已签核，本地存储不可用，请导出留存';
 if(type==='sign')return;
 const csv=type==='csv';
 const row=values=>values.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',');
 const data=csv?'\ufeff'+row(Object.keys(report))+'\r\n'+row(Object.values(report)):JSON.stringify(report,null,2);
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:csv?'text/csv;charset=utf-8':'application/json'}));
 a.download='FAI-'+s.form.code+'.'+type;
 a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
$('cases').onclick=e=>{if(e.target.dataset.case)selectPart(e.target.dataset.case)};
$('steps').onclick=e=>{if(e.target.dataset.step)show(+e.target.dataset.step)};
$('prev').onclick=()=>show(step-1);
$('next').onclick=()=>show(step+1);
selectPart(id);
