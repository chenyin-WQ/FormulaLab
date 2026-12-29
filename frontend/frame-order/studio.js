// The model, driver and reference car share one pinhole camera and one unit (mm).
function createFrameStudio(canvas,inset){
 const {groups,points,members,frontHoopTop,mainHoopTop,frontBulkheadX,rearX,floorY,centerZ,
  at,hip,shoulder,helmet,visor,wheel,wheelTop,sightY,mix,grades}=frameOrder;
 const gold='#facc15', cyan='#22d3ee', red='#f43f5e', white='#f1f5f9', steel='#cbd5e1';
 const tau=Math.PI*2, {cos,sin}=Math;
 const ctx=canvas.getContext('2d',{alpha:false});
 let c=ctx,W,H,S,project,small,phase,scene,state;
 const clamp=(x,lo,hi)=>Math.max(lo,Math.min(x,hi));
 function resize(el,g,w,h){
  const ratio=window.devicePixelRatio||1;
  if(el.width!==Math.round(w*ratio)||el.height!==Math.round(h*ratio)){
   el.width=Math.round(w*ratio); el.height=Math.round(h*ratio);
  }
  g.setTransform(ratio,0,0,ratio,0,0);
  g.lineCap=g.lineJoin='round';
 }
 function gradient(g,stops){
  stops.forEach(([pos,col])=>g.addColorStop(pos,col));
  return g;
 }
 function line(path,color,width=1,fill=null,dash=[]){
  c.beginPath();
  path.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill){c.closePath();c.fillStyle=fill;c.fill()}
  if(color){c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])}
 }
 function circle([x,y],r,fill,color,width=1){
  c.beginPath();c.arc(x,y,r,0,tau);
  if(fill){c.fillStyle=fill;c.fill()}
  if(color){c.strokeStyle=color;c.lineWidth=width;c.stroke()}
 }
 function halo([x,y],r,col){
  circle([x,y],r,gradient(c.createRadialGradient(x,y,0,x,y,r),[[0,col+'88'],[.38,col+'40'],[1,col+'00']]));
 }
 function dot(p,col=cyan,r=3){
  halo(p,r*4,col);circle(p,r,col);circle(p,r*.46,white);
 }
 function cross(p){
  const [x,y]=p, r=small?9:13;
  halo(p,3.3*r,red);circle(p,r*1.12,'#450d21cc',red,1.5);
  for(const k of [-1,1]) line([[x-r*.48,y-k*r*.48],[x+r*.48,y+k*r*.48]],'#ff6478',3);
 }
 function text(str,x,y,col,px=small?12:15,align='center'){
  c.font='bold '+px+'px "Microsoft YaHei",sans-serif';
  c.textAlign=align;c.textBaseline='middle';
  c.strokeStyle='#081323';c.lineWidth=4;c.strokeText(str,x,y);
  c.fillStyle=col;c.fillText(str,x,y);
 }
 function label(v,str,col,dx,dy){
  const [x,y]=project(v), size=small?12:15;
  if(x<0||x>W||y<0||y>H)return;
  c.font='bold '+size+'px "Microsoft YaHei",sans-serif';
  const half=c.measureText(str).width/2;
  const tx=clamp(x+dx*(small?.6:1),half+10,W-half-10);
  const ty=clamp(y+dy*(small?.68:1),small?92:90,H-36);
  const edge=tx+(x<tx?-1:1)*half;
  line([[x,y],[edge,ty+11],[2*tx-edge,ty+11]],col,1);
  dot([x,y],col,2.5);text(str,tx,ty,col);
 }
 const path3=(path,...args)=>line(path.map(project),...args);
 function ray(a,b,col,width=2){
  const path=[project(a),project(b)];
  line(path,col+'22',width+8);line(path,col+'55',width+3);line(path,col,width);
 }
 function camera([yaw,pitch,zoom,panX,panY],cx,cy,scale){
  const u=yaw*tau/360,v=pitch*tau/360, a=cos(u),b=sin(u),h=cos(v),k=sin(v);
  S=scale*zoom;
  project=([x,y,z])=>{
   x-=panX;y-=panY;z-=centerZ;
   const depth=z*a-x*b, d=depth*h+y*k, s=S*5200/Math.max(900,5200-d);
   return [cx+(x*a+z*b)*s,cy+(depth*k-y*h)*s,d,s];
  };
 }
 function background(){
  const g=gradient(c.createRadialGradient(W*.5,H*.5,0,W*.5,H*.5,Math.hypot(W,H)*.55),
    [[0,'#0e1d33'],[.62,'#0a1729'],[1,'#060b14']]);
  c.fillStyle=g;c.fillRect(0,0,W,H);
  c.save();c.globalCompositeOperation='lighter';
  for(const [x,slope] of [[.19,.28],[.57,-.13],[.9,-.39]]){
   c.save();c.transform(1,0,slope,1,x*W,0);
   const w=W*.145;
   c.scale(w,H);
   const light=gradient(c.createRadialGradient(0,-.15,0,0,-.15,1.13),
    [[0,'#70beff21'],[.36,'#76c7ff10'],[1,'#82c0ff00']]);
   c.fillStyle=light;c.fillRect(-1.2,0,2.4,1);c.restore();
  }
  c.restore();
  const floor=gradient(c.createLinearGradient(0,H*.4,0,H),[[0,'#4b9ad300'],[.58,'#65b9ff2a'],[1,'#4b9ad306']]);
  for(let i=-3600;i<=3600;i+=200){
   path3([at(i,0,-3400),at(i,0,3400)],floor,.8);
   path3([at(-3600,0,i),at(3600,0,i)],floor,.8);
  }
  const [x,y]=project(at(0,0));
  c.save();c.translate(x,y);c.scale(Math.max(1,1600*S),Math.max(1,260*S));
  circle([0,0],1,gradient(c.createRadialGradient(0,0,0,0,0,1),[[0,'#448acc32'],[1,'#4386ac00']]));
  c.restore();
  for(const {path} of members){
   path3(path.map(([x,y,z])=>[x,-y,z]),'#8adaff0a',Math.max(1,18*S));
  }
 }
 function ring(center,r,axis=2,n=48){
  return Array.from({length:n+1},(_,i)=>{
   const p=center.slice(),a=i*tau/n;
   p[(axis+1)%3]+=r*cos(a);p[(axis+2)%3]+=r*sin(a);return p;
  });
 }
 function car(){
  c.save();c.globalAlpha*=.52;
  const outline='#77add774',shade='#5d96c824';
  for(const sign of [-1,1]){
   const panel=(coords,z)=>path3(coords.map(([x,y])=>at(x,y,z*sign)),outline,1,shade);
   panel([[-1460,92],[-1390,175],[-1120,322],[-545,481],[-335,466],[-158,346],
    [206,355],[358,732],[476,718],[714,463],[1085,299],[1190,95],[725,44],[-590,53]],225);
   panel([[-491,86],[-336,309],[165,343],[677,290],[793,128],[447,64]],405);
   panel([[-1550,41],[-1490,152],[-1260,182],[-1180,65],[-1295,28]],630);
   panel([[1100,667],[1190,853],[1440,907],[1465,631]],490);
   path3([at(858,263,sign*182),at(1270,737,sign*182)],outline,3);
   for(const axle of [frontBulkheadX+320,rearX-215]){
    const wheelAt=z=>at(axle,247,z*sign);
    const face=wheelAt(655),rear=wheelAt(466);
    const rim=ring(face,244),back=ring(rear,244);
    path3(back,outline,1,'#030c1c66');
    for(let i=0;i<48;i+=2)path3([rim[i],back[i]],'#85caf828',1);
    path3(rim,outline,2,'#02081698');
    for(const r of [232,175,158,90,42])path3(ring(face,r),outline,r===158?3:1);
    for(let j=0;j<10;j++){
     const a=j*tau/10;
     const pt=(r,t)=>at(axle+r*cos(t),247+r*sin(t),655*sign);
     path3([pt(36,a),pt(155,a+.13),pt(158,a+.24),pt(32,a+.37)],outline,1,shade);
    }
    for(const offset of [-148,148])path3([at(axle+offset,165,sign*258),wheelAt(567),at(axle+offset,330,sign*258)],outline,2);
   }
  }
  for(const [x,y,l,w] of [[-1550,37,260,630],[-1480,89,215,630],[-1430,136,155,630],[1090,675,325,490],[1200,805,227,490]]){
   path3([at(x,y,-w),at(x,y,w),at(x+l,y+52,w),at(x+l,y+52,-w)],outline,1,shade);
  }
  c.restore();
 }
 const finishes={
  silver:['#50627b','#cbd5e1','#f1f5f9','#a9bdd3','#52657e','#b0c7dd'],
  suit:['#8295aa','#cbd5e1','#ffffff','#dbe7f4','#93a6ba','#74869b'],
  gold:['#99520b','#f5c518','#fff5aa','#facc15','#be740b','#ffe374'],
  cyan:['#047b9b','#22d3ee','#c7fcff','#38bdf8','#0b719f','#67e8f9'],
  dark:['#0d1524','#344963','#65778b','#27384e','#0a1121','#324055']
 };
 function rod(a,b,d=25.4,finish='silver',smooth=false){
  const p=project(a),q=project(b),dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy)||1;
  const w=Math.max(small?2.6:3.6,d*(p[3]+q[3])*.5);
  const nx=-dy/len*w*.5,ny=dx/len*w*.5;
  const colors=finishes[finish],axis=ny<0?-1:1;
  const g=c.createLinearGradient(p[0]-axis*nx,p[1]-axis*ny,p[0]+axis*nx,p[1]+axis*ny);
  const stops=[0,.14,.28,.42,.82,1];
  colors.forEach((color,i)=>g.addColorStop(stops[i],color));
  if(!smooth)line([p,q],finish==='gold'?'#f5c51835':finish==='cyan'?'#22d3ee33':'#030915be',w+(finish==='silver'?1.6:3));
  line([p,q],g,w);
 }
 function ball(v,r,finish='suit'){
  const p=project(v),R=r*p[3],colors=finishes[finish];
  const g=gradient(c.createRadialGradient(p[0]-R*.3,p[1]-R*.48,0,p[0],p[1],R),
   [[0,colors[2]],[.54,colors[3]],[.94,colors[4]],[1,colors[5]]]);
  circle(p,R,g,'#101c30',1);
 }
 function frame(ids,finish='silver',progress=1,side=0){
  const pieces=[];
  members.forEach(({id,path,lengths,length},i)=>{
   if(ids&&!ids.includes(id))return;
   let left=length*clamp(progress*members.length-i,0,1);
   const lift=p=>{
    const base=id===1?frontHoopTop:mainHoopTop;
    const dy=(id===1?scene.front:scene.main)[1]-base[1];
    return !dy||!(id===1||id===23)?p:[p[0],p[1]+dy*(p[1]-floorY)/(base[1]-floorY),p[2]];
   };
   for(let j=0;j<lengths.length&&left>0;j++){
    const a=lift(path[j]),b=lift(mix(path[j],path[j+1],Math.min(1,left/lengths[j])));
    left-=lengths[j];
    const depth=(project(a)[2]+project(b)[2])/2;
    if(!side||side===(depth>0?1:-1))pieces.push({a,b,depth,smooth:path.length>2});
   }
  });
  pieces.sort((a,b)=>a.depth-b.depth);
  for(const {a,b,smooth} of pieces)rod(a,b,finish==='silver'?25.4:30,finish,smooth);
 }
 function wire(shift=0,broken=false,glints=true){
  const joint=frameLines[2][1], nodes=new Map();
  for(const {id,path} of members){
   const moved=path.map((v,i)=>{
    if(v!==points[joint]||(broken&&id===5))return v;
    return [v[0]+shift*.42,v[1]+shift,v[2]];
   });
   const path2=moved.map(project);
   line(path2,'#22d3ee26',4);line(path2,cyan,small?1:1.45);
   nodes.set(path[0],path2[0]);nodes.set(path.at(-1),path2.at(-1));
  }
  if(glints)for(const p of nodes.values())dot(p,cyan,small?1.65:2.6);
  if(broken)cross(project(points[joint]));
 }

 function block(center,dx,dy,dz,tint=false){
  const corners=Array.from({length:8},(_,i)=>project(center.map((v,k)=>v+([dx,dy,dz][k]*((i>>k&1)-.5)))));
  const faces=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]]
   .map((face,i)=>({i,pts:face.map(j=>corners[j]),z:face.reduce((sum,j)=>sum+corners[j][2],0)}));
  const palette=tint?['#d5980b','#facc15','#8a530f','#ffe87c','#a26109','#f5b719']:
   ['#556981','#899eb5','#233951','#d3dfeb','#495c74','#667c96'];
  for(const f of faces.sort((a,b)=>a.z-b.z).slice(3))line(f.pts,'#132238',1,palette[f.i]);
 }
 function engine(detailed){
  c.save();if(!detailed)c.globalAlpha=.48;
  const x=mainHoopTop[0]+288,y=floorY+198;
  block(at(x,y),363,284,380);
  block(at(x-24,y+170),295,122,405);
  for(let i=-2;i<=2;i++)block(at(x-24,y+172+i*19),309,8,429);
  block(at(x-24,y+247),307,38,418,true);
  for(let i=-1.5;i<=1.5;i++){
   const z=i*86;
   rod(at(x-76,y+265,z),at(x-113,y+363,z),57,'dark');
   rod(at(x-113,y+357,z),at(x-116,y+370,z),75);
   const exhaust=[at(x+125,y+214,z),at(x+204,y+201,z),at(x+229,y+109,z),at(x+334,y+73,z/3)];
   for(let j=1;j<exhaust.length;j++)rod(exhaust[j-1],exhaust[j],32);
  }
  for(const sign of [-1,1]){
   const center=at(x+31,y-8,sign*209);
   ball(center,91,'dark');path3(ring(center,68),gold,2);
   for(let i=-2;i<=2;i++)rod(at(x-151,y+i*24,sign*195),at(x-55,y+i*24,sign*195),9);
   rod(at(rearX-215,247,sign*41),at(rearX-215,247,sign*523),34);
  }
  block(at(rearX-215,247),124,141,141,true);
  for(const offset of [-1,1]){
   path3([at(x+31,y+offset*68,218),at(rearX-215,247+offset*72,218)],gold,2,null,[4,3]);
  }
  if(detailed){
   for(const z of [-226,226]){
    path3([at(x-210,0,z),at(x-210,y+408,z),at(x+266,y+408,z),at(x+266,0,z)],'#96e6ff',1,null,[5,5]);
   }
  }
  c.restore();
 }
 function driver(bad=false){
  const head=bad?at(mainHoopTop[0]-75,helmet[1]+58):helmet;
  const toe=scene.pedalX+(bad?149:0),knee=at(-594,bad?443:301);
  const lateral=(v,z)=>[v[0],v[1],centerZ+z];
  rod(at(hip[0]-115,floorY+29),at(hip[0]+92,floorY+28),54,'dark');
  rod(at(hip[0]+92,floorY+28),at(shoulder[0]+99,shoulder[1]),82,'dark');
  rod(shoulder,head,110,'dark');
  for(const sign of [-1,1]){
   const z=sign*86,ankle=at(toe+93,191,z);
   block(at(scene.pedalX-6,263,z),12,142,90);
   rod(at(scene.pedalX-6,195,z),at(scene.pedalX+45,135,z),16,'dark');
   rod(lateral(hip,z),lateral(knee,z),130,'suit');
   rod(lateral(knee,z),ankle,99,'suit');
   ball(lateral(knee,z),62);
   rod(ankle,at(toe+38,303,z),73,'dark');
   rod(at(toe+47,283,z),at(toe+38,303,z),69,'suit');
   rod(at(toe+20,260,z),at(toe+50,196,z),10,'cyan');
  }
  rod(hip,shoulder,198,'suit');ball(hip,105);ball(shoulder,103);
  for(const sign of [-1,1]){
   const z=sign*147;
   const upper=lateral(shoulder,z),elbow=at(43,295,sign*205),hand=at(wheel[0],wheel[1]+18,sign*128);
   rod(upper,elbow,93,'suit');rod(elbow,hand,74,'suit');ball(elbow,46,'dark');
   rod(lateral(mix(hip,shoulder,.12),z*.67),upper,23,'cyan');
   ball(upper,57);ball(hand,49,'gold');
  }
  const rim=ring(wheel,130,0);
  rod(at(wheel[0]-191,wheel[1]-54),wheel,28,'dark');
  path3(rim,'#030916',Math.max(5,S*32));path3(rim,'#92abc6',Math.max(1,S*8));
  for(const i of [12,24,36])rod(wheel,rim[i],20,'dark');
  ball(wheel,32,'gold');
  ball(head,150);
  // Spherical visor clipped to the visible helmet hemisphere.
  const shell=(lon,lat,r)=>[head[0]-r*cos(lon)*cos(lat),head[1]+r*sin(lat),head[2]+r*sin(lon)*cos(lat)];
  const p=project(head);
  for(const [lat,h,col] of [[-.21,.54,'#081729'],[.15,.075,'#2d617d'],[.28,.033,'#87d8ef'],[-.33,.045,cyan]]){
   for(let j=-18;j<18;j++){
    const a=j*.077,b=a+.077;
    if(project(shell(a,lat,150))[2]<p[2])continue;
    path3([shell(a,lat,150),shell(b,lat,150),shell(b,lat+h,150),shell(a,lat+h,150)],col,.6,col);
   }
  }
  if(bad)return [at(scene.pedalX+56,261,86),lateral(knee,128),at(mainHoopTop[0],head[1]+38,138)];
 }
 function template(){
  const track=at(hip[0],floorY,285);
  path3([hip,shoulder,helmet],cyan,1.6,null,[4,3]);
  for(const v of [hip,shoulder,helmet]){
   path3(ring(v,v===helmet?150:100),cyan,1.5,'#22d3ee12');dot(project(v));
  }
  const start=frontBulkheadX,end=rearX;
  ray(at(start,floorY,285),at(end,floorY,285),gold);
  for(let x=start;x<=end;x+=50)path3([at(x,floorY,285),at(x,floorY+((x-start)%250?12:32),285)],gold,1.2);
  label(track,'髋部尽量放低',gold,59,47);
  label(helmet,'第 95 百分位男性模板 · 头盔圆 Ø 300 mm',cyan,126,-82);
 }
 function pedalBox(){
  const x=frontBulkheadX, toe=at(scene.pedalX,262,92);
  frame(groups.bulk,'gold');
  const col=scene.gap<25?red:cyan;
  label(frameOrder.bulkCorner,'前隔板在前',gold,-86,-47);
  label(toe,'脚尖在后',col===red?'#ff7d7d':cyan,89,58);
  const a=at(x+12.7,375,92),b=at(scene.pedalX,375,92);
  ray(a,b,col);
  for(const v of [a,b])path3([v,at(v[0],256,92)],col,1,null,[4,3]);
  if(scene.gap<25)cross(project(toe));else dot(project(toe));
 }
 function vision(){
  const col=scene.warning?red:cyan;
  const target=at(frontHoopTop[0],sightY);
  ray(visor,mix(visor,target,2.38),col);dot(project(visor),col);
  label(mix(visor,target,1.49),'视线',scene.warning?'#ff7d7d':cyan,-53,-62);
  label(at(wheel[0],wheelTop),'盘顶',gold,48,58);
  if(scene.warning)cross(project(scene.front));
 }
 function diagonal(){
  const {front,main,foot,clearance}=scene,col=clearance<50?red:cyan;
  ray(front,main,cyan);
  for(const p of [front,main])dot(project(p),cyan,4);
  path3(ring(helmet,150),col,2,'#22d3ee12');
  const tangent=mix(helmet,foot,150/(clearance+150));
  path3([helmet,tangent],cyan,1,null,[3,4]);ray(tangent,foot,col,3);
  dot(project(tangent),col);dot(project(foot),col);
  label(foot,'头盔与连线留出净空 ≥50 mm',clearance<50?'#ff7d7d':cyan,small?-145:193,small?-60:-34);
  if(clearance<50)cross(project(foot));
 }
 function rear(){
  c.save();c.globalAlpha=.23;
  driver();frame([...groups.front,...groups.main,...groups.bulk]);c.restore();
  engine(true);frame(groups.rear,'gold');
  label(at(mainHoopTop[0]+222,612),'先前留出的发动机位置',cyan,-91,-61);
  label(points[frameLines[30][0]],'让传动有地方装',gold,52,-78);
  for(const id of [4,44,26,49]){
   const v=points[frameLines[id-1].find(i=>Math.abs(points[i][0])>700)];
   const hub=at(v[0]<0?frontBulkheadX+320:rearX-215,247,Math.sign(v[2]-centerZ)*575);
   path3([v,hub],cyan,1.5,null,[5,4]);dot(project(v),cyan,5);
  }
 }
 function split(cam){
  const stacked=W<640;
  const top=Math.max(95,H*.22),w=stacked?W:W/2,h=(H-top-20)/(stacked?2:1);
  const shift=147+44*sin(phase*2);
  for(let i=0;i<2;i++){
   const x=stacked?0:i*w,y=top+(stacked?i*h:0);
   c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
   const col=i?cyan:'#ff7d7d';
   c.fillStyle=i?'#1cafd908':'#ef444407';c.fillRect(x,y,w,h);
   camera(cam,x+w*.5,y+h*.55,Math.min(w/2800,(h-26)/1540));
   car();wire(shift,!i);
   text(i?'共用端点，一起移动':'没设关联，管端脱开',x+w*.5,y+17,col,small?13:17);
   c.restore();
  }
  line(stacked?[[18,top+h],[W-18,top+h]]:[[w,top],[w,H-34]],'#66829b77');
 }
 function bay(){
  const [a,b]=frameLines[20].map(i=>points[i]);
  const l=points[frameLines[18][0]],r=points[frameLines[21][0]],m=points[frameLines[21][1]];
  const ok=state.braced,end=ok?b:mix(a,b,.56),col=ok?cyan:red;
  for(const [v,k] of [[a,b],[a,l],[l,m],[m,r],[r,b]])rod(v,k);
  if(ok)ray(a,m,cyan,4);
  ray(m,end,col,4);
  for(const v of [a,b,l,r,m])dot(project(v),ok?cyan:steel,4);
  const [x,y]=project(end);
  if(!ok){
   const h=small?40:68;
   line([[x,y-h],[x,y-16]],red,3);
   line([[x-6,y-26],[x,y-15],[x+6,y-26]],red,3);
   cross([x,y]);
  }
  label(mix(end,m,.45),ok?'轴向拉压传力':'弯矩 M = F × e',ok?cyan:'#ff7d7d',ok?-140:121,66);
 }

 function detail(){
  const w=inset.clientWidth;
  if(!w||inset.hidden)return;
  c=inset.getContext('2d');
  inset.style.height=w+'px';resize(inset,c,w,w);c.clearRect(0,0,w,w);
  c.save();c.scale(w/300,w/300);
  const mid=[150,150],pov=state.index===3;
  c.shadowBlur=16;c.shadowColor='#38bdf84d';
  circle(mid,136,'#091727','#527da3',1.5);c.shadowBlur=0;
  circle(mid,130,null,'#295275',1);
  for(let j=0;j<80;j++){
   const a=j*tau/80;
   line([132,j%5?135:139].map(r=>[150+r*cos(a),150+r*sin(a)]),j%5?'#486989':cyan,1);
  }
  c.save();circle(mid,129,'#091523');c.clip();
  if(pov){
   const warn=scene.warning,bar=131-(scene.front[1]-sightY)*.72;
   const rimY=131+(sightY-wheelTop)*.72+90;
   c.fillStyle=gradient(c.createLinearGradient(0,66,0,218),[[0,'#0a182a'],[.47,'#335577'],[1,'#0a1929']]);
   c.fillRect(0,0,300,300);
   for(const s of [-1,1]){
    line([[150+s*13,131],[150+s*166,274]],'#83a2b9',2);
    line([[150+s*58,151],[150+s*105,190],[150+s*136,205]],'#162332',17);
   }
   line([[0,131],[300,131]],cyan,1.6,null,[7,5]);
   circle([150,131],12,null,cyan,1.2);
   line([[150,112],[150,150]],cyan,1.2);
   const hoop=[[24,235],[38,bar+13],[52,bar],[248,bar],[262,bar+13],[276,235]];
   line(hoop,'#030914',15);line(hoop,warn?red:gold,10);line(hoop,'#fff4af',2);
   circle([150,rimY],90,null,'#020611',21);circle([150,rimY],90,null,'#66778e',10);
   line([[68,rimY-22],[150,rimY-5],[232,rimY-22]],steel,12);
   for(const x of [61,239])circle([x,rimY-15],16,gold);
   text(warn||'转过 90°，手还能动',150,236,warn?'#ff9292':white,16);
  }else{
   const g=grades[state.grade],r=73*g.D/35,inner=r*(1-2*g.t/g.D);
   const metal=gradient(c.createLinearGradient(90,90,210,210),[[0,'#fff6b0'],[.32,gold],[.64,'#b97800'],[1,'#ffe971']]);
   for(const a of [0,tau/4])line([[-88,0],[88,0]].map(([d])=>[150+d*cos(a),144+d*sin(a)]),'#6086a3',1,null,[9,5]);
   circle([150,144],r,metal,'#ffe574',1);circle([150,144],inner,'#0b192a','#f5c518',.8);
   text(g.size,150,143,white,18);
   text('I ≥ '+g.minI+' mm⁴',150,231,gold,16);
   text('A ≥ '+g.minA+' mm²',150,251,white,15);
  }
  text(pov?'车手视角':'管壁截面',150,53,white,20);
  c.restore();c.restore();c=ctx;
 }
 function render(model){
  state=model;phase=model.clock;
  const {index,value,cam,fade}=model;
  scene=frameOrder.geometry(index,value);
  W=canvas.clientWidth;H=canvas.clientHeight;small=W<=640;
  if(!W||!H)return;
  resize(canvas,ctx,W,H);
  const available=(!small&&(index===3||index===8))?W*.74:W;
  const span=[2850,2900,2540,2610,1810,3010,2800,2420,2770,2830][index];
  const height=[1600,1580,1540,1580,1630,1710,1650,1440,1700,1740][index];
  const scale=Math.min(available/span,(H-Math.max(75,H*.13))/height);
  camera(cam,available*.5,H*.565,scale);
  background();
  if(index===6){split(cam);return}
  car();
  switch(index){
   case 0:{
    frame(null,'silver',1,-1);
    const faults=driver(true);
    frame(null,'silver',1,1);
    label(faults[2],'头盔碰到防滚架','#ff7d7d',144,-76);
    faults.forEach(cross);break;
   }
   case 1:
    engine(false);driver();template();
    if(fade<1){c.save();c.globalAlpha=1-fade;frame();c.restore()}
    break;
   case 2:driver();pedalBox();break;
   case 3:driver();frame(groups.front,'gold');vision();break;
   case 4:driver();frame(groups.front,'gold');frame(groups.main,'cyan');diagonal();break;
   case 5:rear();break;
   case 7:bay();break;
   case 8:wire(0,false,value<100);frame(null,'silver',value/100);break;
   case 9:{
    frame();
    const ends=new Set(members.flatMap(({path})=>[path[0],path.at(-1)]));
    let j=0;
    for(const v of ends)dot(project(v),cyan,(small?1.9:3)+.42*sin(phase*2+j++));
   }
  }
  detail();
 }
 return render;
}
