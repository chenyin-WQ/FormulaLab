function validWeightCode(v){
 return typeof v==='string' && /^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateWeight(s,preset){
 const targetDryKg=preset.targetDryKg;
 const dryKg=s.chassisKg+s.powerKg+s.suspKg+s.aeroKg+s.elecKg+s.bodyKg;
 const wetWithDriverKg=dryKg+s.driverKg,marginKg=targetDryKg-dryKg;
 const s0OK=dryKg<=targetDryKg;

 const cgFromFrontMm=s.wheelbaseMm*(1-s.frontPct/100);
 const s1OK=s.frontPct>=44 && s.frontPct<=52 && s.cgHeightMm<=320;

 const minTrackMm=Math.min(s.trackFrontMm,s.trackRearMm);
 const tiltDeg=Math.atan((minTrackMm/2)/Math.max(50,s.cgHeightMm))*180/Math.PI;
 const tiltMarginDeg=tiltDeg-60;
 const s2OK=tiltDeg>=60 && minTrackMm>=Math.max(s.trackFrontMm,s.trackRearMm)*.75 && s.wheelbaseMm>=1525;

 const cornerTotalKg=s.flKg+s.frKg+s.rlKg+s.rrKg;
 const crossPct=(s.frKg+s.rlKg)/Math.max(1,cornerTotalKg)*100;
 const leftKg=s.flKg+s.rlKg,rightKg=s.frKg+s.rrKg;
 const lrDiffPct=Math.abs(leftKg-rightKg)/Math.max(1,cornerTotalKg)*100;
 const s3OK=crossPct>=49 && crossPct<=51 && lrDiffPct<=2;
 const allPass=s0OK && s1OK && s2OK && s3OK;
 return {targetDryKg,dryKg,wetWithDriverKg,marginKg,cgFromFrontMm,minTrackMm,tiltDeg,tiltMarginDeg,
  cornerTotalKg,crossPct,leftKg,rightKg,lrDiffPct,s0OK,s1OK,s2OK,s3OK,allPass,
  stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
