function createCvStudio(view,inset){
 const ice='#68e6ff',gold='#ffda52',red='#ff919d',green='#70efbf',white='#edf6ff';
 const steel='#afc7df',edge='#587998',dark='#091423',tau=2*Math.PI;
 let c,k,ox,oy;
 function surface(el,W,H){
  const w=el.clientWidth,h=el.clientHeight,d=Math.min(3,window.devicePixelRatio||1);
  if(el.width!==Math.round(w*d))el.width=Math.round(w*d);
  if(el.height!==Math.round(h*d))el.height=Math.round(h*d);
  c=el.getContext('2d');
  k=Math.min(w/W,h/H)||1;ox=(w-W*k)/2;oy=(h-H*k)/2;
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
  c.translate(ox,oy);c.scale(k,k);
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
 function label(str,x,y,col=white,size=21,max=760){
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
 function dimension(x,y,X,Y,col){
  c.save();c.translate(x,y);c.rotate(Math.atan2(Y-y,X-x));
  const length=Math.hypot(X-x,Y-y);
  line(0,0,length,0,col,2.5);
  for(const [a,sign] of [[0,1],[length,-1]]){
   line(a,-10,a,10,col);
   path([[a,0],[a+sign*11,-5],[a+sign*11,5]],null,0,col);
  }
  c.restore();
 }
 function stream(points,color,time,width=4){
  c.setLineDash([19,24]);c.lineDashOffset=-time*86;
  path(points,color,width);c.setLineDash([]);c.lineDashOffset=0;
 }
 function bore(value,limit,col){
  const scale=80/limit,r=value*scale;
  dot(0,0,115,alloy(-115,230),steel,3);
  dot(0,0,r,dark,col,4);
  c.setLineDash([6,6]);arc(0,0,80,0,tau,white,2);c.setLineDash([]);
  dimension(-r,0,r,0,col);
  label('Ø '+(limit===20?value.toFixed(1):value),0,-31,col,26,116);
  label((limit===20?'≤20.0':'≥35')+' mm',0,48,white,24,148);
 }
 function intake({values:[cc,dia],time},m){
  const col=m.over[1]?red:ice,y=182;
  // Shared contour for the machined walls and the flow field.
  function radius(x){
   const t=Math.min(1,Math.abs(x-336)/(x<336?125:203));
   return dia*1.42+(76-dia*1.42)*t*t*(3-2*t);
  }
  const xs=Array.from({length:141},(_,i)=>26+4*i);
  for(const sign of [-1,1]){
   const wall=xs.map(x=>[x,y+sign*radius(x)]);
   path([...wall,[586,y+sign*99],[26,y+sign*99]],edge,2,
    grad(0,y+sign*26,0,y+sign*100,'#293c54','#90a7bd','#344863','#c5d9eb'));
   path(wall,steel,3);
   for(const x of [54,189,541])box(x,y+sign*90-16,13,32,3,alloy(x,13),edge);
  }
  for(const f of [-.8,-.54,-.28,.28,.54,.8]){
   const trace=xs.map(x=>[x,y+f*radius(x)]);
   path(trace,'#26526b',2);stream(trace,ice,time,3.2);
  }
  path([[75,177],[192,177],[203,182],[192,187],[75,187]],white,2,'#788fa8');
  dot(136,y,11,alloy(125,22),gold,3);bolt(136,y,6);
  dimension(336,y-radius(336),336,y+radius(336),col);
  dashed(336,65,336,y-radius(336)-4,col);
  label('节气门',133,45,gold,25);
  label('Ø '+dia.toFixed(1)+' mm',336,45,col,26);
  label('四冲程',658,45,white,25);
  // Cylinder cutaway with a crank-driven piston.
  const a=time*3.3,dx=28*Math.sin(a),cy=295+28*Math.cos(a);
  const py=cy-Math.sqrt(94*94-dx*dx);
  box(579,79,154,245,14,alloy(579,154),steel);
  box(596,103,120,212,4,'#091526',edge);
  box(578,124,21,35,1,'#123044');stream([[552,142],[627,142]],ice,time);
  for(let i=0;i<5;i++)line(576,86+8*i,734,86+8*i,steel,3);
  dot(656,295,50,'#1a3046',steel,4);
  line(656,295,656+dx,cy,edge,22);bolt(656,295,10);
  line(656+dx,cy,656,py,steel,13);bolt(656+dx,cy,8);
  box(598,py-13,116,36,4,alloy(598,116),white);
  for(const k of [-6,1])line(599,py+k,713,py+k,dark,3);
  bolt(656,py+11,7);
  label('唯一进气通道  →',190,342,ice,25);
  label(cc+' cc',656,374,m.over[0]?red:green,24);
 }
 function exhaust({time,values:[db]},m){
  const col=m.fault?red:ice;
  const metal=grad(0,215,0,353,'#30475f','#a8bfd5','#e8eff5','#748ea7','#1d3044');
  box(20,246,279,66,4,grad(0,246,0,312,edge,white,edge,dark),steel);
  box(42,210,170,138,26,metal,steel);
  for(const x of [66,176])box(x,207,13,144,5,alloy(x,13),steel);
  box(286,241,14,76,3,alloy(286,14),steel);
  label('消声器',127,280,white,24);
  // Plan view. The capsule at (520,59) is 220 units off both axes.
  c.save();c.translate(300,279);
  c.beginPath();c.moveTo(0,0);c.arc(0,0,311,-Math.PI/4,0);c.closePath();paint('#67e8f913');
  for(let i=0;i<4;i++){
   const t=(i/4+time*.46)%1;
   c.globalAlpha=1-t;arc(0,0,42+t*263,-.94,.12,col,4);
  }
  c.restore();
  dashed(300,279,719,279,steel);
  line(300,279,520,59,col,3);arc(300,279,98,-Math.PI/4,0,gold,4);
  label('45°',447,222,gold,27);label('气流方向 →',624,312,steel,24);
  dimension(279,258,499,38,white);
  c.save();c.translate(360,121);c.rotate(-Math.PI/4);label('0.5 m',0,0,white,26);c.restore();
  c.save();c.translate(520,59);c.rotate(-Math.PI/4);
  box(0,-11,65,22,5,alloy(0,65),steel);dot(0,0,14,dark,col,4);
  c.restore();
  label('麦克风',650,64,white,24);
  label('同高 · 俯视',126,86,steel,24);
  label(db+' / '+m.limit+' dB(C)',515,367,col,26);
 }
 function dial(db,m){
  const angle=v=>Math.PI*(.77+1.46*(v-92)/26);
  arc(0,0,111,angle(92),angle(m.limit),ice,10);
  arc(0,0,111,angle(m.limit),angle(118),red,10);
  for(let i=92;i<=118;i++){
   const a=angle(i),r=i%2?98:89;
   line(r*Math.cos(a),r*Math.sin(a),104*Math.cos(a),104*Math.sin(a),steel,2);
  }
  const a=angle(db),col=m.fault?red:gold;
  line(0,0,96*Math.cos(a),96*Math.sin(a),col,6);dot(0,0,10,white);
  label(db+' dB(C)',0,45,col,26,158);label('≤'+m.limit,0,86,white,24);
 }
 function neck({values:[dia,height,degrees],time},m){
  const x=266,y=309,h=height*1.42,r=dia*.71,a=degrees*Math.PI/180;
  const X=x+h*Math.tan(a),Y=y-h,L=h/Math.cos(a);
  const [boreCol,hCol,aCol]=m.over.map(bad=>bad?red:ice);
  dashed(97,Y,X,Y,hCol);dashed(97,y,x,y,hCol);
  dimension(112,Y,112,y,hCol);
  label(height+' mm',112,(Y+y)/2,hCol,25,150);
  dashed(x,32,x,y,steel);
  c.save();c.translate(x,y);c.rotate(a);
  box(-r-12,-L,2*r+24,L+28,3,alloy(-r-12,2*r+24),steel,2);
  box(-r,-L,2*r,L+28,0,'#0c2035',boreCol,2);
  for(const side of [-1,1]){
   const u=side*r+(side<0?-21:0);
   box(u,-L,21,16,3,alloy(u,21),steel);
  }
  for(const offset of [-.57,0,.57])stream([[r*offset,18-L],[r*offset,8]],gold,time,3);
  dimension(-r,-L,r,-L,boreCol);
  c.restore();
  if(a>0)arc(x,y,104,-Math.PI/2,-Math.PI/2+a,aCol,4);
  line(X+47,Y,603,Y,boreCol);
  label('Ø '+dia+' mm',666,Y,boreCol,25,141);
  dashed(x,y,x+126,y-218,gold);
  label('30° 界线',424,40,gold,23);
  path([[212,264],[230,264],[x,205]],aCol,2);
  label(degrees+'°',179,264,aCol,26,62);
  box(168,y,422,73,14,grad(0,y,0,382,edge,dark,'#293e58'),steel,3);
  box(184,y+14,390,43,6,'#111c2c',edge);
  box(185,y+31,388,25,5,'#755824');line(185,y+31,573,y+31,gold);
  label('油箱',385,347,white,23);
 }
 function rotor(x,y,r,locked,color,time){
  c.save();c.translate(x,y);c.scale(r/55,r/55);
  dot(0,0,55,'#101f31',edge,4);dot(0,0,44,alloy(-44,88),steel,2);
  dot(0,0,27,'#1f3449',dark,3);bolt(0,0,12);
  for(let i=0;i<12;i++){
   const a=i*tau/12+(locked?0:time*2.7);
   dot(36*Math.cos(a),36*Math.sin(a),3,dark);
  }
  const offset=locked?0:12;
  box(23+offset,-25,27,50,8,locked?color:'#394f66',color,3);
  line(31+offset,-13,31+offset,13,dark,4);
  c.restore();
 }
 function brakes({time,values:[load]},m){
  // The balance bar transfers pedal force without joining the fluid circuits.
  line(62,312,120,187,steel,17);bolt(62,312,14);
  box(95,137,31,93,7,alloy(95,31),white);
  for(let i=0;i<6;i++)line(101,148+i*14,120,148+i*14,dark,4);
  line(125,188,167,188,steel,12);line(167,99,167,275,edge,16);
  bolt(167,188,11);
  label('踏板',76,68,white,25);label(load+' N',84,363,m.over[0]?red:gold,25);
  [m.front,m.rear].forEach((active,i)=>{
   const y=99+i*176,color=active?(i?gold:ice):red;
   line(167,y,260,y,steel,10);bolt(167,y,9);
   box(227,y-75,72,41,6,'#233a51',steel,2);
   box(224,y-81,78,10,3,edge,steel);
   box(232,y-(active?62:43),62,active?24:5,2,color);
   line(263,y-34,263,y-20,color,8);
   box(213,y-22,112,44,6,grad(0,y-22,0,y+22,steel,edge,dark),steel);
   box(232,y-12,81,24,3,dark);
   box(235,y-12,24,24,3,alloy(235,24));
   box(261,y-9,50,18,1,active?color:'#443143');
   const pipe=[[325,y],[416,y],[416,y-67],[676,y-67],[676,y]];
   path(pipe,edge,9);line(514,y-67,514,y,edge,9);
   if(active){
    path(pipe,color,3);stream(pipe,white,time,3);
    line(514,y-67,514,y,color,4);
   }else{
    line(326,y,365,y,red,5);
    for(const sign of [-1,1])line(357,y+sign*12,380,y-sign*12,red,5);
    for(let j=0;j<3;j++){
     const t=(time+j/3)%1;
     dot(369+6*Math.sin(j*2),y+18+t*38,5-t*3,red);
    }
   }
   dot(514,y-67,6,color);
   for(const x of [514,676])rotor(x,y,52,active,color,time);
   label((i?'后轴':'前轴')+(active?' · 两轮抱死':' · 泄漏失压'),591,y+80,color,25,286);
  });
 }
 function scope({values:[,diff],elapsed},m){
  const left=57,right=710,w=right-left;
  for(let i=0;i<2;i++){
   const y=143+194*i,max=i?200:700,limit=i?100:500;
   const value=i?m.span:m.conflict,trip=i?m.apps:m.bspd;
   const x=left+w*value/max,cursor=left+w*Math.min(1,elapsed/max);
   const threshold=left+w*limit/max,color=trip?red:i?gold:ice;
   const high=y-(i?diff*3.8:68);
   box(25,y-96,710,116,10,'#071421',edge,2);
   for(let j=0;j<=14;j++)line(left+j*w/14,y-90,left+j*w/14,y+14,'#20394e',1);
   for(let j=0;j<4;j++)line(33,y-25*j,right+14,y-25*j,'#20394e',1);
   if(i){
    dashed(left,y-38,right,y-38,steel);
    label('10%',668,y-38,white,21,78);
   }
   dashed(threshold,y-90,threshold,y+14,gold);
   if(value>0){
    box(left,high,x-left,y-high,0,trip?'#ff919d26':'#67e8f91b');
    path([[35,y],[left,y],[left,high],[x,high],[x,y],[right,y]],color,4);
   }else line(35,y,right,y,color,4);
   if(trip)dot(threshold,high,7,red,white,2);
   line(cursor,y-91,cursor,y+14,white,2);
   label(i?'APPS · 行程差 '+diff+'%':'BSPD · 制动冲突',168,y-119,color,24,287);
   label(value+' ms',409,y-119,white,24,147);
   label(trip?(i?'节气门全闭':'断开熄火电路'):'未触发',618,y-119,color,24,226);
   label('0',left,y+41,steel,22);
   label((i?'>':'≥')+limit+' ms',threshold,y+41,gold,23,156);
   label(max+' ms',681,y+41,steel,22,106);
  }
 }
 function detail(s,m){
  surface(inset,300,300);c.translate(150,150);
  dot(0,0,146,'#0b1829',edge,3);dot(0,0,136,dark,'#365370',2);
  for(let i=0;i<60;i++){
   const a=tau*i/60,r=i%5?139:132;
   line(r*Math.cos(a),r*Math.sin(a),144*Math.cos(a),144*Math.sin(a),i%5?edge:steel);
  }
  switch(s.index){
   case 0:bore(s.values[1],20,m.over[1]?red:ice);break;
   case 1:dial(s.values[0],m);break;
   case 2:bore(s.values[0],35,m.over[0]?red:ice);break;
   case 3:
    [m.front,m.rear].forEach((on,i)=>{
     const y=i?56:-56,col=on?(i?gold:ice):red;
     rotor(-49,y,43,on,col,s.time);
     label((i?'后':'前')+(on?'锁止':'释放'),55,y,col,26,98);
    });
    break;
   case 4:{
    const b=m.bspd?red:green,a=m.apps?red:green;
    label('BSPD',0,-98,b,27);
    line(-90,-48,-35,-48,b,6);line(35,-48,90,-48,b,6);
    line(-35,-48,35,m.bspd?-79:-48,b,6);
    for(const x of [-35,35])dot(x,-48,7,dark,b,4);
    line(-96,0,96,0,edge);
    dot(-51,57,42,'#143042',steel,4);
    const dx=m.apps?40:7,dy=m.apps?0:39;
    line(-51-dx,57-dy,-51+dx,57+dy,a,8);bolt(-51,57);
    label('APPS',52,54,a,26,86);break;
   }
  }
 }
 const scenes=[intake,exhaust,neck,brakes,scope];
 return function render(s,m){
  surface(view,760,400);scenes[s.index](s,m);detail(s,m);
 };
}
