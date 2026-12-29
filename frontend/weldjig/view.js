function drawWeldjigView(s,r,step){
 const ink='var(--ink)',act='var(--act)',bg='var(--bg)';
 const tone=ok=>ok?'var(--good)':'var(--bad)';
 const label=(x,y,t,c=ink)=>`<g fill="${c}"><text x="${x}" y="${y}" text-anchor="middle">${t}</text></g>`;
 const path=(d,c=ink,w=3,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" fill="none"/>`;
 const dot=(x,y,a,c)=>`<circle cx="${x}" cy="${y}" r="${a}" fill="${c}"/>`;
 function gauge(y,title,value,max,limit,unit){
  const x=60+480*limit/max;
  let ticks='';
  for(let i=0;i<=20;i++) ticks+=path(`M${60+i*24} ${y+14}v${i%5?5:10}`,ink,1);
  return label(300,y-32,title+'  '+value+' '+unit)+path(`M60 ${y}h480`,'var(--line)',18)
   +path(`M60 ${y}h${480*value/max}`,tone(+value<=limit),18)+ticks
   +path(`M${x} ${y-19}v40`,ink)+label(x,y+48,'上限 '+limit)+label(60,y+48,0)+label(540,y+48,max);
 }
 let art='';
 if(step===0){
  const x=300+60*s.gapMm;
  art=dot(212,119,88,ink)+dot(212,119,79,bg)
   +path(`M550 45H${x-41} Q${x+41} 119 ${x-41} 193H550`,act,7)
   +path(`M300 119H${x} M300 107v24 M${x} 107v24`,tone(s.gapMm<=.5),3)
   +path(`M${x} 119l55 -34h110`,ink,1)
   +label(462,73,s.gapMm.toFixed(2)+' mm')+label(212,113,'主管截面')+label(212,141,'覆盖 '+s.coveragePct+'%',tone(s.coveragePct>=85))
   +label(457,164,'支管鱼嘴 · 放大')+gauge(276,'最大间隙',s.gapMm.toFixed(2),1,.5,'mm');
 }else if(step===1){
  art=label(300,32,'基准 A · 平面度 '+s.flatness.toFixed(2)+' mm/m')
   +path('M50 54H550V279H50Z M50 290H550')+path('M75 166H525 M300 66V266',act,2,'7 6')
   +path('M128 88H472V244H128Z M128 88L300 244L472 88',ink,6);
  const pairs=[[128,88],[472,88],[300,88],[128,166]];
  for(let i=0;i<s.tacks;i++){
   let [x,y]=pairs[Math.floor(i/2)];
   if(i%2){x=600-x;y=332-y}
   art+=dot(x,y,21,act)+dot(x,y,18,bg)+label(x,y+6,i+1);
  }
  art+=label(300,326,'锁紧 '+s.clampN+' N · 按编号成对点固');
 }else if(step===2){
  art=gauge(92,'TIG 热输入',r.heat.toFixed(4),6.5,r.heatLimit,'kJ/mm')
     +gauge(252,'层间温度',s.interpassC,350,r.tempLimit,'°C');
 }else if(step===3){
  const x=420+s.offsetMm*50,c=tone(Math.abs(s.offsetMm)<=1);
  art=label(300,32,'硬点横向偏差 '+s.offsetMm.toFixed(2)+' mm · 放大示意',c)
   +path('M180 84H420L481 249H119Z M180 84L119 249',ink,6)
   +path('M180 84L481 249 M420 84L119 249',tone(s.diagonalMm<=2),3,'9 6')
   +path('M300 55V277',ink,1,'5 5');
  for(const [a,b] of [[180,84],[420,84],[481,249],[119,249]]) art+=dot(a,b,11,ink)+dot(a,b,7,bg);
  art+=path(`M420 84H${x}`,c,5)+dot(x,84,6,c);
  if(Math.abs(x-420)>14) art+=path(`M${x-Math.sign(s.offsetMm)*10} 75L${x} 84l${-Math.sign(s.offsetMm)*10} 9`,c);
  art+=label(300,316,'对角线差 '+s.diagonalMm.toFixed(1)+' mm',tone(s.diagonalMm<=2));
 }else{
  const rows=[`间隙 ${s.gapMm.toFixed(2)} mm · 覆盖 ${s.coveragePct}%`,`基准 ${s.flatness} mm/m · ${s.tacks} 点`,
   `${r.heat.toFixed(4)} kJ/mm · ${s.interpassC} °C`,`硬点 ${s.offsetMm} mm · 对角差 ${s.diagonalMm} mm`,'焊装签核条件'];
  rows.forEach((row,i)=>{
   const y=46+64*i;
   art+=label(55,y,'0'+(i+1),act)+label(285,y,row)+label(527,y,r.stages[i]?'通过':'未通过',tone(r.stages[i]))+path(`M28 ${y+20}H572`,'var(--line)',1);
  });
 }
 return `<svg viewBox="0 0 600 350" role="img" aria-label="${weldjigSteps[step]}">${art}</svg>`;
}
