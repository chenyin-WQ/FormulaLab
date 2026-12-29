function evaluateDyno(s,p){
 const power=s.torque*s.high/9549,windowRpm=s.high-s.low;
 const afr=s.lambda*14.7,margin=s.knock-s.spark,idleError=Math.abs(s.idle);
 const stages=[
  power<=p.maxPower && windowRpm>=3500,
  s.lambda>=.84 && s.lambda<=.92 && s.egt<=p.maxEgt,
  margin>=2,
  s.enrich>=8 && s.enrich<=22 && idleError<=150
 ];
 const allPass=stages.every(Boolean);
 stages.push(allPass);
 return {...s,power,windowRpm,afr,margin,idleError,stages,allPass};
}
function validDynoCode(v){
 return typeof v==='string' && /^[\u3400-\u9fffA-Za-z0-9_][\u3400-\u9fffA-Za-z0-9_.-]{0,47}$/.test(v);
}
