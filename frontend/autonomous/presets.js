const autonomousSteps=['01 感知视场与锥桶','02 EBS 响应与制动距','03 循迹 D9.4 计分','04 ASSI 与安全状态','05 无人放行签核'];
const autonomousPresets={
 trackdrive:{
  name:'高速循迹稳态配置',sub:'12 m/s 巡航 · 双激光/相机融合 · 目标 325 分',
  defaults:{lidarRangeM:28,lidarFovDeg:110,camFovDeg:70,coneSpacingM:4.5,cruiseMs:12,
   ebsMs:140,ebsDecel:11.5,gradePct:15,holdOk:true,tMinS:200,tYourS:235,avgSpeedMs:8.5,conesHit:0,
   asState:'DRIVING',asmsOn:true,ebsArmed:true,sdcClosed:true,asrEsoPresent:true}
 },
 ebsTest:{
  name:'EBS 急刹认证工况',sub:'16 m/s 高速触发 · ≤200 ms · >10 m/s²',
  defaults:{lidarRangeM:32,lidarFovDeg:120,camFovDeg:80,coneSpacingM:5,cruiseMs:16,
   ebsMs:130,ebsDecel:12.2,gradePct:15,holdOk:true,tMinS:190,tYourS:220,avgSpeedMs:9.2,conesHit:0,
   asState:'READY',asmsOn:true,ebsArmed:true,sdcClosed:true,asrEsoPresent:true}
 }
};
