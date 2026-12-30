initLabTheme();
const byId=id=>document.getElementById(id);
const search=byId('search'),indexList=byId('index'),jump=byId('jump');
const records=plates.map(({id,title,group,note})=>({id,title,group,note,status:'待检查',memo:''}));
const checklist=byId('checklist');
records[records.length-1].checks=auditItems.map(item=>{
 const entry={item,checked:false};
 const label=document.createElement('label'),input=document.createElement('input');
 input.type='checkbox';
 input.onchange=()=>{entry.checked=input.checked};
 label.append(input,document.createTextNode(item));
 checklist.append(label);
 return entry;
});
let selected=plates[0],matches=plates,category=groups[0],wrong=false;
function showMode(){
 byId('mode').setAttribute('aria-pressed',String(wrong));
 byId('mode').textContent=wrong?'隐藏误判提示':'显示误判提示';
 byId('warning').hidden=!wrong;
}

function selectPlate(p){
 selected=p;
 checklist.hidden=p.id!=='D12';
 jump.value=p.id;
 for(const button of indexList.children){
  if(button.dataset.id===p.id){
   button.setAttribute('aria-current','true');
   const item=button.getBoundingClientRect(),list=indexList.getBoundingClientRect();
   if(item.bottom>list.bottom)indexList.scrollTop+=item.bottom-list.bottom;
   if(item.top<list.top)indexList.scrollTop-=list.top-item.top;
  }else button.removeAttribute('aria-current');
 }
 byId('code').textContent=p.id+'  /  '+p.group;
 byId('title').textContent=p.title;
 byId('drawing').replaceChildren(drawPlate(p));
 byId('drawing').scrollLeft=0;
 byId('note').textContent=p.note;
 byId('warning').textContent=p.trap;
 byId('refs').textContent=(matches.indexOf(p)+1)+' / '+matches.length+'　蓝 · 基准　绿 · 核对　红 · 风险';
 const record=records[plates.indexOf(p)];
 for(const key of ['status','memo']){
  const field=byId(key);
  field.value=record[key];
  field.oninput=()=>{record[key]=field.value};
 }
}

function searchText(text){
 return text.toLowerCase().replace(/[～~–—−]/g,'-').replace(/\s+/g,'');
}
const searchIndex=new Map(plates.map(p=>[p,searchText(Object.values(p).join('|')+'|'+drawPlate(p).textContent)]));
function filterPlates(){
 const words=search.value.trim().split(/\s+/).map(searchText);
 matches=plates.filter(p=>{
  if(category!==groups[0]&&category!==p.group)return false;
  const text=searchIndex.get(p);
  return words.every(word=>/^d\d{2}$/.test(word)?p.id.toLowerCase()===word:text.includes(word));
 });
 byId('count').textContent=matches.length+' / '+plates.length+' 图 · '+new Set(matches.map(p=>p.group)).size+' 章';
 for(const button of byId('filters').children)button.setAttribute('aria-pressed',String(button.textContent===category));
 byId('empty').hidden=!!matches.length;
 byId('sheet').parentElement.hidden=!matches.length;
 indexList.replaceChildren();
 jump.replaceChildren();
 for(const p of matches){
  const button=document.createElement('button'),code=document.createElement('b');
  button.dataset.id=p.id;

  code.textContent=p.id;
  button.append(code,document.createTextNode(p.title));
  button.onclick=()=>selectPlate(p);
  indexList.append(button);
  const option=document.createElement('option');
  option.value=p.id;
  option.textContent=p.id+' · '+p.title;
  jump.append(option);
 }
 if(matches.length)selectPlate(matches.includes(selected)?selected:matches[0]);
}

for(const name of groups){
 const button=document.createElement('button');
 button.textContent=name;
 button.onclick=()=>{category=name;filterPlates()};
 byId('filters').append(button);
}
search.oninput=filterPlates;
jump.onchange=()=>selectPlate(matches[jump.selectedIndex]);
for(const [id,step] of [['prev',-1],['next',1]]){
 byId(id).onclick=()=>selectPlate(matches[(matches.indexOf(selected)+step+matches.length)%matches.length]);
}
byId('mode').onclick=()=>{wrong=!wrong;showMode()};
byId('download').onclick=()=>{
 const audit={total:records.length,items:records,createdAt:new Date().toISOString()};
 const url=URL.createObjectURL(new Blob([JSON.stringify(audit,null,2)],{type:'application/json'}));
 const link=document.createElement('a');
 link.href=url;
 link.download='DESIGN-DEFENSE-AUDIT.json';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
showMode();
filterPlates();



