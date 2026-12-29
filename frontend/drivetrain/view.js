function drawDrivetrainView(s,r,step){
 const ink='var(--ink)',muted='var(--sub)',accent='var(--act)',card='var(--card)';
 const color=pass=>pass?'var(--good)':'var(--bad)';
 const label=(x,y,value,fill=ink)=>`<text x="${x}" y="${y}" text-anchor="middle" style="fill:${fill}">${value}</text>`;
 const rect=(x,y,w,h,fill,rx=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
 const gauge=(y,value,target,pass)=>{
  const scale=350/Math.max(target*1.5,value);
  return rect(460,y,350,18,'var(--line)')+rect(460,y,value*scale,18,color(pass))
   +rect(458+target*scale,y-7,4,32,ink,1);
 };
 let body='';
 if(step===0){
  const bore=103*Math.min(s.innerDMm,s.outerDMm-2)/s.outerDMm;
  body=label(210,53,`外径 Ø${s.outerDMm} mm`)+`
   <defs><radialGradient id="stress"><stop stop-color="${card}"/><stop offset="1" stop-color="${color(r.s0OK)}"/></radialGradient></defs>
   <circle cx="210" cy="182" r="103" fill="url(#stress)" stroke="${ink}" stroke-width="2"/>
   <circle cx="210" cy="182" r="${bore}" fill="${card}" stroke="${ink}" stroke-width="2"/>
   <path d="M80 182H340 M210 64V300" stroke="${muted}" stroke-dasharray="12 5 3 5"/>`
   +label(210,326,`内径 Ø${s.innerDMm} mm · ${bore?'空心':'实心'}`)
   +label(635,76,`轮端扭矩  ${s.torqueWheelNm} N·m`)
   +label(635,121,`表面剪应力  ${r.tauMPa.toFixed(1)} MPa`)
   +label(635,161,`许用剪应力  ${s.allowShearMPa} MPa`,muted)
   +gauge(218,r.sfTorsion,1.5,r.s0OK)
   +label(635,286,`SF ${r.sfTorsion.toFixed(2)}  /  目标 ≥ 1.5`,color(r.s0OK));
 }else if(step===1){
  const amp=Math.min(85,65/r.whirlMargin);
  const wave=dir=>Array.from({length:41},(_,i)=>`${42+9*i},${180+dir*amp*Math.sin(Math.PI*i/40)}`).join(' ');
  body=label(222,57,`跨距 ${s.lengthMm} mm · 一阶涡动示意`)
   +rect(42,167,360,26,'var(--line)')+rect(32,146,20,68,muted)+rect(392,146,20,68,muted)
   +`<polygon points="${wave(1)} ${wave(-1).split(' ').reverse().join(' ')}" fill="${accent}" fill-opacity=".12" stroke="${accent}" stroke-width="3"/>`
   +label(222,311,`最高转速  ${s.maxRpm} rpm`)
   +label(635,57,`临界转速  ${Math.round(r.critRpm)} rpm`)
   +gauge(88,r.critRpm,2*s.maxRpm,r.whirlMargin>=2)
   +label(635,148,`裕量 ${r.whirlMargin.toFixed(2)}×  /  ≥ 2.0×`,color(r.whirlMargin>=2))
   +label(635,211,'半轴扭角')+gauge(241,r.twistDeg,4.5,r.twistDeg<=4.5)
   +label(635,305,`${r.twistDeg.toFixed(3)}°  /  ≤ 4.5°`,color(r.twistDeg<=4.5));
 }else if(step===2){
  const w=384*s.innerWheelTractionNm/(s.innerWheelTractionNm+r.maxBiasNm);
  function ramp(x,angle,heading){
   const a=angle*Math.PI/180;
   return `<path d="M${x} 213h120 M${x} 213l${120*Math.cos(a)} ${-120*Math.sin(a)}" stroke="${accent}" stroke-width="5" fill="none"/>
    <path d="M${x+44} 213 A44 44 0 0 0 ${x+44*Math.cos(a)} ${213-44*Math.sin(a)}" stroke="${muted}" fill="none"/>`
    +label(x+60,259,heading+' '+angle+'°');
  }
  body=label(230,57,'弯中扭矩分配 / N·m')+label(128,108,'内侧轮 '+s.innerWheelTractionNm)
   +label(332,108,'外侧轮 '+r.maxBiasNm)+rect(38,133,w,42,muted)+rect(38+w,133,384-w,42,accent)
   +`<path d="M${38+w} 184l-15 28h30Z" fill="${accent}"/>`
   +label(230,254,`预紧锁止 ${r.lockPct.toFixed(1)}%`)+label(230,302,`预紧扭矩 ${s.lsdPreloadNm} N·m`,muted)
   +label(640,57,'压力环坡角')+ramp(478,s.rampAccelDeg,'加速')+ramp(676,s.rampDecelDeg,'减速');
 }else if(step===3){
  const wheel=x=>`<circle cx="${x}" cy="180" r="58" stroke="${muted}" stroke-width="13" stroke-dasharray="10 8" fill="var(--bg)"/>
   <circle cx="${x}" cy="180" r="20" fill="${card}" stroke="${muted}" stroke-width="6"/>`;
  body=label(240,56,'链轮与防护边界示意')+wheel(126)+wheel(354)
   +`<rect x="60" y="114" width="360" height="132" rx="66" fill="none" stroke="${ink}" stroke-width="6" stroke-dasharray="${s.chainPitchMm-3} 3"/>
    <rect x="38" y="92" width="404" height="176" rx="88" fill="none" stroke="${color(r.s3OK)}" stroke-width="${4*s.guardThickMm}" pathLength="100" stroke-dasharray="${s.guardCoveragePct} 100"/>`
   +label(240,318,`节距 ${s.chainPitchMm} mm`)+label(646,93,`防护覆盖 ${s.guardCoveragePct}% / 100%`)
   +rect(486,146,320,60,'var(--bg)',30)+label(646,183,`${s.guardMat==='steel'?'钢':'铝'} ≥ ${r.minGuardMm.toFixed(1)} mm`)
   +label(646,266,`实际厚度 ${s.guardThickMm.toFixed(1)} mm`,color(s.guardThickMm>=r.minGuardMm));
 }else{
  body=label(430,73,'传动系统签核  /  DRIVETRAIN')
   +['扭转','临界','LSD','防护','签核'].map((name,i)=>{
    const x=118+i*156,ok=r.stages[i];
    return (ok?rect(x-64,141,128,64,color(true),32)
     :`<rect x="${x-64}" y="141" width="128" height="64" rx="32" fill="${card}" stroke="${muted}" stroke-dasharray="6 4"/>`)
     +label(x,180,name,ok?card:muted)+label(x,247,ok?'通过':'待复核',ok?color(true):muted);
   }).join('')+label(430,314,r.allPass?'校核通过 · 请核对签核信息':'请先处理未通过的项目');
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${drivetrainSteps[step]}">${body}</svg>`;
}
