function drawDamperView(s,r,step){
 const good='var(--good)',bad='var(--bad)',act='var(--act)',line='var(--line)';
 const tone=r.stages[step]?good:bad;
 const label=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
 const path=(d,c=act,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="3" stroke-dasharray="${dash}" fill="none"/>`;
 const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${c}"/>`;
 function meter(x,y,w,title,v,lo,hi,max){
  const scale=w/Math.max(max,v),p=x+v*scale;
  return label(x,y-28,title,'start')+label(x+w,y-28,v.toFixed(3),'end')
   +bar(x,y,w,18,line)+bar(x+lo*scale,y,(hi-lo)*scale,18,good)
   +path(`M${p} ${y-12}v42`,v>=lo&&v<=hi?'var(--ink)':bad)
   +label(x+w/2,y+65,'目标区间  '+lo.toFixed(2)+' – '+hi.toFixed(2));
 }
 let g='';
 if(step===0){
  g=bar(68,52,230,40, line)+label(183,79,s.cornerMassKg+' kg')
   +path('M125 92v28l-24 12 48 20-48 20 48 20-48 20 24 12v34 M238 92v85 M216 177h44 M208 137v85h60v-85 M238 222v36')
   +bar(68,258,230,10,line)+label(183,308,'轮心刚度  '+s.wheelRateNmm+' N/mm')
   +meter(360,125,450,'偏频 / Hz',r.rideHz,2,4.8,6)
   +label(585,270,'临界阻尼 c_crit = '+r.cCrit.toFixed(1)+' N·s/m');
 }else if(step===1){
  g=meter(54,88,752,'压缩 ζ_bump',r.zetaBump,.45,.85,1.5)
   +meter(54,238,752,'回弹 ζ_reb',r.zetaReb,.65,1.15,1.5);
 }else if(step===2){
  const tilt=Math.max(-45,Math.min(45,(r.brRatio-.665)*210));
  g=label(430,58,'B/R = '+r.brRatio.toFixed(3)+'   ·   目标 0.55 – 0.78')
   +path('M380 264L430 158L480 264Z',line)
   +path(`M154 ${158+tilt}L706 ${158-tilt}`,tone)
   +path(`M154 ${158+tilt}v50m-80 0h160 M706 ${158-tilt}v50m-80 0h160`)
   +label(154,305,'压缩 '+s.cLowBump+' N·s/m')+label(706,305,'回弹 '+s.cLowReb+' N·s/m');
 }else if(step===3){
  const peak=r.fKneeBump+r.cHighBump*(150-s.vKneeMms)/1000;
  const x=90+4.8*s.vKneeMms,y=270-175*r.fKneeBump/peak;
  g=label(90,53,'压缩力 / N','start')+label(410,53,'低速 '+s.cLowBump+' N·s/m')
   +label(810,53,'高速 '+r.cHighBump.toFixed(1)+' N·s/m','end')
   +path('M90 80V270H810 M90 95H810',line)
   +label(78,101,peak.toFixed(0),'end')
   +path(`M${x} 270V${y}H90`,tone,'6 5')
   +path(`M90 270L${x} ${y}`)+path(`M${x} ${y}L810 95`,good)
   +`<circle cx="${x}" cy="${y}" r="6" fill="${tone}"/>`
   +label(90,301,'0')+label(x,301,s.vKneeMms)+label(810,301,'150')
   +label(450,332,'速度 / mm/s     ·     拐点 v_knee = '+s.vKneeMms+' mm/s');
 }else{
  g=label(430,61,'减震阻尼签核  /  DAMPER SIGN-OFF');
  const values=[r.rideHz.toFixed(2)+' Hz',r.zetaBump.toFixed(2)+' / '+r.zetaReb.toFixed(2),r.brRatio.toFixed(3),s.vKneeMms+' mm/s',r.stages.slice(0,4).filter(Boolean).length+' / 4'];
  ['偏频','ζ比','B/R','阀系','签核'].forEach((name,i)=>{
   const x=110+160*i,ok=r.stages[i];
   g+=bar(x-69,110,138,8,ok?good:bad)+label(x,160,name)
    +label(x,211,values[i])+label(x,265,ok?'通过':'未通过');
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${damperSteps[step]}">${g}</svg>`;
}
