function validBrakeCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluateBrake(s){
 const G=9.81,OP_PEDAL_N=400,AMBIENT_C=30;
 const wf=s.massKg*G*(s.frontStaticPct/100+s.decelG*s.cgMm/s.wbMm);
 const wr=s.massKg*G-wf,idealBeta=wf/(s.massKg*G)*100;
 const s0Checks=[s.biasPct>=idealBeta,s.biasPct<=idealBeta+14];

 const fBar=OP_PEDAL_N*s.pedalRatio;
 const fFrontMc=fBar*s.biasPct/100,fRearMc=fBar*(1-s.biasPct/100);
 const areaMcF=Math.PI*(s.mcFrontMm/2)**2,areaMcR=Math.PI*(s.mcRearMm/2)**2;
 const pFrontMPa=fFrontMc/areaMcF,pRearMPa=fRearMc/areaMcR;
 const s1Checks=[pFrontMPa<=12,pRearMPa<=12,s.pedalStructRatedN>=2000,s.pedalRatio>=3.5&&s.pedalRatio<=7];

 const areaPiston=Math.PI*(s.calDiaMm/2)**2;
 const tBrakeF=pFrontMPa*s.calPistonsF*areaPiston*s.padMu*s.discEffRadiusMm/1000;
 const tBrakeR=pRearMPa*s.calPistonsR*areaPiston*s.padMu*s.discEffRadiusMm/1000;
 const tLockF=wf/2*s.tireMu*s.tireRadiusMm/1000,tLockR=wr/2*s.tireMu*s.tireRadiusMm/1000;
 const fLockFrontN=OP_PEDAL_N*tLockF/Math.max(0.01,tBrakeF);
 const fLockRearN=OP_PEDAL_N*tLockR/Math.max(0.01,tBrakeR);
 const s2Checks=[fLockFrontN<=fLockRearN,fLockRearN<=450];

 const cp=(brakeMaterials[s.discMat]||brakeMaterials.ss420)[1];
 const eStopJ=0.5*s.massKg*(80/3.6)**2,eFrontDiscJ=eStopJ*(s.biasPct/100)/2;
 const tempRiseAt=n=>AMBIENT_C+eFrontDiscJ*n*(1-s.coolEff)/(s.discMassKg*cp);
 const tDiscC=tempRiseAt(s.stops),s3Checks=[tDiscC<=550];
 const s4Checks=[!!s.chkLockup,!!s.chkBspd];
 const stages=[s0Checks,s1Checks,s2Checks,s3Checks,s4Checks].map(checks=>checks.every(Boolean));
 return {wf,wr,idealBeta,fBar,fFrontMc,fRearMc,areaMcF,areaMcR,pFrontMPa,pRearMPa,
  areaPiston,tBrakeF,tBrakeR,tLockF,tLockR,fLockFrontN,fLockRearN,cp,eStopJ,eFrontDiscJ,
  tempRiseAt,tDiscC,s0Checks,s1Checks,s2Checks,s3Checks,s4Checks,stages};
}
