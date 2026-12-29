const intakeSteps=['01 20 mm 限流阀马赫数','02 Helmholtz 谐振转速','03 喷油占空比与 Lambda','04 22 km 耐久油耗','05 进气标定签核'];
const intakePresets={
 single450:{
  name:'单缸 450 cc 轻量方案',sub:'低惯量 · 峰值 9500 rpm · 大稳压腔',
  defaults:{dispCc:450,restrictorMm:20,cd:0.94,ambientTempC:25,plenumL:3.2,runnerLenMm:340,runnerDMm:36,
   peakRpm:9500,injectors:1,injCcMin:340,lambda:0.88,dutyTargetMax:85,avgFuelLPer100:14.5}
 },
 inline4_600:{
  name:'直四 600 cc 高转方案',sub:'高转速 · 峰值 11500 rpm · 4 喷嘴',
  defaults:{dispCc:600,restrictorMm:20,cd:0.95,ambientTempC:25,plenumL:2.2,runnerLenMm:265,runnerDMm:32,
   peakRpm:11500,injectors:4,injCcMin:210,lambda:0.87,dutyTargetMax:85,avgFuelLPer100:18.2}
 }
};
