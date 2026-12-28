const evWireTable = {
 16:{ampacity:115,rMohmPerM:1.15},
 25:{ampacity:155,rMohmPerM:0.727},
 35:{ampacity:195,rMohmPerM:0.524},
 50:{ampacity:260,rMohmPerM:0.387},
 70:{ampacity:330,rMohmPerM:0.268}
};
const evSdcNodes = [
 ['lvms','LVMS 总开关'],['estopL','左急停'],['estopR','右急停'],['estopCockpit','座舱急停'],
 ['bots','BOTS'],['inertia','惯性开关'],['bms','BMS 锁存'],['imd','IMD 锁存'],['bspd','BSPD 锁存']
];
const evSteps = ['01 电池分段','02 限功与熔断','03 预充与放电','04 安全回路','05 耐久与签核'];
const evPresets = {
 pack400:{
  name:'400 V · 18650 均衡包',sub:'96S8P · 6.91 kWh',
  defaults:{
   ns:96,np:8,segs:6,vNom:3.6,vMax:4.2,vMin:3,cellAh:2.5,cellMassG:48,cellR:18,
   pPeakKw:72,iFuseA:250,wireMm2:50,wireLenM:2.4,cBusUf:800,rPreOhm:600,rDisKohm:2.2,
   pAvgKw:15,vAvgKmh:60,regenPct:15,socUsePct:88
  }
 },
 pack500:{
  name:'500 V · 21700 轻量化包',sub:'120S4P · 7.78 kWh',
  defaults:{
   ns:120,np:4,segs:6,vNom:3.6,vMax:4.2,vMin:3,cellAh:4.5,cellMassG:68,cellR:15,
   pPeakKw:78,iFuseA:250,wireMm2:50,wireLenM:2.6,cBusUf:1000,rPreOhm:500,rDisKohm:2,
   pAvgKw:16,vAvgKmh:60,regenPct:15,socUsePct:88
  }
 }
};
