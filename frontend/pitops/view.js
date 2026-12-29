function drawPitopsView(s,r,step){
 const good='var(--good)',bad='var(--bad)',act='var(--act)',line='var(--line)',card='var(--card)';
 let svg=`<svg viewBox="0 0 860 360" role="img" aria-label="${pitopsSteps[step]}">`;
 function text(x,y,label,anchor='start',color='var(--ink)'){
  svg+=`<g fill="${color}"><text x="${x}" y="${y}" text-anchor="${anchor}">${label}</text></g>`;
 }
 function rect(x,y,w,h,fill,radius=5,extra=''){
  svg+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" ${extra}/>`;
 }
 function pill(x,y,w,label,pass){
  rect(x,y,w,54,pass?good:card,27,pass?'':'stroke="var(--sub)" stroke-width="2" stroke-dasharray="6 5"');
  text(x+w/2,y+34,label,'middle',pass?card:'var(--sub)');
 }
 if(step===0){
  const scale=640/Math.max(210,r.swapTotalS),limit=180+180*scale;
  text(26,52,`换手合计  ${r.swapTotalS} s`,'start',r.s0OK?good:bad);
  text(limit,52,'180 s','middle',bad);
  let elapsed=0;
  [s.killStopS,s.egressS,s.seatPedalS,s.enterBeltS,s.judgeCheckS,s.restartS].forEach((seconds,i)=>{
   const y=94+i*45;
   text(26,y,['停机','离车','调座椅','入座系带','裁判核查','重启'][i]);
   text(162,y,seconds+' s','end');
   rect(180,y-9,640,4,line);
   rect(180+elapsed*scale,y-17,seconds*scale,20,elapsed+seconds>180?bad:i%2?act:good);
   elapsed+=seconds;
  });
  svg+=`<path d="M${limit} 65V338" stroke="${bad}" stroke-width="3" stroke-dasharray="7 5"/>`;
 }else if(step===1){
  text(166,53,`雨胎安装  ${s.wetWheelCount} / 4`,'middle');
  svg+=`<path d="M72 126H260M72 268H260M166 126V268" stroke="var(--sub)" stroke-width="9"/>
   <path d="M150 80H182L194 165L213 195V286H119V195L138 165Z" fill="${card}" stroke="${act}" stroke-width="4"/>
   <ellipse cx="166" cy="213" rx="24" ry="40" fill="${line}"/>`;
  for(let i=0;i<4;i++){
   const x=48+i%2*188,y=i<2?84:226;
   rect(x,y,48,84,i<s.wetWheelCount?good:line,12);
   for(let j=0;j<4;j++) svg+=`<path d="M${x+5} ${y+11+j*17}l19 9 19-9" fill="none" stroke="${card}" stroke-width="3"/>`;
  }
  [['冷胎压 80–105 kPa',s.wetColdKpa+' kPa',r.pressureOK],
   ['沟槽 ≥2.4 mm',s.wetGrooveMm+' mm',r.grooveOK],
   ['扭矩复核 ≤120 s',s.torqueCheckS+' s',r.torqueOK]].forEach(([label,value,ok],i)=>{
    const y=80+i*99,color=ok?good:bad;
    text(348,y,label);
    text(820,y,value+(ok?' · 通过':' · 红线'),'end',color);
    rect(348,y+18,472,12,color);
   });
 }else if(step===2){
  text(32,60,'备件分级备勤');
  pill(528,26,300,`加权就绪率  ${r.weightedReadyPct.toFixed(2)}%`,r.s2OK);
  [s.tierAPct,s.tierBPct,s.tierCPct].forEach((pct,i)=>{
   const y=130+84*i,color=i===2?act:pct>=[100,80][i]?good:bad;
   text(32,y,['Tier A  安全关键件 100%','Tier B  易损件 ≥80%','Tier C  常用辅件'][i]);
   text(824,y,pct+'%','end',color);
   rect(32,y+14,792,18,line);
   rect(32,y+14,792*pct/100,18,color);
  });
 }else if(step===3){
  text(430,53,`发车区安全签核  ·  ${r.gridCount} / 6`,'middle');
  pitopsGrid.forEach(([,label],i)=>pill(50+i%2*398,86+Math.floor(i/2)*88,362,label,r.gridChecks[i]));
 }else{
  rect(24,30,812,300,card,18,`stroke="${line}" stroke-width="2"`);
  text(430,87,'P 房指令签核  /  PIT OPS','middle',act);
  text(430,137,r.allPass?'演练通过 · 可签核':'暂缓签核 · 请复查虚线项','middle',r.allPass?good:bad);
  ['换手','雨胎','备件','发车预检','签核'].forEach((label,i)=>pill(50+i*155,173,140,label,r.stages[i]));
  text(430,282,`换手 ${r.swapTotalS} s　·　雨胎 ${s.wetWheelCount} 条　·　备件 ${r.weightedReadyPct.toFixed(2)}%　·　预检 ${r.gridCount}/6`,'middle');
 }
 return svg+'</svg>';
}
