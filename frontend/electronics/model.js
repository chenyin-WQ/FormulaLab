function validLvCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateLv(s){
 const wire=lvAwgTable[s.awg]||lvAwgTable[14];
 const rWire=wire.rOhmPerKm*s.lenM*2/1000;
 const vDrop=s.iLoad*rWire,vDropPct=vDrop/s.vSys*100,pLossW=s.iLoad*s.iLoad*rWire;
 const s0Checks=[vDropPct<=5,s.iLoad<=wire.ampacity];

 const rBus=s.termL&&s.termR?60:(s.termL||s.termR)?120:Infinity;
 const busLoadPct=s.framesPerSec*115/(s.baudKbps*1000)*100;
 const s1Checks=[rBus===60,busLoadPct<=70];

 const fsMin=2.5*s.fMaxHz;
 const sizeMB=s.channels*s.fsHz*s.bytesPerSample*s.durationMin*60/1e6;
 const s2Checks=[s.fsHz>=fsMin];

 const iTotal=s.iEcu+s.iPump+s.iDash+s.iSdc;
 const runtimeMin=s.battAh/Math.max(.1,iTotal)*60;
 const s3Checks=[runtimeMin>=90];
 const s4Checks=[!!s.chkCrimp,!!s.chkLoom];
 const stages=[s0Checks,s1Checks,s2Checks,s3Checks,s4Checks].map(checks=>checks.every(Boolean));
 return {wire,rWire,vDrop,vDropPct,pLossW,rBus,busLoadPct,fsMin,sizeMB,iTotal,runtimeMin,
  s0Checks,s1Checks,s2Checks,s3Checks,s4Checks,stages};
}
