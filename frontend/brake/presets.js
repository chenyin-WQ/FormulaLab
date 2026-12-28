const brakeSteps=['01 I-曲线与偏置','02 踏板与双主缸','03 四轮抱死判定','04 制动盘温升','05 车检与签核'];
const brakeMaterials={iron:['铸铁 (460)',460],ss420:['420 不锈钢 (500)',500],carbon:['碳陶 (710)',710]};
const brakePresets={
 brakeCv:{name:'油车 · 平衡杆双主缸方案',sub:'260 kg · 前后 Ø15.9 mm 主缸',
  defaults:{massKg:260,wbMm:1530,cgMm:280,frontStaticPct:46,decelG:1.2,biasPct:70,
   pedalRatio:5.2,mcFrontMm:15.9,mcRearMm:15.9,pedalStructRatedN:2400,
   calPistonsF:4,calPistonsR:2,calDiaMm:25.4,discEffRadiusMm:86,padMu:0.45,tireMu:1.45,
   tireRadiusMm:228,discMat:'ss420',discMassKg:1.1,stops:16,coolEff:0.45}},
 brakeEv:{name:'电车 · 双主缸与大盘方案',sub:'290 kg · Ø92 mm 等效制动半径',
  defaults:{massKg:290,wbMm:1530,cgMm:265,frontStaticPct:47,decelG:1.2,biasPct:70,
   pedalRatio:5.5,mcFrontMm:15.9,mcRearMm:15.9,pedalStructRatedN:2500,
   calPistonsF:4,calPistonsR:2,calDiaMm:25.4,discEffRadiusMm:92,padMu:0.45,tireMu:1.45,
   tireRadiusMm:228,discMat:'ss420',discMassKg:1.2,stops:16,coolEff:0.45}}
};
