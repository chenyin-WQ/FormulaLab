function createErgoStudio(view,inset){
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
  const watch=m.index===3;
  const arc=portion=>{
   const angle=(watch?-.5+2*portion:.76+1.48*portion)*Math.PI;
   return [150+106*Math.cos(angle),150+106*Math.sin(angle)];
  };
  const level=Math.max(0,Math.min(1,m.level));
  circle(150,150,146,'url(#plate)',edge,3);
  circle(150,150,127,dark,edge);
  const ticks=watch?50:40;
  for(let i=0;i<=ticks;i++){
   const [x,y]=arc(i/ticks);
   const tick=k=>[150+k*(x-150),150+k*(y-150)];
   path('M'+tick(1.24)+'L'+tick(i%5?1.3:1.34),i%5?steel:tint,i%5?2:4);
  }
  function band(p,color){
   if(watch&&p===1)circle(150,150,106,'none',color,10);
   else path('M'+arc(0)+'A106 106 0 '+(p>(watch ? .5 : 1/1.48)?1:0)+' 1 '+arc(p),color,10);
  }
  band(1,track);
  if(level)band(level,tint);
  circle(...arc(level),7,white);
  text(150,110,ergoAnim.acts[m.index].dial,steel,23);
  text(150,174,m.dial,tint,String(m.dial).length>5?35:String(m.dial).length>4?42:52,'middle',true);
  text(150,watch?212:221,m.unit,white,24);
  if(m.fault&&!watch)cross(150,252,12);
 }
 function arrow(x,y,X,Y,color,width=4){
  const a=Math.atan2(Y-y,X-x),dx=Math.cos(a),dy=Math.sin(a);
  path('M'+[x,y]+'L'+[X,Y],color,width);
  path('M'+[X-12*dx+7*dy,Y-12*dy-7*dx]+'L'+[X,Y]+'L'+[X-12*dx-7*dy,Y-12*dy+7*dx],color,width);
 }
 const rad=Math.PI/180;
 function tube(d,w=12){
  path(d,dark,w+4);
  path(d,'url(#metal)',w);
  path(d,'#d5ebff75',1.6);
 }
 function link(points,color=cyan){
  const d='M'+points.join('L');
  path(d,dark,23);path(d,color,17);path(d,'#ffffff80',3);
  for(const p of points){
   circle(...p,12,'url(#metal)',dark,3);
   circle(...p,5,dark,white);
  }
 }
 function helmet(x,y,r){
  circle(x,y,r,'url(#shell)',steel,2.5);
  const p=(a,b)=>[x+r*a,y+r*b];
  path('M'+p(.91,-.4)+'L'+p(.05,-.31)+'Q'+p(-.13,.04)+' '+p(.31,.21)+'L'+p(.98,.18),cyan,2,dark);
  path('M'+p(.55,.57)+'L'+p(.78,.5),dark,4);
  circle(...p(-.22,-.12),r*.105,'url(#metal)',dark);
 }
 function dimension(x,end,y,color){
  path('M'+[x,y-8]+'v16m0 -8H'+end+'m0 -8v16',color,2.5);
 }
 function cockpit({values:[height,tilt,gap]},m){
  const k=.265,top=363-height*k,slope=(142-top)/404,n=Math.hypot(1,slope);
  const line=x=>top+(x-96)*slope;
  const hx=183,hy=line(hx)+k*(150+gap)*n;
  const sx=hx+13,sy=hy+68,px=sx+100*Math.sin(tilt*rad),py=sy+100*Math.cos(tilt*rad);
  const normal=d=>[hx+d*k*slope/n,hy-d*k/n],ink=m.fault?red:green;
  const point=normal(150+gap);
  path('M34 363H684L637 257L500 211L260 318L96 191Z',edge,2,'url(#plate)');
  tube('M36 360L96 '+top+'V363H682L640 258L500 142V363L640 258M96 195L260 363L500 215',10);
  tube('M500 214L398 203M404 166L392 240',9);
  path('M'+[sx-40,sy-26]+'L'+[px-20,py+25]+'Q'+[px,py+40]+' '+[px+81,py+5],steel,12);
  link([[px,py],[396,py-62],[559,298],[579,266]],'#709fc1');
  link([[sx,sy],[298,sy+58],[398,203]],'#709fc1');
  path('M96 '+top+'L500 142l0 '+50*k*n+'L96 '+(top+50*k*n)+'Z','none',0,'#ff929e30');
  path('M96 '+top+'L500 142',gold,4);
  path('M96 '+(top+50*k*n)+'L500 '+(142+50*k*n),red,2,'none','8 6');
  path('M'+[hx,hy]+'L'+[sx,sy]+'L'+[px,py],cyan,5);
  for(const [x,y,d] of [[hx,hy,300],[sx,sy,200],[px,py,200]]){
   circle(x,y,d*k/2,'url(#plate)',cyan,3);
   text(x,y+7,'Φ'+d,white,d===300?23:19,'middle',true);
  }
  path('M'+normal(150)+'L'+point+'L280 30H307',ink,3);
  circle(...point,4,ink);circle(...normal(150),4,ink);
  if(m.fault)cross(point[0]+23,point[1]+5,12);
  text(321,38,'净空 '+gap+' mm',ink,25,'start');
  text(698,38,'95 百分位',cyan,24,'end');
  path('M403 '+line(403)+'L455 82H500',gold,2);
  text(516,90,'翻滚线',gold,24,'start');
  path('M70 '+top+'H44V363H70',steel,2);
  const dim=shape('text',{transform:'translate(35 219) rotate(-90)',fill:steel,'text-anchor':'middle','font-size':23});
  dim.textContent='主环 '+height+' mm';
  text(698,187,'前环',steel,23,'end');
  path('M608 179H538L500 142',steel);
  text(369,394,'座椅后倾 '+tilt+'°',cyan,24);
 }
 function pedals({values:[r,,travel]},m){
  const ink=m.short?red:green,k=.46;
  const cos=Math.sqrt(1-.12**2);
  const p=(x,y=0)=>[121+k*(x*cos-y*.12),257-k*(x*.12+y*cos)];
  const hip=p(0),knee=p(m.knee.x,m.knee.y),ankle=p(m.knee.span),foot=p(m.knee.span+150);
  const rest=p(r),end=p(r+travel);
  tube('M38 87L94 296H681L660 115',11);
  path('M68 130L109 270Q124 285 185 259',steel,19);
  path('M'+hip+'L'+end,steel,2,'none','10 6');
  if(!m.short)path('M'+knee+'L'+p(m.knee.x),cyan,3,'none','5 6');
  path('M'+hip+'L'+p(m.rest.x,m.rest.y)+'L'+p(m.rest.span)+'L'+rest,steel,5,'none','8 8');
  path('M'+rest+'l-6 -35m6 35l6 35',steel,6,'none','6 6');
  link([hip,knee,ankle]);
  path('M'+ankle+'L'+foot+'l-8 -29',ink,14);
  path('M'+end+'l-7 -36m7 36l7 36',gold,10);
  if(m.short){path('M'+foot+'L'+end,red,5,'none','5 6');cross(...end,13)}
  const arcPoint=q=>{
   const l=41/Math.hypot(q[0]-knee[0],q[1]-knee[1]);
   return knee.map((v,i)=>v+(q[i]-v)*l);
  };
  path('M'+arcPoint(hip)+'A41 41 0 0 0 '+arcPoint(ankle),gold,4);
  text(16,32,'膝角 '+m.dial+'°',gold,26,'start');
  text(702,32,'踏板行程 '+travel+' mm',white,24,'end');
  arrow(rest[0]-12,113,end[0]+8,113,gold);
  text(122,216,'髋',white,24);
  text(700,273,m.short?'差 '+m.short+' mm':'可达',ink,23,'end');
  dimension(hip[0],rest[0],318,r<915?red:cyan);
  const mid=(hip[0]+rest[0])/2;
  box(mid-87,304,174,29,dark);
  text(mid,326,'R = '+r+' mm',r<915?red:cyan,25);
  text(20,381,'制动力臂',steel,23,'start');
  box(166,361,404,20,track,edge);
  if(!m.short)box(166,361,404*m.knee.y/300,20,cyan);
  text(700,381,m.short?'未接触':Math.round(m.knee.y)+' mm',ink,24,'end');
 }
 function sight({values:[,offset]},m){
  const k=.29,x=d=>133+k*d,y=d=>90+k*d;
  const shoulder=[x(-50),y(230)],elbow=[x(m.elbow[0]-50),y(230+m.elbow[1])];
  const wx=x(m.wheelX),top=y(m.drop),grip=[wx,top+130*k],tint=offset>0?red:green;
  const nose=[x(1030),y(m.nose)],tip=[x(1800),y(665)];
  const limit=[wx,nose[0],tip[0]][['方向盘','鼻锥根部','鼻尖'].indexOf(m.obstacle)];
  path('M133 90H700V'+(90+567*m.gradient)+'Z',cyan,1,'#67e8f91a');
  path('M133 90L'+tip,gold,2,'none','7 7');
  path('M'+nose+'L'+tip+'L684 332H390Z',steel,3,'url(#plate)');
  tube('M44 119L146 330H392L'+nose,10);
  path('M198 '+y(180)+'H352L389 329',steel,2,'none','7 6');
  text(458,139,'前环顶高',steel,22);
  path('M83 142L164 306L242 305',steel,13);
  path('M105 128L171 282L290 250L391 303','#46789e',37);
  helmet(106,97,42);
  const a=Math.atan2(grip[1]-elbow[1],wx-elbow[0]);
  const arc=t=>[elbow[0]+330*k*Math.cos(a+t),elbow[1]+330*k*Math.sin(a+t)];
  path('M'+arc(-.68)+'A95.7 95.7 0 0 1 '+arc(.62),gold,3,'none','5 6');
  path('M'+grip+'L365 223',steel,8);
  box(wx+9,grip[1]-6,23,17,gold,dark,3);
  path('M'+[wx,top]+'v'+260*k,tint,11);
  link([shoulder,elbow,grip]);
  circle(...grip,21,'#67e8f922',cyan,2);
  path('M133 90L700 '+(90+567*m.gradient),cyan,4);
  circle(133,90,6,white,dark);
  circle(limit,90+(limit-133)*m.gradient,7,gold,dark);
  text(18,32,'肘角 '+Math.round(m.armAngle)+'°',white,24,'start');
  text(700,32,'遮挡点 · '+m.obstacle,gold,24,'end');
  path('M'+[wx+19,grip[1]+3]+'L354 85V63',gold,2);
  text(354,54,'快拆',gold,23);
  text(532,311,'鼻锥',steel,24);
  text(18,388,'鼻尖',white,23,'start');
  const end=95+265*Number(m.dial);
  dimension(95,end,379,red);
  path('M'+end+' 379H698',green,4);
  text((95+end)/2,366,m.dial+' m',red,22);
  text(701,366,'可见地面',green,22,'end');
 }
 function egress(s,m){
  const [release,pull,rise,land]=m.stages.map(stage=>stage.progress);
  const names=['解带','拔盘','跨环','落地'],inks=[cyan,gold,'#d0b4ff',green];
  const active=m.stages.filter(stage=>stage.end<=m.elapsed).length;
  const move=rise*rise*(3-2*rise),lift=move*88-land*15;
  const hip=[233+move*105,237-lift],shoulder=[199+move*129,143-lift*.7];
  const knee=[336+move*32,194-34*move+48*land],foot=[423-77*move,245-56*move+70*land];
  const rearKnee=[knee[0]-57*move,knee[1]-12*move+12*land];
  const rearFoot=[foot[0]-63*move,foot[1]+15*(move-land)];
  path('M65 262L110 165H156L244 245H453L473 262Z',edge,2,'url(#plate)');
  tube('M65 262L118 36L147 262H476L422 129L390 262',10);
  path('M159 110L215 249H274',steel,10);
  path('M309 128L325 185',steel,4,'none','5 6');
  path('M316 156L420 175',steel,7);
  path('M91 272H476',steel,2);
  path('M147 228L411 196',edge,8);
  if(move>0){
   link([hip,rearKnee,rearFoot],'#73a5c8');
   path('M'+rearFoot+'l-1 6h27','#73a5c8',10);
   path('M'+foot+'l-1 6h27',cyan,10);
  }
  link([shoulder,hip,knee,foot]);
  helmet(shoulder[0]-5,shoulder[1]-46,27);
  const hub=[316-50*pull,156-49*pull*pull];
  if(pull<1){
   path('M'+[hub[0]-8,hub[1]-29]+'l16 58',gold,9);
   circle(...hub,9,'url(#metal)',gold,3);
  }
  const reach=Math.sin(Math.PI*release);
  const hand=[hub[0]*(1-move)+(hip[0]+56)*move-88*reach,hub[1]*(1-move)+(hip[1]-22)*move+65*reach];
  link([shoulder,[shoulder[0]+44,shoulder[1]+48-32*pull*(1-move)],hand],'#83afdb');
  if(release<1){
   path('M165 133L'+[233-release*64,222-release*52]+'L162 237',gold,8);
   box(222-release*64,212-release*52,20,20,'url(#metal)',white,3);
  }
  circle(329,189,26,'#ff929e24',red,3);
  path('M354 188L461 146H493',red,2);
  text(508,151,'膝盖夹点',red,24,'start');
  text(699,47,active===4?'双脚落地':'0'+(active+1)+' · '+names[active],active===4?green:inks[active],28,'end');
  text(699,99,m.elapsed.toFixed(1)+' s',white,32,'end',true);
  text(699,230,m.fault?'FAIL > 5.0 s':'限时 5.0 s',m.fault?red:green,25,'end');
  const x=t=>24+96*t;
  box(24,300,672,24,track,edge);
  m.stages.forEach(({duration,progress,end},i)=>{
   const left=x(end-duration),width=duration*96-3;
   box(left,300,width,24,inks[i]+'38',inks[i],3);
   if(progress>0)box(left,300,width*progress,24,inks[i],'none',3);
   text(99+174*i,360,names[i],inks[i],23);
   text(99+174*i,390,duration.toFixed(1)+' s',white,24,'middle',true);
  });
  path('M504 279V333',red,4);
  text(515,289,'5 s',red,21,'start');
  path('M'+x(m.elapsed)+' 293v37',white,4);
 }
 function firewall({values:[height,angle,gap]},m){
  const wall=m.covered?green:red,belt=m.belt?green:red,pad=m.head?green:red;
  const top=222-height*.56;
  text(164,31,'后视 · 观察区',cyan,24);
  text(533,31,'侧视 · 锚点',cyan,24);
  path('M331 14V383',edge);
  tube('M32 316V142Q32 54 164 54T296 142V316',9);
  circle(164,138,84,'url(#shell)',white,3);
  path('M99 122Q164 141 229 122M111 173Q164 186 217 173',edge,6);
  path('M50 305V247Q52 222 164 222T278 247V305Z',steel,3,'url(#plate)');
  box(48,166,232,56,'#facc1529',gold,0);
  box(41,top,246,315-top,'#173b51dc',wall,3);
  for(let i=0;i<4;i++){
   for(const y of [top+12,302])circle(55+i*72,y,4,'url(#metal)',dark);
  }
  path('M36 222H296M36 166H296',gold,2,'none','6 6');
  path('M41 '+top+'H287',wall,5);
  text(164,111,'Φ300',white,25);
  text(164,202,'100 mm',gold,24);
  text(164,274,'防火墙',white,24);
  if(!m.covered)cross(264,177,11);
  text(164,348,'肩上 '+height+' mm',wall,24);
  text(164,385,'100 mm = 直径的 1/3',steel,22);
  const back=472-gap*.45;
  path('M'+[back-19,85]+'V185L495 309H647',edge,13);
  box(back-23,82,23,93,'url(#metal)',pad,4);
  path('M531 159L541 221L575 305',steel,40);
  helmet(540,124,68);
  dimension(back,472,123,pad);
  path('M'+[back,123]+'L409 67H352',pad,2);
  text(351,56,gap.toFixed(1)+' mm',pad,22,'start');
  const anchor=a=>[548-166*Math.cos(a*rad),222-166*Math.sin(a*rad)];
  path('M548 222L'+anchor(-20)+'A166 166 0 0 1 '+anchor(10)+'Z',green,2,'#78f5bd36');
  path('M365 222H650',steel,2,'none','6 6');
  const end=anchor(angle);
  path('M'+end+'L548 222L626 300',belt,9);
  circle(...end,10,'url(#metal)',white);
  circle(548,222,8,dark,belt,4);
  text(604,258,(angle>0?'+':'')+angle+'°',belt,24,'start');
  text(522,348,'肩带 −20° 至 +10°',belt,24);
  text(522,385,'头枕 ≤ 25.4 mm',pad,23);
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
 gradient('shell',['#f1faff','#879fba','#344965','#627c9a']);
 const plot=shape('g',{});
 return (s,m)=>{
  root=plot;plot.replaceChildren();
  [cockpit,pedals,sight,egress,firewall][s.index](s,m);
  root=inset;inset.replaceChildren();
  gauge({...m,index:s.index});
 };
}
