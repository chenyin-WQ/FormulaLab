function initLabTheme(){
 const select=document.getElementById('theme');
 function preference(key){
  try{return JSON.parse(localStorage.getItem('flab2.'+key))}catch{return null}
 }
 function restore(){
  const dark=preference('theme')==='dark',blue=preference('accent')==='indigo';
  document.body.className=select.value=[dark&&'dark',blue&&'blue'].filter(Boolean).join(' ');
 }
 restore();
 window.addEventListener('storage',e=>{
  if(e.key===null||e.key==='flab2.theme'||e.key==='flab2.accent')restore();
 });
 select.onchange=()=>{
  document.body.className=select.value;
  try{
   localStorage.setItem('flab2.theme',JSON.stringify(select.value.includes('dark')?'dark':'light'));
   localStorage.setItem('flab2.accent',JSON.stringify(select.value.includes('blue')?'indigo':'cinnabar'));
  }catch{}
 };
}
const relayKey='fl_lab_relay_v1';
function readRelay(){
 try{
  const data=JSON.parse(localStorage.getItem(relayKey));
  if(data&&typeof data==='object'&&!Array.isArray(data))return data;
 }catch{}
 return {};
}
function saveRelay(key,report){
 try{
  const data=readRelay();
  // 重新插入，使最后一个键始终对应最近一次导出。
  delete data[key];
  data[key]=report;
  localStorage.setItem(relayKey,JSON.stringify(data));
 }catch{}
}
function watchRelay(button,collect,stageDraft){
 function refresh(){button.hidden=!collect().length}
 refresh();
 window.addEventListener('storage',e=>{if(e.key===null||e.key===relayKey)refresh()});
 button.onclick=()=>{
  const docs=collect();
  button.hidden=!docs.length;
  if(docs.length)stageDraft(docs);
 };
}
