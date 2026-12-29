function validTireCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function tireMu(s,fz){
 return Math.max(0.65,s.mu0-s.loadSens*Math.max(0,fz-300));
}
function evaluateTire(s){
 const muEff=tireMu(s,s.fzN);
 const fyPeakN=s.fzN*muEff;
 const rimOk=s.rimMm>=203.2;
 const grooveOk=s.tireKind!=='wet'||s.grooveMm>=2.4;
 const noWarmerOk=!s.tireWarmerUsed;
 const s0OK=rimOk&&grooveOk&&noWarmerOk;

 const slipCurve=a=>fyPeakN*Math.sin(1.55*Math.atan((a/Math.max(2,s.peakSlipDeg))*Math.tan(Math.PI/3.1)));
 const fyAtSlipN=Math.abs(slipCurve(s.slipDeg));
 const slipRatioPct=fyAtSlipN/Math.max(1,fyPeakN)*100;
 const s1OK=s.slipDeg<=s.peakSlipDeg+2.5&&slipRatioPct>=82;

 const fResN=Math.hypot(s.fxReqN,s.fyReqN);
 const combUtilPct=fResN/Math.max(1,fyPeakN)*100;
 const s2OK=combUtilPct<=100;

 const camberThrustN=s.fzN*Math.abs(s.camberDeg)*0.035;
 const hotKpa=s.coldKpa+s.hotGainKpa;
 const pressOk=hotKpa>=s.targetHotMinKpa&&hotKpa<=s.targetHotMaxKpa;
 const camberOk=s.camberDeg>=-3.5&&s.camberDeg<=0;
 const s3OK=pressOk&&camberOk;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {...s,muEff,fyPeakN,rimOk,grooveOk,noWarmerOk,slipCurve,fyAtSlipN,slipRatioPct,
  fResN,combUtilPct,camberThrustN,hotKpa,pressOk,camberOk,s0OK,s1OK,s2OK,s3OK,
  allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
