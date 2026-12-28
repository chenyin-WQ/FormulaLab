function drawEvView(s,r,step){
 const bg='var(--bg)',card='var(--card)',ink='var(--ink)',sub='var(--sub)',line='var(--line)';
 const act='var(--act)',ok='var(--ok)',bad='var(--bad)',tone=pass=>pass?ok:bad;
 let svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 360" role="img" aria-label="${evSteps[step]}">`;
 function label(x,y,value,color=ink,size=18,anchor='middle'){
  svg+=`<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:${color};font-size:${size}px">${value}</text>`;
 }
 function box(x,y,w,h,fill=card,stroke=line,rx=8){
  svg+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" style="fill:${fill};stroke:${stroke}"/>`;
 }
 function path(d,color=ink,width=3,dash='none'){
  svg+=`<path d="${d}" style="stroke:${color};stroke-width:${width};stroke-dasharray:${dash};fill:none"/>`;
 }
 function dot(x,y,color,radius=5,flash=false){
  svg+=`<circle cx="${x}" cy="${y}" r="${radius}" style="fill:${color}"${flash?' class="beacon"':''}/>`;
 }
 function metrics(items){
  items.forEach(([name,value,color],i)=>{
   const x=124+204*i;
   box(x-96,252,192,88,card,color);
   label(x,281,name,sub,16);
   label(x,320,value,color,21);
  });
 }
 box(2,2,856,356,bg);
 if(step===0){
  box(24,20,812,208,card,sub,14);
  label(76,57,'HV+',bad);
  label(76,207,'HV−',act);
  path('M120 50H740',bad,7);
  path('M120 200H740',act,7);
  const w=620/s.segs;
  for(let i=0;i<s.segs;i++){
   const x=120+i*w;
   box(x+5,69,w-10,112,bg,line);
   if(i) box(x-3,63,6,124,sub,sub,1);
   for(const y of [86,164]) path(`M${x+15} ${y}h${w-30}`,line,8);
   label(x+w/2,131,'S'+(i+1),ink,16);
  }
  box(389,29,82,40,card,bad);
  label(430,55,'MSD',bad);
  metrics([['V_max',r.vMaxPack.toFixed(1)+' V'],['V_seg',r.vSeg.toFixed(1)+' V'],
   ['E_seg',r.eSegMj.toFixed(2)+' MJ'],['m_seg',r.mSegKg.toFixed(2)+' kg']]
   .map((item,i)=>[...item,tone(r.s0Checks[i])]));
 }else if(step===1){
  const color=tone(r.s1Checks[1]&&r.s1Checks[2]);
  ['PACK','AIR','FUSE','SENSOR','INV'].forEach((name,i)=>{
   const x=94+168*i;
   box(x-65,32,130,62,card,i===2?color:line);
   label(x,70,name,i===2?color:ink);
   if(i<4) path(`M${x+69} 63h29m-9 -8l9 8-9 8`,act);
  });
  const pos=a=>208+580*Math.min(a,360)/360;
  path('M208 153H788',sub,4);
  for(let a=0;a<=360;a+=90){
   label(pos(a),137,a+' A',sub,16);
   path(`M${pos(a)} 146V325`,line,1,'4 5');
  }
  [['I_peak',r.iPeak,act],['I_fuse',s.iFuseA,color],['I_wire_max',r.wire.ampacity,sub]].forEach(([name,a,c],i)=>{
   const y=190+60*i,x=pos(a);
   label(24,y-6,name,c,16,'start');
   label(24,y+17,a.toFixed(1)+' A',ink,17,'start');
   path(`M208 ${y}H788`,line);
   path(`M208 ${y}H${x}`,c,6);
   dot(x,y,c,8);
   if(a>360) path(`M795 ${y-8}l9 8-9 8`,c);
  });
 }else if(step===2){
  function chart(left,right,end,pre){
   const tau=pre?r.tauPre:r.tauDis,t=pre?r.t90:r.t60;
   const x=u=>left+(right-left)*u/end,y=f=>264-174*f;
   const threshold=pre?0.9:60/r.vMaxPack,mid=(left+right)/2;
   label(mid,49,pre?'预充 · V(t)':'主动放电 · V(t)',ink,21);
   if(!pre){
    svg+='<g opacity=".12">';
    box(x(5),78,right-x(5),186,bad,bad,0);
    svg+='</g>';
    path(`M${x(5)} 78V264`,bad);
    label(x(5),73,'5.0 s',bad,16);
   }
   path(`M${left} 78V264H${right}`,sub,2);
   path(`M${left} ${y(threshold)}H${right}`,sub,2,'6 5');
   label(pre?left+9:right-9,y(threshold)-9,pre?'90%':'60 V',sub,16,pre?'start':'end');
   let d='';
   for(let i=0;i<=160;i++){
    const u=end*i/160,f=Math.exp(-u/tau);
    d+=(i?'L':'M')+x(u).toFixed(2)+' '+y(pre?1-f:f).toFixed(2);
   }
   path(d,act,4);
   const c=tone(r.s2Checks[pre?0:2]),mark=x(Math.min(t,end));
   path(`M${mark} ${y(threshold)}V264`,c,2,'4 4');
   if(t<=end) dot(mark,y(threshold),c,6);
   else path(`M${right-10} ${y(threshold)-8}l10 8-10 8`,c);
   label(left,290,'0',sub,16);
   label(right,290,end+' s',sub,16);
   label(mid,328,(pre?'t90 = ':'t60 = ')+t.toFixed(2)+' s'+(t>end?'（超出图域）':''),c,19);
  }
  chart(50,385,3,true);
  chart(465,810,8,false);
 }else if(step===3){
  const flash=['RED_FLASH','FAULT'].includes(r.tsalState),c=flash?bad:ok;
  path('M612 104H640V160H30V234H52',sub,2);
  evSdcNodes.forEach(([key,name],i)=>{
   const x=86+i%5*123,y=i<5?104:234,closed=s.sdc[key],color=tone(closed);
   label(x,y-45,name.split(' ')[0],closed?ink:bad,17);
   path(`M${x-34} ${y}h12M${x+22} ${y}h${i===4?12:67}`,sub,2);
   path(`M${x-22} ${y}l44 ${closed?0:-26}`,color,4);
   dot(x-22,y,color);dot(x+22,y,color);
  });
  box(544,212,68,44,card,r.hvLive?bad:sub);
  label(578,240,'AIR',ink);
  label(578,280,'线圈',sub,16);
  box(660,26,182,264);
  label(751,66,'TSAL',ink,21);
  dot(751,145,c,47,flash);
  label(751,246,r.tsalState==='FAULT'?'粘连故障':flash?'红灯闪烁 ≥60V':'绿灯常亮 &lt;60V',c,17);
  label(430,327,r.sdcClosed?'SDC 闭合':'SDC 断开',tone(r.sdcClosed),20);
 }else{
  const max=Math.max(r.eNetKwh,r.ePackKwh);
  [['22 km 净耗能',r.eNetKwh,tone(r.s4OK)],['可用电池能量',r.eAvailKwh,act],['总装机能量',r.ePackKwh,sub]]
   .forEach(([name,v,c],i)=>{
    const y=60+i*72;
    label(28,y+6,name,ink,18,'start');
    box(190,y-12,474,24,card,line,4);
    box(190,y-12,474*v/max,24,c,c,4);
    label(832,y+6,v.toFixed(2)+' kWh',c,18,'end');
   });
  metrics([['P_heat',r.pHeatW.toFixed(0)+' W',ink],['I_avg',r.iAvg.toFixed(1)+' A',ink],
   ['C-rate',r.cRateAvg.toFixed(2)+' C',act],['余量',r.marginPct.toFixed(1)+' %',tone(r.s4OK)]]);
 }
 return svg+'</svg>';
}
