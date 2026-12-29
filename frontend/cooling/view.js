function drawCoolingView(s,r,step){
 const act='var(--act)',ink='var(--ink)',muted='var(--sub)';
 const color=ok=>ok?'var(--good)':'var(--bad)';
 const label=(x,y,t,c=ink,a='start')=>`<g fill="${c}"><text x="${x}" y="${y}" text-anchor="${a}">${t}</text></g>`;
 const rect=(x,y,w,h,c,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${c}" ${extra}/>`;
 const line=(d,c=muted)=>`<path d="${d}" stroke="${c}" stroke-width="3" fill="none"/>`;
 function bar(y,title,value,fraction,c){
  return label(44,y,title)+label(816,y,value,c,'end')+rect(44,y+18,772,26,muted,'opacity=".15"')+
   rect(44,y+18,772*fraction,26,c);
 }
 let body='';
 if(step===0){
  const limit=r.mdotAirKgS*1.005*45, scale=Math.max(limit,s.heatKW)*1.05;
  const x=44+772*limit/scale, c=color(r.airDeltaTC<=45);
  body=bar(60,'热负荷 · 刻线为温升上限对应热量',s.heatKW+' kW',s.heatKW/scale,c)+
   line(`M${x} 71v40`,ink)+
   bar(168,'空气温度 · 环境 → 出口',s.ambientC+' → '+r.airOutletC.toFixed(1)+' °C',r.airDeltaTC/Math.max(60,r.airDeltaTC),c)+
   label(44,260,'空气温升  '+r.airDeltaTC.toFixed(1)+' °C   /   上限 45 °C',c)+
   label(44,314,'入口水温  '+s.inletCoolantC+' °C   /   上限 '+s.coolantLimitC+' °C',color(s.inletCoolantC<=s.coolantLimitC));
 }else if(step===1){
  const half=area=>Math.min(104,Math.max(12,90*area/(10000*r.coreAreaM2)));
  const a=half(s.ductInletCm2),b=half(s.ductOutletCm2);
  ['进风口','扩压腔','散热芯体','热风出口'].forEach((t,i)=>body+=label([94,300,476,750][i],54,t,ink,'middle'));
  for(const k of [-1,1]){
   body+=line(`M44 ${180+k*a}h105L432 ${180+k*90}h88L708 ${180+k*b}h108`);
  }
  body+=rect(432,90,88,180,act,'opacity=".15"');
  for(let y=98;y<270;y+=12) body+=line(`M438 ${y}h76`,act);
  for(const x of [66,252,596,720]) body+=line(`M${x} 180h72m-10 -8l10 8 -10 8`,x<432?act:'var(--bad)');
  body+=label(44,325,'入口 / 芯体   '+r.inletRatio.toFixed(3),color(r.inletRatio>=.35&&r.inletRatio<=.75))+
   label(816,325,'出口 / 入口   '+r.outletRatio.toFixed(3),color(r.outletRatio>=1.15&&r.outletRatio<=1.9),'end');
 }else if(step===2){
  const scale=165/Math.max(s.dpCorePa,s.fanStallPa),top=248-scale*s.fanStallPa,y=248-scale*s.dpCorePa;
  const x=68+420*Math.sqrt(Math.max(0,1-r.dpRatio)),c=color(r.dpRatio<=.85);
  body=label(44,54,'静压 P · 堵转 '+s.fanStallPa+' Pa')+line('M68 74V248H498')+
   line(`M68 ${top}Q278 ${top} 488 248`,act)+
   `<path d="M68 ${y}H488M${x} ${y}V248" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 5"/>
   <circle cx="${x}" cy="${y}" r="7" fill="${c}"/>`+
   label(68,286,'芯体压降 '+s.dpCorePa+' Pa',c)+label(498,286,'风量 Q →',ink,'end')+
   label(560,110,'迎风速度')+label(560,158,r.faceVelMs.toFixed(2)+' m/s',color(r.faceVelMs>=3&&r.faceVelMs<=9.5))+
   rect(560,184,240,16,muted,'opacity=".15"')+rect(620,184,130,16,'var(--good)')+
   line(`M${560+20*Math.min(12,r.faceVelMs)} 177v30`,ink)+label(560,244,'目标 3.0–9.5 m/s')+
   label(44,326,r.dpRatio>1?'压降超过堵转静压，示意曲线无交点':'P–Q 示意曲线 · 交点仅表示对应压降下的相对风量');
 }else if(step===3){
  const scale=Math.max(r.idleReqKW,r.fanHeatKW);
  body=bar(60,'怠速需求',r.idleReqKW.toFixed(2)+' kW',r.idleReqKW/scale,act)+
   bar(166,'风扇散热能力',r.fanHeatKW.toFixed(2)+' kW',r.fanHeatKW/scale,color(r.fanHeatKW>=r.idleReqKW))+
   rect(44,256,340,62,color(s.fanPowerW<=250),'opacity=".12"')+
   label(64,294,'电功率  '+s.fanPowerW+' W   /   上限 250 W',color(s.fanPowerW<=250))+
   label(816,294,'散热裕量  '+r.fanMarginPct.toFixed(1)+'%',ink,'end');
 }else{
  body=label(44,70,'冷却风道签核单')+label(816,70,r.allPass?'校核通过':'待修正',color(r.allPass),'end')+line('M44 98H816');
  ['热荷','扩压','压降','风扇','签核'].forEach((t,i)=>{
   const x=110+i*160,ok=r.stages[i];
   body+=`<rect x="${x-66}" y="144" width="132" height="62" rx="31" ${ok?'fill="var(--good)"':'fill="none" stroke="var(--sub)" stroke-dasharray="6 4"'}/>`+
    label(x,182,t,ok?'var(--bg)':muted,'middle')+label(x,248,ok?'通过':'待处理',ink,'middle');
  });
  body+=label(44,316,'热负荷 '+s.heatKW+' kW · 芯体 '+s.coreWmm+' × '+s.coreHmm+' × '+s.coreThickMm+' mm · 风扇 '+s.fanPowerW+' W');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${coolingSteps[step]}">${body}</svg>`;
}
