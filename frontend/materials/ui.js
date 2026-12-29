initLabTheme();
const baseHref=document.querySelector('header a')?.getAttribute('href') || 'index.html';
const byId=id=>document.getElementById(id);
const cards=byId('cards'),tabs=byId('tabs'),search=byId('search');
let active='tubing',calculation=null;
function addElement(parent,tag,text,cls){
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.append(el);
 return el;
}
function highlight(parent,text){
 let start=0;
 for(const match of text.matchAll(/必须|禁止|不得|不能|不允许|至少|不小于|不超过|[≥≤<>]?\d+(?:\.\d+)?\s*(?:mm[²⁴]?|MPa|GPa|kN|°C|%|J)?/g)){
  parent.append(document.createTextNode(text.slice(start,match.index)));
  addElement(parent,'mark',match[0],/\d/.test(match[0])?'hl-num':'hl-must');
  start=match.index+match[0].length;
 }
 parent.append(document.createTextNode(text.slice(start)));
}
function sectionCheck(D,t){
 const d=D-2*t,A=Math.PI*(D**2-d**2)/4,I=Math.PI*(D**4-d**4)/64;
 if(!(t>0&&d>0&&A>0&&I>0&&Number.isFinite(I)))return null;
 const grades=materialGrades.map(([name,minD,minT,minI,minA])=>({
  name,pass:D>=minD&&t>=minT&&I>=minI&&A>=minA
 }));
 return {D,t,d,A,I,grades};
}
function updateTube(){
 const c=calculation=sectionCheck(byId('D').valueAsNumber,byId('t').valueAsNumber);
 byId('result').textContent=c?'内径 '+c.d.toFixed(3)+' mm · A '+c.A.toFixed(3)+' mm² · I '+c.I.toFixed(3)+' mm⁴':'请输入有效尺寸，须满足 D > 2t > 0。';
 byId('rounding').hidden=!(c?.D===25.4&&c.t===1.6);
 const bore=byId('bore');
 bore.ownerSVGElement.style.visibility=c?'visible':'hidden';
 if(c)bore.setAttribute('r',84*c.d/c.D);
 byId('grades').replaceChildren();
 materialGrades.forEach((row,i)=>{
  const tr=addElement(byId('grades'),'tr','');
  for(const value of row)addElement(tr,'td',value);
  const pass=c?.grades[i].pass;
  addElement(tr,'td',c?(pass?'PASS':'FAIL'):'—',c?(pass?'pass':'fail'):'');
 });
}
function mountTube(){
 for(const size of ['25.4×2.4','25.4×1.6','25.4×1.2','35.0×1.2','25.4×2.0','25.4×1.25']){
  addElement(byId('presets'),'button',size).onclick=()=>{
   [byId('D').value,byId('t').value]=size.split('×');
   updateTube();
  };
 }
 byId('D').oninput=byId('t').oninput=updateTube;
 updateTube();
}
const entries=materialItems.map(([tab,ch,rule,title,summary,metrics,template])=>{
 const card=addElement(cards,'article','');
 addElement(card,'a','精读卡片 ↗').href=baseHref+'#exam/'+ch+'/'+rule;
 addElement(card,'small',rule+' · '+materialTabs[tab]);
 addElement(card,'h2',title);
 addElement(card,'p',summary);
 const badges=addElement(card,'div','','metrics');
 for(const label of metrics.split('|'))addElement(badges,'span',label);
 if(template)card.append(byId(template).content.cloneNode(true));
 const panel=addElement(card,'details','');
 addElement(panel,'summary','查看规则原文');
 const raw=materialsRawClauses[rule];
 panel.ontoggle=()=>{
  if(!panel.open||panel.childElementCount>1)return;
  for(const {id,page,text} of raw){
   const p=addElement(panel,'p','','raw');
   addElement(p,'strong',id+' · PDF '+page+' 页\n');
   highlight(p,text);
  }
 };
 const index=[card.textContent,template==='tube'?materialGrades.flat().join(' '):'',...raw.map(x=>x.id+' '+x.text)].join(' ').toLowerCase();
 return {tab,card,index,item:{tab,ch,rule,title,summary,metrics:metrics.split('|')}};
});
mountTube();
function showMaterials(){
 const q=search.value.trim().toLowerCase();
 let count=0;
 for(const e of entries){
  e.card.hidden=q?!e.index.includes(q):e.tab!==active;
  if(!e.card.hidden)count++;
 }
 for(const b of tabs.children){
  const selected=b.id===active;
  b.setAttribute('aria-selected',selected);
  b.tabIndex=selected?0:-1;
 }
 cards.setAttribute('aria-labelledby',q?'status':active);
 byId('status').textContent=(q?'全部模块 · ':'')+count+' 项'+(count?'':'，请更换关键词');
}
for(const [id,title] of Object.entries(materialTabs)){
 const button=addElement(tabs,'button',title);
 button.id=id;
 button.setAttribute('role','tab');
 button.setAttribute('aria-controls','cards');
 button.onclick=()=>{active=id;search.value='';showMaterials()};
 button.onkeydown=e=>{
  const list=[...tabs.children],i=list.indexOf(button),n=list.length;
  const next={ArrowLeft:(i+n-1)%n,ArrowRight:(i+1)%n,Home:0,End:n-1}[e.key];
  if(next===undefined)return;
  e.preventDefault();list[next].click();list[next].focus();
 };
}
search.oninput=showMaterials;
showMaterials();
byId('save').onclick=()=>{
 const report={year:2026,units:{D:'mm',t:'mm',d:'mm',A:'mm²',I:'mm⁴'},calculation,
  limits:materialGrades,items:entries.map(e=>e.item)};
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
 link.download='材料核查-2026.json';
 document.body.append(link);
 link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
