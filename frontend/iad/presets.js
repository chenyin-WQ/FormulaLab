const iadSteps=['01 几何包络与动能','02 压溃行程与 g 值','03 AIP 防侵板规格','04 螺接与塑变余量','05 IAD 提交签核'];
const iadPresets={
 stdHoneycomb:{
  name:'标准铝蜂窝缓冲（免数据）',sub:'300 kg · 7.0 m/s · 1.5 mm 钢防侵板',
  defaults:{iaType:'standard',lenMm:200,widthMm:200,heightMm:100,massKg:300,speedMs:7.0,
   crushEff:0.78,peakFactor:1.65,aipMat:'steel',aipThickMm:1.5,boltCount:8,boltGrade:8.8,
   boltSpacingMm:55,plasticDefMm:14,rearClearMm:60,dynTestConfirmed:true}
 },
 customComp:{
  name:'自制复材缓冲（须动态测试）',sub:'300 kg · 7.2 m/s · 4.0 mm 铝防侵板',
  defaults:{iaType:'composite',lenMm:240,widthMm:220,heightMm:120,massKg:300,speedMs:7.2,
   crushEff:0.75,peakFactor:1.70,aipMat:'aluminum',aipThickMm:4.0,boltCount:8,boltGrade:8.8,
   boltSpacingMm:60,plasticDefMm:16,rearClearMm:65,dynTestConfirmed:true}
 }
};
