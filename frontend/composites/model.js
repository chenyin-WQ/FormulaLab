function validCompCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateComp(s,eiTarget){
 const tf=s.pliesPerSide*s.plyMm;
 const ei=s.efGpa*1000*s.widthMm*tf*(s.coreMm+tf)**2/2;
 const eiRatio=ei/eiTarget;
 const symOk=!!compLayups[s.symLayup]?.[1];
 const tauMpa=s.loadN/(2*s.widthMm*(s.coreMm+tf));
 const resinMassG=s.dryFabricG*((100-s.vfPct)/s.vfPct)*(1.15/1.75);
 const s0Checks=[ei>=eiTarget],s1Checks=[symOk],s2Checks=[tauMpa<=s.coreTauMpa];
 const s3Checks=[s.vfPct>=45&&s.vfPct<=62,s.vacKpa>=85];
 const s4Checks=[!!s.chkBend,!!s.chkInsert];
 const stages=[s0Checks,s1Checks,s2Checks,s3Checks,s4Checks].map(checks=>checks.every(Boolean));
 return {tf,ei,eiRatio,symOk,tauMpa,resinMassG,s0Checks,s1Checks,s2Checks,s3Checks,s4Checks,stages};
}
