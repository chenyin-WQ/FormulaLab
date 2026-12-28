function validWorkshopCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function boltProofMPa(grade){
 return grade>=12.9?970:grade>=10.9?830:grade>=8.8?600:310;
}
function stressAreaMm2(d,p){
 return Math.PI/4*Math.pow(d-0.9382*p,2);
}
function evaluateWorkshop(s){
 const As=stressAreaMm2(s.boltD,s.pitch),proofMPa=boltProofMPa(s.grade),proofKN=As*proofMPa/1000;
 const preloadKN=s.torqueNm/Math.max(0.01,s.nutFactor*s.boltD);
 const utilPct=preloadKN/Math.max(0.1,proofKN)*100;
 const gradeOk=s.grade>=8.8,utilOk=utilPct>=50&&utilPct<=90,lockOk=!!s.lockedVisually;
 const s0OK=gradeOk&&utilOk&&lockOk;

 const ldRatio=s.engageMm/Math.max(1,s.boltD),al=s.targetBase==='aluminum';
 const minLd=al?2:1,baseAllowMPa=al?180:280;
 const shearTauMPa=s.loadKN*1000/Math.max(1,0.58*Math.PI*(s.boltD-0.6495*s.pitch)*s.engageMm);
 const s1OK=ldRatio>=minLd&&shearTauMPa<=baseAllowMPa;

 const sumTol=s.tol1+s.tol2+s.tol3+s.tol4;
 const rssTol=Math.sqrt(s.tol1**2+s.tol2**2+s.tol3**2+s.tol4**2);
 const wcMin=s.nomGapMm-sumTol,wcMax=s.nomGapMm+sumTol;
 const rssMin=s.nomGapMm-rssTol,rssMax=s.nomGapMm+rssTol;
 const s2OK=wcMin>=0&&rssMin>=0.02;

 const throatMm=0.707*s.weldLegMm;
 const weldTauMPa=s.weldLoadKN*1000/Math.max(1,throatMm*s.weldLenMm);
 const l10h=1e6/Math.max(1,60*s.rpm)*Math.pow(s.dynCapKN/Math.max(0.05,s.eqLoadKN),3);
 const s3OK=weldTauMPa<=s.weldAllowMPa&&l10h>=s.targetHours;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {As,proofMPa,proofKN,preloadKN,utilPct,gradeOk,utilOk,lockOk,
  ldRatio,minLd,shearTauMPa,baseAllowMPa,sumTol,rssTol,wcMin,wcMax,rssMin,rssMax,
  throatMm,weldTauMPa,l10h,s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
