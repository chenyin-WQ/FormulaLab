const regenSteps=['01 回充功率与电芯充电倍率','02 液压与电制动前后分配','03 低速退出门限与 BSPD 防误触发','04 22 km 耐久续航收益与温升','05 电制动标定双人签核'];
const regenPresets={
 rwd15kw:{
  name:'后驱单电机 15 kW 回收（FSEC）',sub:'6.8 kWh · 目标 ≤1.6 C',
  peak:15,target:1.6,eRear:1,
  defaults:{power:10,voltage:360,capacity:6.8,front:70,electric:10,decel:.8,exit:8,delay:320,eff:70,minutes:4}
 },
 awd30kw:{
  name:'四驱轮毂 30 kW 协同回收（FSEC）',sub:'8.2 kWh · 目标 ≤2.0 C',
  peak:30,target:2,eRear:.35,
  defaults:{power:16,voltage:380,capacity:8.2,front:65,electric:25,decel:.8,exit:7,delay:350,eff:75,minutes:4}
 }
};
