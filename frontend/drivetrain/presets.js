const drivetrainSteps=['01 半轴扭转剪应力','02 临界转速与扭角','03 LSD 预紧与锁止','04 链/齿轮防护覆盖','05 传动系统签核'];
const drivetrainPresets={
 chain600:{
  name:'600 cc 链传动 + Drexler LSD',sub:'4340 空心半轴 · 520 链条 · 双向锁止',
  defaults:{
   torqueWheelNm:520,outerDMm:26,innerDMm:16,lengthMm:460,allowShearMPa:420,maxRpm:1650,
   lsdPreloadNm:45,rampAccelDeg:45,rampDecelDeg:60,innerWheelTractionNm:180,
   chainPitchMm:15.875,guardThickMm:2.5,guardCoveragePct:100,guardMat:'steel'
  }
 },
 hubEvGear:{
  name:'电车单级减速 + 行星半轴',sub:'300M 实心半轴 · 封闭齿轮箱 · 高瞬时扭矩',
  defaults:{
   torqueWheelNm:680,outerDMm:25,innerDMm:0,lengthMm:420,allowShearMPa:520,maxRpm:1950,
   lsdPreloadNm:55,rampAccelDeg:40,rampDecelDeg:65,innerWheelTractionNm:220,
   chainPitchMm:12.7,guardThickMm:3,guardCoveragePct:100,guardMat:'aluminum'
  }
 }
};
