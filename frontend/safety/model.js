function validSafetyCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateSafety(s){
 const s0OK=s.sdcOpenNodes===0&&s.highSideSeries===1&&s.manualResetOnly===1;
 const imdThresholdKohm=(s.tsVoltageV*500)/1000;
 const imdOhmPerV=(s.imdMeasuredKohm*1000)/Math.max(60,s.tsVoltageV);
 const s1OK=s.imdMeasuredKohm>=imdThresholdKohm;
 const s2OK=s.bspdDelayMs>=500&&s.bspdDelayMs<=650&&s.bspdPowerKw>=5.0;
 const s3OK=s.dischargeSec<=5.0&&s.tsalHz>=2.0&&s.tsalHz<=5.0;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {imdThresholdKohm,imdOhmPerV,s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
