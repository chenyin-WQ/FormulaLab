function drawWeightView(s,r,step,preset){
 const act='var(--act)',good='var(--good)',bad='var(--bad)',sub='var(--sub)',ink='var(--ink)';
 const tone=r.stages[step]?good:bad;
 const text=(x,y,t,c=ink)=>`<g fill="${c}"><text x="${x}" y="${y}" text-anchor="middle">${t}</text></g>`;
 const line=(d,c=ink,dash='none')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="${dash}"/>`;
 const box=(x,y,w,h,c,rad=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rad}" fill="${c}"/>`;
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const badge=(x,y,t)=>box(x-104,y-27,208,42,'var(--bg)')+text(x,y,t,act);
 let art='';
 if(step===0){
  const scale=724/Math.max(r.dryKg,preset.targetDryKg*1.15);
  const limit=68+preset.targetDryKg*scale;
  art=text(170,55,'干重 '+r.dryKg+' kg',tone)+text(680,55,'预算 ≤'+preset.targetDryKg+' kg');
  let x=68;
  [s.chassisKg,s.powerKg,s.suspKg,s.aeroKg,s.elecKg,s.bodyKg].forEach((kg,i)=>{
   const c=[act,good,sub,ink,bad,act][i],w=kg*scale;
   const a=68+i%3*250,b=226+Math.floor(i/3)*65;
   art+=box(x,102,w,62,c,0)+box(a,b-15,18,18,c,4)+text(a+115,b,['车架','动力','悬架','空动','电控','车身'][i]+'  '+kg+' kg');
   x+=w;
  });
  art+=line('M'+limit+' 79v108',bad)+line('M'+(limit-9)+' 79h18',bad);
 }else if(step===1){
  const scale=560/s.wheelbaseMm,x=150+r.cgFromFrontMm*scale,y=244-s.cgHeightMm*scale;
  art=badge(155,56,'前轴 '+s.frontPct+'%')+badge(705,56,'后轴 '+(100-s.frontPct)+'%')
   +line('M60 244H800 M90 212V177L295 155L355 112H540L610 155H770V212Z',sub)
   +[150,710].map(a=>dot(a,205,39,ink)+dot(a,205,21,'var(--bg)')+dot(a,205,7,sub)).join('')
   +line('M150 265v22m0 -11H710m0 -11v22 M'+x+' '+y+'V244',act,'7 4')
   +dot(x,y,14,act)+line('M'+(x-21)+' '+y+'h42m-21 -21v42','var(--bg)')
   +text(430,55,'质心高 '+s.cgHeightMm+' mm',tone)
   +text(246,324,'L = '+s.wheelbaseMm+' mm')+text(615,324,'质心距前轴 '+r.cgFromFrontMm.toFixed(1)+' mm');
 }else if(step===2){
  const h=228*s.cgHeightMm/(r.minTrackMm/2),y=286-h;
  art=text(240,55,'前视 · 临界角 '+r.tiltDeg.toFixed(2)+'°',tone)
   +line('M40 286H448V72',sub)+line('M220 286V'+y+'L448 286',act)
   +line('M448 286L120 96.62',bad,'8 6')
   +line('M448 226A60 60 0 0 0 396.04 256',bad)
   +dot(220,y,8,act)+dot(448,286,7,ink)
   +text(334,326,'半轮距 t/2 = '+r.minTrackMm/2+' mm')
   +text(650,87,'T3.6.1 · 60.0° 基准线',bad)
   +text(650,150,'质心高 h_CG = '+s.cgHeightMm+' mm')
   +text(650,213,'临界角余量 '+r.tiltMarginDeg.toFixed(2)+'°',tone)
   +text(650,276,'轴距 '+s.wheelbaseMm+' mm');
 }else if(step===3){
  art=line('M228 84L632 276',sub,'8 7')+line('M632 84L228 276',act,'8 7')
   +text(430,55,'车头 ↑')+box(300,126,260,108,'var(--bg)')
   +text(430,167,'FR + RL  '+r.crossPct.toFixed(2)+'%',tone)
   +text(430,207,'左右差 '+r.lrDiffPct.toFixed(2)+'%')
   +text(430,320,'总重 '+r.cornerTotalKg.toFixed(1)+' kg');
  [s.flKg,s.frKg,s.rlKg,s.rrKg].forEach((kg,i)=>{
   const x=i%2?710:150,y=i<2?84:276;
   art+=box(x-95,y-42,190,84,i===1||i===2?act:sub,15)
    +box(x-91,y-38,182,76,'var(--bg)',12)+text(x,y+6,['FL','FR','RL','RR'][i]+'  '+kg.toFixed(1)+' kg');
  });
 }else{
  art=text(430,60,'整车称重配平工单 · '+preset.name)
   +text(430,117,'干重 '+r.dryKg+' kg   /   含车手 '+r.wetWithDriverKg+' kg   /   地磅 '+r.cornerTotalKg.toFixed(1)+' kg');
  r.stages.forEach((pass,i)=>{
   const x=110+160*i;
   art+=`<rect x="${x-65}" y="166" width="130" height="60" rx="30" fill="${pass?good:'none'}" stroke="${pass?good:sub}" stroke-width="2" stroke-dasharray="${pass?'none':'6 5'}"/>`
    +text(x,202,['预算','质心','侧翻','角重','签核'][i],pass?'var(--bg)':sub);
  });
  art+=text(430,302,r.allPass?'全部校核通过 · 可签核':'待处理 · 请复查虚线项目',tone);
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${weightSteps[step]}">${art}</svg>`;
}
