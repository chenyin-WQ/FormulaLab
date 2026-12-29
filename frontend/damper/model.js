function validDamperCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateDamper(s){
 const kNm=s.wheelRateNmm*1000, mass=Math.max(10,s.cornerMassKg);
 const rideHz=(1/(2*Math.PI))*Math.sqrt(kNm/mass);
 const cCrit=2*Math.sqrt(kNm*mass);
 const s0OK=rideHz>=2 && rideHz<=4.8;
 const zetaBump=s.cLowBump/Math.max(100,cCrit);
 const zetaReb=s.cLowReb/Math.max(100,cCrit);
 const s1OK=zetaBump>=.45 && zetaBump<=.85 && zetaReb>=.65 && zetaReb<=1.15;
 const brRatio=s.cLowBump/Math.max(100,s.cLowReb);
 const s2OK=brRatio>=.55 && brRatio<=.78;
 const fKneeBump=s.cLowBump*(s.vKneeMms/1000);
 const cHighBump=s.cLowBump*s.hsSlopeRatio;
 const s3OK=s.vKneeMms>=40 && s.vKneeMms<=80 && s.hsSlopeRatio>=.20 && s.hsSlopeRatio<=.45;
 const allPass=s0OK && s1OK && s2OK && s3OK;
 return {kNm,rideHz,cCrit,zetaBump,zetaReb,brRatio,fKneeBump,cHighBump,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
