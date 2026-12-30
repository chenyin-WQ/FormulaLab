const ecuAnim=(()=>{
 const acts=[
  {id:'C01',step:'喷油点火',term:'VE / AFR',dial:'喷油脉宽',view:'气缸燃烧与扭矩、排气温度随 λ 的变化',
   title:'多喷一点油，扭矩就更高吗？',subtitle:'看扭矩峰值，再把点火提前到爆震边界',
   sliders:[['空燃比目标 λ',.8,1.1,'',.01],['点火提前角',8,34,'°'],['进气温度',20,65,' °C']],
   presets:[['浓混合气',.80,16,30],['峰值附近',.90,24,30],['热机爆震',1.02,30,55]],
   theory:'固定转速与负荷，汽油理论空燃比取 14.7。目标 AFR = 14.7 λ。单缸 150 cm³，进气绝压 95 kPa，容积效率 VE 取 92%。每循环空气质量按 pV·VE/(RT) 计算。喷油脉宽 = 空气质量 / AFR / 喷油速率 + 0.8 ms，喷油速率取 3.5 mg/ms。\n曲线在当前点火角和进气温度下扫描 λ，圆点是当前工况。示例扭矩峰值在 λ 0.90、上止点前 24° 附近。混合气变稀时排气温度先升后降，推迟点火也会抬高排温。\n爆震预警线取 28 − 0.20 × (进气温度 − 30) − 12 × (λ − 0.9) 度。越线后示意扭矩损失。曲线和边界均为教学假设，未模拟燃料辛烷值或实际缸压。'},
  {id:'C02',step:'踏板冗余',term:'APPS 1 / 2',dial:'超差计时',view:'APPS 双路开度轨迹、±10% 容差带和扭矩切断',
   title:'两路踏板信号，何时必须切扭？',subtitle:'相差超过 10 个百分点，连续计满 100 ms',
   sliders:[['APPS-1 开度',0,100,'%'],['APPS-2 偏移误差',0,25,'%'],['持续时间',0,200,' ms']],
   presets:[['带内一致',55,5,150],['短时超差',55,16,65],['切断扭矩',55,16,150]],
   theory:'两路传感器先独立换算到同一踏板行程。以全行程为基准，第二路加上正偏移，保留超过 100% 的诊断读数，以免截断掩盖偏差。实车还需单独检查越界、断线与短路。\n本幕把 0 ms 设为偏移起点，图线截止于所选时刻。恰好相差 10 个百分点仍在带内，超出 ±10% 才计时，回到带内清零。连续超差达到 100 ms 时，本示例将驱动扭矩请求置零。\n滑块用于回看不同故障片段。这里只演示一致性判断，不模拟故障锁存、恢复策略或独立安全回路。'},
  {id:'C03',step:'限流壅塞',term:'Ø 20 mm',dial:'喉口马赫数',view:'文丘里限流器剖面、发动机需气量与壅塞流量平台',
   title:'转速还在升，进气为何不再增？',subtitle:'喉口达到声速，空气质量流量封顶',
   sliders:[['发动机转速',4000,14000,' rpm',100],['环境气压',70,105,' kPa'],['喉口效率 Cd',.75,.98,'',.01]],
   presets:[['低转吸气',6000,101,.92],['喉口壅塞',12500,101,.92],['高原降功率',12500,75,.82]],
   theory:'假设上游总温 300 K，总压取环境气压。空气 γ = 1.4，R = 287 J/(kg·K)，喉口面积 A = π × (0.010 m)²。等熵流量为 Cd·A·p₀·√(γ/RT₀)·Ma/(1 + 0.2 Ma²)³，Ma = 1 时达到上限。\n四冲程发动机排量 710 cm³，VE 取 100%。未限流需气量 = 入口密度 × 排量 × rpm / 120。用需气量与壅塞上限的较小值近似实际流量，在亚声速支路反求 Ma。虚线是未限流需求。\n功率上限按壅塞空气流量、AFR 13、燃油低热值 43 MJ/kg 和热效率 30% 估算。未计歧管脉动、压损与效率随转速的变化。'},
  {id:'C04',step:'牵引控制',term:'TC / PID',dial:'峰值滑移',view:'路面突变后的轮速、车速和滑移率闭环响应',
   title:'轮胎打滑，收扭越快越好吗？',subtitle:'调高 Kp，观察滑移率能否稳在目标线',
   sliders:[['目标滑移率',5,20,'%'],['比例增益 Kp',.2,2,'',.1],['路面突变幅度',0,40,'%']],
   presets:[['回调过冲',10,.2,35],['快速收敛',10,.7,35],['反复振荡',10,1.9,35]],
   theory:'驱动滑移率 = (轮缘线速度 − 车速) / 车速。示例车速从 60 km/h 匀加速至 78 km/h。0.30 s 时附着突降，每下降 1%，开环滑移增加 0.35 个百分点。\n每 10 ms 采样。以实际滑移减目标为误差 e，收扭指令为 Kp·e + 4∫e dt + 0.012 de/dt，折算为滑移百分点，限幅 −10 至 30。执行延迟 130 ms，车轮用时间常数 100 ms 的一阶响应近似。\n金色虚线为目标。最后 0.5 s 内仍偏离目标超过 1 个百分点视为振荡，回落时低于目标超过 0.5 个百分点视为回调过冲。未模拟轮胎非线性与载荷转移。'},
  {id:'C05',step:'回收融合',term:'REGEN BLEND',dial:'充电上限',view:'电池充电保护、回收与液压制动扭矩分配',
   title:'电池充不进，谁来补制动力？',subtitle:'提高 SOC 或改变包温，看液压接手',
   sliders:[['SOC 电量',30,100,'%'],['电池温度',5,58,' °C'],['制动需求',0,100,'%']],
   presets:[['正常回收',70,28,80],['低温限充',70,8,80],['高温限充',70,52,80],['满电停充',100,28,80]],
   theory:'本例允许充电功率为 30 kW。SOC 超过 95% 后线性降额，100% 停充。电池温度在 15–45 °C 时允许全功率，向 5 °C 或 55 °C 线性降至零，区间外停充。各限制取最小值。\n制动扭矩以轮端正值表示，满需求为 800 N·m。轮速固定 60 rad/s，回收效率取 90%，电机折算轮端上限 600 N·m。可回收扭矩取需求、电机上限和充电上限 / (轮速 × 效率) 中的最小值。\n假设液压系统能补齐差额，未模拟低速退出、车轴附着限制、响应延迟与失效工况。实车须服从电池管理系统的动态限值。'}
 ];
 const initial=index=>({index,values:acts[index].presets[0].slice(1)});
 function combustion(lambda,advance,temp){
  const limit=28-.2*(temp-30)-12*(lambda-.9);
  const torque=75*303.15/(temp+273.15)*(1-3*(lambda-.9)**2-.0007*(advance-24)**2)-1.2*Math.max(0,advance-limit);
  const egt=870-1800*(lambda-1.04)**2+4*(24-advance)+.5*(temp-30);
  return {limit,torque,egt};
 }
 function fuel([lambda,advance,temp]){
  const air=95000*.00015*.92/(287*(temp+273.15))*1e6;
  const afr=14.7*lambda,pulse=.8+air/afr/3.5;
  const {limit,torque,egt}=combustion(lambda,advance,temp),fault=advance>limit+1e-9;
  return {afr,limit,torque,egt,fault,level:pulse/6,dial:pulse.toFixed(2),unit:'ms',
   metric:torque.toFixed(1)+' N·m',result:fault?'爆震预警 · 推迟点火':'点火在示例边界内',
   note:'排温 '+Math.round(egt)+' °C · 提前角边界 '+limit.toFixed(2)+'°。'+(fault?'降低进气温度也能增加余量。':'降低 λ 会延长喷油脉宽。')};
 }
 function apps([opening,error,duration]){
  const outside=error>10,time=outside?duration:0,trip=time>=100;
  return {outside,time,trip,fault:trip,level:time/100,dial:time,unit:'ms',
   metric:'Δ '+error+'%',result:trip?'扭矩切断 · 请求归零':outside?'超差计时中':'两路一致 · 计时清零',
   note:'第二路 '+(opening+error)+'%（未截断）。'+(trip?'连续超差已满 100 ms。':outside?'再持续 '+(100-time)+' ms 将切扭。':'偏差在 ±10% 容差带内。')};
 }
 function restrictor([rpm,pressure,cd]){
  const p=pressure*1000,rt=287*300;
  const factor=cd*Math.PI*.01**2*p*Math.sqrt(1.4/rt)*1000;
  const cap=factor/1.2**3,perRpm=p/rt*.00071/120*1000;
  const demand=perRpm*rpm,choked=demand>=cap,flow=Math.min(demand,cap);
  let lo=0,hi=1;
  for(let i=0;i<22;i++){
   const ma=(lo+hi)/2;
   if(factor*ma/(1+.2*ma*ma)**3<flow)lo=ma;
   else hi=ma;
  }
  const mach=choked?1:(lo+hi)/2,power=cap/13*43*.30;
  return {cap,perRpm,flow,choked,mach,power,level:mach,dial:mach.toFixed(2),unit:'Ma',
   metric:'上限 '+power.toFixed(1)+' kW',result:choked?'喉口壅塞 · 流量封顶':'亚声速 · 流量仍可增加',
   note:'当前 '+flow.toFixed(1)+' g/s，上限 '+cap.toFixed(1)+' g/s。约 '+Math.round(cap/perRpm)+' rpm 开始壅塞。'};
 }
 function traction([target,kp,loss]){
  const trace=[],commands=[];
  let delta=0,integral=0,last=0;
  for(let i=0;i<=300;i++){
   trace.push(target+delta);
   integral+=delta*.01;
   const u=kp*delta+4*integral+.012*(delta-last)/.01;
   commands.push(Math.max(-10,Math.min(30,u)));
   last=delta;
   // Delayed torque correction and a first-order wheel response.
   delta+=.1*((i>=30?loss*.35:0)-delta-(commands[i-13]||0));
   delta=Math.max(-target,delta);
  }
  const peak=Math.max(...trace),hunting=trace.slice(-51).some(v=>Math.abs(v-target)>1);
  const overshoot=Math.min(...trace)<target-.5;
  return {trace,peak,fault:hunting,level:peak/35,dial:peak.toFixed(1),unit:'%',
   metric:'目标 '+target+'%',result:!loss?'路面稳定':hunting?'持续振荡 · 降低 Kp':overshoot?'回调过冲后收敛':'平稳收敛',
   note:'末端滑移率 '+trace[300].toFixed(1)+'%。'+(hunting?'执行有延迟，收扭过猛会反复修正。':'对比轮速与车速，间距越大，滑移越多。')};
 }
 function blend([soc,temp,request]){
  const fraction=Math.max(0,Math.min(1,(100-soc)/5,(temp-5)/10,(55-temp)/10));
  const cap=30*fraction,total=request*8,regen=Math.min(total,600,cap*1000/(60*.9));
  const hydraulic=total-regen,charging=regen*60*.9/1000;
  const reason=[soc>95?'高电量':'',temp<15?'低温':temp>45?'高温':''].filter(Boolean).join('、');
  return {cap,total,regen,hydraulic,charging,fault:!!reason,level:fraction,dial:cap.toFixed(1),unit:'kW',
   metric:'回充 '+charging.toFixed(1)+' kW',result:reason?'电池保护 · '+reason+(cap?'限充':'停充'):!total?'无制动需求':hydraulic?'液压补足差额':'回收满足需求',
   note:'请求 '+total+' N·m，回收 '+Math.round(regen)+' N·m，液压 '+Math.round(hydraulic)+' N·m。'};
 }
 const sample=s=>[fuel,apps,restrictor,traction,blend][s.index](s.values);
 return {acts,initial,sample,combustion};
})();
