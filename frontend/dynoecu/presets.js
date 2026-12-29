const dynoSteps=[
 '01 测功机外特性与有效功率','02 空燃比 λ 与排温 EGT 窗口','03 点火提前角与爆震裕量',
 '04 瞬态加浓与热机重启稳态','05 ECU 标定双人签核'
];
const dynoPresets={
 single450:{
  name:'单缸 450 cc 耐力标定',target:42,maxPower:40,maxEgt:860,
  defaults:{torque:42,low:4000,high:8500,lambda:.88,egt:820,spark:24,mbt:28,knock:27,enrich:15,idle:60}
 },
 inline4_600:{
  name:'直四 600 cc 高转标定',target:62,maxPower:65,maxEgt:900,
  defaults:{torque:62,low:5500,high:9800,lambda:.90,egt:875,spark:29,mbt:30,knock:33,enrich:18,idle:-90}
 }
};
