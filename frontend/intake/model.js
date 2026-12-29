function validIntakeCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateIntake(s){
 const tK=s.ambientTempC+273.15,p0=101325,R=287.05,k=1.4;
 const areaM2=Math.PI*Math.pow(s.restrictorMm/2000,2);
 const mdotMaxKgS=s.cd*areaM2*p0*Math.sqrt(k/(R*tK))*Math.pow(2/(k+1),(k+1)/(2*(k-1)));
 const estMaxKw=mdotMaxKgS*1000*0.92;
 const s0OK=s.dispCc<=710&&s.restrictorMm<=20;

 const cSound=Math.sqrt(k*R*tK),aRunner=Math.PI*Math.pow(s.runnerDMm/2000,2);
 const vPlenumM3=Math.max(0.0005,s.plenumL/1000);
 const lEffM=Math.max(0.1,(s.runnerLenMm+0.6*s.runnerDMm)/1000);
 const helmHz=cSound/(2*Math.PI)*Math.sqrt(aRunner/(vPlenumM3*lEffM));
 const tuneRpm=helmHz*60;
 const rpmDiffPct=Math.abs(tuneRpm-s.peakRpm*0.5)/Math.max(1000,s.peakRpm*0.5)*100;
 const s1OK=s.plenumL>=1.5&&s.plenumL<=5&&helmHz>=25&&helmHz<=140;

 const afrStoich=14.7,afr=afrStoich*s.lambda;
 const fuelKgS=mdotMaxKgS/Math.max(8,afr);
 // 0.745 kg/L = 745 kg/m³. Convert m³/s to cc/min.
 const fuelCcMin=fuelKgS/745*1e6*60;
 const capCcMin=s.injectors*s.injCcMin;
 const dutyPct=fuelCcMin/Math.max(10,capCcMin)*100;
 const s2OK=dutyPct<=s.dutyTargetMax&&s.lambda>=0.83&&s.lambda<=0.95;

 const enduranceL=22/100*s.avgFuelLPer100;
 const s3OK=s.avgFuelLPer100<=26;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {tK,p0,R,k,areaM2,mdotMaxKgS,estMaxKw,cSound,aRunner,vPlenumM3,lEffM,helmHz,tuneRpm,rpmDiffPct,
  afrStoich,afr,fuelKgS,fuelCcMin,capCcMin,dutyPct,enduranceL,s0OK,s1OK,s2OK,s3OK,allPass,
  stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
