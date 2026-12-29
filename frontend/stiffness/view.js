function drawStiffnessView(s,r,step){
 const ink='var(--ink)',sub='var(--sub)',act='var(--act)',line='var(--line)',card='var(--card)';
 const color=ok=>ok?'var(--good)':'var(--bad)';
 const status=color(r.stages[step]);
 const label=(x,y,t,c=ink,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${c}">${t}</text>`;
 const bar=(x,y,w,h,c,rx=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`;
 const rule=(x,y,u,v,c=line,w=2,dash='none')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
 const point=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="${status}" stroke="${card}" stroke-width="3"/>`;
 let body='';
 if(step===0){
  const end=Math.max(12,Math.ceil(r.stiffRatio));
  const x=k=>90+700*(k-1)/(end-1),y=k=>285-420*(k/(1+k)-.5);
  body=label(90,53,'有效侧倾刚度 / 悬架侧倾刚度',ink,'start')
   +bar(590,25,225,44,status,22)+label(702,53,`损失 ${r.lossPct.toFixed(1)}%`,card);
  for(const pct of [50,60,70,80,90,100]){
   const h=285-4.2*(pct-50);
   body+=label(52,h+6,pct+'%',sub)+rule(90,h,790,h);
  }
  for(const k of [1,3,5,7,9,end]) body+=label(x(k),323,k+'×',k===5?act:sub);
  const points=Array.from({length:141},(_,i)=>{
   const k=1+i*(end-1)/140;
   return x(k)+','+y(k);
  });
  body+=rule(x(5),75,x(5),285,sub,2,'6 5')
   +`<polyline points="${points.join(' ')}" stroke="${act}" stroke-width="5" fill="none"/>`
   +point(x(r.stiffRatio),y(r.stiffRatio))+label(605,235,'5× 后，继续加固的收益递减',sub);
 }else if(step===1){
  const max=Math.max(300,s.suHazMPa);
  const x=m=>85+460*m/max,y=a=>290-a;
  body=label(85,53,'应力幅 σₐ / MPa',ink,'start')+label(695,325,'平均应力 σₘ / MPa');
  for(const a of [0,50,100,150,200]) body+=rule(85,y(a),545,y(a))+label(48,y(a)+6,a,sub);
  for(const m of [0,100,200,300]) body+=label(x(m),317,m,sub);
  body+=rule(85,90,85,290,sub)+rule(85,y(s.seMPa),x(s.suHazMPa),290,act,4)
   +rule(85,y(s.syHazMPa),x(s.syHazMPa),290,sub,3,'8 5')
   +point(x(s.sigmaMeanMPa),y(s.sigmaAmpMPa))
   +label(695,96,'Goodman 极限',act)+label(695,129,`Se ${s.seMPa} → Su ${s.suHazMPa}`,act)
   +rule(600,163,790,163,sub,3,'8 5')+label(695,199,`屈服极限 Sy ${s.syHazMPa}`,sub)
   +label(695,266,`工况 (${s.sigmaMeanMPa}, ${s.sigmaAmpMPa})`,status);
 }else if(step===2){
  const x=f=>60+735*f/60;
  const a=x(s.wheelHopHz),b=x(s.firstModalHz);
  body=label(60,55,`轮跳 · ${s.wheelHopHz} Hz`,ink,'start')
   +bar(60,75,735,20,line)+bar(60,75,a-60,20,sub)
   +rule(a,100,a,174,sub,2,'5 5')+rule(b,174,b,247,sub,2,'5 5')
   +rule(a,174,b,174,status,4)
   +`<path d="M${b-10} 166 l10 8 -10 8" fill="none" stroke="${status}" stroke-width="4"/>`
   +label(635,143,`频率比 ${r.modalRatio.toFixed(2)}× / 目标 ≥ 2.2×`,status)
   +bar(60,252,735,20,line)+bar(60,252,b-60,20,status)
   +label(60,316,`一阶扭转 · ${s.firstModalHz} Hz`,ink,'start')+label(795,316,'满量程 60 Hz',sub,'end');
 }else if(step===3){
  const rows=[
   ['比扭刚',r.specKt.toFixed(1)+' N·m/(deg·kg)',r.specKt/240,act],
   ['三角化完成度',s.triangulatedPct+'% / 100%',s.triangulatedPct/100,color(s.triangulatedPct>=100)],
   ['车架质量',s.chassisMassKg+' kg / 预算 38 kg',s.chassisMassKg/50,color(s.chassisMassKg<=38)]
  ];
  rows.forEach(([title,value,fraction,c],i)=>{
   const y=57+100*i;
   body+=label(55,y,title,ink,'start')+label(805,y,value,c,'end')
    +bar(55,y+20,750,22,line)+bar(55,y+20,750*fraction,22,c);
  });
  body+=rule(625,269,625,307,ink,3);
 }else{
  body=label(430,65,'车架结构刚度 · 签核检查表')+rule(45,96,815,96);
  ['扭刚比','疲劳','模态','三角化','签核'].forEach((title,i)=>{
   const x=114+158*i,ok=r.stages[i];
   body+=ok?bar(x-68,140,136,60,color(true),30)
    :`<rect x="${x-68}" y="140" width="136" height="60" rx="30" fill="none" stroke="${sub}" stroke-width="2" stroke-dasharray="6 5"/>`;
   body+=label(x,177,title,ok?card:sub)+label(x,240,ok?'通过':'待处理',ok?color(true):sub);
  });
  body+=rule(45,267,815,267)+label(430,316,r.allPass?'结构检查通过 · 可双人签核':'请先处理未通过项',status);
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${stiffnessSteps[step]}">${body}</svg>`;
}
