function drawSafetyView(s,r,step){
 const good='var(--good)',bad='var(--bad)',act='var(--act)',line='var(--line)';
 const tone=r.stages[step]?good:bad;
 const label=(x,y,t,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
 const box=(x,y,w,h,color,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}"/>`;
 const path=(d,c,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="3" stroke-dasharray="${dash}" fill="none"/>`;
 function band(y,max,lo,hi,value){
  const x=v=>60+740*v/max;
  const c=value>=lo&&value<=hi?good:bad;
  return box(60,y,740,16,line)+box(x(lo),y,x(hi)-x(lo),16,good)
   +path('M'+x(value)+' '+(y-12)+'v40',c)
   +`<circle cx="${x(value)}" cy="${y+8}" r="7" fill="var(--bg)" stroke="${c}" stroke-width="4"/>`;
 }
 let g='';
 if(step===0){
  const open=s.sdcOpenNodes>0;
  g=label(50,58,'SDC  /  '+(s.highSideSeries?'高侧串联':'高侧配置错误'),'start')
   +label(810,58,s.manualResetOnly?'故障锁存 · 手动复位':'复位方式错误','end')
   +path('M120 130H740V230H120V130',tone)
   +path('M265 121l12 9 -12 9M575 121l12 9 -12 9M750 174l-10 12 -10 -12M595 221l-12 9 12 9',tone);
  ['TSMS','E-Stop ×3','BOTS','Interlocks','AMS / IMD','AIR±'].forEach((t,i)=>{
   const x=[120,430,740,740,430,120][i],y=i<3?130:230;
   g+=box(x-86,y-30,172,60,'var(--bg)')+path('M'+(x-86)+' '+(y-30)+'h172v60h-172z',tone)+label(x,y+6,t);
  });
  g+=box(232,202,86,48,'var(--bg)')+path(open?'M232 230h14l55 -24M301 230h17':'M232 230h86',tone)
   +label(430,318,open?'断开 '+s.sdcOpenNodes+' 处 · AIR 失电':r.s0OK?'零断点 · 回路闭合':'零断点 · 配置待整改');
 }else if(step===1){
  const scale=740/Math.max(s.imdMeasuredKohm,r.imdThresholdKohm*1.4);
  g=label(430,62,s.tsVoltageV+' V × 500 Ω/V = '+r.imdThresholdKohm+' kΩ')
   +label(60,133,'实测 '+s.imdMeasuredKohm+' kΩ','start')+label(800,133,'虚线为绝缘下限','end')
   +box(60,164,740,42,line)+box(60,164,s.imdMeasuredKohm*scale,42,tone)
   +path('M'+(60+r.imdThresholdKohm*scale)+' 146v80',bad,'7 4')
   +label(430,264,'绝缘裕量 '+(s.imdMeasuredKohm-r.imdThresholdKohm)+' kΩ')
   +label(430,315,r.s1OK?'IMD · 达到门槛':'IMD · 断开并锁存');
 }else if(step===2){
  g=label(60,65,'强制动冲突  /  ≥5 kW','start')+label(800,65,s.bspdPowerKw+' kW','end')
   +band(96,12,5,12,s.bspdPowerKw)
   +label(60,185,'锁存窗口  /  500–650 ms','start')+label(800,185,s.bspdDelayMs+' ms','end')
   +band(216,900,500,650,s.bspdDelayMs)
   +label(430,314,r.s2OK?'BSPD · 冲突持续后锁存断开':'BSPD · 检查功率与延时');
 }else if(step===3){
  const y=v=>218-136*v/s.tsVoltageV;
  const points=Array.from({length:241},(_,i)=>{
   const v=s.tsVoltageV*Math.pow(59.9/s.tsVoltageV,i/40/s.dischargeSec);
   return (100+3*i)+' '+y(v);
  });
  g=label(100,54,s.tsVoltageV+' V → &lt;60 VDC  /  '+s.dischargeSec+' s','start')
   +label(820,54,'放电红线 5.0 s','end')
   +path('M100 74V218H820',line)+path('M100 '+y(60)+'H820M700 74V218',bad,'7 5')
   +label(85,y(60)+6,'60 V','end')+path('M'+points.join('L'),act)
   +label(60,293,'TSAL  /  2–5 Hz','start')+label(800,293,s.tsalHz+' Hz','end')
   +band(312,8,2,5,s.tsalHz);
  for(let i=0;i<=6;i++) g+=label(100+i*120,248,i+' s');
 }else{
  g=label(430,64,'Safety Loop Sign-Off Plate')+label(430,114,r.allPass?'满足双人签核条件':'待整改');
  ['回路','绝缘','BSPD','放电','签核'].forEach((t,i)=>{
   const x=110+i*160;
   g+=box(x-62,154,124,8,r.stages[i]?good:bad)+label(x,207,t)+label(x,254,r.stages[i]?'通过':'未通过');
  });
  g+=label(430,318,s.tsVoltageV+' V  /  '+s.imdMeasuredKohm+' kΩ  /  '+s.bspdDelayMs+' ms  /  '+s.dischargeSec+' s');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${safetySteps[step]}">${g}</svg>`;
}
