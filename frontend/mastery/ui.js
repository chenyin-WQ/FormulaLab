initLabTheme();
const byId=id=>document.getElementById(id);
const filters=byId('filters');
let selected='全部',snapshot;

function element(tag,text,className){
 const node=document.createElement(tag);
 node.textContent=text;
 if(className)node.className=className;
 return node;
}

function collect(){
 const relay=readRelay(),items=[];
 const domains=masteryItems.map((group,i)=>{
  const name=masteryDomains[i];
  let completed=0;
  for(const [id,label,href,key] of group){
   const value=relay[key];
   const report=value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length?value:null;
   if(report)completed++;
   items.push({id,label,href,relayKey:key,domain:name,report});
  }
  return {name,completed,total:group.length};
 });
 return {completed:domains.reduce((n,d)=>n+d.completed,0),total:items.length,domains,items};
}

function drawChart({completed,total,domains}){
 function svgNode(tag,attrs){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
  return node;
 }
 const percent=Math.round(100*completed/total)+'%';
 const svg=svgNode('svg',{viewBox:'0 0 860 280',role:'img',
  'aria-label':'整车记录率 '+percent+'，'+domains.map(d=>d.name+' '+d.completed+'/'+d.total).join('，')});
 function label(x,y,text,anchor='middle',style=''){
  const node=svgNode('text',{x,y,'text-anchor':anchor,class:style});
  node.textContent=text;
  svg.append(node);
 }
 const ring={cx:140,cy:140,r:98,fill:'none','stroke-width':16};
 svg.append(svgNode('circle',{...ring,stroke:'var(--line)'}),
  svgNode('circle',{...ring,stroke:'var(--act)',pathLength:total,
   'stroke-dasharray':completed+' '+total,transform:'rotate(-90 140 140)'}));
 label(140,112,'整车记录率');
 label(140,148,percent,'middle','percent');
 label(140,182,completed+' / '+total);
 domains.forEach((domain,i)=>{
  const y=50+i*60;
  label(298,y+6,domain.name,'start');
  const bar={x:400,y:y-8,height:16,rx:4};
  svg.append(svgNode('rect',{...bar,width:340,fill:'var(--line)'}),
   svgNode('rect',{...bar,width:340*domain.completed/domain.total,fill:'var(--act)'}));
  label(796,y+6,domain.completed+' / '+domain.total);
 });
 byId('chart').replaceChildren(svg);
}

function renderCards(){
 for(const button of filters.children)button.setAttribute('aria-pressed',button.textContent===selected);
 const matrix=byId('matrix');
 matrix.replaceChildren();
 for(const {domain,label,href,report} of snapshot.items){
  if(selected!=='全部'&&selected!==domain)continue;
  const card=element('a','',report?'mcard done':'mcard');
  card.href=href;
  const row=element('span','','row');
  row.append(element('span',domain),element('strong',report?'已记录':'待记录'));
  const code=typeof report?.code==='string'?Array.from(report.code).slice(0,28).join(''):'';
  card.append(row,element('b',label+' ↗'),element('code',code||'—'));
  matrix.append(card);
 }
}

function refresh(){
 snapshot=collect();
 byId('count').textContent=snapshot.completed+' / '+snapshot.total+' 已记录';
 byId('export').disabled=!snapshot.completed;
 drawChart(snapshot);
 renderCards();
}

for(const name of ['全部',...masteryDomains]){
 const button=element('button',name);
 button.onclick=()=>{selected=name;renderCards()};
 filters.append(button);
}
byId('refresh').onclick=refresh;
byId('export').onclick=()=>{
 refresh();
 if(!snapshot.completed)return;
 const bundle={schema:'FormulaLab/master-bundle-v74',exportedAt:new Date().toISOString(),...snapshot};
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob([JSON.stringify(bundle,null,2)],{type:'application/json'}));
 link.download='FORMULA-LAB-MASTER-BUNDLE.json';
 link.click();
 setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
window.addEventListener('storage',e=>{if(e.key===null||e.key===relayKey)refresh()});
refresh();
