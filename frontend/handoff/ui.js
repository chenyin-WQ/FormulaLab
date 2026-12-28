let invalid=false,pending=null;
const classes=['教学','待实测','资料齐全','需复核'];
function list(){
 const k=$('#filter').value,ids=rows.map((_,i)=>i).filter(i=>{
  const [row,t]=parts[i];
  return k==='all'||(k==='unknown'&&t==null)||(k==='thin'&&row===2&&t===1.25)||(k==='na'&&!row)||k===String(row)||k===rating(i,state.records[mid(i)]||{}).status;
 });
 if(!ids.length){
  $('#member').innerHTML='<option>无匹配杆件</option>';$('#summary').textContent='无匹配，保留当前 '+mid(selected);
  $('#table').textContent='无匹配项';return;
 }
 const keep=ids.includes(selected);
 $('#member').innerHTML=(keep?'':'<option value="">请选择</option>')+ids.map(i=>`<option value="${i}">${mid(i)} · ${parts[i][3]}</option>`).join('');
 $('#member').value=keep?selected:'';
 $('#summary').textContent=ids.length+' 根 · 采样合计 '+fmt(ids.reduce((s,i)=>s+rows[i][0],0)/1000,3)+' m';
 $('#table').innerHTML='<table><tr><th>杆号</th><th>用途</th><th>采样 mm</th><th>弦长</th><th>教用 t</th><th>记录 t</th><th>实测 t</th><th>状态</th></tr>'+ids.map(i=>{
  const [l,c,t]=rows[i],r=state.records[mid(i)]||{};
  return `<tr class="${selected===i?'active':''}"><td><button data-pick="${i}">${mid(i)}</button></td><td>${parts[i][3]}</td><td>${fmt(l)}</td><td>${fmt(c)}</td><td>${t??'—'}</td><td>${parts[i][1]??'未知'}</td><td>${r.t??'—'}</td><td>${rating(i,r).status}</td></tr>`;
 }).join('')+'</table>';
 return ids;
}
function linkReport(){
 return ['layout','wheel'].map((n,i)=>{
  const p=state[n],label=i?'车轮':'布置';
  if(!p)return label+' · 未载入';
  const x=upstream(n,p),todo=x.checks.filter(a=>!a[1]).map(a=>a[0]);
  const data=i?'安装座 x '+p.station+' / y '+p.rail+'，限角 '+p.lock+'°。'+(p.rail<390?'对称内收后外宽减少 '+2*(390-p.rail)+' mm，复查前舱。':''):mid(p.id-1)+' 试选 Ø'+p.D+' × '+p.t+'，'+x.mat+'。';
  return label+' · '+data+(todo.length?'待回查 '+todo.join('、'):'示例检查项满足。');
 }).join('\n');
}
function draw(){
 const i=selected,r=current(),[l,c,t,ends]=rows[i],[row,record,,role]=parts[i],z=rating(i,r),cells=[];
 const add=(key,value)=>cells.push(`<div class="stat">${key}<b>${value}</b></div>`);
 let legend='',action='',mini='';
 if(step===0||step===5){
  legend=linkReport();
  if(step===0){
   add('所选中心线',fmt(l)+' mm');add('教用壁厚',t??'待定');add('记录壁厚',record??'未知');
   action='26 个精确重合端点簇只说明端点同坐标，不代表 26 处焊点。两处上侧连接为教学调整，不能据此确认真实接合。';
  }else{
   const counts=rows.map((_,j)=>rating(j,state.records[mid(j)]||{}).status);
   for(const s of classes)add(s,counts.filter(a=>a===s).length+' 根');
   action='当前杆 '+(z.missing.length?'待补 '+z.missing.map(k=>definitions[k][0]).join('、'):'规定字段已填，请人工核对原件。');
  }
 }else if(step===1){
  add('采样 − 弦长',fmt(l-c)+' mm');add('教学用途行',row??'待定');add('教用 / 记录 t',(t??'—')+' / '+(record??'未知'));
  const v=z.v||(t?section(25.4,t):null);
  if(v){
   add('A / mm²',fmt(v[2],3));add('I / mm⁴',fmt(v[3],3));
   const lim=bounds[row-1];
   legend=(z.v?'按实测输入计算。':'未取得完整实测，按 Ø25.4 与教用壁厚演示。')+(lim?'基准行 D / t / A / I 下限 '+lim.join(' / ')+'。':'用途待核。');
  }
  action=state.layout?.id===i+1?'总布置试选 Ø'+state.layout.D+' × '+state.layout.t+'，仅供对照。':'先核图号、用途和炉批。不能把教用壁厚当作实测。';
  mini='采样 '+fmt(l)+' · 弦 '+fmt(c);
 }else if(step===2){
  add('0° / 180° 的 s',fmt(saddle(0))+' / '+fmt(saddle(Math.PI)));add('实测切长',r.cut??'待测');
  add('脱胎偏差 mm',z.delta==null?'待测':fmt(z.delta,3));
  add('图纸对称公差',r.tol==null?'待录':'±'+r.tol);
  legend=ends.map(([start,n,pairs])=>(start?'A':'B')+' 端 · 簇 '+n+'，'+pairs.map(([id,a])=>id+' '+a+'°').join('、')).join('\n')||'未找到精确重合端点簇。';
  action='夹角取端点相邻采样段，未计杆中连接或近邻点。上图角度独立试设，不能推定哪根是主管。';
  if(z.delta!=null&&r.tol!=null)action=(z.outside?'超差，隔离并复查工装与测量基准。':'这一个距离在公差内，仍需检查其他硬点。')+action;
  mini='周向 '+demo.phase+'° · s '+fmt(saddle(rad(demo.phase)));
 }else if(step===3){
  const v=basis(r);
  materialKeys.forEach((k,j)=>add(['E · GPa','母材 Sy','母材 Su','焊点 Sy','焊点 Su'][j],v[j]+(r[k]==null?' · 暂示':' · 取低')));
  legend='强度单位 MPa。规则上限 200 / 305 / 365 / 180 / 300。';
  action=demo.stress>=v[1]?'假设应力达到或超过母材屈服输入。':demo.stress>=v[3]?'母材低于屈服输入，焊点已达到或超过。优先回查接头载荷和验证记录。':'两项均低于屈服输入，仍需核对真实载荷与制造质量。';
  mini='母材 '+fmt(demo.stress/v[1])+' · 焊点 '+fmt(demo.stress/v[3]);
 }else{
  add('基准样件',r.base??'待录');add('替代样件',r.alt??'待录');
  legend='横管相互错开，连接位置从两根管各自对应的近端量 50。试验数据不作自动判定。';
  action=r.route==='替代钢管物测'?'还需基准 '+Math.max(0,2-(r.base??0))+' 件、替代 '+Math.max(0,2-(r.alt??0))+' 件才到本组数量下限。数量不能替代失效曲线。':'仅在适用的替代钢管物测路径下准备本组样件，其他程序另核。';
 }
 $('svg').innerHTML=[frame,member,notch,strength,specimen,frame][step]();
 $('#fig').textContent=steps[step][3];$('#stats').innerHTML=cells.join('');
 $('#legend').textContent=legend;$('#action').textContent=action;$('#compact').textContent=mid(i)+' '+(mini||z.status);
 $('#status').textContent=mid(i)+' '+role+' · '+z.status+'。'+z.flags.join('。')+(z.missing.length?' 尚缺 '+z.missing.length+' 项。':' 仅检查字段。');
 $('#status').className=z.flags.length?'fail':'';
}
function show(n){
 step=n;
 const rulePage=document.getElementById('rulePage'),pageNumber=[29, 29, 31, 29, 31, 33][n];
 rulePage.hash='page='+pageNumber;
 rulePage.textContent=(n===2?'接头试件依据，鱼嘴为几何示例 · ':'')+'2026 中国赛最终版 · PDF '+pageNumber+' 页起 ↗（联网）';
 
 const [,title,why,,heading,keysHere,notes]=steps[n];
 $('nav').innerHTML=steps.map(([t],j)=>`<button data-go="${j}" ${n===j?'aria-current="step"':''}>${j+1} ${t}</button>`).join('');
 $('h1').textContent=mid(selected)+' · '+title;$('#why').textContent=why;$('h2').textContent=heading;$('#notes').textContent=notes;
 $('svg').setAttribute('aria-label',title);
 $('#controls').innerHTML=Object.entries(sliders[n]).map(([k,[t,min,max]])=>`<label>${t}<output>${demo[k]}</output><input id="${k}" type="range" min="${min}" max="${max}" value="${demo[k]}"></label>`).join('');
 $('#entry').innerHTML=keysHere.split(' ').filter(Boolean).map(k=>{
  const [name,lo,hi]=definitions[k];
  const el=k==='route'?`<select id="route"><option value="">待确认</option><option>${lo}</option><option>${hi}</option></select>`:`<input id="${k}" autocomplete="off" ${lo==null?'type="text" maxlength="48" placeholder="编号待填"':'type="number" min="'+lo+'" max="'+hi+'" step="'+(group.includes(k)?1:'any')+'" placeholder="待测"'}>`;
  return '<label>'+name+el+'</label>';
 }).join('');
 for(const e of $('#entry').querySelectorAll('input,select'))e.value=current()[e.id]??'';
 $('#related').innerHTML=lessons[n].map(([url,t])=>`<a href="/*MAIN*/#${url}" target="_blank" rel="noopener">${t} ↗</a>`).join(' ');
 $('#transfer').hidden=n!==0;$('#back').hidden=n===0;$('.next').hidden=n===5;
 $('#list').open=n===5;list();draw();
}
function updateRecord(){
 const r={...current()};
 try{
  for(const e of $('#entry').querySelectorAll('input,select')){
   check(e.validity.valid);
   if(!e.value)delete r[e.id];else r[e.id]=e.type==='number'?e.valueAsNumber:e.value;
  }
  validateRecord(r);
  if(Object.keys(r).length)state.records[mid(selected)]=r;else delete state.records[mid(selected)];
  invalid=false;$('#warning').textContent='';list();draw();
 }catch{
  invalid=true;$('#warning').textContent='未保存本次编辑。检查范围、壁厚小于半径、屈服不高于极限。编号限中英文数字开头，勿填路径或公式。';
 }
 for(const e of document.querySelectorAll('nav button,#member,#filter,#save,#csv,#back,.next'))e.disabled=invalid;
}
$('#entry').oninput=updateRecord;
$('#controls').oninput=({target:e})=>{demo[e.id]=e.valueAsNumber;e.previousElementSibling.value=demo[e.id];draw()};
$('#filter').onchange=()=>{const ids=list();if(ids){selected=ids[0];show(step)}};
$('#member').onchange=e=>{if(e.target.value!==''){selected=+e.target.value;show(step)}};
$('#theme').onchange=e=>document.body.className=e.target.value;
document.addEventListener('click',({target:e})=>{
 if(invalid)return;
 let n=e.dataset.go;
 if(e.dataset.pick!=null){selected=+e.dataset.pick;n=step||1}
 if(e.id==='back')n=step-1;
 if(e.classList.contains('next'))n=step+1;
 if(n!=null){show(+n);scrollTo(0,0)}
});
