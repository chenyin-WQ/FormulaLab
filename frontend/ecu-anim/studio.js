function createEcuStudio(view,inset){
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
  text(150,110,ecuAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.trip)cross(150,252,12);
 }
 function grid(left,top,right,bottom,cols,rows){
  box(left,top,right-left,bottom-top,dark,edge,3);
  for(let i=1;i<cols;i++)path('M'+(left+(right-left)*i/cols)+' '+top+'V'+bottom,track);
  for(let i=1;i<rows;i++)path('M'+left+' '+(top+(bottom-top)*i/rows)+'H'+right,track);
 }
 function curve(data,x,y,tint){
  path('M'+data.map((v,i)=>[x(i).toFixed(1),y(v,i).toFixed(1)]).join('L'),tint,5);
 }
 function marker(x,y,color){
  circle(x,y,9,color,dark,3);
  circle(x,y,3,white);
 }
 function fuel({values:[lambda,advance,temp]},m){
  const tint=m.fault?red:gold;
  text(124,34,'VE 92% · AFR '+m.afr.toFixed(1),steel,23);
  // Section through the chamber, spark plug and piston.
  path('M21 305V116L89 69H160L229 116V305H207V128L155 94H94L43 128V305Z',steel,2,'url(#metal)');
  for(let y=139;y<=215;y+=18)path('M22 '+y+'l19 -12M209 '+y+'l19 -12',edge,3);
  box(110,50,30,50,white,edge,4);
  for(let y=55;y<=90;y+=9)path('M107 '+y+'h36',edge,4);
  path('M125 99v13l-8 9h15l-8 12',white,4);
  const radius=41+(m.torque-30)*.65;
  circle(125,180,radius+11,tint).setAttribute('opacity',.12);
  circle(125,180,radius,'url(#flame)',tint,3);
  path('M125 133Q117 161 96 171Q80 209 125 219Q166 210 156 178L144 188Q146 158 125 133Z','none',0,'#fff4b7');
  if(m.fault){
   path('M50 177l17 -12 -11 -12 24 -9M200 177l-17 -12 11 -12 -24 -9',red,6).setAttribute('class','alarm');
  }
  box(113,275,24,55,'url(#metal)',steel,3);
  box(46,245,158,62,'url(#metal)',steel,5);
  path('M49 255H201M49 265H201',dark,4);
  circle(125,286,13,dark,steel,3);
  text(125,356,m.fault?'爆震风险':lambda<1?'浓混合气':lambda>1?'稀混合气':'理论空燃比',tint,26);
  text(125,388,'提前 '+advance+'°',white,23);
  const X=l=>318+(l-.8)*1100,T=t=>310-(t-20)*4,E=e=>310-(e-700)*.8;
  text(310,36,'扭矩 N·m',cyan,24,'start');
  text(704,36,'排温 °C',gold,24,'end');
  grid(318,70,648,310,6,3);
  for(let i=0;i<=3;i++){
   const y=318-80*i;
   text(304,y,20+20*i,cyan,22,'end');
   text(659,y,700+100*i,gold,21,'start');
   text(318+110*i,344,(.8+i/10).toFixed(2),steel,22);
  }
  const sweep=Array.from({length:61},(_,i)=>ecuAnim.combustion(.8+i*.005,advance,temp));
  curve(sweep,i=>318+i*5.5,v=>T(v.torque),cyan);
  curve(sweep,i=>318+i*5.5,v=>E(v.egt),gold);
  const x=X(lambda);
  path('M'+x+' 64V315',white,2,'none','7 7');
  marker(x,T(m.torque),cyan);marker(x,E(m.egt),gold);
  text(483,388,'目标 λ  '+lambda.toFixed(2),white,24);
 }
 function apps({values:[a,error,ms]},m){
  const X=t=>216+2.4*t,Y=v=>244-1.45*v;
  const b=a+error,tint=m.trip?red:m.outside?gold:green;
  text(18,33,'APPS-1  '+a+'%',cyan,24,'start');
  text(360,33,'APPS-2  '+b+'%',tint,24);
  text(698,33,'±10% 容差带',steel,23,'end');
  grid(72,55,696,259,13,4);
  for(const pct of [0,50,100])text(61,Y(pct)+7,pct+'%',steel,21,'end');
  const pre=a*.65;
  const signal=offset=>'M72 '+Y(pre+offset)+'L168 '+Y(a+offset)+'H216';
  path(signal(10)+'H696V'+Y(a-10)+'H168L72 '+Y(pre-10)+'Z','none',0,'#19455b');
  for(const offset of [-10,10])path(signal(offset)+'H696',cyan,2,'none','7 7');
  path('M216 55V259',steel,2);
  path('M456 55V259',gold,3,'none','7 7');
  path(signal(0)+'H'+X(ms),cyan,6);
  path(signal(0)+'V'+Y(b)+'H'+X(ms),tint,4,'none','12 7');
  marker(X(ms),Y(b),tint);
  text(72,290,'−60',steel,22);
  text(216,290,'0',white,22);
  text(456,290,'100 ms',gold,23);
  text(696,290,'200 ms',steel,22,'end');
  text(19,337,'连续超差',steel,23,'start');
  text(19,377,m.time+' ms',tint,28,'start',true);
  box(155,341,302,22,track,edge,10);
  if(m.time)box(155,341,302*Math.min(1,m.time/100),22,tint,'none',9);
  path('M456 330v44',gold,4);
  box(489,316,216,70,'url(#plate)',tint,10);
  if(m.trip)cross(520,351,14);
  else circle(520,351,11,tint);
  text(617,359,m.trip?'扭矩切断':m.outside?'等待确认':'请求通过',tint,26);
 }
 function restrictor({values:[rpm]},m){
  const tint=m.choked?gold:cyan;
  // Opposed contours and streamlines narrow to a constant-area throat.
  for(const side of [-1,1]){
   const Y=v=>79+side*v;
   path('M26 '+Y(65)+'H692V'+Y(48)+'C545 '+Y(48)+' 480 '+Y(19)+' 392 '+Y(19)+'H306C209 '+Y(19)+' 210 '+Y(48)+' 26 '+Y(48)+'Z',steel,2,'url(#metal)');
   for(const f of [.35,.76]){
    path('M27 '+Y(48*f)+'C210 '+Y(48*f)+' 209 '+Y(19*f)+' 306 '+Y(19*f)+'H392C480 '+Y(19*f)+' 545 '+Y(48*f)+' 691 '+Y(48*f),tint,2.5);
   }
  }
  for(const x of [75,158,317,362,510,609]){
   const length=x>300&&x<400?12+24*m.mach:24;
   path('M'+x+' 79h'+length+'m-7 -5l7 5 -7 5',tint,3);
  }
  text(350,45,'Ø 20 mm',white,23);
  text(350,132,'Ma '+m.mach.toFixed(2),tint,23);
  text(23,178,'流量 g/s',steel,23,'start');
  path('M252 170h44',steel,3,'none','8 7');
  text(308,178,'需求',steel,23,'start');
  path('M460 170h44',tint,5);
  text(518,178,'实际 '+m.flow.toFixed(1),tint,23,'start');
  const X=r=>74+(r-4000)*.06,Y=q=>337-q*1.28;
  grid(74,196,674,337,5,4);
  for(const v of [0,50,100])text(61,Y(v)+7,v,steel,22,'end');
  for(let r=4000;r<=14000;r+=2000)text(X(r),367,r/1000,steel,22);
  text(375,391,'转速 × 1000 rpm',steel,22);
  const knee=X(m.cap/m.perRpm);
  path('M74 '+Y(4000*m.perRpm)+'L674 '+Y(14000*m.perRpm),steel,3,'none','8 8');
  path('M74 '+Y(4000*m.perRpm)+'L'+knee+' '+Y(m.cap)+'H674',tint,5);
  path('M'+X(rpm)+' 337V'+Y(m.flow),white,2,'none','6 6');
  marker(X(rpm),Y(m.flow),tint);
 }
 function traction({values:[target,,loss]},m){
  const tint=m.fault?red:cyan,X=i=>84+i*2,V=v=>151-(v-55)*2.1,S=v=>353-v*3.6;
  text(18,33,'轮缘线速度',cyan,23,'start');
  text(200,33,'车速  km/h',steel,23,'start');
  text(684,33,loss?'0.30 s 附着降 '+loss+'%':'路面稳定',gold,23,'end');
  grid(84,49,684,151,10,3);
  grid(84,227,684,353,10,3);
  for(const speed of [60,80,100])text(69,V(speed)+7,speed,steel,22,'end');
  for(const slip of [0,15,30])text(69,S(slip)+7,slip+'%',steel,22,'end');
  const speed=i=>60+.06*i;
  if(loss)for(const [a,b] of [[49,151],[227,353]])path('M144 '+a+'V'+b,gold,2,'none','6 7');
  path('M84 '+V(60)+'L684 '+V(78),steel,4,'none','9 8');
  curve(m.trace,X,(slip,i)=>V(speed(i)*(1+slip/100)),cyan);
  text(18,200,'滑移率',tint,24,'start');
  text(355,200,'峰值 '+m.peak.toFixed(1)+'%',white,24);
  text(684,200,'目标 '+target+'%',gold,24,'end');
  curve(m.trace,X,S,tint);
  path('M84 '+S(target)+'H684',gold,3,'none','10 9');
  marker(684,S(m.trace[300]),tint);
  for(let i=0;i<=3;i++)text(X(100*i),389,i+' s',steel,23);
 }
 function blend({values:[soc,temp]},m){
  const tint=m.fault?red:green;
  text(155,34,'SOC '+soc+'%  ·  '+temp+' °C',tint,25);
  box(25,62,256,100,'url(#metal)',steel,10);
  box(282,94,14,36,'url(#metal)',steel,3);
  box(34,71,238,82,dark);
  for(let i=0;i<10;i++){
   const x=40+23*i,frac=Math.max(0,Math.min(1,soc/10-i));
   box(x,78,19,68,track,'none',3);
   if(frac)box(x,146-68*frac,19,68*frac,tint,'none',3);
  }
  text(346,35,'充电功率',steel,24,'start');
  text(697,35,m.charging.toFixed(1)+' kW',cyan,24,'end');
  box(348,81,338,39,track,edge);
  if(m.charging)box(348,81,338*m.charging/30,39,cyan);
  const cap=348+338*m.cap/30;
  if(m.fault)box(cap,81,686-cap,39,'#733547','none',0);
  path('M'+cap+' 65v70',tint,5);
  text(516,162,'上限 '+m.cap.toFixed(1)+' kW',tint,24);
  text(25,221,'轮端制动扭矩',steel,25,'start');
  text(696,221,'请求 '+m.total+' N·m',white,25,'end');
  const X=t=>26+t*.83;
  box(26,242,664,58,track,edge,4);
  if(m.regen)box(26,242,m.regen*.83,58,cyan,'none',3);
  if(m.hydraulic)box(X(m.regen),242,m.hydraulic*.83,58,gold,'none',3);
  path('M'+X(m.total)+' 235v75',white,4);
  for(let i=0;i<=8;i++)path('M'+X(i*100)+' 309v'+(i%2?6:12),steel,2);
  text(26,353,'回收 '+Math.round(m.regen)+' N·m',cyan,25,'start');
  text(690,353,'液压 '+Math.round(m.hydraulic)+' N·m',gold,25,'end');
  text(358,389,'满量程 800 N·m',steel,22);
 }
 root=view;
 const defs=shape('defs',{});
 function gradient(id,colors,attrs={}){
  const grad=shape('linearGradient',{id,...attrs},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},grad));
 }
 gradient('plate',['#294560','#142942','#0a1729'],{x2:'32%',y2:'100%'});
 gradient('metal',['#405878','#e0f2fe','#91abc3','#465e7c','#b8cadb'],{x2:'50%',y2:'100%'});
 gradient('flame',['#ffe68a','#ff9b42','#e64722'],{x2:'0%',y2:'100%'});
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [fuel,apps,restrictor,traction,blend][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
