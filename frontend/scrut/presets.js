const scrutSteps=['01 逃生与称重','02 45°/60° 倾斜','03 动力专项关','04 制动与 BSPD','05 放行贴纸签核'];
const scrutCommon={
 rideMm:35,trackMm:1200,leak45Ok:true,noiseIdleDb:90,noiseTestDb:95,
 insulOhmPerV:650,rainPass:true,ebsMs:145,ebsDecel:11.8,
 lock4:true,noPull:true,brakeLight:true,bspdOk:true
};
const scrutPresets={
 scrutCv:{mode:'cv',name:'FSCC 燃油组车检',sub:'含噪声 103/110 dB(C)',
  defaults:{...scrutCommon,egressS:4.1,helmetMm:62,rideMm:36,frontKg:118,rearKg:142,cgMm:280,noiseIdleDb:98,noiseTestDb:106}},
 scrutEv:{mode:'ev',name:'FSEC 电动组车检',sub:'含淋雨与绝缘 ≥500 Ω/V',
  defaults:{...scrutCommon,egressS:4.3,helmetMm:58,frontKg:136,rearKg:154,cgMm:265}},
 scrutAv:{mode:'av',name:'FSAC 无人组车检',sub:'含 EBS ≤200 ms 与 >10 m/s²',
  defaults:{...scrutCommon,egressS:4.2,helmetMm:60,frontKg:132,rearKg:150,trackMm:1180,cgMm:270,insulOhmPerV:620}}
};
