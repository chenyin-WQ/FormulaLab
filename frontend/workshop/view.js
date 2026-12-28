function drawWorkshopView(s,r,step){
 const ink='var(--ink)',muted='var(--sub)',accent='var(--act)',line='var(--line)',card='var(--card)';
 const color=ok=>ok?'var(--good)':'var(--bad)';
 const label=(x,y,value,fill=ink,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${fill}">${value}</text>`;
 const box=(x,y,w,h,fill,opacity=1,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" opacity="${opacity}"/>`;
 const mark=(x,y,h)=>`<path d="M${x} ${y}v${h}" stroke="${ink}" stroke-width="2" stroke-dasharray="5 4"/>`;
 const gauge=(x,y,w,v,max)=>box(x,y,w,20,line)+box(x,y,w*Math.min(1,v/max/1.25),20,color(v<=max))+mark(x+w*.8,y-9,38);
 const thread=(x,y,w,h)=>box(x,y,w,h,muted,.24)+
  Array.from({length:Math.floor(h/9)},(_,i)=>`<path d="M${x} ${y+i*9+8}l${w} -6" stroke="${muted}" stroke-width="2"/>`).join('');
 let g='';
 if(step===0){
  const x=36+6.5*Math.min(120,r.utilPct);
  g=label(36,52,'预紧力 / 保证载荷')+label(816,52,`${r.utilPct.toFixed(1)} %`,color(r.utilOk),'end')+
   box(36,85,325,32,line)+box(361,85,260,32,color(true))+box(621,85,195,32,color(false))+
   `<path d="M${x-9} 66h18l-9 15zM${x} 82v42" fill="${ink}" stroke="${ink}" stroke-width="3"/>`+
   [0,50,90,120].map(v=>label(36+6.5*v,150,v+'%',muted,'middle')).join('')+
   box(36,183,266,61,line)+thread(128,244,82,80)+
   label(169,220,`${s.grade}  ·  T11.1.1 ≥8.8`,color(r.gradeOk),'middle')+
   label(350,205,`M${s.boltD} × ${s.pitch}    K = ${s.nutFactor.toFixed(2)}`)+
   label(350,248,`预紧 ${r.preloadKN.toFixed(2)} kN    保证 ${r.proofKN.toFixed(2)} kN`)+
   `<circle cx="361" cy="293" r="9" fill="${color(r.lockOk)}"/>`+label(385,300,r.lockOk?'已确认可视锁紧':'待检查锁紧',color(r.lockOk));
 }else if(step===1){
  const min=s.boltD*r.minLd,scale=182/Math.max(min,s.engageMm),h=s.engageMm*scale,y=111+min*scale;
  g=label(36,52,(s.targetBase==='steel'?'钢':'铝')+'母材 · 旋合剖面')+
   box(36,111,336,198,line)+box(157,111,94,198,card)+box(125,70,158,41,muted)+
   box(149,111,110,h,color(r.s1OK),.32)+thread(157,111,94,h)+
   `<path d="M36 ${y}h336" stroke="${accent}" stroke-width="3" stroke-dasharray="9 5"/>`+
   label(36,336,`虚线 · 最小旋合 ${min} mm`,accent)+
   label(430,52,'母材螺纹剪应力')+label(430,111,`L/d = ${r.ldRatio.toFixed(2)}   要求 ≥ ${r.minLd.toFixed(1)}`,color(r.ldRatio>=r.minLd))+
   label(430,164,`有效旋合 ${s.engageMm} mm`)+gauge(430,209,378,r.shearTauMPa,r.baseAllowMPa)+
   label(430,273,`估算 ${r.shearTauMPa.toFixed(1)} MPa`,color(r.shearTauMPa<=r.baseAllowMPa))+
   label(430,320,`许用 ${r.baseAllowMPa} MPa`,muted);
 }else if(step===2){
  const lo=Math.min(-.08,r.wcMin),scale=760/(r.wcMax-lo),x=v=>48+(v-lo)*scale;
  g=label(36,51,'四件公差带 · ±mm')+label(818,51,'虚线 · 0.00 mm 干涉界限',accent,'end');
  [s.tol1,s.tol2,s.tol3,s.tol4].forEach((v,i)=>{
   g+=box(40+i*196,73,182,8,i%2?muted:accent,.18)+box(40+i*196,73,182*v/.3,8,i%2?muted:accent)+label(40+i*196,110,`件 ${i+1}   ±${v.toFixed(2)}`);
  });
  const band=(y,name,a,b,ok)=>label(40,y,`${name}   [${a.toFixed(3)}, ${b.toFixed(3)}] mm`,color(ok))+
   box(48,y+21,760,22,line)+box(x(a),y+21,x(b)-x(a),22,color(ok))+mark(x(0),y+11,42);
  g+=band(169,'WC',r.wcMin,r.wcMax,r.wcMin>=0)+band(273,'RSS',r.rssMin,r.rssMax,r.rssMin>=.02);
 }else if(step===3){
  const pos=h=>468+340*Math.max(0,Math.min(1,Math.log10(h)/9));
  g=label(36,52,'角焊缝 · 有效喉厚')+box(36,184,345,24,muted)+box(94,72,26,112,muted)+
   `<path d="M120 84v100h100Z" fill="${accent}" opacity=".45"/><path d="M120 184l50 -50" stroke="${ink}" stroke-width="4"/>`+
   label(235,118,'a = 0.707 × 焊脚')+label(235,158,`${r.throatMm.toFixed(3)} mm`,accent)+
   gauge(36,249,345,r.weldTauMPa,s.weldAllowMPa)+label(36,318,`剪应力 ${r.weldTauMPa.toFixed(1)} / ${s.weldAllowMPa} MPa`)+
   box(424,38,2,290,line)+label(468,52,'球轴承 · L10h 对数刻度')+
   label(468,114,`${r.l10h.toLocaleString('en-US',{maximumFractionDigits:1})} h`,color(r.l10h>=s.targetHours))+
   label(468,162,`虚线 · 目标 ${s.targetHours} h`,muted)+
   box(468,216,340,24,line)+box(468,216,pos(r.l10h)-468,24,color(r.l10h>=s.targetHours))+mark(pos(s.targetHours),190,76)+
   ['1 h','10³','10⁶','10⁹ h'].map((v,i)=>label(468+i*340/3,305,v,muted,'middle')).join('');
 }else{
  g=label(36,54,'车间装配签核单')+label(36,95,'Workshop Assembly Sign-Off Sheet',muted)+box(36,121,788,2,line);
  ['预紧','旋合','公差','焊缝·轴承','签核'].forEach((name,i)=>{
   const x=36+i*160,ok=r.stages[i];
   g+=`<rect x="${x}" y="160" width="144" height="60" rx="30" fill="${ok?color(true):'none'}" stroke="${ok?color(true):muted}" stroke-dasharray="${ok?'none':'6 5'}"/>`+
    `<text x="${x+72}" y="197" text-anchor="middle" style="fill:${ok?card:muted};stroke:none">${name}</text>`+
    label(x+72,260,ok?'通过':'待处理',ok?color(true):muted,'middle');
  });
  g+=label(36,326,r.allPass?'核算通过 · 请核对双人签核记录':'暂缓签核 · 请复查未通过项目',color(r.allPass));
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${workshopSteps[step]}">${g}</svg>`;
}
