initLabTheme();
const byId=id=>document.getElementById(id);
const search=byId('search'),indexList=byId('index'),jump=byId('jump'),field=byId('value');
const readings=new Map();
let selected=plates[0],matches=plates,category=groups[0],wrong=false;
let rawOpen = false;

function pdfHref(page){
 const rootLink=document.querySelector('header a');
 const isRoot=rootLink && rootLink.getAttribute('href') !== 'index.html';
 return (isRoot?'原始依据/2026赛事规则_答题版.pdf':'2026赛事规则_答题版.pdf')+'#page='+page;
}

const hlRe=/(必须|不得|禁止|不可|严禁)|(?:[≥≤<>±]|\d+(?:\.\d+)?(?:\s*[–~-]\s*\d+(?:\.\d+)?)?)\s*(?:ms|mL|L|cm|mm²|mm⁴|mm|cm²|m\/s²|m\/s|km\/h|kN|kW|kΩ|Ω\/V|VDC|VAC|MJ|kg|cc|dB\(C\)|Hz|%|°|s|min|bar|GPa|MPa|N|A|V|J|G|g)(?![A-Za-z])/g;
function appendHighlighted(parent,str){
 let start=0;
 for(const match of str.matchAll(hlRe)){
  const mark=document.createElement('mark');
  mark.className=match[1]?'hl-must':'hl-num';
  mark.textContent=match[0];
  parent.append(document.createTextNode(str.slice(start,match.index)),mark);
  start=match.index+match[0].length;
 }
 parent.append(document.createTextNode(str.slice(start)));
}

function renderRaw(p){
 const items=p.rules.flatMap(rule=>typeof sesAtlasRawClauses==='undefined'?[]:sesAtlasRawClauses[rule]||[]);
 const box=byId('raw-box');
 function add(parent,tag,className,text){
  const el=document.createElement(tag);
  if(className)el.className=className;
  if(text!==undefined)el.textContent=text;
  parent.append(el);
  return el;
 }
 box.replaceChildren();
 const head=add(box,'div','raw-head');
 add(head,'span','',p.rules.join(' / ')+' · 2026 赛事规则（答题版）原文摘录');
 add(head,'span','',items.length+' 条摘录');
 if(!items.length)add(box,'div','raw-text','暂无原文摘录，请查阅赛事规则答题版。');
 for(const item of items){
  const clause=add(box,'div','raw-clause');
  const meta=add(clause,'div','raw-meta');
  add(meta,'b','',item.id);
  const link=add(meta,'a','','PDF 第 '+item.page+' 页 ↗');
  link.href=pdfHref(item.page);
  link.target='_blank';
  link.rel='noopener';
  appendHighlighted(add(clause,'div','raw-text'),item.text);
 }
}

function checkReading(p,value){
 if(value===undefined)return {value:null,status:'未测',margin:null};
 if(!Number.isFinite(value)||value<0||(p.metric==='支承跨距'&&value===0)||
    (p.unit==='项'&&!Number.isSafeInteger(value))){
  return {value:null,status:'输入无效',margin:null};
 }
 if(p.min===null&&p.max===null)return {value,status:'已记录',margin:null};
 const delta=Math.min(p.min===null?Infinity:value-p.min,p.max===null?Infinity:p.max-value);
 const pass=p.strict?delta>0:delta>=0;
 return {value,status:pass?'通过':'红线',margin:Number(delta.toPrecision(12))};
}

function showReading(){
 const result=byId('result');
 const {status,margin}=checkReading(selected,readings.get(selected.id));
 result.className=status==='通过'?'ok':status==='未测'||status==='已记录'?'':'fail';
 result.textContent=status;
 if(margin!==null){
  result.textContent+=' · 余量 '+(margin>0?'+':'')+margin+' '+selected.unit;
 }
}

function showMode(){
 byId('mode').setAttribute('aria-pressed',String(wrong));
 byId('mode').textContent=wrong?'❌ 常见错误量法':'✅ 正确双基准点';
 byId('drawing').classList.toggle('wrong',wrong);
 byId('warning').hidden=!wrong;
}

function cardRoute(rule){return '#exam/'+(rule.startsWith('M')?'M':'TS')+'/'+rule}
function selectPlate(p){
 const cl=byId('card-link'),base=document.querySelector('header a')?.getAttribute('href')||'index.html';
 if(cl)cl.href=base+cardRoute(p.rule);
 const related=byId('related');
 related.hidden=p.rules.length===1;
 if(!related.hidden){
  related.href=base+cardRoute(p.rules[1]);
  related.textContent=p.rules[1]+' ↗';
 }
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
 byId('warning').textContent='误量示例 · '+p.trap;
 byId('note').textContent=p.note;
 byId('metric').textContent=p.metric;
 byId('unit').textContent=p.unit;
 byId('refs').textContent=(matches.indexOf(p)+1)+' / '+matches.length+'　'+p.refs;
 const reading=readings.get(p.id);
 field.value=Number.isFinite(reading)?reading:'';
 showReading();
 if(rawOpen)renderRaw(p);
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
 byId('count').textContent=matches.length+' / '+plates.length+' 图 · '+new Set(matches.flatMap(p=>p.rules)).size+' 组规则';
 for(const button of byId('filters').children)button.setAttribute('aria-pressed',String(button.textContent===category));
 byId('empty').hidden=!!matches.length;
 byId('sheet').parentElement.hidden=!matches.length;
 indexList.replaceChildren();
 jump.replaceChildren();
 for(const p of matches){
  const button=document.createElement('button'),code=document.createElement('b');
  button.dataset.id=p.id;
  button.dataset.rule=p.rule;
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
byId('raw-toggle').onclick=()=>{
 rawOpen=!rawOpen;
 const btn=byId('raw-toggle'),box=byId('raw-box');
 btn.setAttribute('aria-expanded',String(rawOpen));
 btn.textContent=rawOpen?'收起规则原文':'查看规则原文';
 box.hidden=!rawOpen;
 if(rawOpen)renderRaw(selected);
};
field.oninput=()=>{
 if(!field.value&&!field.validity.badInput)readings.delete(selected.id);
 else readings.set(selected.id,field.valueAsNumber);
 showReading();
};
byId('download').onclick=()=>{
 const items=plates.map(p=>({
  id:p.id,rule:p.rule,rules:p.rules,title:p.title,metric:p.metric,unit:p.unit,limit:p.limit,
  ...checkReading(p,readings.get(p.id))
 }));
 const audit={total:items.length,rules:new Set(items.flatMap(p=>p.rules)).size,items};
 const url=URL.createObjectURL(new Blob([JSON.stringify(audit,null,2)],{type:'application/json'}));
 const link=document.createElement('a');
 link.href=url;
 link.download='SES-RULES-AUDIT.json';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
};
showMode();
filterPlates();
