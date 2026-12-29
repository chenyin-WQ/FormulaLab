function drawIntakeView(s,r,step){
 const good='var(--good)',bad='var(--bad)',act='var(--act)',line='var(--line)';
 const tone=r.stages[step]?good:bad;
 const text=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
 const rect=(x,y,w,h,c,rx=6)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`;
 const path=(d,c=act)=>`<path d="${d}" stroke="${c}" stroke-width="3" fill="none"/>`;
 function bar(y,value,limit,scale,color){
  const unit=740/Math.max(scale,value);
  return rect(60,y,740,28,line)+rect(60,y,value*unit,28,color)+path('M'+(60+limit*unit)+' '+(y-9)+'v46',bad);
 }
 let g='';
 if(step===0){
  const h=s.restrictorMm*1.2;
  g=text(142,56,'节气门')+text(405,56,'限流阀 ≤20.0 mm')+text(704,56,'稳压腔')
   +rect(610,83,190,154,line,18)
   +[1,-1].map(d=>path(`M55 ${160+d*60} H210 L370 ${160+d*h} H440 L610 ${160+d*60}`)).join('')
   +path('M115 110l54 100 M200 160h112l-12 -8m12 8l-12 8 M482 160h104l-12 -8m12 8l-12 8')
   +text(405,166,'M = 1')+text(705,166,s.plenumL.toFixed(1)+' L')
   +text(430,266,'阻塞流量  '+r.mdotMaxKgS.toFixed(5)+' kg/s   ·   功率估算  '+r.estMaxKw.toFixed(1)+' kW')
   +rect(94,287,300,47,line,23)+rect(466,287,300,47,line,23)
   +text(244,317,'排量 '+s.dispCc+' cc  /  ≤710 cc')+text(616,317,'喉径 '+s.restrictorMm.toFixed(1)+' mm  /  ≤20.0 mm');
 }else if(step===1){
  const x=60+740*Math.min(1,r.helmHz/Math.max(160,r.helmHz));
  g=text(240,54,'歧管 D '+s.runnerDMm+' mm  /  L '+s.runnerLenMm+' mm')+text(600,54,'稳压腔 V '+s.plenumL.toFixed(1)+' L')
   +path('M60 106H392V78H800V222H392V194H60')
   +rect(185,111,90,78,line)+text(230,156,'气柱')
   +path('M275 150H423l16 -26 32 52 32 -52 32 52 32 -52 32 52 16 -26H800')
   +text(602,206,'空气弹簧')+text(430,261,'谐振频率 '+r.helmHz.toFixed(1)+' Hz  /  目标 25–140 Hz')
   +rect(60,285,740,18,line)+rect(60,285,x-60,18,tone)+path('M'+x+' 276v36',tone)
   +text(430,336,'等效转速 '+Math.round(r.tuneRpm)+' rpm');
 }else if(step===2){
  const x=60+(s.lambda-0.75)*740/0.35;
  g=text(430,55,'喷油占空比 '+r.dutyPct.toFixed(1)+'%  /  目标 ≤'+s.dutyTargetMax+'%')
   +bar(83,r.dutyPct,s.dutyTargetMax,100,r.dutyPct<=s.dutyTargetMax?good:bad)
   +text(430,153,'需求 '+r.fuelCcMin.toFixed(1)+' cc/min  /  总流量 '+r.capCcMin+' cc/min')
   +text(430,214,'Lambda  '+s.lambda.toFixed(2))
   +rect(60,241,740,28,line)+rect(60+740*8/35,241,740*12/35,28,good)
   +path('M'+x+' 230v50',act)+text(141,312,'偏浓')+text(356,312,'目标 0.83–0.95')+text(643,312,'相对目标偏稀');
 }else if(step===3){
  g=text(430,60,'耐久平均油耗  '+s.avgFuelLPer100.toFixed(1)+' L/100 km')
   +bar(111,s.avgFuelLPer100,26,35,tone)+text(610,185,'零分线 26 L/100 km')
   +rect(185,222,490,88,line,20)+text(430,273,'22 km 预计用油  '+r.enduranceL.toFixed(3)+' L');
 }else{
  g=text(430,70,'CV Intake Sign-Off Plate')+path('M50 100H810',line)
   +['限流','谐振','喷油','油耗','签核'].map((label,i)=>{
    const x=118+i*156,ok=r.stages[i];
    return (ok?rect(x-65,144,130,60,good,30):`<rect x="${x-65}" y="144" width="130" height="60" rx="30" fill="none" stroke="var(--sub)" stroke-dasharray="6 5"/>`)
     +`<g fill="${ok?'var(--bg)':'var(--sub)'}">${text(x,180,label)}</g>`+text(x,247,ok?'通过':'待复核');
   }).join('')+text(430,315,r.allPass?'校核完成 · 可填写签核信息':'请先处理未通过项');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${intakeSteps[step]}">${g}</svg>`;
}
