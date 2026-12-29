function drawTireView(s,r,step){
 const ink='var(--ink)',sub='var(--sub)',line='var(--line)',act='var(--act)',good='var(--good)',bad='var(--bad)',card='var(--card)';
 const state=r.stages[step]?good:bad;
 const label=(x,y,t,c=ink,anchor='start')=>`<g fill="${c}"><text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text></g>`;
 const path=(d,c=line,w=2)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 const dot=(x,y,c)=>`<circle cx="${x}" cy="${y}" r="7" fill="${c}" stroke="${card}" stroke-width="2"/>`;
 const pill=(x,y,w,t,ok,pending=false)=>{
  const c=ok?good:pending?sub:bad;
  return `<rect x="${x}" y="${y}" width="${w}" height="46" rx="23" fill="${ok?c:'none'}" stroke="${c}" stroke-width="2" stroke-dasharray="${ok?'none':'6 4'}"/>`+
   label(x+w/2,y+29,t,ok?card:c,'middle');
 };
 let body='';
 if(step<2){
  const load=step===0;
  const x=a=>88+430*(load?(a-200)/1000:a/16);
  const y=v=>286-200*(load?(v-.6)/(s.mu0-.5):v/r.fyPeakN);
  const fn=load?a=>tireMu(s,a):r.slipCurve;
  const current=load?s.fzN:s.slipDeg;
  body+=label(30,51,load?'有效摩擦系数 μ':'侧向力 Fy / N')+label(518,51,load?'垂向载荷 Fz / N':'侧偏角 α / °',sub,'end');
  for(let i=0;i<=4;i++){
   const v=load ? .6+(s.mu0-.5)*i/4:r.fyPeakN*i/4;
   const a=load?200+250*i:4*i;
   body+=path(`M88 ${y(v)}H518`)+label(73,y(v)+6,v.toFixed(load?2:0),sub,'end')+label(x(a),322,a,sub,'middle');
  }
  const points=Array.from({length:161},(_,i)=>{
   const a=load?200+i*6.25:i/10;
   return x(a)+','+y(fn(a));
  });
  body+=path('M'+points.join(' L'),act,4);
  if(!load){
   const px=x(s.peakSlipDeg);
   body+=path(`M${px} 86V286`,sub)+dot(px,86,sub);
  }
  body+=path(`M${x(current)} 286V${y(fn(current))}`,act)+dot(x(current),y(fn(current)),state);
  if(load){
   body+=label(569,64,`${s.fzN} N · μ = ${r.muEff.toFixed(3)}`)+label(569,104,`峰值侧向力 ${r.fyPeakN.toFixed(1)} N`,act);
   body+=pill(555,136,286,'T2.6.1 ≥203.2 mm',r.rimOk)+pill(555,200,286,'T2.7.1 雨胎沟槽 ≥2.4 mm',r.grooveOk)+pill(555,264,286,r.noWarmerOk?'未使用暖胎器':'禁止使用暖胎器',r.noWarmerOk);
  }else{
   body+=label(569,88,`峰值角 ${s.peakSlipDeg}°`,sub)+label(569,130,`峰值 ${r.fyPeakN.toFixed(1)} N`)+label(569,185,`当前侧偏角 ${s.slipDeg}°`,act)+label(569,227,`侧向力 ${r.fyAtSlipN.toFixed(1)} N`)+pill(560,259,258,`峰值利用率 ${r.slipRatioPct.toFixed(1)}%`,r.s1OK);
  }
 }else if(step===2){
  const scale=136/Math.max(r.fyPeakN,r.fResN);
  const dx=s.fxReqN*scale,dy=s.fyReqN*scale;
  body+=`<circle cx="224" cy="183" r="${scale*r.fyPeakN}" stroke="${good}" stroke-width="3" fill="${good}" fill-opacity=".07"/>`;
  body+=path('M54 183H394 M224 30V338')+label(244,50,'Fy / N',sub)+label(370,212,'Fx / N',sub);
  body+=path(`M224 183h${dx}v${-dy}`,sub,1)+path(`M224 183l${dx} ${-dy}`,state,4)+dot(224+dx,183-dy,state);
  body+=label(480,74,`纵向需求 Fx　${s.fxReqN} N`)+label(480,119,`侧向需求 Fy　${s.fyReqN} N`)+label(480,164,`合力　${r.fResN.toFixed(1)} N`,state)+label(480,209,`圆半径　${r.fyPeakN.toFixed(1)} N`,good)+pill(470,249,324,`联合利用率 ${r.combUtilPct.toFixed(1)}%`,r.s2OK);
 }else if(step===3){
  const x=p=>45+(p-40)*4.4;
  body+=label(42,66,'冷胎 → 热胎 / kPa')+label(42,118,`冷胎 ${s.coldKpa}　→　热胎 ${r.hotKpa}`,r.pressOk?good:bad);
  body+=path('M45 183H485',line,24)+(s.targetHotMinKpa<=s.targetHotMaxKpa?path(`M${x(s.targetHotMinKpa)} 183H${x(s.targetHotMaxKpa)}`,good,24):'');
  body+=path(`M${x(s.coldKpa)} 153V183H${x(r.hotKpa)}V213`,ink,3)+dot(x(s.coldKpa),183,act)+dot(x(r.hotKpa),183,r.pressOk?good:bad);
  body+=label(45,239,'40',sub)+label(485,239,'140',sub,'end')+(s.targetHotMinKpa<=s.targetHotMaxKpa?label(45,299,`目标热压 ${s.targetHotMinKpa} – ${s.targetHotMaxKpa} kPa`,good):label(45,299,'热压下限高于上限',bad));
  body+=label(683,62,`外倾角 ${s.camberDeg}°`,r.camberOk?good:bad,'middle')+path('M552 257H814 M683 84V270',sub);
  body+=`<g transform="rotate(${s.camberDeg} 683 252)"><rect x="639" y="93" width="88" height="160" rx="19" fill="${ink}"/>${path('M657 104V240 M709 104V240',card,3)}</g>`;
  body+=label(683,309,`外倾推力 ${r.camberThrustN.toFixed(1)} N`,act,'middle');
 }else{
  body+=label(430,76,'轮胎策略签核单',act,'middle')+path('M42 104H818');
  ['载荷·规则','侧偏','摩擦圆','外倾·胎压','签核'].forEach((t,i)=>body+=pill(26+i*164,146,152,t,r.stages[i],true));
  body+=label(430,253,r.allPass?'全部通过 · 可填写签核信息':'虚线项待复核 · 返回对应关卡调整',state,'middle')+label(430,306,`载荷 ${s.fzN} N　·　联合利用率 ${r.combUtilPct.toFixed(1)}%　·　热胎 ${r.hotKpa} kPa`,sub,'middle');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${tireSteps[step]}">${body}</svg>`;
}
