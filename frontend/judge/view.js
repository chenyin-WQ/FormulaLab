function drawJudgeView(r,step){
 const ink='var(--ink)',act='var(--act)',good='var(--good)',bad='var(--bad)',line='var(--line)';
 const label=(x,y,t,c=ink)=>`<g fill="${c}"><text x="${x}" y="${y}" text-anchor="middle">${t}</text></g>`;
 const bar=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 let plot='';
 if(step===0){
  const point=(i,v)=>{
   const a=i*Math.PI/3;
   return [250+v*5*Math.sin(a),175-v*5*Math.cos(a)];
  };
  const ring=(values,color,dash='none',fill='none')=>
   `<polygon points="${values.map((v,i)=>point(i,v)).join(' ')}" stroke="${color}" stroke-width="2" stroke-dasharray="${dash}" fill="${fill}" fill-opacity=".12"/>`;
  for(let v=5;v<=25;v+=5) plot+=ring(Array(6).fill(v),line);
  plot+=ring(r.scores,act,'none',act)+ring(Array(6).fill(r.target/6),ink,'6 5');
  r.scores.forEach((v,i)=>{
   const [x,y]=point(i,v),[tx,ty]=point(i,i%3?40:29);
   plot+=`<circle cx="${x}" cy="${y}" r="5" fill="${act}"/>`+label(tx,ty+6,judgeInputs[0][i][1]+' '+v);
  });
 }else if(step===1){
  r.chain.forEach((v,i)=>{
   const y=20+i*80,w=216-32*i;
   plot+=`<path d="M${250-w} ${y}h${2*w}l-28 68H${278-w}Z" fill="${act}" fill-opacity=".08" stroke="${act}"/>`;
   plot+=label(250,y+35,judgeInputs[1][i][1]+' · '+v+'%',!v&&i>=2?bad:ink);
   plot+=bar(250-(w-32)*v/100,y+49,2*(w-32)*v/100,6,act);
  });
 }else if(step===2){
  r.drill.forEach((v,i)=>{
   const y=64+i*100;
   plot+=label(250,y-14,`第 ${i+1} 问 · ${judgeInputs[2][i][1]} · ${v}/10`);
   plot+=bar(40,y,420,22,line)+bar(40,y,42*v,22,v<6?bad:good)+bar(291,y-5,2,32,ink);
  });
  plot+=label(250,326,'竖线为 6 分通过线');
 }else if(step===3){
  const scale=420/Math.max(15,r.time);
  let x=40;
  plot+=bar(x,76,420,48,line);
  r.minutes.forEach((v,i)=>{
   const c=[act,good,'var(--sub)',ink][i],w=v*scale;
   plot+=bar(x,76,w,48,c)+bar(68,163+i*42,18,18,c)+label(250,179+i*42,judgeInputs[3][i][1]+' · '+v+' min');
   x+=w;
  });
  plot+=bar(39+15*scale,66,2,68,bad)+label(250,46,`限时 15 min · 已分配 ${r.time} min`,r.time>15?bad:ink);
 }else{
  const values=[r.total+'/150 分',r.support+'%',Math.min(...r.drill)+'/10 分',r.time+' min',r.passed+'/5 关'];
  r.stages.forEach((ok,i)=>{
   const y=52+i*62,c=ok?good:bad;
   plot+=bar(23,y-20,5,24,c)+label(120,y,['六维总分','证据支撑率','最低追问分','总时长','签核准备度'][i])+label(295,y,values[i])+label(425,y,ok?'通过':'红线',c);
  });
 }
 return `<svg viewBox="0 0 500 350" role="img" aria-label="${judgeSteps[step]}">${plot}</svg>`;
}
