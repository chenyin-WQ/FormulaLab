// Lengths in mm. For the local plan view x is forward and y is leftward.
const fields={
 L:['轴距 L',1525,1450,1850,5],tf:['前轮距 tf',1200,850,1500,5],tr:['后轮距 tr',890,850,1500,5],
 rim:['轮辋直径',203.2,180,310,.1],travel:['载人跳动行程',50,30,75],height:['载人静态最小离地',30,15,60],
 M:['指定后轴侧倾力矩 N·m',360,0,720,5],R:['后轴中点目标半径 R',3000,2000,6000,25],
 lock:['单轮对称查验角上限 °',40,15,50],a:['左前轮当前角 °',0,-50,50],rail:['安装座外侧距中线',390,300,550],station:['安装座纵向 x（前为正）',-110,-400,400,5]
};
const q=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v[1]]));
const rad=a=>a*Math.PI/180,deg=a=>a*180/Math.PI;
const eps=1e-8;
function turn({L,tf,tr,R}){
 const i=R-tf/2,o=R+tf/2;
 return {inner:deg(Math.atan2(L,i)),outer:deg(Math.atan2(L,o)),paths:[Math.hypot(L,i),Math.hypot(L,o),R-tr/2,R+tr/2]};
}
// SAT. Each row represents A + B cos(u) + C sin(u) >= 0, u=|steer|.
// First two rows use fixed axes. Last four cover both signs of tire-local axes.
function axes({tf,station:x,rail},dir){
 const y=rail-12.5-tf/2;
 const rows=[[40-Math.abs(x),225,100],[12.5-Math.abs(y),100,225]];
 for(const k of [-1,1])rows.push([225,40+k*x,12.5+k*y*dir],[100,12.5+k*y,40-k*x*dir]);
 return rows;
}
function slack(rows,u){
 return Math.min(...rows.map(([A,B,C])=>A+B*Math.cos(u)+C*Math.sin(u)));
}
function contact(g){return g < -eps?'分离':g>eps?'投影重叠':'边界接触'}
// All potential separating-axis sign changes, including isolated tangencies.
function sweep(p,dir){
 const rows=axes(p,dir),end=rad(p.lock),cuts=[0,end];
 for(const [A,B,C] of rows){
  const r=Math.hypot(B,C);
  if(!r||Math.abs(A)>r+eps)continue;
  const t=Math.atan2(C,B),d=Math.acos(Math.max(-1,Math.min(1,-A/r)));
  for(const a of [t-d,t+d])for(const shift of [-2*Math.PI,0,2*Math.PI]){
   const u=a+shift;
   if(u>0&&u<end)cuts.push(u);
  }
 }
 cuts.sort((a,b)=>a-b);
 const intervals=[];
 let first=null;
 for(const [j,u] of cuts.entries()){
  if(first===null&&slack(rows,u)>=-eps)first=dir*deg(u);
  if(j&&slack(rows,(cuts[j-1]+u)/2)>eps){
   const a=dir*deg(cuts[j-1]),b=dir*deg(u),last=intervals.at(-1);
   if(last&&Math.abs(last[1]-a)<eps)last[1]=b;
   else intervals.push([a,b]);
  }
 }
 return {first,overlap:intervals.length>0,intervals};
}
function solve(p=q){
 const {tf,tr,L,R,M,a,station,rail,lock,rim,travel,height}=p;
 const c=Math.cos(rad(a)),s=Math.abs(Math.sin(rad(a))),shift=1000*M/tr;
 const gap=tf/2-rail-225*s-100*c,limit=tf/2-225*Math.sin(rad(lock))-100*Math.cos(rad(lock));
 const ratio=Math.min(tf,tr)/Math.max(tf,tr),margin=Math.min(tf,tr)-.75*Math.max(tf,tr);
 const fixed=Math.min(340-Math.abs(station),112.5-Math.abs(rail-12.5-tf/2));
 const sat=slack(axes(p,a<0?-1:1),rad(Math.abs(a)));
 const left=sweep(p,1),right=sweep(p,-1),steer=turn(p),minR=tf/2+L/Math.tan(rad(lock));
 const checks=[
  ['轴距与轮距',L>=1525&&margin>=0,0,'检查轴距和较小轮距，修改前轮距后重算转角。'],
  ['轮辋、跳动、离地',rim>=203.2&&travel>=50&&height>=30,0,'核对轮辋直径、载人行程和静态最低点。'],
  ['直行排除区 · 单座',fixed<0,0,'安装座触及排除区，先移出直行边界。'],
  ['目标弯半径',R+eps>=minR,2,'增大限位角或接受更大半径，再核对扫掠。'],
  ['左右扫掠 · 单座',left.first===null&&right.first===null,3,'内收或前后移动安装座，也可收紧限位后再查转弯。']
 ];
 return {ratio,margin,shift,inside:1000-shift,outside:1000+shift,difference:2*shift,...steer,minR,gap,limit,staticZone:contact(fixed),current:contact(sat),left,right,checks};
}
