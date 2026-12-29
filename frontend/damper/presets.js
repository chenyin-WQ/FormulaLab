const damperSteps = ['01 偏频与临界阻尼', '02 低速阻尼比 ζ', '03 压伸阻尼比 B/R', '04 高速阀系拐点', '05 减震阻尼签核'];
const damperPresets = {
 autoxAero: {
  name: '有空套避障设定 (AutoX)',
  sub: '角簧上 58 kg · 轮心 42 N/mm · 拐点 55 mm/s',
  defaults: { cornerMassKg: 58, wheelRateNmm: 42, motionRatio: 0.85, cLowBump: 2100, cLowReb: 3100, vKneeMms: 55, hsSlopeRatio: 0.35 }
 },
 enduranceMech: {
  name: '机械抓地耐久设定 (Endurance)',
  sub: '角簧上 55 kg · 轮心 32 N/mm · 拐点 60 mm/s',
  defaults: { cornerMassKg: 55, wheelRateNmm: 32, motionRatio: 0.82, cLowBump: 1650, cLowReb: 2400, vKneeMms: 60, hsSlopeRatio: 0.32 }
 }
};
