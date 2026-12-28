const steeringSteps=['01 阿克曼与转弯半径','02 偏移距与机械拖距','03 转向力矩与自由行程','04 ±25 mm 跳动转向','05 转向系统签核'];
const steeringPresets={
 tightAutoX:{
  name:'避障高响应调校（AutoX）',sub:'60% 阿克曼 · 小主销偏移距 · 高回正感',
  defaults:{wheelbaseMm:1550,trackFrontMm:1200,outerDeg:22,ackermannPct:60,
   scrubMm:12,kpiDeg:8,casterDeg:5.5,tireRadiusMm:228,steeringArmMm:68,
   wheelRadMm:130,rackRatioMmPerRad:26,fyFrontN:1350,freePlayDeg:3.5,
   mechStopOk:true,bumpToeDegPer25:0.18,jounceMm:25}
 },
 highSpeedEndur:{
  name:'耐久省力稳态调校（Endurance）',sub:'35% 阿克曼 · 轻转向力 · 低磨耗',
  defaults:{wheelbaseMm:1580,trackFrontMm:1220,outerDeg:18,ackermannPct:35,
   scrubMm:8,kpiDeg:7,casterDeg:4.5,tireRadiusMm:228,steeringArmMm:74,
   wheelRadMm:135,rackRatioMmPerRad:22,fyFrontN:1200,freePlayDeg:4.0,
   mechStopOk:true,bumpToeDegPer25:0.14,jounceMm:25}
 }
};
