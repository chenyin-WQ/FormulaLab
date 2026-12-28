function drawLvView(s,r,step){
 const ink='var(--ink)',accent='var(--act)',line='var(--line)',card='var(--card)';
 const tone=ok=>ok?'var(--good)':'var(--bad)';
 const label=(x,y,value,color=ink,anchor='start')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${color}">${value}</text>`;
 const rect=(x,y,w,h,fill,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
 const path=(d,color=ink)=>`<path d="${d}" stroke="${color}" stroke-width="3" fill="none"/>`;
 function meter(y,title,value,limit,target,ok){
  const scale=760/(1.1*Math.max(value,limit)),color=tone(ok);
  return label(50,y,title,color)+label(810,y,target,ink,'end')+
   rect(50,y+18,760,20,line)+rect(50,y+18,value*scale,20,color)+path(`M${50+limit*scale} ${y+10}v36`);
 }
 let body='';
 if(step===0){
  body=rect(50,46,150,70,card,accent)+rect(660,46,150,70,card,ink)+
   label(125,88,`电源 ${s.vSys} V`,accent,'middle')+label(735,88,`负载 ${s.iLoad} A`,ink,'middle')+
   path('M200 74H660m-14 -8 14 8-14 8',accent)+path('M660 108H200m14 -8-14 8 14 8')+
   label(430,58,`${s.awg} AWG · 单程 ${s.lenM} m`,ink,'middle')+
   meter(172,`回路压降 · ${r.vDropPct.toFixed(2)}%`,r.vDropPct,5,'上限 5%',r.s0Checks[0])+
   meter(273,`负载电流 · ${s.iLoad} A`,s.iLoad,r.wire.ampacity,`载流上限 ${r.wire.ampacity} A`,r.s0Checks[1]);
 }
 if(step===1){
  const twist=dy=>path(`M90 ${137-dy} `+(`c16 0 17 ${2*dy} 33 ${2*dy}s17 ${-2*dy} 33 ${-2*dy} `).repeat(10),dy>0?accent:ink);
  body=twist(12)+twist(-12);
  for(const [x,on] of [[90,s.termL],[750,s.termR]]){
   const end=x===90?66:774;
   body+=label(x,62,on?'120 Ω':'断开',tone(on),'middle')+
    path(`M${x} 125H${end}M${x} 149H${end}`,ink)+
    (on?rect(end-6,119,12,36,card,tone(true)):path(`M${end} 149l-12 -21`,tone(false)));
  }
  ['VCU','仪表','DAQ'].forEach((name,i)=>{
   const x=222+i*198;
   body+=path(`M${x} 125V84m8 61V84`)+rect(x-58,40,116,44,card,accent)+label(x,69,name,ink,'middle');
  });
  body+=label(430,205,`断电测量 CAN H / L · ${Number.isFinite(r.rBus)?r.rBus+' Ω':'开路'}`,tone(r.s1Checks[0]),'middle')+
   meter(273,`总线负载 · ${r.busLoadPct.toFixed(1)}%`,r.busLoadPct,70,'上限 70%',r.s1Checks[1]);
 }
 if(step===2){
  const scale=452/Math.max(s.fsHz,r.fsMin);
  [['信号上限',s.fMaxHz,ink],['奈奎斯特下限 ×2',2*s.fMaxHz,accent],['建议下限 ×2.5',r.fsMin,accent],['实际采样率',s.fsHz,tone(r.stages[2])]].forEach(([name,hz,color],i)=>{
   const y=62+i*56;
   body+=label(44,y,name)+rect(226,y-16,452,17,line)+rect(226,y-16,hz*scale,17,color)+label(816,y,hz+' Hz',color,'end');
  });
  body+=rect(44,267,772,58,card,accent)+label(430,303,`${s.channels} 通道 · ${s.durationMin} min · 原始数据 ${r.sizeMB.toFixed(2)} MB`,accent,'middle');
 }
 if(step===3){
  body=label(50,60,`总电流 ${r.iTotal.toFixed(1)} A`)+label(810,60,`可用容量 ${s.battAh} Ah`,ink,'end')+rect(50,90,760,40,line);
  let x=50;
  [['ECU/VCU',s.iEcu,accent],['泵扇',s.iPump,ink],['仪表数采',s.iDash,tone(true)],['SDC',s.iSdc,'var(--sub)']].forEach(([name,amps,color],i)=>{
   const w=760*amps/(r.iTotal||1);
   body+=rect(x,90,w,40,color)+rect(50+i*193,166,14,14,color)+label(72+i*193,181,`${name} ${amps} A`);
   x+=w;
  });
  body+=meter(263,`预计续航 · ${r.runtimeMin.toFixed(1)} min`,r.runtimeMin,90,'目标 ≥ 90 min',r.stages[3]);
 }
 if(step===4){
  body=label(56,62,'工艺项目')+label(350,62,'现场核对')+label(800,62,'记录状态',ink,'end');
  [['压接拉拔测试','端子规格与拉拔记录'],['热缩阻燃波纹管','分支收口与防磨保护']].forEach(([name,note],i)=>{
   const y=144+i*110,ok=r.s4Checks[i],color=tone(ok);
   body+=rect(36,y-48,788,84,card,line)+label(56,y,name)+label(350,y,note)+label(800,y,ok?'已核对':'待核对',color,'end');
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${lvSteps[step]}">${body}</svg>`;
}
