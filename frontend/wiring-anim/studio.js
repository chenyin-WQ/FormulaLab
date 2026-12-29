function createWiringStudio(view,inset){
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
  shape('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':2});
 }
 function path(d,stroke,width=2,fill='none',dash='none'){
  shape('path',{d,stroke,fill,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':dash});
 }
 function circle(cx,cy,r,fill,stroke='none',width=2){
  return shape('circle',{cx,cy,r,fill,stroke,'stroke-width':width});
 }
 function cross(x,y,r){
  shape('path',{class:'alarm',d:'M'+[x-r,y-r]+'l'+[2*r,2*r]+'m0 '+(-2*r)+'l'+[-2*r,2*r],
   stroke:'#ff6579','stroke-width':7,'stroke-linecap':'round'});
 }
 function trace(x,width,fn,count=480){
  const points=[];
  for(let i=0;i<=count;i++){
   const u=i/count;
   points.push((x+width*u).toFixed(2)+','+fn(u).toFixed(2));
  }
  return 'M'+points.join('L');
 }
 function scope(top,bottom){
  box(23,top,674,bottom-top,dark,edge,9);
  for(let x=60;x<=660;x+=50)path('M'+x+' '+top+'V'+bottom,track,1);
  for(let i=1;i<6;i++)path('M24 '+(top+i*(bottom-top)/6)+'H696',i===3?edge:track,1.5);
 }
 function wire({values:[awg,current,length]},m){
  const tint=m.fault?red:cyan,r=86*Math.sqrt(m.area/5.26),h=r*.48+15;
  text(26,44,'AWG '+awg,white,31,'start',true);
  text(383,44,'单程 '+length.toFixed(1)+' m',steel,25,'end');
  path('M34 85V66M34 75H371M371 66V85M45 69L34 75L45 81M360 69L371 75L360 81',steel,2);
  path('M368 161L466 71M368 195L466 285',edge,2,'none','7 6');
  const jacket=m.fault?'url(#hot)':'url(#jacket)';
  box(27,178-h,234,2*h,jacket,'none',4);
  shape('ellipse',{cx:261,cy:178,rx:h*.32,ry:h,fill:dark,stroke:tint,'stroke-width':2});
  for(let i=-3;i<=3;i++){
   const y=178+i*r*.13;
   box(255,y-r*.07,114,r*.14,'url(#copper)','none',2);
   circle(369,y,r*.065,'#ffca91');
  }
  for(let x=57;x<210;x+=43)path('M'+x+' 167l14 11-14 11',tint,4);
  text(140,278,current+' A  →',tint,29,'middle',true);
  text(339,278,'铜芯','#ffc58b',25);
  circle(551,178,129,'url(#plate)',edge,3);
  circle(551,178,118,dark,steel);
  for(let i=0;i<32;i++){
   const a=i*Math.PI/16,c=Math.cos(a),s=Math.sin(a);
   path('M'+[551+111*c,178+111*s]+'L'+[551+117*c,178+117*s],edge,2);
  }
  circle(551,178,r+14,jacket,tint,2);
  circle(551,178,r,'#672e1c','#ffb575');
  for(let row=-3;row<=3;row++){
   const n=7-Math.abs(row);
   for(let i=0;i<n;i++)circle(551+(i-(n-1)/2)*r*.278,178+row*r*.241,r*.134,'url(#copper)');
  }
  text(551,346,m.area+' mm²','#ffc58b',30,'middle',true);
  text(27,341,'回路 R = '+(m.r*1000).toFixed(1)+' mΩ',white,26,'start');
  box(27,365,665,9,track);
  box(27,365,Math.min(665,665*m.pct/10),9,tint);
  path('M359 355V385',gold,3);
  text(359,345,'5%',gold,22);
 }
 function bus({values:[stub,left,right]},m){
  for(const [sign,color] of [[1,cyan],[-1,gold]]){
   const cable=trace(84,552,u=>86-sign*31*Math.cos(u*12*Math.PI),240);
   path(cable,dark,13);path(cable,color,7);
  }
  for(const [x,on] of [[84,left],[636,right]]){
   text(x,32,on?'120 Ω':'开路',on?green:red,25);
   path('M'+x+' 55v12m0 38v12',steel,4);
   if(on)path('M'+x+' 67l-11 5 22 7-22 7 22 7-22 7 11 5',green,4);
   else cross(x,86,11);
   circle(x,55,5,cyan);circle(x,117,5,gold);
  }
  const end=131+stub*29;
  path('M353 59V'+end,dark,10);
  path('M353 59V'+end,cyan,4);path('M367 113V'+end,gold,4);
  circle(353,59,6,cyan);circle(367,113,6,gold);
  box(336,end-6,48,14,'url(#plate)',steel,3);
  text(397,end+8,'支线 '+stub.toFixed(1)+' m',steel,24,'start');
  text(27,210,'CAN_H',cyan,26,'start',true);
  text(177,210,'CAN_L',gold,26,'start',true);
  text(691,210,'差分 0 ↔ 2 V',steel,23,'end');
  scope(224,384);
  for(let i=-1;i<=1;i++)text(100,311-35*i,(2.5+i)+' V',steel,21,'end',true);
  // Offset the coincident recessive traces slightly so both remain visible.
  for(const [sign,color] of [[1,cyan],[-1,gold]]){
   const wave=trace(110,580,u=>{
    const bit=Math.min(u*7,6.999),high=Math.floor(bit)%2,dt=bit%1;
    const ring=bit<1?0:m.ring*Math.exp(-dt*4)*Math.sin(dt*31)*(high?1:-1);
    return 304-sign*(35*(high+ring)+1.8);
   },840);
   path(wave,color,4);
  }
 }
 function noise({values:[separate,single]},m){
  const orange='#ff993f',ground=single?steel:red;
  const hv=separate?'M150 46H337Q360 46 360 69V222':'M150 46H666';
  path(hv,'#913a0b',27);path(hv,orange,20);path(hv,'#ffd58d',4);
  text(29,55,'HV',orange,28,'start',true);
  if(!separate){
   for(const x of [186,321,456,591])path('M'+x+' 70v36m-9-10 9 10 9-10',red,4);
   for(const x of [128,634])box(x,28,18,135,'url(#jacket)',steel,4);
  }else{
   path('M396 84h30m-8-7 8 7-8 7',cyan,3);
   text(662,57,'隔离交叉',steel,24,'end');
  }
  box(106,115,573,47,dark,steel,20);
  for(let x=128;x<655;x+=17)path('M'+x+' 118l-13 18m14 22 13-18',edge,3);
  path('M101 138H682','#020409',20);path('M101 134H682','#637184',3);
  text(29,147,'LV',white,28,'start',true);
  function earth(x,on){
   path('M'+x+' 162v'+(on?36:10)+'M'+(x-19)+' 198h38m-31 9h24m-18 9h12',on?ground:edge,4);
  }
  earth(147,true);earth(623,!single);
  if(!single){
   path('M175 202H544l-13-9m13 9-13 9M544 153H175l13-8m-13 8 13 8',red,3,'none','8 5');
  }
  text(232,210,'屏蔽层',steel,24);
  text(486,210,single?'单点接地':'地环流',single?green:red,24);
  text(27,258,'传感器输出',cyan,24,'start');
  text(695,258,'耦合 '+m.emi+'  +  环路 '+m.loop,m.fault?red:steel,23,'end');
  scope(270,392);
  const base=u=>331-14*Math.sin(4*Math.PI*u);
  path(trace(28,664,base),steel,2,'none','7 6');
  path(trace(28,664,u=>{
   const d=u*4%1-.5;
   const pulse=Math.exp(-d*d*500)*Math.cos(32*d);
   return base(u)-.47*(m.emi*Math.cos(64*Math.PI*u)+m.loop*pulse);
  },800),m.fault?red:cyan,4);
 }
 function fuse({values:[rating,current]},m){
  const {melt,damage}=wiringAnim;
  const x=i=>90+564*Math.log10(i/20),y=t=>64+52*(2-Math.log10(t));
  text(16,34,'时间 / s',steel,23,'start');
  path('M182 26h36',cyan,5);text(230,34,'熔丝熔化',cyan,24,'start');
  path('M428 26h36',red,5,'none','9 7');text(477,34,'绝缘损伤',red,24,'start');
  for(let k=-3;k<=2;k++){
   const t=10**k;
   path('M90 '+y(t)+'H654',track,2);
   text(79,y(t)+7,t,steel,21,'end',true);
  }
  for(const i of [20,30,40,60,80,100,150,200]){
   path('M'+x(i)+' 64V324',track,2);
   text(x(i),352,i,steel,22,'middle',true);
  }
  path('M90 64V324H654',steel,2);
  text(370,389,'短路电流 / A  ·  双对数坐标',steel,23);
  const start=Math.max(20,rating*Math.sqrt(1+3/100));
  path(trace(90,564,u=>y(damage(20*10**u))),red,5,'none','10 7');
  path(trace(x(start),654-x(start),u=>y(melt(rating,start*(200/start)**u))),cyan,5);
  const cursor=x(current);
  path('M'+cursor+' 64V324',gold,3,'none','6 5');
  circle(cursor,y(m.smoke),8,dark,red,4);
  if(Number.isFinite(m.time))circle(cursor,y(m.time),6,cyan,dark,2);
  else cross(cursor,80,10);
 }
 function sampling({values:[f,fs]},m){
  const span=Math.max(4/f,2/fs),ink=m.fault?red:m.boundary?gold:green;
  const wave=(hz,t)=>201-103*Math.sin(2*Math.PI*hz*t);
  text(26,40,'模拟 '+f+' Hz',cyan,24,'start');
  circle(286,32,7,gold);text(307,40,'样点',gold,24,'start');
  text(692,40,m.zeros?'重建为零':('重建 '+m.dial+' Hz'),ink,24,'end');
  scope(65,337);
  path(trace(39,642,u=>wave(f,u*span),960),cyan,4);
  path(trace(39,642,u=>m.zeros?201:wave(m.folded,u*span),960),ink,5,'none','13 10');
  for(let i=0;i<=Math.floor(span*fs+1e-8);i++){
   const t=i/fs,x=39+642*t/span,v=wave(f,t);
   if(span*fs<40)path('M'+x+' 201V'+v,'#facc1566',2);
   circle(x,v,Math.min(7,260/(span*fs)),gold,dark,1);
  }
  text(28,379,'0',steel,23,'start',true);
  text(360,379,'时间 / ms',steel,24);
  text(692,379,Number((1000*span).toFixed(1)),steel,23,'end',true);
 }
 function gauge(m){
  const tint=m.fault?red:m.boundary?gold:cyan;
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
  text(150,110,wiringAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 root=view;
 const defs=shape('defs',{}),gradient=shape('linearGradient',{id:'plate',x2:'12%',y2:'100%'},defs);
 for(const [offset,color] of [['0%','#294560'],['45%','#142942'],['100%','#0a1729']]){
  shape('stop',{offset,'stop-color':color},gradient);
 }
 for(const [id,colors] of Object.entries({
  copper:['#7e3217','#ffd39b','#f19350','#a04220','#ffb375'],
  jacket:['#294058','#637c98','#243a55','#091323','#304962'],
  hot:['#822138','#ff9a91','#c03d47','#651423','#ef6263']
 })){
  const grad=shape('linearGradient',{id,x2:0,y2:'100%'},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/4,'stop-color':color},grad));
 }
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [wire,bus,noise,fuse,sampling][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
