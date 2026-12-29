function validIadCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateIad(s){
 const keJ=0.5*s.massKg*(s.speedMs**2);
 const dimOk=s.lenMm>=200&&s.widthMm>=200&&s.heightMm>=100;
 const keOk=keJ>=7350;
 const s0OK=dimOk&&keOk;

 const strokeM=(s.lenMm/1000)*s.crushEff;
 const avgG=(s.speedMs**2)/Math.max(0.02,2*9.81*strokeM);
 const peakG=avgG*s.peakFactor;
 const avgForceKN=s.massKg*avgG*9.81/1000;
 const dynOk=s.iaType==='composite'?!!s.dynTestConfirmed:true;
 const s1OK=avgG<=20&&peakG<=40&&dynOk;

 const minThickMm=s.aipMat==='steel'?1.5:4.0;
 const thickOk=s.aipThickMm>=minThickMm;
 const s2OK=thickOk;

 const boltsOk=s.boltCount>=8&&s.boltGrade>=8.8&&s.boltSpacingMm>=50;
 const defOk=s.plasticDefMm<=25,rearOk=s.rearClearMm>=50;
 const s3OK=boltsOk&&defOk&&rearOk;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {keJ,dimOk,keOk,strokeM,avgG,peakG,avgForceKN,dynOk,minThickMm,thickOk,
  boltsOk,defOk,rearOk,s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
