function drawPlate(p){
 const ns='http://www.w3.org/2000/svg';
 function node(tag,attrs,parent){
  const el=document.createElementNS(ns,tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 900 400',role:'img','stroke-linecap':'round',
  'aria-label':p.title+'，'+p.a+' 至 '+p.b+'，'+p.limit});
 const steel='var(--steel)',green='var(--good)',wash='var(--wash)';
 const red='var(--accent-text)',mist='var(--mist)',paper='var(--card)';
 const path=(d,stroke=steel,width=3,fill='none',dash='none',parent=svg)=>
  node('path',{d,stroke,fill,'stroke-width':width,'stroke-dasharray':dash,'stroke-linejoin':'round'},parent);
 const line=(points,...style)=>path('M'+points.join('L'),...style);
 const guide=d=>path(d,'var(--sub)',2,'none','9 6');
 const box=(x,y,width,height,fill=mist,stroke=steel)=>node('rect',{x,y,width,height,fill,stroke,'stroke-width':3},svg);
 const band=(x,y,w,h)=>box(x,y,w,h,wash,green);
 const ring=(cx,cy,r,fill=paper,stroke=steel,width=3)=>node('circle',{cx,cy,r,fill,stroke,'stroke-width':width},svg);
 function tube(d,w=18){
  path(d,steel,w);
  path(d,mist,w-4);
 }
 function label(x,y,str,anchor='middle',cls=''){
  node('text',{x,y,'text-anchor':anchor,class:cls},svg).textContent=str;
 }
 function arrow(x,y,angle,color){
  node('path',{d:'M0 0L-12 -5V5Z',transform:'translate('+x+' '+y+') rotate('+angle+')',fill:color},svg);
 }
 function measure(a,b,color=red){
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  line([a,b],color);
  if(Math.hypot(a[0]-b[0],a[1]-b[1])>48){
   arrow(...a,angle+180,color);
   arrow(...b,angle,color);
  }
 }
 // 直线尺寸可投影到引出线上。角度和独立检查点由各图单独画尺寸。
 function mark(a,b,wrong,projection){
  if(projection){
   line([a,projection[0]],red,1.8);
   line([b,projection[1]],red,1.8);
   measure(...projection);
  }else if(projection!==null)measure(a,b);
  const fault=node('g',{class:'fault'},svg);
  line(wrong,red,5,'none','12 7',fault);
  const [x,y]=wrong.at(-1);
  const cross='M'+(x-11)+' '+(y-11)+'l22 22m0 -22l-22 22';
  path(cross,paper,10,'none','none',fault);
  path(cross,red,5,'none','none',fault);
  for(const [cx,cy] of [a,b])node('circle',{cx,cy,r:8,class:'datum'},svg);
 }
 // 上栏标明两处基准，下栏保留给独立判据。
 function captions(left,right,limit){
  label(28,40,left,'start');
  label(872,40,right,'end');
  band(24,337,852,52);
  label(450,373,limit,'middle','limit');
 }
 function sandwich(x,y,w,h){
  box(x,y,w,h);
  band(x,y+8,w,h-16);
  for(let i=x+2;i+24<x+w;i+=24)path('M'+i+' '+(y+h-8)+'l12 '+(16-h)+' 12 '+(h-16),green,1.5);
 }
 captions('A  '+p.a,'B  '+p.b,p.limit);
 switch(p.id){
 case 'T4.31.1':
 case 'T4.31.1b': {
  const coverage=p.id==='T4.31.1',top=coverage?127:94;
  band(235,top,480,301-top);
  tube('M235 292V153Q235 72 307 72M715 292V71');
  sandwich(226,273,498,28);
  guide('M185 94H787M185 127H787');
  label(473,194,coverage?'两环间连续包覆':'侧壁 EI ≡ 2 根基准管');
  label(283,249,'前环');label(662,249,'主环');
  label(89,197,coverage?'≥290 mm':'345 mm');
  mark([235,301],[235,top],coverage?[[193,273],[193,127]]:[[193,301],[193,127]],[[158,301],[158,top]]);
  break;
 }
 case 'T4.31.1c':
  box(156,78,48,193);band(166,78,28,193);
  sandwich(156,271,586,46);
  path('M204 146H303M450 294V232',steel);
  label(321,155,'侧壁吸能 ≡ 2 根基准管','start');
  label(450,216,'底板 EI ≡ 1 根基准管');
  mark([450,294],[180,146],[[180,146],[180,294],[337,294]],null);
  break;
 case 'M6.1.1':
  ring(300,193,118,wash,green);
  guide('M300 68V319');
  tube('M435 306V83H772V306ZM435 306L772 83');
  label(506,135,'前隔板');label(706,278,'主环');
  label(300,155,'Φ254');
  mark([182,193],[418,193],[[418,193],[519,193]]);
  node('circle',{cx:401,cy:193,r:118,class:'fault',fill:'none',stroke:red,'stroke-width':4,'stroke-dasharray':'12 7'},svg);
  break;
 case 'M1.1.1':
  sandwich(95,159,710,42);
  for(const x of [205,695]){
   ring(x,220,19,mist);
   box(x-44,239,88,12);
  }
  path('M422 104V131A28 28 0 0 0 478 131V104Z',steel,3,mist);
  path('M450 67V98',green,5);arrow(450,100,90,green);
  label(577,111,'跨中压头');
  guide('M95 201V316M805 201V316');
  mark([205,220],[695,220],[[95,314],[805,314]],[[205,278],[695,278]]);
  break;
 case 'M1.1.1b':
  box(380,94,140,93);
  path('M450 65V133',green,6);arrow(450,140,90,green);
  label(270,140,'Φ25 mm');
  sandwich(120,187,660,52);
  box(135,239,218,58);box(547,239,218,58);
  guide('M380 187V260M520 187V260');
  label(682,144,'周向剪切');
  path('M610 151L520 207',steel,2);
  mark([380,187],[520,187],[[353,281],[547,281]]);
  break;
 case 'M2.1.1':
  band(50,125,210,84);label(155,177,'采用 M 章？');
  box(369,77,240,97);label(489,115,'前隔板 · 主环');label(489,153,'侧防撞等工况');
  band(710,83,148,85);label(784,135,'SRCF');
  box(369,232,240,74);label(489,278,'按 T 章核对');
  path('M260 144H365M609 125H706M260 190H310V269H365',green,4);
  for(const [x,y] of [[365,144],[706,125],[365,269]])arrow(x,y,0,green);
  label(309,118,'是');label(268,259,'否');
  label(783,275,'SES');
  mark([260,144],[710,125],[[657,125],[657,266],[733,266]],null);
  break;
 case 'T4.5.1':
  box(507,161,36,76);
  for(const [x,y] of [[219,161],[425,237]]){
   box(x,y-23,406,46);
   guide('M'+x+' '+y+'h406');
  }
  guide('M525 80V313M625 80V138M425 260V313');
  measure([525,109],[625,109],green);measure([425,288],[525,288],green);
  label(575,94,'50');label(475,324,'50');
  label(330,111,'203 mm');label(710,303,'203 mm');
  label(86,209,'38 mm');
  mark([458,161],[458,237],[[590,184],[590,214]],[[161,161],[161,237]]);
  break;
 }
 return svg;
}
