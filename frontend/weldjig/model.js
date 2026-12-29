function validWeldjigCode(v){
 return typeof v==='string' && /^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_][\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{0,47}$/.test(v);
}

function evaluateWeldjig(s,preset){
 const heat=s.currentA*s.voltageV*0.65/(1000*s.speed);
 const {heatLimit,tempLimit}=preset;
 const stages=[
  s.gapMm>=0 && s.gapMm<=0.50 && s.coveragePct>=85 && s.coveragePct<=100,
  s.flatness>=0 && s.flatness<=0.50 && s.clampN>0 && s.tacks>=4 && s.tacks%2===0,
  heat>0 && heat<=heatLimit+1e-12 && s.interpassC<=tempLimit,
  Math.abs(s.offsetMm)<=1 && Math.abs(s.diagonalMm)<=2
 ];
 // 第五关表示具备签核条件，人员身份在实际写入前另行校验。
 stages.push(stages.every(Boolean));
 return {heat,heatLimit,tempLimit,stages};
}
