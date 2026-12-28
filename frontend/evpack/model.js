function validEvCode(value){
 return typeof value==='string' && /^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(value);
}
function defaultSdcState(){
 return {sdc:Object.fromEntries(evSdcNodes.map(([k])=>[k,true])),
  tsEnabled:false,airWelded:false,testedFault:false,latchConfirmed:false};
}
function evaluateEvPack(s){
 const vMaxPack=s.ns*s.vMax, vSeg=vMaxPack/s.segs;
 const ePackKwh=s.ns*s.vNom*s.np*s.cellAh/1000, eSegMj=ePackKwh/s.segs*3.6;
 const mSegKg=s.ns*s.np*s.cellMassG/1000/s.segs, evenSplit=s.ns%s.segs===0;
 const s0Checks=[vMaxPack<=600,vSeg<=120,eSegMj<=6,mSegKg<=12,s.segs>=2];

 const wire=evWireTable[s.wireMm2]||evWireTable[50];
 const vMinPack=s.ns*s.vMin, iPeak=s.pPeakKw*1000/vMinPack;
 const rWire=wire.rMohmPerM*s.wireLenM*2/1000, vDrop=iPeak*rWire, pWireLossW=iPeak*iPeak*rWire;
 const s1Checks=[s.pPeakKw<=80,s.iFuseA>=iPeak,s.iFuseA<=wire.ampacity];

 const cF=s.cBusUf*1e-6, tauPre=s.rPreOhm*cF, t90=tauPre*Math.LN10;
 const iSurge=vMaxPack/s.rPreOhm, pSurgeKw=vMaxPack*vMaxPack/s.rPreOhm/1000;
 const ePreJ=0.5*cF*vMaxPack*vMaxPack, tauDis=s.rDisKohm*1000*cF;
 const t60=vMaxPack>60?tauDis*Math.log(vMaxPack/60):0;
 const s2Checks=[t90>=0.10&&t90<=2.50,iSurge<=2,t60<=5];

 const openNodes=evSdcNodes.filter(([k])=>!s.sdc[k]).map(([,label])=>label);
 const sdcClosed=openNodes.length===0, latchedFault=!s.sdc.bms||!s.sdc.imd||!s.sdc.bspd;
 const hvLive=(sdcClosed&&s.tsEnabled)||s.airWelded;
 const tsalState=s.airWelded?'FAULT':hvLive?'RED_FLASH':'GREEN_ON';
 const s3Checks=[sdcClosed,!s.airWelded,!!s.testedFault,!!s.latchConfirmed];

 const hours=22/s.vAvgKmh, eGrossKwh=s.pAvgKw*hours, eNetKwh=eGrossKwh*(1-s.regenPct/100);
 const eAvailKwh=ePackKwh*s.socUsePct/100, marginPct=(eAvailKwh-eNetKwh)/eAvailKwh*100;
 const iAvg=s.pAvgKw*1000/(s.ns*s.vNom), rPackOhm=s.ns*(s.cellR/1000)/s.np;
 const pHeatW=iAvg*iAvg*rPackOhm, cRateAvg=iAvg/(s.np*s.cellAh), s4OK=marginPct>=5;
 const stages=[s0Checks,s1Checks,s2Checks,s3Checks].map(checks=>checks.every(Boolean));
 stages.push(s4OK);
 return {vMaxPack,vSeg,ePackKwh,eSegMj,mSegKg,evenSplit,s0Checks,
  wire,vMinPack,iPeak,rWire,vDrop,pWireLossW,s1Checks,
  cF,tauPre,t90,iSurge,pSurgeKw,ePreJ,tauDis,t60,s2Checks,
  openNodes,sdcClosed,latchedFault,hvLive,tsalState,s3Checks,
  hours,eGrossKwh,eNetKwh,eAvailKwh,marginPct,iAvg,rPackOhm,pHeatW,cRateAvg,s4OK,stages};
}
