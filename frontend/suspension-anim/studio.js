function createSuspensionStudio(view,inset){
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
  text(150,110,suspensionAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 function arrow(x,y,X,Y,color,width=4){
  const a=Math.atan2(Y-y,X-x),dx=Math.cos(a),dy=Math.sin(a);
  path('M'+[x,y]+'L'+[X,Y],color,width);
  path('M'+[X-12*dx+7*dy,Y-12*dy-7*dx]+'L'+[X,Y]+'L'+[X-12*dx-7*dy,Y-12*dy+7*dx],color,width);
 }
 const rad=Math.PI/180;
 function group(transform,draw){
  const parent=root;
  root=shape('g',{transform});
  draw();
  root=parent;
 }
 function pin(x,y,r=10){
  circle(x,y,r,'url(#metal)',dark,3);
  circle(x,y,r*.43,dark,steel,1);
 }
 function strut(a,b,width=12){
  const d='M'+a+'L'+b;
  path(d,dark,width+5);
  path(d,edge,width);
  path(d,steel,width*.38);
 }
 function road(y){
  path('M24 '+y+'H696',steel,3);
  for(let x=30;x<690;x+=20)path('M'+[x,y+12]+'l12 -10',edge,2);
 }
 function tire(x,y,w,h,angle=0){
  group('translate('+x+' '+y+') rotate('+angle+') scale('+w/100+' '+h/200+')',()=>{
   box(-50,-100,100,200,'url(#rubber)','#7590ae',16);
   for(const k of [-30,-11,11,30]){
    path('M'+[k,-97]+'v194','#020712',4);
    path('M'+[k+2,-95]+'v190',edge,1);
   }
   for(let i=-83;i<95;i+=19){
    path('M-48 '+i+'l15 6M48 '+i+'l-15 6M-9 '+i+'l9 5 9 -5','#020712',3);
   }
  });
 }
 function camber({values:[,roll]},m){
  const a=m.gamma*3,b=roll*3,tint=m.fault?red:cyan;
  text(30,40,'前视  /  弯外轮',steel,25,'start');
  text(380,40,'倾角 ×3',white,24);
  text(680,40,'车外 →',gold,25,'end');
  const rotate=(x,y,d,ox,oy)=>[ox+x*Math.cos(d*rad)-y*Math.sin(d*rad),oy+x*Math.sin(d*rad)+y*Math.cos(d*rad)];
  const hubY=202-58*Math.abs(Math.sin(a*rad));
  group('translate(100 203) rotate('+b+')',()=>{
   path('M-60 -83H48L73 -53V65L44 85H-60Z',edge,4,'url(#plate)');
   for(const d of ['M-55 -77H43L68 -48V60L40 79H-55','M-55 -77L40 79M-55 79L43 -77']){
    path(d,'#829fbf',8);
    path(d,steel,2);
   }
  });
  tire(380,hubY,166,254,a);
  group('translate(380 '+hubY+') rotate('+a+')',()=>{
   box(-98,-70,32,140,'url(#metal)',dark,10);
   box(-88,-15,84,30,'url(#metal)',dark);
   pin(0,0,24);
   path('M0 -145V127',tint,4);
   path('M-74 126H74',gold,6);
  });
  for(const side of [-1,1]){
   const A=rotate(68,side*53,b,100,203),B=rotate(-82,side*60,a,380,hubY);
   strut(A,B);pin(...A);pin(...B);
  }
  path('M380 58V332',white,2,'none','8 8');
  text(101,100,'车身',steel);
  road(332);
  text(35,385,'路面',steel,24,'start');
  text(380,385,'胎面',gold);
  text(608,79,'接地印迹',white,26);
  text(608,108,'越长压力越大',steel,22);
  box(522,120,172,173,dark,edge,24);
  for(let i=-4;i<=4;i++){
   const load=1+i*m.gamma/16,h=Math.max(14,Math.min(153,106*load));
   const color=load>1.35?red:load>1.12?gold:load<.72?cyan:green;
   box(601+i*17,206-h/2,14,h,color,'none',6).setAttribute('opacity',Math.min(1,.35+load*.6));
   box(373+i*17,326,14,6+Math.max(0,load)*4,color,'none',2);
  }
  text(608,385,'内肩  /  外肩',steel);
  if(m.fault)cross(669,134,16);
 }
 function toe({values:[angle,speed]},m){
  const a=7*angle;
  text(24,40,'俯视  /  前轴',steel,24,'start');
  text(360,40,'车头 ↑',white,26);
  text(696,40,'前束 ×7',steel,24,'end');
  path('M332 75H388L420 231L406 352H314L300 231Z',edge,3,'url(#plate)');
  box(325,193,70,100,dark,edge,34);
  path('M360 66V370',steel,2,'none','9 9');
  for(const sign of [-1,1]){
   const x=360+sign*165,theta=-sign*a;
   for(const y of [160,309]){
    for(const dy of [-31,31])strut([360+sign*47,y+dy],[x,y],9);
   }
   tire(x,309,58,105);
   tire(x,160,68,128,theta);
   path('M'+[x,61]+'V238',steel,2,'none','7 8');
   const len=69+speed*.26;
   arrow(x,160,x+Math.sin(theta*rad)*len,160-Math.cos(theta*rad)*len,cyan,5);
   if(m.slip){
    const d=sign*Math.sign(m.slip)*(28+64*Math.abs(m.slip));
    arrow(x,160,x+d*Math.cos(theta*rad),160+d*Math.sin(theta*rad),gold,6);
   }
   pin(x,160,9);
  }
  text(360,141,'朝向',cyan);
  text(360,261,'擦滑',gold);
  text(360,390,angle===0?'平行':angle<0?'外八  Toe-out':'内八  Toe-in',m.fault?red:white,26);
  if(m.fault)cross(637,219,20);
 }
 function caster({values:[angle,offset]},m){
  const cx=285,cy=168,r=124,scale=r/230;
  const axisX=y=>cx-offset*scale+(y-cy)*Math.tan(angle*rad);
  text(22,37,'侧视',steel,24,'start');
  text(697,37,'车头 →',gold,25,'end');
  circle(cx,cy,r,'url(#rubber)',steel,3);
  circle(cx,cy,108,'none',edge,3);
  circle(cx,cy,88,'url(#metal)',dark,4);
  circle(cx,cy,78,dark,edge,3);
  circle(cx,cy,59,'url(#plate)',steel);
  for(let i=0;i<10;i++){
   group('translate(285 168) rotate('+i*36+')',()=>{
    path('M-8 -9L-5 -78H6L10 -10Z',edge,2,'url(#metal)');
    circle(16,-47,4,dark);
   });
  }
  pin(cx,cy,25);
  path('M285 25V292',white,2,'none','8 7');
  path('M'+[axisX(23),23]+'L'+[axisX(292),292],cyan,5);
  path('M'+[axisX(82),82]+'H125L83 113',cyan,2);
  text(80,146,'主销轴线',cyan);
  text(80,178,angle.toFixed(1)+'°',white,28);
  road(292);
  circle(axisX(292),292,6,cyan);
  circle(cx-m.pneumatic*scale,292,6,gold);
  text(555,108,'机械拖距',cyan);
  text(555,146,m.mechanical.toFixed(1)+' mm',white,30);
  text(555,207,'气动拖距',gold);
  text(555,245,m.pneumatic+' mm',white,30);
  // Both dimensions start at the patch center, with positive trail to the right.
  const end=cx+m.mechanical*5,origin=cx-m.pneumatic*5;
  path('M285 307V361',steel,2,'none','5 5');
  path('M'+[origin,330]+'H285',gold,7);
  path('M285 352H'+end,cyan,7);
  circle(origin,330,7,gold);circle(end,352,7,cyan);
  text(285,388,'接地中心',steel,23);
  text(691,363,'拖距放大',steel,23,'end');
 }
 function rocker({values:[spring,mr]},m){
  const x=308,y=235,arm=144,rise=40,reach=Math.sqrt(arm*arm-rise*rise);
  const input=[x-reach,y-rise],output=[x+rise*mr,y-reach*mr];
  const [sx,sy]=output;
  text(25,39,'轮跳 20 mm',cyan,26,'start');
  text(691,39,'弹簧压缩 '+(20*mr).toFixed(1)+' mm',gold,26,'end');
  path('M164 235H308V'+(y-arm*mr),steel,3,'none','8 8');
  path('M164 235V326H65',edge,4,'none','9 8');
  tire(89,283,82,145);
  strut([90,286],[input[0],286],18);
  strut([input[0],286],input,15);
  pin(input[0],286);
  arrow(144,326,144,286,cyan,5);
  text(95,173,'推杆',cyan);
  path('M113 181L152 228H169',cyan);
  // A right-angle bellcrank transfers vertical motion into the spring axis.
  group('translate(308 235) rotate('+(Math.asin(rise/arm)/rad)+')',()=>{
   path('M-144 -16H-56L-17 '+(-arm*mr)+'H17V0Q17 17 0 17H-144Z',steel,3,'url(#plate)');
   path('M-138 0H0',cyan,5);
   path('M0 0V'+(-arm*mr),gold,5);
  });
  pin(...input,16);pin(x,y,24);
  strut(output,[643,sy],16);
  box(489,sy-17,136,34,'url(#metal)',dark,8);
  const left=sx+46,right=605;
  box(left-9,sy-33,12,66,'url(#metal)',dark,4);
  box(right,sy-33,12,66,'url(#metal)',dark,4);
  let coil='M'+[left,sy];
  for(let i=0;i<16;i++)coil+='L'+[left+(right-left)*(i+.5)/16,sy+(i%2?26:-26)];
  coil+='L'+[right,sy];
  path(coil,dark,12);path(coil,gold,7);
  pin(sx,sy,15);
  box(647,60,20,160,'url(#metal)',edge);
  pin(644,sy,14);
  arrow(x,sy-39,sx,sy-39,gold,4);
  text(310,296,'摇臂',steel);
  text(522,241,spring+' lb/in',gold,27);
  text(522,302,'MR = '+mr.toFixed(2),white,30);
  text(360,387,'k_w = k_s × '+mr.toFixed(2)+'² = '+m.rate.toFixed(1)+' lb/in',cyan,26);
 }
 function bump({values:[height,travel]},m){
  const tint=m.fault?red:green;
  const curve=point=>Array.from({length:61},(_,i)=>point(i-30)).join('L');
  const arc=(fn,z)=>[284+40*(fn(z)-360),202-4*z];
  const A=arc(m.arm,travel),B=arc(m.rod,travel);
  text(90,37,'摆臂弧',cyan,25);
  text(251,37,'拉杆弧',gold,25);
  text(547,37,'前束变化  /  °',white,25);
  path('M284 67V335M27 202H323',edge,2,'none','7 7');
  path('M'+curve(z=>arc(m.arm,z)),cyan,6);
  path('M'+curve(z=>arc(m.rod,z)),gold,4,'none','8 8');
  path('M46 202L'+A,cyan,4);
  path('M'+[46,202-4*height]+'L'+B,gold,4,'none','11 6');
  circle(46,202,10,dark,cyan,4);
  circle(46,202-4*height,6,gold);
  text(52,87,'内点',gold);
  text(52,333,'瞬心',cyan);
  path('M'+A+'L'+B,tint,7);
  circle(...A,10,dark,cyan,4);
  circle(...B,6,gold);
  text(171,386,'局部弧差放大',steel,24);
  const plot=z=>[548+4.5*z,202-120*m.at(z)];
  box(398,60,300,284,dark,edge,10);
  for(const z of [-30,-15,0,15,30]){
   const x=plot(z)[0];
   path('M'+[x,70]+'V333',z?track:steel,2);
  }
  for(const v of [-1,-.5,0,.5,1]){
   const y=202-120*v,isLimit=Math.abs(v)===.5;
   path('M406 '+y+'H690',isLimit?red:v?track:steel,2,'none',isLimit?'7 7':'none');
   text(390,y+8,v.toFixed(1),isLimit?red:steel,22,'end',true);
  }
  path('M'+curve(plot),tint,5);
  const [px,py]=plot(travel);
  path('M'+[px,py]+'V333',white,2,'none','6 7');
  circle(px,py,9,tint,white,3);
  if(m.fault)cross(px+(travel>0?-29:29),py,13);
  text(413,386,'−30',steel);
  text(548,386,'轮跳 mm',white);
  text(683,386,'+30',steel);
 }
 root=view;
 const defs=shape('defs',{});
 function gradient(id,colors,attrs={}){
  const grad=shape('linearGradient',{id,...attrs},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},grad));
 }
 gradient('plate',['#294560','#142942','#0a1729'],{x2:'32%',y2:'100%'});
 gradient('metal',['#405878','#e0f2fe','#91abc3','#465e7c','#b8cadb'],{x2:'50%',y2:'100%'});
 gradient('rubber',['#040811','#314254','#090f17','#26354a','#040811']);
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [camber,toe,caster,rocker,bump][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
