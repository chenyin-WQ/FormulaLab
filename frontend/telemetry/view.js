function drawTelemetryView(s,r,step){
 const ink='var(--ink)',sub='var(--sub)',line='var(--line)',good='var(--good)',bad='var(--bad)',act='var(--act)';
 const color=ok=>ok?good:bad;
 const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
 const signed=v=>(v>0?'+':'')+v.toFixed(2);
 let svg=`<svg viewBox="0 0 860 360" role="img" aria-label="${telemetrySteps[step]}">`;
 function label(x,y,value,fill=ink,anchor='middle'){
  svg+=`<g fill="${fill}"><text x="${x}" y="${y}" text-anchor="${anchor}">${value}</text></g>`;
 }
 function rect(x,y,w,h,fill,rx=0,opacity=1){
  svg+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" opacity="${opacity}"/>`;
 }
 function badge(x,value,fill){
  rect(x-122,25,244,46,fill,12,.1);
  label(x,54,value,fill);
 }
 if(step===0){
  const data=[0,s.s1DeltaS,s.s1DeltaS+s.s2DeltaS,r.totalDeltaS];
  const scale=86/Math.max(.5,...data.map(Math.abs));
  badge(150,'快于参考  −Δt',good);
  badge(430,'慢于参考  +Δt',bad);
  badge(710,`本圈 ${r.lapS.toFixed(2)} s`,color(r.s0OK));
  rect(86,90,730,94,bad,0,.07);
  rect(86,184,730,94,good,0,.07);
  rect(86,183,730,2,sub);
  label(46,190,'0 s',sub);
  const points=data.map((v,i)=>[100+i*220,184-v*scale]);
  svg+=`<polyline points="${points.join(' ')}" fill="none" stroke="${act}" stroke-width="4"/>`;
  points.forEach(([x,y],i)=>{
   svg+=`<circle cx="${x}" cy="${y}" r="7" fill="${data[i]===0?sub:color(data[i]<0)}"/>`;
   label(x,317,i?`S${i}  ${signed(data[i])} s`:'起点');
  });
 }else if(step===1){
  const parts=[s.throttlePct-s.overlapPct,s.brakePct,s.coastPct,100-r.fullLoadPct+s.overlapPct-s.coastPct];
  let x=40;
  parts.forEach((v,i)=>{
   const fill=[good,bad,act,sub][i];
   label(137+i*195,55,['油门','刹车','滑行','其他'][i]+'  '+v+'%',fill);
   rect(x,78,v*7.8,54,fill);
   x+=v*7.8;
  });
  function gauge(y,name,v,limit,max){
   label(40,y,`${name}  ${v}%`,ink,'start');
   rect(230,y-19,430,20,line,6);
   rect(230,y-19,430*v/max,20,color(v<=limit),6);
   rect(228+430*limit/max,y-27,4,36,ink);
   label(754,y,`≤ ${limit}%`,sub);
  }
  gauge(213,'油刹重叠',s.overlapPct,6,15);
  gauge(301,'滑行',s.coastPct,14,20);
 }else if(step===2){
  badge(150,`几何转角 ${r.ackermannDeg.toFixed(2)}°`,sub);
  badge(430,`前轮转角 ${s.steerDeg.toFixed(1)}°`,act);
  badge(710,`K_us ${signed(r.kUsDegPerG)} °/g`,color(r.s2OK));
  const x=v=>70+120*(clamp(v,-2,4)+2);
  rect(70,156,720,36,bad,8,.22);
  rect(x(-.5),156,x(2.2)-x(-.5),36,good);
  rect(x(r.kUsDegPerG)-3,132,6,80,ink);
  for(const v of [-2,-.5,0,2.2,4]) label(x(v),246,(v>0?'+':'')+v.toFixed(1));
  label(90,307,'← 甩尾',sub);
  label(x(0),307,'中性');
  label(750,307,'推头 →',sub);
 }else if(step===3){
  badge(150,`低速 ${s.lowSpeedPct}%`,color(s.lowSpeedPct>=55&&s.lowSpeedPct<=82));
  badge(430,'目标 55–82%',sub);
  badge(710,`对称差 ${s.symDiffPct}% ${s.symDiffPct>8?'>':'≤'} 8%`,color(s.symDiffPct<=8));
  // 中间三档为低速，零速档以外按两侧占比差分配。
  const low=s.lowSpeedPct,high=s.highSpeedPct,skew=s.symDiffPct/(100-low*.4);
  rect(280,90,300,178,good,8,.08);
  [high*.15,high*.35,low*.3,low*.4,low*.3,high*.35,high*.15].forEach((base,i)=>{
   const v=base*(1+Math.sign(i-3)*skew),h=v*4;
   const x=130+100*i;
   rect(x-36,268-h,72,h,Math.abs(i-3)<=1?good:act,4);
   label(x,257-h,v.toFixed(1)+'%');
   label(x,300,['−3','−2','−1','0','+1','+2','+3'][i],sub);
  });
  label(180,332,'← 回弹');
  label(430,332,'速度档位',sub);
  label(680,332,'压缩 →');
 }else{
  label(430,60,'遥测复盘 · 签核条件');
  ['圈速','油刹','平衡','减震','签核'].forEach((name,i)=>{
   const x=110+160*i,ok=r.stages[i];
   if(ok) rect(x-68,123,136,60,good,30);
   else svg+=`<rect x="${x-68}" y="123" width="136" height="60" rx="30" fill="none" stroke="${sub}" stroke-width="2" stroke-dasharray="6 5"/>`;
   label(x,159,name,ok?'var(--card)':sub);
   label(x,223,ok?'通过':'待处理',ok?good:sub);
  });
  label(430,309,`圈时 ${r.lapS.toFixed(2)} s   /   Δt ${signed(r.totalDeltaS)} s   /   K_us ${signed(r.kUsDegPerG)} °/g`);
 }
 return svg+'</svg>';
}
