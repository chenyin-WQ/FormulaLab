const fsacAnim=(()=>{
 const acts=[
  {id:'A01',step:'锥桶感知',title:'雨雾里，还能看清几对锥桶？',subtitle:'激光雷达测距离，相机辨颜色',
   view:'俯视融合视场，左蓝右黄，橙色起点',dial:'融合前视',
   sliders:[['有效视距',8,25,' m'],['雾雨衰减',0,60,'%'],['帧率',10,30,' Hz']],
   presets:[['晴天',25,0,30],['降帧',25,0,10],['浓雾',20,55,15]],
   theory:'前视距离 = 有效视距 × (1 − 雾雨衰减)。扇形表示雷达和相机的共同视场，12 m 虚线是示例预警线。橙桶标出起点，车向右开，左侧蓝桶、右侧黄桶。\n假设以 15 m/s 行驶，每帧前进 15 ÷ 帧率 米。按固定的锥桶样本演示漏检和杂波，低帧率和雨雾会增加匹配失败的机会。圈出的是融合成功的锥桶，叉号表示漏检。统计覆盖整段 18 个锥桶，含视场外目标，未使用实车检测数据。'},
  {id:'A02',step:'纯跟踪',title:'盯得太近，方向盘会来回摆吗？',subtitle:'Delaunay 找中线，纯跟踪选目标',
   view:'弯道三角网、中心线与 Pure Pursuit 前视圆弧',dial:'前轮转角',
   sliders:[['前视距离 Ld',2.5,8,' m',.1],['入弯车速',30,80,' km/h'],['弯道半径',8,25,' m']],
   presets:[['稳定跟踪',5,45,16],['短前视',2.5,75,16],['长前视',8,45,8]],
   theory:'蓝黄两列锥桶等角度布置。每个环形小段的四点共圆，Delaunay 可任选一条对角线。取成对异色锥桶连线的中点，拟合圆弧中心线。\n纯跟踪（Pure Pursuit）在中线上选取与后轴相距 Ld 的点。设轴距 1.55 m，车头向弯外偏 2°，目标方位角 α = asin(Ld / 2R) + 2°。前轮转角 δ = atan(2 × 1.55 × sin α / Ld)，误差相对理想转角 atan(1.55 / R)。\n用 Ld / 车速 < 0.24 s 提示震荡风险，用弦与圆弧间最大偏差 > 0.60 m 提示切弯风险。两者是教学指标，未模拟轮胎侧偏或闭环稳定性。'},
  {id:'A03',step:'气压制动',title:'急停指令发出后，还要滑多远？',subtitle:'EBS 双回路，先算延迟再算制动',
   view:'EBS 储气瓶、电磁阀、双回路执行器与停车距离',dial:'停车距离',
   sliders:[['气瓶压力',4,8.5,' bar',.1],['初速度',30,90,' km/h'],['触发延迟',.1,.4,' s',.01]],
   presets:[['双路正常',7.5,40,.15],['低压预检',4.4,40,.15],['高速急停',8.5,80,.35]],
   theory:'储气瓶向两条支路供气。假设 A、B 路分别损失 0.3、0.6 bar，执行端各需至少 4 bar 才通过本例预检。双路分别判定，预检失败仍显示停车距离外推值。\n假定减速度 a = 两路平均压力 × 1.6 m/s²/bar，上限 12 m/s²。初速 v 换算为 m/s，停车距离 = v × 触发延迟 + v² / (2a)。金色表示等待制动力建立，随后按恒减速度制动。\n本例用停车距离 < 10 m 作对比，临界值按未舍入的距离判定。该包络仅用于教学，未计地面附着、坡度或泄漏。'},
  {id:'A04',step:'远程急停',title:'心跳失联，车会自己停下吗？',subtitle:'RES 触发急停，ASSI 灯色报告状态',
   view:'无人系统状态机、ASSI 灯与 RES 看门狗',dial:'心跳延迟',
   sliders:[['状态阶段',0,4,''],['心跳延迟',0,600,' ms'],['RES 信号强度',0,100,'%']],
   presets:[['关闭',0,0,100],['预检通过',1,60,95],['R2D 行驶',2,85,85],['RES 急停',3,90,70],['完赛',4,60,90]],
   theory:'拖动阶段选择独立的状态快照。ASMS 关闭时熄灯。打开 ASMS 且 EBS 预检通过后进入 Ready，黄灯常亮。R2D 触发后进入 Driving，黄灯闪烁。正常停车完赛为 Finished，蓝灯常亮。\n在 Ready 或 Driving 下，RES 信号降至 0% 或心跳延迟超过 500 ms，本例看门狗强制进入 Emergency，触发 EBS，蓝灯闪烁。也可直接选 RES 急停。\n急停与正常完赛是两条独立分支。演示切换的是快照，实车急停后须按规程复位与重新预检。减弱动态效果时用文字标明闪烁。'},
  {id:'A05',step:'路径规划',title:'快了半秒，会不会碰到锥桶？',subtitle:'75 m 直线与八字绕环，叠看定位漂移',
   view:'75 m 加速和八字绕环的理想与偏移轨迹回放',dial:'单环时间',
   sliders:[['横向加速度上限',.5,1.4,' g',.1],['纵向加速度',.4,1.1,' g',.1],['定位漂移',0,.35,' m',.01]],
   presets:[['理想路径',.8,.6,0],['提高加速度',1.3,1,.12],['定位偏移',1.3,1,.30]],
   theory:'重力加速度取 9.81 m/s²。从静止恒加速到 75 m，用时 √(150 / 纵向加速度)。八字绕环由两个半径 9 m 的相切圆组成。匀速单环用时 2π√(半径 / 横向加速度上限)，完整八字为两环。未计起步、换向和轮胎联合附着。\n青线为理想轨迹，虚线为整体侧移后的轨迹。为看清差异，图中把漂移放大显示。假设车身外侧仅余 0.20 m 净空，超过即提示碰桶风险。时间按理想路径计算，不含罚时。\n回放将两项各自的用时归一到同一进度，直线为匀加速，绕环为匀速。'}
 ];
 const initial=index=>({index,values:acts[index].presets[0].slice(1)});
 function sense([range,fog,hz]){
  const reach=range*(100-fog)/100,loss=(30-hz)/100+fog/300;
  const cones=[];
  for(let i=0;i<9;i++){
   const x=5+i*2.45;
   for(const side of [-1,1]){
    const visible=Math.hypot(x,1.5)<=reach;
    const hit=visible&&(i===0||((i*37+side*13+100)%100)/100>=loss);
    cones.push({x,side,hit,start:i===0});
   }
  }
  const missed=cones.filter(c=>!c.hit).length,ghosts=Math.floor(loss*6);
  const fault=reach<12,metric='误检 '+ghosts+' · 漏检 '+missed;
  return {cones,reach,ghosts,fault,metric,dial:reach.toFixed(2),unit:'m',level:reach/25,
   result:fault?'前视不足 12 m · 请减速':'前视达到 12 m 参考线',
   note:'每帧前进 '+(15/hz).toFixed(2)+' m。'+(missed?'红叉包含视场外的锥桶。':'18 个锥桶都完成了匹配。'),
   description:metric+'，前视 '+reach.toFixed(2)+' m'};
 }
 function follow([ld,speed,r]){
  const alpha=Math.asin(ld/(2*r))+Math.PI/90;
  const steering=Math.atan(3.1*Math.sin(alpha)/ld)*180/Math.PI;
  const error=steering-Math.atan(1.55/r)*180/Math.PI;
  const preview=ld*3.6/speed,sag=r-Math.sqrt(r*r-ld*ld/4);
  const short=preview<.24,long=sag>.6;
  const metric='转角差 +'+error.toFixed(2)+'°';
  return {ld,r,alpha,preview,sag,metric,error,fault:short||long,level:steering/15,dial:steering.toFixed(2),unit:'°',
   result:short?'前视时间短 · 震荡风险':long?'弯内偏差大 · 切弯风险':'前视时间与弯内偏差适中',
   note:short?'试着增大 Ld，给转向留出时间。':long?'缩短 Ld，让目标靠近当前弯段。':'青线穿过中点，金弧指向目标。车头向外偏了 2°。',
   description:metric+'，前视 '+preview.toFixed(2)+' s'};
 }
 function brake([pressure,speed,delay]){
  // Subtract in tenths of a bar so 4.6 − 0.6 passes the 4 bar check.
  const lines=[3,6].map(loss=>(Math.round(pressure*10)-loss)/10);
  const ok=lines.every(p=>p>=4);
  const v=speed/3.6,a=Math.min(12,.8*(lines[0]+lines[1]));
  const coast=v*delay,stop=coast+v*v/(2*a),over=stop>=10;
  const metric='减速度 '+a.toFixed(2)+' m/s²';
  const dial=!over&&stop.toFixed(2)==='10.00'?'<10.00':stop.toFixed(2);
  return {lines,coast,stop,metric,fault:!ok||over,level:stop/10,dial,unit:'m',
   result:(ok?'双路通过':'预检失败')+(over?' · 停车 ≥ 10 m':' · 停车 < 10 m'),
   note:'延迟滑行 '+coast.toFixed(2)+' m，制动 '+(stop-coast).toFixed(2)+' m。'+(ok?'':'检查低于 4 bar 的支路。'),
   description:lines.map(p=>p.toFixed(1)).join(' / ')+' bar，停车 '+dial+' m'};
 }
 const stages=['AS Off','Ready','Driving','Emergency','Finished'];
 function safety([request,delay,signal]){
  const trip=(request===1||request===2)&&(delay>500||signal===0);
  const state=trip?3:request,fault=state===3;
  const lamp=['熄灭','黄灯常亮','黄灯闪烁','蓝灯闪烁','蓝灯常亮'][state];
  return {state,signal,trip,lamp,fault,metric:stages[state],level:delay/600,dial:delay,unit:'ms',
   result:trip?'看门狗触发 · EBS 急停':'ASSI · '+lamp,
   note:trip?(delay>500?'心跳超过 500 ms':'RES 信号丢失')+'，切断驱动，ASSI 蓝灯闪烁。':
    ['ASMS 关闭，驱动未使能。','ASMS 开启，EBS 预检通过，等待 R2D。','试把心跳延迟调到 501 ms。','RES 急停，切断驱动并触发 EBS。','正常停车，任务结束。'][state],
   description:stages[state]+'，'+lamp+'，信号 '+signal+'%'};
 }
 function plan([lat,lon,drift]){
  const sprint=Math.sqrt(150/(lon*9.81)),lap=2*Math.PI*Math.sqrt(9/(lat*9.81)),fault=drift>.2;
  const metric='75 m · '+sprint.toFixed(2)+' s';
  return {sprint,lap,drift,fault,metric,level:lap/9,dial:lap.toFixed(2),unit:'s',
   result:fault?'漂移超过 0.20 m · 碰桶风险':'漂移在 0.20 m 余量内',
   note:'完整八字约 '+(2*lap).toFixed(2)+' s。青线为理想路径，虚线放大显示漂移。',
   description:metric+'，单环 '+lap.toFixed(2)+' s，漂移 '+drift.toFixed(2)+' m'};
 }
 function sample({index,values}){
  return [sense,follow,brake,safety,plan][index](values);
 }
 return {acts,initial,sample,stages};
})();
