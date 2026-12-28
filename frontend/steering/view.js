function drawSteeringView(s,r,step){
 const ink='var(--ink)',muted='var(--sub)',accent='var(--act)',good='var(--good)',bad='var(--bad)',line='var(--line)',card='var(--card)';
 let body='';
 function label(x,y,value,color=ink,size=18){
  body+=`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${color};font-size:${size}px">${value}</text>`;
 }
 function path(d,color=muted,width=2,dash='none'){
  body+=`<path d="${d}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" fill="none"/>`;
 }
 function rect(x,y,w,h,fill,rx=8){
  body+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
 }
 function dot(x,y,color){
  body+=`<circle cx="${x}" cy="${y}" r="6" fill="${color}"/>`;
 }
 if(step===0){
  const scale=Math.min(465/(1000*r.turnRadiusM),175/s.wheelbaseMm);
  const radius=r.turnRadiusM*1000*scale;
  const outer=60+(r.turnCenterR+s.trackFrontMm/2)*scale;
  const inner=outer-s.trackFrontMm*scale,front=270-s.wheelbaseMm*scale;
  label(282,54,'俯视 · 左转 / 外前轮轨迹',muted);
  path(`M60 270 H${60+radius} M60 270 L${inner} ${front}`,muted,1.5,'6 5');
  path(`M60 270 L${outer} ${front} A${radius} ${radius} 0 0 1 ${60+radius} 270`,accent,3);
  path(`M${inner} ${front} H${outer} M${inner} 270 H${outer} M${(inner+outer)/2} ${front} V270`,ink,4);
  dot(60,270,accent);
  label(85,322,'转向中心');
  for(const [x,angle] of [[inner,r.innerDeg],[outer,s.outerDeg]]){
   rect(x-9,249,18,42,ink,4);
   body+=`<rect x="-9" y="-21" width="18" height="42" rx="4" fill="${accent}" transform="translate(${x} ${front}) rotate(${-angle})"/>`;
  }
  const a=r.idealInnerDeg*Math.PI/180,dx=40*Math.sin(a),dy=40*Math.cos(a);
  path(`M${inner-dx} ${front-dy} L${inner+dx} ${front+dy}`,good,3,'5 4');
  label(366,322,`轴距 ${s.wheelbaseMm} mm`);
  path('M560 40 V320',line);
  rect(583,32,251,44,r.wbOk?good:bad,22);
  label(708,61,'T2.3.1 ≥1525 mm',card);
  label(708,121,`外轮 ${s.outerDeg}°`);
  label(708,166,`内轮 ${r.innerDeg.toFixed(2)}°`,accent);
  label(708,211,`理想内轮 ${r.idealInnerDeg.toFixed(2)}°`,good);
  label(708,286,`转弯半径 ${r.turnRadiusM.toFixed(2)} m`,r.turnRadiusM<=5.5?ink:bad,20);
 }else if(step===1){
  path('M430 32 V328',line);
  for(const side of [false,true]){
   const x=side?624:222,angle=side?s.casterDeg:s.kpiDeg;
   const ground=x+(side?r.mechTrailMm:-s.scrubMm)*1.9;
   label(x,54,side?`侧视 · 后倾 ${angle}° →`:`正视 · 内倾 ${angle}°`);
   if(side) body+=`<circle cx="${x}" cy="180" r="88" fill="${card}" stroke="${ink}" stroke-width="8"/>`;
   else{
    rect(x-45,88,90,184,ink,18);
    rect(x-34,98,68,164,card,12);
   }
   path(`M${x-166} 272 h350 M${x} 76 V272`,muted,2,'6 5');
   path(`M${ground} 272 l${-195*Math.tan(angle*Math.PI/180)} -195`,accent,4);
   path(`M${x} 272 H${ground}`,good,7);
   dot(x,272,ink);
   dot(ground,272,accent);
   label(x,322,side?`机械拖距 ${r.mechTrailMm.toFixed(2)} mm`:`主销偏移距 ${s.scrubMm} mm`,(side?r.trailOk:r.scrubOk)?good:bad);
  }
 }else if(step===2){
  function gauge(y,title,value,limit,unit){
   const max=Math.max(value,limit*1.5),color=value<=limit?good:bad;
   label(210,y,title);
   label(724,y,value.toFixed(2)+unit,color,20);
   rect(66,y+22,728,18,line);
   rect(66,y+22,728*value/max,18,color);
   path(`M${66+728*limit/max} ${y+12} v38`,ink,4);
  }
  gauge(59,'方向盘自由行程 ≤7.0°',s.freePlayDeg,7,'°');
  gauge(165,'单手切向力 ≤85 N',r.handForceN,85,' N');
  rect(236,264,388,54,r.stopOk?good:bad,27);
  label(430,298,'T3.1.1 · 机械限位'+(r.stopOk?'已确认':'未确认'),card);
 }else if(step===3){
  const scale=105/Math.max(.5,Math.abs(s.bumpToeDegPer25));
  const band=.35*scale,dy=s.bumpToeDegPer25*scale;
  label(157,52,'前束变化 / °');
  label(672,52,'绿色容差带 ±0.35°',good);
  body+='<g opacity=".16">';
  rect(110,180-band,640,2*band,good,0);
  body+='</g>';
  for(const sign of [-1,1]){
   const y=180-sign*band;
   path(`M110 ${y} H750`,good,2,'6 5');
   label(61,y+6,sign>0?'+0.35':'−0.35',good,16);
  }
  path('M110 180 H750 M430 70 V290');
  const color=Math.abs(s.bumpToeDegPer25)<=.35?good:bad;
  path(`M110 ${180+dy} L750 ${180-dy}`,color,4);
  dot(110,180+dy,color);
  dot(750,180-dy,color);
  label(110,326,'−25 mm');
  label(430,326,'0 · 车轮跳动');
  label(750,326,'+25 mm');
 }else{
  label(430,68,'转向系统 · 四轮定位签核',ink,20);
  label(430,110,'STEERING ALIGNMENT  /  SIGN-OFF',muted,16);
  ['阿克曼','偏移距','力矩','跳动','签核'].forEach((name,i)=>{
   const x=110+160*i,pass=r.stages[i];
   body+=`<rect x="${x-68}" y="151" width="136" height="58" rx="29" fill="${pass?good:card}" stroke="${pass?good:muted}" stroke-width="2" stroke-dasharray="${pass?'none':'6 5'}"/>`;
   label(x,187,name,pass?card:muted);
   label(x,249,pass?'通过':'待核',pass?good:muted);
  });
  label(430,313,r.allPass?'技术条件通过 · 可填写签核记录':'请先复核未通过的技术条件',r.allPass?good:bad);
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${steeringSteps[step]}">${body}</svg>`;
}
