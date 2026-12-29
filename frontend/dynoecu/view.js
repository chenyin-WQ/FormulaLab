function drawDynoView(r,step,p){
 const ink='var(--ink)',act='var(--act)',good='var(--good)',bad='var(--bad)',line='var(--line)';
 const text=(x,y,t,c=ink)=>`<g fill="${c}"><text x="${x}" y="${y}" text-anchor="middle">${t}</text></g>`;
 const path=(d,c,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="3" stroke-dasharray="${dash}" fill="none"/>`;
 const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="var(--card)" stroke-width="2"/>`;
 function band(y,title,v,min,max,a,b){
  const x=n=>50+500*(n-min)/(max-min);
  return text(300,y-34,title)+path(`M50 ${y}H550`,line)
   +`<rect x="${x(a)}" y="${y-9}" width="${x(b)-x(a)}" height="18" fill="${good}" opacity=".3"/>`
   +dot(x(v),y,v>=a&&v<=b?good:bad)+text(50,y+36,min)+text(550,y+36,max)
   +text(300,y+36,`合格区间  ${a} ～ ${b}`,good);
 }
 let art='';
 if(step===0){
  const top=Math.ceil(Math.max(r.power,p.maxPower)/10)*10;
  const y=n=>254-180*n/top;
  art=text(150,34,'扭矩 / N·m',act)+text(450,34,'功率 / kW',good);
  for(let i=0;i<=4;i++){
   const h=254-45*i;
   art+=path(`M64 ${h}H536`,line)+text(30,h+6,25*i)+text(570,h+6,top*i/4);
  }
  let torque='',power='';
  for(let i=0;i<=40;i++){
   const t=i/40,x=64+472*t,n=r.low+r.windowRpm*t;
   // 低转扭矩平滑升至平台，窗口末端达到峰值功率。
   const m=r.torque*(1-.32*(1-t)**3);
   torque+=(i?'L':'M')+x+' '+(254-1.8*m);
   power+=(i?'L':'M')+x+' '+y(m*n/9549);
  }
  art+=path(torque,act)+path(power,good)+path(`M64 ${y(p.maxPower)}H536`,bad,'6 6')
   +dot(536,y(r.power),r.power>p.maxPower?bad:good)
   +text(65,290,r.low)+text(300,290,'转速 / rpm')+text(535,290,r.high);
 }else if(step===1){
  art=band(86,'满负荷 λ  '+r.lambda.toFixed(2),r.lambda,.75,1.05,.84,.92)
     +band(230,'排温 EGT  '+r.egt+' °C',r.egt,650,1000,650,p.maxEgt);
 }else if(step===2){
  const x=n=>50+n*10;
  art=text(300,45,'上止点前提前角 / °BTDC')
   +path(`M50 149H${x(r.knock)}`,good)+path(`M${x(r.knock)} 149H550`,bad)
   +`<rect x="${x(r.knock-2)}" y="131" width="20" height="36" fill="${bad}" opacity=".35"/>`
   +path(`M${x(r.mbt)} 80V163`,act,'5 4')+text(300,84,'MBT  '+r.mbt+'°',act)
   +dot(x(r.spark),149,ink)+text(50,192,'0°')+text(550,192,'50°')
   +text(155,235,'● 当前  '+r.spark+'°')+text(440,235,'爆震起点  '+r.knock+'°',bad)
   +text(300,280,'爆震裕量  '+r.margin+'°',r.stages[2]?good:bad);
 }else if(step===3){
  const peak=140-r.enrich*2.4;
  art=text(300,33,'急开加浓峰值  '+r.enrich+'%')
   +`<rect x="50" y="87.2" width="500" height="33.6" fill="${good}" opacity=".2"/>`
   +path('M50 140H550',line)+path(`M50 140H120L140 ${peak} C220 ${peak} 245 140 550 140`,act)
   +dot(140,peak,r.enrich>=8&&r.enrich<=22?good:bad)
   +band(242,'热机重启偏差 / rpm  '+r.idle,r.idle,-400,400,-150,150);
 }else{
  const values=[r.power.toFixed(2)+' kW',r.egt+' °C',r.margin+'°',r.idleError+' rpm',r.stages.filter(Boolean).length+' / 5'];
  art=dynoSteps.map((name,i)=>{
   const y=42+56*i,c=r.stages[i]?good:bad;
   return dot(28,y-6,c)+text(195,y,name)+text(418,y,values[i])+text(540,y,r.stages[i]?'通过':'红线',c);
  }).join('');
 }
 return `<svg viewBox="0 0 600 316" role="img" aria-label="${dynoSteps[step]}">${art}</svg>`;
}
