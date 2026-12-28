function drawAeroView(s,r,step){
 const state=r.stages[step]?'ok':'bad';
 const label=(x,y,value,color='ink',anchor='middle')=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:var(--${color})">${value}</text>`;
 const path=(d,color='ink',width=2,fill='none',dash='none')=>
  `<path d="${d}" stroke="var(--${color})" stroke-width="${width}" fill="${fill==='none'?fill:'var(--'+fill+')'}" stroke-dasharray="${dash}"/>`;
 const dot=(x,y,radius,color)=>`<circle cx="${x}" cy="${y}" r="${radius}" fill="var(--${color})"/>`;
 const bar=(x,y,w,h,color)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="var(--${color})"/>`;
 let art='';
 if(step===0){
  const front=198-s.frontOverhang*.2,rear=742+s.rearOverhang*.2;
  const fy=288-s.frontHeight*.17,ry=288-s.rearHeight*.17;
  const gap=198-s.tireClearance*.2;
  art=label(110,51,'前≤700',state)+label(315,51,'前高≤500',state)
   +label(545,51,'后高≤1200',state)+label(755,51,'后≤250',state)
   +path('M24 288H836','sub')
   +path('M58 288V203H542V84H792V288Z',state,3,'none','9 7')
   +path('M158 250L331 209L416 197L442 226H518L551 163L644 204L726 220V267H300Z','ink',3,'line')
   +path('M495 219L527 125Q535 110 545 125L574 195M536 122L654 217','ink',6)
   +path('M309 251L414 217L455 251H582L643 219','act',5)
   +path(`M${front} 278V${fy}L${gap} ${fy+12}V278Z M${rear-103} ${ry}H${rear}V${ry+38}L${rear-103} ${ry+17}Z`,state,3,'bg')
   +path(`M${front+6} 263L${gap-5} 249M${rear-76} ${ry+21}L665 218`,state,5);
  for(const x of [248,692]){
   art+=dot(x,238,50,'ink')+dot(x,238,32,'card')+dot(x,238,24,'line')+dot(x,238,10,'sub');
  }
  art+=path('M183 286V176H313V286M183 176L157 144H70',r.s0Checks[4]?'sub':'bad',2,'none','5 4')
   +label(147,129,'75 mm 车轮排除区',r.s0Checks[4]?'sub':'bad')
   +label(430,329,'T9.3.1  外包络   /   T2.1.1  轮胎净距','sub');
 }else if(step===1){
  art=label(212,51,`${s.elements} 片翼 · ${s.aoaDeg}° · ${r.stalled?'气流分离':'附着流'}`,state)
   +path('M425 28V332','line')+label(512,51,'下压力系数 C_L')+label(721,51,'15° 失速点','bad');
  for(let i=-3;i<=3;i++){
   const y=190+i*32;
   const bend=y+(i<=0?-43:43);
   art+=path(`M24 ${y}C110 ${y} 120 ${bend} 220 ${bend}`+
    (r.stalled?`q35 -24 60 8t60 -7t60 3`:`C298 ${bend} 331 ${y-15} 400 ${y-18}`),
    r.stalled?'bad':'sub',2,'none',r.stalled?'10 7':'none');
  }
  art+=`<g transform="rotate(${-s.aoaDeg} 210 190)">`;
  for(let i=0;i<s.elements;i++){
   art+=`<g transform="translate(${[64,230,301][i]} ${[200,192,182][i]}) scale(${[1,.43,.35][i]})">`
    +path('M0 0C0 -22 60 -13 167 -9C90 3 0 39 0 0Z','ink',3,'act')+'</g>';
  }
  const x=a=>485+15*a,y=a=>285-52*r.liftCurve(a);
  art+='</g>';
  for(let cl=0;cl<=3;cl++){
   const row=285-52*cl;
   art+=label(460,row+6,cl,'sub')+path(`M485 ${row}H815`,'line',1);
  }
  art+=path('M485 76V285H821','sub')+path('M710 76V285','bad',2,'none','6 5')
   +path(Array.from({length:89},(_,i)=>`${i?'L':'M'}${x(i/4)} ${y(i/4)}`).join(''),'act',4)
   +dot(x(s.aoaDeg),y(s.aoaDeg),10,'ink')+dot(x(s.aoaDeg),y(s.aoaDeg),6,state)
   +label(485,324,'0°')+label(647,324,'攻角 AoA')+label(815,324,'22°');
 }else if(step===2){
  const x=p=>90+6.8*p,cg=x(s.cgFrontPct),cop=x(r.copFrontPct);
  art=label(100,50,'车尾')+label(320,50,`CG  ${s.cgFrontPct}%`,'act')
   +label(547,50,`CoP  ${r.copFrontPct.toFixed(1)}%`,state)+label(760,50,'车头')
   +path('M118 142L224 92H455L560 120L730 134V150L560 164L455 192H224Z','sub',3,'bg')
   +path('M94 142H764','sub',2,'none','7 6')+bar(85,77,32,130,'sub')+bar(730,72,28,140,'sub');
  for(const axle of [185,608]){
   art+=path(`M${axle+38} 106V178`,'ink',5)+bar(axle,72,76,32,'ink')+bar(axle,180,76,32,'ink');
  }
  art+=bar(90,251,680,12,'line')+bar(cg-81.6,247,108.8,20,'ok')
   +path(`M${cg} 113V274`,'act',3,'none','5 4')+dot(cg,113,11,'act')
   +path(`M${cop} 171V280m-10 -109l10 -11 10 11 -10 11Z`,state,3,state)
   +label(90,315,'0%')+label(430,315,`前轴占比 · 稳定区 ${s.cgFrontPct-12}% – ${s.cgFrontPct+4}%`,'ok')+label(770,315,'100%');
 }else if(step===3){
  const scale=490/Math.max(r.gBase,r.gAero);
  for(const [i,g] of [r.gBase,r.gAero].entries()){
   const y=46+i*67;
   art+=label(104,y+22,i?'加装空套 g':'机械基线 g')+bar(193,y,490,28,'line')
    +bar(193,y,g*scale,28,i?state:'sub')+label(764,y+22,g.toFixed(3)+' g');
  }
  art+=label(430,199,`净收益  ${r.gGain>=0?'+':''}${r.gGain.toFixed(3)} g`,state)
   +path('M46 229H814M300 249V326M560 249V326','line');
  for(const [i,name] of ['下压力 Fz','阻力 Fd','阻损功率'].entries()){
   const value=[r.fzN.toFixed(1)+' N',r.fdN.toFixed(1)+' N',r.dragKw.toFixed(2)+' kW'][i];
   art+=label(170+i*260,272,name,'sub')+label(170+i*260,315,value,'act');
  }
 }else{
  const tip=130+s.deflMm*5;
  art=label(146,52,'支架固定端')+label(686,52,'200 N 静载','act')
   +label(412,52,'挠度放大示意','sub')
   +bar(119,79,33,136,'ink')+path('M152 130H782','sub',2,'none','8 6')
   +path(`M152 130C355 130 515 ${130+s.deflMm*2} 686 ${tip}`,state,12)
   +path(`M686 68V${tip-10}m-11 -16l11 16 11 -16`,'act',5)
   +path(`M748 130V${tip}m-10 0h20M738 130h20`,state,3)
   +bar(110,259,640,17,'line')+bar(110,259,s.deflMm*40,17,state)
   +path('M510 241V288','bad',4)+label(199,321,`挠度 ${s.deflMm.toFixed(1)} mm`,state)
   +label(510,321,'限值 10.0 mm','bad')+label(750,321,'16 mm','sub');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${aeroSteps[step]}" stroke-linejoin="round" stroke-linecap="round">${art}</svg>`;
}
