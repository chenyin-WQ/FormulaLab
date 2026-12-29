function validGearboxCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateGearbox(s,preset){
 const presetId=typeof preset==='string'?preset:preset?.id??s.presetId;
 const gears=presetId==='ev2speed'?[s.g1,s.g2]:[s.g1,s.g2,s.g3,s.g4,s.g5,s.g6];
 const drops=gears.slice(1).map((g,i)=>g/gears[i]);
 const minRpmRatio=Math.min(...drops),minDropRpm=s.redlineRpm*minRpmRatio;
 const s0OK=minRpmRatio>=0.68;
 const gearSpeedKmh=g=>s.redlineRpm/Math.max(0.5,g*s.finalDrive*s.primaryRatio)*2*Math.PI*s.tireRadiusM*60/1000;
 const speeds=gears.map(gearSpeedKmh),topSpeedKmh=speeds[speeds.length-1];
 const s1OK=topSpeedKmh>=105&&topSpeedKmh<=135;
 const s2OK=s.shiftsIn75m<=2&&s.est75mSpeedKmh>=95;
 const wheelForce1N=s.engineTorqueNm*s.g1*s.finalDrive*s.primaryRatio*0.92/Math.max(0.15,s.tireRadiusM);
 const tractionLimitN=s.rearWeightN*s.tireMu,tractionRatio=wheelForce1N/Math.max(100,tractionLimitN);
 const s3OK=tractionRatio>=0.70&&tractionRatio<=1.25;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {gears,drops,minRpmRatio,minDropRpm,speeds,topSpeedKmh,wheelForce1N,tractionLimitN,tractionRatio,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
