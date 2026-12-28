const workshopSteps=['01 螺栓预紧与扭矩','02 旋合深度与滑牙','03 公差叠加 (WC/RSS)','04 焊缝与轴承寿命','05 车间装配签核'];
const workshopPresets={
 lugSteel:{
  name:'悬架吊耳 M8 10.9 钢件',sub:'干燥 K=0.20 · 钢材旋合 ≥1.0d · 角焊缝',
  defaults:{
   grade:10.9,boltD:8,pitch:1.25,nutFactor:0.20,torqueNm:36,targetBase:'steel',engageMm:10,loadKN:12,
   nomGapMm:0.45,tol1:0.08,tol2:0.10,tol3:0.08,tol4:0.10,
   weldLegMm:3,weldLenMm:45,weldLoadKN:11,weldAllowMPa:150,
   dynCapKN:16.5,eqLoadKN:1.65,rpm:1400,targetHours:500,lockedVisually:true
  }
 },
 uprightAl:{
  name:'7075 立柱 M6 12.9 铝座',sub:'润脂 K=0.15 · 铝材旋合 ≥2.0d · Ø42 轴承座',
  defaults:{
   grade:12.9,boltD:6,pitch:1,nutFactor:0.15,torqueNm:14,targetBase:'aluminum',engageMm:14,loadKN:8,
   nomGapMm:0.30,tol1:0.05,tol2:0.06,tol3:0.06,tol4:0.05,
   weldLegMm:2.5,weldLenMm:40,weldLoadKN:8.5,weldAllowMPa:150,
   dynCapKN:11.2,eqLoadKN:1.35,rpm:1500,targetHours:500,lockedVisually:true
  }
 }
};
