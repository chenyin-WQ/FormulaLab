function drawCostbomView(s,r,step){
 const good='var(--good)',bad='var(--bad)',act='var(--act)',line='var(--line)';
 const tone=r.stages[step]?good:bad;
 const label=(x,y,t,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
 const box=(x,y,w,h,color,rx=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}"/>`;
 const path=(d,c,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="3" stroke-dasharray="${dash}" fill="none"/>`;
 function meter(y,fraction,limit,color){
  return box(60,y,740,32,line)+box(60,y,740*fraction,32,color,3)
   +path('M'+(60+740*limit)+' '+(y-10)+'v52',bad);
 }
 let g='';
 if(step===0||step===2){
  const budget=step===0;
  const value=budget?s.totalCostUsd:s.totalShopHrs,limit=budget?s.budgetUsd:s.teamCapHrs;
  const max=Math.max(value,limit*1.2),pct=budget?r.budgetUtilPct:r.shopUtilPct;
  const unit=budget?' USD':' h';
  g=box(270,38,320,58,'var(--bg)',29)+label(430,74,(budget?'预算':'工时')+'使用率   '+pct.toFixed(1)+'%')
   +label(60,160,(budget?'整车成本  ':'车间工时  ')+value+unit,'start')
   +label(800,160,'上限  '+limit+unit,'end')+meter(190,value/max,limit/max,tone)
   +label(430,298,(value>limit?'超出  ':'剩余  ')+Math.abs(limit-value)+unit);
 }else if(step===1){
  const make=q=>s.fixtureUsd+q*r.makeUnitVar,buy=q=>q*s.buyUnitUsd;
  const max=Math.max(1,make(12),buy(12)),x=q=>104+59*q,y=v=>276-176*v/max;
  const cross=r.breakevenQty;
  g=path('M104 52h46',act)+label(164,58,'自制','start')
   +path('M270 52h46','var(--sub)','9 5')+label(330,58,'外购','start')
   +label(812,58,s.buyUnitUsd<=r.makeUnitVar?'自制无单件成本优势':'盈亏点  '+cross.toFixed(2)+' 件','end')
   +path('M104 100V276H812',line)+label(92,106,'$'+max,'end')+label(92,282,'$0','end')
   +path('M'+x(s.qty)+' 92V276',line,'4 5')
   +path('M104 '+y(make(0))+'L812 '+y(make(12)),act)
   +path('M104 276L812 '+y(buy(12)),'var(--sub)','9 5');
  if(cross<=12) g+='<circle cx="'+x(cross)+'" cy="'+y(buy(cross))+'" r="7" fill="var(--ink)"/>';
  for(let q=0;q<=12;q+=2) g+=label(x(q),322,q===12?'12 件':q);
 }else if(step===3){
  g=label(60,66,'BOM 覆盖率  '+s.bomCoveragePct+'%','start')+label(800,66,'最低 95%','end')
   +meter(92,s.bomCoveragePct/100,.95,s.bomCoveragePct>=95?good:bad)
   +label(60,192,'A8.3.1   /   迟交 '+s.lateDays+' 天','start')+label(800,192,'扣 '+r.penaltyPts+' 分'+(r.dq?' · DQ':''),'end')
   +meter(218,r.penaltyPts/70,1,bad)+label(430,314,'每天扣 10 分   /   上限 70 分   /   超过 7 天 DQ');
 }else{
  g=label(430,64,'Cost BOM Sign-Off Plate')+label(430,114,'成本答辩签核   /   '+(r.allPass?'满足签核条件':'待整改'));
  ['预算','自制','工时','审计','签核'].forEach((t,i)=>{
   const x=110+i*160;
   g+=r.stages[i]?box(x-64,158,128,52,good,26):`<rect x="${x-64}" y="158" width="128" height="52" rx="26" stroke="var(--sub)" stroke-dasharray="6 5" fill="none"/>`;
   g+=`<g fill="${r.stages[i]?'var(--bg)':'var(--sub)'}">${label(x,190,t)}</g>`+label(x,252,r.stages[i]?'通过':'待处理');
  });
  g+=label(430,315,'预算余额 $'+r.budgetMarginUsd+'   /   自制差额 $'+r.savingsUsd+'   /   扣 '+r.penaltyPts+' 分');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${costbomSteps[step]}">${g}</svg>`;
}
