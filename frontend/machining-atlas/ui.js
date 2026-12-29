initLabTheme();
const byId=id=>document.getElementById(id);
const search=byId('search'),indexList=byId('index'),jump=byId('jump');
const readings=new Map();
let selected=plates[0],matches=plates,category=groups[0],wrong=false;
function checkReading(p,value){
 if(value===undefined)return {value:null,status:'未测',margin:null};
 if(!Number.isFinite(value)||(!p.signed&&value<0)||(p.positive&&value===0)||
    (['点','牙','处'].includes(p.unit)&&!Number.isSafeInteger(value))){
  return {value:null,status:'输入无效',margin:null};
 }
 const delta=Math.min(p.min===null?Infinity:value-p.min,p.max===null?Infinity:p.max-value);
 const pass=delta>=0;
 return {value,status:pass?'单项通过':'超限',margin:Number(delta.toPrecision(12))};
}

function showReading(suffix){
 const result=byId('result'+suffix);
 const metric=suffix?selected.extra:selected;
 const {status,margin}=checkReading(metric,readings.get(selected.id+suffix));
 result.className=status==='单项通过'?'ok':status==='未测'?'':'fail';
 result.textContent=status;
 if(margin!==null){
  result.textContent+=' · 余量 '+(margin>0?'+':'')+margin+' '+metric.unit;
 }
}

function showMode(){
 byId('mode').setAttribute('aria-pressed',String(wrong));
 byId('mode').textContent=wrong?'常见错误':'正确基准';
 byId('drawing').classList.toggle('wrong',wrong);
 byId('warning').hidden=!wrong;
}

function selectPlate(p){
 byId('card-link').href=document.querySelector('header a').getAttribute('href')+'#machining/'+p.guide;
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
 byId('warning').textContent='常见错误 · '+p.trap;
 byId('note').textContent=p.note;
 byId('refs').textContent=(matches.indexOf(p)+1)+' / '+matches.length+'　红点标基准 · 示意非等比';
 byId('extra').hidden=!p.extra;
 for(const suffix of p.extra?['','2']:['']){
  const metric=suffix?p.extra:p;
  byId('metric'+suffix).textContent=metric.metric;
  byId('unit'+suffix).textContent=metric.unit;
  const reading=readings.get(p.id+suffix);
  byId('value'+suffix).value=Number.isFinite(reading)?reading:'';
  showReading(suffix);
 }
}

function searchText(text){
 return text.toLowerCase().replace(/[～~–—−]/g,'-').replace(/\s+/g,'');
}
function filterPlates(){
 const words=search.value.trim().split(/\s+/).map(searchText);
 matches=plates.filter(p=>{
  if(category!==groups[0]&&category!==p.group)return false;
  const text=searchText(Object.values(p).join('|')+'|'+(p.extra?.metric||''));
  return words.every(word=>text.includes(word));
 });
 byId('count').textContent=matches.length+' / '+plates.length+' 图 · '+new Set(matches.map(p=>p.group)).size+' 类工艺';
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
for(const suffix of ['','2']){
 const input=byId('value'+suffix);
 input.oninput=()=>{
  if(!input.value&&!input.validity.badInput)readings.delete(selected.id+suffix);
  else readings.set(selected.id+suffix,input.valueAsNumber);
  showReading(suffix);
 };
}
byId('download').onclick=()=>{
 const items=plates.map(p=>({
  id:p.id,group:p.group,guide:p.guide,title:p.title,metric:p.metric,unit:p.unit,limit:p.limit,
  ...checkReading(p,readings.get(p.id)),
  extra:p.extra&&{...p.extra,...checkReading(p.extra,readings.get(p.id+'2'))}
 }));
 const audit={total:items.length,items};
 const url=URL.createObjectURL(new Blob([JSON.stringify(audit,null,2)],{type:'application/json'}));
 const link=document.createElement('a');
 link.href=url;
 link.download='MACHINING-GDT-AUDIT.json';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
showMode();
filterPlates();
