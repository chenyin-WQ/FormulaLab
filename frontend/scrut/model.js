function validScrutCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateScrut(s,mode){
 const totalKg=s.frontKg+s.rearKg,frontPct=s.frontKg/Math.max(1,totalKg)*100;
 const tiltDeg=Math.atan(s.trackMm/(2*Math.max(1,s.cgMm)))*180/Math.PI;
 const s0Checks=[s.egressS<=5,s.helmetMm>=50,s.rideMm>=30];
 const s1Checks=[!!s.leak45Ok,tiltDeg>=60];
 const s2Checks={
  cv:[s.noiseIdleDb<=103,s.noiseTestDb<=110],
  ev:[s.insulOhmPerV>=500,!!s.rainPass],
  av:[s.ebsMs<=200,s.ebsDecel>=10]
 }[mode];
 const s3Checks=[!!s.lock4,!!s.noPull,!!s.brakeLight,!!s.bspdOk];
 const stages=[s0Checks,s1Checks,s2Checks,s3Checks].map(checks=>checks.every(Boolean));
 const allPass=stages.every(Boolean);
 return {totalKg,frontPct,tiltDeg,s0Checks,s1Checks,s2Checks,s3Checks,allPass,stages:[...stages,allPass]};
}
