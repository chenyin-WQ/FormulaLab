function validPitopsCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluatePitops(s){
 const swapTotalS=s.killStopS+s.egressS+s.seatPedalS+s.enterBeltS+s.judgeCheckS+s.restartS;
 const s0OK=swapTotalS<=180;
 const pressureOK=s.wetColdKpa>=80&&s.wetColdKpa<=105;
 const grooveOK=s.wetGrooveMm>=2.4,torqueOK=s.torqueCheckS<=120;
 const s1OK=s.wetWheelCount>=4&&grooveOK&&pressureOK&&torqueOK;
 const weightedReadyPct=s.tierAPct*0.55+s.tierBPct*0.30+s.tierCPct*0.15;
 const s2OK=s.tierAPct>=100&&s.tierBPct>=80;
 const gridChecks=[!!s.chkMasterOff,!!s.chkTirePress,!!s.chkNutLock,!!s.chkFluids,!!s.chkHarness,!!s.chkBriefing];
 const gridCount=gridChecks.filter(Boolean).length;
 const s3OK=gridCount===6;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {swapTotalS,pressureOK,grooveOK,torqueOK,weightedReadyPct,gridChecks,gridCount,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
