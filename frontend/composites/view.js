function drawCompView(s,r,eiTarget,step){
 const ink='var(--ink)',accent='var(--act)',line='var(--line)',good='var(--good)',bad='var(--bad)';
 const color=r.stages[step]?good:bad;
 const label=(x,y,value,fill=ink,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${fill}">${value}</text>`;
 const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}"/>`;
 const path=(d,stroke=ink,width=3)=>`<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="none"/>`;
 function meter(value,limit,left,right){
  const scale=780/(1.1*Math.max(value,limit)),x=40+limit*scale;
  return label(40,260,left,color)+label(820,260,right,ink,'end')+
   rect(40,283,780,22,line)+rect(40,283,value*scale,22,color)+path(`M${x} 272v44`);
 }
 let body='';
 if(step===0){
  const h=50+2*s.coreMm,t=8+4*r.tf,y=133-h/2;
  const cells=s.coreType==='foam'?'<circle cx="8" cy="7" r="3"/><circle cx="23" cy="16" r="4"/>':
   '<path d="M0 10L6 0H18L24 10L18 20H6ZM24 10H36"/>';
  body=`<defs><pattern id="cells" width="36" height="20" patternUnits="userSpaceOnUse" stroke="${accent}" fill="none">${cells}</pattern></defs>`+
   label(40,52,'夹层截面 · 宽 '+s.widthMm+' mm')+rect(40,y-t,460,t,ink)+rect(40,y,460,h,'url(#cells)')+rect(40,y+h,460,t,ink)+
   label(545,100,`单侧碳纤维 ${r.tf.toFixed(2)} mm`)+label(545,145,`${s.coreType==='foam'?'PMI 泡沫':'铝蜂窝'} ${s.coreMm} mm`,accent)+
   label(545,190,`目标达成率 ${(100*r.eiRatio).toFixed(1)}%`,color)+meter(r.ei,eiTarget,`EI ${r.ei.toExponential(3)} N·mm²`,`目标 ${eiTarget.toExponential(3)} N·mm²`);
 }else if(step===1){
  const half=s.symLayup==='sym_090'?[0,90,0]:[0,45,-45,90];
  const angles=r.symOk?[...half,...half.slice().reverse()]:[0,0,45,90];
  body=label(40,52,'铺层方向示例 · 从上至下')+label(540,52,'中面对称性');
  angles.forEach((angle,i)=>{
   const y=83+(i+.5-angles.length/2)*31+110;
   body+=label(108,y+6,angle+'°',ink,'end')+rect(130,y-12,330,24,line);
   for(let x=148;x<460;x+=30)body+=`<g transform="translate(${x} ${y}) rotate(${-angle})">${path('M-10 0H10',accent,3)}</g>`;
  });
  body+=path('M40 193H490',color,2)+(r.symOk?
   path('M640 151v-20a30 30 0 0 1 60 0v20M621 151h98v64h-98zM650 180l15 14 25-29',good,7):
   path('M545 208Q695 240 768 107M726 118L768 107L773 150',bad,7))+
   label(670,268,r.symOk?'对称 · 镜像配对':'非对称 · 翘曲风险',color,'middle');
 }else if(step===2){
  const a=s.spanMm*.55;
  body=label(430,52,`F = ${s.loadN} N`,accent,'middle')+path('M430 65V119M416 104L430 119L444 104',accent,5)+
   rect(70,128,720,30,ink)+rect(70,135,720,16,line)+label(430,211,`支承跨距 ${s.spanMm} mm`,ink,'middle')+
   meter(r.tauMpa,s.coreTauMpa,`τ = ${r.tauMpa.toFixed(3)} MPa`,`许用 ${s.coreTauMpa} MPa`);
  for(const x of [430-a,430+a])body+=path(`M${x} 160l-19 32h38zM${x-28} 201h56`);
 }else if(step===3){
  const mass=r.resinMassG+s.dryFabricG,w=410*s.dryFabricG/mass;
  const point=(v,radius)=>[680-radius*Math.cos(Math.PI*v/100),224-radius*Math.sin(Math.PI*v/100)].join(' ');
  body=label(40,54,'浸渍用料 · 质量占比')+label(680,54,'真空压差',ink,'middle')+
   rect(40,129,410,42,line)+rect(40,129,w,42,accent)+label(40,105,`干布 ${s.dryFabricG} g`,accent)+
   label(450,208,`树脂 ${r.resinMassG.toFixed(1)} g`,ink,'end')+label(40,285,`合计 ${mass.toFixed(1)} g`)+
   path('M550 224A130 130 0 0 1 810 224',line,16)+path(`M${point(85,130)}A130 130 0 0 1 810 224`,good,16)+
   path(`M${point(85,112)}L${point(85,148)}`)+path(`M680 224L${point(s.vacKpa,106)}`,s.vacKpa>=85?good:bad,6)+
   label(680,267,`${s.vacKpa} kPa`,ink,'middle')+label(680,312,'最低 85 kPa',good,'middle');
 }else{
  body=label(50,57,'试件类别')+label(480,57,'验证项目')+label(800,57,'准备状态',ink,'end');
  ['三点弯样件','预埋件拉拔样件'].forEach((name,i)=>{
   const y=146+i*108,ok=r.s4Checks[i];
   body+=path(`M40 ${y-57}H820`,line,2)+rect(50,y-20,102,26,line)+rect(50,y-22,102,5,ink)+rect(50,y+4,102,5,ink)+
    (i?rect(94,y-38,14,42,accent):path(`M101 ${y-48}v20m-9-9l9 9 9-9`,accent))+
    label(182,y,name)+label(480,y,i?'拉拔载荷':'载荷与挠度')+label(800,y,ok?'已核对':'待核对',ok?good:bad,'end');
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${compSteps[step]}">${body}</svg>`;
}
