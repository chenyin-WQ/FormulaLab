initLabTheme();
(()=>{
 const key='fl_role_tracks_v1';
 const byId=id=>document.getElementById(id);
 const all=roleTracks.flatMap(track=>track.steps);
 const done=new Set();
 let active=roleTracks[0],quick=true;

 function storageWarning(){
  byId('status').textContent='无法保存到本机，请在离开前导出进度。';
 }
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  active=roleTracks.find(track=>track.name===saved?.role)||active;
  quick=saved?.quick!==false;
  for(const track of roleTracks){
   const links=saved?.completed?.[track.name];
   if(Array.isArray(links)){
    for(const step of track.steps)if(links.includes(step.href))done.add(step);
   }
  }
 }catch{storageWarning()}

 function snapshot(){
  const completed={};
  for(const track of roleTracks){
   completed[track.name]=track.steps.filter(step=>done.has(step)).map(step=>step.href);
  }
  return {version:1,role:active.name,quick,completed};
 }
 function persist(){
  try{
   localStorage.setItem(key,JSON.stringify(snapshot()));
   byId('status').textContent='进度已保存在本机浏览器中';
  }catch{storageWarning()}
 }
 function element(tag,text,className){
  const node=document.createElement(tag);
  if(text)node.textContent=text;
  if(className)node.className=className;
  return node;
 }
 function meter(host,name,steps){
  host.append(byId('meter').content.cloneNode(true));
  host.querySelector('b').textContent=name;
  const arc=host.querySelector('circle:last-child');
  return ()=>{
   const count=steps.filter(step=>done.has(step)).length;
   arc.setAttribute('stroke-dashoffset',100-count*100/steps.length);
   host.querySelector('.detail').textContent=count+' / '+steps.length+' 站';
  };
 }
 const meters=[meter(byId('overall'),'全部部门',all)];
 for(const track of roleTracks){
  const button=element('button','','track');
  byId('roles').append(button);
  meters.push(meter(button,track.name,track.steps));
  button.onclick=()=>{active=track;persist();render()};
 }
 function visibleSteps(){
  return active.steps.filter(step=>!quick||step.tier==='速通');
 }
 function update(){
  for(const refresh of meters)refresh();
  const steps=visibleSteps();
  const pending=steps.filter(step=>!done.has(step));
  const minutes=pending.reduce((sum,step)=>sum+step.minutes,0);
  byId('summary').textContent='已完成 '+(steps.length-pending.length)+' / '+steps.length+
   (minutes?' · 剩余约 '+minutes+' 分钟':quick?' · 速通完成，可切换完整进阶':' · 本部门已通关');
  byId('reset').disabled=!done.size;
 }
 function courseLink(href,text){
  const link=element('a',text+' ↗');
  link.href=href;
  link.target='_blank';
  link.rel='noopener';
  return link;
 }
 function render(){
  byId('role').textContent=active.name;
  Array.from(byId('roles').children).forEach((button,i)=>{
   button.setAttribute('aria-pressed',roleTracks[i]===active);
  });
  byId('quick').setAttribute('aria-pressed',quick);
  byId('full').setAttribute('aria-pressed',!quick);
  const list=byId('steps');
  list.replaceChildren();
  visibleSteps().forEach((step,index)=>{
   const row=element('li'),body=element('div');
   body.append(courseLink(step.href,step.title),element('span',step.goal,'goal'));
   const label=element('label'),box=element('input');
   box.type='checkbox';
   box.checked=done.has(step);
   box.setAttribute('aria-label','完成'+step.title);
   box.onchange=()=>{
    if(box.checked)done.add(step);
    else done.delete(step);
    persist();
    update();
   };
   label.append(box,'完成');
   row.append(element('b',String(index+1).padStart(2,'0'),'number'),body,
    element('span',step.tier+' · '+step.minutes+' 分钟','detail'),label);
   list.append(row);
  });
  update();
 }
 byId('quick').onclick=()=>{quick=true;persist();render()};
 byId('full').onclick=()=>{quick=false;persist();render()};
 byId('reset').onclick=()=>{
  if(!confirm('确定清空六个部门的全部 '+done.size+' 条完成记录吗？此操作无法撤销。'))return;
  done.clear();
  persist();
  render();
 };
 byId('save').onclick=()=>{
  const blob=new Blob([JSON.stringify(snapshot(),null,2)],{type:'application/json'});
  const link=element('a');
  link.href=URL.createObjectURL(blob);
  link.download='ROLE-TRACKS-PROGRESS.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 };
 render();
})();
