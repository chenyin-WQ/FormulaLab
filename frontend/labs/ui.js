initLabTheme();
const byId=id=>document.getElementById(id);
const filters=byId('filters');
let selected='全部',doneOnly=false,snapshot;

function element(tag,text,className){
 const node=document.createElement(tag);
 node.textContent=text;
 if(className)node.className=className;
 return node;
}

function collect(){
 const relay=readRelay()||{},items=[];
 const domains=labGroups.map((group,i)=>{
  const name=labDomains[i];
  let completed=0,total=0;
  for(const [id,label,keywords,key=id] of group){
   const value=key && relay[key];
   const report=value && typeof value==='object' && !Array.isArray(value) && Object.keys(value).length ? value : null;
   if(key)total++;
   if(report)completed++;
   items.push({id,label,keywords,href:id+'.html',relayKey:key,domain:name,report});
  }
  return {name,completed,total};
 });
 return {completed:domains.reduce((n,d)=>n+d.completed,0),total:domains.reduce((n,d)=>n+d.total,0),domains,items};
}
function drawChart({completed,total,domains}){
 function svgNode(tag,attrs){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
  return node;
 }
 const percent=Math.round(100*completed/total)+'%';
 const svg=svgNode('svg',{viewBox:'0 0 860 220',role:'img',
  'aria-label':'整车记录率 '+percent+'，'+domains.map(d=>d.name+' '+d.completed+'/'+d.total).join('，')});
 function label(x,y,text,anchor='middle',style=''){
  const node=svgNode('text',{x,y,'text-anchor':anchor,class:style});
  node.textContent=text;
  svg.append(node);
 }
 const ring={cx:110,cy:110,r:86,fill:'none','stroke-width':16};
 svg.append(svgNode('circle',{...ring,stroke:'var(--line)'}),
  svgNode('circle',{...ring,stroke:'var(--act)',pathLength:total,
   'stroke-dasharray':completed+' '+total,transform:'rotate(-90 110 110)'}));
 label(110,78,'整车记录率');
 label(110,121,percent,'middle','percent');
 label(110,154,completed+' / '+total);
 domains.forEach((domain,i)=>{
  const y=35+i*50;
  label(262,y+6,domain.name,'start');
  const bar={x:366,y:y-8,height:16,rx:4};
  svg.append(svgNode('rect',{...bar,width:370,fill:'var(--line)'}),
   svgNode('rect',{...bar,width:370*domain.completed/domain.total,fill:'var(--act)'}));
  label(796,y+6,domain.completed+' / '+domain.total);
 });
 byId('chart').replaceChildren(svg);
}

function renderCards(){
 const query=byId('search').value.trim().toLowerCase();
 const directory=byId('directory');
 directory.replaceChildren();
 let count=0;
 for(const {name,completed,total} of snapshot.domains){
  if(selected!=='全部' && selected!==name)continue;
  const cards=element('div','','cards');
  for(const {domain,label,href,keywords,relayKey,report} of snapshot.items){
   if(domain!==name || (doneOnly && !report))continue;
   if(![label,href,keywords,domain,relayKey||''].some(s=>s.toLowerCase().includes(query)))continue;
   const card=element('a','',report?'lab-card done':'lab-card');
   card.href=href;
   const status=element('span','','status');
   status.append(element('span',href),element('strong',report?'已记录':relayKey?'待记录':'导航'));
   card.append(element('b',label+' ↗'),status);
   if(typeof report?.code==='string')card.append(element('code',report.code));
   cards.append(card);
   count++;
  }
  if(cards.childElementCount)directory.append(element('h2',name+' · '+completed+' / '+total+' 已记录'),cards);
 }
 byId('matches').textContent=count?'显示 '+count+' / '+snapshot.items.length+' 个入口':'没有匹配的工坊，请调整关键词或筛选条件。';
 for(const button of filters.children){
  button.setAttribute('aria-pressed',button.textContent==='仅看已完成'?doneOnly:button.textContent===selected);
 }
}

function refresh(){
 snapshot=collect();
 byId('count').textContent='已记录 '+snapshot.completed+' / '+snapshot.total+' 项';
 drawChart(snapshot);
 renderCards();
}

for(const name of ['全部',...labDomains,'仅看已完成']){
 const button=element('button',name);
 button.onclick=()=>{
  if(name==='仅看已完成')doneOnly=!doneOnly;
  else{
   selected=name;
   if(name==='全部')doneOnly=false;
  }
  renderCards();
 };
 filters.append(button);
}
byId('search').oninput=renderCards;
byId('export').onclick=()=>{
 const bundle={schema:'FormulaLab/all-labs-bundle-v88',exportedAt:new Date().toISOString(),...collect()};
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'}));
 link.download='FORMULA-LAB-ALL-LABS-BUNDLE.json';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
window.addEventListener('storage',e=>{if(e.key===null||e.key===relayKey)refresh()});
window.addEventListener('pageshow',refresh);
refresh();