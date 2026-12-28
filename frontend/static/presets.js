const staticSteps=['01 设计答辩 150','02 成本与迟交 100','03 商业与盈亏 75','04 千分总览策略','05 清单与签核'];
const staticPresets={
 seasonRookie:{
  name:'新队首年 · 稳健完赛路线',sub:'目标 ~585 / 1000 · 控制成本与不扣分',
  defaults:{arch:18,susp:17,chassis:18,power:16,verify:17,mfg:15,
   bomChassis:22,bomSusp:26,bomPower:52,bomAero:8,costBasePts:68,lateDays:0,
   bizScore:52,unitCost:9.5,unitPrice:14.5,fixedInvest:120,volume:40,dynamicPts:365}
 },
 seasonTop:{
  name:'强队冲一 · 全能争冠路线',sub:'目标 ~830 / 1000 · 实测验证拉满',
  defaults:{arch:22,susp:23,chassis:22,power:23,verify:22,mfg:20,
   bomChassis:26,bomSusp:32,bomPower:64,bomAero:18,costBasePts:86,lateDays:0,
   bizScore:66,unitCost:11,unitPrice:18,fixedInvest:180,volume:45,dynamicPts:546}
 }
};
const designFields=[['arch','整车架构'],['susp','悬架轮胎'],['chassis','车架安全'],['power','动力电控'],['verify','验证实测'],['mfg','制造工艺']];
const bomFields=[['bomChassis','车架'],['bomSusp','悬架'],['bomPower','动力'],['bomAero','空动']];
const staticDocs=[['docSes','SES'],['docIad','IAD'],['docEsf','ESF'],['docCost','成本报告'],['docDesign','设计说明'],['docBpp','商业计划']];
