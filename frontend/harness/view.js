function drawHarnessView(s,r,step,preset){
 const good='var(--good)',bad='var(--bad)',ink='var(--ink)',accent='var(--act)';
 const color=r.stages[step]?good:bad;
 const label=(x,y,t,c=ink)=>`<g fill="${c}"><text x="${x}" y="${y}" text-anchor="middle">${t}</text></g>`;
 const rect=(x,y,w,h,c,opacity=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(12,w/2,h/2)}" fill="${c}" opacity="${opacity}"/>`;
 const path=(d,c,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
 function meter(value,limit,y){
  const scale=700/Math.max(value,limit);
  return rect(80,y,700,24,ink,.12)+rect(80,y,value*scale,24,color)
   +path(`M${80+limit*scale} ${y-10}v44`,ink);
 }
 let body='';
 if(step===0){
  body=label(430,58,`环境 ${s.ambientC} °C   ·   额定 ${s.wireAmpacityA} A   ·   保留 ${(100*r.derate).toFixed(1)}%`)
   +label(210,129,`工作电流  ${s.currentA} A`,color)+label(650,129,`降额上限  ${r.allowAmpA.toFixed(2)} A`)
   +meter(s.currentA,r.allowAmpA,164)+label(430,254,`负载率  ${r.loadRatioPct.toFixed(1)}%`,color)
   +label(430,312,`导体截面  ${s.wireAreaMm2} mm²   ·   电流余量  ${(r.allowAmpA-s.currentA).toFixed(2)} A`);
 }else if(step===1){
  body=rect(46,58,168,118,accent,.12)+rect(646,58,168,118,accent,.12)
   +label(130,124,`电源 ${s.voltageV} V`)+label(730,124,`负载 ${s.currentA} A`)
   +path('M214 80H646 M626 70l18 10-18 10',accent)
   +path('M646 154H214 M234 144l-18 10 18 10',ink)
   +label(430,59,`正极  ${s.wireLengthM} m`)+label(430,135,`负极  ${s.wireLengthM} m`)
   +label(220,220,`压降  ${r.dropPct.toFixed(3)}%`,color)+label(640,220,`上限  ${preset.maxDropPct}%`)
   +meter(r.dropPct,preset.maxDropPct,246)+label(430,321,`回路损耗  ${r.lossW.toFixed(2)} W`);
 }else if(step===2){
  const scale=700/Math.max(r.minFuseA,r.allowAmpA,s.fuseRatingA);
  const width=(r.allowAmpA-r.minFuseA)*scale;
  body=label(430,60,'工作电流 ÷ 0.85  ≤  熔断额定值  ≤  降额载流量')
   +label(190,126,`下限  ${r.minFuseA.toFixed(2)} A`)+label(670,126,`上限  ${r.allowAmpA.toFixed(2)} A`)
   +rect(80,162,700,32,ink,.12)
   +(width>=0?rect(80+r.minFuseA*scale,162,Math.max(2,width),32,good):'')
   +path(`M${80+s.fuseRatingA*scale} 148v60`,ink,6)
   +label(430,256,`已选  ${s.fuseRatingA} A`,color)
   +label(430,310,width<0?'无可用协调窗口':`协调窗口宽度  ${(r.allowAmpA-r.minFuseA).toFixed(2)} A`,width<0?bad:good);
 }else if(step===3){
  const radius=Math.min(134,s.bendRadiusMm);
  const bend=s.bendRadiusMm>=r.minBendMm?good:bad;
  const tie=s.zipSpacingMm<=200?good:bad;
  const dx=s.zipSpacingMm*.4;
  body=label(221,56,`弯曲半径  ${s.bendRadiusMm} mm`,bend)+label(639,56,`扎带间距  ${s.zipSpacingMm} mm`,tie)
   +path(`M78 105H${350-radius}a${radius} ${radius} 0 0 1 ${radius} ${radius}V266`,bend,16)
   +path(`M${350-radius} 105v${radius}h${radius}`,ink,2)
   +path('M465 180H814',accent,16)
   +[-1,0,1].map(i=>rect(634+i*dx,148,10,64,tie)).join('')
   +label(221,315,`6 × 外径  =  ${r.minBendMm.toFixed(1)} mm`)+label(639,315,'间距上限  200 mm');
 }else{
  body=label(430,63,preset.name)+['载流','压降','熔断','弯径','签核'].map((title,i)=>{
   const x=110+i*160,c=r.stages[i]?good:bad;
   return rect(x-66,119,132,114,c,.12)+label(x,160,title)+label(x,204,r.stages[i]?'通过':'未通过',c);
  }).join('')+label(430,307,r.allPass?'校核通过 · 可签核':'请先处理未通过项',color);
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${harnessSteps[step]}">${body}</svg>`;
}
