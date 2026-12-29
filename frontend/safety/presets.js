const safetySteps=['01 SDC 串联与高侧','02 IMD 绝缘监控阈值','03 BSPD 制动冲突锁存','04 放电时间与 TSAL','05 安全回路签核'];
const safetyPresets={
 fsec400v:{
  name:'FSEC 400 V 电动标准',sub:'IMD ≥200 kΩ · 放电 3.2 s · TSAL 3 Hz',
  defaults:{tsVoltageV:400,sdcOpenNodes:0,highSideSeries:1,manualResetOnly:1,imdMeasuredKohm:320,
   bspdDelayMs:520,bspdPowerKw:6.5,dischargeSec:3.2,tsalHz:3.0}
 },
 fsac540v:{
  name:'FSAC 540 V 无人电动',sub:'IMD ≥270 kΩ · 放电 3.8 s · TSAL 4 Hz',
  defaults:{tsVoltageV:540,sdcOpenNodes:0,highSideSeries:1,manualResetOnly:1,imdMeasuredKohm:420,
   bspdDelayMs:550,bspdPowerKw:7.0,dischargeSec:3.8,tsalHz:4.0}
 }
};
