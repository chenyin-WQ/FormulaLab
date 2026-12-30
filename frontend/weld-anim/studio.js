function createWeldStudio(view,inset){
 const cyan='#67e8f9',gold='#facc15',red='#ff929e',white='#eef6ff',steel='#bed2e9';
 const dark='#081425',edge='#476584',plate='url(#plate)',metal='url(#metal)',tube='url(#tube)';
 let root=view;
 function shape(tag,attrs,parent=root){
  const node=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);
  parent.append(node);
  return node;
 }
 function text(x,y,value,fill=white,size=24,anchor='middle'){
  shape('text',{x,y,fill,'font-size':size,'text-anchor':anchor}).textContent=value;
 }
 function path(d,stroke,width=2,fill='none',dash='none'){
  return shape('path',{d,stroke,fill,'stroke-width':width,'stroke-linejoin':'round','stroke-linecap':'round','stroke-dasharray':dash});
 }
 function box(x,y,width,height,fill,stroke='none',rx=5){
  return shape('rect',{x,y,width,height,rx,fill,stroke,'stroke-width':2});
 }
 function circle(cx,cy,r,fill,stroke='none',width=2){
  return shape('circle',{cx,cy,r,fill,stroke,'stroke-width':width});
 }
 function oval(cx,cy,rx,ry,fill,stroke='none'){
  return shape('ellipse',{cx,cy,rx,ry,fill,stroke,'stroke-width':2});
 }
 function cross(x,y,r){
  path('M'+[x-r,y-r]+'l'+[2*r,2*r]+'m0 '+(-2*r)+'l'+[-2*r,2*r],dark,12);
  path('M'+[x-r,y-r]+'l'+[2*r,2*r]+'m0 '+(-2*r)+'l'+[-2*r,2*r],'#ff6377',7).setAttribute('class','alarm');
 }
 function dimension(x,y,X,Y,color){
  const a=Math.atan2(Y-y,X-x),dx=7*Math.sin(a),dy=-7*Math.cos(a);
  path('M'+[x,y]+'L'+[X,Y]+'M'+[x-dx,y-dy]+'l'+[2*dx,2*dy]+'M'+[X-dx,Y-dy]+'l'+[2*dx,2*dy],color,3);
 }
 const defs=shape('defs',{});
 function gradient(id,colors,attrs={},radial=false){
  const g=shape(radial?'radialGradient':'linearGradient',{id,...attrs},defs);
  colors.forEach((color,i)=>shape('stop',{offset:i/(colors.length-1),'stop-color':color},g));
 }
 const alloy=['#314866','#849cb4','#e4f3ff','#98b1cb','#506580','#223852','#667f99'];
 gradient('tube',alloy);
 gradient('metal',alloy,{x2:0,y2:'100%'});
 gradient('plate',['#375472','#172d48','#0a1628'],{x2:'35%',y2:'100%'});
 gradient('rim',['#59738e','#effaff','#4d6984','#b8d0e8'],{x2:'75%',y2:'100%'});
 gradient('ceramic',['#693e50','#ffbaa5','#d5796c','#864951','#41273b']);
 gradient('pool',['#ffffff','#fff3a8','#ff942f','#d24c19'],{},true);
 gradient('flare',['#fff','#a4eaff','#5ca5ff70','#346bff00'],{},true);
 gradient('heat',['#ff8b36b0','#ef521a44','#e4461300'],{},true);
 const hatch=shape('pattern',{id:'section',width:10,height:10,patternUnits:'userSpaceOnUse'},defs);
 shape('path',{d:'M0 10L10 0',stroke:'#c4e3ff','stroke-width':2,opacity:.55},hatch);
 const plot=shape('g',{});
 function gauge(act,m){
  const ink=m.fault?red:cyan;
  function point(t,r=106){
   const a=(.76+1.48*t)*Math.PI;
   return [150+r*Math.cos(a),150+r*Math.sin(a)];
  }
  circle(150,150,146,plate,edge,3);
  circle(150,150,127,dark,edge);
  for(let i=0;i<=40;i++){
   path('M'+point(i/40,131)+'L'+point(i/40,i%5?137:142),i%5?steel:ink,i%5?2:4);
  }
  function arc(p,color){
   path('M'+point(0)+'A106 106 0 '+(p>1/1.48?1:0)+' 1 '+point(p),color,10);
  }
  arc(1,'#273e5a');
  if(m.level)arc(m.level,ink);
  path('M'+point(m.limit,96)+'L'+point(m.limit,119),gold,5);
  circle(...point(m.level),7,white);
  text(150,109,act.dial,steel,23);
  text(150,173,m.dial,ink,m.dial.length>4?42:52);
  text(150,214,m.unit,white,24);
  if(m.fault)cross(150,254,12);
 }
 function fit([gap,diameter,angle],m){
  const ink=m.fault?red:cyan,x=218,y=254,r=119,w=diameter*3.1;
  const left=x-w,right=x+w,base=y-Math.sqrt(r*r-w*w),end=base-gap*17;
  circle(x,y,r,'url(#rim)',steel);
  circle(x,y,r-13,plate,dark,3);
  circle(x,y,r-19,dark,edge);
  path('M54 254H382M218 60V392',edge,1.5,'none','18 6 3 6');
  path('M'+[left,base]+'A119 119 0 0 1 '+[right,base]+'V'+end+'A119 119 0 0 0 '+[left,end]+'Z','none',0,ink+'66');
  path('M'+[left,55]+'H'+right+'V'+end+'A119 119 0 0 0 '+[left,end]+'Z',steel,2,tube);
  oval(x,55,w,12,'url(#rim)',steel);
  oval(x,55,w-9,8,dark);
  path('M'+[left,end]+'A119 119 0 0 1 '+[right,end],ink,4);
  dimension(left,23,right,23,steel);
  box(x-32,7,64,30,dark);
  text(x,31,'Ø '+diameter,white,23);
  text(26,98,'支管',steel,24,'start');
  path('M84 90H'+left,steel);
  text(x,247,'主管端面',white,25);
  text(x,284,'4130 CrMo',steel,23);
  const focusY=(end+base)/2;
  circle(right,focusY,31,'#08142542',ink,3);
  path('M'+[right+30,focusY-7]+'L417 104M'+[right+27,focusY+15]+'L417 293',ink,1.5,'none','6 6');
  box(416,53,286,289,plate,edge,16);
  text(559,34,'鱼口根部放大',steel);
  const top=247-gap*34,bevel=92*m.slope;
  box(433,247,252,55,metal,steel,1);
  box(433,247,252,55,'url(#section)','none',1);
  const wall='M462 71H554V'+(top-bevel)+'L462 '+top+'Z';
  path(wall,steel,2,tube);path(wall,'none',0,'url(#section)');
  path('M462 247V'+top+'L554 '+(top-bevel)+'V247Z',ink,2,ink+'55');
  path('M462 '+top+'H658M555 247H658',steel,1.5,'none','6 5');
  dimension(627,top,627,247,ink);
  text(624,100,angle+'°',gold,27);
  path('M612 114L'+[548,top-bevel+3],gold,2);
  text(559,331,'间隙 '+m.dial+' mm',ink,24);
  if(m.fault)cross(right+1,focusY,15);
  text(559,384,m.fault?'×  超过 1.0 mm':gap||angle?'着色区需填充':'根部贴合',ink,25);
 }
 function heat([amps,volts,speed],m){
  const k=Math.sqrt(m.level),x=418,y=245,w=37+57*k,h=12+21*k;
  box(30,146,660,198,metal,steel,12);
  box(30,146,660,198,'#071b3599');
  path('M32 245H689',dark,6);
  oval(x,y,198*k+54,142*k,'url(#heat)');
  const colors=['#ffd677','#69acff','#bdc8d3'];
  colors.forEach((color,i)=>{
   const b=h+(3-i)*20*k;
   path('M47 '+(y-b)+'H418C'+[x+w+106*k-i*22*k,y-b]+' '+[x+w+106*k-i*22*k,y+b]+' 418 '+(y+b)+'H47Z',color,2,color+'99');
  });
  box(43,y-h,375,2*h,'url(#rim)',steel,h);
  for(let a=62;a<x-w*.6;a+=16){
   path('M'+[a,y-h+2]+'q'+[-26, h-2,0,2*h-4],'#3c536d',4);
   path('M'+[a+4,y-h+3]+'q'+[-26,h-3,0,2*h-6],'#ebf7ff',2);
  }
  oval(x,y,w,h+3,'url(#pool)','#fff3c8');
  const tip=210-4*(volts-9);
  oval(x,224,50+amps*.55,54+amps*.26,'url(#flare)');
  path('M418 '+tip+'L393 242Q418 257 443 242Z',cyan,2,'#dafaffc9');
  path('M418 '+tip+'V243',white,8);
  box(379,5,78,65,tube,steel,2);
  path('M408 122H428V'+(tip-18)+'L418 '+tip+'L408 '+(tip-18)+'Z',steel,2,tube);
  path('M352 49H484L461 146H375Z','#ffc5b7',2,'url(#ceramic)');
  oval(418,49,66,8,'url(#ceramic)','#f6b6ae');
  path('M375 146Q418 154 461 146','#ffa891',5);
  text(31,39,'TIG  ·  '+amps+' A',white,28,'start');
  text(31,87,'热影响区 HAZ',gold,25,'start');
  path('M105 100V'+(y-h-52*k),gold,2);
  circle(105,y-h-52*k,4,gold);
  text(693,43,speed+' mm/min',cyan,25,'end');
  path('M519 68H681l-15 -10m15 10l-15 10',cyan,4);
  text(679,159,'电弧',white,24,'end');
  path('M610 151H544L442 216',white);
  text(682,288,'熔池',white,24,'end');
  path('M610 280H558L'+[x+w-9,y+8],white);
  ['草黄','蓝','灰'].forEach((label,i)=>{
   box(64+i*190,364,38,15,colors[i]);
   text(114+i*190,381,label,white,24,'start');
   if(i<2)text(214+i*190,380,'→',steel);
  });
 }
 function sequence([mode,stiffness],m){
  const ink=m.fault?red:cyan,bow=m.shift*7,twist=bow*.52;
  const points=[[116,107],[360,107+bow],[604,107+twist],[604,291-twist],[360,291+bow*.65],[116,291]];
  const order=[[1,2,3,4,5,6],[1,5,3,6,2,4],[1,3,5,2,4,6]][mode];
  box(32,52,656,301,plate,edge,16);
  for(let x=56;x<690;x+=38){
   for(let y=74;y<350;y+=42)circle(x,y,3.5,dark,edge,1);
  }
  for(const x of [116,604]){
   for(const y of [107,291]){
    const left=x===116?44:626;
    box(left,y-23,50,46,metal,steel,5);
    circle(left+25,y,12,dark,edge);
    path('M'+[left+16,y]+'h18',steel,4);
    box(x-19,y-19,38,38,dark,gold,4);
    box(left,y+29,50,6,dark);
    box(left,y+29,stiffness*.5,6,gold);
   }
  }
  function member(a,b){
   const d='M'+points[a]+'L'+points[b];
   path(d,dark,22);path(d,'#6986a6',16);path(d,'#daebfc',5);
  }
  member(0,4);member(4,2);member(1,4);
  points.forEach((_,i)=>member(i,(i+1)%6));
  path('M90 107H630V291H90Z',cyan,2.5,'none','9 7');
  points.forEach(([x,y],i)=>{
   circle(x,y,13,'url(#rim)',dark,3);
   circle(x,y,6,gold,dark);
   const labelY=i<3?y-36:Math.min(334,y+36);
   circle(x,labelY,17,dark,gold);
   text(x,labelY+8,order[i],gold,23);
  });
  text(32,34,'俯视 · 点固后按序焊接',steel,24,'start');
  text(687,34,'偏移 '+m.dial+' mm',ink,25,'end');
  dimension(425,107,425,107+bow,ink);
  path('M360 '+(107+bow)+'H444',ink,2,'none','5 6');
  if(m.fault)cross(470,99+bow/2,12);
  text(39,388,'虚线为基准',cyan,23,'start');
  text(683,388,'夹具刚度 '+stiffness+'%',gold,23,'end');
 }
 function fillet([depth,throat,wall],m){
  const x=209,y=252,t=wall*47,a=throat*47,leg=a*Math.SQRT2;
  const toe=x+leg,d=depth*47,ink=m.thin?red:cyan,notch=m.notch?red:gold;
  const base='M40 252H'+toe+'q9 '+(2*d)+' 20 0H664V'+(y+t)+'H40Z';
  path(base,steel,2,metal);path(base,'none',0,'url(#section)');
  box(x-t,28,t,y-28,tube,steel,1);
  box(x-t,28,t,y-28,'url(#section)','none',1);
  path('M209 252V'+(y-leg)+'L'+[toe,y]+'Z','#ffe5a5',3,'url(#rim)');
  const foot=[x+leg/2,y-leg/2],pore=[x+leg*.18,y-leg*.56];
  circle(...pore,7,dark,white);
  circle(pore[0]+10,pore[1]+8,3,dark);
  path('M'+pore+'L418 42H474',steel);
  text(488,50,'气孔示例',steel,24,'start');
  dimension(x,y,...foot,ink);
  circle(x,y,5,gold,dark);
  path('M'+foot+'L450 106H476',ink);
  text(488,114,'喉厚 '+throat.toFixed(1)+' mm',ink,24,'start');
  path('M'+[toe-7,y]+'h50',white,2,'none','5 5');
  if(depth>0){
   path('M'+[toe,y]+'q9 '+(2*d)+' 20 0',notch,4);
   for(let i=1;i<=3;i++){
    path('M'+[toe-4-i*5,y+7*i]+'q'+[14+i*5,d*2,28+i*10,0],notch,2);
   }
  }
  path('M'+[toe+10,y+d]+'L471 186H487',notch,2);
  text(497,194,'咬边 '+depth.toFixed(2)+' mm',notch,23,'start');
  if(m.notch)cross(toe+48,y-9,11);
  dimension(611,y,611,y+t,white);
  text(527,y+t/2+8,'t = '+wall.toFixed(1),white,24);
  path('M209 252L134 309H80',gold,2);
  text(108,339,'焊根',gold,23);
  text(40,390,'母材壁厚 t = '+wall.toFixed(1)+' mm',steel,23,'start');
  text(670,390,depth?'缺口处应力集中':'焊趾无咬边',notch,23,'end');
 }
 function penetrant([clean,dwell,length],m){
  const ink=m.short?red:cyan;
  const names=['预清洁','涂渗透剂','擦除余液','显像'];
  const english=['Pre-clean','Penetrant','Wipe','Developer'];
  const half=length*15;
  for(let i=0;i<4;i++){
   const x=9+i*178,c=x+84;
   text(c,32,(i+1)+'  '+names[i],i===3?gold:white,24);
   text(c,62,english[i],steel,21);
   box(x,81,168,206,i===3?'#f0f4f5':tube,edge,9);
   box(x+53,83,62,202,i===3?'#e0e6e9':'url(#rim)','none',12);
   for(let j=0;j<11;j++){
    path('M'+[x+57,93+17*j]+'q27 22 54 0',i===3?'#c0ced8':'#53708e',3);
   }
   if(i===1)box(x+1,82,166,204,'#c7002adc');
   for(let j=0;j<Math.round((100-clean)*.55);j++){
    circle(x+10+(j*67)%145,94+(j*43)%181,2+j%5,i===3?'#ae14344a':'#42281c80');
   }
   if(length){
    const bend=Math.min(1,half/28);
    const crack='M'+[c-8*bend,184-half]+'l'+[14*bend,.56*half,-17*bend,.29*half,18*bend,.65*half,-10*bend,.5*half];
    if(i===3){
     for(const [width,opacity] of [[24,.15],[12,.38],[5,1]]){
      path(crack,'#c80430',width).setAttribute('opacity',opacity*m.contrast);
     }
    }else path(crack,i===0?dark:'#790827',i===1?5:2);
   }
  }
  for(const x of [182,360,538]){
   circle(x,184,15,dark,edge);
   path('M'+[x-6,184]+'h12l-6 -6m6 6l-6 6',white,3);
  }
  text(93,323,clean+'%',white,25);
  text(271,323,dwell+' min',ink,25);
  text(449,323,'保留缝内液',steel,22);
  text(627,323,m.crack?'红色线迹':'无线迹',m.crack?red:cyan,23);
  box(15,349,690,46,dark,edge,9);
  text(32,380,'荧光法对照 · UV-A',steel,22,'start');
  box(247,354,224,36,'#202044','#575098',6);
  if(length){
   const trace='M'+[359-half,372]+'l'+[.58*half,-6,.45*half,10,.47*half,-7,.5*half,4];
   path(trace,'#9cff56',15).setAttribute('opacity',m.contrast*.25);
   path(trace,'#cdff68',5).setAttribute('opacity',m.contrast);
  }
  text(686,380,m.short?'停留不足 5 min':m.crack?'荧光线迹':'无线迹',ink,22,'end');
 }
 return (state,m)=>{
  root=plot;plot.replaceChildren();
  [fit,heat,sequence,fillet,penetrant][state.index](state.values,m);
  root=inset;inset.replaceChildren();
  gauge(weldAnim.acts[state.index],m);
 };
}
