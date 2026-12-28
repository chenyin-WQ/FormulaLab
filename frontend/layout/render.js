const ink='var(--ink)',act='var(--act)',sub='var(--sub)',good='var(--good)',bad='var(--bad)';
const path=(s,c=ink,w=2,fill='none',extra='')=>`<path d="${s}" stroke="${c}" stroke-width="${w}" fill="${fill}" ${extra}/>`;
const line=(a,b,c,w,opt)=>path('M'+a+'L'+b,c,w,'none',opt);
const label=(x,y,t,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
const circle=([x,y],r,c=ink,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="${c}" stroke-width="2" fill="${fill}"/>`;
const dash='stroke-dasharray="6 5"';
function frame(){
 const a=rad(q.view),c=Math.cos(a),s=Math.sin(a);
 const pts=framePoints.map(([x,y,z])=>[300+.00224*(x*c+z*s),307-.00224*(y*.98+(x*s-z*c)*.2)]);
 const group=i=>[1,23].includes(i)?act:[8,9,33,52].includes(i)?good:[10,11,13,14].includes(i)?bad:sub;
 const draw=(i,c,w,o)=>path('M'+frameLines[i-1].map(k=>pts[k]).join('L'),c,w,'none','opacity="'+o+'"');
 let g=frameLines.map((_,i)=>draw(i+1,sub,2,.39)).join('');
 if(step===7){
  g+=draw(q.id,act,6,1);
  for(const k of frameLines[q.id-1].slice(0,1))g+=circle(pts[k],6,act,act);
  const r=q.D*1.3;
  return g+circle([70,69],r,act,'var(--card)')+circle([70,69],r-2.6*q.t,ink)+label(70,137,'截面放大')+label(300,351,'M'+String(q.id).padStart(2,'0')+'　·　'+q.D+' × '+q.t);
 }
 for(const i of [10,11,13,14,8,9,33,52,1,23])g+=draw(i,group(i),4,1);
 return g+label(12,350,'车头 ← 前隔板','start')+label(295,350,'前环 · 主环')+label(583,350,'后撑 →','end');
}
function headDetail({A,B,C,P,front,rear}){
 const map=([x,y])=>[300+(x-P[0])*.52,205-(y-P[1])*.52];
 const O=map(P);
 let g=circle(O,78,act,'var(--card)')+circle(O,2,act,act);
 g+='<g '+dash+'>'+circle(O,104,sub)+'</g>';
 for(const [a,b,d] of [[A,B,front],[B,C,rear]]){
  const c=d.gap>=50?good:bad,F=map(d.foot);
  const v=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...v);
  const t=[v[0]/l,-v[1]/l],n=[t[1],-t[0]];
  const point=(p,k,j)=>p.map((z,i)=>z+t[i]*k+n[i]*j);
  g+=line(map(a),map(b),c,4)+line(O,F,sub,1.5,dash);
  if(d.k>=0&&d.k<=1){
   g+=line(point(O,0,78),F,c,5);
   g+=path('M'+point(F,9,0)+'L'+point(F,9,-9)+'L'+point(F,0,-9),ink,1.5);
   g+=circle(F,3,c,c);
  }else g+=circle(F,5,bad);
 }
 return g+label(12,29,'前线 AB','start')+label(588,29,'后线 BC','end')+label(300,342,'虚圆 = 盔外 50 mm　·　沿垂线量净空');
}
function side(x){
 const {H,S,P,A,B,C,J,K,front,rear}=x;
 const pt=([u,v])=>[321+.246*u,336-.246*v];
 const link=(a,b,...args)=>line(pt(a),pt(b),...args);
 const dot=(p,r,c)=>circle(pt(p),r*.246,c);
 const seat=rad(q.angle),tangent=([u,v])=>[u+100*Math.cos(seat),v-100*Math.sin(seat)];
 const base=[A[0]-(A[1]-350)*Math.tan(rad(q.lean)),350];
 const low=[base[0],70],main=[B[0],70],bulk=[q.wall,385];
 let g=link([q.wall,70],main,sub,4)+link([q.wall,70],bulk,sub,5)+link(low,base,ink,5)+link(base,A,ink,5)+link(B,main,ink,5)+link(K,bulk,sub,4)+link(J,C,sub,4)+link(C,main,sub,3)+link(C,[B[0],345],sub,3);
 g+=link(H,S,act)+link(S,P,act)+dot(H,100,act)+dot(S,100,act)+dot(P,150,act)+link(tangent(H),tangent(S),sub,3)+link([q.hx-120,q.hy-100],[q.hx+100,q.hy-100],sub,3);
 g+=link([q.rest,P[1]-95],[q.rest,P[1]+95],act,4);
 g+=link(A,B,front.gap>=50?good:bad,2,dash)+link(B,C,rear.gap>=50?good:bad,2,dash);
 if(step===3){
  g+=link(K,bulk,act,5)+link(J,C,act,5)+dot(K,14,act)+dot(J,14,act)+link([-305,q.wheel],[-225,q.wheel-180],q.wheel>=q.ay?bad:good,7);
  if(q.lean>10)g+=link(A,[-160,350],bad,3,dash);
  const [u,v]=pt(J),a=rad(x.arc);
  g+=path(`M${u} ${v+59} A59 59 0 0 0 ${u+59*Math.sin(a)} ${v+59*Math.cos(a)}`,x.arc>=30?good:bad,3);
  for(const [p,h] of [[A,50],[B,160]]){
   const [x0,y0]=pt([p[0],p[1]-h]);
   g+=line([x0-24,y0],[x0+16,y0],ink,2,dash);
  }
  g+=label(15,34,'短横线 · 下移限位','start')+label(15,62,'前 50 / 主 160','start');
  if(q.lean>10)g+=label(15,90,'斜虚线 · 待补撑','start');
 }else{
  for(const d of [front,rear]){
   const l=Math.hypot(d.foot[0]-P[0],d.foot[1]-P[1]);
   g+=link(P,d.foot,sub,1,dash);
   if(l)g+=link(P.map((v,i)=>v+150*(d.foot[i]-v)/l),d.foot,d.gap<50?bad:good,4);
  }
  g+=label(14,35,'Ø300 头盔','start')+label(14,62,'Ø200 肩 / 髋','start');
 }
 return g+label(...[pt(A)[0]-14,pt(A)[1]-13,'A'])+label(pt(B)[0],pt(B)[1]-11,'B')+label(pt(C)[0],pt(C)[1]-14,'C')+label(300,358,'车头 ←　侧视 · 独立布置模型　→ 车尾');
}
function pedals(x){
 const p=([a,b])=>[58+(a+1160)*.44,315-.44*b];
 const seg=(a,b,...r)=>line(p(a),p(b),...r);
 const {px,py,wall,hard}=q;
 let g=seg([wall-25.4,10],[wall-25.4,455],sub,4)+seg([wall,10],[wall,455],ink,4)+seg([hard,py],[hard,py+60],bad,6);
 g+=seg([px,py],[px,py+120],act,7)+seg([x.tip,py],[x.tip,py+120],x.clear.some(n=>n<25)?bad:good,5)+seg([px,py+60],[x.tip,py+60],sub,2,dash);
 g+=circle(p(x.H),44,act)+circle(p(x.H),3,act,act)+seg(x.H,[px,x.near],x.radius>=915?good:bad,3)+circle(p([px,x.near]),4,ink);
 g+=seg([x.end,0],[x.end,450],sub,2,dash);
 const k=2,u=a=>335+(a+1110)*k;
 return g+label(15,27,'前 ←','start')+label(320,26,'最大行程 · 局部放大')+line([u(wall),45],[u(wall),91],ink,4)+line([u(hard),47],[u(hard),84],bad,4)+line([u(x.tip),45],[u(x.tip),91],act,4)+line([u(Math.max(wall,hard)),68],[u(x.tip),68],ink,2,dash)+label(315,343,'髋心至未踩踏面　'+mm(x.radius));
}
function plate(x){
 const open=step===5,active=open?q.depth>=80:q.push>=400;
 const color=!active?sub:(open?x.side>0:q.width>350&&x.roof>0)?good:bad;
 let g='';
 if(open){
  const origin=60+q.slide*.53;
  g=`<g transform="translate(${origin} 179) scale(.53)">${path('M'+opening.join('L')+'Z',act,4,act,'fill-opacity=".1"')}</g>`;
  const s=origin+xPosition(),h=q.gap*.265;
  function xPosition(){return (500-q.slide)*.53}
  g+=line([s,5],[s,179-h],color,7)+line([s,179+h],[s,352],color,7)+line([s,179-h],[s,179+h],sub,1,dash);
  g+=label(15,178,'前','start')+label(440,178,'后')+label(506,18,'下放 ↓');
  g+=line([460,220],[560,220],ink,4)+line([460,270],[560,270],good,2,dash)+line([450,20+q.depth*2],[570,20+q.depth*2],act,7)+label(510,349,q.depth+' mm');
 }else{
  g=`<g transform="translate(210 ${177-q.raise*.76}) scale(.76)">${path(cross,act,3,act,'fill-opacity=".12"') }<rect x="-25" y="-175" width="50" height="350" fill="${act}" opacity=".09"/></g>`;
  for(const side of [-1,1]){
   const u=210+side*q.width*.38;
   g+=line([u,33],[u,320],color,4);
  }
  g+=line([210,6],[210,177-q.column*.76],color,2)+label(463,84,'向车头推进 ←');
  g+=line([364,180],[576,180],ink)+line([576-x.stop*.25,130],[576-x.stop*.25,230],good,3,dash)+line([576-q.push*.25,147],[576-q.push*.25,213],act,7)+label(470,265,'已推 '+q.push)+' '+label(470,295,'目标 '+x.stop);
 }
 return g;
}
function draw(){
 const x=solve(),{front:F,rear:R,pad,arc,radius,clear,limit,row}=x;
 const cells=[];
 const compact=[
  '中心线 · 59 根　观察角 '+q.view+'°',
  '头枕 '+f(pad,1)+'　前 '+f(F.gap,1)+'　后 '+f(R.gap,1),
  '净空 ≥50　前 '+f(F.gap,1)+'　后 '+f(R.gap,1),
  '主撑 '+f(arc,1)+'°　前撑下移 '+q.fd+'　后倾 '+q.lean+'°',
  '径向 '+f(radius,1)+' / 915　运动 '+f(Math.min(...clear),1)+' / 25',
  '单侧 '+f(x.side,1)+'　下降 '+q.depth+' / 125',
  '单侧 '+f((q.width-350)/2,1)+'　顶部 '+x.roof+'　目标 '+x.stop,
  'M'+q.id+'　'+x.mat,
  '仍需处理 '+x.checks.filter(r=>!r[1]).length+' 项'
 ];
 $('#compact').textContent=compact[step];
 $('#compact').className=step>0&&step<8?(x.checks[step-1][1]?'ok':'fail'):'';
 const add=(k,v,c)=>cells.push(`<div class="stat">${k}<b class="${c==null?'':c?'ok':'fail'}">${v}</b></div>`);
 const dual=()=>{for(const [name,z] of [['前线 AB',F],['后线 BC',R]]){
  add(name+' 净空',mm(z.gap),z.gap>=50);
  if(step===2)add('垂足比例 '+f(z.k,3)+' · 段距',mm(z.segment),z.k>=0&&z.k<=1);
 }};
 let action='',legend='',g='';
 if(step===0||step===7)g=frame();
 else if(step===2)g=headDetail(x);
 else if(step<=3)g=side(x);
 else if(step===4)g=pedals(x);
 else if(step<7)g=plate(x);
 else g=side(x);
 if(step===0){
  add('前环顶 · 中线','555.7');add('主环顶 · 中线','1165.7');add('隔板至前环中线','700');
  legend='高亮为两环、隔板与斜撑。旋转只改变观察方向。';
  action='先定座椅和踏板基准，再调保护线与斜撑，最后检查两板路径和材料。700 mm 不是脚部净距。';
 }else if(step===1||step===2){
  dual();add('头圆心 x / 高',x.P.map(v=>f(v,1)).join(' / '));add('头枕间距',mm(pad),pad>=0&&pad<=25.4);
  legend=step===2?'固定头心放大。实线进入虚圆，表示净空不足。保护线延伸到画面外，垂足比例 0 至 1 表示落在该段内。':'默认环顶 = 中线高 + 假设半径 12.7。彩色圆为模板，实线为侧向投影，环腿分列人体两侧，虚线 AB、BC 为保护线。净空从圆边量起。';
  action=[!x.checks[0][1]?x.checks[0][2]:'',F.gap<50?'前线不足，调整坐姿或抬高环顶。':'',R.gap<50?'后线不足，回查后倾与后撑底位置。':'',[F,R].some(z=>z.k<0||z.k>1)?'垂足越界，核对端点。':''].filter(Boolean).join(' ')||'两线和头枕的示例条件满足。继续核对斜撑与踏板。';
 }else if(step===3){
  add('主撑下移',mm(q.drop),q.drop<=160);add('主撑夹角 ≥30°',f(arc)+'°',arc>=30);add('前撑下移',mm(q.fd),q.fd<=50);add('方向盘顶余量',mm(q.ay-q.wheel),q.ay>q.wheel);
  legend='原 M33/52 中线侧视角 33.10°。这里改用假设外顶点和试设下移量，夹角随之改变。B 至 C 是保护线，实际主撑从 B 下方的连接点出发。';
  action=[q.lean>20?'前环上段超过 20°。':'',q.lean>10?'T 4.14.5 须另加后撑。':'',q.fd>50?'T 4.14.4 抬高前撑连接点。':'',q.drop>160?'主撑接点过低。':'',arc<30?'主撑不足 30°，检查底端后移空间。':'',q.wheel>=q.ay?'方向盘过高。':'',!x.checks[1][1]?'双线仍待调整。':''].join(' ').trim()||'连接几何预筛满足，仍须复核两侧节点与方向盘全转角。';
 }else if(step===4){
  add('径向 R915 余量',mm(radius-915),radius>=915);
  clear.forEach((v,i)=>add(['至防侵平板','至前隔板','至硬部件'][i],mm(v),v>=25));
  add('前舱板终点 x',f(x.end));add('最大包络 x',f(x.tip));
  legend='斜线或横线为最近径向距离。竖虚线为前舱板终点。放大区黑白线为隔板后面，红线为硬部件，强调色为踏板包络。';
  action=(radius<915?'径向不足，踏板前移或髋点后移。':'')+(Math.min(...clear)<25?'最大包络余量不足，回查障碍位置和踏板行程。':'')||'所列距离达到示例下限。尚需确认脚底、管路与运动全程。';
 }else if(step<7){
  const o=step===5,w=o?x.side:(q.width-350)/2,finish=o?q.depth-125:q.push-x.stop;
  add(o?'下放距目标余量':'前推距目标余量',mm(finish),finish>=0);
  add('收窄处单侧余量',mm(w),w>0);
  if(o)add('该站板宽',mm(x.span));else add('中心线顶部余量',mm(x.roof),x.roof>0);
  legend=o?'左为俯视原形，右为下放行程。横实线为上侧杆最低点，虚线为目标。':'左为正视原形，右为推进位置。中带只作定位，顶部障碍按无宽度轴线示例。';
  const gap=Math.min(w,o?Infinity:x.roof);
  action=(gap<0?'预计干涉，回退调整再检查。':gap===0?'零余量接触，待实物核对。':'示例局部无干涉。')+(finish<0?'尚未到目标位置。':'已到目标深度，仍须验证连续路径。');
 }else if(step===7){
  add('教学用途行',row[0]||'待定');add('模型厚度记录',row[1]??'未知');add('A / 限值',f(x.area,3)+' / '+(limit?.[2]??'—'));add('I / 限值',f(x.I,3)+' / '+(limit?.[3]??'—'));add('采样长 m',f(row[2],3));add('试选质量 kg',f(x.mass,3));
  legend='M'+q.id+' · '+row[3]+'。局部截面独立放大。A 单位 mm²，I 单位 mm⁴。记录厚度不是实测值。';
  action=x.mat+'。'+(limit?'该行 D≥'+limit[0]+'，t≥'+limit[1]+'。':'')+'导出仅记录当前选杆。';
 }else{
  dual();add('径向距',mm(radius));add('运动最小间隙',mm(Math.min(...clear)));
  legend='仅回顾当前模型。检测板、材料和真实乘坐均需单独提交证据。';
  action='仍需处理 '+x.checks.filter(a=>!a[1]).length+' 项。没有实车数据，不签发通过结论。';
  const readings=[
   '头枕 '+mm(pad)+'，目标 0 至 25.4',
   '前 '+f(F.gap)+' / 后 '+f(R.gap)+'，均需 ≥50',
   '主 '+f(q.drop)+' / 前 '+f(q.fd)+'，主撑 '+f(arc)+'°，前环后倾 '+q.lean+'°',
   '径向 '+f(radius)+'，行程最小 '+mm(Math.min(...clear)),
   '下降 '+q.depth+' / 125，侧余 '+mm(x.side),
   '前推 '+q.push+' / '+x.stop+'，侧余 '+f((q.width-350)/2)+'，顶余 '+mm(x.roof),
   'M'+q.id+' '+row[3]+'　试选 '+q.D+' × '+q.t
  ];
  $('#controls').innerHTML=x.checks.map(([name,ok,msg],i)=>`<div class="check"><span>${name}<br><small>${readings[i]}</small><br><small class="${ok?'ok':'fail'}">${ok?'示例条件满足':msg}</small></span><button data-go="${i+1}">复查</button></div>`).join('');
 }
 $('svg').innerHTML=g;$('#stats').innerHTML=cells.join('');$('#legend').textContent=legend;$('#action').textContent=action;
 document.querySelectorAll('input').forEach(e=>{e.previousElementSibling.value=q[e.id];e.value=q[e.id]});
}

