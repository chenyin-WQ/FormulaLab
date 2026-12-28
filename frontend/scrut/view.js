function drawScrutView(s,r,mode,step){
 const ink='var(--ink)',sub='var(--sub)',act='var(--act)',bg='var(--bg)',card='var(--card)';
 const color=ok=>ok?'var(--good)':'var(--bad)';
 const label=(x,y,value,fill=ink,anchor='start')=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${fill};stroke:none">${value}</text>`;
 const rect=(x,y,w,h,fill,rx=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
 const pill=(x,y,w,title,ok)=>rect(x,y,w,48,color(ok),24)+label(x+w/2,y+31,title+(ok?' · 通过':' · 待查'),card,'middle');
 function gauge(y,title,value,limit,max,unit,ok){
  const mark=32+796*limit/max;
  return label(32,y,title)+label(828,y,value+' '+unit,color(ok),'end')+
   rect(32,y+15,796,14,bg)+rect(32,y+15,796*value/max,14,color(ok))+
   rect(mark-2,y+8,4,28,ink,1);
 }
 let body='';
 if(step===0){
  const [a,b,c]=r.s0Checks,w=796*r.frontPct/100;
  body=gauge(50,'逃生 ≤5.0 s',s.egressS,5,10,'s',a)+
   gauge(119,'头盔净空 ≥50 mm',s.helmetMm,50,100,'mm',b)+
   gauge(188,'静态离地 ≥30 mm',s.rideMm,30,80,'mm',c)+
   label(32,273,`前轴 ${s.frontKg} kg`,act)+label(430,273,`合计 ${r.totalKg} kg`,ink,'middle')+
   label(828,273,`后轴 ${s.rearKg} kg`,sub,'end')+rect(32,292,w-2,22,act)+rect(34+w,292,794-w,22,sub);
 }else if(step===1){
  const angle=Math.min(r.tiltDeg,72)*Math.PI/180;
  const dx=280*Math.cos(angle),dy=280*Math.sin(angle),ratio=s.cgMm/s.trackMm;
  const x=180+dx/2-dy*ratio,y=308-dy/2-dx*ratio;
  body=`<path d="M50 308H465" stroke="${sub}" stroke-width="2"/>
   <path d="M180 308l${dx} -${dy}V308Z" fill="${act}" fill-opacity=".09"/>
   <path d="M180 308L340 30.87" stroke="${sub}" stroke-dasharray="7 6" stroke-width="3"/>
   <path d="M180 308L${x} ${y}L${180+dx} ${308-dy}Z" fill="none" stroke="${act}" stroke-width="3"/>
   <path d="M180 308l${dx} -${dy}" stroke="${color(r.s1Checks[1])}" stroke-width="9"/>
   <path d="M${x} ${y}V316m-8 -10l8 12 8 -12" stroke="${ink}" fill="none" stroke-width="3"/>
   <circle cx="${x}" cy="${y}" r="9" fill="${ink}"/>`+
   label(368,52,'60°',sub)+label(505,85,'理论侧翻角 / 质心铅垂线')+
   label(505,131,r.tiltDeg.toFixed(2)+'°',color(r.s1Checks[1]))+
   label(505,184,`轮距 ${s.trackMm} · 质心高 ${s.cgMm} mm`,sub)+pill(505,230,306,'45° 无泄漏',s.leak45Ok);
 }else if(step===2){
  const [a,b]=r.s2Checks;
  if(mode==='cv') body=gauge(98,'怠速噪声 ≤103 dB(C)',s.noiseIdleDb,103,125,'dB(C)',a)+
   gauge(234,'测试噪声 ≤110 dB(C)',s.noiseTestDb,110,125,'dB(C)',b);
  if(mode==='ev') body=gauge(98,'绝缘 ≥500 Ω/V',s.insulOhmPerV,500,1200,'Ω/V',a)+pill(32,208,796,'淋雨试验',b);
  if(mode==='av') body=gauge(98,'EBS 响应 ≤200 ms',s.ebsMs,200,400,'ms',a)+
   gauge(234,'减速度 ≥10 m/s²',s.ebsDecel,10,20,'m/s²',b);
 }else if(step===3){
  body=`<path d="M210 77H650M210 211H650M430 77V211" stroke="${sub}" stroke-width="7"/>
   <path d="M395 34H465L493 160V245H367V160Z" fill="${bg}" stroke="${sub}" stroke-width="3"/>`+
   label(430,91,'车头 ↑',ink,'middle')+label(430,155,s.noPull?'直线':'跑偏',color(s.noPull),'middle')+
   label(430,215,s.brakeLight?'灯亮':'灯异常',color(s.brakeLight),'middle');
  for(const [i,pos] of ['左前','右前','左后','右后'].entries()){
   const x=i%2?650:210,y=i<2?77:211;
   body+=rect(x-77,y-42,154,84,color(s.lock4),16)+label(x,y+7,pos+(s.lock4?' · 抱死':' · 复查'),card,'middle');
  }
  body+=pill(133,285,594,'BSPD ≥500 ms',s.bspdOk);
 }else{
  const tags=['TECH','TILT','SPEC','BRAKE','EGRESS','READY'];
  const passed=[r.s0Checks[1]&&r.s0Checks[2],...r.stages.slice(1,4),r.s0Checks[0],r.allPass];
  body=label(32,52,'TECH INSPECTION   /   2026')+label(828,52,mode.toUpperCase()+'   ·   '+passed.filter(Boolean).length+' / 6',sub,'end');
  tags.forEach((tag,i)=>{
   const x=32+i%3*270,y=i<3?77:213,ok=passed[i],fg=ok?card:sub;
   body+=`<rect x="${x}" y="${y}" width="256" height="114" rx="12" fill="${ok?color(true):bg}" stroke="${ok?color(true):sub}" stroke-width="2" stroke-dasharray="${ok?'none':'8 5'}"/>`+
    label(x+128,y+46,tag,fg,'middle')+label(x+128,y+84,ok?'✓ 通过':'待检',fg,'middle');
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${scrutSteps[step]}">${body}</svg>`;
}
