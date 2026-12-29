const pitopsSteps=['01 3 分钟耐久换手','02 干→雨胎切换','03 备件分级备勤','04 发车区 6 项安全签核','05 P 房指令签核'];
const pitopsGrid=[
 ['chkMasterOff','总电/灭火'],['chkTirePress','胎压'],['chkNutLock','轮毂防松'],
 ['chkFluids','液位渗漏'],['chkHarness','安全带'],['chkBriefing','车手简报']
];
const pitopsPresets={
 endurSwap:{
  name:'22 km 耐久标准换手',sub:'180 s 上限 · 4 人协同 · 目标 ≤140 s',
  defaults:{
   killStopS:10,egressS:12,seatPedalS:28,enterBeltS:45,judgeCheckS:25,restartS:14,
   wetWheelCount:4,torqueCheckS:45,wetColdKpa:86,wetGrooveMm:3.2,
   tierAPct:100,tierBPct:90,tierCPct:80,
   chkMasterOff:true,chkTirePress:true,chkNutLock:true,chkFluids:true,chkHarness:true,chkBriefing:true
  }
 },
 wetSwitch:{
  name:'突发降雨换雨胎工况',sub:'沟槽 ≥2.4 mm · 冷压 85–100 kPa · 快速上锁',
  defaults:{
   killStopS:10,egressS:14,seatPedalS:32,enterBeltS:48,judgeCheckS:26,restartS:15,
   wetWheelCount:4,torqueCheckS:60,wetColdKpa:90,wetGrooveMm:3.5,
   tierAPct:100,tierBPct:95,tierCPct:85,
   chkMasterOff:true,chkTirePress:true,chkNutLock:true,chkFluids:true,chkHarness:true,chkBriefing:true
  }
 }
};
