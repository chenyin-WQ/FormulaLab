const thermalSteps=['01 电芯 I²R 产热','02 冷却流量与 ΔT','03 22 km 耐久峰值温升','04 散热器与风扇裕量','05 热管理签核'];
const thermalPresets={
 airCooled18650:{
  name:'风冷 18650 电池箱（96S8P）',sub:'轻量低成本 · 环境 30 °C · 目标峰值 ≤56 °C',
  defaults:{packMode:'air',cellCount:768,rmsCurrentA:68,cellResMohm:28,parallelN:8,ambientC:30,
   flowRate:0.085,fluidCp:1005,density:1.16,htcWPerK:68,thermalMassKJ:42,enduranceMin:28,radCapKW:2.2}
 },
 liquidColdPlate:{
  name:'液冷铝冷板电池箱（120S4P）',sub:'高功率 · 乙二醇水溶液 · 目标峰值 ≤50 °C',
  defaults:{packMode:'liquid',cellCount:480,rmsCurrentA:72,cellResMohm:16,parallelN:4,ambientC:32,
   flowRate:0.00018,fluidCp:3600,density:1040,htcWPerK:210,thermalMassKJ:48,enduranceMin:28,radCapKW:4.5}
 }
};
