const aeroSteps=['01 规则外包络','02 攻角与失速','03 CoP 前后平衡','04 下压 vs 增重','05 刚度与签核'];
const aeroPresets={
 aeroHigh:{
  name:'高下压力多段翼套件',sub:'3 片主副翼 · 绕桩/耐久导向',
  defaults:{
   frontOverhang:620,frontHeight:460,rearOverhang:220,rearHeight:1140,tireClearance:95,
   aoaDeg:11,elements:3,endplateMm:280,areaFront:0.42,areaRear:0.62,areaDiff:0.36,
   cgFrontPct:46,aeroMassKg:13.5,speedKmh:72,baseMu:1.45,carMassKg:245,deflMm:4.8
  }
 },
 aeroLite:{
  name:'低阻轻量基础套件',sub:'2 片翼型 · 新队稳健入门',
  defaults:{
   frontOverhang:480,frontHeight:420,rearOverhang:190,rearHeight:1060,tireClearance:110,
   aoaDeg:8,elements:2,endplateMm:220,areaFront:0.30,areaRear:0.44,areaDiff:0.24,
   cgFrontPct:47,aeroMassKg:8.5,speedKmh:72,baseMu:1.45,carMassKg:235,deflMm:3.6
  }
 }
};
