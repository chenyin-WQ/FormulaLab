function drawing(part,s,r,step){
 const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
 const line=(d,color='ink',width=2)=>`<path d="${d}" fill="none" stroke="var(--${color})" stroke-width="${width}"/>`;
 const mark=(i,d)=>line(d,r.checks[i]?'good':'bad',r.checks[i]?3:8);
 const plate=d=>`<path d="${d}" fill="url(#hatch)" fill-rule="evenodd" stroke="var(--ink)" stroke-width="3"/>`;
 let art='';
 if(step===3){
  const x=v=>320+7*v;
  art=line('M320 48V306','sub')+label(320,32,'零线 0 μm');
  function band(y,name,a,b,value,ok){
   return label(320,y-38,`${name}   ${a} ～ ${b} μm`)+
    line(`M${x(a)} ${y}H${x(b)}`,'act',32)+
    line(`M${x(value)} ${y-25}v50`,'card',10)+line(`M${x(value)} ${y-25}v50`,ok?'good':'bad',5)+
    label(320,y+54,`实测 ${value} μm · ${ok?'带内':'超差'}`);
  }
  art+=band(112,'孔 H7',0,part.T,s.hole,r.holeOK)+band(258,'轴 '+s.fit,r.lo,r.hi,s.shaft,r.shaftOK);
 }else if(step===4){
  art=label(320,39,`H7 公差宽度  ${part.T} μm`);
  for(const [y,res,name] of [[125,20,'游标卡尺'],[264,1,'内径比较仪']]){
   const count=part.T/res;
   art+=label(320,y-35,`${name}  ·  ${res} μm / 格`)+line(`M60 ${y}h520`,'sub');
   for(let j=0;j<=26;j++)art+=line(`M${60+j*20} ${y}v${j%5?12:21}`,'sub');
   art+=line(`M60 ${y-10}h${20*count}`,res>r.threshold?'bad':'good',10)+label(320,y+56,`覆盖 ${count} 格`);
  }
 }else if(part===parts.upright){
  const w=6*s.wall,rad=3*s.radius;
  const profile=`M160 114V${114-w}H${245-rad}q${rad} 0 ${rad} -${rad}V48H395V${114-w-rad}q0 ${rad} ${rad} ${rad}H480V114Z`;
  art=label(320,32,`轴系载荷  ${s.load} kN`)+plate(profile)+
   `<g transform="translate(0 360) scale(1 -1)">${plate(profile)}</g>`+
   line('M70 180H570','sub')+line('M320 114V245m-7 -12l7 12 7 -12M313 126l7 -12 7 12')+
   mark(0,`M172 114v-${w}`)+mark(1,`M395 ${114-w-rad}q0 ${rad} ${rad} ${rad}`)+
   mark(2,'M320 45v40m-9 -10l9 10 9 -10')+mark(3,'M245 312H395')+
   label(88,89,`壁厚 ${s.wall}`)+label(543,89,`R ${s.radius}`)+label(320,187,'Ø42 H7')+label(320,343,`端面平面度 ${s.flat} mm`);
 }else{
  const x=180+s.edge*14,g=s.gap*22,t=s.t*10;
  art=label(320,34,`V 槽 ${s.v} mm  ·  ${(s.v/s.t).toFixed(2)}t`)+
   plate(`M180 70H440Q510 70 510 145T440 220H180Z M${x-25} 145a25 25 0 1 0 50 0a25 25 0 1 0 -50 0`)+
   line('M180 54V236','sub')+mark(1,`M180 145H${x}m-25 0a25 25 0 1 0 50 0a25 25 0 1 0 -50 0`)+
   label(99,119,'折弯线')+label(99,157,`e ${s.edge}`)+label(448,153,'Ø8 H7')+
   plate(`M125 245h175v${t}H125Z M${300+g} 245H515v${t}H${300+g}Z`)+
   mark(2,`M300 245v${t}m${g} 0v-${t}`)+mark(3,'M195 48H445')+
   label(165,324,`板厚 ${s.t} mm`)+label(440,324,`焊口 ${s.gap} mm`);
 }
 return `<svg viewBox="0 0 640 360" role="img" aria-label="${['尺寸剖视','工艺检查','','孔轴偏差','分辨力对比'][step]}">
 <defs><pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse">${line('M0 10L10 0','act',1)}</pattern></defs>${art}</svg>`;
}
