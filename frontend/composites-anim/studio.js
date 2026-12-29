function createCompositesStudio(view,inset){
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
  text(150,110,compositesAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
  if(m.fault)cross(150,252,12);
 }
 function arrow(x,y,X,Y,color,width=4){
  const a=Math.atan2(Y-y,X-x),dx=Math.cos(a),dy=Math.sin(a);
  path('M'+[x,y]+'L'+[X,Y],color,width);
  path('M'+[X-12*dx+7*dy,Y-12*dy-7*dx]+'L'+[X,Y]+'L'+[X-12*dx-7*dy,Y-12*dy+7*dx],color,width);
 }
 function dimension(x,X,y,label){
  path('M'+[x,y-10]+'v20m0-10H'+X+'m0-10v20',steel);
  text(Math.max(102,(x+X)/2),y-10,label,white,24);
 }
 function layup({values:[zero,bias,angle]},m){
  text(24,39,'铺层比例',white,26,'start');
  const rows=[['0°',zero,0,cyan],['90°',m.ninety,90,green],['±45°',bias,45,gold]];
  rows.forEach(([label,value,rotation,color],i)=>{
   const y=80+104*i;
   path('M23 '+(y+37)+'h148l20-37v10l-20 37H23Z',edge,2,'url(#plate)');
   const group=root;
   root=shape('g',{transform:'translate(43 '+y+') skewX(-28) scale(1 .58)'});
   box(0,0,148,64,dark,edge,0);
   for(const a of (i===2?[45,-45]:[rotation])){
    const lines=box(0,0,148,64,'url(#fiber'+a+')','none',0);
    lines.setAttribute('opacity',.23+.77*value/100);
   }
   box(0,0,148,64,'none',value?color:edge,0);
   root=group;
   text(269,y+2,label,color,26);
   text(269,y+38,value+'%',white,28,'middle',true);
   box(24,y+61,178,5,track);
   box(24,y+61,1.78*value,5,color);
  });
  const point=(a,r)=>[510+r*Math.cos(a*Math.PI/180),195-r*Math.sin(a*Math.PI/180)];
  for(const r of [145,109,73,36])circle(510,195,r,r===145?dark:'none',edge,1.5);
  for(let a=0;a<180;a+=15)path('M'+point(a,-145)+'L'+point(a,145),a%45?track:edge,1.5);
  const curve=[];
  for(let a=0;a<360;a+=2)curve.push(point(a,145*m.stiffness(a)/130).map(n=>n.toFixed(2)));
  path('M'+curve.join('L')+'Z',cyan,4,'#22d3ee38');
  arrow(...point(angle,-119),...point(angle,151),gold);
  circle(...point(angle,145*m.level),8,gold,dark,3);
  text(510,33,'90°',steel);
  text(687,204,'0°',steel);
  text(640,79,'45°',steel);
  text(510,383,'载荷 '+angle+'°',gold,27);
  if(m.fault)cross(352,67,15);
 }
 function sandwich({values:[core,n,load]},m){
  const h=20+core*2.35,t=7+n*2.3,top=200-h-t,bottom=200+h+t;
  const ink=m.fault?red:gold;
  text(227,34,load+' N',gold,27,'middle',true);
  arrow(227,48,227,top-8,gold,3+load/500);
  for(const x of [73,381]){
   path('M'+[x,bottom+1]+'l-22 32h44Z',steel,2,'url(#plate)');
   path('M'+[x-29,bottom+38]+'h58',steel,3);
  }
  box(28,200-h,398,2*h,'url(#honey)',ink,0);
  for(const [y,color] of [[top,cyan],[200+h,green]]){
   box(28,y,398,t,'url(#carbon)',color,1);
   for(let j=1;j<n;j++)path('M28 '+(y+j*t/n)+'h398',color,1);
  }
  for(const sign of [-1,1]){
   const x=227+sign*104,d=sign*39;
   arrow(x+d,200-h+12,x-d,200-h+12,ink,3);
   arrow(x-d,200+h-12,x+d,200+h-12,ink,3);
  }
  text(227,209,'芯材 '+core+' mm',white,25);
  text(228,377,'单侧 '+n+' 层 · 三点弯曲',steel,25);
  text(571,36,'正应力 / MPa',steel);
  const width=24+110*m.stress/(m.stress+160);
  path('M573 '+(top-8)+'V'+(bottom+8)+'M441 200H705',edge,2,'none','6 6');
  for(const k of [-1,1]){
   const y=200+k*(h+t),color=k<0?cyan:green;
   path('M573 '+y+'h'+(k*width)+'l'+[-k*width*t/(h+t),-k*t]+'H573Z',color,2,color+'70');
   text(572,y+(k<0?-16:36),(k<0?'压 −':'拉 +')+m.stress.toFixed(1),color,25);
  }
  box(573,200-h,Math.min(120,m.tau*80),2*h,ink+'40',ink,0);
  text(622,209,'剪切 τ',ink,24);
  text(571,377,'I ∝ h³',white,28);
  if(m.fault)cross(403,200,14);
 }
 function vacuum({values:[,leak],layer},m){
  const fills=['url(#metal)','#ac8a36','url(#carbon)','#849bb7','#426f85','url(#mesh)','#aac1d9','#2b7b93'];
  const plate=root;
  compositesAnim.layers.forEach(([name],i)=>{
   const y=363-43*i,active=i===layer,ink=active?gold:steel;
   root=shape('g',{'data-layer':i});
   box(18,y-32,675,42,active?'#facc1510':'transparent','none',4);
   path('M32 '+y+'h322l77-28v8l-77 28H32Z',active?gold:edge,2,'url(#plate)');
   path('M32 '+y+'l77-28h322l-77 28Z',active?gold:steel,active?3:1.4,fills[i]);
   if(i===4)for(let j=0;j<12;j++)circle(88+j*25,y-14,3,dark);
   if(i===7){
    path('M54 '+(y-8)+'l62-16h277l-52 17Z',cyan,2,'#67e8f922','8 5');
    for(const x of [146,232,318])arrow(x,6,x,19+24*m.delta,cyan,3);
    if(leak){
     arrow(24,13,84,52,red);
     cross(85,53,12);
    }
   }
   path('M411 '+(y-11)+'h48',active?gold:edge,2);
   circle(458,y-11,4,ink);
   text(479,y-3,'0'+(i+1),ink,23,'start',true);
   text(526,y-3,name,active?gold:white,26,'start');
   root=plate;
  });
  if(m.fault&&!leak)cross(55,35,14);
 }
 function infusion({values:[,,spacing],minutes},m){
  const w=276*m.progress,ink=m.fault?red:cyan;
  text(36,34,'进胶',cyan,25,'start');
  text(360,34,'中心排气',steel,25);
  text(684,34,'进胶',cyan,25,'end');
  box(64,75,592,193,'url(#carbon)',steel,8);
  path('M360 49V268',steel,2,'none','7 7');
  for(const dir of [1,-1]){
   const x=360-dir*276,front=x+dir*w;
   box(Math.min(x,front),78,w,187,'#0891b294','none',0);
   path('M'+[front,79]+'V264',cyan,4);
   path('M'+[x-10*dir,49]+'V248','#245477',18);
   path('M'+[x-10*dir,49]+'V248',cyan,5);
   circle(x-10*dir,59,10,dark,cyan,4);
   if(w>46)for(const y of [110,170,230])arrow(x+dir*8,y,front-dir*14,y,cyan,3);
  }
  if(m.fault){
   const atGel=276*Math.sqrt(20/m.time);
   box(84+atGel,78,552-2*atGel,187,'#e11d483d','none',0);
   cross(360,144,18);
   text(360,207,'干斑风险',red,26);
  }
  dimension(74,646,309,spacing+' mm');
  text(37,356,'Darcy · '+minutes+' min',white,24,'start');
  text(683,356,m.metric,ink,25,'end');
  box(37,371,646,12,track);
  box(37,371,646*m.progress,12,ink);
 }
 function insert({values:[diameter,ratio,force]},m){
  const scale=Math.min(4.85,312/(diameter*(ratio+.5)));
  const r=diameter*scale/2,x=31+2*r*ratio,y=201,ink=m.over?red:cyan;
  box(31,69,350,265,'url(#carbon)',edge,3);
  path('M31 69V334',m.near?red:steel,5);
  dimension(31,x,55,'e = '+(diameter*ratio).toFixed(1)+' mm');
  path('M'+x+' 55V334',steel,1.5,'none','9 5');
  // The stress field is strongest at the rim facing the free edge.
  for(let j=5;j>=1;j--){
   const radius=r+j*Math.min(8,r*.11);
   const band=circle(x-j*1.5,y,radius,m.over?'#ff506a':m.stress>10?'#ffaf37':'#22d3ee');
   band.setAttribute('opacity',.08+Math.min(1,m.stress/15)*.28);
  }
  circle(x,y,r,'url(#metal)',white,3);
  circle(x,y,r*.83,'none',edge,2);
  circle(x,y,4*scale,dark,white,2);
  path('M'+[x-.707*r,y-.707*r]+'a'+[r,r,0,0,0,0,1.414*r],m.near?red:ink,7);
  text(200,377,'D = '+diameter+' mm',white,26);
  text(556,37,'拉拔 '+force+' kN',gold,26);
  arrow(555,136,555,110-force*4,gold,5);
  const R=diameter*2.35;
  box(408,223,292,79,'url(#honey)',steel,1);
  for(const Y of [206,302])box(408,Y,292,17,'url(#carbon)',steel,1);
  box(555-R,197,2*R,55,'url(#metal)',white,4);
  box(538,160,34,80,'url(#metal)',dark,1);
  for(let i=0;i<9;i++)path('M540 '+(173+i*7)+'l30-6',edge);
  box(522,139,66,27,'url(#metal)',white,4);
  for(const sign of [-1,1]){
   const rim=555+sign*R;
   path('M'+[rim,205]+'v48h'+(-sign*(R-5)),ink,5);
   arrow(rim,195,rim,171-Math.min(37,m.stress),ink,4);
  }
  text(555,377,'盘缘剥离',ink,26);
  if(m.near)cross(31,201,14);
  if(m.over)cross(555,279,14);
 }
 root=view;
 const defs=shape('defs',{});
 for(const [id,colors] of Object.entries({
  plate:['#294560','#142942','#0a1729'],
  metal:['#405878','#e0f2fe','#91abc3','#465e7c','#b8cadb']
 })){
  const grad=shape('linearGradient',{id,x2:'32%',y2:'100%'},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},grad));
 }
 function pattern(id,width,height,fill,angle=0){
  root=shape('pattern',{id,width,height,patternUnits:'userSpaceOnUse',patternTransform:'rotate('+angle+')'},defs);
  box(0,0,width,height,fill,'none',0);
 }
 pattern('carbon',24,24,'#142638',-28);
 path('M0 6H12M12 18H24','#344c64',10);
 path('M0 3H12M12 15H24','#557089',1.5);
 pattern('honey',36,21,'#3d311e');
 path('M0 0H6L12 10.5H24L30 0H36M6 21L12 10.5M24 10.5L30 21','#c39c56',1.8);
 pattern('mesh',18,18,'#13534d');
 path('M0 0L18 18M18 0L0 18',green,1.4);
 for(const a of [0,90,45,-45]){
  pattern('fiber'+a,12,12,'none',a);
  path('M0 6H12','#7698ac',8);
  path('M0 3H12',white,1.5);
 }
 root=view;
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [layup,sandwich,vacuum,infusion,insert][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
