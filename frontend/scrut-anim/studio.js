// Orthographic sections keep the datum distances measurable throughout the motion.
function createScrutStudio(view,inset){
 const silver='#cbd5e1',white='#f1f5f9',gold='#facc15',cyan='#22d3ee',orange='#fb923c',red='#f43f5e';
 const tau=Math.PI*2,{sin,cos}=Math;
 let c,w,h,scale,px,small;
 function surface(el){
  const dpr=window.devicePixelRatio||1;
  w=el.clientWidth;h=el.clientHeight;
  const width=Math.round(w*dpr),height=Math.round(h*dpr);
  if(el.width!==width||el.height!==height){el.width=width;el.height=height}
  c=el.getContext('2d');
  c.setTransform(dpr,0,0,dpr,0,0);
  c.clearRect(0,0,w,h);
  c.lineCap=c.lineJoin='round';
  small=w<520;
 }
 function fit(x1,y1,x2,y2,top=0){
  scale=Math.min(w/(x2-x1),(h-top)/(y2-y1));
  px=1/scale;
  c.translate(w/2,(h+top)/2);
  c.scale(scale,scale);
  c.translate(-(x1+x2)/2,-(y1+y2)/2);
 }
 function gradient(x,y,X,Y,colors){
  const g=c.createLinearGradient(x,y,X,Y);
  colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col));
  return g;
 }
 function stroke(color,width,dash){
  c.strokeStyle=color;c.lineWidth=width;
  c.setLineDash(dash?[6*px,5*px]:[]);
  c.stroke();
 }
 function path(points,col,width=px,fill,dash=false){
  c.beginPath();
  points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(col)stroke(col,width,dash);
 }
 const line=(x,y,X,Y,col,width=px,dash=false)=>path([[x,y],[X,Y]],col,width,null,dash);
 function box(x,y,width,height,fill,col,r=0){
  c.beginPath();c.roundRect(x,y,width,height,r);
  if(fill){c.fillStyle=fill;c.fill()}
  if(col)stroke(col,px);
 }
 function circle(x,y,r,fill,col,width=px){
  c.beginPath();c.arc(x,y,r,0,tau);
  if(fill){c.fillStyle=fill;c.fill()}
  if(col)stroke(col,width);
 }
 function text(str,x,y,col=white,size=small?12:15,align='center'){
  c.font='bold '+size*px+'px "Microsoft YaHei",sans-serif';
  c.textAlign=align;c.textBaseline='middle';
  c.strokeStyle='#060b14';c.lineWidth=4*px;c.strokeText(str,x,y);
  c.fillStyle=col===red?'#ff98a8':col;c.fillText(str,x,y);
 }
 function tube(x,y,X,Y,d=24,col=silver){
  const length=Math.hypot(X-x,Y-y)||1,dx=(Y-y)*d/length/2,dy=(x-X)*d/length/2;
  const tint=col===silver?['#475569','#f1f5f9','#aabbd1','#394e6a']:
    col===orange?['#9a3412','#fdba74','#f97316','#9a3412']:['#344358',col,col,'#30425b'];
  line(x,y,X,Y,'#030912',d+2*px);
  line(x,y,X,Y,gradient(x-dx,y-dy,x+dx,y+dy,tint),d);
 }
 function truss(points,d=24,col=silver){
  points.slice(1).forEach(([x,y],i)=>tube(...points[i],x,y,d,col));
 }
 function arrow(x,y,X,Y,col){
  const t=Math.atan2(Y-y,X-x),len=Math.min(10*px,Math.hypot(X-x,Y-y)*.48);
  line(x,y,X,Y,col,2*px);
  path([[X,Y],...[t-.44,t+.44].map(a=>[X-len*cos(a),Y-len*sin(a)])],col,px,col);
 }
 function ruler(x,y,X,Y,col){
  line(x,y,X,Y,col,1.6*px);
  for(const [u,v] of [[x,y],[X,Y]]){
   const dx=x===X?5*px:0,dy=x===X?0:5*px;
   line(u-dx,v-dy,u+dx,v+dy,col,2*px);
  }
 }
 function cross(x,y){
  const d=6*px;
  circle(x,y,d*2,'#520d23',red,2*px);
  for(const sign of [-1,1])line(x-d,y+d*sign,x+d,y-d*sign,'#ff98a8',3*px);
 }
 function ground(x,X,y=0){
  box(x,y,X-x,40,gradient(x,y,x,y+40,['#5583ac55','#13213900']));
  line(x,y,X,y,'#9eb8d5',1.5*px);
  for(let i=x+24;i<X;i+=40)line(i,y,i-16,y+16,'#8faecc66');
 }
 function tire(x,bottom){
  const y=bottom-420;
  box(x-107,y,214,420,gradient(x-107,y,x+107,y,['#151f2d','#415168','#192535','#0d1521','#34445b','#0a1019']),'#8295ab',48);
  for(let i=-2;i<=2;i++)line(x+i*32,y+10,x+i*32,bottom-10,'#080f1c',6);
  for(let i=1;i<12;i++)line(x-88,y+i*35,x+88,y+i*35-12,'#0a1320',4);
 }
 function helmet(x,y,size){
  c.save();c.translate(x,y);c.scale(size/300,size/300);
  c.beginPath();c.moveTo(-146,-12);c.lineTo(-136,-167);
  c.bezierCurveTo(-136,-252,-74,-300,10,-300);
  c.bezierCurveTo(96,-300,150,-240,150,-147);
  c.quadraticCurveTo(150,-22,62,0);c.lineTo(-78,0);c.closePath();
  c.fillStyle=gradient(-130,-260,135,-28,['#64748b','#f1f5f9','#94a3b8','#374962']);c.fill();
  stroke(white,2);
  path([[-135,-180],[54,-166],[7,-103],[-139,-112]],'#192b44',6,gradient(0,-170,0,-104,['#020713','#305579','#0c1726']));
  circle(52,-145,13,'#223753',silver,3);
  truss([[-123,-70],[-57,-62]],7,'#3b5269');
  c.restore();
 }
 // Wheel contacts are at x = ±600. Suspension links follow the wheel hubs.
 function endView(bottom,rebound,rear){
  for(const k of [-1,1]){
   tire(k*600,bottom);
   const hub=bottom-210;
   for(const dy of [-66,66]){
    tube(k*498,hub+dy,k*246,hub+dy-rebound,18);
    tube(k*498,hub+dy,k*258,hub+dy-rebound+42,12);
   }
   tube(k*464,hub+70,k*265,hub-181-rebound,22);
   tube(k*491,hub+82,k*491,hub-82,34);
   circle(k*491,hub,19,'#0e1726',silver,4);
  }
  c.save();c.translate(0,bottom-rebound);
  truss([[-265,-85],[-245,-465],[-155,-870],[-111,-915],[111,-915],[155,-870],[245,-465],[265,-85],[-265,-85]],30);
  path([[-243,-103],[-230,-479],[-146,-616],[146,-616],[230,-479],[243,-103]],'#8093ac',4,'#132437');
  circle(0,-698,115,gradient(-86,-794,99,-626,['#f1f5f9','#9fb0c7','#354358']),'#edf4ff',4);
  if(!rear)box(-104,-747,208,77,'#0c2035','#acc3de',29);
  for(const k of [-1,1]){
   truss([[k*258,-95],[k*170,-421],[k*381,-426],[k*275,-135],[k*258,-95]],22);
   tube(k*259,-99,k*247,-444,30);
   tube(k*246,-444,k*132,-543,22);
   tube(k*245,-457,0,-95,18);
  }
  tube(-246,-452,246,-452,24);
  if(rear){
   box(-136,-408,272,244,'#101b29','#627590',18);
   for(let i=-110;i<120;i+=22)line(i,-385,i,-188,'#60728a',6);
  }else{
   path([[-171,-456],[-109,-107],[109,-107],[171,-456],[112,-532],[-112,-532]],silver,4,
    gradient(-160,0,160,0,['#54657c','#e4edf7','#6f839c','#344861']));
   tube(-430,-96,430,-96,48);
   for(const k of [-1,1])box(k*430-11,-176,22,113,'#758aa5',silver,6);
  }
  c.restore();
 }
 function tilt(s,m,top){
  const [deg,H]=s.values,col=m.fault?red:cyan,t=m.theta;
  const rot=(x,y)=>[x*cos(t)+y*sin(t),y*cos(t)-x*sin(t)];
  const corners=[[-780,62],[780,62],[-720,-420],[720,-420],[-172,-954],[172,-954]].map(p=>rot(...p));
  const xs=corners.map(p=>p[0]),ys=corners.map(p=>p[1]);
  const left=Math.min(...xs),right=Math.max(...xs),high=Math.min(...ys),low=Math.max(...ys);
  fit(left-166,high-72,right+166,low+96,top);
  c.save();c.rotate(-t);
  box(-772,2,1544,56,gradient(0,0,0,60,['#9aaec4','#253957','#091221']),'#657996',8);
  for(let x=-730;x<=730;x+=82)circle(x,29,7,'#091423','#78869d',2);
  line(-780,0,780,0,gold,2*px);
  endView(0,0,false);
  ruler(-600,92,600,92,gold);
  line(0,0,0,-H,gold,2*px,true);
  circle(-600,0,5*px,gold);
  c.restore();
  const [gx,gy]=rot(0,-H),[pivotX,pivotY]=rot(-600,0);
  const hit=rot(-H*m.g,0);
  const bottom=m.fault?pivotY:hit[1];
  line(gx,gy,gx,bottom,col+'42',8*px);
  arrow(gx,gy,gx,bottom,col);
  if(m.fault){
   line(gx,pivotY,pivotX,pivotY,red,2*px,true);
   cross(pivotX,pivotY);
  }else line(pivotX,pivotY,...hit,col,4*px);
  circle(gx,gy,7*px,'#0f172a',gold,2*px);
  circle(gx,gy,3*px,gold);
  text('CG',gx,gy-19*px,gold);
  text(deg.toFixed(1)+'°',right-8*px,low-18*px,gold,small?15:22,'right');
  if(!small)text('1200 mm',...rot(0,145),gold);
 }
 function jack(s,m,top){
  const [a]=s.values;
  fit(-900,-1165,900,114,top);
  ground(-842,842);
  if(s.phase){
   const span=m.span;
   line(-707,0,-707,-610,gold,px,true);line(707,0,707,-610,gold,px,true);
   tube(-span,-16,span,-16,27);
   for(const k of [-1,1]){
    tube(k*span,-23,-k*134,-a+20,23,s.phase===1?silver:cyan);
    circle(k*span,-20,19,'#16273c',silver,4);
   }
   tube(-145,-a+10,145,-a+10,17);
  }
  endView(-m.gap,m.travel,true);
  for(const k of [-1,1])tube(k*246,-166-m.gap-m.travel,k*170,-a-15,18);
  tube(-196,-a-15,196,-a-15,30,orange);
  for(const k of [-1,1])line(k*202,-a-15,k*410,-a-15,orange,2*px,true);
  ruler(390,-a,390,0,gold);
  text(Math.round(a)+' mm',362,-a/2,gold,small?12:15,'right');
  if(s.phase){
   const col=m.fault?red:cyan;
   line(-706,-m.gap,-500,-m.gap,col,3*px);
   if(m.gap>0)ruler(-762,-m.gap,-762,0,col);
   if(m.fault)cross(-600,-m.gap);
   if(!small)text('轮底 '+Math.round(m.gap)+' mm',-560,67,col);
  }
  line(0,-a-15,-231,-665,orange,1.5*px);
  text('橙色举升点',-247,-685,'#fdba74',small?12:16,'right');
 }

 function firewall(s,m,top){
  fit(-624,-375,714,451,top);
  const x=-150,X=450,wallY=-m.wall;
  truss([[-549,350],[-94,350],[66,-290],[12,-325],[-101,-325]],22);
  truss([[-90,350],[598,350],[73,-203]],18);
  truss([[-563,106],[-132,106],[-90,350],[-563,106]],17);
  path([[-310,-55],[-223,3],[-162,112],[-149,282],[-428,287],[-394,117]],'#a1b3cb',6,'#283d55');
  truss([[-231,47],[-409,148],[-517,79]],55,'#7d92aa');
  helmet(-300,0,300);
  box(-450,-100,300,100,'#22d3ee35',cyan);
  ruler(-492,0,-492,-100,gold);
  text('100 mm',-471,-146,gold);
  box(320,140,280,188,'#192736','#a7b7cc',14);
  for(let i=336;i<600;i+=32)tube(i,171,i,304,12);
  truss([[344,136],[344,84],[586,84],[586,136]],16);
  box(401,110,98,57,'#415772',silver,10);
  text('油 / 水 / 润滑系',453,231,white);
  box(136,wallY,28,349-wallY,gradient(136,0,164,0,['#958035',gold,'#84632b']),gold,4);
  line(150,wallY,226,-176,gold,px);
  text('防火墙',234,-176,gold,small?12:15,'left');
  // Keep the entire band checked, even while the moving ray is lower.
  for(const y of [0,25,50,75,100,m.band]){
   const breach=m.atWall(y)>m.wall,col=breach?red:cyan,active=y===m.band;
   const end=breach?[x,-y]:[150,-m.atWall(y)];
   c.globalAlpha=active?1:y===100?.94:.45;
   if(!breach)line(...end,x,-y,cyan,px,true);
   line(X,-m.source,...end,col,(active?2.5:1.2)*px);
   if(active)circle(...end,4*px,col);
  }
  c.globalAlpha=1;
  circle(X,-m.source,5*px,white);
  if(m.fault)cross(150,-m.atWall(100));
  else circle(150,-m.atWall(100),4*px,cyan);
 }
 function steering(s,m,top){
  const [a,b]=s.values,y=140-b;
  const vertical=m.high?red:cyan,horizontal=m.far?red:gold;
  fit(-262,-121,495,427,top);
  truss([[-220,364],[-11,12],[-11,363],[429,363]],22);
  tube(-218,363,-11,363,22);
  tube(-183,333,-26,198,16);
  tube(-26,198,19,y,15);
  tube(19,y,a+13,y,18);
  for(const x of [18,a-36])box(x-10,y-16,20,32,'#687e94',silver,4);
  line(-136,0,465,0,gold,1.5*px,true);
  text('前环顶',-42,0,gold,small?12:16,'right');
  line(0,-80,0,10,horizontal,px,true);
  line(a,-80,a,y,horizontal,px,true);
  ruler(0,-69,a,-69,horizontal);
  text(a+' mm',a/2,-88,horizontal);
  line(250,-54,250,358,'#facc1580',px,true);
  // A side projection of the oval rim. The dashed box is the full sweep.
  const x=a+15;
  path([[a,-b],[a+30,-b],[a+30,y+140],[a,y+140],[a,-b]],vertical,1.3*px,null,true);
  for(let i=0;i<3;i++){
   const t=i*tau/3,sy=140*cos(t)*sin(m.angle)+108*sin(t)*cos(m.angle);
   tube(a+2,y,a+24,y+sy,9);
  }
  box(a,y-m.radius,30,2*m.radius,gradient(a,0,a+30,0,['#162438','#586b81','#111b2a']),silver,14);
  for(const sign of [-1,1]){
   const dy=sign*140*sin(m.angle);
   box(a+1,y+dy*.88-5,28,10,sign===1?gold:cyan,null,4);
  }
  circle(x,y,12,'#26394d',silver,3);
  line(x,-b,424,-b,vertical,2*px);
  ruler(405,0,405,-b,vertical);
  text((b>0?'+':'')+b+' mm',396,-b+28*px,vertical);
  if(m.high)cross(x,-b);
  if(m.far)cross(a,-69);
  text('转角 '+Math.round(m.angle*360/tau)+'°',116,397,white);
 }
 function side(s,m,top){
  const [a]=s.values,base=-m.clearance,upper=base-a;
  const high=m.heightBad?red:cyan,low=m.lowBad?red:gold;
  fit(-937,-960,963,128,top);
  ground(-889,891);
  c.save();c.translate(0,base);
  truss([[-837,-12],[-462,-548],[-462,-12],[454,-12],[454,-855],[795,-12],[454,-12]],24);
  tube(-838,-12,-462,-12,24);
  tube(-452,-530,-660,-12,17);
  tube(454,-550,710,-12,18);
  // Seat and driver move with the sprung frame after first contact.
  c.save();c.translate(0,-95*(1-m.load));
  truss([[354,-484],[244,-91],[-109,-88]],46,'#465970');
  truss([[214,-118],[301,-440]],143,'#536a81');
  truss([[210,-110],[-182,-260],[-411,-105]],84,'#71859a');
  truss([[259,-414],[90,-269],[-104,-397]],55,'#849ab1');
  helmet(254,-486,242);
  c.restore();
  arrow(0,-757,0,-525+64*m.load,gold);
  text('77 kg',0,-809,gold,small?14:19);
  box(-449,-345,898,55,'#22d3ee24');
  for(const d of [290,345])line(-450,-d,544,-d,cyan,px,true);
  tube(-461,-a+12,454,-12,24);
  tube(-462,-a+12,454,-a+12,24,high);
  tube(-462,-12,454,-12,24,low);
  for(const x of [-462,454])for(const y of [-a+12,-12])circle(x,y,12,'#5a708a',silver,3);
  text('上杆',-291,-a-23*px,high);
  text('斜撑',0,-a/2,white);
  text('下杆',-291,-12,low);
  ruler(552,-a,552,0,high);
  text(a+' mm',584,-a/2,high,small?12:16,'left');
  c.restore();
  ruler(-612,base,-612,0,low);
  text(Math.round(m.clearance)+' mm',-612,62,low);
 }
 function lens(s,m){
  surface(inset);
  if(!w||!h)return;
  fit(-150,-150,150,150);
  const ink=m.fault?red:cyan;
  circle(0,0,146,gradient(0,-145,0,145,['#192d47','#0b192a','#071220']),'#67839f',1.5);
  circle(0,0,137,null,'#334f6e',1);
  for(let i=0;i<60;i++){
   const t=i*tau/60,r=i%5?132:126;
   line(r*cos(t),r*sin(t),136*cos(t),136*sin(t),i%5?'#476381':silver,i%5?1:2);
  }
  const font=w<180?11:w<230?13:15;
  if(s.index===0){
   const angle=d=>-Math.PI*(.88-d/90);
   const t=angle(s.values[0]);
   arrow(0,0,98*cos(t),98*sin(t),ink);
   for(let d=0;d<=70;d+=5){
    const t=angle(d),major=[0,45,60].includes(d);
    line(84*cos(t),84*sin(t),101*cos(t),101*sin(t),major?gold:silver,major?4:1.5);
    if(major){
     const r=d===45?62:75;
     text(d+'°',r*cos(t),r*sin(t),gold,font);
    }
   }
   circle(0,0,8,silver);
   text(s.values[0].toFixed(1)+'°',0,43,white,font*1.32);
   text('G = tan(θ)',0,83,ink,font);
  }else if(s.index===1){
   circle(0,-8,75,gradient(-72,-72,70,76,['#ffedd5',orange,'#f97316']),'#fdba74',3);
   circle(0,-8,54,'#09172a','#9a3412',4);
   c.beginPath();c.arc(0,-8,88,0,Math.PI);stroke(orange,6);
   ruler(-75,-8,75,-8,gold);
   text('Φ25–30 mm',0,-36,white,font);
   text('180° 裸露',0,98,'#fdba74',font);
  }else if(s.index===2){
   helmet(-19,78,171);
   box(-104.5,21,171,57,'#22d3ee45',cyan);
   ruler(82,21,82,78,gold);
   line(-105,78-m.band*.57,66,78-m.band*.57,ink,3);
   text('100 mm',-15,50,white,font);
   text('1 / 3',0,104,gold,font);
  }else if(s.index===3){
   const y=-78+(140-s.values[1])*.53;
   line(-89,-78,89,-78,gold,2,true);
   text('前环顶',0,-100,gold,font);
   circle(0,y,74.2,null,ink,2);
   c.save();c.translate(0,y);c.rotate(m.angle);
   for(const [x,Y] of [[69,0],[-69,0],[0,54]])tube(0,0,x,Y,9);
   c.beginPath();c.ellipse(0,0,69.2,52.24,0,0,tau);stroke(silver,10);
   tube(-9,-52,9,-52,8,gold);
   circle(0,0,13,'#182a3c',silver,4);
   c.restore();
   if(m.high)cross(0,y-74.2);
  }else{
   const y=76-m.clearance*.8;
   arrow(-22,-81,-22,y-27,gold);
   text('77 kg',-16,-101,gold,font);
   box(-91,y-21,138,21,gradient(0,y-21,0,y,['#71849d',white,'#465971']),silver,5);
   line(-96,76,96,76,silver,3);
   for(let i=0;i<=120;i+=10){
    const yy=76-i*.8;
    line(64,yy,i%30?73:82,yy,i===90?gold:silver,2);
   }
   line(64,76,64,-20,silver,2);
   ruler(30,y,30,76,m.lowBad?red:cyan);
   text(Math.round(m.clearance)+' mm',-27,(y+76)/2,m.lowBad?red:cyan,font);
   text('地面',0,100,silver,font);
  }
 }
 const draw=[tilt,jack,firewall,steering,side];
 return (s,m)=>{
  surface(view);
  if(!w||!h)return;
  const headline=document.getElementById('headline');
  const top=Math.min(h*.33,headline.offsetTop+headline.offsetHeight+6);
  draw[s.index](s,m,top);
  lens(s,m);
 };
}
