function validPtCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}

function evaluatePt(s,mode){
 const G=9.81,EFF=0.92,RHO=1.225,CDA=0.85,KRAD=11;
 const totalRatio=s.primaryRatio*s.finalRatio;
 const tireCircM=2*Math.PI*s.tireRadiusMm/1000;
 const vMaxKmh=s.maxRpm/totalRatio*tireCircM*60/1000;
 const wheelTorquePeakNm=s.peakTorqueNm*totalRatio*EFF;
 const fPeakDriveN=wheelTorquePeakNm/(s.tireRadiusMm/1000);
 const s0Checks=[vMaxKmh>=95&&vMaxKmh<=130];

 const wrStatic=s.massKg*G*(1-s.frontPct/100);
 const fTracMax=s.tireMu*wrStatic/Math.max(0.25,1-s.tireMu*s.cgMm/s.wbMm);
 const wheelPowerW=s.peakPowerKw*1000*EFF;
 const dt=0.02,pts=[];
 let x=0,v=0,t=0;
 for(let i=1;x<75&&t<12;i++){
  const fPwr=wheelPowerW/Math.max(v,0.5);
  const fDrive=Math.min(fTracMax,fPwr,fPeakDriveN);
  const fDrag=0.5*RHO*CDA*v*v;
  const a=Math.max(0,(fDrive-fDrag)/s.massKg);
  v=Math.min(v+a*dt,vMaxKmh/3.6);
  x+=v*dt;
  t=i*dt;
  if(i%10===0) pts.push({t,v,a,limited:fDrive===fTracMax?'grip':'power'});
 }
 const t75=t,s1Checks=[t75<=4.8];
 const dT=Math.max(5,s.targetC-s.ambientC);
 const capAt=vAir=>s.coreArea*KRAD*(dT/50)*(vAir+2.5);
 const capIdle=capAt(s.vFanMs),capAuto=capAt(9),capFull=capAt(20);
 const s2Checks=[capIdle>=s.qIdle,capAuto>=s.qAuto,capFull>=s.qFull];
 const chainOK=s.chainDeflMm>=10&&s.chainDeflMm<=25;
 const s3Checks=mode==='cv'
  ?[s.restrictorMm<=20,s.noiseIdleDb<=103,s.noiseTestDb<=110,chainOK]
  :[s.motorTempC<=110,s.invTempC<=85,chainOK];
 const s4Checks=[s0Checks,s1Checks,s2Checks,s3Checks].map(checks=>checks.every(Boolean));
 const s4OK=s4Checks.every(Boolean);
 return {totalRatio,tireCircM,vMaxKmh,wheelTorquePeakNm,fPeakDriveN,wrStatic,fTracMax,wheelPowerW,
  t75,x,v,pts,dT,capIdle,capAuto,capFull,s0Checks,s1Checks,s2Checks,s3Checks,s4Checks,s4OK,
  stages:[...s4Checks,s4OK]};
}
