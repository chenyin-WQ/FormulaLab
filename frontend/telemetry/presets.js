const telemetrySteps=['01 分段圈速与 Δt','02 油门/刹车/滑行审计','03 不足转向梯度 K_us','04 减震速度直方图','05 遥测复盘签核'];
const telemetryPresets={
 autoXFast:{
  name:'高速避障飞驰圈（AutoX）',sub:'62 s 参考圈 · 紧凑节奏 · 低滑行',
  defaults:{
   refLapS:62.0,s1DeltaS:-0.35,s2DeltaS:-0.15,s3DeltaS:0.10,
   throttlePct:52,brakePct:24,overlapPct:3.0,coastPct:6.0,
   steerDeg:6.8,wheelbaseM:1.55,cornerRadiusM:18,latG:1.25,
   lowSpeedPct:64,highSpeedPct:36,symDiffPct:4.0
  }
 },
 endurStint:{
  name:'22 km 耐久节律圈（Endurance）',sub:'68 s 耐久圈 · 保护轮胎 · 均衡油刹',
  defaults:{
   refLapS:68.0,s1DeltaS:-0.20,s2DeltaS:-0.05,s3DeltaS:-0.10,
   throttlePct:48,brakePct:22,overlapPct:2.0,coastPct:9.0,
   steerDeg:6.2,wheelbaseM:1.58,cornerRadiusM:20,latG:1.15,
   lowSpeedPct:68,highSpeedPct:32,symDiffPct:3.5
  }
 }
};
