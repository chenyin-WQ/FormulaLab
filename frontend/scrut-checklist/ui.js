initLabTheme();
(()=>{
 const key='fl_scrut_audit_v1';
 const states=['未检','通过','待改','阻断'];
 const byId=id=>document.getElementById(id);
 function add(parent,tag,text='',cls=''){
  const el=document.createElement(tag);
  el.className=cls;
  el.textContent=text;
  parent.append(el);
  return el;
 }
 function warn(){
  byId('storage').hidden=true;
  byId('warning').hidden=false;
 }
 let saved={},filter='全部',timer;
 try{saved=JSON.parse(localStorage.getItem(key))||{}}catch{warn()}

 const filters=['全部','阻断','待改','未检','通过'].map(label=>{
  const button=add(byId('filters'),'button',label);
  button.onclick=()=>{
   filter=label;
   refresh();
  };
  return button;
 });
 const groups=scrutStations.map(({id,name,items},index)=>{
  const section=add(byId('stations'),'article');
  const heading=add(section,'div','','heading');
  const title=add(heading,'h2');
  add(title,'span','0'+(index+1)+' / ','num');
  title.append(name);
  const meter=add(heading,'div','','meter');
  const bar=add(meter,'progress');
  bar.max=items.length;
  bar.setAttribute('aria-label',name+'通过进度');
  const count=add(meter,'b');
  const rows=items.map(([code,severity,task])=>{
   const uid=id+'-'+code;
   const record=saved[uid];
   const row=add(section,'div','','item');
   add(row,'span',severity,severity==='红线'?'badge critical':'badge');
   add(row,'span',task,'task');
   const choice=add(row,'select');
   choice.setAttribute('aria-label',task+' 检查状态');
   for(const state of states)add(choice,'option',state).value=state;
   choice.value=states.includes(record?.status)?record.status:states[0];
   const note=add(row,'input');
   note.placeholder='备注（选填）';
   note.setAttribute('aria-label',task+' 备注');
   note.value=typeof record?.note==='string'?record.note:'';
   const paper=add(row,'span','','paper');
   choice.onchange=commit;
   note.oninput=()=>{
    persist();
    paper.textContent=printLine(choice,note);
   };
   note.onchange=refresh;
   return {uid,severity,task,row,choice,note,paper};
  });
  return {name,section,bar,count,rows};
 });
 const all=groups.flatMap(group=>group.rows);
 function printLine(choice,note){
  return choice.value+(note.value?' · '+note.value:'');
 }
 function refresh(){
  const query=byId('search').value.trim().toLowerCase();
  let passed=0,blocked=0,visible=0;
  for(const button of filters)button.setAttribute('aria-pressed',String(button.textContent===filter));
  for(const group of groups){
   let done=0,shown=0;
   for(const {row,choice,note,task,severity,paper} of group.rows){
    const state=choice.value;
    choice.dataset.state=state;
    paper.textContent=printLine(choice,note);
    if(state==='通过')done++;
    if(state==='阻断')blocked++;
    const match=[group.name,task,severity,note.value].join(' ').toLowerCase().includes(query);
    row.hidden=!match||(filter!=='全部'&&state!==filter);
    if(!row.hidden)shown++;
   }
   group.section.hidden=!shown;
   group.bar.value=done;
   group.count.textContent=done+' / '+group.rows.length+' 通过';
   passed+=done;
   visible+=shown;
  }
  byId('rate').textContent=Math.round(passed*100/all.length)+'%';
  byId('summary').textContent='通过 '+passed+' / '+all.length+'　阻断 '+blocked+' 项';
  byId('scope').textContent=visible?'显示 '+visible+' 项':'没有匹配项，请更换筛选条件或搜索词。';
 }
 function values({choice,note}){
  return {status:choice.value,note:note.value};
 }
 function persist(){
  try{
   localStorage.setItem(key,JSON.stringify(Object.fromEntries(all.map(item=>[item.uid,values(item)]))));
  }catch{warn()}
 }
 function commit(){
  persist();
  refresh();
 }
 byId('search').oninput=refresh;
 byId('print').onclick=()=>window.print();
 byId('save').onclick=()=>{
  const stations=groups.map(({name,rows})=>({
   name,items:rows.map(item=>({id:item.uid,task:item.task,severity:item.severity,...values(item)}))
  }));
  const json=JSON.stringify({createdAt:new Date().toISOString(),stations},null,2);
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([json],{type:'application/json'}));
  link.download='SCRUT-AUDIT-2026.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 };
 const reset=byId('reset');
 function cancelReset(){
  clearTimeout(timer);
  timer=null;
  reset.textContent='重置清单';
 }
 reset.onblur=cancelReset;
 reset.onclick=()=>{
  if(!timer){
   reset.textContent='再次点击清空全部状态和备注';
   timer=setTimeout(cancelReset,5000);
   return;
  }
  cancelReset();
  for(const {choice,note} of all){
   choice.value=states[0];
   note.value='';
  }
  filter='全部';
  byId('search').value='';
  commit();
 };
 refresh();
})();
