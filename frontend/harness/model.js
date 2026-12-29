function validHarnessCode(v){
 return typeof v==='string' && /^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateHarness(s,preset){
 const derate=s.ambientC<=30?1:Math.max(.55,1-(s.ambientC-30)*.008);
 const allowAmpA=s.wireAmpacityA*derate;
 const loadRatioPct=s.currentA/Math.max(1,allowAmpA)*100;
 const s0OK=s.currentA<=allowAmpA;
 const rhoCu=.0175*(1+.00393*(s.ambientC-20));
 const loopResOhm=rhoCu*2*s.wireLengthM/Math.max(.2,s.wireAreaMm2);
 const dropV=s.currentA*loopResOhm;
 const dropPct=dropV/Math.max(1,s.voltageV)*100;
 const lossW=dropV*s.currentA;
 const s1OK=dropPct<=preset.maxDropPct;
 const minFuseA=s.currentA/.85;
 const s2OK=s.fuseRatingA>=minFuseA && s.fuseRatingA<=allowAmpA;
 const minBendMm=6*s.wireOdMm;
 const s3OK=s.bendRadiusMm>=minBendMm && s.zipSpacingMm<=200;
 const allPass=s0OK && s1OK && s2OK && s3OK;
 return {derate,allowAmpA,loadRatioPct,rhoCu,loopResOhm,dropV,dropPct,lossW,minFuseA,minBendMm,
  maxDropPct:preset.maxDropPct,s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
