function createTireStudio(view,inset){
 const cyan='#67e8f9',gold='#facc15',red='#ff929e',white='#eef6ff',steel='#bed2e9';
 const dark='#081425',edge='#476584',plate='url(#plate)',rubber='url(#rubber)';
 let root=view;
 function shape(tag,attrs,parent=root){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
  parent.append(node);
  return node;
 }
 function text(x,y,value,fill=white,size=24,anchor='middle'){
  shape('text',{x,y,fill,'font-size':size,'text-anchor':anchor}).textContent=value;
 }
 function path(d,stroke,width=2,fill='none',dash='none'){
  return shape('path',{d,stroke,fill,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':dash});
 }
 function box(x,y,width,height,fill,stroke='none',rx=5){
  return shape('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':2});
 }
 function circle(cx,cy,r,fill,stroke='none',width=2){
  return shape('circle',{cx,cy,r,fill,stroke,'stroke-width':width});
 }
 function oval(cx,cy,rx,ry,fill,stroke='none'){
  return shape('ellipse',{cx,cy,rx,ry,fill,stroke,'stroke-width':2});
 }
 function cross(x,y,r){
  path('M'+[x-r,y-r]+'l'+[2*r,2*r]+'m0 '+(-2*r)+'l'+[-2*r,2*r],dark,12);
  path('M'+[x-r,y-r]+'l'+[2*r,2*r]+'m0 '+(-2*r)+'l'+[-2*r,2*r],'#ff6377',7).setAttribute('class','alarm');
 }
 const defs=shape('defs',{});
 function gradient(id,colors,attrs={},radial=false){
  const g=shape(radial?'radialGradient':'linearGradient',{id,...attrs},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},g));
 }
 gradient('rubber',['#0a101d','#3e536a','#1e2d41','#121e31','#21344b','#405471','#080f1c']);
 gradient('shoulders',['#ff8059','#ffce60','#299fce','#16466e','#299fce','#ffce60','#ff8059']);
 gradient('crown',['#134369','#249abe','#ffb74b','#ff8059','#ffb74b','#249abe','#134369']);
 gradient('flat',['#258ba9','#48d3d9','#6ee9db','#48d3d9','#258ba9']);
 gradient('bubble',['#ffd197','#c05742','#541f2a','#141e2d'],{cx:'35%',cy:'32%',r:'70%'},true);
 for(const [id,ink] of [['gain',cyan],['loss',red]])gradient(id,[ink,ink+'88',ink+'22'],{x2:0,y2:'100%'});
 gradient('plate',['#375472','#172d48','#0a1628'],{x2:'35%',y2:'100%'});
 const plot=shape('g',{});
 function gauge(act,m){
  const ink=m.fault?red:cyan;
  function point(t,r=106){
   const a=(.76+1.48*t)*Math.PI;
   return [150+r*Math.cos(a),150+r*Math.sin(a)];
  }
  circle(150,150,146,plate,edge,3);
  circle(150,150,127,dark,edge);
  for(let i=0;i<=40;i++){
   path('M'+point(i/40,131)+'L'+point(i/40,i%5?137:142),i%5?steel:ink,i%5?2:4);
  }
  function arc(p,color){
   path('M'+point(0)+'A106 106 0 '+(p>1/1.48?1:0)+' 1 '+point(p),color,10);
  }
  arc(1,'#273e5a');
  if(m.level)arc(m.level,ink);
  path('M'+point(m.limit,96)+'L'+point(m.limit,119),gold,5);
  circle(...point(m.level),7,white);
  text(150,109,act.dial,steel,23);
  text(150,173,m.dial,ink,m.dial.length>4?40:52);
  text(150,214,m.unit,white,24);
  if(m.fault)cross(150,254,12);
 }
 function arrow(x,y,X,Y,ink,width=5){
  const length=Math.hypot(X-x,Y-y);
  if(length<1)return;
  const h=Math.min(17,length*.65),dx=h*(X-x)/length,dy=h*(Y-y)/length;
  path('M'+[x,y]+'L'+[X-dx*.7,Y-dy*.7],ink,width);
  path('M'+[X,Y]+'l'+[-dx+.5*dy,-dy-.5*dx]+'l'+[-dy,dx]+'Z',ink,1,ink);
 }
 function dot(x,y,ink){
  circle(x,y,15,ink+'33');
  circle(x,y,8,ink,dark,3);
 }
 // Common plot area leaves the left third for the tire or contact patch.
 function chart(min,max,top,ticks,unit){
  const X=v=>326+(v-min)*358/(max-min),Y=v=>303-v*222/top;
  box(314,64,383,251,'#06101db3',edge,10);
  for(let i=0;i<=4;i++){
   const value=top*i/4,y=Y(value);
   path('M326 '+y+'H684',i?edge:steel,1.6);
   if(i%2===0)text(302,y+8,Math.round(value),steel,22,'end');
  }
  for(const v of ticks){
   path('M'+X(v)+' 81V303',edge,1.4,'none','5 7');
   text(X(v),341,v+unit,steel,22);
  }
  function curve(fn,ink){
   const points=[];
   for(let i=0;i<=100;i++){
    const v=min+(max-min)*i/100;
    points.push([X(v),Y(fn(v))]);
   }
   const d='M'+points.join('L');
   path(d,ink+'22',14);
   path(d,ink,5);
  }
  function cursor(v){
   path('M'+X(v)+' 75V303',white,2,'none','6 6');
  }
  return {X,Y,curve,cursor};
 }
 function slip([a,mu],m){
  const ink=m.fault?red:cyan,shift=3.3*a;
  text(75,32,'轮向',steel);text(178,32,'速度',cyan);
  box(43,81,164,250,rubber,edge,42);
  for(const x of [57,67,183,193])path('M'+x+' 112V300',dark,4);
  // Bristles deflect against the lateral velocity, from leading to trailing edge.
  const rib=x=>'M'+x+' 107C'+[x,175,x-shift,240,x-shift,302];
  const skin=rib(86)+'h78C'+[164-shift,240,164,175,164,107]+'Z';
  path(skin,ink,3,ink+'32');
  for(let i=0;i<5;i++)path(rib(94+15*i),ink+'80',2);
  for(let i=1;i<13;i++){
   const t=i/13,x=86-shift*t*t*(3-2*t);
   path('M'+[x,107+t*195]+'h78',i>9&&a>m.peak?red:steel,2);
  }
  path('M125 343V48',white,3,'none','9 6');
  path('M115 64L125 48L135 64',white,4);
  arrow(125,228,125+Math.tan(a*Math.PI/180)*182,46,cyan);
  arrow(125,228,125-109*m.fy/1600,228,gold,6);
  if(a>0)text(51,214,'Fy',gold,22);
  dot(125,228,white);
  text(125,380,'α = '+a.toFixed(1)+'°',ink,29);
  const g=chart(0,14,1600,[0,4,7,10,14],'°');
  text(320,34,'Fy / N',white,24,'start');
  text(689,34,'Pacejka',cyan,25,'end');
  box(g.X(10),81,g.X(14)-g.X(10),222,'#fc516628','none',0);
  path('M'+g.X(10)+' 81V303',red,2,'none','6 6');
  path('M326 303L'+[g.X(800*mu/m.slope),g.Y(800*mu)],gold,3,'none','8 6');
  g.curve(m.curve,cyan);
  const peakX=g.X(m.peak),peakY=g.Y(800*mu);
  path('M'+[peakX,peakY]+'V303',gold,2,'none','4 6');
  circle(peakX,peakY,11,dark,gold,4);
  g.cursor(a);dot(g.X(a),g.Y(m.fy),ink);
  text(318,382,'初始斜率',gold,22,'start');
  circle(453,374,8,dark,gold,3);text(471,382,'峰值',gold,22,'start');
  text(692,382,'> 10° 擦滑',red,22,'end');
 }
 function transfer([fz],m){
  const baseline=190;
  text(360,32,'侧向力 Fy / N',white,25);
  path('M15 299H705',edge,3);
  for(const [x,bx,load,fy,name,ink] of [[82,231,fz-m.d,m.inner,'内轮',red],[638,489,fz+m.d,m.outer,'外轮',cyan]]){
   const h=109*fy/m.base,w=84+load/fz*10,bottom=load?297:274;
   text(x,33,name,white,24);
   text(x,69,load+' N',steel,23);
   if(load)arrow(x,81,x,86+load/fz*36,gold);
   oval(x,300,64,8,'#030714bb');
   box(x-w/2,bottom-133,w,133,rubber,edge,22);
   for(const offset of [-.32,-.15,.15,.32])path('M'+(x+w*offset)+' '+(bottom-121)+'v108',dark,4);
   if(load)path('M'+[x-w*.42,bottom]+'h'+w*.84,ink,4+load/fz*2);
   else cross(x,288,10);
   box(bx-48,87,96,212,'#0b1828bb',edge,6);
   if(h){
    box(bx-47,299-h,94,h,ink===cyan?'url(#gain)':'url(#loss)','none',3);
    path('M'+[bx-47,299-h]+'h94',ink,5);
   }
   text(bx,336,Math.round(fy)+' N',ink,25);
  }
  path('M170 '+baseline+'H550',gold,3,'none','10 6');
  text(360,176,'均载',gold,22);
  text(360,220,Math.round(m.base)+' N',gold,22);
  text(360,382,'均载 '+Math.round(2*m.base)+' N   →   当前 '+Math.round(m.total)+' N',white,25);
 }
 function combined([,,fz],m){
  const cx=222,cy=202,rx=126+54*(fz-300)/900,ry=rx*m.Y/m.X;
  const ink=m.fault?red:cyan,x=cx+rx*m.fx/m.X,y=cy-ry*m.fy/m.Y;
  text(18,32,'Fy ↑',steel,24,'start');
  text(428,385,'Fx →',steel,24,'end');
  for(const t of [.25,.5,.75])oval(cx,cy,rx*t,ry*t,'none',edge);
  for(let i=0;i<8;i++){
   const a=i*Math.PI/8,dx=rx*Math.cos(a),dy=ry*Math.sin(a);
   path('M'+[cx-dx,cy-dy]+'L'+[cx+dx,cy+dy],edge,1,'none','5 6');
  }
  for(const width of [22,11,4]){
   shape('ellipse',{cx,cy,rx,ry,fill:width===4?'#28caec0e':'none',stroke:cyan,'stroke-width':width,opacity:width===4?1:.1});
  }
  path('M14 202H431M222 16V387',steel,2);
  path('M'+[cx,y]+'H'+x+'V'+cy,ink,2.5,'none','7 6');
  if(m.fault){
   const X=cx+(x-cx)*1.13,Y=cy+(y-cy)*1.13;
   path('M'+[x,y]+'L'+[X,Y],red,3,'none','4 4');
   cross(X,Y,10);
  }
  arrow(cx,cy,x,y,gold,7);
  circle(cx,cy,6,white,dark);
  box(452,26,259,348,'#091526e0',edge,15);
  text(581,66,'力分量 / N',steel);
  text(546,111,'Fx',gold,25);text(652,111,'Fy',gold,25);
  const rows=[['极限',m.X,m.Y,cyan],['需求',m.X*m.x,m.Y*m.y,ink],['实际',m.fx,m.fy,white]];
  rows.forEach(([name,fx,fy,color],i)=>{
   const y=160+i*59;
   text(487,y,name,steel,21);
   text(553,y,Math.round(fx),color,24);
   text(652,y,Math.round(fy),color,24);
   path('M469 '+(y+16)+'H694',edge,1.5);
  });
  text(581,343,m.fault?'越界 · 限幅':m.u>=.999999?'饱和边界':'附着区',ink,25);
 }
 function patch([,a,width],m){
  const x=125,y=197,w=width*.45,h=m.length*1.45,left=x-w,right=x+w;
  const bend=m.low ? .46*h : m.high ? -.47*h : 0;
  const top=y-h-bend*.45,bottom=y+h+bend*.45;
  text(x,34,m.low?'双肩高压':m.high?'胎冠高压':'均匀接地',m.fault?red:cyan);
  box(left-9,51,2*w+18,292,rubber,edge,30);
  for(const dx of [-.75,-.38,.38,.75])path('M'+[x+dx*w,65]+'V329',dark,4);
  const outline='M'+[left,top+12]+'Q'+[left,top,left+12,top]+'Q'+[x,top+2*bend,right-12,top]+
   'Q'+[right,top,right,top+12]+'V'+(bottom-12)+'Q'+[right,bottom,right-12,bottom]+
   'Q'+[x,bottom-2*bend,left+12,bottom]+'Q'+[left,bottom,left,bottom-12]+'Z';
  path(outline,white,2,m.low?'url(#shoulders)':m.high?'url(#crown)':'url(#flat)');
  path('M'+[x,67]+'V328M13 197H237',dark,4,'none','7 6');
  path('M'+[x,67]+'V328M13 197H237',white,1.8,'none','7 6');
  arrow(x,115,x,66,white);
  const py=y+m.trail*2.9;
  path('M'+[x,y]+'V'+py,dark,6);
  path('M'+[x,y]+'V'+py,gold,3);
  if(a>0){
   const end=x-106*m.force(a)/1280;
   arrow(x,py,end,py,dark,10);arrow(x,py,end,py,gold);
  }
  dot(x,py,gold);
  text(x,379,'拖距 '+m.trail.toFixed(1)+' mm',gold,23);
  const g=chart(0,12,100,[0,3,6,9,12],'°');
  text(320,34,'侧向力 Fy',cyan,24,'start');
  text(690,34,'回正力矩',gold,24,'end');
  let peak=0;
  for(let i=0;i<=120;i++)peak=Math.max(peak,m.moment(i/10));
  const fy=v=>100*m.force(v)/1280,mz=v=>100*m.moment(v)/peak;
  g.curve(fy,cyan);g.curve(mz,gold);g.cursor(a);
  dot(g.X(a),g.Y(fy(a)),cyan);dot(g.X(a),g.Y(mz(a)),gold);
  text(503,381,'各自峰值 = 100%',steel,23);
 }
 function cycles([t,n,p],m){
  const ink=['#9dcbff','#67f5cb',gold,red][m.state];
  text(125,34,'胎面局部',steel);
  box(25,56,200,284,rubber,edge,32);
  for(const x of [41,52,198,209])path('M'+x+' 85V311',dark,5);
  box(57,65,136,266,ink+'13',ink,12);
  for(let i=0;i<36;i++){
   const x=67+(i*47)%104,y=80+(i*73)%231;
   path('M'+[x,y]+'l15 -4',steel+'30',2);
  }
  if(m.state===0){
   for(let i=0;i<8;i++){
    const d='M'+[70+i%2*29,86+i*30]+'l22 6 14 -9 13 6 22 -4';
    path(d,dark,8);path(d,ink,2);
   }
  }else if(m.state===2){
   for(let i=0;i<20+p*4;i++){
    const x=68+(i*43)%106,y=77+(i*83)%239;
    path('M'+[x,y]+'q8 -6 12 1',dark,10);
    path('M'+[x,y-2]+'q8 -6 12 1',i%3?steel:gold,4);
   }
  }else if(m.state===3){
   for(let i=0;i<10;i++){
    const x=85+74*(i%2)+Math.sin(i)*9,y=94+Math.floor(i/2)*51;
    circle(x,y,10+(i*7)%11,'url(#bubble)',red);
   }
  }
  text(125,380,t+' °C',ink,28);
  const g=chart(1,25,100,[1,7,13,19,25],'');
  text(317,34,'抓地保持率 / %',ink,24,'start');
  path('M326 '+g.Y(m.curve(1)*100)+'H684',gold,2,'none','6 6');
  g.curve(v=>m.curve(v)*100,ink);g.cursor(n);
  dot(g.X(n),g.Y(100*m.grip),white);
  text(504,381,'热循环次数',steel);
 }
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [slip,transfer,combined,patch,cycles][s.index](s.values,m);
  root=inset;inset.replaceChildren();
  gauge(tireAnim.acts[s.index],m);
 };
}
