const ink='var(--ink)',sub='var(--sub)',hot='var(--act)',ok='var(--good)',bad='var(--bad)',paper='var(--card)';
const line=(x,y,X,Y,c=ink,w=2,d='none')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}"/>`;
const text=(x,y,s,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
const path=(p,c=ink,w=2,b='none',alpha=1)=>`<path d="M${p.join('L')}" fill="${b}" stroke="${c}" stroke-width="${w}" opacity="${alpha}" stroke-linejoin="round"/>`;
const circle=(x,y,r,c,b=paper)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${b}" stroke="${c}" stroke-width="2"/>`;
const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const rad=a=>Math.PI*a/180;
const demo={view:22,angle:60,host:30,phase:90,stress:220};
function frame(){
 const c=Math.cos(rad(demo.view)),s=Math.sin(rad(demo.view));
 const p=framePoints.map(([x,y,z])=>[326+.00234*(x*c+z*s),321-.00234*(y*.98+(x*s-z*c)*.2)]);
 let g=frameLines.map(row=>path(row.map(i=>p[i]),sub,2,'none',.38)).join('');
 const pts=frameLines[selected].map(j=>p[j]);
 g+=path(pts,hot,6)+circle(...pts[0],6,hot)+circle(...pts.at(-1),6,hot);
 return g+text(15,31,mid(selected)+' · '+parts[selected][3],'start')+text(320,374,'车头 ←　59 根采样中心线　→ 车尾');
}
function member(){
 const pts=frameLines[selected].map(j=>framePoints[j]),o=pts[0];
 const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0),unit=a=>a.map(x=>x/Math.hypot(...a));
 const vectors=pts.map(p=>p.map((u,i)=>u-o[i])),u=unit(vectors.at(-1));
 const delta=vectors.map(v=>v.map((x,i)=>x-dot(v,u)*u[i])).sort((a,b)=>Math.hypot(...b)-Math.hypot(...a))[0];
 const v=Math.hypot(...delta)>.01?unit(delta):[0,0,0];
 const X=vectors.map(p=>dot(p,u)),Y=vectors.map(p=>dot(p,v)),w=Math.max(...X)-Math.min(...X),h=Math.max(...Y)-Math.min(...Y);
 const k=Math.min(353/w,198/Math.max(h,1));
 const projected=X.map((x,i)=>[217+k*(x-Math.min(...X)-w/2),155-k*(Y[i]-Math.min(...Y)-h/2)]);
 const A=projected[0],B=projected.at(-1),[l,ch,t]=rows[selected];
 let g=path(projected,sub,9)+path(projected,hot,2);
 if(h>1)g+=line(...A,...B,ok,2,'7 4');
 g+=line(A[0],286,B[0],286,ok,2)+text(220,316,'弦长 '+fmt(ch));
 for(const [j,p] of [A,B].entries())g+=circle(...p,5,hot)+line(p[0],p[1]+7,p[0],291,sub,1,'3 5')+text(p[0],p[1]-12,j?'B':'A');
 const r=current(),D=r.D??25.4,wall=r.t??t;
 g+=text(220,29,'采样折线 '+fmt(l))+text(517,48,r.D&&r.t?'实测截面':r.D||r.t?'截面待补':'教学截面');
 if(wall&&Boolean(r.D)===Boolean(r.t)){
  g+=circle(517,156,82,hot,hot)+circle(517,156,82*(1-2*wall/D),ink)+text(517,270,'Ø'+D+' × '+wall);
 }else g+=text(517,154,'尺寸不全');
 return g+text(320,369,'单杆投影 · 截面另行放大 · 不作下料');
}
// Surface intersection with the positive branch-axis root. Not a tool path.
function saddle(phi){
 const a=rad(demo.angle),r=12.7,R=demo.host/2,z=r*Math.sin(phi);
 return (r*Math.cos(phi)*Math.cos(a)+Math.sqrt(Math.max(0,R*R-z*z)))/Math.sin(a);
}
function notch(){
 const a=rad(demo.angle),k=4.3,x=150,y=175,r=12.7;
 const t=[Math.cos(a),-Math.sin(a)],P=u=>[x+u*t[0],y+u*t[1]];
 let g=line(...P(-145),...P(145),sub,k*demo.host)+line(...P(-137),...P(137),paper,2,'8 5');
 const p=Array.from({length:101},(_,i)=>{const h=i*Math.PI/100;return [x+k*saddle(h),y-r*k*Math.cos(h)]});
 g+=path([...p,[405,y+r*k],[405,y-r*k],p[0]],ink,2,paper)+path(p,hot,5);
 g+=line(45,y,414,y,ink,1,'5 4')+circle(x,y,4,ink);
 const h=rad(demo.phase),s=saddle(h),j=y-r*k*Math.cos(h);
 g+=line(x,j,x+k*s,j,ok,3)+circle(x+k*s,j,5,ok,ok);
 g+=circle(523,y,77,ink)+line(523,y,523+77*Math.sin(h),y-77*Math.cos(h),ok,3)+circle(523+77*Math.sin(h),y-77*Math.cos(h),5,ok,ok);
 g+=text(520,67,'端视 · '+demo.phase+'°')+text(520,286,'支管 Ø25.4')+text(320,34,'轴夹角 '+demo.angle+'°　主管 Ø'+demo.host);
 const z=rating(selected,current());
 const tol=current().tol;
 if(z.delta!=null&&tol!=null){
  const marker=320+130*Math.max(-1.6,Math.min(1.6,z.delta/tol));
  g+=line(190,355,450,355,ok,7)+line(320,345,320,365,ink,2)+circle(marker,355,6,z.outside?bad:ok,z.outside?bad:ok);
  return g+text(320,323,'s '+fmt(s)+'　脱胎偏差 '+fmt(z.delta,3)+' mm')+text(320,383,'− 公差　　　　0　　　　+ 公差');
 }
 return g+text(320,336,'轴交点 → 所选周向的管口　s = '+fmt(s)+' mm')+text(320,373,'理想外表面相贯 · 无间隙与焊缩补偿');
}
const materialKeys=['E','Y','U','WY','WU'],rule=[200,305,365,180,300];
function basis(r){return materialKeys.map((k,i)=>Math.min(r[k]??Infinity,rule[i]))}
function strength(){
 const [E,Y,U,W,V]=basis(current()),v=demo.stress,k=1.32;
 let g=text(320,32,'同一假设应力 '+v+' MPa · 竖线为输入应力');
 for(const [i,name,a,b] of [[0,'母材',Y,U],[1,'焊点',W,V]]){
  const y=100+140*i;
  g+=text(15,y+10,name,'start')+rect(86,y,k*b,26,sub)+rect(86,y,k*a,26,v<=a?ok:bad)+line(86+k*v,y-20,86+k*v,y+43,hot,4);
  g+=text(320,y+65,'Sy '+a+'　Su '+b+' MPa　应力 / Sy = '+fmt(v/a));
 }
 return g+text(320,367,'E '+E+' GPa · 缺证明项暂用规则值演示');
}
function specimen(){
 const k=1.52,x=320,y=171,h=38*k/2,w=25.4*k;
 let g=rect(x-w/2,y-h,w,2*h,hot);
 for(const d of [-1,1]){
  const left=x-(d<0?50:153)*k,z=y+d*h;
  g+=rect(left,z-w/2,203*k,w,sub)+line(left,z,left+203*k,z,paper,1.5,'6 4');
  g+=line(x,z+32*d,x+50*k*d,z+32*d,hot,2)+text(x+25*k*d,z+53*d,'50');
  g+=line(left,z+85*d,left+203*k,z+85*d,ink)+text(left+101.5*k,z+109*d,'203 mm');
 }
 g+=line(x,y-78,x,y+78,ink,1,'6 3')+line(204,y-h,204,y+h,hot,3)+text(174,y+6,'38');
 return g+text(320,370,'图 2.5 · 中心距 38　短管垂直接合　管径示意');
}
