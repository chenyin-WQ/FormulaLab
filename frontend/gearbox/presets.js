const gearboxSteps=['01 换挡转速落差','02 各档车速窗口','03 75 m 直线换挡','04 轮端牵引覆盖','05 齿比换挡签核'];
// 标称极速仅用于识别方案。教学起点按稳态牵引和末档车速窗口选取。
const gearboxPresets={
 cv6speed:{
  id:'cv6speed',name:'600 cc 六档序列箱',sub:'红线 13500 rpm · 终传 3.6 · 极速 115 km/h',
  defaults:{engineTorqueNm:30,redlineRpm:13500,finalDrive:3.6,primaryRatio:2.1,tireRadiusM:0.228,
   g1:2.75,g2:2.00,g3:1.67,g4:1.44,g5:1.30,g6:1.21,rearWeightN:1650,tireMu:1.55,shiftsIn75m:2,est75mSpeedKmh:102}
 },
 ev2speed:{
  id:'ev2speed',name:'EV 电驱两档对比',sub:'红线 18000 rpm · 终传 4.2 · 极速 122 km/h',
  defaults:{engineTorqueNm:40,redlineRpm:18000,finalDrive:4.2,primaryRatio:1.95,tireRadiusM:0.228,
   g1:2.10,g2:1.55,g3:1.55,g4:1.55,g5:1.55,g6:1.55,rearWeightN:1750,tireMu:1.55,shiftsIn75m:1,est75mSpeedKmh:108}
 }
};
