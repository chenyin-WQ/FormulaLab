function drawAutonomousView(s,r,step){
 const good='var(--good)',bad='var(--bad)',act='var(--act)',line='var(--line)',card='var(--card)';
 const tone=ok=>ok?good:bad;
 let svg=`<svg viewBox="0 0 860 360" role="img" aria-label="${autonomousSteps[step]}">`;
 function label(x,y,value,color='var(--ink)',anchor='middle'){
  svg+=`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${color}">${value}</text>`;
 }
 function box(x,y,w,h,fill,rad=6,stroke='none',dash='none'){
  svg+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-dasharray="${dash}"/>`;
 }
 function path(d,color,width=2,dash='none'){
  svg+=`<path d="${d}" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}" fill="none"/>`;
 }
 function dot(x,y,radius,color){
  svg+=`<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}" stroke="${card}" stroke-width="2"/>`;
 }
 function pill(x,y,w,value,ok){
  box(x-w/2,y-22,w,44,card,22,tone(ok));
  label(x,y+6,value,tone(ok));
 }
 if(step===0){
  const scale=264/Math.max(s.lidarRangeM,r.stopDistM),range=s.lidarRangeM*scale;
  function arc(radius,fov){
   const a=fov*Math.PI/360,x=radius*Math.sin(a),y=302-radius*Math.cos(a);
   return `M${285-x} ${y} A${radius} ${radius} 0 0 1 ${285+x} ${y}`;
  }
  for(const [radius,fov,color] of [[range,s.lidarFovDeg,act],[range*.78,s.camFovDeg,good]]){
   svg+=`<path d="${arc(radius,fov)} L285 302 Z" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-width="2"/>`;
  }
  path(arc(r.stopDistM*scale,80),bad,4,'8 5');
  for(let m=s.coneSpacingM;m*scale<=264;m+=s.coneSpacingM){
   const y=302-m*scale;
   dot(285-2*scale,y,5,'#297bd6');
   dot(285+2*scale,y,5,'#e3ac14');
  }
  box(273,289,24,40,'var(--ink)');
  box(277,296,16,8,card,2);
  label(695,58,'前向探测 / 俯视');
  label(695,112,`LiDAR  ${s.lidarFovDeg}° · ${s.lidarRangeM} m`,act);
  label(695,156,`Camera  ${s.camFovDeg}°`,good);
  label(695,200,`虚线停车距  ${r.stopDistM.toFixed(2)} m`,bad);
  label(695,244,`锥桶间距  ${s.coneSpacingM} m`);
  pill(695,300,250,`余量  ${r.lookaheadMarginM.toFixed(2)} m`,s.lidarRangeM>=1.4*r.stopDistM);
 }else if(step===1){
  const split=740*r.reactionM/r.stopDistM;
  label(60,54,`反应距离 ${r.reactionM.toFixed(2)} m`,act,'start');
  label(430,54,`制动距离 ${r.brakingM.toFixed(2)} m`,good);
  label(800,54,`停车距 ${r.stopDistM.toFixed(2)} m`,'var(--ink)','end');
  box(60,76,split,32,act,0);
  box(60+split,76,740-split,32,good,0);
  function gauge(x,title,value,max,limit,unit,ok){
   label(x,162,title);
   box(x-160,186,320,14,line);
   box(x-160,186,320*value/max,14,tone(ok));
   path(`M${x-160+320*limit/max} 177v32`,'var(--ink)',3);
   label(x,242,value+unit,tone(ok));
  }
  gauge(220,'EBS 触发响应 ≤200 ms',s.ebsMs,400,200,' ms',r.ebsMsOk);
  gauge(640,'干燥平均减速度 >10 m/s²',s.ebsDecel,16,10,' m/s²',r.decelOk);
  pill(430,300,380,`15% 坡度驻车 · ${s.gradePct}% / ${s.holdOk?'保持':'滚动'}`,r.gradeOk);
 }else if(step===2){
  const end=Math.max(r.tMaxS*1.1,r.penalizedT),x=t=>96+680*t/end,y=v=>278-v*.55;
  label(65,55,`D9.4  /  ${r.score.toFixed(1)} 分`,act,'start');
  pill(647,50,324,`均速 ${s.avgSpeedMs} m/s · 要求 ≥1.5 m/s`,r.speedOk);
  path('M96 82V278H802','var(--sub)');
  for(const v of [325,70]){
   label(56,y(v)+6,v);
   path(`M96 ${y(v)}H800`,line,2,'6 4');
  }
  let curve=`M96 ${y(325)}`;
  for(let i=0;i<=60;i++){
   const t=s.tMinS*(1+i/120);
   const point=evaluateAutonomous({...s,tYourS:t,conesHit:0,avgSpeedMs:1.5});
   curve+=` L${x(t)} ${y(point.score)}`;
  }
  path(curve+' H776',act,4);
  path(`M${x(r.tMaxS)} 85V278`,'var(--sub)',2,'5 5');
  path(`M${x(r.penalizedT)} 278V${y(r.score)}`,tone(r.s2OK));
  dot(x(r.penalizedT),y(r.score),9,tone(r.s2OK));
  label(220,322,`Tyour + 罚时 = ${r.penalizedT} s`);
  label(622,322,`Tmax = 1.5 × Tmin = ${r.tMaxS} s`);
 }else if(step===3){
  const lamps=[['黄灯','READY','DRIVING','#ecb116'],['蓝灯','FINISHED','EMERGENCY','#247ddd'],['SDC','','','#cf3829']];
  lamps.forEach(([name,steady,flash,color],i)=>{
   const x=150+i*280,blink=s.asState===flash;
   const on=i===2?s.sdcClosed:blink||s.asState===steady;
   dot(x,66,26,on?color:line);
   if(blink) svg+=`<circle cx="${x}" cy="66" r="34" fill="none" stroke="${color}" stroke-dasharray="6 5" stroke-width="4"/>`;
   label(x,131,name+' · '+(i===2?(on?'闭合':'断开'):blink?'闪烁':on?'常亮':'熄灭'));
  });
  path('M167 215H207l-9 -6m9 6l-9 6 M349 215H389l-9 -6m9 6l-9 6 M531 215H574V184H625l-9 -6m9 6l-9 6 M574 215V246H625l-9 -6m9 6l-9 6','var(--sub)');
  for(const [state,x,y] of [['OFF',96,215],['READY',278,215],['DRIVING',460,215],['FINISHED',696,184],['EMERGENCY',696,246]]){
   const current=state===s.asState,color=state==='EMERGENCY'?bad:act;
   box(x-71,y-21,142,42,current?color:card,9,current?color:line);
   label(x,y+6,state,current?card:'var(--ink)');
  }
  pill(430,310,290,'ASR + ESO · '+(s.asrEsoPresent?'同时在场':'人员缺席'),s.asrEsoPresent);
 }else{
  box(32,32,796,296,card,14,line);
  label(430,85,'FSAC  /  Autonomous Mission Sign-Off');
  path('M70 116H790',line);
  ['感知','EBS','循迹','ASSI','签核'].forEach((name,i)=>{
   const x=126+i*152,ok=r.stages[i];
   box(x-64,154,128,52,ok?good:'var(--bg)',26,ok?good:'var(--sub)',ok?'none':'6 5');
   label(x,186,name,ok?card:'var(--sub)');
  });
  label(430,270,r.allPass?'技术条件通过 · 请双人复核':'存在未通过项目 · 暂缓签核',tone(r.allPass));
 }
 return svg+'</svg>';
}
