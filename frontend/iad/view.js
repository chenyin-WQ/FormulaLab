function drawIadView(s,r,step){
 const ink='var(--ink)',sub='var(--sub)',act='var(--act)',line='var(--line)',card='var(--card)',good='var(--good)',bad='var(--bad)';
 let body='';
 function label(x,y,value,color=ink,size=18){
  body+=`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${color};font-size:${size}px">${value}</text>`;
 }
 function path(d,color=sub,width=2,dash='none'){
  body+=`<path d="${d}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" fill="none"/>`;
 }
 function box(x,y,w,h,fill,stroke='none',radius=4,dash='none'){
  body+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-dasharray="${dash}"/>`;
 }
 function gauge(x,y,w,value,limit,max,pass){
  box(x,y,w,16,line);
  box(x,y,w*value/max,16,pass?good:bad);
  path(`M${x+w*limit/max} ${y-8}v32`,ink,3);
 }
 if(step===0){
  const h=s.heightMm*.8;
  for(const [x,caption,dim] of [[215,'侧视 · 长',s.lenMm],[645,'正视 · 宽',s.widthMm]]){
   const w=dim*.8;
   label(x,51,`${caption} ${dim} mm`,act,20);
   box(x-w/2,218-h,w,h,'var(--bg)',r.dimOk?act:bad);
   for(let i=14;i<w-6;i+=16) path(`M${x-w/2+i} ${224-h}v${h-12}`,line,2);
   box(x-80,138,160,80,'none',sub,0,'6 5');
  }
  label(430,252,`高 ${s.heightMm} mm　｜　虚线基准 200 × 200 × 100 mm`);
  gauge(50,275,760,r.keJ,7350,Math.max(10000,r.keJ),r.keOk);
  label(185,329,`初始动能 ${r.keJ.toFixed(1)} J`,r.keOk?good:bad,20);
  label(672,329,'竖线门槛 ≥ 7350 J');
 }else if(step===1){
  const y=g=>280-200*g/Math.max(45,r.peakG);
  label(119,51,'减速度 / g');
  path('M56 70V280H546');
  for(const g of [20,40]) path(`M56 ${y(g)}H546`,bad,2,'9 5');
  path(`M56 ${y(r.avgG)}H546`,good,3,'4 4');
  // A symmetric pulse whose time average equals peak / peakFactor.
  const points=[];
  for(let i=0;i<=100;i++){
   const g=r.peakG*(1-Math.abs(i-50)/50)**(s.peakFactor-1);
   points.push(`${56+4.9*i},${y(g)}`);
  }
  path('M'+points.join('L'),act,4);
  body+=`<circle cx="301" cy="${y(r.peakG)}" r="6" fill="${act}"/>`;
  label(301,324,'时间 t · 理想化脉冲');
  label(697,87,`峰值 ${r.peakG.toFixed(2)}g`,act,20);
  label(697,121,'峰值红线 ≤ 40g',bad);
  label(697,178,`平均 ${r.avgG.toFixed(2)}g`,good,20);
  label(697,212,'平均红线 ≤ 20g',bad);
  box(566,261,262,48,card,r.dynOk?good:bad,24);
  label(697,292,s.iaType==='standard'?'标准件 · 核对免测条件':r.dynOk?'复材 · 已确认动态测试':'复材 · 须动态测试',r.dynOk?good:bad);
 }else if(step===2){
  const w=s.aipThickMm*12;
  label(220,55,'侧剖面 · 板厚放大',act,20);
  box(48,130,236-w,106,'var(--bg)',sub);
  label(119,189,'缓冲块');
  box(284-w,94,w,178,r.thickOk?good:bad);
  box(284,80,88,206,card,sub);
  for(let i=0;i<8;i++) path(`M290 ${108+i*23}l76 -20`,line);
  label(239,322,'AIP');
  label(348,322,'前隔板');
  path(`M${284-w/2} 275L239 297`,sub);
  label(624,86,`${s.aipMat==='steel'?'钢':'铝'}板厚度 ${s.aipThickMm.toFixed(1)} mm`,ink,20);
  gauge(442,133,364,s.aipThickMm,r.minThickMm,8,r.thickOk);
  label(624,194,`当前下限 ${r.minThickMm.toFixed(1)} mm`,r.thickOk?good:bad);
  label(624,265,'钢 ≥ 1.5 mm　 /　 铝 ≥ 4.0 mm');
 }else if(step===3){
  label(215,51,`前隔板 · ${s.boltCount} × M8 · ${s.boltGrade} 级`,ink,20);
  box(42,83,346,194,'var(--bg)',sub,12);
  box(84,125,262,110,card,line);
  for(let i=0;i<s.boltCount;i++){
   const d=i*960/s.boltCount;
   const x=d<316?57+d:d<480?373:d<796?853-d:57;
   const y=d<316?98:d<480?98+d-316:d<796?262:1058-d;
   body+=`<circle cx="${x}" cy="${y}" r="9" stroke="${r.boltsOk?good:bad}" stroke-width="4" fill="${card}"/>`;
  }
  label(215,186,`最小中心距 ${s.boltSpacingMm} mm`);
  label(215,321,'中心距要求 ≥ 50 mm',sub);
  label(625,90,`向后塑变 ${s.plasticDefMm} mm　要求 ≤ 25 mm`);
  gauge(442,120,366,s.plasticDefMm,25,50,r.defOk);
  label(625,221,`后方净距 ${s.rearClearMm} mm　要求 ≥ 50 mm`);
  gauge(442,251,366,s.rearClearMm,50,100,r.rearOk);
 }else{
  label(430,68,'IAD / AIP　提交签核',act,20);
  path('M50 99H810',line);
  ['包络·动能','减速度','防侵板','螺接·塑变','签核'].forEach((name,i)=>{
   const x=110+160*i,ok=r.stages[i];
   box(x-72,139,144,52,ok?good:card,ok?good:sub,26,ok?'none':'6 5');
   label(x,172,name,ok?card:sub);
   label(x,230,ok?'通过':'待处理',ok?good:sub);
  });
  label(430,308,r.allPass?'技术条件通过 · 请核对签核记录':'请返回未通过的步骤修正参数',ink,20);
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${iadSteps[step]}">${body}</svg>`;
}
