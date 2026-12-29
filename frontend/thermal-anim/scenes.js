const thermalAnim=(()=>{
 const acts=[
  {id:'H01',step:'水箱风道',title:'风穿过芯体，热才排得走',subtitle:'拉低进气风速，观察压差和水温',
   view:'水箱散热与风道压差，冷风穿过芯体后升温',dial:'稳态水温',
   sliders:[['进气风速',10,100,' km/h'],['迎风面积',.04,.14,' m²',.01],['产热功率',10,40,' kW']],
   presets:[['直道迎风',70,.09,25],['低速重载',35,.09,30],['加大芯体',35,.14,30]],
   theory:'风道把部分动压转成芯体两侧的静压差。取空气密度 1.18 kg/m³，Δp = 0.65 ρv²/2。芯体阻力系数取 2.6，穿芯风速 u = √(2Δp/2.6ρ)，空气质量流量为 ρAu。\n环境 30 °C，换热有效度取 0.58。热端稳态温度按 30 + Q/(0.58 × ρAu × 1.005) 估算，Q 用 kW。冷却液流量固定为 0.45 kg/s，比热 4.18 kJ/(kg·K)，进出口温差 ΔT = Q/(0.45 × 4.18)。\n105 °C 是本幕沸腾预警线。超过后显示单相模型所需的平衡温度，实际系统可能已沸腾。加压与海拔的影响见 H05。'},
  {id:'H02',step:'制动热衰',title:'上一脚的热，还留在盘里',subtitle:'连续重刹，峰值一次比一次高',
   view:'制动盘瞬态热冲击、摩擦环温度与连续重刹曲线',dial:'盘温峰值',
   sliders:[['连续重刹次数',1,12,' 次'],['制动盘厚度',3.5,6.5,' mm',.1],['散热风道风速',20,100,' km/h']],
   presets:[['单次重刹',1,5,50],['薄盘连刹',10,4,30],['厚盘强冷',10,6.5,100]],
   theory:'单盘每次吸热 64 kJ，等效钢盘质量按每毫米厚 0.27 kg 估算，比热 500 J/(kg·K)。重刹瞬间升温 ΔT = 64000/(mc)。\n每两脚间隔 6 s，按 T = 30 + (T峰 − 30) exp[−6G/(mc)] 冷却，G = 4 + 0.10v W/K，v 用 km/h。图中外圈表示较热的摩擦带，未求解径向导热与辐射。\n650 °C 为示例热衰退预警线。实际摩擦系数还取决于摩擦片配方、盘面状态和温度历程。'},
  {id:'H03',step:'电池耐久',title:'电流翻倍，焦耳热变四倍',subtitle:'跑完 22 km 前，会碰到 60 °C 吗？',
   view:'电池包焦耳热与 22 km 耐久温度曲线，红线为 60 °C',dial:'终温外推',
   sliders:[['RMS 放电电流',40,160,' A'],['电芯内阻',10,40,' mΩ'],['冷却风速',0,15,' m/s']],
   presets:[['巡航',80,20,6],['大电流',115,20,6],['加强风冷',115,20,15]],
   theory:'假设 96 串 8 并，各支路均流，电芯内阻恒定。整包产热 Q = 96 × 8 × (I/8)² × R，R 用 Ω。\n均速 60 km/h，22 km 用时 1320 s。初温和环境均为 30 °C，等效热容 C = 46 kJ/K，热导 G = 18 + 6v W/K。温度 T = 30 + (Q/G)[1 − exp(−Gt/C)]，计算时 C 换算为 J/K。\n本幕按 60 °C 规则红线模拟热切断，虚线为假设继续放电的外推。未模拟电芯间温差、断电后余热或保护延时。实车应核对当季规则与电芯数据表，采用更严的温度限制。'},
  {id:'H04',step:'三点胎温',title:'胎面哪里热，先看三个点',subtitle:'中间对比两肩，内侧对比外侧',
   view:'轮胎工作温度窗与内、中、外三点胎温诊断',dial:'最高胎温',
   sliders:[['冷胎压',60,140,' kPa'],['外倾角',-4,.5,'°',.1],['路面温度',15,55,' °C']],
   presets:[['均匀入窗',100,-1.5,35],['胎压偏高',135,-1.5,35],['胎压偏低',65,-1.5,35],['负外倾过大',100,-4,35]],
   theory:'示例工作窗 70–90 °C，参照冷胎压 100 kPa、外倾角 −1.5°。取基温 B = 80 + 0.7(路温 − 35)，压力项 p = 0.4(胎压 − 100)，外倾项 c = −6(外倾角 + 1.5)。\n内、中、外三点温度分别为 B − p/2 + c、B + p、B − p/2 − c。中间比两肩均值高出 6 °C 以上提示过充，低 6 °C 以上提示欠充。内外差超过 10 °C 时优先检查外倾。\n系数仅用于演示趋势。实测要统一停车后采样时间，并结合热胎压、载荷、弯向和轮胎厂商数据判断。'},
  {id:'H05',step:'加压沸点',title:'水箱盖加压，沸点抬高多少？',subtitle:'从常压调到 1.1 bar，再升高海拔',
   view:'加压水箱盖开启表压与沸点曲线，对比 110 °C 冷却液和泵入口压力',dial:'开启时沸点',
   sliders:[['盖阀开启压力',0,1.8,' bar',.1],['乙二醇比例',0,50,'%'],['海拔高度',0,3000,' m',50]],
   presets:[['海平面 1.1 bar',1.1,0,0],['高原常压',0,0,2500],['高原加压',1.1,0,2500]],
   theory:'横轴是盖阀开启表压。开启时绝压 = 当地大气压 + 表压。按标准大气近似，当地气压为 1.01325(1 − 0.000022557h)⁵·²⁵⁶ bar。实际回路压力可能低于开启值。\n用 Antoine 关系 log₁₀ P = 5.08354 − 1663.125/(T − 45.622) 估算纯水蒸气压，P 用 bar，T 用 K。系数取自 NIST Chemistry WebBook 水条目（344–373 K），高温段为教学外推。每 1% 乙二醇体积分数粗略上移 0.16 °C，仅作物性对比，比赛用液须核对规则。\n冷却液固定 110 °C。假设泵入口比盖下低 0.15 bar，若入口绝压不高于液体蒸气压，提示汽蚀风险。实车须结合泵曲线校核必需汽蚀余量。'}
 ];
 const initial=index=>({index,values:acts[index].presets[0].slice(1)});
 function radiator([speed,area,power]){
  const dp=.65*1.18*(speed/3.6)**2/2;
  const flow=1.18*area*Math.sqrt(2*dp/(2.6*1.18));
  const delta=power/(.45*4.18),temp=30+power/(.58*flow*1.005),fault=temp>105;
  return {temp,dp,flow,delta,fault,level:temp/150,metric:'ΔT '+delta.toFixed(1)+' °C',
   result:fault?'沸腾风险 · 超过 105 °C':'低于 105 °C 沸腾预警线',
   note:fault?'表盘为单相外推值。增大迎风面积或提高风速，降低所需平衡水温。':'每秒有 '+flow.toFixed(2)+' kg 空气穿过芯体。ΔT 是冷却液流过水箱的降温幅度。'};
 }
 function brake([count,thickness,speed]){
  const capacity=thickness*.27*500,rise=64000/capacity,k=(4+.1*speed)/capacity;
  const points=[[0,30]];
  let temp=30;
  for(let i=1;i<=count;i++){
   for(let j=1;j<=6;j++)points.push([i-1+j/6,30+(temp-30)*Math.exp(-j*k)]);
   temp=points[points.length-1][1]+rise;
   points.push([i,temp]);
  }
  const fault=temp>650;
  return {temp,points,fault,level:temp/1000,metric:'每脚 +'+rise.toFixed(1)+' °C',
   result:fault?'热衰退风险 · 超过 650 °C':'峰值未超 650 °C',
   note:fault?'两次制动间来不及散热。增厚制动盘可减小每脚温升。':'风道影响两脚之间的降温，盘厚决定同样热量会让盘温跳升多少。'};
 }
 function battery([current,resistance,speed]){
  const power=96*8*(current/8)**2*resistance/1000,g=18+6*speed;
  const at=km=>30+power/g*(1-Math.exp(-g*km*60/46000));
  const temp=at(22),fault=temp>=60;
  const cutoff=fault?-46000*Math.log1p(-30*g/power)/(60*g):null;
  return {temp,power,at,cutoff,fault,level:temp/90,metric:(power/1000).toFixed(2)+' kW',
   result:fault?'触及 60 °C · 热切断':'22 km 内未触及红线',
   note:fault?'约 '+cutoff.toFixed(1)+' km 触发保护。虚线和表盘显示持续放电的假设结果。':'表盘显示耐久终温。试着增加电流，观察整包发热功率如何变化。'};
 }
 function tire([pressure,camber,road]){
  const temp=80+.7*(road-35),p=.4*(pressure-100),c=-6*(camber+1.5);
  const band=[temp-p/2+c,temp+p,temp-p/2-c];
  const outside=band.some(v=>v<70||v>90);
  const result=c>5?'内侧热 · 负外倾过大':c< -5?'外侧热 · 检查外倾':
   p>4?'中间热 · 胎压偏高':p< -4?'两肩热 · 胎压偏低':outside?'胎温超出工作窗':'三点均匀 · 在窗内';
  const hottest=Math.max(...band);
  return {temp:hottest,band,fault:outside||Math.abs(c)>5||Math.abs(p)>4,level:(hottest-40)/80,
   metric:'内外差 '+Math.abs(2*c).toFixed(1)+' °C',result,
   note:'中间比两肩平均'+(p>=0?'高 ':'低 ')+Math.abs(1.5*p).toFixed(1)+' °C。'+(outside?'至少一点偏离 70–90 °C。':'三点都在 70–90 °C 内。')};
 }
 function cap([pressure,glycol,altitude]){
  const ambient=1.01325*(1-.000022557*altitude)**5.256,shift=.16*glycol;
  const at=bar=>1663.125/(5.08354-Math.log10(ambient+bar))+45.622-273.15+shift;
  const vapor=10**(5.08354-1663.125/(110-shift+273.15-45.622));
  const temp=at(pressure),margin=ambient+pressure-.15-vapor,fault=margin<=0;
  return {temp,at,ambient,margin,fault,level:(temp-80)/65,metric:'余压 '+margin.toFixed(2)+' bar',
   result:temp<=110?'沸腾与汽蚀风险':fault?'泵入口有汽蚀风险':'泵入口高于蒸气压',
   note:'盖阀开启时绝压 '+(ambient+pressure).toFixed(2)+' bar。泵入口再降 0.15 bar，余压按液温 110 °C 计算。'};
 }
 function sample({index,values}){
  const m=[radiator,brake,battery,tire,cap][index](values);
  return {...m,dial:m.temp.toFixed(1),unit:'°C'};
 }
 return {acts,initial,sample};
})();
