function drawThermalView(s,r,step){
 const good='var(--good)',bad='var(--bad)',act='var(--act)',line='var(--line)';
 const tone=r.stages[step]?good:bad;
 const label=(x,y,t,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
 const box=(x,y,w,h,color,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}"/>`;
 const path=(d,c,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="3" stroke-dasharray="${dash}" fill="none"/>`;
 function gauge(value,limit,unit){
  const scale=740/Math.max(value,limit*1.2);
  return label(60,194,value.toFixed(2)+' '+unit,'start')+label(800,194,'上限 '+limit.toFixed(1)+' '+unit,'end')
   +box(60,218,740,36,line)+box(60,218,value*scale,36,tone)
   +path('M'+(60+limit*scale)+' 208v56',bad);
 }
 let g='';
 if(step===0){
  g=label(430,60,'整包焦耳热   /   N × I² × R')
   +label(218,125,'单芯电流   '+r.iCellA.toFixed(2)+' A')+label(642,125,'内阻 R_int   '+s.cellResMohm+' mΩ')
   +gauge(r.heatKW,4,'kW')+label(430,312,s.cellCount+' 颗电芯   ·   '+s.parallelN+' 并联');
 }else if(step===1){
  g=path('M130 86H730V144H130V118M120 130l10 -12 10 12M264 76l12 10 -12 10M564 76l12 10 -12 10',act);
  ['电池箱','散热器',s.packMode==='air'?'风扇':'水泵'].forEach((t,i)=>{
   const x=130+300*i;
   g+=box(x-88,54,176,64,'var(--bg)')+label(x,92,t);
  });
  g+=gauge(r.deltaTC,r.maxDt,'°C')+label(430,312,'质量流量   '+r.mdotKgS.toFixed(4)+' kg/s');
 }else if(step===2){
  const y=t=>284-188*(t-s.ambientC)/(Math.max(60,r.tPeakC)-s.ambientC);
  const points=Array.from({length:121},(_,i)=>{
   const t=s.ambientC+(r.tSteadyC-s.ambientC)*(1-Math.exp(-s.enduranceMin*60*i/120/r.tauS));
   return (100+6*i)+' '+y(t);
  });
  g=label(100,56,'22 km 耐久   /   电芯温度','start')+label(820,56,'峰值 '+r.tPeakC.toFixed(2)+' °C','end')
   +path('M100 80V284H820',line)+path('M100 '+y(60)+'H820',bad,'10 7')
   +label(82,y(60)+6,'60 °C','end')+label(452,56,'起点 '+s.ambientC+' °C')
   +path('M'+points.join('L'),act)+`<circle cx="820" cy="${y(r.tPeakC)}" r="7" fill="${tone}"/>`;
  for(let i=0;i<=4;i++) g+=label(100+180*i,328,s.enduranceMin*i/4+(i===4?' min':''),i===4?'end':'middle');
 }else if(step===3){
  const values=[r.heatKW,r.reqKW,s.radCapKW];
  g=box(288,32,284,44,'var(--bg)',22)+label(430,61,'散热裕量   '+r.marginPct.toFixed(1)+' %');
  values.forEach((v,i)=>{
   const x=160+i*270,h=152*v/Math.max(...values);
   g+=box(x-70,286-h,140,h,[act,'var(--sub)',tone][i],4)
    +label(x,270-h,v.toFixed(2)+' kW')+label(x,326,['产热负荷','需求 × 1.25','可用散热'][i]);
  });
 }else{
  g=label(430,64,'EV Thermal Sign-Off Plate')+label(430,114,'热管理签核   /   '+(r.allPass?'满足签核条件':'待整改'));
  ['产热','温差','峰值','散热','签核'].forEach((t,i)=>{
   const x=110+i*160;
   g+=r.stages[i]?box(x-64,158,128,52,good,26):`<rect x="${x-64}" y="158" width="128" height="52" rx="26" stroke="var(--sub)" stroke-dasharray="6 5" fill="none"/>`;
   g+=`<g fill="${r.stages[i]?'var(--bg)':'var(--sub)'}">${label(x,190,t)}</g>`+label(x,252,r.stages[i]?'通过':'待处理');
  });
  g+=label(430,315,'峰值 '+r.tPeakC.toFixed(2)+' °C   /   限值 60 °C');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${thermalSteps[step]}">${g}</svg>`;
}
