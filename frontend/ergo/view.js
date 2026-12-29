function drawErgoView(s,r,step){
 const ink='var(--ink)',sub='var(--sub)',act='var(--act)',card='var(--card)',line='var(--line)';
 const color=ok=>ok?'var(--good)':'var(--bad)';
 const text=(x,y,t,c=ink,size=18)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${c};font-size:${size}px">${t}</text>`;
 const path=(d,c=sub,w=2,dash='none')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const circle=(x,y,a,c=act)=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${card}" stroke="${c}" stroke-width="3"/>`;
 const dim=(x,end,y,c)=>path(`M${x} ${y-9}v18m0 -9H${end}m0 -9v18`,c);
 const pill=(x,y,w,t,c)=>`<rect x="${x-w/2}" y="${y-23}" width="${w}" height="46" rx="23" fill="${card}" stroke="${c}" stroke-width="2"/>`+text(x,y+6,t,c);
 let g='';
 if(step===0){
  const pedal=236+s.hipToPedalMm*.24,top=110-Math.hypot(1,.25)*(36+s.helmetClearMm*.24)-12;
  g=path(`M72 280V${top-8}L406 ${top+75.5}V280M72 280H${pedal+24}L${pedal} 212`,sub,6)
   +path(`M72 ${top-8}l334 83.5`,act,2,'6 6')
   +path('M152 110L177 172L236 274L348 207L'+pedal+' 250',ink,5)
   +path(`M${pedal} 224v48`,act,8);
  for(const [x,y,d] of [[152,110,300],[177,172,200],[236,274,200]])
   g+=circle(x,y,d*.12)+text(x,y+5,'Φ'+d,ink,15);
  g+=dim(236,pedal,306,color(r.s0Checks[0]))+text((236+pedal)/2,334,`踏板距 ${s.hipToPedalMm} / ≥${r.minHipMm} mm`,color(r.s0Checks[0]))
   +text(669,61,'95% 模板 · 侧视',act,20)
   +path('M179 80H310L392 132H521',color(r.s0Checks[1]),2,'5 5')
   +pill(669,132,288,`头盔净空 ${s.helmetClearMm} / ≥50 mm`,color(r.s0Checks[1]))
   +pill(669,208,288,`主环内宽 ${s.hoopInnerWMm} / ≥380 mm`,color(r.s0Checks[2]))
   +text(669,285,s.avActuator?'执行器已安装':'常规踏板位置',sub);
 }else if(step===1){
  function belt(y,a,lo,hi,len,ok){
   const point=deg=>[288-len*Math.cos(deg*Math.PI/180),y-len*Math.sin(deg*Math.PI/180)].join(' ');
   return `<path d="M288 ${y}L${point(lo)}A${len} ${len} 0 0 1 ${point(hi)}Z" fill="var(--good)" opacity=".2"/>`
    +path(`M288 ${y}H64`,sub,1,'5 5')+path(`M288 ${y}L${point(a)}`,color(ok),8)+circle(288,y,7,ink);
  }
  const gap=s.shoulderGapMm;
  g=text(225,51,`肩带 ${s.shoulderAngleDeg}°  /  −20° 至 +10°`,color(r.shOk))
   +path('M288 83V208H411',sub,10)+belt(110,s.shoulderAngleDeg,-20,10,146,r.shOk)
   +belt(208,-s.lapAngleDeg,-65,-45,110,r.lapOk)+text(377,263,`腰带 ${s.lapAngleDeg}°`,color(r.lapOk))+text(377,295,'45°–65°',sub)
   +path('M462 36V324',line)+text(655,51,'后视 · 肩带锚点',act,20)
   +dim(655-gap/2,655+gap/2,88,color(r.gapOk))+path('M492 122H818',sub,9);
  for(const side of [-1,1]){
   const x=655+side*gap/2;
   g+=path(`M${x} 122L${655+side*56} 207`,color(r.gapOk),18)+circle(x,122,9,ink);
  }
  g+=text(655,247,`中心距 ${gap} / 175–235 mm`,color(r.gapOk))
   +pill(655,303,344,'固定环 ≥60 mm² / ≥1.6 mm',color(r.brOk));
 }else if(step===2){
  const x=173-s.helmetGapMm*1.25,w=s.headrestThickMm*1.25;
  g=text(218,52,'头枕剖面 · 佩盔坐姿',act,20)
   +`<rect x="${x-w}" y="79" width="${w}" height="196" rx="8" fill="${line}" stroke="${color(r.s2Checks[0])}" stroke-width="3"/>`
   +circle(270,177,97,sub)+path('M362 150H294L309 189H363M235 270L211 303H349',ink,5)
   +dim(x,173,177,color(r.s2Checks[1]))+dim(x-w,x,293,color(r.s2Checks[0]))
   +text(214,332,`厚 ${s.headrestThickMm} mm · 后距 ${s.helmetGapMm} mm`);
  const bars=[['厚度',s.headrestThickMm,40,70,'mm'],['后距',s.helmetGapMm,25,50,'mm'],['距边',s.edgeMarginMm,50,90,'mm'],['面积',s.headrestAreaCm2,235,350,'cm²']];
  bars.forEach(([name,v,limit,max,unit],i)=>{
   const y=81+76*i,c=color(r.s2Checks[i]);
   g+=text(620,y-23,`${name}  ${v}  /  ${i===1?'≤':'≥'}${limit} ${unit}`,c)
    +path(`M430 ${y}H810`,line,12)+path(`M430 ${y}h${380*v/max}`,c,10)
    +path(`M${430+380*limit/max} ${y-13}v26`,ink,3);
  });
 }else if(step===3){
  const x=606-s.frontHoopToWheelMm,y=s.wheelBelowHoop?196:148;
  const down=90+360*Math.tan(s.sightDownDeg*Math.PI/180);
  g+=text(340,51,`下视角 ${s.sightDownDeg}° / ≥12°`,color(r.sightOk))
   +`<path d="M155 90H515V${down}Z" fill="${color(r.sightOk)}" opacity=".15"/>`
   +path('M155 90H536',sub,2,'6 6')+path(`M155 90L515 ${down}`,color(r.sightOk),3)
   +path('M62 135L118 284H774M109 127L163 259H244',sub,9)
   +circle(119,98,43,ink)+circle(155,90,5,act)
   +path(`M128 169L210 213L${x} ${y}`,ink,6)
   +path(`M${x} ${y-44}v88`,color(s.wheelBelowHoop),12)
   +path('M606 284V132L752 284',sub,8)+path('M240 132H606',sub,1,'6 6')
   +dim(x,606,269,color(r.reachOk))+text(430,329,`前环至方向盘 ${s.frontHoopToWheelMm} / ≤250 mm`,color(r.reachOk))
   +pill(703,78,246,s.wheelBelowHoop?'方向盘未越顶':'方向盘越顶',color(s.wheelBelowHoop));
 }else{
  g=text(430,82,'Cockpit Ergo & Harness Sign-Off Plate',act,20)+path('M48 182H812',line,4);
  ['95%模板','安全带','头枕','视野·可达','签核'].forEach((label,i)=>{
   const x=106+i*162,ok=r.stages[i],c=ok?color(true):sub;
   g+=`<rect x="${x-72}" y="153" width="144" height="58" rx="29" fill="${ok?c:card}" stroke="${c}" stroke-width="2" stroke-dasharray="${ok?'none':'6 5'}"/>`
    +text(x,189,label,ok?card:c)+text(x,246,ok?'通过':'待复核',c,16);
  });
  g+=text(430,313,r.allPass?'几何检查通过 · 可填写签核记录':'请返回未通过的步骤调整参数',color(r.allPass));
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${ergoSteps[step]}">${g}</svg>`;
}
