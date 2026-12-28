const testSteps=['01 动态赛计分','02 G-G 附着圆','03 耐久与效率','04 三点胎温诊断','05 计划与签核'];
const testPresets={
 trackCvEv:{mode:'cvev',name:'油电组动态策略',sub:'满分 675 · 加速/绕环/避障/耐久',
  defaults:{accT:4.35,accMin:3.90,accDoo:0,skidT:5.15,skidMin:4.75,skidDoo:0,
   autoT:54,autoMin:48,autoDoo:0,endurT:1420,endurMin:1250,endurDoo:0,
   latG:1.15,lonG:.70,tireMu:1.45,swapMin:2.2,fuelL100:14.5,evKwh:5.2,evRegen:.6,tIn:68,tMid:65,tOut:62}},
 trackAv:{mode:'av',name:'无人组动态策略',sub:'满分 700 · 含 325 分高速循迹',
  defaults:{accT:4.80,accMin:4.10,accDoo:0,skidT:5.60,skidMin:4.90,skidDoo:0,
   autoT:58,autoMin:50,autoDoo:0,endurT:1380,endurMin:1200,endurDoo:0,
   latG:1.05,lonG:.65,tireMu:1.40,swapMin:2,fuelL100:12,evKwh:4.8,evRegen:.5,tIn:66,tMid:64,tOut:61}}
};
