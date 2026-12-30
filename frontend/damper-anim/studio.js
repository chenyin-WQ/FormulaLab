function createDamperStudio(view,inset){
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
  text(150,110,damperAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 function grid(left,top,right,bottom,cols,rows){
  box(left,top,right-left,bottom-top,dark,edge,3);
  for(let i=1;i<cols;i++)path('M'+(left+(right-left)*i/cols)+' '+top+'V'+bottom,track);
  for(let i=1;i<rows;i++)path('M'+left+' '+(top+(bottom-top)*i/rows)+'H'+right,track);
 }
 function curve(data,x,y,tint,dash){
  path('M'+data.map((v,i)=>[x(i).toFixed(1),y(v,i).toFixed(1)]).join('L'),tint,dash?3:5,'none',dash);
 }
 function marker(x,y,color){
  circle(x,y,9,color,dark,3);
  circle(x,y,3,white);
 }
 function badge(x,y,width,label){
  box(x,y-15,width,30,'#351e30',red,5);
  cross(x+16,y,6);
  text(x+32,y+6,label,red,16,'start');
 }
 function response(s,m){
  const [z,k,kg]=s.values;
  box(31,55,133,56,'url(#plate)',steel);
  text(97,90,kg+' kg',white,21);
  path('M182 58V110M176 66L182 58L188 66M176 102L182 110L188 102',cyan,3);
  path('M61 111V131M61 253V273M137 111V273',steel,6);
  const radius=15+(k-15)/6;
  let coil='M61 131';
  for(let i=0;i<14;i++)coil+='L'+[61+(i%2?radius:-radius),135+i*8.7];
  path(coil+'L61 253',gold,3+k/30);
  box(131,112,12,89,'url(#metal)');
  box(115,151,44,108,'url(#metal)',edge);
  box(122,159,30,92,'url(#oil)','none',2);
  box(132,159,10,43,'url(#metal)');
  box(122,197,30,12,'url(#metal)',dark,2);
  box(39,269,121,10,'url(#metal)');
  circle(100,310,31,dark,steel,5);
  circle(100,310,18,'url(#plate)',edge,3);
  circle(100,310,6,steel);
  path('M33 344H170',steel,5);
  for(let x=45;x<=165;x+=15)path('M'+x+' 348l-8 8',edge);
  text(100,378,k+' N/mm',gold,16);

  const T=Math.max(1.5,Math.min(4,m.settle*1.25));
  const x=t=>215+485*t/T,y=a=>342-185*a;
  grid(215,46,700,342,8,8);
  box(215,y(1.02),485,y(.98)-y(1.02),green,'none',0).setAttribute('opacity',.32);
  path('M215 '+y(1)+'H700',green,1);
  const sx=x(m.settle);
  path('M'+sx+' 46V342',gold,2,'none','6 6');
  for(const [fn,color,dash] of [[m.critical,steel,'7 6'],[m.curve,m.fault?red:gold]]){
   curve(Array.from({length:401},(_,i)=>fn(T*i/400)),i=>x(T*i/400),y,color,dash);
  }
  if(z<1){
   const peakTime=Math.PI/(m.w*Math.sqrt(1-z*z));
   if(peakTime<=T){
    const px=x(peakTime),py=y(1+m.peak);
    marker(px,py,m.fault?red:gold);
    if(m.fault)cross(px+23,py,8);
   }
  }
  text(215,36,'单位阶跃',white,16,'start');
  path('M370 30h40',steel,3,'none','7 6');
  text(420,36,'临界阻尼',steel,16,'start');
  text(696,36,'稳态 1 ±2%',green,16,'end');
  text(sx,373,'稳定 '+m.settle.toFixed(3)+' s',gold,16,sx<290?'start':sx>560?'end':'middle');
  text(696,373,T.toFixed(2)+' s',steel,16,'end');
 }
 function valveBody(){
  box(40,53,200,285,'url(#metal)',edge,10);
  box(53,62,174,267,'url(#oil)',dark,4);
  box(128,35,24,174,'url(#metal)',dark,3);
  box(53,157,174,76,'url(#plate)',steel,3);
 }
 function bleed(s,m){
  const [lsc,lsr,v]=s.values;
  valveBody();
  for(const [x,n,dir,color,name] of [[91,lsc,-1,gold,'LSC'],[189,lsr,1,cyan,'LSR']]){
   const tip=195+dir*(35-3*n);
   box(x-19,155,38,80,dark,edge,2);
   path('M'+(x-18)+' 182l10 13l-10 13Z M'+(x+18)+' 182l-10 13l10 13Z',steel,2,'url(#metal)');
   path('M'+[x-9,tip+dir*47]+'v'+(-dir*28)+'L'+[x,tip]+'l9 '+(dir*19)+'v'+(dir*28)+'Z',color,2,'url(#metal)');
   const end=195+dir*95;
   path('M'+[x,195-dir*91]+'V195L'+[x-15,195+dir*16]+'V'+end,color,3);
   path('M'+[x-22,end-dir*10]+'l7 '+(dir*10)+'l7 '+(-dir*10),color,4);
   text(x,370,name+' '+n,color,17);
  }
  const y=f=>194-f*.26;
  grid(280,46,700,342,12,8);
  box(455,46,70,296,steel,'none',0).setAttribute('opacity',.12);
  path('M280 194H700M490 46V342',steel,1.5);
  for(const [sign,n,f,color] of [[1,lsc,m.comp,gold],[-1,lsr,m.reb,cyan]]){
   const x=speed=>490+sign*700*speed;
   const speeds=[0,.05,.3];
   curve(speeds.map(speed=>sign*m.force(speed,n)),i=>x(speeds[i]),y,color);
   marker(x(v),y(sign*f),color);
  }
  text(282,36,'回弹 −'+Math.round(m.reb)+' N',cyan,16,'start');
  text(698,36,'压缩 +'+Math.round(m.comp)+' N',gold,16,'end');
  if(m.fault)badge(298,78,162,'Jacking-down');
  text(282,372,'−0.30',steel,16,'start');
  text(490,372,'LS  ±0.05 m/s',steel,16);
  text(698,372,'+0.30',steel,16,'end');
 }
 function shims(s,m){
  const [hsc,hsr,v]=s.values;
  valveBody();
  for(const [dir,n,color,name] of [[-1,hsc,gold,'HSC'],[1,hsr,cyan,'HSR']]){
   const seat=195+dir*40,lift=(13-n)*v*(dir<0?6:4.5);
   for(const side of [-1,1]){
    const port=140+side*50,tip=140+side*77;
    box(port-7,dir<0?157:195,14,38,dark,edge,1);
    const end=seat+dir*(lift+21);
    path('M'+[port,195+dir*5]+'V'+seat+'Q'+[tip+side*7,seat]+' '+[tip+side*7,end],color,3);
    path('M'+[tip+side*2,end-dir*8]+'l5 '+(dir*8)+'l5 '+(-dir*8),color,3);
    for(let j=0;j<3;j++){
     const base=seat+dir*j*6;
     path('M140 '+base+'Q'+[140+side*42,base]+' '+[tip-side*j*12,base+dir*lift*(1-j*.29)],color,4);
    }
   }
   box(122,dir<0?131:235,36,24,'url(#metal)',dark,3);
   text(140,dir<0?91:312,name+' '+n,color,17);
  }
  const x=t=>280+420*t,y=g=>194-48*g;
  grid(280,46,700,342,10,6);
  path('M280 194H700',steel,1.5);
  for(const g of [1.5,-1.5]){
   path('M280 '+y(g)+'H700',red,2,'none','7 6');
   text(g>0?690:290,y(g)-9,(g>0?'+':'−')+'1.5 g',red,15,g>0?'end':'start');
  }
  curve(Array.from({length:201},(_,i)=>m.pulse(i/200)),i=>x(i/200),y,white);
  const comp=m.comp>=m.reb,px=x(comp ? .2 : .7),py=y(comp?m.comp:-m.reb);
  marker(px,py,comp?gold:cyan);
  if(m.fault)cross(px+24,py,8);
  text(282,36,'压缩 +'+m.comp.toFixed(2)+' g',gold,16,'start');
  text(698,36,'回弹 −'+m.reb.toFixed(2)+' g',cyan,16,'end');
  text(282,372,'0',steel,16,'start');
  text(x(.4),372,'0.4',steel,16);
  text(698,372,'1.0 s',steel,16,'end');
 }
 function monotube(s,m){
  const [p]=s.values,divider=282-(p-4)*1.25;
  const tint=m.fault?red:m.margin<1?gold:cyan;
  box(49,54,194,300,'url(#metal)',edge,12);
  box(63,66,166,276,'url(#plate)',dark,5);
  box(63,66,166,divider-66,'url(#oil)',dark,3);
  box(130,31,32,129,'url(#metal)',dark,3);
  box(63,142,166,34,'url(#metal)',dark,3);
  path('M65 152H227M65 167H227',dark,4);
  box(63,divider,166,20,'url(#metal)',dark,3);
  path('M65 '+(divider+10)+'H227',dark,4);
  text(146,323,'N₂ · '+p+' bar',white,19);
  text(146,233,'回弹低压侧',tint,17);
  if(m.fault){
   for(const [x,y,r] of [[82,202,5],[99,188,3],[117,207,7],[140,193,4],[170,201,6],[189,187,3],[211,207,5],[195,247,4],[87,252,3]]){
    circle(x,y,r,dark,cyan,1.5);
    circle(x-1,y-1,1,white);
   }
   badge(86,103,120,'空化风险');
  }
  const y=bar=>222-7*bar;
  grid(305,46,700,342,4,8);
  text(307,36,'压力预算  /  bar',steel,16,'start');
  text(698,36,'蒸气压阈值',red,16,'end');
  path('M305 222H700',steel,1);
  const data=[['供压',p+1,steel],['回弹压降',-m.drop,gold],['蒸气压',m.vapor,red],['最低绝压',m.pressure,tint]];
  data.forEach(([label,value,color],i)=>{
   const x=305+(i+.5)*395/4,top=y(value);
   box(x-26,Math.min(top,222),52,Math.abs(top-222),color,'none',0).setAttribute('opacity',.72);
   path('M'+(x-26)+' '+top+'h52',color,3);
   text(x,top+(value<0?21:-11),value.toFixed(i===2||m.fault&&i===3?3:2),color,17,'middle',true);
   text(x,372,label,steel,16);
  });
  path('M305 '+y(m.vapor)+'H700',red,2,'none','6 5');
 }
 function velocity(s,m){
  const [ls]=s.values,width=640/m.bars.length;
  grid(42,58,682,330,16,4);
  box(362-width*4,58,width*8,272,steel,'none',0).setAttribute('opacity',.13);
  text(42,39,'Reb '+m.reb.toFixed(1)+'%',cyan,20,'start');
  text(362,39,'LS '+ls+'%',steel,20);
  text(682,39,'Comp '+m.comp.toFixed(1)+'%',gold,20,'end');
  m.bars.forEach((value,i)=>{
   const x=42+i*width,h=value*13.6;
   const alarm=m.bottom&&i===m.bars.length-1,color=alarm?red:x<362?cyan:gold;
   box(x+1.5,330-h,width-3,h,color,'none',1).setAttribute('opacity',.82);
   if(alarm)cross(x+width/2,312-h,7);
  });
  path('M362 58V330',white,2);
  if(m.imbalance)badge(61,88,122,m.comp>m.reb?'压缩偏多':'回弹偏多');
  text(674,83,'20%',steel,15,'end');
  text(42,370,'回弹',cyan,16,'start');
  text(282,370,'−0.05',steel,16);
  text(362,370,'0',white,16);
  text(442,370,'+0.05',steel,16);
  text(682,370,'压缩  m/s',gold,16,'end');
 }
 root=view;
 const defs=shape('defs',{});
 function gradient(id,colors,attrs={}){
  const grad=shape('linearGradient',{id,...attrs},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},grad));
 }
 gradient('plate',['#294560','#142942','#0a1729'],{x2:'32%',y2:'100%'});
 gradient('metal',['#405878','#e0f2fe','#91abc3','#465e7c','#b8cadb'],{x2:'50%',y2:'100%'});
 gradient('oil',['#144969','#0b233b','#103955'],{x2:'0%',y2:'100%'});
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [response,bleed,shims,monotube,velocity][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
