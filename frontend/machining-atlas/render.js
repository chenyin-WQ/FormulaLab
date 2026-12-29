function drawPlate(p){
 function node(tag,attrs,parent){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 900 400',role:'img','aria-label':p.title+'，'+p.limit,
  'stroke-linejoin':'round','stroke-linecap':'round'});
 const steel='var(--steel)',mist='var(--mist)',green='var(--good)',wash='var(--wash)',paper='var(--card)';
 const path=(d,fill='none',stroke=steel,width=3)=>node('path',{d,fill,stroke,'stroke-width':width},svg);
 const box=(x,y,w,h,fill=mist,stroke=steel)=>path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',fill,stroke);
 const disc=(cx,cy,r,fill=wash,stroke=green)=>node('circle',{cx,cy,r,fill,stroke,'stroke-width':3},svg);
 function label(x,y,text,cls=''){
  node('text',{x,y,class:cls,'text-anchor':'middle'},svg).textContent=text;
 }
 function arrow(x,y){
  path('M'+x+' '+y+'v50m-10 -12l10 12 10 -12','none',green,5);
 }
 let dots,fault;
 if(p.id.startsWith('FIT')){
  const y=n=>240-4*n;
  path('M80 240H820','none',steel,2).setAttribute('stroke-dasharray','12 7');
  box(155,y(21),230,84);
  box(515,y(p.hi),230,52,wash,green);
  label(270,120,'0 … +21 μm');
  const sign=n=>n>0?'+'+n:String(n);
  label(630,p.hi>20?205:121,sign(p.lo)+' … '+sign(p.hi)+' μm');
  label(80,222,'0');
  dots=[[385,240],[515,y(p.hi)]];
  fault='M515 '+({'g6':240,k6:268,p6:180}[p.shaft])+'h230v52H515Z';
 }else switch(p.id){
 case 'WELD-01':
  disc(450,240,94,mist,steel);
  disc(450,240,75,paper,steel);
  path('M370 82H530V177Q450 88 370 177Z',wash,green);
  path('M386 82V160M514 82V160','none',green);
  dots=[[425,149],[475,137]];
  fault='M370 178V146H530V178';
  break;
 case 'WELD-02':
  path('M105 95H337L435 245V284H105ZM795 95H563L465 245V284H795Z',mist);
  path('M337 95Q450 66 563 95L465 245V284Q450 306 435 284V245Z',wash,green);
  path('M382 164Q450 199 518 164');
  dots=[[382,164],[518,164]];
  fault='M420 291L450 227 480 291Z';
  break;
 case 'DFM-01':
  box(140,80,620,245);
  path('M205 118H575A125 125 0 0 1 700 243V285H205Z',paper);
  disc(575,243,78);
  for(let i=0;i<6;i++)path('M575 243q15 -45 0 -78','none',green).setAttribute('transform','rotate('+60*i+' 575 243)');
  path('M497 243H410M575 243L664 155');
  dots=[[497,243],[664,155]];
  fault='M575 118H700V243';
  break;
 case 'DFM-02':
  path('M215 88H320V263H580V88H685V315H215Z',mist);
  path('M320 111H580M331 102L320 111 331 120M569 102L580 111 569 120M405 88V263M396 99L405 88 414 99M396 252L405 263 414 252','none',green);
  label(490,148,'W');label(453,207,'H');
  path('M580 181H685');
  dots=[[580,181],[685,181]];
  fault='M320 263V298H658V88';
  break;
 case 'DFM-03':
  box(128,195,644,70);
  for(const x of [220,680]){
   box(x-42,265,84,48);box(x-80,166,160,29,wash,green);arrow(x,100);
  }
  box(396,81,108,110,wash,green);
  for(let i=0;i<4;i++)path('M396 '+(109+i*26)+'l108 -28','none',green);
  path('M104 313H796');
  dots=[[220,265],[680,265]];
  fault='M345 162H555V195H345ZM220 265Q450 339 680 265';
  break;
 case 'FAST-01':
  path('M180 127H390V281L450 320 510 281V127H720V335H180Z',mist);
  box(350,75,200,52,wash,green);
  box(390,127,120,132,wash,green);
  for(let y=133;y<=253;y+=15)path('M380 '+y+'l10 6 120 -9 10 6','none',green);
  path('M390 139H294V259H390');
  label(253,209,'L');
  dots=[[390,139],[390,259]];
  fault='M510 139H609V320H450';
  break;
 case 'FAST-02':
  box(183,121,534,62);box(183,183,534,62);
  box(410,108,80,226,wash,green);
  for(let y=253;y<334;y+=12)path('M404 '+y+'l92 -8','none',green);
  path('M360 121V88L381 73H519L540 88V121ZM360 245H540V279L525 300H375L360 279Z',mist);
  box(375,282,150,18,wash,green);
  arrow(300,70);arrow(600,70);
  dots=[[360,121],[540,245]];
  fault='M410 245V274H490V245';
  break;
 case 'CMM-01':
  path('M181 161L326 76H729L584 161Z',wash,green);
  path('M181 161H584V312H181ZM584 161L729 76V227L584 312Z',mist);
  for(const [x,y] of [[365,99],[524,140],[505,247],[655,198]])disc(x,y,9,steel,paper);
  label(452,129,'A');label(383,246,'B');label(677,161,'C');
  dots=[[290,140],[262,247]];
  fault='M244 140H559M395 130L415 150M415 130L395 150';
  break;
 case 'SURF-01':
  ['密封 0.8','配合 1.6','常规 3.2','粗铣 6.3'].forEach((name,i)=>{
   const x=32+i*213,h=[8,16,32,63][i];
   label(x+96,107,name);
   path('M'+x+' 213h192','none',steel,2);
   let d='M'+x+' 213';
   for(let j=0;j<6;j++)d+='l8 -'+h+' 16 '+2*h+' 8 -'+h;
   path(d,'none',green,4);
  });
  dots=[[40,205],[839,150]];
  fault='M759 150H856V276H791';
  break;
 }
 node('path',{class:'fault',d:fault,stroke:'var(--bad)','stroke-width':5,
  'stroke-dasharray':'12 8',fill:'none'},svg);
 dots.forEach(([cx,cy],i)=>{
  node('circle',{class:'datum',cx,cy,r:10},svg);
  label(i?665:235,45,(i?'B · ':'A · ')+[p.a,p.b][i]);
 });
 node('rect',{x:54,y:348,width:792,height:48,rx:10,fill:wash},svg);
 label(450,381,p.limit,'limit');
 return svg;
}
