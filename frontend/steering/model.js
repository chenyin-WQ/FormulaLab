function validSteeringCode(v){
 return typeof v==='string' && /^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateSteering(s){
 const wbOk=s.wheelbaseMm>=1525;
 const outerRad=s.outerDeg*Math.PI/180;
 const turnCenterR=s.wheelbaseMm/Math.max(.05,Math.tan(outerRad))-s.trackFrontMm/2;
 const idealInnerDeg=Math.atan(s.wheelbaseMm/Math.max(200,turnCenterR-s.trackFrontMm/2))*180/Math.PI;
 const innerDeg=s.outerDeg+(idealInnerDeg-s.outerDeg)*s.ackermannPct/100;
 const turnRadiusM=Math.hypot(s.wheelbaseMm,turnCenterR+s.trackFrontMm/2)/1000;
 const s0OK=wbOk && turnRadiusM<=5.5 && s.ackermannPct>=0 && s.ackermannPct<=110;

 const mechTrailMm=s.tireRadiusMm*Math.tan(s.casterDeg*Math.PI/180);
 const kpiOk=s.kpiDeg>=4 && s.kpiDeg<=14;
 const scrubOk=Math.abs(s.scrubMm)<=25,trailOk=mechTrailMm>=8 && mechTrailMm<=38;
 const s1OK=kpiOk && scrubOk && trailOk;

 const totalTrailM=(mechTrailMm+Math.abs(s.scrubMm)*.5)/1000;
 const kpTorqueNm=s.fyFrontN*totalTrailM;
 const rackForceN=kpTorqueNm*1000/Math.max(20,s.steeringArmMm);
 const handTorqueNm=rackForceN*s.rackRatioMmPerRad/1000;
 const handForceN=handTorqueNm*1000/Math.max(80,s.wheelRadMm);
 const playOk=s.freePlayDeg<=7,stopOk=!!s.mechStopOk,effortOk=handForceN<=85;
 const s2OK=playOk && stopOk && effortOk;

 const bumpTotalDeg=Math.abs(s.bumpToeDegPer25)*2;
 const s3OK=Math.abs(s.bumpToeDegPer25)<=.35 && s.jounceMm>=25;
 const allPass=s0OK && s1OK && s2OK && s3OK;
 return {wbOk,outerRad,turnCenterR,idealInnerDeg,innerDeg,turnRadiusM,
  mechTrailMm,kpiOk,scrubOk,trailOk,totalTrailM,kpTorqueNm,rackForceN,
  handTorqueNm,handForceN,playOk,stopOk,effortOk,bumpTotalDeg,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
