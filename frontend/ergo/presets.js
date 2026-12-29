const ergoSteps=['01 95% 模板与踏板距','02 六点安全带角度','03 头枕与头盔间距','04 视野与转向可达','05 人机安全带签核'];
const ergoPresets={
 uprightSeat:{
  name:'直立式钢管车架座舱',sub:'传统坐姿 · 腰带 45°–65° · 易逃生',
  defaults:{
   hipToPedalMm:950,helmetClearMm:62,hoopInnerWMm:410,avActuator:false,
   lapAngleDeg:55,shoulderAngleDeg:-8,shoulderGapMm:205,bracketAreaMm2:72,bracketThickMm:2.0,
   headrestThickMm:45,helmetGapMm:18,edgeMarginMm:58,headrestAreaCm2:260,
   frontHoopToWheelMm:215,wheelBelowHoop:true,sightDownDeg:18
  }
 },
 reclinedMono:{
  name:'斜躺式单体壳座舱',sub:'低重心 · 须 6/7 点带 · 双反潜带',
  defaults:{
   hipToPedalMm:935,helmetClearMm:56,hoopInnerWMm:400,avActuator:false,
   lapAngleDeg:58,shoulderAngleDeg:-12,shoulderGapMm:195,bracketAreaMm2:78,bracketThickMm:2.2,
   headrestThickMm:42,helmetGapMm:20,edgeMarginMm:55,headrestAreaCm2:250,
   frontHoopToWheelMm:225,wheelBelowHoop:true,sightDownDeg:14
  }
 }
};
