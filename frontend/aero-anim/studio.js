function createAeroStudio(view,inset){
 const ice='#68e6ff',gold='#ffda52',red='#ff919d',white='#edf6ff';
 const steel='#afc7df',edge='#7797b8',dark='#091423',tau=2*Math.PI;
 let c,k;
 function surface(el,W,H){
  const w=el.clientWidth,h=el.clientHeight,d=Math.min(3,window.devicePixelRatio||1);
  if(el.width!==Math.round(w*d))el.width=Math.round(w*d);
  if(el.height!==Math.round(h*d))el.height=Math.round(h*d);
  c=el.getContext('2d');
  k=Math.min(w/W,h/H)||1;
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
  c.translate((w-W*k)/2,(h-H*k)/2);c.scale(k,k);
  c.lineCap=c.lineJoin='round';
 }
 function grad(x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
 }
 const alloy=(x,w)=>grad(x,0,x+w,0,'#23354c','#8ba5be','#e1ecf7','#586e88','#192942');
 function paint(fill,col,width=1.5){
  if(fill){c.fillStyle=fill;c.fill()}
  if(col){c.lineWidth=Math.max(1/k,width);c.strokeStyle=col;c.stroke()}
 }
 function path(points,col,width,fill){
  c.beginPath();
  points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill)c.closePath();
  paint(fill,col,width);
 }
 function line(x,y,X,Y,col=steel,width=2){path([[x,y],[X,Y]],col,width)}
 function box(x,y,w,h,r,fill,col,width){
  c.beginPath();c.roundRect(x,y,w,h,r);paint(fill,col,width);
 }
 function dot(x,y,r,fill,col,width){
  c.beginPath();c.arc(x,y,r,0,tau);paint(fill,col,width);
 }
 function label(str,x,y,col=white,size=21,max=710){
  c.font='bold '+Math.max(size,11.5/k)+'px "Microsoft YaHei",system-ui,sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.lineWidth=Math.max(5,3/k);c.strokeStyle='#071121';
  c.strokeText(str,x,y,max);c.fillStyle=col;c.fillText(str,x,y,max);
 }
 function dashed(x,y,X,Y,col){
  c.setLineDash([7,8]);line(x,y,X,Y,col);c.setLineDash([]);
 }
 function bolt(x,y,r=7){
  dot(x,y,r,alloy(x-r,r*2),'#0b1829');line(x-r*.45,y+r*.4,x+r*.45,y-r*.4,dark);
 }
 function arc(x,y,r,start,end,col,width=2){
  c.beginPath();c.arc(x,y,r,start,end);paint(null,col,width);
 }
 function cross(x,y,r){
  c.save();c.shadowColor='#ff2345';c.shadowBlur=16;
  for(const col of [dark,red]){
   const w=col===red?6:11;
   line(x-r,y-r,x+r,y+r,col,w);line(x-r,y+r,x+r,y-r,col,w);
  }
  c.restore();
 }
 function arrow(x,y,X,Y,col){
  const a=Math.atan2(Y-y,X-x),length=Math.hypot(X-x,Y-y);
  if(length<1)return;
  c.save();c.translate(x,y);c.rotate(a);
  const h=Math.min(17,length*.45);
  line(0,0,length-h/2,0,col,5);
  path([[length,0],[length-h,-h*.5],[length-h,h*.5]],null,0,col);
  c.restore();
 }
 function flow(points,t,speed,color=ice){
  c.save();
  c.globalAlpha=.25;path(points,color,2);
  c.globalAlpha=.92;c.setLineDash([20,57]);c.lineDashOffset=-t*speed*1.8;
  path(points,color,3);c.restore();
 }
 function floor(y){
  line(14,y,746,y,edge,2);
  for(let x=26;x<750;x+=18)line(x,y,x-12,y+10,'#35506d',1);
 }
 function wheel(x){
  const y=286;
  dot(x,y,56,alloy(x-56,112),steel);
  dot(x,y,53,'#080e17','#25364a',3);
  dot(x,y,43,dark,'#3b4d63',2);
  dot(x,y,36,alloy(x-36,72));
  dot(x,y,32,'#101d2f');
  dot(x,y,23,'#46556a',edge);
  for(let i=0;i<10;i++){
   const a=i*tau/10;
   line(x,y,x+31*Math.cos(a),y+31*Math.sin(a),'#19283a',8);
   line(x,y,x+31*Math.cos(a),y+31*Math.sin(a),edge,2);
  }
  dot(x,y,12,dark,steel);bolt(x,y);
  arc(x,y,48,3.65,4.8,gold,3);
 }
 function car(){
  const blue=grad(0,205,0,328,'#abf3ff','#197199','#0b375b','#071526');
  c.save();c.shadowColor='#000';c.shadowBlur=16;
  box(56,336,597,6,3,'#020610');c.restore();
  // Main hoop, braces, helmet and cockpit.
  path([[361,250],[401,129],[423,129],[451,255],[407,142],[559,268]],steel,7);
  path([[282,242],[305,195],[322,195],[347,244]],edge,6);
  dot(366,200,27,alloy(339,54),steel);
  box(337,190,40,15,6,dark,ice);
  path([[82,295],[293,222],[337,227],[362,250],[400,222],[424,182],[457,206],[564,268],[574,316],[212,318],[91,308]],steel,2,blue);
  path([[84,294],[291,223],[314,225],[184,265]],null,0,'#c9f8ff');
  path([[238,310],[285,255],[405,238],[533,287],[482,322],[265,322]],edge,2,blue);
  path([[278,308],[319,267],[439,267],[482,288],[366,285],[348,308]],null,0,'#081427');
  path([[271,314],[313,277],[329,277],[303,312],[433,312]],gold,3);
  for(let j=0;j<5;j++)line(398+j*14,269,390+j*14,282,edge,3);
  path([[207,321],[490,321],[635,295],[636,303],[492,331],[201,331]],steel,2,dark);
  for(const x of [521,539])line(x,277,x+67,145,steel,6);
  path([[532,136],[670,102],[686,160],[566,175]],steel,2,blue);
  for(let y=0;y<3;y++)line(552+y*10,144+y*11,663+y*5,114+y*15,y===0?gold:ice,4);
  path([[32,313],[123,289],[129,331],[32,331]],steel,2,blue);
  line(36,322,121,305,gold,4);
  wheel(191);wheel(550);
 }
 function side(s,m){
  const [a,b,cg]=s.values;
  for(let i=0;i<4;i++)flow([[12,142+i*31],[154,142+i*28],[268,104+i*24],[424,76+i*10],[740,53+i*13]],s.time,s.index?75:a,'#699dc3');
  floor(342);car();
  if(!s.index){
   const L=Math.max(10,170*m.L/3062.5),D=Math.max(10,296*m.D/1362);
   arrow(318,229-L,318,229,ice);
   arrow(423,238,423+D,238,gold);
   label('L  '+Math.round(m.L)+' N',318,37,ice,25,185);
   label('D  '+Math.round(m.D)+' N',555,205,gold,25,200);
   label(a+' km/h →',107,37,white,24,195);
   label('L = ½ρv² · CL·A',197,389,ice,24,340);
   label('D = ½ρv² · CD·A',563,389,gold,24,340);
   return;
  }
  const x=550-3.59*m.cop,g=550-3.59*cg,col=m.fault?red:ice;
  for(const [pos,v,name] of [[191,a,'前翼'],[550,b,'后翼']]){
   arrow(pos,80,pos,80+v*52,ice);
   label(name+' '+v.toFixed(2),pos,44,ice,23,192);
  }
  dashed(g,261,g,365,gold);
  dot(g,261,13,gold,dark,4);
  line(g-9,261,g+9,261,dark,3);line(g,252,g,270,dark,3);
  label('CG  '+cg+'%',g,390,gold,24,200);
  arrow(x,141,x,237,col);
  label('CoP  '+m.cop.toFixed(1)+'%',Math.min(440,Math.max(300,x)),115,col,24,188);
  if(m.fault)cross(696,224,25);
 }
 function tunnel(s,m){
  const [h,deg,v]=s.values,throat=315-(28+h*1.1),rise=Math.tan(deg*Math.PI/180)*270;
  const edgeY=x=>throat-85*Math.max(0,(220-x)/200)**2-rise*Math.max(0,(x-450)/270);
  const top=Array.from({length:73},(_,i)=>[20+10*i,edgeY(20+10*i)]);
  const col=m.fault?red:ice;
  const pressure=grad(20,0,740,0,'#113554','#136aba','#30dffe','#185e9a','#0a213a');
  c.save();c.globalAlpha=.23+Math.min(.69,-m.dp/1700);
  path([...top,[740,315],[20,315]],null,0,pressure);c.restore();
  path([[20,edgeY(20)],[110,76],[187,63],[422,63],[573,88],[740,edgeY(740)-25],...top.slice().reverse()],steel,2,
   grad(0,64,0,throat,'#829eba','#263f5a','#0b1729','#35506d'));
  for(let i=0;i<7;i++)line(235+i*18,86,213+i*18,119,'#081625',8);
  path(top,steel,6);
  path(top.slice(43),col,5);
  for(let j=1;j<6;j++){
   const points=top.map(([x,y])=>{
    const ceiling=m.fault&&x>450?throat-(x-450)*.026:y;
    return [x,ceiling+(315-ceiling)*j/6];
   });
   flow(points,s.time,v*(.78+26/h),j%2?ice:white);
  }
  if(m.fault){
   for(let j=0;j<3;j++){
    const x=558+65*j,r=(throat-edgeY(x))*.42;
    const pts=Array.from({length:55},(_,i)=>{
     const a=s.time*5+i*.22,t=r*i/54;
     return [x+1.6*t*Math.cos(a),edgeY(x)+r+t*Math.sin(a)];
    });
    path(pts,red,4);
   }
  }
  floor(315);
  const hc=m.over[0]?red:gold;
  line(174,throat,174,315,hc,3);
  for(const y of [throat,315])line(161,y,187,y,hc,3);
  dashed(450,throat,720,throat,edge);
  arc(450,throat,107,-deg*Math.PI/180,0,col,4);
  label('侧箱 / 底板',141,119,white,23,207);
  label('扩散角 '+deg+'°',513,116,m.over[1]?red:gold,24,200);
  label(v+' km/h →',113,36,ice,24,215);
  label(h+' mm',174,369,hc,25,155);
  label('喉部低压',371,369,ice,23,165);
  label(m.fault?'分离回流':'压力恢复',626,369,col,23,188);
 }
 function blueprint(s,m){
  // Both projections use the same tire tangents and longitudinal scale.
  const [front,height,rear,gap]=s.values,u=.16,F=218,R=554,G=399;
  const nose=F-front*u,tail=R+rear*u,wing=F-gap*u,roof=G-height*u;
  const left=F-700*u,right=R+250*u,limit=G-1200*u,stop=F-75*u;
  const color=i=>m.over[i]?red:ice;
  function region(i,x,y,w,h){
   const col=color(i);
   c.save();
   if(m.over[i]){c.shadowColor='#ff224b';c.shadowBlur=13}
   box(x,y,w,h,1,col+'24',col,m.over[i]?4:2);c.restore();
  }
  function dim(i,x,y,X,Y){
   const col=color(i);
   line(x,y,X,Y,col,2);
   for(const [a,b] of [[x,y],[X,Y]]){
    if(y===Y)line(a,b-7,a,b+7,col,3);
    else line(a-7,b,a+7,b,col,3);
   }
  }
  for(let x=18;x<756;x+=25)line(x,18,x,G,'#1b334c',1);
  for(let y=24;y<=G;y+=25)line(18,y,743,y,'#1b334c',1);
  for(const x of [left,right,F,R])dashed(x,43,x,G,edge);
  dashed(56,122,699,122,edge);
  // Plan view, including the 75 mm strips across the width of each tire.
  for(const x of [F+38,R-38]){
   for(const y of [69,175]){
    for(const dy of [-26,26])line(x,y,x+dy,122,steel,2);
    box(x-50,y-15,100,30,0,'#facc1518',gold);
    box(x-38,y-14,76,28,5,'#101c2e',steel,2);
    line(x-30,y,x+30,y,edge,2);
   }
  }
  path([[nose+28,115],[303,102],[340,83],[450,83],[506,113],[tail,113],[tail,131],[506,131],[450,161],[340,161],[303,142],[nose+28,129]],steel,2,'#213c59');
  box(332,101,86,42,19,dark,edge,3);
  region(0,nose,55,wing-nose,134);
  region(2,tail-65,85,65,74);
  for(const y of [54,160])region(3,stop,y,12,30);
  if(m.over[3])line(wing,55,wing,189,red,4);
  dim(0,left,37,F,37);dim(2,R,37,right,37);
  label('前伸 ≤700',160,19,color(0),21,188);
  label('后伸 ≤250',577,19,color(2),21,185);
  label('俯视',51,118,steel,22,90);
  label('mm',704,35,steel,21,85);
  path([[stop,193],[stop,220],[265,220]],color(3),2);
  label('净空 ≥75',342,220,color(3),22,145);
  // Side elevation, with the rear zone measured from the ground.
  line(48,G,710,G,steel);
  dashed(439,limit,659,limit,color(1));dashed(439,limit,439,G,edge);
  path([[nose+22,G-25],[320,316],[372,333],[407,297],[468,338],[547,373],[540,390],[210,390]],steel,2,'#213c59');
  path([[357,331],[407,247],[420,247],[480,346]],steel,4);
  for(const x of [F+38,R-38]){
   dot(x,G-38,38,dark,steel,2);dot(x,G-38,23,'#20354b',edge);
   dot(x,G-38,6,steel);
  }
  for(const x of [tail-49,tail-36])line(x-40,341,x,roof+20,steel,3);
  region(0,nose,G-32,wing-nose,23);
  region(1,tail-73,roof,73,29);
  line(tail,roof,tail,roof+29,color(2),4);
  dim(1,634,limit,634,G);
  label('后高',693,271,color(1),22,105);
  label('≤1200',693,308,color(1),23,111);
  label('侧视',51,321,steel,22,90);
 }
 function foil(x,y,w,angle,col){
  c.save();c.translate(x,y);c.rotate(-angle*Math.PI/180);
  c.beginPath();c.moveTo(0,0);
  c.bezierCurveTo(-w*.03,-w*.09,w*.34,w*.025,w,0);
  c.bezierCurveTo(w*.58,w*.075,w*.06,w*.19,0,0);
  paint(grad(0,-w*.033,0,w*.115,'#eef8ff','#6189ad','#17324c','#0a192d'),col,3);
  line(w*.08,w*.039,w*.59,w*.039,'#15283c',2);c.restore();
 }
 function wing(s,m){
  const [deg,v]=s.values,col=m.fault?red:ice,rad=Math.PI/180;
  const base=deg*.64,flap=s.open?0:1.36*deg+4;
  const x=108+278*Math.cos(base*rad),y=232-278*Math.sin(base*rad);
  const tipX=x+144*Math.cos(flap*rad),tipY=y-144*Math.sin(flap*rad);
  const intensity=m.cd*39;
  for(let i=-3;i<=3;i++){
   const points=[[14,231+i*37],[90,231+i*37],[208,229+i*29-base*2],[x,y+i*25],[tipX,tipY+i*18]];
   for(let j=1;j<=40;j++){
    const t=j/40,dy=Math.sin(t*14-s.time*12+i*1.8)*intensity*t;
    points.push([tipX+(745-tipX)*t,tipY+i*(18+t*intensity*.34)-m.cl*t*10+dy+35*t*t]);
   }
   flow(points,s.time,v,m.fault&&Math.abs(i)<3?red:ice);
  }
  dashed(95,232,495,232,steel);
  foil(108,232,277,base,steel);
  foil(x,y,144,flap,col);bolt(x,y,9);
  dashed(108,232,108+214*Math.cos(m.angle*rad),232-214*Math.sin(m.angle*rad),gold);
  arc(108,232,165,-m.angle*rad,0,gold,4);
  label('α  '+m.angle+'°',217,305,gold,26,180);
  label(s.open?'DRS  OPEN':'DRS  CLOSED',366,51,white,24,235);
  label(v+' km/h →',109,51,ice,24,205);
  label(m.fault?'X  失速尾流':'尾流',634,337,col,23,200);
  label('CL  '+m.cl.toFixed(2),238,383,ice,24,190);
  label('CD  '+m.cd.toFixed(2),504,383,gold,24,190);
 }
 function gauge(s,m){
  const col=m.fault?red:ice,[a,b,cg]=s.values;
  dot(150,150,146,grad(0,0,0,300,'#203851','#081220','#0d1c31'),edge,2);
  dot(150,150,129,'#071423',edge);
  for(let i=0;i<60;i++){
   const t=i*tau/60,dx=Math.cos(t),dy=Math.sin(t),r=i%5?138:132;
   line(150+r*dx,150+r*dy,150+143*dx,150+143*dy,i%5?edge:col,2);
  }
  if(s.index===0||s.index===4){
   const polar=s.index===4;
   label(polar?'CL / CD':'F ∝ v²',150,60,white,24,150);
   for(let i=0;i<=4;i++){
    line(73,210-30*i,227,210-30*i,i? '#263d56':steel);
    line(73+38*i,90,73+38*i,210,i?'#263d56':steel);
   }
   if(polar){
    const pt=angle=>{
     const {cd,cl}=aeroAnim.polar(angle);
     return [73+184*cd,210-62*cl];
    };
    path(Array.from({length:17},(_,i)=>pt(i)),ice,4);
    path(Array.from({length:7},(_,i)=>pt(16+i)),red,4);
    dot(...pt(m.angle),8,gold,dark,2);
    label('CD →',154,241,gold,21,110);
   }else{
    for(const [coefficient,color] of [[b,ice],[cg,gold]]){
     const point=t=>[73+152*t,210-118*coefficient/Math.max(b,cg)*t*t];
     path(Array.from({length:41},(_,i)=>point(i/40)),color,4);
     dot(...point(a/120),7,color,dark,2);
    }
    label('v →',150,239,steel,22,105);
   }
  }else if(s.index===1){
   for(const [i,name,val,tint] of [[0,'CoP',m.cop,col],[1,'CG',cg,gold]]){
    const y=117+i*78;
    label(name+' '+val.toFixed(1)+'%',150,y-25,tint,23,185);
    box(62,y,176,13,6,'#243956');
    box(62,y,1.76*val,13,6,tint);
   }
  }else{
   const pressure=s.index===2;
   const v=pressure?Math.abs(m.dp):Math.min(...m.margins);
   const t=pressure?v/2000:(v+80)/105;
   arc(150,150,105,.77*Math.PI,2.23*Math.PI,'#263c56',10);
   arc(150,150,105,.77*Math.PI,(.77+1.46*Math.min(1,t))*Math.PI,col,10);
   label(pressure?'ΔP':'余量',150,105,steel,25,122);
   label(String(Math.round(pressure?m.dp:v)),150,157,col,40,175);
   label(pressure?'Pa':'mm',150,210,white,23,102);
  }
 }
 return (s,m)=>{
  surface(view,760,416);
  [side,side,tunnel,blueprint,wing][s.index](s,m);
  surface(inset,300,300);gauge(s,m);
 };
}
