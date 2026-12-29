const harnessSteps=['01 线径载流与温升','02 回路往返压降','03 保险丝协调窗口','04 弯曲半径与束扎','05 线束熔断签核'];
const harnessPresets={
 lvMain12v:{
  name:'12 V 低压主供电干线（FAN + ECU）',sub:'工作 18 A · 4.0 mm² · 25 A 保险丝',maxDropPct:5.0,
  defaults:{voltageV:12,currentA:18,wireAreaMm2:4.0,wireLengthM:2.2,wireAmpacityA:34,
   ambientC:45,fuseRatingA:25,wireOdMm:4.2,bendRadiusMm:35,zipSpacingMm:160}
 },
 hvTractive400v:{
  name:'400 V 高压主回路（EV 橙色屏蔽线）',sub:'工作 120 A · 35 mm² · 150 A 熔断器',maxDropPct:1.5,
  // 50 °C 下 175 A 降额至 147 A。覆盖 150 A 熔断器至少需要 179 A。
  defaults:{voltageV:400,currentA:120,wireAreaMm2:35,wireLengthM:2.8,wireAmpacityA:179,
   ambientC:50,fuseRatingA:150,wireOdMm:12.8,bendRadiusMm:95,zipSpacingMm:140}
 }
};
