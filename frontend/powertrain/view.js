function drawPtView(s,r,mode,step){
 const label=(x,y,value,color='ink',anchor='middle')=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:var(--${color})">${value}</text>`;
 const box=(x,y,w,h,color='bg',opacity=1)=>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" fill="var(--${color})" opacity="${opacity}"/>`;
 const line=(x,y,X,Y,color='line',dash='none')=>
  `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="var(--${color})" stroke-width="2" stroke-dasharray="${dash}"/>`;
 const state=ok=>ok?'good':'bad';
 let g='';
 if(step<2){
  const accel=step===1,end=accel?5:150,limit=accel?r.t75:r.vMaxKmh;
  const top=accel?Math.max(120,Math.ceil(r.v*3.6/20)*20):Math.ceil(r.fPeakDriveN/1000)*1000;
  const x=n=>98+690*n/end,y=n=>284-188*n/top;
  const color=state(r.stages[step]),mark=x(Math.min(limit,end));
  const value=accel?(r.x<75?'12 s 未达 75 m':'75 m · '+limit.toFixed(2)+' s'):'极速 '+limit.toFixed(1)+' km/h';
  g+=label(120,50,accel?'车速 / km/h':'轮端牵引力 / N','act');
  g+=label(415,50,accel?'附着上限 '+Math.round(r.fTracMax)+' N':'目标 95–130 km/h','good');
  g+=label(708,50,value+(limit>end?' →':''),color);
  for(let i=0;i<=4;i++){
   const n=top*i/4;
   g+=line(98,y(n),788,y(n))+label(84,y(n)+6,n,'sub','end');
  }
  for(let i=0;i<=5;i++) g+=label(x(i*end/5),327,i*end/5+(i===5?(accel?' s':' km/h'):''),'sub');
  let data=[[0,0]];
  if(accel){
   // Force has its own scale, independent of the speed axis.
   const band=94-25*r.fTracMax/6000;
   g+=box(98,band-5,690,10,'good',.2)+line(98,band,788,band,'good');
   for(const p of r.pts) if(p.t<=end) data.push([p.t,p.v*3.6]);
   if(limit<=end) data.push([limit,r.v*3.6]);
  }else{
   g+=box(x(95),96,x(130)-x(95),188,'good',.15);
   const last=Math.min(limit,end);
   data=Array.from({length:101},(_,i)=>{
    const speed=last*i/100;
    return [speed,Math.min(r.fPeakDriveN,r.wheelPowerW/Math.max(.5,speed/3.6))];
   });
  }
  g+=`<polyline points="${data.map(([u,w])=>x(u)+','+y(w)).join(' ')}" stroke="var(--act)" stroke-width="5" fill="none"/>`;
  g+=line(mark,94,mark,284,color,'7 5');
  if(limit>end) g+=`<path d="M790 175h30l-10 -9m10 9l-10 9" fill="none" stroke="var(--bad)" stroke-width="3"/>`;
 }else if(step===2){
  const needs=[s.qIdle,s.qAuto,s.qFull],caps=[r.capIdle,r.capAuto,r.capFull];
  const scale=166/Math.max(...needs,...caps);
  g+=label(260,50,'排热需求 kW','act')+label(600,50,'散热能力 kW','good')+line(40,278,820,278);
  ['原地怠速','低速绕桩','高速全油门'].forEach((name,i)=>{
   const cx=165+i*265;
   [needs[i],caps[i]].forEach((v,j)=>{
    const x=cx+(j?47:-47),y=278-v*scale,color=j?'good':'act';
    g+=box(x-36,y,72,278-y,color)+label(x,y-12,v.toFixed(1),color);
   });
   g+=label(cx,321,name,state(r.s2Checks[i]));
  });
 }else if(step===3){
  const rows=mode==='cv'
   ?[['限流阀 ≤20 mm',s.restrictorMm,20],['怠速 ≤103 dB',s.noiseIdleDb,103],['测试 ≤110 dB',s.noiseTestDb,110]]
   :[['电机 ≤110 °C',s.motorTempC,110],['电控 ≤85 °C',s.invTempC,85]];
  rows.push(['链条挠度 10–25 mm',s.chainDeflMm,25,10]);
  g+=label(145,49,'预检范围')+label(480,49,'绿色区间为允许值','good')+label(750,49,'当前值');
  rows.forEach(([name,v,max,min=0],i)=>{
   const y=111+i*(rows.length===4?65:94),color=state(r.s3Checks[i]);
   const x=n=>270+260*n/max;
   g+=label(145,y+6,name)+box(270,y-9,390,18)+box(x(min),y-9,x(max)-x(min),18,'good',.35);
   g+=box(x(v)-4,y-18,8,36,color)+label(750,y+6,v,color);
  });
 }else{
  const values=[r.vMaxKmh.toFixed(1)+' km/h',r.x<75?'未达 75 m':r.t75.toFixed(2)+' s',
   r.s2Checks.filter(Boolean).length+' / 3 工况',r.s3Checks.filter(Boolean).length+' / '+r.s3Checks.length+' 项'];
  g+=label(170,50,'预检项目')+label(455,50,'计算结果')+label(726,50,'状态');
  r.s4Checks.forEach((ok,i)=>{
   const y=109+i*64;
   g+=box(36,y-29,788,51)+label(170,y+5,ptSteps[i])+label(455,y+5,values[i])+label(726,y+5,ok?'通过':'红线',state(ok));
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${ptSteps[step]}">${g}</svg>`;
}
