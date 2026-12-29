function validDrivetrainCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateDrivetrain(s){
 const inner=Math.min(s.innerDMm,s.outerDMm-2);
 const J=Math.PI/32*(Math.pow(s.outerDMm,4)-Math.pow(inner,4));
 const tauMPa=s.torqueWheelNm*1000*(s.outerDMm/2)/Math.max(1,J);
 const sfTorsion=s.allowShearMPa/Math.max(1,tauMPa);
 const s0OK=sfTorsion>=1.5;

 const G=79300,E=205000,rho=7850;
 const twistDeg=s.torqueWheelNm*1000*s.lengthMm/Math.max(1,G*J)*(180/Math.PI);
 const doM=s.outerDMm/1000,diM=inner/1000,lM=s.lengthMm/1000;
 const critRpm=Math.PI/(2*lM*lM)*Math.sqrt(E*1e6*(doM*doM+diM*diM)/(16*rho))*(60/(2*Math.PI));
 const whirlMargin=critRpm/Math.max(1,s.maxRpm);
 const s1OK=whirlMargin>=2&&twistDeg<=4.5;

 const lockCoeff=1/Math.max(.35,Math.tan(s.rampAccelDeg*Math.PI/180));
 const maxBiasNm=s.innerWheelTractionNm+s.lsdPreloadNm*2;
 const lockPct=Math.min(100,s.lsdPreloadNm/Math.max(10,s.torqueWheelNm*.25)*100);
 const s2OK=s.lsdPreloadNm>=20&&s.lsdPreloadNm<=90&&s.rampAccelDeg>=30&&s.rampAccelDeg<=65;

 const minGuardMm=s.guardMat==='steel'?2:3;
 const s3OK=s.guardThickMm>=minGuardMm&&s.guardCoveragePct>=100;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {J,tauMPa,sfTorsion,twistDeg,critRpm,whirlMargin,lockCoeff,maxBiasNm,lockPct,minGuardMm,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
