const weldjigSteps=['01 管端鱼嘴间隙','02 工装基准与对称点固','03 TIG 热输入与 HAZ 控制','04 脱胎变形与硬点偏差','05 焊装双人签核'];
const weldjigPresets={
 chromoly4130:{
  name:'4130 CrMo 航空钢管（主/副环桁架）',sub:'TIG · 退火态 · 推荐热输入 ≤0.85 kJ/mm',
  heatLimit:0.85,tempLimit:200,
  defaults:{gapMm:0.30,coveragePct:94,flatness:0.25,clampN:420,tacks:4,
   currentA:100,voltageV:12,speed:1.2,interpassC:160,offsetMm:0.55,diagonalMm:1.2}
 },
 mild1020:{
  name:'1020 低碳钢管（入门练习车架）',sub:'TIG · 常规焊接 · 热输入 ≤1.10 kJ/mm',
  heatLimit:1.10,tempLimit:250,
  defaults:{gapMm:0.35,coveragePct:90,flatness:0.25,clampN:380,tacks:6,
   currentA:120,voltageV:12,speed:1.2,interpassC:190,offsetMm:0.70,diagonalMm:1.5}
 }
};
