function createDrivetrainStudio(view,inset){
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
  text(150,110,drivetrainAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>5?35:String(m.dial).length>4?42:52,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 function arrow(x,y,X,Y,color,width=4){
  const a=Math.atan2(Y-y,X-x),dx=Math.cos(a),dy=Math.sin(a);
  path('M'+[x,y]+'L'+[X,Y],color,width);
  path('M'+[X-12*dx+7*dy,Y-12*dy-7*dx]+'L'+[X,Y]+'L'+[X-12*dx-7*dy,Y-12*dy+7*dx],color,width);
 }
 function tire(x,y,w,h){
  box(x-w/2,y-h/2,w,h,'url(#rubber)',edge,w*.22);
  for(const side of [-1,1]){
   const lane=x+side*w*.23;
   path('M'+lane+' '+(y-h*.46)+'v'+h*.92,dark,w*.07);
   for(let j=-3;j<=3;j++){
    path('M'+[x+side*w*.08,y+j*h*.12]+'l'+[side*w*.34,-h*.05],dark,3);
   }
  }
 }
 function sprocket(x,y,r,teeth){
  const polar=(a,l)=>[x+l*Math.cos(a),y+l*Math.sin(a)];
  const rim=[];
  for(let i=0;i<teeth*4;i++)rim.push(polar(Math.PI*i/(2*teeth),r+(i%4<2?3:-4)));
  path('M'+rim.join('L')+'Z',steel,1.5,'url(#metal)');
  circle(x,y,r*.78,'url(#plate)',dark);
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3;
   path('M'+polar(a,r*.23)+'L'+polar(a+.14,r*.72),edge,r*.21);
   circle(...polar(a+.14,r*.64),r*.056,white);
  }
  circle(x,y,r*.37,'url(#metal)',dark);
  circle(x,y,r*.21,dark,edge);
 }
 function diff({values:[,preload,input]},m){
  text(92,35,'左 · 内轮',cyan,26);
  text(628,35,'右 · 外轮',gold,26);
  text(360,35,'输入 '+input+' N·m',white,26);
  box(345,52,30,64,'url(#metal)',steel);
  box(106,118,508,22,'url(#axle)',edge);
  for(const side of [-1,1]){
   const x=360+side*268,ink=side<0?cyan:gold;
   tire(x,129,86,148);
   for(const offset of [72,169,197]){
    box(350+side*offset,105,20,48,'url(#metal)',edge);
   }
   for(let i=0;i<4;i++)box(354+side*(193+i*9),110+i*2,12,38-4*i,'url(#rubber)',edge,3);
   arrow(360+side*95,88,360+side*190,88,ink,5);
   text(x,235,'上限 '+(side<0?m.limit:320).toFixed(1),ink,23);
  }
  box(284,87,152,84,'url(#metal)',steel,23);
  sprocket(360,129,61,26);
  for(const side of [-1,1]){
   for(let i=0;i<4;i++)box(356+side*(57+i*7),105,7,48,i*20<preload?gold:edge,dark,2);
  }
  arrow(360,51,360,80,gold,4);
  text(360,235,'轮端扭矩 / N·m',steel,23);
  for(const [y,label,outer] of [[277,'开放 Open',m.inner],[350,'限滑 LSD',m.outer]]){
   text(360,y+8,label,white,25);
   for(const side of [-1,1]){
    const value=side<0?m.inner:outer,w=248*value/320,ink=side<0?cyan:gold;
    const a=side<0?31:441;
    box(a,y-16,248,32,track,edge);
    box(side<0?279-w:a,y-16,w,32,ink);
    text(a+124,y+9,value.toFixed(1),white,27,'middle',true);
   }
  }
 }
 function sprint(s,m){
  const end=Math.ceil(m.t),x=t=>82+609*t/end;
  for(const [top,max,k,ink,label] of [[55,144,1,cyan,'车速 / km/h'],[226,4000,2,gold,'轮上推力 / N']]){
   const bottom=top+115,y=n=>bottom-n*115/max;
   text(82,top-16,label,ink,24,'start');
   text(691,top-16,k===1?'75 m 终点':'换挡 × '+m.shifts.length,white,23,'end');
   box(82,top,609,115,'#061123b8',edge,1);
   for(let i=1;i<end;i++)path('M'+x(i)+' '+top+'V'+bottom,track);
   for(const n of [0,max/2,max]){
    text(72,y(n)+7,n,steel,22,'end',true);
    if(n===max/2)path('M82 '+y(n)+'H691',track,1.5);
   }
   for(const t of m.shifts){
    box(x(t),top,x(Math.min(t+.13,m.t))-x(t),115,'#ff929e42','none',0);
   }
   const points=m.points.map(p=>[x(p[0]).toFixed(2),y(p[k]).toFixed(2)]);
   const d='M'+points.join('L');
   path(d+'V'+bottom+'H82Z','none',0,ink+'17');
   path(d,ink,4);
   path('M'+x(m.t)+' '+top+'V'+bottom,white,2,'none','5 6');
   circle(...points.at(-1),6,ink,white);
  }
  for(let i=0;i<=end;i++)text(x(i),379,i+'s',steel,23);
 }
 function chain({values:[span]},m,reduced){
  const scale=.88,y=177,x1=360-span*scale/2,x2=720-x1;
  const r1=m.drive*scale,r2=m.driven*scale;
  const sin=(r2-r1)/(x2-x1),cos=Math.sqrt(1-sin*sin);
  const tint=m.fault?red:green;
  // Common external tangents, with gravity acting down on both spans.
  function point(u,side,drop=0){
   const r=r1+u*(r2-r1);
   return [x1+u*(x2-x1)-sin*r,y+side*cos*r+scale*drop];
  }
  function strand(side,offset){
   return Array.from({length:41},(_,i)=>point(i/40,side,offset(i/40)));
  }
  const upper=strand(-1,m.upper),lower=strand(1,m.lower);
  const wave=u=>m.whip*Math.sin(Math.PI*u);
  const outside=strand(1,u=>m.lower(u)+wave(u)+m.half);
  const inside=strand(1,u=>m.lower(u)-wave(u)-m.half);
  const guard=strand(1,()=>32);
  text(16,35,'紧边 '+Math.round(m.tight)+' N',cyan,24,'start');
  text(704,35,'松边 '+m.loose+' N',gold,24,'end');
  path('M'+[x1,66]+'H'+x2+'M'+x1+' 56V76M'+x2+' 56V76',steel);
  text(360,74,span+' mm',white,24);
  for(const [x,r,n] of [[x1,r1,14],[x2,r2,38]])sprocket(x,y,r,n);
  path('M'+outside.join('L')+'L'+inside.reverse().join('L')+'Z',tint,2,tint+'42');
  path('M'+guard.join('L'),steel,4,'none','13 9');
  path('M'+point(0,1)+'L'+point(1,1),steel,2,'none','6 6');
  function links(d,ink,frames){
   for(const [stroke,w,dash] of [[dark,13,'none'],[ink,8,'none'],[dark,4,'1 9']]){
    const line=path(d,stroke,w,'none',dash);
    if(dash!=='none')line.setAttribute('class','stream');
    if(frames&&!reduced)shape('animate',{attributeName:'d',dur:'1.6s',repeatCount:'indefinite',values:frames},line);
   }
  }
  const wrap=(r,p,large)=>'A'+[r,r]+' 0 '+large+' 1 '+p;
  links('M'+upper.join('L')+wrap(r2,lower.at(-1),1),cyan);
  links('M'+lower[0]+wrap(r1,upper[0],0),gold);
  const slack=f=>'M'+strand(1,u=>m.lower(u)+f*wave(u)).reverse().join('L');
  links(slack(0),gold,[0,1,0,-1,0].map(slack).join(';'));
  text(x1,183,'14T',white,21);
  text(x2,184,'38T',white,24);
  const [cx,cy]=outside[20],gy=guard[20][1];
  path('M'+cx+' '+cy+'V'+gy,tint,4);
  circle(cx,cy,5,tint,dark);
  if(m.fault)cross(cx+24,gy,10);
  text(18,352,'— 甩动包络',tint,24,'start');
  text(702,352,'┄ 防护罩内缘',steel,24,'end');
  text(360,387,'跨中余量 '+m.dial+' mm',tint,24);
 }
 function shaft({values:[D,d]},m){
  const R=3.06*D;
  for(const [x,hole,stress] of [[178,0,m.solid],[542,d,m.stress]]){
   text(x,35,x===178?'实心基准':'试样 · d = '+hole+' mm',white,26);
   if(m.invalid){
    circle(x,175,R,'url(#plate)',edge,4);
    if(x===542){circle(x,175,3.06*hole,'none',red,3);cross(x,175,24)}
    text(x,332,x===178?'D = '+D+' mm':'d ≥ D',x===178?white:red,26);
    continue;
   }
   const heat=shape('radialGradient',{id:'stress'+x});
   for(let i=0;i<=16;i++){
    const hue=195*(1-Math.min(1,stress*i/(16*420)));
    shape('stop',{offset:i/16,'stop-color':'hsl('+hue+',90%,55%)'},heat);
   }
   circle(x,181,R+4,'url(#metal)',steel);
   circle(x,175,R,'url(#stress'+x+')',dark,2);
   if(hole)circle(x,175,3.06*hole,dark,edge,2);
   path('M'+[x-R-14,175]+'h'+(2*R+28)+'M'+[x,175-R-14]+'v'+(2*R+28),steel,1.4,'none','10 6 2 6');
   const angle=m.twist*(x===178?m.retained:1),rad=angle*Math.PI/180;
   path('M'+[x,175-R]+'A'+[R,R]+' 0 0 1 '+[x+R*Math.sin(rad),175-R*Math.cos(rad)],white,6);
   path('M'+[x,175]+'l'+[R*Math.sin(rad),-R*Math.cos(rad)],white,3);
   text(x,327,stress.toFixed(1)+' MPa',stress>420/1.3?red:cyan,27);
   text(x,369,'扭角 '+angle.toFixed(2)+'°',white,24);
  }
  if(!m.invalid){
   box(346,102,28,146,'url(#heat)',edge,3);
   text(360,83,'420+',red,23);
   text(360,275,'0',cyan,23);
  }
 }
 function vector({values:[,delta]},m){
  const ink=delta>0?gold:delta<0?cyan:steel;
  // Positive yaw is counterclockwise with the nose at the top of the drawing.
  const arcPoint=a=>[360+112*Math.sin(a),162-112*Math.cos(a)];
  const a=Math.sign(delta)*(.28+.62*Math.abs(delta)/200);
  if(delta){
   const finish=arcPoint(-a),near=arcPoint(-a+.13*Math.sign(a));
   path('M'+arcPoint(a)+'A112 112 0 0 '+(delta>0?0:1)+' '+finish,ink,6);
   arrow(...near,...finish,ink,6);
  }else path('M270 95Q360 10 450 95',steel,3,'none','8 10');
  text(360,30,delta>0?'左偏 ↶':delta<0?'右偏 ↷':'直行',ink,24);
  box(274,91,172,14,'url(#axle)',edge,3);
  box(261,300,198,14,'url(#axle)',edge,3);
  for(const side of [-1,1]){
   const x=360+side*125,color=side<0?cyan:gold;
   const torque=side<0?m.left:m.right;
   for(const y of [143,267]){
    path('M'+[x,y]+'L'+[360+side*40,y-30]+'V'+(y+30)+'Z',steel,4);
    tire(x,y,45,72);
   }
   box(252+(side>0?125:0),260,91,14,'url(#axle)',edge);
   box(360+side*55-23,240,46,51,'url(#metal)',color,9);
   for(let i=-2;i<=2;i++)path('M'+[360+side*55+i*7,248]+'v35',edge,3);
   const fx=360+side*196;
   arrow(fx,296,fx,296-30-torque*.28,color,7);
   text(360+side*261,84,side<0?'左轮':'右轮',color,26);
   text(360+side*261,119,torque.toFixed(1)+' N·m',white,22);
  }
  path('M341 92H379L391 165L411 186V233L389 246V293H331V246L309 233V186L329 165Z',steel,3,'url(#plate)');
  box(333,173,54,61,dark,edge,22);
  path('M337 229V204Q360 178 383 204V229',edge,6);
  arrow(360,161,360,111,white,4);
  const pct=Math.round(m.share*100),w=m.share*500;
  text(360,346,'轮端功率分配',steel,23);
  box(110,362,500,15,gold,'none',7);
  box(110,362,w,15,cyan,'none',7);
  path('M360 356V383',white,3);
  text(96,378,pct+'%',cyan,26,'end');
  text(624,378,(100-pct)+'%',gold,26,'start');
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
 gradient('heat',['#f92525','#ffd521','#65f542','#21f8ac','#21c2ff'],{x2:0,y2:1});
 const plot=shape('g',{});
 return (s,m,reduced)=>{
  root=plot;plot.replaceChildren();
  [diff,sprint,chain,shaft,vector][s.index](s,m,reduced);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
