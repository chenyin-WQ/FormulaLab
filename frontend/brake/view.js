function drawBrakeView(s,r,step){
 const label=(x,y,value,color='ink',anchor='middle')=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:var(--${color})">${value}</text>`;
 const line=(x,y,X,Y,color='line',width=2,dash='none')=>
  `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="var(--${color})" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
 const box=(x,y,w,h,color='bg')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="var(--${color})"/>`;
 const dot=(x,y,color)=>`<circle cx="${x}" cy="${y}" r="7" fill="var(--${color})" stroke="var(--card)" stroke-width="3"/>`;
 const state=ok=>ok?'good':'bad';
 let g='';
 if(step===0||step===3){
  const heat=step===3,end=heat?24:1.6,live=heat?s.stops:s.decelG;
  const top=heat?Math.max(650,r.tempRiseAt(24)*1.05):1;
  const x=n=>90+710*n/end,y=v=>286-206*v/top;
  const ideal=n=>n*(1-s.frontStaticPct/100-n*s.cgMm/s.wbMm);
  const actual=n=>n*(1-s.biasPct/100);
  const value=heat?r.tDiscC:actual(live);
  g+=label(30,50,heat?'前盘温度 / °C':'后轴制动力 / 车重','ink','start');
  g+=label(420,50,heat?'热衰退线 550 °C':'理想 I-曲线以上 · 后轮先锁风险','bad');
  g+=label(830,50,heat?`${value.toFixed(1)} °C`:`实际 β = ${s.biasPct}%`,'act','end');
  for(let i=0;i<=4;i++){
   const n=i*end/4;
   g+=line(x(n),80,x(n),286)+label(x(n),327,(heat?n:n.toFixed(1))+(heat?' 次':' g'));
  }
  g+=line(90,286,800,286,'sub')+label(65,292,'0','sub','end');
  g+=line(x(live),y(value),x(live),286,'sub',2,'4 5');
  if(heat){
   g+=label(72,y(550)+6,'550','bad','end')+line(90,y(550),800,y(550),'bad',3,'10 7');
   g+=line(90,y(r.tempRiseAt(0)),800,y(r.tempRiseAt(24)),'act',4);
  }else{
   const curve=`M90 286 Q445 ${y(end/2*(1-s.frontStaticPct/100))} 800 ${y(ideal(end))}`;
   g+=`<path d="${curve} V80 H90 Z" fill="var(--bad)" opacity=".12"/>
    <path d="${curve}" fill="none" stroke="var(--good)" stroke-width="4"/>`;
   for(const v of [.2,.4,.6,.8,1]) g+=label(75,y(v)+6,v,'sub','end');
   g+=line(90,286,800,y(actual(end)),'act',4,'12 5')+dot(x(live),y(ideal(live)),'good');
  }
  g+=dot(x(live),y(value),'act');
 }else if(step===1){
  g+=label(100,54,'踏板')+label(263,54,'平衡杆')+label(439,54,'双主缸')+label(692,54,'压力表 · 上限 12 MPa');
  const pivot=113+140*(1-s.biasPct/100);
  g+=line(60,125,118,251,'ink',9)+line(54,125,118,pivot,'ink',5);
  g+=line(118,pivot,263,pivot,'act',5)+line(263,106,263,260,'ink',9)+dot(263,pivot,'act');
  g+=label(95,302,'400 N')+label(263,302,`前 ${s.biasPct}%`,'act');
  [r.pFrontMPa,r.pRearMPa].forEach((p,i)=>{
   const y=113+140*i,c=state(r.s1Checks[i]);
   g+=line(263,y,562,y,c,5)+box(351,y-29,175,58)+box(359,y-22,9,44,c);
   g+=label(444,y+7,`${i?'后':'前'} Ø${i?s.mcRearMm:s.mcFrontMm} mm`);
   g+=box(562,y-9,250,18,'line')+box(562,y-9,250*p/26,18,c);
   const limit=562+250*12/26;
   g+=line(limit,y-17,limit,y+17,'bad',3)+label(688,y+47,`${p.toFixed(2)} MPa`,c);
  });
 }else if(step===2){
  const scale=360/Math.max(r.tBrakeF,r.tBrakeR,r.tLockF,r.tLockR);
  g+=label(205,50,'单轮力矩 / N·m · 脚力 400 N')+label(711,50,'抱死脚力 / 限值 450 N');
  [[r.tBrakeF,r.tLockF,r.fLockFrontN],[r.tBrakeR,r.tLockR,r.fLockRearN]].forEach(([brake,lock,force],i)=>{
   const y=104+i*136,c=state(force<=450&&(i===0||r.s2Checks[0]));
   g+=box(605,y-26,214,100)+label(712,y+31,`${force.toFixed(1)} N`,c);
   g+=label(82,y+7,i?'后轮制动':'前轮制动','act')+label(82,y+55,'抱死阈值','sub');
   g+=box(150,y-10,scale*brake,20,'act')+box(150,y+38,scale*lock,20,'sub');
   g+=label(590,y+7,brake.toFixed(1),'act','end')+label(590,y+55,lock.toFixed(1),'sub','end');
  });
 }else{
  g+=label(144,55,'车检项目')+label(440,55,'现场确认条件')+label(730,55,'记录状态');
  r.s4Checks.forEach((ok,i)=>{
   const y=132+122*i,c=state(ok);
   g+=box(35,y-44,790,88)+box(35,y-44,8,88,c);
   g+=label(144,y+7,i?'BSPD':'四轮抱死')+label(440,y+7,i?'≥500 ms 锁存断电':'直线制动 · 不跑偏');
   g+=dot(661,y,c)+label(738,y+7,ok?'已确认':'待确认',c);
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${brakeSteps[step]}">${g}</svg>`;
}
