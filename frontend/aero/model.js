function validAeroCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateAero(s){
 const RHO=1.225,G=9.81,STALL_DEG=15;
 const s0Checks=[s.frontOverhang<=700,s.frontHeight<=500,s.rearOverhang<=250,s.rearHeight<=1200,s.tireClearance>=75];

 const endBonus=1+Math.min(.20,Math.max(0,s.endplateMm-150)/1000);
 const elemMax=1+(s.elements-1)*.45;
 function liftCurve(a){
  const loss=Math.min(.55,Math.max(0,a-STALL_DEG)*.14);
  return (.35+.085*Math.min(a,STALL_DEG))*(1-loss)*elemMax*endBonus;
 }
 function dragCurve(a,cl){
  return (.18+.05*(s.elements-1))+.09*cl*cl/elemMax+Math.max(0,a-STALL_DEG)*.16;
 }
 const cl=liftCurve(s.aoaDeg),cd=dragCurve(s.aoaDeg,cl),ld=cl/cd,stalled=s.aoaDeg>STALL_DEG;
 const s1Checks=[!stalled,ld>=2.5];

 const aF=s.areaFront*1.10,aD=s.areaDiff*.85,aR=s.areaRear,aSum=aF+aD+aR;
 const copFrontPct=(aF*.88+aD*.42+aR*.08)/aSum*100;
 const copBias=copFrontPct-s.cgFrontPct;
 const s2Checks=[copBias>=-12&&copBias<=4];

 const vMs=s.speedKmh/3.6,q=.5*RHO*vMs*vMs,areaTotal=s.areaFront+s.areaRear+s.areaDiff;
 const fzN=q*cl*areaTotal,fdN=q*cd*areaTotal,dragKw=fdN*vMs/1000;
 const gBase=s.baseMu,gAero=s.baseMu*(s.carMassKg*G+fzN)/((s.carMassKg+s.aeroMassKg)*G);
 const gGain=gAero-gBase,s3Checks=[gGain>=.05];
 const s4Checks=[s.deflMm<=10];
 const stages=[s0Checks,s1Checks,s2Checks,s3Checks,s4Checks].map(checks=>checks.every(Boolean));
 const [s0OK,s1OK,s2OK,s3OK,s4OK]=stages;
 return {endBonus,elemMax,liftCurve,dragCurve,cl,cd,ld,stalled,aF,aD,aR,aSum,copFrontPct,copBias,
  vMs,q,areaTotal,fzN,fdN,dragKw,gBase,gAero,gGain,s0Checks,s1Checks,s2Checks,s3Checks,s4Checks,
  s0OK,s1OK,s2OK,s3OK,s4OK,stages};
}
