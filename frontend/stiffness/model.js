function validStiffnessCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateStiffness(s){
 const roll=Math.max(10,s.suspRollK);
 const stiffRatio=s.chassisKt/roll;
 const effRollK=1/(1/roll+1/Math.max(10,s.chassisKt));
 const lossPct=(1-effRollK/roll)*100;
 const s0OK=stiffRatio>=5;

 const goodmanSum=s.sigmaAmpMPa/Math.max(1,s.seMPa)+s.sigmaMeanMPa/Math.max(1,s.suHazMPa);
 const sfGoodman=1/Math.max(.01,goodmanSum);
 const sfYield=s.syHazMPa/Math.max(1,s.sigmaMeanMPa+s.sigmaAmpMPa);
 const s1OK=sfGoodman>=1.5&&sfYield>=1.2;

 const modalRatio=s.firstModalHz/Math.max(1,s.wheelHopHz);
 const s2OK=modalRatio>=2.2;
 const specKt=s.chassisKt/Math.max(10,s.chassisMassKg);
 const s3OK=s.triangulatedPct>=100&&s.chassisMassKg<=38;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {stiffRatio,effRollK,lossPct,goodmanSum,sfGoodman,sfYield,modalRatio,specKt,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
