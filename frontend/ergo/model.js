function validErgoCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateErgo(s){
 const minHipMm=s.avActuator?865:915;
 const s0Checks=[s.hipToPedalMm>=minHipMm,s.helmetClearMm>=50,s.hoopInnerWMm>=380];
 const s0OK=s0Checks.every(Boolean);
 const lapOk=s.lapAngleDeg>=45&&s.lapAngleDeg<=65;
 const shOk=s.shoulderAngleDeg>=-20&&s.shoulderAngleDeg<=10;
 const gapOk=s.shoulderGapMm>=175&&s.shoulderGapMm<=235;
 const brOk=s.bracketAreaMm2>=60&&s.bracketThickMm>=1.6;
 const s1Checks=[lapOk,shOk,gapOk,brOk];
 const s1OK=s1Checks.every(Boolean);
 const s2Checks=[s.headrestThickMm>=40,s.helmetGapMm<=25,s.edgeMarginMm>=50,s.headrestAreaCm2>=235];
 const s2OK=s2Checks.every(Boolean);
 const reachOk=s.frontHoopToWheelMm<=250&&!!s.wheelBelowHoop;
 const sightOk=s.sightDownDeg>=12;
 const s3Checks=[reachOk,sightOk];
 const s3OK=s3Checks.every(Boolean);
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {...s,minHipMm,s0Checks,s1Checks,s2Checks,s3Checks,lapOk,shOk,gapOk,brOk,reachOk,sightOk,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
