let project=empty47(),slot=0,pending47=null,dirty=false,busy=false;
const links47={layout:'layout.html',wheel:'wheel.html',all:'handoff.html',brake:'/*MAIN*/#watch/41/check',hub:'/*MAIN*/#series/braking/4/check',hard:'suspension.html',roll:'suspension.html#roll'};
const text47=(id,s)=>$('#'+id).textContent=s;
const ruleURL='https://img.sae-china.org/web/2026/04/2026中国大学生方程式系列赛事规则（最终版）.pdf';
function analyse47({files:d,notes}){
 const {layout,wheel,all,brake,hub,hard,roll}=d,alerts=[],lines=[[],[],[],[]];
 const l=layout?.inputs||all?.layout,w=wheel?.inputs||all?.wheel,r=roll?.输入;
 const warn=s=>alerts.push(s);
 if(w&&r){
  for(const [ax,t,a] of [['后',w.tr,r.rear.track],['前',w.tf,r.front.track]]){
   if(t!==a)warn(`${ax}轮距不同：车轮 ${t} mm，选簧 ${a} mm。查同一载况图纸后重做车轮扫掠与两轴力矩分配。`);
   else lines[0].push(`${ax}轮距输入同为 ${t} mm，仅数值相同。`);
  }
 }
 if(w&&brake&&w.L!==1530)warn(`轴距假设不同：车轮 ${w.L} mm，制动示例固定 1530 mm。核对前后轴投影，按项目轴距与质心重新算轴荷，勿直接沿用管压。`);
 if(all){
  for(const k of ['layout','wheel'])if(d[k]&&(!all[k]||!same(all[k],d[k].inputs)))
   warn(`制造单中的${types47[k]}快照缺失或已变化。回制造页重新导入本轮结果，复查杆件后另存。`);
  const entries=Object.entries(all.records),flags=entries.filter(([id,x])=>rating(+id.slice(1)-1,x).flags.length);
  lines[1].push(`制造单含 ${entries.length} 根填写记录，其中 ${flags.length} 根带复核提示。资料齐全不代表实测已审。`);
  if(flags.length)warn('制造记录需复核：'+flags.map(([id])=>id).join('、')+'。回制造页逐杆核对。');
 }
 if(w){
  const q=upstream('wheel',w),bad=q.checks.filter(x=>!x[1]);
  lines[0].push(`${wheel?'车轮原文件':'制造单内车轮快照'}：轴距 ${w.L}、前后轮距 ${w.tf} / ${w.tr} mm。较小轮距占 ${fmt(100*q.ratio)}%。未解决：${bad.map(x=>x[0]).join('、')||'未见当前模型报错，仍需实车验证'}。`);
  if(q.margin<0)warn(`轮距比低于 T2.4.1 的 75%，还差 ${fmt(-q.margin)} mm。先核轮距与重心稳定性。`);
 }
 if(l){
  const q=upstream('layout',l),bad=q.checks.filter(x=>!x[1]);
  const id=mid(l.id-1),rec=all?.records[id]||{},rat=rating(l.id-1,rec);
  lines[0].push('总布置预筛待处理：'+(bad.map(x=>x[0]).join('、')||'另备实体模板与车手记录')+'。');
  lines[1].push(`${id} · ${parts[l.id-1][3]}，试选 Φ${l.D} × ${l.t} mm。${q.mat}。制造索引：${rat.status}。${rat.flags.join('、')}　${rec.D&&rec.t?'已填 D × t '+rec.D+' × '+rec.t+' mm，需核量具和公差。':'缺实测外径或壁厚。'}`);
 }
 if(brake){
  const a=brake.结果;
  lines[2].push('单轮目标 → 理论供给：'+a.wheels.map((x,i)=>`${i?'后':'前'} ${fmt(x.T)} → ${fmt(x.torque)} N·m`).join('，')+'。');
  a.wheels.forEach((x,i)=>{if(x.delta<0)warn(`${i?'后':'前'}轮供给比目标少 ${fmt(-x.delta)} N·m。先复查推力分配和踏板比，再用新制动文件重载轮边。`)});
 }
 if(hub){
  lines[2].push(`轮边：${hub.方案}，${hub.固定}。${hub.盖板} 支承反力不能当轴承寿命。`);
  if(!hub.制动)lines[2].push('没有制动来源，不能按相同轮端工况交接。');
  else if(!brake)lines[2].push('已有嵌套来源，请补独立制动文件核版。');
  else if(!same(brake,hub.制动.记录))warn('轮边加载的制动版本与本轮文件不同。重新选取制动 JSON 和前后轮，核对扭矩后再导出。');
  else lines[2].push(`嵌套制动数据一致。加载的是${hub.制动.车轮}轮目标，并非实测可达值。`);
 }
 if(hard){
  const p=hard.当前;
  lines[3].push(`硬点 H ${p.H} mm，P ${fmt(p.f*100,0)}%，轮跳 ${fmt(p.travel)} mm，局部 r ${fmt(p.ratio,4)}。仅前视投影。`);
  if(w&&!same(w.tf,2*hard.静态.W[0]))warn('车轮前轮距与硬点静态镜像宽度 1200 mm 不同。核车身中线与轮心面，再建三维坐标。');
 }
 if(roll){
  const p=roll.前轴硬点来源,a=hard?.当前;
  lines[3].push(`前轴 r ${fmt(r.front.ratio,4)}，后轴 r ${fmt(r.rear.ratio,4)}。${roll.结果.state}，只算弹性分配。`);
  if(!p)lines[3].push('前轴为手填比值，无法追溯硬点。');
  else if(a){
   if(!same([p.H,p.f,p.z,p.ratio],[a.H,a.f,a.travel,a.ratio]))warn(`选簧来源 H ${p.H} mm、P ${fmt(p.f*100,0)}%、轮跳 ${fmt(p.z)} mm，与硬点文件不一致。回硬点页确认工作点，点“用当前 r 试选前簧”再导出。`);
   else lines[3].push('前轴 r 来源与硬点的 H、P、轮跳相符，不证明实车运动比。');
  }
  if(roll.结果.state!=='接地假设内')warn('内轮达到或超出卸载边界。不能把临界轮载当作请求工况，需降加速度并核实实测行程。');
  if(!roll.结果.trackOK)warn('选簧模型的轮距也须回车轮页核查 75% 门槛。');
 }
 const items=subjects47.map(([name,k,j,task,basis],i)=>{
  const n=notes[i],missing=[...new Set([k,j,...(i===1?['wheel']:[])])].filter(x=>!d[x]).map(x=>types47[x]);
  const fromIndex=i===1&&all&&Object.values(all.records).some(x=>x.measure&&x.D&&x.t||x.fixture&&x.actual);
  const status=n.review?'已核对记录（团队自报）':n.record?'实测待核（团队自报）':fromIndex?'实测待核（制造单填报）':lines[i].length?'教学预检':'缺资料';
  return {name,status,basis,missing,observations:lines[i],task};
 });
 return {boundary:'各来源默认独立。未核同一车辆、工况和测量原件。复核单号仅是团队声明，不证明整车合规。',alerts,items};
}
function report47(p){
 return {schema:schema47,project:p,summary:analyse47(p)};
}
function draw47(){
 const {alerts,items}=analyse47(project);
 const box=$('#alerts');box.replaceChildren();
 for(const s of alerts.length?alerts:['暂无可报告的差异。资料不足或数值相同均不能确认同一车型。']){
  const p=document.createElement('p');p.textContent=s;box.append(p);
 }
 $('#labels').replaceChildren(...Object.keys(project.files).map(k=>{
  const span=document.createElement('span');span.textContent=types47[k];return span;
 }));
 if(!Object.keys(project.files).length)text47('labels','尚未载入资料。');
 const it=items[slot],n=project.notes[slot];
 $('nav').querySelectorAll('button').forEach((b,i)=>i===slot?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'));
 text47('topic',it.name+' · '+it.status);
 const [,a,b]=subjects47[slot];
 $('#sources').replaceChildren(...[a,b,...(slot===1?['wheel']:[])].map(k=>{
  const link=document.createElement('a');link.href=links47[k];link.target='_blank';link.rel='noopener';link.textContent=types47[k]+' ↗';return link;
 }));
 text47('why',it.observations.join(' ')||'先从原课导出本项教学记录。');
 text47('todo',(it.missing.length?'缺 '+it.missing.join('、')+'。':'课程文件已收集。')+' 下一步核对'+it.task+'。');
 $('#rule').href=ruleURL+'#page='+[23,29,61,25][slot];
 text47('basis',it.basis);
 text47('evidenceState',n.review?'仅引用团队复核单 '+n.review+'，差异仍须处理。':n.record?'已登记实测记录 '+n.record+'，缺独立复核。':it.status.includes('制造单填报')?'原制造单含尺寸记录，缺本轮独立复核。':'无本轮实测记录号。');
 for(const k of ['owner','record','reviewer','review'])$('#'+k).value=n[k];
 $('#code').value=project.code;
 dirty=false;text47('msg','');
}
function stage47(next,msg){
 pending47=next;$('#stage').hidden=!next;text47('notice',msg);
}
function prepare47(docs){
 check(!dirty&&docs.length>0&&docs.length<=7);
 if(docs.length===1&&docs[0].schema===schema47){
  const p=validate47(docs[0].project);check(same(docs[0],report47(p)));
  stage47(p,'续填将替换整张评审单，含已有证据编号。请先导出保留。');return;
 }
 const files={};
 for(const d of docs){const k=identify47(d);check(!Object.hasOwn(files,k));files[k]=d}
 const next=JSON.parse(JSON.stringify(project));next.files={...project.files,...files};
 const touched=Object.keys(files).filter(k=>!same(project.files[k],files[k]));
 const reset=[];
 for(const [i,deps] of [['layout','wheel','all'],['layout','wheel','all'],['brake','hub','wheel'],['hard','roll','wheel']].entries()){
  if(deps.some(k=>touched.includes(k))){
   const n=next.notes[i];if(n.record)reset.push(subjects47[i][0]);
   n.record=n.review=n.reviewer='';
  }
 }
 stage47(next,'已按原模型复算：'+Object.keys(files).map(k=>types47[k]).join('、')+'。同类替换，其他文件保留。'+(reset.length?'来源变化将清除以下项目的旧实测与签核引用，请先导出旧单：'+reset.join('、'):'不改变已有签核引用。'));
}
$('#files').onchange=async e=>{
 const list=[...e.target.files];e.target.value='';
 if(!list.length)return;
 stage47(null,'检查文件中…');
 if(dirty){stage47(null,'请先记录或放弃当前修改。');return}
 busy=true;$('#files').disabled=$('#demo').disabled=true;
 try{
  check(list.length<=7);
  const docs=[];
  for(const f of list){
   check(f.size<=2097152);const d=parse47(await f.text());
   check(f.size<=262144||d.schema===schema47);docs.push(d);
  }
  prepare47(docs);
 }catch{stage47(null,'拒绝载入。请用未改动的原始 JSON，检查版本、单位、数值与重复类型。原单未变。')}
 finally{busy=false;$('#files').disabled=$('#demo').disabled=false}
};
function relayDocs47(){
 const data=readRelay(),docs=[];
 for(const key of ['layout','wheel','all','hard','roll']){
  if(!Object.hasOwn(data,key))continue;
  try{
   const doc=parse47(JSON.stringify(data[key]));
   if(identify47(doc)===key)docs.push(doc);
  }catch{}
 }
 return docs;
}
watchRelay($('#syncRelay47'),relayDocs47,docs=>{
 if(busy)return;
 if(dirty)return stage47(null,'请先记录或放弃当前修改。');
 prepare47(docs);
});
$('#demo').onclick=()=>dirty?stage47(null,'请先记录或放弃当前修改。'):prepare47(demoDocs);
$('#apply').onclick=()=>{
 if(!pending47||dirty||busy)return;
 project=pending47;slot=0;stage47(null,'已载入，未认定同车。');draw47();
};
$('#cancel').onclick=()=>stage47(null,'已取消，原单未变。');
initLabTheme();
subjects47.forEach(([label],i)=>{
 const b=document.createElement('button');b.textContent=label;
 b.onclick=()=>{if(dirty)return text47('msg','请先记录或放弃本项修改。');slot=i;draw47()};
 $('nav').append(b);
});
$('#entry').oninput=()=>{
 dirty=true;stage47(null,'');text47('msg','尚未记录。若改项目版次，须另起空单。');
};
$('#undo').onclick=draw47;
$('#entry').onsubmit=e=>{
 e.preventDefault();
 if(busy||pending47)return text47('msg','请先确认或取消待载入文件。');
 const next=JSON.parse(JSON.stringify(project));
 next.code=$('#code').value.trim();
 if(project.code&&next.code!==project.code&&project.notes.some(n=>n.record))return text47('msg','已有证据绑定旧版次。请先导出，再刷新另起空单。');
 for(const k of Object.keys(next.notes[slot]))next.notes[slot][k]=$('#'+k).value.trim();
 try{
  const prev=project.notes[slot],n=next.notes[slot];
  if(prev.review&&(prev.record!==n.record||prev.owner!==n.owner)&&prev.review===n.review)throw Error();
  validate47(next);project=next;draw47();text47('msg','已记录本项，请导出留存。');
 }catch{text47('msg','未记录。实测须有项目、责任组和记录号。复核须另组与复核单号，换记录应清除旧签核。请勿填写路径或网址。')}
};
$('#save').onclick=()=>{
 if(dirty)return text47('msg','请先记录或放弃本项修改。');
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(report47(project),null,2)],{type:'application/json'}));
 a.download='设计评审与交接-待核.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2500);
};
draw47();

