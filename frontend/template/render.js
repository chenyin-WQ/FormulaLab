function renderStage(state){
 const s=state,egress=s.mode==='egress',internal=s.mode==='internal';
 const compact=window.matchMedia('(max-width: 700px)').matches;
 const color=name=>'var(--'+name+')';
 function make(tag,attrs,parent){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  if(parent)parent.append(el);
  return el;
 }
 const viewBox=egress ? (compact?'0 0 660 496':'0 0 960 360') : (compact?'0 0 490 864':'0 0 960 440');
 const svg=make('svg',{viewBox,
  role:'img','aria-label':TEMPLATE_MODES[s.mode].title+' · '+s.phaseLabel});
 let layer=svg;
 const draw=(tag,attrs)=>make(tag,attrs,layer);
 const stroke=(c,w,dash)=>({stroke:color(c),'stroke-width':w,'stroke-dasharray':dash||'none'});
 const line=(x1,y1,x2,y2,c='steel',w=2,dash)=>draw('line',{x1,y1,x2,y2,...stroke(c,w,dash)});
 const rect=(x,y,width,height,fill='card',c='line',r=6,w=1)=>draw('rect',{x,y,width,height,rx:r,fill:color(fill),...stroke(c,w)});
 const circle=(cx,cy,r,c)=>draw('circle',{cx,cy,r,fill:color(c)});
 const path=(d,c,w=2,fill,dash)=>draw('path',{d,fill:fill?color(fill):'none','stroke-linejoin':'round','stroke-linecap':'round',...stroke(c,w,dash)});
 function label(x,y,value,c='ink',anchor='start',cls=''){
  const larger=compact && egress && cls!=='clock'?';font-size:19px':'';
  const el=draw('text',{x,y,'text-anchor':anchor,style:'fill:'+color(c)+larger,class:cls});
  el.textContent=value;
 }
 function dimension(x1,y1,x2,y2,c='steel'){
  const vertical=x1===x2;
  line(x1,y1,x2,y2,c,1.6);
  for(const [x,y] of [[x1,y1],[x2,y2]])line(x-(vertical?5:0),y-(vertical?0:5),x+(vertical?5:0),y+(vertical?0:5),c,1.6);
 }
 function arrow(x1,y1,x2,y2,c){
  line(x1,y1,x2,y2,c,2.5);
  const angle=Math.atan2(y2-y1,x2-x1);
  for(const d of [-.5,.5])line(x2,y2,x2-8*Math.cos(angle+d),y2-8*Math.sin(angle+d),c,2.5);
 }
 function collision(cx,cy){
  draw('circle',{cx,cy,r:19,fill:'none',...stroke('bad',2,'4 4'),class:'halo',
   style:'animation-delay:-'+(s.t*6.5)+'s'});
  draw('circle',{cx,cy,r:11,fill:'none',...stroke('bad',3)});
  circle(cx,cy,4,'bad');
 }
 function panel(x,width,title,tag){
  layer=make('g',{transform:compact?'translate('+(x===14?0:14-x)+' '+(x===14?0:426)+')':'translate(0 0)'},svg);
  rect(x,14,width,412,'card','line',11);
  label(x+18,43,title);
  label(x+width-18,43,tag,'steel','end','small');
  line(x+16,58,x+width-16,58,'line',1);
 }
 const tone=s.status==='fail'?'bad':s.status==='pass'?'good':'steel';
 function opening(){
  panel(14,460,'俯视 · 六边开口板','车头 →');
  const rear=108-s.slide*.5,front=rear+300,wide=rear+50;
  // The waist narrows at the forward corners. All plan dimensions share 0.5 px/mm.
  for(const sign of [-1,1]){
   const y=h=>230+sign*h;
   const rail='M44 '+y(99)+' L101 '+y(149)+' H166 L368 '+y(113)+' L408 '+y(97)+' H445';
   path(rail,'steel',8);
   path(rail,'mist',3);
  }
  line(41,230,448,230,'line',1.5,'8 5');
  if(s.wrong)path('M'+rear+' 92.5h300v275h-300Z','bad',2,null,'6 5');
  const outline='M'+rear+' 142.5 L'+wide+' 92.5 L'+front+' 130 V330 L'+wide+' 367.5 L'+rear+' 317.5Z';
  path(outline,tone,2.5,s.wrong?'mist':'wash').setAttribute('fill-opacity','.78');
  dimension(rear,230,front,230);
  label(rear+150,223,'600 mm','steel','middle');
  dimension(wide,92.5,wide,367.5);
  label(wide,254,'550','ink','middle');
  label(rear-6,235,'350','ink','end');
  label(front+7,235,'400','ink');
  dimension(rear,111,wide,111);
  label(rear+25,103,'100','ink','middle','small');
  if(s.sideClear<0){
   collision(front,130);collision(front,330);
  }else if(s.slide>=68 && !s.wrong){
   for(const [a,b] of [[121,130],[330,339]])dimension(front,a,front,b,'good');
   label(front-14,166,'+18 mm','good','end','small');
  }
  label(34,405,s.wrong?'虚线矩形无效 · 必须保留六边轮廓':'后宽 350  ·  最大宽 550  ·  前宽 400 mm',s.wrong?'bad':'sub');
  panel(486,460,'侧视 · 水平竖直下放','车头朝右 →');
  const y=d=>112+d*1.06;
  const bottom=y(120),top=y(95),target=y(145),plate=y(s.depth);
  path('M540 140 L581 350 H864 L901 173 M581 350 L735 '+bottom+' L864 350','line',8);
  rect(542,top,351,bottom-top,'mist','steel',12,2);
  line(542,bottom,893,bottom,'steel',2);
  line(520,target,916,target,'good',2,'7 5');
  if(s.monocoque){
   // Broken scale below the upper tube keeps the two nearby datums distinguishable.
   line(525,y(150),903,y(150),'steel',1.8,'3 4');
   path('M535 287v89h365v-89','steel',4);
   dimension(562,y(150),562,376);
   path('M554 316l16 -6m-16 14l16 -6','steel');
   label(580,338,'舱底向上 320 mm','steel');
   label(889,366,'座舱最低点','steel','end','small');
  }
  const x=586-s.slide*.5;
  const board=rect(x,plate-4,300,8,s.wrong?'bad':'good',s.wrong?'bad':'good',2);
  board.setAttribute('transform','rotate('+s.tilt+' '+(x+150)+' '+plate+')');
  arrow(520,86,520,plate,tone);
  label(540,87,'下放 '+Math.round(s.depth)+' mm',tone);
  label(919,87,s.wrong?'倾斜 14°':'板面水平 · 0°',tone,'end');
  circle(866,bottom,5,'bad');
  path('M866 '+bottom+'L900 184H914','bad',1.5);
  label(916,174,'上杆最低点','bad','end');
  dimension(888,bottom,888,target,'good');
  label(914,306,'最低点以下 25 mm','good','end');
  if(s.wrong){
   circle(630,top,6,'bad');
   line(630,top,611,167,'bad');
   label(552,158,'误取管顶','bad');
   line(562,bottom,845,bottom,'bad',2,'6 5');
  }
  label(506,405,s.wrong?'管顶起量 · 少下放 25 mm':s.monocoque?'双基准均须满足 · 舱底段折断示意':'红点取下表面 · 绿虚线为下放目标',s.wrong?'bad':'sub');
 }
 function interior(){
  panel(14,446,'正视 · '+(s.reduced?'350×300':'350×350')+' 异形检测板',s.reduced?'−50 mm':'图 2.14');
  const k=.72,h=s.height,x=111,top=229-k*(h/2+s.raise);
  const roof=top-k*s.roofClear;
  for(const side of [x-12*k,x+362*k])line(side,105,side,369,'steel',5);
  rect(88,roof-9,298,9,'steel','steel',3);
  if(s.reduced){
   path('M111 103H363V355H111Z','steel',1.6,null,'4 6');
   label(237,88,'驱动器区 · 高度 −50 mm','warn','middle');
  }
  // Local coordinates are millimetres. Both semicircles cut inward.
  const shape='M50 0 H125 A50 50 0 0 0 225 0 H300 L350 50 V'+(h-50)+
   ' L300 '+h+' H225 a50 50 0 0 0 -100 0 H50 L0 '+(h-50)+' V50Z';
  const transform='translate('+x+' '+top+') scale('+k+')';
  path(shape,tone,3,'mist').setAttribute('transform',transform);
  const mid=top+k*h/2;
  rect(219,top+36,36,k*h-72,'wash','good',0,1.5);
  circle(237,mid,14,'steel');
  circle(237,mid,6,'card');
  label(267,mid+5,'转向柱','steel');
  label(237,mid+48,'中心带 50 mm','good','middle');
  label(237,top+57,'R50','steel','middle','small');
  dimension(78,top,78,top+k*h);
  label(65,mid+5,h+'','steel','end');
  dimension(x,384,x+350*k,384);
  label(237,405,'350 mm','steel','middle');
  label(440,405,'切角 50×50','sub','end','small');
  if(s.roofClear<0)collision(179,top);
  panel(472,474,'侧视 · 竖直水平前推','车头朝右 →');
  const pos=mm=>517+.46*mm;
  const plate=pos(s.push),pedal=pos(700),target=pos(600);
  const cy=230-.46*s.raise,half=h*.23;
  path('M497 311L563 331H896L928 152 M500 125H907','line',6);
  if(s.av){
   rect(pos(240),120,92,207,'wash','good',3);
   rect(pos(240),124,92,30,'mist','steel',2);
   label(pos(340),144,'驱动器','steel','middle','small');
   dimension(pos(240),105,pos(440),105,'good');
   label(pos(340),93,'200 mm','good','middle');
  }else if(s.scenario==='lift_fix'){
   path('M559 125H618L636.6 155H747','steel',6);
  }
  line(517,112,517,330,'steel',1.6,'5 5');
  path('M550 201L713 238','steel',7);
  path('M542 226L555 176','steel',7);
  label(492,87,'柱后起点','steel');
  label(925,87,'最前 · 未踩下','bad','end');
  line(target,116,target,332,'good',2,'6 4');
  path('M'+pedal+' 195v78l27 39','steel',8);
  circle(pedal,195,5,'bad');
  path('M839 195L873 151H917','bad',1.5);
  label(927,139,'踏板后端面','bad','end','small');
  if(s.wrong){
   path('M875 195l14 75 3 42','bad',4,null,'6 5');
   label(713,92,'误用踩下位置','bad','middle');
  }
  const board=rect(plate-1.61,cy-half,3.22,2*half,tone,tone,1,1.5);
  board.setAttribute('transform','rotate('+s.tilt+' '+plate+' '+cy+')');
  if(s.roofClear<0)collision(plate,cy-half);
  if(Math.abs(pedal-plate)>16){
   arrow(plate,350,pedal,350,tone);
   line(plate,cy+half,plate,355,tone,1,'3 4');
  }
  dimension(target,315,pedal,315,'good');
  label((target+pedal)/2,303,'100 mm','good','middle','small');
  label(492,380,'板厚 ≤7 mm','steel');
  label(925,380,'距踏板后端面 '+Math.round(s.pedalDistance)+' mm',tone,'end');
  label(492,406,s.wrong?'错误 · 斜插 13°，不得拆除座椅':s.reduced?'仅此区段允许减高 50 mm':'竖直插入 → 水平前推 · 允许上下移动',s.wrong?'bad':'sub');
 }
 function escape(){
  rect(14,14,compact?632:932,compact?468:332,'card','line',11);
  if(compact){
   label(34,59,'T5.8.1 · 侧向逃生','steel');
   label(324,59,s.phaseLabel,tone,'middle');
   label(620,64,s.tSec.toFixed(1)+' s',tone,'end','clock');
   line(30,83,630,83,'line',1);
   layer=make('g',{transform:'translate(0 85)'},svg);
  }else label(34,43,'侧视 · 从车辆一侧逃生');
  line(37,211,631,211,'steel',2);
  path('M72 189L47 97L106 91L149 157L349 163L404 114L522 141L571 191Z','steel',3,'mist');
  path('M98 108L149 178H358L410 120 M149 178L221 116L306 178','steel',5);
  for(const x of [96,466]){
   circle(x,180,30,'steel');circle(x,180,15,'card');circle(x,180,6,'steel');
  }
  path('M152 80Q342 -5 544 63','line',2,null,'6 5');
  const pose=s.pose;
  // Head, hip, knee, boot, hand and far boot positions at each milestone.
  const poses=[
   [183,78,209,165,294,131,367,165,275,102,355,170],
   [194,78,209,165,294,131,367,165,315,112,355,170],
   [203,79,209,165,294,131,367,165,222,149,355,170],
   [203,77,209,165,294,131,367,165,241,89,355,170],
   [380,42,351,105,402,83,449,138,420,116,319,136],
   [565,61,564,139,581,169,595,206,603,129,537,206]
  ];
  const idx=Math.floor(pose);
  const [hx,hy,bx,by,kx,ky,fx,fy,handX,handY,backX,backY]=poses[idx].map((v,j)=>v+(poses[Math.min(idx+1,5)][j]-v)*(pose-idx));
  const shoulderX=hx+(bx-hx)*.32,shoulderY=hy+26;
  path('M'+bx+' '+by+' L'+(kx-24)+' '+(ky+5)+' L'+backX+' '+backY+'h14','sub',10);
  path('M'+bx+' '+by+' L'+kx+' '+ky+' L'+fx+' '+fy+'h15','steel',10);
  line(bx,by,shoulderX,shoulderY,'steel',24);
  circle(hx,hy,19,'steel');
  path('M'+(hx+1)+' '+(hy-5)+'h16v10h-13Z','card',2,'card');
  if(pose<2)line(shoulderX-8,shoulderY,bx+10,by,'warn',5);
  const wheel=Math.min(1,Math.max(0,pose-2));
  if(pose<3.5)path('M'+(270-wheel*34)+' '+(122-wheel*13)+'l10 -40','ink',6);
  circle(315,112,7,pose>=1?'good':'bad');
  line(shoulderX,shoulderY+5,pose<2?271:handX-14,pose<2?119:handY+8,'sub',8);
  path('M'+shoulderX+' '+shoulderY+' L'+((shoulderX+handX)/2)+' '+(handY+14)+' L'+handX+' '+handY,'steel',9);
  circle(handX,handY,6,'act');
  if(compact)layer=make('g',{transform:'translate(0 119)'},svg);
  else{
   line(652,35,652,207,'line',1);
   label(797,63,'T5.8.1  /  逃生计时','steel','middle');
   label(797,124,s.tSec.toFixed(1)+' s',tone,'middle','clock');
   label(797,164,s.phaseLabel,tone,'middle');
   label(797,194,'双脚着地停表','sub','middle','small');
  }
  const at=sec=>80+sec*(compact?86:135);
  line(80,276,at(6),276,'line',9);
  line(80,276,at(s.tSec),276,tone,9);
  line(at(5),compact?224:226,at(5),compact?304:326,'bad',2.5,'5 4');
  label(at(5),compact?206:243,'5.0 s','bad',compact?'start':'middle');
  label(at(6),compact?255:301,'6.0 s','sub','middle','small');
  for(const [i,f] of s.milestones.entries()){
   const x=at(f.tSec),above=i%2===0,c=i<=s.phaseIndex?tone:'sub';
   line(x,276,x,above?257:294,c,1.5);
   circle(x,276,6,c);
   label(x,above?(compact?222:233):(compact?320:310),f.tSec.toFixed(1)+' s',c,'middle','small');
   label(x,above?251:(compact?350:329),f.label,c,'middle','small');
  }
 }
 if(egress)escape();
 else if(internal)interior();
 else opening();
 return svg;
}
