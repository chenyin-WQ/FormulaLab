const ptSteps=['01 传动比与极速','02 75 m 加速','03 散热器热平衡','04 规则与热裕度','05 汇总与签核'];
const ptPresets={
 ptCv:{
  mode:'cv',name:'FSCC 油车 · 600 cc 链传动',sub:'260 kg · 20 mm 限流阀 · 12000 rpm',
  defaults:{
   massKg:260,frontPct:46,cgMm:280,wbMm:1530,maxRpm:12000,primaryRatio:2.1,finalRatio:4.2,
   tireRadiusMm:228,peakTorqueNm:60,peakPowerKw:58,tireMu:1.45,coreArea:0.14,ambientC:30,
   targetC:90,vFanMs:4.5,qIdle:7,qAuto:18,qFull:34,restrictorMm:20,noiseIdleDb:99,
   noiseTestDb:107,motorTempC:95,invTempC:70,chainDeflMm:16
  }
 },
 ptEv:{
  mode:'ev',name:'FSEC 电车 · 单级减速电驱',sub:'290 kg · 78 kW · 5500 rpm',
  defaults:{
   massKg:290,frontPct:47,cgMm:265,wbMm:1530,maxRpm:5500,primaryRatio:1,finalRatio:4.1,
   tireRadiusMm:228,peakTorqueNm:210,peakPowerKw:78,tireMu:1.45,coreArea:0.14,ambientC:30,
   targetC:60,vFanMs:5,qIdle:2,qAuto:7,qFull:14,restrictorMm:20,noiseIdleDb:90,
   noiseTestDb:95,motorTempC:92,invTempC:68,chainDeflMm:15
  }
 }
};