function initExtHub56(){
 const extLabs56=[
  ['partflow','⑥ 零件实战','partflow.html'],
  ['evpack','⑦ 电车三电','evpack.html'],
  ['aero','⑧ 空动套件','aero.html'],
  ['brake','⑨ 制动液压','brake.html'],
  ['powertrain','⑩ 动力冷却','powertrain.html'],
  ['testing','⑪ 赛道测试','testing.html'],
  ['static','⑫ 静态总分','static.html']
 ];
 const grid=$('#extHubGrid56'),exportButton=$('#extHubExport56');
 function safeText56(v){
  return typeof v==='string'?v.trim().slice(0,48):'';
 }
 function renderExtHub56(){
  const data=readRelay(),labs={};
  grid.replaceChildren();
  for(const [key,title,url] of extLabs56){
   const entry=data[key];
   const code=entry&&typeof entry==='object'&&safeText56(entry.code);
   const card=document.createElement('div');
   card.className=code?'ext-hub-card done':'ext-hub-card';
   if(code)labs[key]=entry;
   const link=document.createElement('a'),badge=document.createElement('span');
   link.href=url;
   link.textContent=title;
   badge.className='ext-hub-badge';
   badge.textContent=code?'已签核':'待签核';
   const detail=document.createElement('span');
   detail.textContent=code?'代号: '+code:'尚未在本机签核';
   card.append(link,badge,detail);
   const owner=safeText56(entry?.owner)||safeText56(entry?.operator);
   const reviewer=safeText56(entry?.reviewer);
   if(owner||reviewer){
    const people=document.createElement('span');
    people.textContent=`责任/复核: ${owner||'—'}/${reviewer||'—'}`;
    card.append(people);
   }
   grid.append(card);
  }
  const completed=Object.keys(labs).length,total=extLabs56.length;
  $('#extHubCount56').textContent=`${completed} / ${total} 已签核`;
  exportButton.disabled=completed===0;
  exportButton.onclick=()=>{
   const bundle={schema:'FormulaLab/precheck-bundle-v56',exportedAt:new Date().toISOString(),completed,total,labs};
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'}));
   a.download='VEHICLE-PRECHECK-BUNDLE.json';
   a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),2500);
  };
 }
 $('#extHubRefresh56').onclick=renderExtHub56;
 window.addEventListener('storage',e=>{if(e.key===null||e.key===relayKey)renderExtHub56()});
 renderExtHub56();
}
initExtHub56();

