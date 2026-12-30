function createBrakeStudio(view,inset){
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
  text(150,110,brakeAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 function arrow(x,y,X,Y,color,width=4){
  const a=Math.atan2(Y-y,X-x),dx=Math.cos(a),dy=Math.sin(a);
  path('M'+[x,y]+'L'+[X,Y],color,width);
  path('M'+[X-12*dx+7*dy,Y-12*dy-7*dx]+'L'+[X,Y]+'L'+[X-12*dx-7*dy,Y-12*dy+7*dx],color,width);
 }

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
 function pedal({values:[force,ratio,d]},m){
  const travel=(force-150)/450,foot=98+54*travel,pivot=153-242/ratio;
  const joint=180+(foot-180)/ratio,bar=285+18*travel;
  text(22,36,'踏板比  '+ratio.toFixed(1)+' : 1',gold,24,'start');
  path('M144 '+(pivot-24)+'h72l-36 38Z',steel,2,'url(#plate)');
  strut([180,pivot],[foot,pivot+242],28);
  pin(180,pivot,17);
  group('translate('+foot+' '+(pivot+242)+') rotate(12)',()=>{
   box(-15,-32,30,64,'url(#metal)',white);
   for(let y=-22;y<=22;y+=11)path('M-9 '+y+'h18',dark,4);
  });
  arrow(12,pivot+242,foot-25,pivot+242,force>450?red:gold,6);
  text(12,264,force+' N',force>450?red:gold,24,'start',true);
  strut([joint,153],[bar,153],14);
  pin(joint,153,12);
  arrow(joint+19,153,bar-20,153,gold);
  strut([bar,90],[bar,300],20);
  pin(bar,153,15);
  text(bar-20,223,'平衡棒',steel,23,'end');
  function cylinder(y,p,name,tint){
   const h=d*2.65,x=421+18*travel;
   path('M580 '+y+'h102',edge,17);
   path('M580 '+y+'h102',tint,7);
   box(365,y-h/2-11,225,h+22,'url(#metal)',steel,10);
   box(366,y-h/2,210,h,dark,edge,2);
   box(x+14,y-h/2,576-x-14,h,tint,'none',1).setAttribute('opacity',.2+p/22);
   strut([bar,y],[x,y],13);
   pin(bar,y,11);
   box(x-10,y-h/2,27,h,'url(#metal)',dark,3);
   for(const i of [-5,9])path('M'+[x+i,y-h/2]+'v'+h,dark,4);
   const dx=(572-x-18)/14;
   let spring='M'+[x+18,y];
   for(let i=1;i<=14;i++)spring+='L'+[x+18+i*dx,y+(i===14?0:i%2?12:-12)];
   path(spring,steel,3);
   box(580,y-14,25,28,'url(#metal)',edge,3);
   arrow(619,y,686,y,tint,5);
   text(364,y-52,name,white,23,'start');
   text(700,y-52,p.toFixed(2)+' MPa',tint,25,'end',true);
  }
  cylinder(90,m.front,'前主缸 · 70%',m.front>12?red:cyan);
  cylinder(300,m.rear,'后主缸 · 30%',gold);
  text(479,195,'Ø '+d.toFixed(2)+' mm',steel,25,'middle',true);
  text(479,381,'双回路  /  独立建压',steel,22);
 }
 function bias({values:[pct,z,h]},m){
  const b=pct/100,tint=m.fault?red:gold;
  const pt=(g,f)=>[74+335*g*f,333-211*g*(1-f)];
  for(let i=0;i<=3;i++){
   const x=74+201*i,y=333-84.4*i;
   path('M'+x+' 77V333M74 '+y+'H680',track);
   text(x,362,(.6*i).toFixed(1),steel,21);
   if(i)text(58,y+7,(.4*i).toFixed(1),steel,21,'end');
  }
  arrow(74,333,702,333,steel,3);
  arrow(74,333,74,57,steel,3);
  text(16,32,'后轴力 / 车重',steel,22,'start');
  text(380,393,'前轴力 / 车重',steel,22);
  path('M238 24h43',cyan,5);
  text(294,32,'理想分配',cyan,23,'start');
  path('M458 24h43',tint,5);
  text(514,32,'平衡棒 '+pct+'%',tint,23,'start');
  let curve='M74 333';
  for(let i=1;i<=90;i++){
   const g=i/50;
   curve+='L'+pt(g,brakeAnim.ideal(g,h));
  }
  path(curve,cyan,5);
  path('M74 333L'+pt(1.8,b),tint,5);
  const actual=pt(z,b),target=pt(z,m.target);
  path('M'+actual+'L'+target,white,3,'none','7 8');
  circle(...target,12,dark,cyan,5);
  circle(...actual,m.same?6:9,tint,white,2);
  if(m.fault)cross(actual[0]-23,actual[1]-17,8);
 }
 function caliper({values:[p,d,n]},m){
  const h=d*2.1;
  text(360,34,'对向卡钳  /  '+n*2+' 活塞',white,25);
  path('M129 309V106Q129 66 173 66H547Q591 66 591 106V309H485V115H235V309Z',steel,3,'url(#metal)');
  for(let x=160;x<562;x+=35)path('M'+x+' 74l-20 32',edge,2);
  box(326,113,68,225,'url(#metal)',steel,2);
  for(let y=125;y<335;y+=18)box(353,y,14,10,dark,'none',2);
  for(const side of [-1,1]){
   group('translate(360 0) scale('+side+' 1)',()=>{
    box(35,116,28,195,'#ba8541',gold,3);
    box(64,114,13,199,'url(#metal)',steel,2);
    for(let y=125;y<306;y+=12)path('M39 '+y+'l18 6','#714921',3);
    path('M335 215H201M201 158V268',dark,18);
    path('M335 215H201M201 158V268',cyan,8);
    arrow(315,215,247,215,cyan,5);
    for(const y of n===1?[215]:[158,268]){
     box(77,y-h/2,134,h,dark,edge,3);
     box(137,y-h/2+2,73,h-4,cyan,'none',2).setAttribute('opacity',.2+p/20);
     box(78,y-h/2,63,h,'url(#metal)',dark,3);
     path('M126 '+(y-h/2)+'v'+h,dark,5);
     arrow(183,y,127-p*5,y,gold,5);
    }
    pin(204,92,12);
   });
  }
  text(360,376,'制动盘',white,25);
  text(137,356,p.toFixed(1)+' MPa',cyan,26);
  text(582,356,'Ø '+d+' mm',gold,26);
  text(137,386,'管路压力',steel,21);
  text(582,386,'活塞直径',steel,21);
 }
 function bspd({values:[p,kw]},m){
  const signal=on=>on?green:steel,out=m.trip?red:green;
  function input(y,label,value,on){
   box(12,y-44,222,88,'url(#plate)',signal(on),10);
   text(123,y-9,label,white,23);
   text(123,y+26,value,signal(on),22);
   path('M234 '+y+'h26V'+(y<130?107:160)+'H284',signal(on),5);
   circle(259,y,6,signal(on));
  }
  input(71,'重刹 ≥ 3 MPa',p.toFixed(1)+' MPa',m.hard);
  input(195,'Power > 5 kW',kw.toFixed(1)+' kW',m.power);
  path('M284 78H326A55 55 0 0 1 326 188H284Z',signal(m.both),4,'url(#plate)');
  text(328,142,'AND',signal(m.both),24);
  arrow(382,133,421,133,signal(m.both));
  box(426,79,123,108,'url(#plate)',signal(m.both),10);
  text(488,121,'延时',white,23);
  text(488,161,'0.5 s',gold,26);
  arrow(551,133,586,133,m.trip?red:steel);
  text(650,74,'SDC',white,26);
  path('M600 133L'+(m.trip?'674 96':'691 133'),out,6);
  for(const x of [600,691])circle(x,133,8,dark,out,4);
  text(646,186,m.trip?'OPEN':'CLOSED',out,24);
  text(646,221,m.trip?'已锁存':'闭合',out,22);
  text(17,285,'连续重叠',steel,23,'start');
  text(700,285,m.time.toFixed(2)+' s',signal(m.both),24,'end',true);
  box(20,307,680,31,track,edge,6);
  if(m.time)box(20,307,680*m.time,31,m.time>=.5?red:green);
  path('M360 284V348',gold,4);
  text(21,378,'0',steel,22,'start');
  text(360,378,'0.50 s 跳闸线',gold,23);
  text(700,378,'1.00 s',steel,22,'end');
 }
 function stopping({values:[,mu]},m){
  text(145,33,'前轴',steel,23);
  path('M127 54H163L186 152L207 217L183 342H107L83 217L104 152Z',edge,3,'url(#plate)');
  box(121,153,48,103,dark,steel,22);
  path('M145 140V72',steel,3,'none','8 7');
  for(const [y,lock] of [[102,m.front],[296,m.rear]]){
   strut([59,y],[231,y],12);
   for(const x of [56,234]){
    const color=lock?green:red;
    box(x-38,y-53,76,106,'url(#rubber)',color,13);
    for(const dy of [-39,-30,30,39])path('M'+[x-28,y+dy]+'h56',edge,3);
    text(x,y+8,lock?'可锁':'未锁',color,23);
   }
  }
  text(145,387,'后轴',steel,23);
  box(310,22,24,16,gold);
  text(346,39,'建压滑行',steel,22,'start');
  box(514,22,24,16,cyan);
  text(550,39,'附着制动',steel,22,'start');
  const scale=385/Math.max(m.total,m.wet);
  function bar(y,label,total){
   text(310,y,label,white,23,'start');
   text(697,y,total.toFixed(1)+' m',white,24,'end',true);
   box(310,y+17,385,36,track);
   box(310,y+17,m.build*scale,36,gold,'none',2);
   box(310+m.build*scale,y+17,(total-m.build)*scale,36,cyan,'none',2);
   text(310,y+90,m.build.toFixed(1)+' m',gold,24,'start',true);
   text(697,y+90,'+ '+(total-m.build).toFixed(1)+' m',cyan,24,'end',true);
  }
  bar(105,'当前 μ '+mu.toFixed(2),m.total);
  bar(265,'湿地 μ 0.60',m.wet);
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
  [pedal,bias,caliper,bspd,stopping][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
