const aeroAnim=(()=>{
 const speed=['车速 v',40,120,80,' km/h'];
 const acts=[
  {id:'A01',step:'升阻比',title:'车速翻倍，下压力变四倍',subtitle:'阻力也变四倍。用 L/D 比效率',
   view:'侧视赛车，向下为下压力 L，向右为阻力 D',dial:'下压力和阻力随车速的平方增长',
   sliders:[['车速 v',10,120,80,' km/h'],['下压 CL·A',.5,4.5,3,' m²',.05],['阻力 CD·A',.5,2,1,' m²',.05]],
   presets:[['低速',40,3,1],['速度翻倍',80,3,1],['减阻',80,3,.75]],
   theory:'取空气密度 ρ = 1.225 kg/m³。v 换算为 m/s 后，动压 q = ρv²/2。下压力 L = q·CL·A，阻力 D = q·CD·A，这里 CL 取向下为正。忽略俯仰和垂向加速度，四轮法向载荷的增量合计为 L。箭头按各自量程绘制。'},
  {id:'A02',step:'气动平衡',title:'压力中心前移，车尾更易滑',subtitle:'对照 CoP 与重心 CG 的位置',
   view:'侧视车的前后轴之间，比较压力中心与重心的纵向位置',dial:'前轴气动占比与静载占比',
   sliders:[['前翼 CL·A',.2,2,1.1,' m²',.05],['后翼 CL·A',.4,2.5,1.4,' m²',.05],['CG 前轴占比',40,55,48,'%']],
   presets:[['后偏稳定',.9,1.6,48],['中性',1.2,1.3,48],['前偏过度',1.65,1.1,48]],
   theory:'把两翼等效到前后轴，忽略底板贡献和阻力矩。前轴气动占比 = 前翼 CL·A / 两翼 CL·A 之和。它比前轴静载占比高时，CoP 在 CG 之前。这里以相差不超过 1 个百分点为中性带。实际转向还受轮胎、侧倾刚度和车速影响。'},
  {id:'A03',step:'地面效应',title:'底板贴近地面，气流加速',subtitle:'太低或扩张太急，吸力会骤降',
   view:'侧箱下方的文丘里通道，展示喉部负压与扩散段回流',dial:'喉部相对环境的静压差',
   sliders:[['离地高度',15,90,38,' mm'],['扩散器角度',4,18,10,'°'],speed],
   presets:[['附着',38,10,80],['角度过大',38,17,80],['底板过低',18,10,80]],
   theory:'喉部流速用离地高度、扩散角和来流速度估算，ΔP = 喉部静压 − 环境静压。蓝色越亮，负压越强。图中放大了离地间隙。设扩散角大于 14° 或高度低于 22 mm 时发生分离，负压幅值降至附着估算值的 32%。门槛仅用于演示。'},
  {id:'A04',step:'规则包络',title:'先找轮胎边界，再量空套',subtitle:'2026 · 干胎直行，无车手测量',
   view:'俯视与侧视图标出前伸、后伸、后高和前翼到轮胎的净空',dial:'四项尺寸的最小安全余量',
   sliders:[['前外伸',500,760,660,' mm'],['后翼高度',1000,1280,1150,' mm'],['后外伸',180,300,220,' mm'],['轮胎净空',40,100,85,' mm']],
   presets:[['留余量',660,1150,220,85],['刚好压线',700,1200,250,75],['四项越界',740,1250,280,55]],
   theory:'T9.3.1 规定测量姿态。T9.4.1 从前后轮胎最外端量外伸，T9.6.1 从地面量头枕平面后的高度。T2.1.2 要求在轮胎宽度内保留前后各 75 mm 的排除区，本图调节前翼后缘到前胎的距离。还需核查宽度、前部限高及其他排除区。'},
  {id:'A05',step:'尾翼 DRS',title:'直道开翼减阻，弯中合翼增压',subtitle:'有效攻角超过 16°，警惕失速',
   view:'尾翼剖面和尾流，打开 DRS 时襟翼转平',dial:'横轴 CD，纵轴 CL，亮点为当前工况',
   sliders:[['尾翼攻角',0,22,12,'°'],speed],
   presets:[['弯中合翼',12,80,false],['直道开翼',12,110,true],['失速',20,80,false]],
   theory:'DRS 开启时把等效攻角降低 10°，最低为 0°。极曲线采用示意系数，超过 16° 后升力系数下降、阻力系数上升。按轮上功率 45 kW、基础 CD·A 0.9 m²、翼面积 0.8 m² 估算仅受风阻限制的极速。假设车重 300 kg、摩擦系数恒定，以尾翼下压力与车重之比估算弯中抓地增益。'}
 ];
 function initial(index){
  return {index,values:acts[index].sliders.map(row=>row[3]),open:false,time:0};
 }
 const q=v=>.5*1.225*(v/3.6)**2;
 function polar(angle){
  const loss=Math.max(0,angle-16);
  const cl=(.24+.1*Math.min(16,angle))*(1-.09*loss);
  return {cl,cd:.075+.105*cl*cl+.105*loss};
 }
 function sample({index,values,open}){
  const [a,b,c,d]=values;
  if(index===0){
   const L=q(a)*b,D=q(a)*c;
   return {L,D,metric:'L/D '+(b/c).toFixed(2),result:'轮胎法向载荷 +'+Math.round(L)+' N',
    note:'四轮合计增加约 '+(L/9.81).toFixed(1)+' kgf。克服风阻需要 '+(D*a/3600).toFixed(2)+' kW。'};
  }
  if(index===1){
   const cop=100*a/(a+b),bias=+(cop-c).toFixed(6),fault=bias>1;
   return {cop,bias,fault,metric:'前轴 '+cop.toFixed(1)+'%',result:fault?'X  前偏 · 转向过度风险':bias< -1?'后偏 · 转向不足，趋稳':'中性 · 气动与静载匹配',
    note:bias===0?'前轴气动占比与静载占比相同。':'前轴气动占比较静载占比'+(bias>0?'高 ':'低 ')+Math.abs(bias).toFixed(1)+' 个百分点。'};
  }
  if(index===2){
   const over=[a<22,b>14],fault=over.some(Boolean);
   const ratio=1+32/(a+15)*(.55+b/24);
   const dp=q(c)*(1-ratio**2)*(fault ? .32 : 1);
   return {dp,over,fault,metric:'ΔP '+Math.round(dp)+' Pa',
    result:fault?'X  '+(over.every(Boolean)?'过低且过陡':over[0]?'底板过低':'角度过大')+' · 气流分离':'气流附着 · 喉部低压',
    note:'示意失速边界为高度 < 22 mm 或扩散角 > 14°。'};
  }
  if(index===3){
   const margins=[700-a,1200-b,250-c,d-75],over=margins.map(n=>n<0);
   const count=over.filter(Boolean).length,min=Math.min(...margins);
   return {margins,over,fault:count>0,metric:'最小余量 '+min+' mm',result:count?'X  '+count+' 项越界':'四项尺寸均在界内',
    note:'T9.3.1 测量姿态 · T9.4.1 外伸 · T9.6.1 后高 · T2.1.2 轮胎排除区'};
  }
  const angle=Math.max(0,a-(open?10:0)),{cl,cd}=polar(angle);
  const top=3.6*Math.cbrt(90000/(1.225*(.9+.8*cd))),grip=100*q(b)*cl*.8/(300*9.81);
  return {angle,cl,cd,top,grip,fault:angle>16,over:[angle>16],metric:'极速 ≈ '+Math.round(top)+' km/h',
   result:(angle>16?'X  失速 · ':'')+'弯中抓地 +'+grip.toFixed(1)+'%',
   note:'DRS '+(open?'开启':'关闭')+' · 有效攻角 '+angle+'° · CL/CD = '+(cl/cd).toFixed(2)};
 }
 return {acts,initial,sample,polar};
})();
