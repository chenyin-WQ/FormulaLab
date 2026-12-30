const brakeAnim=(()=>{
 const acts=[
  {id:'B01',step:'双主缸',term:'PEDAL RATIO',title:'同样一脚，小缸径压得更高',subtitle:'踏板放大脚力，平衡棒再分给双主缸',
   view:'踏板杠杆与前后双主缸剖面',dial:'前路管压',
   sliders:[['踏板力',150,600,' N',5],['杠杆比',3,6,'',.1],['主缸径',15.88,22.22,' mm',.01]],
   presets:[['基准踏板',350,5,19.05],['换小主缸',350,5,15.88],['重踩极限',600,6,15.88]],
   theory:'踏板杠杆比与双主缸液压\n脚力 × 有效杠杆比 = 平衡棒总推力。本幕沿用制动工坊示例，前、后推杆分别承担 70% 和 30%。两缸同径，管压 p = 推杆力 / (πd²/4)，1 N/mm² = 1 MPa。\n小缸径提高管压，输送同等液量需要更长行程。连杆与活塞位移仅作示意，忽略摩擦、挠曲和管路膨胀。脚力超过 450 N 或管压超过 12 MPa 时提示复核，这两个值是教学警戒线。'},
  {id:'B02',step:'平衡棒',term:'BRAKE BIAS',title:'刹得越狠，前轮分得越多',subtitle:'实际前偏低于理想值，后轮先到极限',
   view:'前后轴制动力理想抛物线与平衡棒实际直线',dial:'理想前偏',
   sliders:[['前/后偏置位置',35,65,'%',1],['减速度 g',.4,1.8,' g',.1],['质心高/轴距 h/L',.14,.28,'',.01]],
   presets:[['前轮先锁',63,.7,.2],['同时达限',62,.8,.2],['后轮先锁',48,1.2,.2]],
   theory:'平衡棒分配与抱死顺序\n静态前轴载荷占 46%。减速度取 z 倍重力加速度，理想前偏 β = 0.46 + z·h/L。用整车重量归一化，理想前后轴制动力分别为 zβ 和 z(1−β)，随 z 形成参数抛物线。\n本幕假设两路增益相同，滑块为实际前偏 b。直线上的点为 (zb, z(1−b))。虚线连接相同减速度的两点。相同路面附着下，b < β 时后轴附着利用率更高，先锁有甩尾风险。忽略气动载荷与左右差异。'},
  {id:'B03',step:'卡钳',term:'CLAMP FORCE',title:'管压相同，活塞越大夹得越紧',subtitle:'两侧刹车片一起把夹紧力变成扭矩',
   view:'对向卡钳、活塞与制动盘剖面',dial:'夹紧力',
   sliders:[['管路压力',2,12,' MPa',.1],['活塞直径',24,40,' mm'],['单侧活塞数',1,2,' 个']],
   presets:[['单侧一颗',5,28,1],['单侧两颗',5,28,2],['升高管压',10,32,2]],
   theory:'管压传递与卡钳夹紧力\n假设静液管路无压降，对向固定卡钳两侧各 n 颗同径活塞。两片法向力之和 F = 2pnπd²/4，p 取 MPa，d 取 mm，得 N。单盘制动扭矩 T = F·μ片·r，摩擦系数取 0.45，有效半径取 86 mm。\n面积增大也增加需液量。连续制动时摩擦片可能热衰退，制动液沸腾会产生可压缩气泡。仅凭管压无法预测温度或沸腾。'},
  {id:'B04',step:'BSPD',term:'BSPD / SDC',title:'重刹还在给电，半秒后断开',subtitle:'两路信号同时有效，硬件才开始计时',
   view:'硬制动与功率比较器、与门、延时及锁存断路',dial:'连续重叠',
   sliders:[['制动压力',0,8,' MPa',.1],['输入功率',0,12,' kW',.1],['持续时间',0,1,' s',.01]],
   presets:[['仅重刹',4,2,0],['短时重叠',4,8,.3],['持续冲突',4,8,.8]],
   theory:'BSPD 5 kW / 0.5 s 硬件跳闸时序\n本幕用制动压力 ≥ 3 MPa 模拟 Hard Brake。与门条件为 Hard Brake AND Power > 5 kW。持续时间表示两信号在本次工况下连续重叠的时间，任一条件不满足则有效计时归零。达到 0.50 s 即锁存 SDC OPEN。松开踏板也不复位，点击「重置参数」模拟重新上电。\n比较符号及压力阈值为教学设定，实际传感器标定、时间边界和复位要求依赛事而异。图示为独立硬件逻辑，未模拟电路容差与传感器故障。'},
  {id:'B05',step:'抱死测试',term:'STOPPING',title:'湿地更容易锁轮，也更难停住',subtitle:'分开看建压滑行和轮胎制动的距离',
   view:'四轮抱死能力、当前路面与湿地参考停车距离',dial:'停车距离',
   sliders:[['初速度',40,100,' km/h'],['路面附着 μ',.5,1.5,'',.01],['建压延迟',.08,.35,' s',.01]],
   presets:[['高附着',80,1.4,.12],['湿地',80,.6,.12],['建压慢',80,.6,.35]],
   theory:'四轮抱死测试与湿地制动距离\n距离估算假设平路直线、从踩下踏板开始，建压期间匀速，此后恒定减速度 μg。总距离 = v·延迟 + v²/(2μg)，v 为 m/s，g = 9.81 m/s²。湿地参考固定 μ = 0.60。未计驾驶员反应、气动阻力或锁轮滑动损失。\n指示器单独估算能否锁轮。假设左右对称、前后轴制动力上限分别为车重的 0.80 和 0.40 倍。在目标减速度 μg 下，前轴载荷占比为 0.46 + 0.18μ。轴制动力上限达到 μ 倍该轴载荷即标为可锁。距离按理想附着极限计算，指示灯不能代替实车测试。'}
 ];
 const area=d=>Math.PI*d*d/4;
 const ideal=(z,h)=>.46+z*h;
 function pedal([force,ratio,d]){
  const push=force*ratio,front=.7*push/area(d),rear=.3*push/area(d);
  const warnings=[];
  if(force>450)warnings.push('踏板过重');
  if(front>12)warnings.push('密封超压警告');
  return {push,front,rear,fault:!!warnings.length,level:front/14,dial:front.toFixed(2),unit:'MPa',
   metric:'推力 '+push.toFixed(0)+' N',result:warnings.join(' · ')||'前后双回路建压',
   note:'推力前 70% / 后 30%。'+(front>12?'前路超过 12 MPa，复核密封耐压。':force>450?'脚力超过 450 N，试着增加杠杆比。':'缩小缸径可提高管压，也会增加所需行程。')};
 }
 function bias([pct,z,h]){
  const target=ideal(z,h),delta=pct-100*target,same=Math.abs(delta)<1e-8,fault=!same&&delta<0;
  return {target,fault,same,level:target,dial:(target*100).toFixed(1),unit:'%',
   metric:'前 '+pct+' / 后 '+(100-pct),result:same?'前后同时达限':fault?'R locks first! 后轮先锁':'前轮先锁',
   note:fault?'后轴先失去侧向抓地，有甩尾风险。增加前偏。':same?'前后轮附着利用率相同。':'减速度越大，载荷越向前转移。试着提高减速度。'};
 }
 function caliper([p,d,n]){
  const clamp=2*p*area(d)*n/1000,torque=clamp*.45*86;
  return {clamp,torque,level:clamp/62,dial:clamp.toFixed(2),unit:'kN',
   metric:torque.toFixed(1)+' N·m',result:'单盘制动扭矩',
   note:'片摩擦系数 0.45，有效半径 86 mm。连续重刹须防刹车片热衰退与制动液沸腾。'};
 }
 function bspd([p,kw,t],latched){
  const hard=p>=3,power=kw>5,both=hard&&power,time=both?t:0,trip=latched||time>=.5;
  return {hard,power,both,time,trip,fault:trip,level:time/.5,dial:time.toFixed(2),unit:'s',
   metric:trip?'SDC OPEN':'SDC CLOSED',result:trip?'跳闸已锁存':both?'与门导通 · 计时中':'条件未同时满足',
   note:trip?'撤去输入仍保持断开。重置参数可模拟重新上电。':'示例重刹线 3 MPa。功率须超过 5 kW，连续重叠满 0.50 s 才跳闸。'};
 }
 function stopping([speed,mu,delay]){
  const v=speed/3.6,build=v*delay,brake=v*v/(2*mu*9.81),total=build+brake,wet=build+v*v/(2*.6*9.81);
  const frontShare=ideal(mu,.18),front=mu*frontShare<=.80,rear=mu*(1-frontShare)<=.40;
  const count=2*Number(front)+2*Number(rear);
  return {build,brake,total,wet,front,rear,fault:count<4,level:total/90,dial:total.toFixed(1),unit:'m',
   metric:'湿地 '+wet.toFixed(1)+' m',result:count+' / 4 轮可抱死',
   note:'湿地参考 μ = 0.60。'+(count<4?'示例制动力不足以锁住四轮，表盘为理想距离下限。':'可锁轮不代表停车距离更短。表盘按当前附着估算。')};
 }
 const initial=index=>({index,values:acts[index].presets[0].slice(1),latched:false});
 const sample=s=>[pedal,bias,caliper,bspd,stopping][s.index](s.values,s.latched);
 return {acts,initial,sample,ideal};
})();
