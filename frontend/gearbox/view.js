function drawGearboxView(s,r,step,preset){
 const act='var(--act)',line='var(--line)',good='var(--good)',bad='var(--bad)';
 const tone=r.stages[step]?good:bad;
 const text=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
 const box=(x,y,w,h,c,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${opacity}" rx="4"/>`;
 const path=(d,c,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="3" stroke-dasharray="${dash}" fill="none"/>`;
 let g='';
 if(step===0){
  const dx=760/r.gears.length,y=v=>290-210*v/Math.max(1,...r.drops);
  g=text(50,50,'红线 '+s.redlineRpm+' rpm','start')+text(810,50,'虚线 · 68% 下限 '+Math.round(.68*s.redlineRpm)+' rpm','end')
   +path('M50 '+y(.68)+'h760',bad,'8 6')+path('M50 '+y(1)+'h760',line);
  r.gears.forEach((_,i)=>{
   const x=50+i*dx,start=i?r.drops[i-1]:0;
   g+=path('M'+x+' '+y(start)+'L'+(x+dx)+' '+y(1),act);
   if(i) g+=path('M'+x+' '+y(1)+'V'+y(start),start<.68?bad:good);
   g+=text(x+dx/2,324,(i+1)+'档 '+(i?(start*100).toFixed(1)+'%':'起步'));
  });
 }else if(step===1){
  const k=600/Math.max(145,...r.speeds);
  g=text(50,50,'各档红线车速 / km/h','start')+text(810,50,'末档目标区间 105–135','end')+box(100+105*k,72,30*k,262,good,.18);
  r.speeds.forEach((v,i)=>{
   const y=72+262*(i+.5)/r.speeds.length;
   g+=text(52,y+6,(i+1)+'档')+box(100,y-9,k*v,18,i===r.speeds.length-1?tone:act)+text(810,y+6,v.toFixed(1),'end');
  });
 }else if(step===2){
  g=text(50,50,'75 m · 换挡 '+s.shiftsIn75m+' 次（上限 2 次）','start')+text(810,50,'位置仅作等距示意','end')
   +box(50,119,760,6,act)+text(50,170,'起点','start')+text(810,170,'终点','end');
  for(let i=1;i<=s.shiftsIn75m;i++){
   const x=50+760*i/(s.shiftsIn75m+1);
   g+=box(x-5,104,10,36,i>2?bad:good)+text(x,92,'换 '+i);
  }
  g+=text(50,236,'尾速 '+s.est75mSpeedKmh+' km/h','start')+text(810,236,'门槛 95 km/h','end')
   +box(50,265,760,24,line)+box(50,265,s.est75mSpeedKmh*4.75,24,s.est75mSpeedKmh>=95?good:bad)+path('M501.25 252v50',act);
 }else if(step===3){
  const k=760/Math.max(r.wheelForce1N,r.tractionLimitN*1.4);
  g=text(50,50,'牵引比 '+r.tractionRatio.toFixed(3)+'×','start')+text(810,50,'目标区间 0.70–1.25×','end')
   +box(50+.7*r.tractionLimitN*k,119,.55*r.tractionLimitN*k,74,good,.2);
  [r.wheelForce1N,r.tractionLimitN].forEach((v,i)=>{
   const y=106+i*132;
   g+=text(50,y,i?'后轮附着极限':'一档轮端牵引力','start')+text(810,y,Math.round(v)+' N','end')
    +box(50,y+36,v*k,28,i?act:tone);
  });
 }else{
  g=text(50,52,preset.name,'start')+text(810,52,'齿比换挡 · 签核检查','end');
  ['落差','车速','直线','牵引','签核'].forEach((name,i)=>{
   const x=126+i*152,c=r.stages[i]?good:bad;
   g+=box(x-69,90,138,184,c,.09)+box(x-69,90,138,6,c)+text(x,144,name)
    +text(x,194,[(100*r.minRpmRatio).toFixed(1)+'%',r.topSpeedKmh.toFixed(1)+' km/h',s.shiftsIn75m+' 次',r.tractionRatio.toFixed(2)+'×','双人复核'][i])
    +text(x,246,r.stages[i]?'通过':'未通过');
  });
  g+=text(430,321,r.allPass?'参数通过 · 请核对人员代号后签核':'请先修正未通过的项目');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${gearboxSteps[step]}">${g}</svg>`;
}
