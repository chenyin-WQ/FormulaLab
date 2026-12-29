const tireSteps=['01 载荷敏感性 μ(Fz)','02 侧偏角 Fy(α) 特性','03 纵侧联合摩擦圆','04 外倾推力与冷热胎压','05 轮胎策略签核'];
const tirePresets={
 slick10in:{
  name:'10 寸干地光头胎（Slick）',sub:'Hoosier 思路 · 最佳 70–85 kPa · 禁暖胎器',
  defaults:{tireKind:'slick',rimMm:254,grooveMm:0,fzN:680,mu0:1.55,loadSens:0.00042,
   slipDeg:7.5,peakSlipDeg:8.0,fxReqN:580,fyReqN:720,camberDeg:-1.8,coldKpa:68,
   hotGainKpa:12,targetHotMinKpa:72,targetHotMaxKpa:92,tireWarmerUsed:false}
 },
 wet10in:{
  name:'10 寸湿地雨胎（Wet）',sub:'沟槽 ≥2.4 mm · 较高冷胎压 · 低峰值 μ',
  defaults:{tireKind:'wet',rimMm:254,grooveMm:3.2,fzN:680,mu0:1.15,loadSens:0.00035,
   slipDeg:8.0,peakSlipDeg:9.0,fxReqN:420,fyReqN:520,camberDeg:-1.2,coldKpa:82,
   hotGainKpa:8,targetHotMinKpa:80,targetHotMaxKpa:105,tireWarmerUsed:false}
 }
};
