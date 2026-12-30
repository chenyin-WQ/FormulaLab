function createFsacStudio(view,inset){
 const cyan='#67e8f9',gold='#facc15',green='#78f5bd',red='#ff929e',white='#eef6ff',steel='#bed2e9';
 const dark='#081425',edge='#416283',track='#243e58';
 let root;
 function shape(tag,attrs,parent=root){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
  parent.append(node);
  return node;
 }
 function text(x,y,value,fill=white,size=24,anchor='middle',numeric=false){
  const t=shape('text',{x,y,fill,'font-size':size,'text-anchor':anchor,class:numeric?'num':''});
  t.textContent=value;
 }
 function box(x,y,width,height,fill,stroke='none',rx=6){
  return shape('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':2});
 }
 function path(d,stroke,width=2,fill='none',dash='none'){
  return shape('path',{d,stroke,fill,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':dash});
 }
 function circle(cx,cy,r,fill,stroke='none',width=2){
  return shape('circle',{cx,cy,r,fill,stroke,'stroke-width':width});
 }
 function cross(x,y,r){
  shape('path',{class:'alarm',d:'M'+[x-r,y-r]+'l'+[2*r,2*r]+'m0 '+(-2*r)+'l'+[-2*r,2*r],
   stroke:'#ff6579','stroke-width':7,'stroke-linecap':'round'});
 }
 function gauge(m){
  const tint=m.fault?red:cyan;
  const arc=portion=>{
   const angle=(.76+1.48*portion)*Math.PI;
   return [150+106*Math.cos(angle),150+106*Math.sin(angle)];
  };
  const level=Math.max(0,Math.min(1,m.level));
  circle(150,150,146,'url(#plate)',edge,3);
  circle(150,150,127,dark,edge);
  for(let i=0;i<=40;i++){
   const [x,y]=arc(i/40);
   const tick=k=>[150+k*(x-150),150+k*(y-150)];
   path('M'+tick(1.24)+'L'+tick(i%5?1.3:1.34),i%5?steel:tint,i%5?2:4);
  }
  function band(p,color){
   path('M'+arc(0)+'A106 106 0 '+(p>1/1.48?1:0)+' 1 '+arc(p),color,10);
  }
  band(1,track);
  if(level)band(level,tint);
  circle(...arc(level),7,white);
  text(150,110,fsacAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>5?35:String(m.dial).length>4?42:52,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 function arrow(x,y,X,Y,color,width=4){
  const a=Math.atan2(Y-y,X-x),dx=Math.cos(a),dy=Math.sin(a);
  path('M'+[x,y]+'L'+[X,Y],color,width);
  path('M'+[X-12*dx+7*dy,Y-12*dy-7*dx]+'L'+[X,Y]+'L'+[X-12*dx-7*dy,Y-12*dy+7*dx],color,width);
 }
 const blue='#58aaff',orange='#ffad65';
 function cone(x,y,color,r=9){
  box(x-r,y-r,2*r,2*r,dark,color,3);
  circle(x,y,r*.76,color);
  circle(x,y,r*.32,white,dark,1);
 }
 // Local origin is the rear axle. The nose points along positive x.
 function car(x,y,scale=1,angle=0){
  const parent=root;
  root=shape('g',{transform:'translate('+x+' '+y+') rotate('+angle+') scale('+scale+')'});
  for(const side of [-1,1]){
   path('M0 0L0 '+side*20+'L28 0L54 '+side*20+'V0',steel,3);
   for(const axle of [0,54])box(axle-11,side*21-6,22,12,'url(#rubber)',edge,3);
  }
  box(-21,-27,9,54,'url(#metal)',edge,2);
  box(69,-26,8,52,'url(#metal)',edge,2);
  path('M-14 -8L15 -16H34L51 -7L74 -4V4L51 7L34 16H15L-14 8Z',steel,2,'url(#plate)');
  path('M-12 0H70',gold,5);
  box(11,-10,25,20,dark,edge,9);
  circle(23,0,7,cyan,white);
  const group=root;
  root=parent;
  return group;
 }
 function sense(s,m){
  const ox=100,oy=198,k=21;
  const polar=(d,a)=>[ox+k*d*Math.cos(a),oy+k*d*Math.sin(a)];
  const arc=d=>'M'+polar(d,-.32)+'A'+[k*d,k*d]+' 0 0 1 '+polar(d,.32);
  path(arc(25)+'L'+[ox,oy]+'Z',edge,2,'#12294177','6 7');
  path(arc(m.reach)+'L'+[ox,oy]+'Z',cyan,2,'#27cce521');
  const scan=path('M'+[ox,oy]+'L'+polar(m.reach,-.23),cyan,3);
  scan.setAttribute('class','scan');
  scan.style.animationDuration=(30/s.values[2]).toFixed(2)+'s';
  for(let i=5;i<=25;i+=5){
   path(arc(i),edge,1.5);
   text(ox+i*k,oy+8,i+'',steel,20,'middle',true);
  }
  text(660,206,'m',steel,22);
  const limit=ox+12*k;
  path('M'+limit+' 84V322',gold,2,'none','7 8');
  text(limit,68,'12 m',gold,23);
  for(const {x,side,hit,start} of m.cones){
   const X=ox+k*x,Y=oy+k*side*1.5;
   cone(X,Y,start?orange:side<0?blue:gold);
   if(hit){
    circle(X,Y,17,'none',cyan,2);
    for(let j=-1;j<=1;j++)circle(X-14,Y+4*j,1.8,white);
   }else{
    const cy=Y+side*26;
    path('M'+[X-7,cy-7]+'l14 14m0 -14l-14 14',red,4);
   }
  }
  for(let i=0;i<m.ghosts;i++){
   const x=ox+29+i*26,y=oy;
   circle(x,y,11,dark,red);
   text(x,y+7,'?',red,20);
  }
  car(49,oy,.84);
  arrow(25,143,99,143,steel,3);
  text(22,40,'LiDAR × 相机',cyan,25,'start');
  text(696,40,s.values[2]+' Hz',white,25,'end',true);
  for(const [x,c,label] of [[30,blue,'左蓝'],[140,gold,'右黄'],[250,orange,'起点']]){
   cone(x,370,c);text(x+23,378,label,steel,23,'start');
  }
  circle(360,370,12,'none',cyan,3);text(381,378,'匹配',steel,23,'start');
  circle(470,370,11,dark,red);text(470,377,'?',red,20);text(491,378,'误检',steel,23,'start');
  cross(573,370,7);text(594,378,'漏检',steel,23,'start');
 }
 function follow(s,m){
  const R=220+5*(m.r-8),k=R/m.r,x=95,y=315;
  const point=(a,offset=0)=>[x+(R+offset)*Math.sin(a),y-R+(R+offset)*Math.cos(a)];
  const end=Math.acos(1-236/R),angle=2*Math.asin(m.ld/(2*m.r));
  const bend='M'+[x,y]+'A'+[R,R]+' 0 0 0 '+point(end);
  path(bend,'#142c43',k*3);
  for(let i=0;i<=7;i++){
   const a=end*i/7,l=point(a,-1.5*k),r=point(a,1.5*k);
   path('M'+l+'L'+r+(i<7?'L'+point(a+end/7,-1.5*k):''),edge,2);
   cone(...l,blue,7);cone(...r,gold,7);
   circle(...point(a),5,white);
  }
  path(bend,cyan,4);
  const target=point(angle),rad=m.ld*k/(2*Math.sin(m.alpha)),ld=m.ld*k;
  path('M'+[x,y-ld]+'A'+[ld,ld]+' 0 0 1 '+[x+ld,y],steel,2,'none','5 7');
  path('M'+[x,y]+'L'+target,white,2,'none','5 6');
  path('M'+[x,y]+'A'+[rad,rad]+' 0 0 0 '+target,gold,5);
  car(x,y,k*1.55/54,2);
  circle(...target,12,dark,gold,4);circle(...target,5,gold);
  text(20,37,'Delaunay',steel,24,'start');
  text(20,71,'异色配对',steel,22,'start');
  text(24,390,'Ld '+m.ld.toFixed(1)+' m',gold,25,'start');
  text(425,390,'R '+m.r+' m',cyan,25,'end');
  const tint=m.fault?red:cyan;
  text(577,48,'Pure Pursuit',white,25);
  text(577,96,'转角误差',steel,22);
  text(577,142,'+'+m.error.toFixed(2)+'°',tint,36,'middle',true);
  path('M474 173H680',track,10);
  path('M577 173H'+(577+m.error*40),tint,10);
  path('M577 158V188',white,3);
  text(577,233,'前视时间',steel,22);
  text(577,269,m.preview.toFixed(3)+' s',m.preview<.24?red:white,28,'middle',true);
  text(577,321,'弦弧偏差',steel,22);
  text(577,357,m.sag.toFixed(2)+' m',m.sag>.6?red:white,28,'middle',true);
 }
 function brake(s,m){
  for(const [x,label] of [[88,'Tank'],[324,'Solenoid'],[568,'Actuator']])text(x,34,label,steel,25);
  for(const [i,p] of m.lines.entries()){
   const y=97+i*111,c=p>=4?green:red;
   const pipe='M138 151H201V'+y+'H478';
   path(pipe,edge,14);path(pipe,dark,9);
   path(pipe,c,4,'none','9 11').setAttribute('class','stream');
   box(261,y-30,126,60,'url(#metal)',steel,8);
   box(270,y-21,108,42,dark,edge,3);
   arrow(284,y,361,y,c);
   for(let j=0;j<5;j++)path('M'+(300+j*11)+' '+(y-24)+'l6 -13',orange,5);
   box(467,y-27,136,54,'url(#metal)',steel,10);
   box(475,y-19,120,38,dark,edge,4);
   const travel=11*p;
   box(477,y-17,travel,34,c,'none',3);
   box(477+travel,y-6,121,12,'url(#metal)',edge,2);
   box(477+travel,y-20,11,40,'url(#metal)',edge,2);
   text(231,y-19,i?'B':'A',c,24);
   text(568,y+55,p.toFixed(1)+' bar · '+(p>=4?'通过':'低压'),c,22);
  }
  box(33,57,111,190,'url(#axle)',steel,44);
  box(42,88,93,128,'url(#plate)',edge,11);
  text(89,136,s.values[0].toFixed(1),white,32,'middle',true);
  text(89,177,'bar',steel,23);
  const scale=646/Math.max(14,Math.ceil(m.stop/5)*5),limit=36+scale*10;
  const end=36+scale*m.stop,delay=36+scale*m.coast;
  text(36,302,'延迟 '+m.coast.toFixed(2)+' m',gold,23,'start');
  text(682,302,'制动 '+(m.stop-m.coast).toFixed(2)+' m',cyan,23,'end');
  box(36,323,646,25,track);
  box(36,323,delay-36,25,gold);
  box(delay,323,end-delay,25,m.stop>=10?red:cyan);
  path('M'+limit+' 313V358',white,4);
  text(limit,387,'10 m',white,23);
 }
 function safety(s,m,reduced){
  const color=[steel,gold,gold,blue,blue][m.state];
  const nodes=[[94,93],[264,93],[434,93],[434,219],[434,344]];
  arrow(166,93,188,93,steel);arrow(336,93,358,93,steel);
  arrow(434,133,434,177,m.fault?red:edge);
  path('M264 133V219H337',m.trip?red:edge,3);
  arrow(337,219,347,219,m.trip?red:edge,3);
  path('M505 93H532V344H522',m.state===4?green:edge,3);
  arrow(522,344,509,344,m.state===4?green:edge,3);
  nodes.forEach(([x,y],i)=>{
   const active=i===m.state,w=i===3?84:70;
   box(x-w,y-36,w*2,72,active?'#1a354c':'url(#plate)',active?color:edge,13);
   text(x,y+8,fsacAnim.stages[i],active?color:white,23);
  });
  text(178,33,'ASMS · EBS 预检',steel,22);
  text(434,33,'R2D',steel,22);
  text(169,209,'RES 急停',m.fault?red:steel,23);
  text(448,293,'正常停车 →',m.state===4?green:steel,21);
  text(622,37,'ASSI',white,26);
  box(570,171,104,19,'url(#metal)',steel,5);
  const lamp=box(579,74,86,97,m.state?color:dark,steel,29);
  lamp.style.color=color;
  if(m.state)lamp.setAttribute('class',!reduced&&[2,3].includes(m.state)?'lit flash':'lit');
  for(let i=0;i<4;i++)path('M583 '+(106+i*14)+'h78','#0b1a3240',4);
  text(622,232,m.lamp,color,23);
  text(167,292,'RES 信号 '+m.signal+'%',white,23);
  for(let i=0;i<10;i++){
   const h=12+4*i;
   box(39+26*i,362-h,20,h,i*10<m.signal?cyan:track,'none',3);
  }
  text(623,314,'看门狗',steel,22);
  text(623,354,'500 ms',m.trip?red:white,25);
 }
 function plan(s,m){
  const offset=m.drift*56,tint=m.fault?red:gold;
  text(26,33,'75 m 直线',white,25,'start');
  text(689,33,m.sprint.toFixed(2)+' s',white,26,'end',true);
  path('M55 90H659',track,38);
  path('M55 90H659',cyan,5);
  for(const x of [55,659]){
   cone(x,61,orange,8);cone(x,119,orange,8);
  }
  path('M55 '+(90+offset)+'H659',tint,4,'none','11 9');
  const orbit=(cx,cy,r)=>'M'+[cx-r,cy]+'a'+[r,r]+' 0 1 0 '+[2*r,0]+'a'+[r,r]+' 0 1 0 '+[-2*r,0];
  for(const cx of [148,344])path(orbit(cx,263,98),track,30);
  for(const cx of [148,344]){
   path(orbit(cx,263,98),cyan,5);
   path(orbit(cx,263+offset,98),tint,4,'none','11 9');
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    if(Math.abs(cx+119*Math.cos(a)-246)>30)cone(cx+119*Math.cos(a),263+119*Math.sin(a),cx<246?blue:gold,6);
   }
   text(cx,272,cx<246?'左环':'右环',steel,22);
  }
  text(590,176,'八字绕环',white,25);
  text(590,215,(2*m.lap).toFixed(2)+' s',white,28,'middle',true);
  path('M500 261H548',cyan,5);text(568,269,'理想线',steel,22,'start');
  path('M500 308H548',tint,4,'none','9 7');text(568,316,'漂移线',steel,22,'start');
  text(590,369,m.drift.toFixed(2)+' m',tint,27,'middle',true);
  const straight=car(0,0),skid=car(0,0);
  return u=>{
   const a=4*Math.PI*u,side=u<.5?-1:1;
   straight.setAttribute('transform','translate('+(55+604*u*u)+' '+(90+offset)+') scale(.47)');
   const x=246+side*98*(1-Math.cos(a)),y=263+offset-98*Math.sin(a);
   skid.setAttribute('transform','translate('+x+' '+y+') rotate('+(side*a*180/Math.PI-90)+') scale(.37)');
  };
 }
 root=view;
 const defs=shape('defs',{});
 function gradient(id,colors,attrs={x2:'32%',y2:'100%'}){
  const grad=shape('linearGradient',{id,...attrs},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},grad));
 }
 const metal=['#405878','#e0f2fe','#91abc3','#465e7c','#b8cadb'];
 gradient('plate',['#294560','#142942','#0a1729']);
 gradient('metal',metal);
 gradient('axle',metal,{x2:0,y2:1});
 gradient('rubber',['#040811','#314254','#090f17','#26354a','#040811'],{});

 const plot=shape('g',{});
 return (s,m,reduced)=>{
  root=plot;plot.replaceChildren();
  const replay=[sense,follow,brake,safety,plan][s.index](s,m,reduced);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
  if(replay)replay(.37);
  return replay;
 };
}
