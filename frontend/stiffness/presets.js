const stiffnessSteps=['01 扭转刚度 vs 侧倾刚度','02 4130 焊缝 Goodman 疲劳','03 模态频率解耦','04 三角化节点与减重','05 结构刚度签核'];
const stiffnessPresets={
 steelSpaceframe:{
  name:'4130 钢管桁架车架',sub:'目标 1800 N·m/deg · 32 kg · 焊缝 HAZ 校核',
  defaults:{chassisKt:1850,suspRollK:280,sigmaMeanMPa:55,sigmaAmpMPa:42,syHazMPa:180,suHazMPa:300,seMPa:135,firstModalHz:32,wheelHopHz:11.5,chassisMassKg:31,triangulatedPct:100}
 },
 hybridMono:{
  name:'前单体壳 + 后钢管混合车架',sub:'高扭刚 3200 N·m/deg · 26 kg · 轻量高效',
  defaults:{chassisKt:3200,suspRollK:390,sigmaMeanMPa:48,sigmaAmpMPa:36,syHazMPa:180,suHazMPa:300,seMPa:145,firstModalHz:41,wheelHopHz:12.0,chassisMassKg:26,triangulatedPct:100}
 }
};
