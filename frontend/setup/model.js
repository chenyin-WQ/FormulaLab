function validSetupCode(v){
 return typeof v==='string' && /^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateSetup(s){
 const minRhMm=Math.min(s.rhFrontMm,s.rhRearMm);
 const rakeDeg=Math.atan((s.rhRearMm-s.rhFrontMm)/Math.max(500,s.wheelbaseMm))*180/Math.PI;
 const s0OK=minRhMm>=30 && rakeDeg>=-0.5 && rakeDeg<=2;
 // Remove binary rounding noise at inclusive slider limits.
 const angle=v=>Number(v.toFixed(10));
 const camFrontAvg=angle((s.camFL+s.camFR)/2), camRearAvg=angle((s.camRL+s.camRR)/2);
 const s1OK=camFrontAvg>=-3.5 && camFrontAvg<=-0.8 && camRearAvg>=-3 && camRearAvg<=-0.5;
 const toeFrontSum=angle(s.toeFL+s.toeFR), toeRearSum=angle(s.toeRL+s.toeRR);
 const s2OK=toeFrontSum>=-0.6 && toeFrontSum<=0.4 && toeRearSum>=0 && toeRearSum<=0.8;
 const diff=(a,b)=>angle(Math.abs(a-b));
 const camFrontDiff=diff(s.camFL,s.camFR), camRearDiff=diff(s.camRL,s.camRR);
 const toeFrontDiff=diff(s.toeFL,s.toeFR), toeRearDiff=diff(s.toeRL,s.toeRR);
 const maxSymDiff=Math.max(camFrontDiff,camRearDiff,toeFrontDiff,toeRearDiff);
 const s3OK=maxSymDiff<=0.3 && s.tireTempDeltaC<=15;
 const allPass=s0OK && s1OK && s2OK && s3OK;
 return {minRhMm,rakeDeg,camFrontAvg,camRearAvg,toeFrontSum,toeRearSum,
  camFrontDiff,camRearDiff,toeFrontDiff,toeRearDiff,maxSymDiff,s0OK,s1OK,s2OK,s3OK,allPass,
  stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
