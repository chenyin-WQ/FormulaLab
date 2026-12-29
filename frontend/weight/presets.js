const weightSteps=['01 分系统质量预算','02 前后轴荷与静态质心','03 60° 侧翻几何初筛','04 四轮角重与对角比','05 称重配平签核'];
const weightPresets={
 fscc220kg:{
  name:'FSCC 燃油轻量方案 (220 kg + 70 kg 车手)',sub:'预算 ≤240 kg · 质心 295 mm · 48/52 轴荷',targetDryKg:240,
  defaults:{wheelbaseMm:1550,trackFrontMm:1200,trackRearMm:1180,chassisKg:34,powerKg:62,suspKg:48,
   aeroKg:14,elecKg:12,bodyKg:50,driverKg:70,frontPct:48,cgHeightMm:295,flKg:70.5,frKg:68.7,rlKg:75,rrKg:75.8}
 },
 fsec265kg:{
  name:'FSEC 电动电池方案 (265 kg + 70 kg 车手)',sub:'预算 ≤290 kg · 质心 275 mm · 46/54 轴荷',targetDryKg:290,
  defaults:{wheelbaseMm:1560,trackFrontMm:1220,trackRearMm:1200,chassisKg:36,powerKg:105,suspKg:50,
   aeroKg:16,elecKg:16,bodyKg:42,driverKg:70,frontPct:46,cgHeightMm:275,flKg:77.5,frKg:76.6,rlKg:90.2,rrKg:90.7}
 }
};
