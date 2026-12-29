function createThermalStudio(view,inset){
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
  text(150,110,thermalAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 function arrow(x,y,X,Y,color,width=4){
  const a=Math.atan2(Y-y,X-x),dx=Math.cos(a),dy=Math.sin(a);
  path('M'+[x,y]+'L'+[X,Y],color,width);
  path('M'+[X-12*dx+7*dy,Y-12*dy-7*dx]+'L'+[X,Y]+'L'+[X-12*dx-7*dy,Y-12*dy+7*dx],color,width);
 }
 function radiator({values:[speed,area,power]},m){
  const h=64+area*360,top=202-h,bottom=202+h;
  const hot=m.fault?red:'#ffb067';
  text(25,39,'冷风入口',cyan,26,'start');
  text(360,39,'风道压差  '+m.dp.toFixed(0)+' Pa',white,28);
  text(695,39,'热风出口',hot,26,'end');
  // Expanded plenum, fin pack and contracting outlet.
  path('M48 143L291 '+top+'H425L670 143V261L425 '+bottom+'H291L48 261Z',edge,3,'url(#duct)');
  for(const sign of [-1,1]){
   const y=202+sign*h;
   path('M48 '+(202+sign*59)+'L291 '+y+'H425L670 '+(202+sign*59),steel,5);
   path('M48 '+(202+sign*66)+'L291 '+(y+7*sign)+'H425L670 '+(202+sign*66),edge,3);
  }
  for(const x of [48,670])box(x-5,132,10,140,'url(#metal)',steel,3);
  box(288,top-8,142,2*h+16,'url(#metal)',white,8);
  box(298,top+9,122,2*h-18,'url(#fins)',dark,2);
  for(let x=306;x<=414;x+=18)box(x,top+6,6,2*h-12,'url(#coolant)','none',1);
  for(const sign of [-1,1]){
   const y=202+sign*h;
   box(282,y-10,154,20,'url(#metal)',steel,5);
   path('M292 '+y+'H426',sign<0?hot:cyan,6);
  }
  const width=2+speed/28;
  view.style.setProperty('--flow',(19/speed).toFixed(2)+'s');
  for(let i=-2;i<=2;i++){
   const y=202+i*(h-30)/2,lip=202+21*i;
   for(const [d,color] of [['M20 '+lip+'H66L274 '+y+'H358',cyan],['M358 '+y+'H445L652 '+lip+'H700',hot]]){
    path(d,dark,width+4);
    path(d,color,width,'none','25 15').setAttribute('class','stream');
   }
   arrow(252,y,279,y,cyan,width);
   arrow(670,lip,700,lip,hot,width);
  }
  text(29,322,'高压侧',cyan,24,'start');
  text(691,322,'低压侧',hot,24,'end');
  text(28,375,m.flow.toFixed(2)+' kg/s',white,28,'start',true);
  text(360,375,'芯体  '+area.toFixed(2)+' m²',steel,25);
  text(692,375,'产热 '+power+' kW',gold,25,'end');
  if(m.fault)cross(452,78,15);
 }
 // Shared chart scale. The limit stays labelled even when the vertical range expands.
 function chart({low,high,limit,end,axis,caption,color=red}){
  const x=v=>356+326*v/end,y=t=>304-222*(t-low)/(high-low);
  text(520,39,caption,color,26);
  box(356,82,326,222,'#081425cc',edge,0);
  for(let i=1;i<4;i++){
   path('M'+x(end*i/4)+' 82V304M356 '+(82+i*55.5)+'H682',track,1.5);
  }
  path('M356 '+y(limit)+'H682',color,3,'none','10 8');
  for(const t of [high,limit,low]){
   if(t!==limit&&Math.abs(y(t)-y(limit))<28)continue;
   text(343,y(t)+8,t,t===limit?color:steel,24,'end',true);
  }
  text(356,341,'0',steel,24);
  text(519,341,axis,white,24);
  text(682,341,end,steel,24);
  function trace(points,ink,dash='none'){
   path('M'+points.map(([v,t])=>[x(v),y(t)]).join('L'),ink,4,'none',dash);
  }
  function marker(v,t,ink){
   circle(x(v),y(t),8,ink,white,3);
  }
  return {x,y,trace,marker};
 }
 function disc({values:[count,thickness]},m){
  const heat=Math.min(1,Math.max(0,(m.temp-150)/550));
  const color=m.fault?'#ff962e':'#ff394e';
  text(145,39,'制动盘 · '+thickness.toFixed(1)+' mm',white,25);
  circle(144,202+thickness*2,126,'#263953',edge,3);
  circle(144,202,126,'url(#metal)',steel,3);
  circle(144,202,126,'url(#glow)').setAttribute('opacity',heat);
  for(const r of [82,87,112,119,123])circle(144,202,r,'none','#08142560',1.5);
  circle(144,202,78,'url(#plate)',dark,5);
  const polar=(r,a)=>[144+r*Math.cos(a),202+r*Math.sin(a)];
  for(let i=0;i<24;i++){
   const a=i*Math.PI/12;
   for(const r of [94,107])circle(...polar(r,a+r*.009),3.6,dark,'#ffffff66',1);
   if(i%4===0){
    path('M'+polar(32,a)+'L'+polar(67,a+.22),edge,16);
    circle(...polar(65,a+.22),8,'url(#metal)',dark,2);
    circle(...polar(65,a+.22),3,dark);
   }
  }
  circle(144,202,38,'url(#metal)',dark,3);
  circle(144,202,26,dark,edge,3);
  if(m.fault)cross(144,202,13);
  text(144,378,'第 '+count+' 脚 · '+m.dial+' °C',m.fault?red:gold,24);
  const c=chart({low:0,high:Math.max(800,Math.ceil((m.temp+30)/100)*100),limit:650,end:12,axis:'重刹次数',caption:'热衰退线 650 °C'});
  c.trace(m.points,m.fault?color:cyan);
  c.marker(count,m.temp,m.fault?red:gold);
  text(519,381,'两脚之间冷却 6 s',steel,23);
 }
 function battery({values:[current,,speed]},m){
  const tint=m.fault?red:cyan;
  text(140,39,'96 串 × 8 并',white,26);
  path('M20 115L66 80H266V269L220 304H20Z',steel,2,'url(#plate)');
  path('M20 115H220L266 80M220 115V304',edge,3);
  for(let j=0;j<4;j++)for(let i=0;i<5;i++){
   const x=85+36*i-12*j,y=96+37*j;
   box(x-15,y,30,80,'url(#cell)',dark,4);
   box(x-14,y,28,77,tint).setAttribute('opacity',Math.min(.8,.1+(m.temp-30)/62));
   shape('ellipse',{cx:x,cy:y,rx:15,ry:7,fill:'url(#metal)',stroke:dark,'stroke-width':2});
   shape('ellipse',{cx:x,cy:y,rx:8,ry:4,fill:tint,stroke:dark,'stroke-width':2});
  }
  box(20,259,200,45,'url(#plate)',steel);
  text(120,290,current+' A RMS',white,25,'middle',true);
  if(speed>0)for(let i=0;i<3;i++)arrow(19+i*70,338,37+i*70+speed*3,315,cyan,3+speed/5);
  text(141,381,'风冷 '+speed+' m/s',steel,24);
  const c=chart({low:30,high:Math.max(75,Math.ceil((m.temp+3)/10)*10),limit:60,end:22,axis:'里程 / km',caption:'热切断线 60 °C'});
  const curve=(a,b)=>Array.from({length:51},(_,i)=>{
   const km=a+(b-a)*i/50;
   return [km,m.at(km)];
  });
  c.trace(curve(0,m.cutoff??22),cyan);
  if(m.fault){
   c.trace(curve(m.cutoff,22),red,'8 9');
   cross(c.x(m.cutoff),c.y(60),12);
  }
  c.marker(22,m.temp,tint);
  text(519,381,m.fault?'虚线 · 未切断外推':'22 km · '+m.dial+' °C',tint,24);
 }
 function tire(s,m){
  const heatColor=t=>t<70?cyan:t>90?red:green;
  const tread=shape('linearGradient',{id:'tread'});
  m.band.forEach((t,i)=>{
   const hue=Math.min(210,Math.max(0,360-3.7*t));
   shape('stop',{offset:(i+.5)/3,'stop-color':'hsl('+hue+',88%,54%)'},tread);
  });
  box(24,60,450,260,'url(#rubber)',edge,75);
  box(47,70,404,240,'url(#tread)',dark,51);
  box(47,70,404,240,'url(#rubber)','none',51).setAttribute('opacity',.38);
  for(const x of [181,317])path('M'+x+' 71V309',dark,8);
  for(let i=0;i<7;i++){
   const y=91+32*i;
   for(const sign of [-1,1]){
    const x=249+sign*79;
    path('M'+[x,y]+'l'+[sign*45,12]+'h'+(sign*57),dark,6);
    path('M249 '+y+'l'+[sign*52,15],dark,4);
   }
  }
  text(599,37,'工作窗 / °C',white,25);
  const y=t=>319-(t-40)*3.25;
  box(535,59,86,260,'url(#scale)',steel,5);
  box(532,y(90),92,65,'#0c513c',green,2);
  for(const t of [120,90,70,40]){
   path('M625 '+y(t)+'h11',steel,2);
   text(645,y(t)+8,t,t===70||t===90?green:steel,24,'start',true);
  }
  m.band.forEach((t,i)=>{
   const x=114+135*i,ink=heatColor(t);
   text(x,37,['内侧','中间','外侧'][i],white,26);
   path('M'+x+' 53V333',white,2,'none','5 10');
   circle(x,190,15,dark,white,3);
   circle(x,190,7,ink);
   text(x,370,t.toFixed(1)+'°',ink,30,'middle',true);
   circle(551+i*27,y(t),10,ink,dark,4);
  });
  text(599,370,'70–90 °C',green,26);
 }
 function cap({values:[pressure]},m){
  const tint=m.fault?red:cyan;
  text(143,39,'水箱盖剖面',white,26);
  box(47,97,192,214,'url(#plate)',steel,9);
  box(61,104,164,210,dark,edge);
  box(20,73,246,36,'url(#metal)',white,9);
  for(let i=0;i<16;i++)path('M'+(33+i*14)+' 81v19',edge,3);
  box(94,109,98,17,'url(#metal)',edge);
  const top=127+pressure*20;
  box(110,121,66,top-118,'url(#metal)',edge,1);
  const spring=[[143,top]];
  for(let i=0;i<=10;i++)spring.push([143+(i%2?47:-47),top+(220-top)*i/10]);
  path('M'+spring.join('L'),edge,11);
  path('M'+spring.join('L'),steel,5);
  box(62,219,162,17,'url(#metal)',white);
  box(56,235,174,10,'#263d55',edge,3);
  box(62,246,162,68,tint+'38',tint,2);
  for(const x of [91,143,195])arrow(x,300,x,258,tint,5);
  if(m.fault){
   for(let i=0;i<6;i++)circle(109+i%2*58,257+9*i,3+i*.7,'none',red,2);
   cross(248,278,13);
  }
  text(143,352,'开启表压',steel,24);
  text(143,387,pressure.toFixed(1)+' bar',white,28,'middle',true);
  const c=chart({low:85,high:145,limit:110,end:1.8,axis:'表压 / bar',caption:'冷却液 110 °C',color:gold});
  const points=Array.from({length:46},(_,i)=>[i*.04,m.at(i*.04)]);
  c.trace(points,cyan);
  path('M'+c.x(pressure)+' 304V'+c.y(m.temp),white,2,'none','6 7');
  c.marker(pressure,m.temp,tint);
  text(519,381,'沸点较常压 +'+(m.temp-m.at(0)).toFixed(1)+' °C',cyan,23);
 }
 root=view;
 const defs=shape('defs',{});
 function gradient(id,colors,attrs={x2:'32%',y2:'100%'}){
  const grad=shape('linearGradient',{id,...attrs},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},grad));
 }
 gradient('plate',['#294560','#142942','#0a1729']);
 gradient('metal',['#405878','#e0f2fe','#91abc3','#465e7c','#b8cadb']);
 gradient('duct',['#0e5f85','#16334a','#562e25'],{});
 gradient('cell',['#25364d','#8096ac','#33455c','#14293d'],{});
 gradient('rubber',['#040811','#314254','#090f17','#26354a','#040811'],{});
 gradient('coolant',['#ff884d','#e6e9be','#50daff'],{x2:0,y2:1});
 gradient('scale',['#ff4659','#ffae43','#62ecc4','#1187c4'],{x2:0,y2:1});
 const glow=shape('radialGradient',{id:'glow'},defs);
 const stops=[.55,.68,.81,.9,1].map(offset=>shape('stop',{offset},glow));
 root=shape('pattern',{id:'fins',patternUnits:'userSpaceOnUse',width:18,height:12},defs);
 box(0,0,18,12,dark,'none',0);
 path('M0 0L9 6L18 0M0 6L9 12L18 6','#759abd',2);
 root=view;
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  if(s.index===1){
   const hot=Math.max(0,Math.min(1,(m.temp-420)/360));
   const palette=['#401622','#a51f32','rgb(255,'+(30+115*hot)+',20)','rgb(255,'+(51+153*hot)+',48)','#9c231b'];
   stops.forEach((stop,i)=>stop.setAttribute('stop-color',palette[i]));
  }
  [radiator,disc,battery,tire,cap][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
