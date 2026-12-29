function validTelemetryCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateTelemetry(s){
 const totalDeltaS=s.s1DeltaS+s.s2DeltaS+s.s3DeltaS;
 const lapS=s.refLapS+totalDeltaS;
 const s0OK=totalDeltaS<=0.25;
 const fullLoadPct=s.throttlePct+s.brakePct;
 const s1OK=s.overlapPct<=6&&s.coastPct<=14;
 const ackermannDeg=(s.wheelbaseM/Math.max(4,s.cornerRadiusM))*(180/Math.PI);
 const kUsDegPerG=(s.steerDeg-ackermannDeg)/Math.max(0.2,s.latG);
 const balance=kUsDegPerG>2.2?'明显推头':kUsDegPerG< -0.5?'过度转向':'中性偏推（理想）';
 const s2OK=kUsDegPerG>=-0.5&&kUsDegPerG<=2.2;
 const s3OK=s.lowSpeedPct>=55&&s.lowSpeedPct<=82&&s.symDiffPct<=8;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {...s,totalDeltaS,lapS,fullLoadPct,ackermannDeg,kUsDegPerG,balance,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
