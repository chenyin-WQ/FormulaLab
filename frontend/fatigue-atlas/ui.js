initLabTheme();
const byId=id=>document.getElementById(id);
const search=byId('search'),indexList=byId('index'),jump=byId('jump');
const readings=new Map();
let selected=plates[0],matches=plates,category=groups[0],wrong=false;
function checkReading(p,value){
 if(value===undefined)return {value:null,status:'未测',margin:null};
 if(!Number.isFinite(value)||value<0||(p.integer&&!Number.isSafeInteger(value))||(p.positive&&value===0)){
  return {value:null,status:'输入无效',margin:null};
 }
 const delta=Math.min(p.min===null?Infinity:value-p.min,p.max===null?Infinity:p.max-value);
 const pass=delta>=0;
 return {value,status:pass?'符合本项':'超限',margin:Number(delta.toPrecision(12))};
}

function showReading(){
 const result=byId('result');

 const {status,margin}=checkReading(selected,readings.get(selected.id));
 result.className=status==='符合本项'?'ok':status==='未测'?'':'fail';
 result.textContent=status;
 if(margin!==null){
  result.textContent+=' · 余量 '+(margin>0?'+':'')+margin+' '+selected.unit;
 }
}

function showMode(){
 byId('mode').setAttribute('aria-pressed',String(wrong));
 byId('mode').textContent=wrong?'失效警示':'正确设计';
 byId('drawing').classList.toggle('wrong',wrong);
 byId('warning').hidden=!wrong;
}

function selectPlate(p){
 byId('card-link').href=new URL(p.guide+'.html',document.querySelector('header a').href).href;
 selected=p;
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
 byId('method').textContent='A '+p.a+' → B '+p.b+' · '+p.limit;
 byId('warning').textContent='失效警示 · '+p.trap;
 byId('note').textContent=p.note;
 byId('refs').textContent=(matches.indexOf(p)+1)+' / '+matches.length+'　红点标 A、B · 切换失效警示看虚线 · 示意非等比';
 byId('metric').textContent=p.metric;
 byId('unit').textContent=p.unit;
 const reading=readings.get(p.id);
 byId('value').value=Number.isFinite(reading)?reading:'';
 showReading();
}

function searchText(text){
 return text.toLowerCase().replace(/[～~–—−]/g,'-').replace(/\s+/g,'');
}
function filterPlates(){
 const words=search.value.trim().split(/\s+/).map(searchText);
 matches=plates.filter(p=>{
  if(category!==groups[0]&&category!==p.group)return false;
  const text=searchText(Object.values(p).join('|'));
  return words.every(word=>text.includes(word));
 });
 byId('count').textContent=matches.length+' / '+plates.length+' 图 · '+new Set(matches.map(p=>p.group)).size+' 类';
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
const input=byId('value');
input.oninput=()=>{
 if(!input.value&&!input.validity.badInput)readings.delete(selected.id);
 else readings.set(selected.id,input.valueAsNumber);
 showReading();
};
byId('download').onclick=()=>{
 const items=plates.map(p=>({
  id:p.id,group:p.group,guide:p.guide,title:p.title,metric:p.metric,unit:p.unit,limit:p.limit,
  ...checkReading(p,readings.get(p.id))
 }));
 const audit={total:items.length,items};
 const url=URL.createObjectURL(new Blob([JSON.stringify(audit,null,2)],{type:'application/json'}));
 const link=document.createElement('a');
 link.href=url;
 link.download='FATIGUE-FAILURE-AUDIT.json';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
showMode();
filterPlates();