function initSpecHub67(){
 const labs=[
  ['composites','专项 01 复材夹层','composites.html'],
  ['electronics','专项 02 低压电控','electronics.html'],
  ['scrut','专项 03 车检记录','scrut.html'],
  ['workshop','专项 04 车间紧固','workshop.html'],
  ['autonomous','专项 05 无人驾驶','autonomous.html'],
  ['steering','专项 06 转向几何','steering.html'],
  ['iad','专项 07 缓冲防侵','iad.html']
 ];
 const grid=$('#specHubGrid67'),exportButton=$('#specHubExport67');
 function renderSpecHub67(){
  const data=readRelay(),specialized={};
  grid.replaceChildren();
  for(const [key,title,url] of labs){
   const entry=data[key],code=typeof entry?.code==='string'?entry.code.trim():'';
   if(code)specialized[key]=entry;
   const card=document.createElement('div'),link=document.createElement('a');
   card.className=code?'spec-hub-card done':'spec-hub-card';
   link.href=url;
   link.textContent=title;
   const badge=document.createElement('span'),detail=document.createElement('span');
   badge.className='ext-hub-badge';
   badge.textContent=code?'已签核':'待签核';
   detail.textContent=code?'代号: '+code.slice(0,48):'尚未在本机签核';
   card.append(link,badge,detail);
   grid.append(card);
  }
  const completed=Object.keys(specialized).length,total=labs.length;
  $('#specHubCount67').textContent=`${completed} / ${total} 已签核`;
  exportButton.disabled=completed===0;
  exportButton.onclick=()=>{
   const bundle={schema:'FormulaLab/specialized-bundle-v67',exportedAt:new Date().toISOString(),completed,total,specialized};
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'}));
   a.download='SPECIALIZED-PRECHECK-BUNDLE.json';
   a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),2500);
  };
 }
 $('#specHubRefresh67').onclick=renderSpecHub67;
 window.addEventListener('storage',e=>{if(e.key===null||e.key===relayKey)renderSpecHub67()});
 renderSpecHub67();
}
initSpecHub67();
