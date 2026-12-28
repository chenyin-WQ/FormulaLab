const lvSteps=['01 线束压降','02 CAN 总线','03 数采防混叠','04 电源续航','05 工艺与签核'];
const lvAwgTable={
 22:{ampacity:7,rOhmPerKm:52.96},
 20:{ampacity:11,rOhmPerKm:33.31},
 18:{ampacity:16,rOhmPerKm:20.95},
 16:{ampacity:22,rOhmPerKm:13.17},
 14:{ampacity:32,rOhmPerKm:8.29},
 12:{ampacity:41,rOhmPerKm:5.21}
};
const lvPresets={
 lv12:{
  name:'12 V 赛用主线束 + CAN',sub:'14 AWG · 500 kbps · 16 Ah',
  defaults:{vSys:12,iLoad:8,lenM:3.5,awg:14,baudKbps:500,framesPerSec:1800,termL:true,termR:true,
   channels:12,fsHz:200,fMaxHz:60,bytesPerSample:2,durationMin:30,iEcu:2.2,iPump:4.5,iDash:1,iSdc:.8,battAh:16}
 },
 lv24:{
  name:'24 V 电车/无人车双 CAN',sub:'16 AWG · 1000 kbps · 18 Ah',
  defaults:{vSys:24,iLoad:10,lenM:4,awg:16,baudKbps:1000,framesPerSec:3200,termL:true,termR:true,
   channels:16,fsHz:500,fMaxHz:150,bytesPerSample:2,durationMin:30,iEcu:2.8,iPump:5,iDash:1.4,iSdc:1.2,battAh:18}
 }
};
