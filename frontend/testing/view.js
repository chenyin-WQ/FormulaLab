function drawTestingView(s,r,mode,step){
 const color=ok=>ok?'var(--good)':'var(--bad)';
 const text=(x,y,label,anchor='start',fill='var(--ink)')=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${fill}">${label}</text>`;
 const rect=(x,y,w,h,fill='var(--line)')=>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${fill}"/>`;
 let body='';
 if(step===0){
  const av=mode==='av',limits=av?[100,150,125,325]:[75,50,150,300];
  const labels=['直线加速','八字绕环','高速避障',av?'高速循迹':'耐久赛'];
  body=text(38,53,'项目')+text(180,53,'得分率')+text(820,53,'得分 / 满分','end');
  [r.ptsAcc,r.ptsSkid,r.ptsAuto,r.ptsEndur].forEach((p,i)=>{
   const y=104+52*i;
   body+=text(38,y,labels[i])+rect(180,y-17,440,18)+rect(180,y-17,440*p/limits[i],18,'var(--act)')
    +text(820,y,p.toFixed(2)+' / '+limits[i],'end');
  });
  body+=rect(24,284,812,54,'var(--bg)')+text(40,318,'四项合计')
   +`<g style="font-weight:800">${text(820,318,r.dynamicTotal.toFixed(2)+' / '+r.maxDynamic,'end',color(r.stages[0]))}</g>`;
 }else if(step===1){
  const scale=136/Math.max(s.tireMu,r.gComb),x=215+s.latG*scale,y=180-s.lonG*scale;
  const ink=color(r.stages[1]),angle=Math.atan2(-s.lonG,s.latG)*180/Math.PI;
  body=`<circle cx="215" cy="180" r="${s.tireMu*scale}" stroke="var(--act)" stroke-width="3" fill="var(--act)" fill-opacity=".06"/>
   <path d="M55 180H375 M215 24V336" stroke="var(--sub)" stroke-dasharray="6 5" stroke-width="2"/>
   <path d="M215 180L${x} ${y}" stroke="${ink}" stroke-width="5"/>
   ${r.gComb?'<path d="M0 0L-18 -9V9Z" fill="'+ink+'" transform="translate('+x+' '+y+') rotate('+angle+')"/>':''}
   <circle cx="${x}" cy="${y}" r="6" fill="${ink}"/>`;
  body+=text(40,53,'纵向 ↑')+text(390,325,'横向 →','end')+text(465,58,'附着上限 μ = '+s.tireMu.toFixed(2));
  [['合成加速度',r.gComb,ink],['绕环估算',r.skidG,'var(--act)']].forEach(([label,v,c],i)=>{
   const top=90+i*111;
   body+=rect(450,top,370,88,'var(--bg)')+rect(450,top,7,88,c)
    +text(477,top+51,label)+text(795,top+51,v.toFixed(3)+' g','end',c);
  });
 }else if(step===2){
  [['换手时间 ≤ 3.0 min',s.swapMin,3,' min'],['效率时限比 ≤ 1.333×',r.timeRatio,1.333,'×'],
   ['油车油耗 ≤ 26 L/100km',s.fuelL100,26,' L/100km']].forEach(([label,v,limit,unit],i)=>{
   const y=60+i*104,c=color(r.s2Checks[i]);
   body+=text(42,y,label)+text(818,y,v.toFixed(i===1?4:1)+unit,'end',c)
    +rect(42,y+21,776,18)+rect(42,y+21,Math.min(776,400*v/limit),18,c)
    +`<path d="M442 ${y+12}v36" stroke="var(--ink)" stroke-width="3"/>`;
  });
 }else if(step===3){
  body='<path d="M74 266Q74 223 119 223H741Q786 223 786 266H732Q728 247 710 247H150Q132 247 128 266Z" fill="var(--sub)"/>';
  [s.tIn,s.tMid,s.tOut].forEach((t,i)=>{
   const x=110+220*i,h=t*1.5;
   body+=text(x+100,54,['内肩','中冠','外肩'][i]+'  '+t+' °C','middle')
    +rect(x,225-h,200,h,`hsl(${220-2*t} 72% 48%)`);
  });
  body+=rect(45,282,770,55,'var(--bg)')+text(430,317,r.crownNote+' · '+r.camberNote,'middle',color(r.stages[3]));
 }else{
  const metrics=[r.dynamicTotal.toFixed(2)+' 分',r.gComb.toFixed(2)+' g',s.swapMin+' min',r.camberDelta+' °C'];
  r.s4Checks.forEach((ok,i)=>{
   const y=34+76*i;
   body+=rect(32,y,796,60,'var(--bg)')+rect(32,y,8,60,color(ok))
    +text(62,y+37,testSteps[i])+text(565,y+37,['得分','合成','换手','肩温差'][i]+'  '+metrics[i],'end')
    +text(790,y+37,ok?'通过':'红线','end',color(ok));
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${testSteps[step]}">${body}</svg>`;
}
