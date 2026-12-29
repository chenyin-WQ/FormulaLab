function createVdStudio(view,inset){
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
  c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.strokeStyle='#071121';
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
 function tire(x,y,w,h,angle=0){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(w/42,h/84);
  box(-21,-42,42,84,9,grad(-21,0,21,0,'#030811','#36465b','#152335','#36465b','#030811'),steel,1.6);
  for(const u of [-13,-6,6,13])line(u,-39,u,39,'#050c16',2);
  for(let v=-32;v<=32;v+=13){
   for(const u of [-1,1])line(19*u,v,14*u,v+4,edge,1);
  }
  c.restore();
 }
 // Top view. Track = 180, wheelbase = 225 in local coordinates.
 function car(x,y,scale,inner=0,outer=0){
  c.save();c.translate(x,y);c.scale(scale,scale);
  for(const j of [0,225]){
   for(const side of [-1,1]){
    for(const v of [-32,32])line(90*side,j,18*side,j+v,steel,4);
    line(90*side,j,0,j,edge,4);
    tire(90*side,j,38,75,j?0:-(side<0?inner:outer)*Math.PI/180);
   }
  }
  for(const [w,v] of [[105,-54],[75,267]]){
   box(-w,v,w*2,17,4,grad(0,v,0,v+17,'#84a7ca','#102338','#294260'),steel);
   for(const u of [-w,w])line(u,v-3,u,v+20,gold,4);
  }
  path([[-11,-48],[11,-48],[26,59],[60,83],[54,153],[28,192],[12,267],[-12,267],[-28,192],[-54,153],[-60,83],[-26,59]],ice,2,
   grad(-60,0,60,0,'#152837','#1b6887','#18425d','#8fe6f5','#1e7296','#132437'));
  for(const side of [-1,1])line(side*49,94,side*44,142,dark,9);
  box(-22,64,44,93,21,dark,steel,3);dot(0,120,16,gold,white);
  line(0,-36,0,45,gold,5);line(0,175,0,249,steel,4);
  c.restore();
 }
 function friction({values:[fx,fy]},m){
  const x=225,y=200,u=157/Math.max(m.limit,Math.abs(fx),Math.abs(fy),2000);
  const X=x+fx*u,Y=y-fy*u,r=m.limit*u,col=m.fault?red:gold;
  for(let i=-3;i<=3;i++){
   line(x+i*50,36,x+i*50,364,'#223953',1);
   line(61,y+i*50,389,y+i*50,'#223953',1);
  }
  dot(x,y,r,'#124c624d',ice,4);
  for(let i=0;i<36;i++){
   const a=i*tau/36,l=r-(i%3?4:9);
   line(x+l*Math.cos(a),y+l*Math.sin(a),x+r*Math.cos(a),y+r*Math.sin(a),ice,1);
  }
  line(37,y,415,y,steel);line(x,28,x,376,steel);
  label('Fx',437,y,steel);label('Fy',x,15,steel);
  dashed(X,y,X,Y,steel);dashed(x,Y,X,Y,steel);
  arrow(x,y,X,Y,col);dot(x,y,6,white,dark);
  if(m.fault)cross(X,Y,14);
  else if(m.force>0)dot(X,Y,6,col,dark);
  c.save();c.translate(579,113);c.rotate(.18);
  tire(0,0,105,160);box(-42,-48,84,96,12,'#67e8f920',ice,3);
  for(let v=-36;v<=36;v+=12)line(-36,v,36,v,ice,1);
  c.restore();
  label('μ · Fz',579,229,ice,24);
  label(Math.round(m.limit)+' N',579,266,white,30);
  line(488,295,670,295,edge);
  label(m.fault?'需求 > 上限':'需求 ≤ 上限',579,330,col,23,206);
 }
 function transfer(s,m){
  car(360,77,.96);
  m.loads.forEach((load,i)=>{
   const x=i%2?584:136,y=i<2?137:334;
   const h=load/m.weight*110,col=load===0?red:load>m.weight/4?gold:ice;
   const side=i%2?-1:1;
   line(x+side*31,y-54,x+side*82,y-54,edge,2);
   box(x-24,y-110,48,110,5,dark,edge);
   if(h>0)box(x-20,y-h,40,h,3,grad(x-20,0,x+20,0,col+'85',col,col+'a0'));
   else cross(x,y-55,13);
   line(x-32,y-27.5,x+32,y-27.5,white,2);
   label(['左前','右前','左后','右后'][i],x-side*70,y-56,steel,21,63);
   label(Math.round(load)+' N',x,y+23,col,24,160);
  });
  label('白线 · 静态轮荷 '+Math.round(m.weight/4)+' N',360,374,steel,20,333);
 }
 function roll({values:[front,rear,h]},m){
  const ground=291,mid=186,contact=44,ic=266;
  const iy=ground-front*.61*(ic-contact)/(mid-contact);
  line(14,ground,357,ground,edge,3);dashed(mid,56,mid,325,steel);
  for(const x of [contact,2*mid-contact])tire(x,ground-61,55,120);
  box(139,138,94,139,15,grad(139,0,233,0,'#172b40','#304966','#172b40'),edge);
  // The instant centre is the common intersection of the extended links.
  for(const y of [177,255]){
   const joint=y+(iy-y)*(140-71)/(ic-71);
   dashed(71,y,ic,iy,ice);
   line(71,y,140,joint,steel,8);
   line(301,y,232,joint,edge,7);
   for(const p of [[71,y],[140,joint],[301,y],[232,joint]])bolt(...p,6);
  }
  line(contact,ground,ic,iy,gold,3);
  dot(contact,ground,6,gold);dot(ic,iy,7,ice,dark);
  dot(mid,ground-front*.61,8,gold,dark);
  label('IC',ic,iy-26,ice,23);
  label('前视 · 摆臂延长线',mid,30,steel,21,326);
  label('前 RC  '+front+' mm',mid,368,gold,23,325);
  line(369,38,369,368,edge);
  const f=ground-front*.5,r=ground-rear*.5,cy=ground-h*.5,ay=(f+r)/2;
  label('侧视 · 前后 RC 连线',542,30,steel,21,324);
  for(const x of [424,662]){
   dot(x,ground-40,40,'#0e1826',edge,5);dot(x,ground-40,23,dark,edge,3);
   bolt(x,ground-40,9);
  }
  line(390,ground,707,ground,edge,3);
  line(424,f,662,r,gold,4);dot(424,f,7,gold,dark);dot(662,r,7,gold,dark);
  line(543,cy,543,ay,ice,4);line(530,ay,556,ay,ice,3);
  dot(543,cy,11,dark,white,3);line(535,cy,551,cy,white);line(543,cy-8,543,cy+8,white);
  label('CG',500,cy,white,23);
  label(m.arm+' mm',614,Math.min(191,(cy+ay)/2),ice,22,130);
  label('前',424,343,steel);label('后',662,343,steel);
  label('侧倾轴',543,368,gold,23);
 }
 function steering(s,m){
  const u=Math.min(222/1500,570/(Math.max(m.inner+1200,m.outer)+1000));
  const x=641-600*u,y=299-1500*u;
  const left=x-600*u,right=x+600*u,ri=left-u*m.inner,ro=right-u*m.outer;
  line(25,299,704,299,steel,2);
  car(x,y,u*1500/225,m.di,m.doo);
  for(const [wheel,intercept,col] of [[left,ri,ice],[right,ro,gold]]){
   line(wheel,y,intercept,299,col,3);
   line(wheel,y,wheel+(wheel-intercept)*.08,y-(299-y)*.08,col,3);
   dot(wheel,y,4,col,dark);
  }
  dot(ri,299,10,dark,ice,4);dot(ro,299,6,gold,dark);
  if(!m.ideal){
   dashed(ri,311,ri,339,ice);dashed(ro,311,ro,339,gold);
   line(ri,335,ro,335,white,2);
  }
  label('内轮 '+m.di.toFixed(1)+'°',108,35,ice,24,201);
  label('外轮 '+m.doo.toFixed(1)+'°',324,35,gold,24,201);
  label(m.ideal?'共同瞬心 IC':'ΔR = '+m.gap+' mm',Math.max(114,Math.min(512,(ri+ro)/2)),367,m.ideal?ice:white,23,220);
  label('后轴',651,367,steel,21);
 }
 function brakes({values:[,mu]},m){
  const X=x=>80+461*x,Y=y=>328-550*y;
  const col=m.fault?red:ice;
  for(let i=0;i<=6;i++){
   line(X(i/5),Y(0),X(i/5),Y(.5),edge,1);
   label((i/5).toFixed(1),X(i/5),351,steel,18);
  }
  for(let i=0;i<=5;i++){
   line(X(0),Y(i/10),X(1.2),Y(i/10),edge,1);
   if(i)label((i/10).toFixed(1),44,Y(i/10),steel,18);
  }
  label('后轴力 / W',102,15,steel,19);
  label('前轴力 / W',557,386,steel,19);
  const curve=[];
  for(let i=0;i<=150;i++){
   const z=i/100;
   curve.push([X(z*(.5+.2*z)),Y(z*(.5-.2*z))]);
  }
  path(curve,gold,5);
  const end=Math.min(1.2/m.bias,.5/(1-m.bias)),lx=X(m.bias*m.lock),ly=Y((1-m.bias)*m.lock);
  dashed(lx,ly,X(m.bias*end),Y((1-m.bias)*end),col);
  line(X(0),Y(0),lx,ly,col,4);
  dot(X(mu*m.ideal),Y(mu*(1-m.ideal)),10,dark,gold,4);
  if(m.fault)cross(lx,ly,12);
  else dot(lx,ly,6,ice,dark);
  label('○ 理想 I 曲线',342,15,gold,20,189);
  label((m.fault?'×':'●')+' 实际分配',574,15,col,20,190);
 }
 function gauge(m){
  surface(inset,300,300);c.translate(150,150);
  const start=.65*Math.PI,span=1.7*Math.PI,col=m.fault?red:ice;
  dot(0,0,146,alloy(-146,292),edge,2);
  dot(0,0,139,dark,'#243b56',4);
  for(let i=0;i<=50;i++){
   const a=start+span*i/50,r=i%5?124:117;
   line(r*Math.cos(a),r*Math.sin(a),132*Math.cos(a),132*Math.sin(a),i%5?edge:steel,2);
  }
  arc(0,0,105,start,start+span,'#26415c',10);
  if(m.ratio>0)arc(0,0,105,start,start+span*Math.min(1,m.ratio),col,10);
  label(m.dial,0,-35,steel,21,173);
  label(m.value,0,12,col,37,179);
  if(m.fault)cross(0,70,12);
  else line(-21,63,21,63,gold,4);
 }
 const scenes=[friction,transfer,roll,steering,brakes];
 return function render(s,m){
  surface(view,720,400);
  scenes[s.index](s,m);gauge(m);
 };
}
