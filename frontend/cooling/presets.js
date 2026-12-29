const coolingSteps=['01 热负荷与进出风温差','02 侧箱进气扩压比','03 芯体迎风流速与压降','04 风扇低速怠速裕量','05 冷却风道签核'];
const coolingPresets={
 singleSidepod:{
  name:'单侧箱 240×220 mm 铝芯（油车）',sub:'热负荷 32 kW · 35 °C 环温 · 目标出水 ≤98 °C',mode:'CV',
  defaults:{heatKW:32,ambientC:35,inletCoolantC:94,coreWmm:240,coreHmm:220,coreThickMm:42,
   coreCount:1,ductInletCm2:260,ductOutletCm2:390,airSpeedMs:25,dpCorePa:185,fanFlowM3s:0.34,fanPowerW:110,fanStallPa:260,coolantLimitC:98}
 },
 dualEvRad:{
  name:'双侧小型水冷芯（电车电机/电控）',sub:'热负荷 14 kW · 35 °C 环温 · 目标出水 ≤65 °C',mode:'EV',
  defaults:{heatKW:14,ambientC:35,inletCoolantC:58,coreWmm:200,coreHmm:180,coreThickMm:34,
   coreCount:2,ductInletCm2:190,ductOutletCm2:280,airSpeedMs:20,dpCorePa:135,fanFlowM3s:0.24,fanPowerW:65,fanStallPa:210,coolantLimitC:65}
 }
};
