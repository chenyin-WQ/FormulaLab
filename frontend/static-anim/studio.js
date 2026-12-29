function createStaticStudio(view,inset){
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
 function stack(x,y,width,height,parts,cap){
  box(x,y,width,height,track,'none',2);
  parts.forEach((part,i)=>{
   const w=part*width/cap;
   if(w>0)box(x,y,w,height,[cyan,gold,green][i],'none',1);
   x+=w;
  });
 }
 function legend(names){
  names.forEach((name,i)=>{
   const x=35+i*226;
   box(x,27,21,21,[cyan,gold,green][i],'none',3);
   text(x+34,47,name,white,24,'start');
  });
 }
 function design({values},m){
  const names=['目标定义','CAE 仿真','台架实测','闭环迭代'];
  const icons=[
   'M-47 0H47M0-47V47M-33 0a33 33 0 1 0 66 0a33 33 0 1 0-66 0M-15 0a15 15 0 1 0 30 0a15 15 0 1 0-30 0',
   'M-41 25L-30-19L5-38L41-18L32 22L-6 39ZM-41 25L0 5L-30-19L41-18L0 5L32 22L-41 25M-6 39L0 5L5-38',
   'M-43-36V36H44M-36 10H-24L-15-9L-5 26L7-34L17 10H38M-36-16H-25M29-16H38',
   'M-35-6A36 36 0 0 1 32-16L37-6M37-28V-6H15M35 6A36 36 0 0 1-32 16L-37 6M-37 28V6H-15M-12 0L-3 10L15-10'
  ];
  path('M94 78V40H625V78M82 65L94 78L106 65',values.every(Boolean)?green:edge,3,'none','8 7');
  box(269,19,182,42,dark,edge);
  text(360,49,'反馈修正',steel,24);
  values.forEach((v,i)=>{
   const x=94+177*i,tint=!v?red:v>=80?green:cyan;
   if(i<3){
    const line=v&&values[i+1]?cyan:red;
    path('M'+(x+72)+' 179h30m-10-10l10 10-10 10',line,4);
   }
   box(x-71,82,142,200,'url(#plate)',v?edge:red,10);
   box(x-50,81,100,4,tint);
   text(x,118,names[i],white,25);
   const g=root;
   root=shape('g',{transform:'translate('+x+' 179)'});
   path(v?icons[i]:'M-28-28L28 28M-28 28L28-28',tint,v?4:9);
   root=g;
   text(x,263,v+'%',tint,32,'middle',true);
   box(x-60,301,120,9,track);
   box(x-60,301,v*1.2,9,tint);
  });
  text(360,370,m.fault?m.result:'评委信心示意  ·  '+m.metric,m.fault?red:gold,28);
 }
 function cost({values},m){
  legend(['自制材料加工','外购成品','工装摊销']);
  const largest=Math.max(m.cost,m.actual);
  [m.parts,m.real].forEach((parts,i)=>{
   const y=102+142*i;
   text(34,y,i?'Real-Case  ·  4 件':'BOM  ·  '+values[1]+' 件',white,27,'start');
   text(682,y,(i?m.actual:m.cost).toFixed(1)+' 元/件',i?steel:gold,27,'end');
   stack(35,y+19,646,40,parts,largest);
   parts.forEach((v,j)=>text(45+225*j,y+96,v.toFixed(1)+' 元',[cyan,gold,green][j],24,'start'));
  });
  path('M35 364H681',edge);
 }
 function business({values:[price,count,fixed]},m){
  const max=Math.ceil(Math.max(price*50,fixed+m.variable*50)/400)*400;
  const x=q=>84+q*11.9,y=v=>329-252*v/max;
  const sales=q=>y(price*q),cost=q=>y(fixed+m.variable*q);
  const cross=Math.min(50,m.be??50);
  text(18,41,'万元',steel,23,'start');
  path('M129 33h41',cyan,6);text(185,41,'收入',cyan,24,'start');
  path('M296 33h41',gold,6);text(352,41,'总成本',gold,24,'start');
  text(695,41,m.be===null?'无法保本':'保本 '+Math.ceil(m.be)+' 台',m.fault?red:green,24,'end');
  for(let i=0;i<=4;i++){
   const v=max*i/4;
   path('M84 '+y(v)+'H679',i?track:steel);
   text(71,y(v)+8,v,steel,22,'end',true);
  }
  for(let q=0;q<=50;q+=10){
   path('M'+x(q)+' 77V329',q?track:steel);
   text(x(q),363,q,steel,23,'middle',true);
  }
  text(380,395,'年销量（台）',steel,22);
  function area(from,to,color){
   const points=[[x(from),sales(from)],[x(to),sales(to)],[x(to),cost(to)],[x(from),cost(from)]];
   shape('polygon',{points:points.join(' '),fill:color,'fill-opacity':.24});
  }
  area(0,cross,red);
  if(cross<50)area(cross,50,green);
  path('M84 '+sales(0)+'L679 '+sales(50),cyan,5);
  path('M84 '+cost(0)+'L679 '+cost(50),gold,5);
  if(m.be!==null&&m.be<=50)circle(x(m.be),sales(m.be),10,dark,white,3);
  path('M'+x(count)+' 77V329',white,2,'none','6 7');
  path('M'+x(count)+' '+sales(count)+'V'+cost(count),m.fault?red:green,6);
  circle(x(count),sales(count),7,cyan,dark);
  circle(x(count),cost(count),7,gold,dark);
 }
 function inspection({values},m){
  values.forEach((ok,i)=>{
   const x=127+i*233,tint=ok?green:red;
   box(x-103,34,206,271,'url(#plate)',edge,10);
   text(x,72,'GATE 0'+(i+1),steel,23,'middle',true);
   circle(x,158,66,dark,tint,3);
   const ring=circle(x,158,56,'none',tint,3);
   ring.setAttribute('stroke-dasharray','4 6');
   path(ok?'M'+(x-30)+' 157l21 22 40-46':'M'+(x-21)+' 137l42 42m0-42-42 42',tint,9);
   text(x,259,ok?'已通过':'待检查',tint,26);
   text(x,292,['安全装备','电气 / 噪声','倾斜等测试'][i],steel,22);
   box(x-95,326,190,11,track);
   box(x-95,326,190*m.waits[i]/40,11,ok?green:gold);
   text(x,379,'+'+m.waits[i]+' min',ok?green:gold,26,'middle',true);
  });
 }
 function balance(s,m){
  legend(['静态三赛','动态短项','耐久与效率']);
  m.rows.forEach(({parts,total},i)=>{
   const y=102+i*101;
   text(34,y,['当前方案','稳健完赛 · 零 DNF','追快 0.2 s · 易退赛'][i],i?steel:white,25,'start');
   // Round cumulative boundaries so the three displayed segments add up to the total.
   let sum=0;
   parts.forEach((v,j)=>{
    const points=Math.round(sum+v)-Math.round(sum);
    text(326+j*84,y,points,[cyan,gold,green][j],25,'middle',true);
    sum+=v;
   });
   text(681,y,total+' 分',i===2?red:i===1?green:gold,28,'end');
   stack(35,y+14,646,32,parts,1000);
  });
  text(35,390,0,steel,22,'start');
  text(358,390,500,steel,22);
  text(681,390,'1,000',steel,22,'end');
  path('M358 110V358',white,2,'none','4 8');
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
  text(150,110,staticAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>4?43:54,'middle',true);
  text(150,221,m.unit,white,24);
 }
 root=view;
 const defs=shape('defs',{}),gradient=shape('linearGradient',{id:'plate',x2:'12%',y2:'100%'},defs);
 for(const [offset,color] of [['0%','#294560'],['45%','#142942'],['100%','#0a1729']]){
  shape('stop',{offset,'stop-color':color},gradient);
 }
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [design,cost,business,inspection,balance][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
