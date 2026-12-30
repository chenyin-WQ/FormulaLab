const suspensionAnim=(()=>{
 const acts=[
  {id:'S01',step:'外倾角',term:'CAMBER',title:'弯中外侧轮，胎面贴平了吗？',subtitle:'增加侧倾，看接地压力往哪边移',
   view:'前视外侧轮、路面与接地印迹',dial:'侧向抓地效率',
   sliders:[['静态外倾角',-4,1,'°',.1],['车身侧倾角',0,4,'°',.1],['外倾增益系数',.2,1,'',.05]],
   presets:[['直线',-1.5,0,.5],['侧倾过大',-1.5,4,.25],['补偿侧倾',-1.5,4,.6]],
   theory:'外倾角 Camber 从车轮正面观察。轮顶向车身内侧倾为负。图中右侧为弯外，轮胎和车身的倾角放大 3 倍。\n弯外轮外倾 γ = 静态外倾 + 侧倾角 × (1 − 增益系数)。增益系数表示悬架压缩抵消了多少侧倾。外倾转正时，外肩压力增大。\n为单独演示倾斜的影响，假设胎面平贴时抓地最佳，效率取 exp[−(γ/4°)²]。印迹色带表示相对压力。实胎最佳外倾受胎体变形、载荷和胎压影响。'},
  {id:'S02',step:'前束角',term:'TOE',title:'轮尖向外，入弯更敏锐',subtitle:'换成内八，比较直线稳定性',
   view:'俯视四轮，前轮滚动方向与横向滑移分量',dial:'横向滑移速度',
   sliders:[['前束角',-2,2,'°',.1],['车速',30,120,' km/h']],
   presets:[['内八稳直线',.5,80],['外八快入弯',-.5,80],['过量外八',-1.6,110]],
   theory:'俯视，车头向上。这里调的是单个前轮，正为内八 Toe-in，负为外八 Toe-out。后轮前束固定为零。轮角放大 7 倍。\n假设车辆直行，轮心速度在轮胎横向的分量为 v × sin(前束角)，表盘显示绝对值。黄箭头表示这个分量，青箭头表示车轮朝向。单轮前束绝对值超过 1.0° 时提示磨损。\n直稳和入弯是 0–100 的示例评分。以 70 分为基准，每度前束使直稳增加 15 × 车速/120 分，入弯减少 15 分。实车还要考虑后轴设定及衬套柔度。'},
  {id:'S03',step:'主销后倾',term:'CASTER',title:'侧向力作用在轴后，车轮趋向回正',subtitle:'拉长拖距，看回正力矩如何增加',
   view:'侧视主销轴线、轮心和接地处机械与气动拖距',dial:'回正力矩',
   sliders:[['后倾角',1,10,'°',.5],['主销偏移距',-15,35,' mm'],['侧向力',500,2500,' N',50]],
   presets:[['自然回正',6,5,1200],['转向偏重',9,-10,2200],['拖距反向',1,35,1500]],
   theory:'主销后倾 Caster 取上端向车尾倾斜为正。侧视车头向右，偏移距指轮心相对主销在轮心高度处的纵向前移量，向前为正。\n取轮胎半径 230 mm，机械拖距 tₘ = 230 tan(后倾角) − 偏移距。接地合力作用点在接地中心后方，示例气动拖距 tₚ 固定为 22 mm。下方标尺放大显示两段有向距离。\n回正力矩近似为 Fᵧ × (tₘ + tₚ) / 1000，单位 N·m。忽略主销投影修正和转向传动比。总拖距为负时力矩反向，单轮超过 75 N·m 时提示转向偏重。'},
  {id:'S04',step:'运动比',term:'MOTION RATIO',title:'运动比减半，轮边刚度剩四分之一',subtitle:'压缩量减半，力传到轮边再减半',
   view:'推杆带动摇臂和弹簧，比较轮跳与弹簧压缩量',dial:'车身固有频率',
   sliders:[['弹簧刚度 k_s',150,600,' lb/in',10],['运动比 MR',.5,1,'',.01],['簧上角质量',40,80,' kg']],
   presets:[['等臂',350,1,60],['半行程',350,.5,60],['加硬弹簧',500,.75,60]],
   theory:'运动比 Motion Ratio 定义为弹簧压缩量 / 车轮垂向位移。示例轮跳 20 mm，推杆直推等效输入臂。摇臂转动时，两个正交臂端在各自受力方向上的位移之比等于臂长比。\n弹簧压缩量 = MR × 轮跳。按虚功相等，轮边力 = 弹簧力 × MR，因此 k_w = k_s · MR²。1 lb/in 约为 0.17513 N/mm。\n单轮簧上质量记为 m，f_n = √(1000 k_w / m) / (2π)，k_w 用 N/mm。假设运动比恒定，忽略轮胎柔度、防倾杆、阻尼和簧下质量。'},
  {id:'S05',step:'跳动转向',term:'BUMP STEER',title:'拉杆走错弧线，轮子自己转向',subtitle:'把内点调回瞬心，再扫一遍行程',
   view:'前视等效摆臂与转向拉杆轨迹及跳动前束曲线',dial:'前束变化量',
   sliders:[['转向拉杆内点高度差',-20,20,' mm'],['垂向跳动行程',-30,30,' mm']],
   presets:[['瞬心对齐',0,25],['压缩干涉',18,30],['回弹干涉',18,-30],['修正内点',0,-30]],
   theory:'跳动转向 Bump Steer 指方向盘不动时，轮跳引起的前束变化。把双横臂简化为绕固定瞬心转动的等效摆臂。内点高于瞬心为正，车轮压缩上跳为正。\n静态水平跨度 L = 360 mm。轮跳 z 时，摆臂外点横坐标为 √(L² − z²)。拉杆内点高度差为 h，为保持静态零前束，拉杆长度调至 √(L² + h²)，外点横坐标为 √(L² + h² − (z − h)²)。\n取后置转向臂长 90 mm，单轮前束变化近似为 atan(横坐标差 / 90)。绝对值超过 0.5° 预警。图中局部轨迹横向放大，实车瞬心会随行程移动。'}
 ];
 const rad=Math.PI/180;
 const signed=(v,digits=2)=>(v>0?'+':'')+v.toFixed(digits);
 const initial=index=>({index,values:acts[index].presets[0].slice(1)});
 function camber([angle,roll,gain]){
  const gamma=Number((angle+roll*(1-gain)).toFixed(3)),level=Math.exp(-((gamma/4)**2)),fault=gamma>0;
  return {gamma,level,fault,dial:(100*level).toFixed(1),unit:'%',metric:'弯外轮 '+signed(gamma,3)+'°',
   result:fault?'正外倾 · 外肩过载':gamma<-.5?'负外倾 · 内肩受力较大':'胎面接近平贴',
   note:'悬架抵消了 '+(gain*100).toFixed(0)+'% 的侧倾。'+(fault?'增加负外倾或提高增益。':'观察接地印迹两侧的压力差。')};
 }
 function toe([angle,speed]){
  const slip=speed/3.6*Math.sin(angle*rad),fault=Math.abs(angle)>1;
  const stability=Math.round(70+15*angle*speed/120),bite=Math.round(70-15*angle);
  return {slip,stability,bite,fault,level:Math.abs(slip)/1.2,dial:Math.abs(slip).toFixed(2),unit:'m/s',
   metric:'直稳 '+stability+' · 入弯 '+bite,result:fault?'过量前束 · 加速磨损':angle<0?'外八 · 入弯响应更快':angle>0?'内八 · 直线更稳':'零前束 · 两轮平行',
   note:'示例评分满分 100。单轮前束相同时，车速越高，胎面横向擦滑越快。'};
 }
 function caster([angle,offset,force]){
  const mechanical=230*Math.tan(angle*rad)-offset,pneumatic=22;
  const trail=mechanical+pneumatic,torque=force*trail/1000;
  return {mechanical,pneumatic,trail,torque,fault:torque>75||torque<0,level:Math.abs(torque)/200,
   dial:torque.toFixed(1),unit:'N·m',metric:'总拖距 '+trail.toFixed(1)+' mm',
   result:torque<0?'回正力矩反向':torque>75?'转向偏重 · 超过 75 N·m':'侧向力产生回正力矩',
   note:'机械拖距 '+mechanical.toFixed(1)+' mm，气动拖距 '+pneumatic+' mm。相同侧向力下，总拖距越长，回正越强。'};
 }
 function rocker([spring,mr,mass]){
  const rate=spring*mr**2,kw=rate*.175126835,hz=Math.sqrt(1000*kw/mass)/(2*Math.PI);
  return {rate,kw,hz,level:hz/9,dial:hz.toFixed(2),unit:'Hz',metric:kw.toFixed(1)+' N/mm',
   result:'轮边刚度 '+rate.toFixed(1)+' lb/in',
   note:'k_w = k_s · MR²。轮边刚度为弹簧刚度的 '+(100*mr**2).toFixed(1)+'%。增加簧上角质量会降低固有频率。'};
 }
 function bump([height,travel]){
  const arm=z=>Math.sqrt(360**2-z*z);
  const rod=z=>Math.sqrt(360**2+height**2-(z-height)**2);
  const at=z=>Math.atan((rod(z)-arm(z))/90)/rad;
  const delta=rod(travel)-arm(travel),angle=at(travel),fault=Math.abs(angle)>.5;
  return {arm,rod,at,angle,delta,fault,level:Math.abs(angle)/1.1,dial:signed(angle),unit:'°',
   metric:'弧差 '+signed(delta)+' mm',result:fault?'跳动转向 · 超过 ±0.5°':angle===0?'当前前束不变':angle>0?'车轮趋向内八':'车轮趋向外八',
   note:'横轴为轮跳，纵轴为前束变化。'+(height?'试把拉杆内点高度差调至 0 mm。':'两条轨迹重合，整个行程都保持零前束。')};
 }
 function sample({index,values}){
  return [camber,toe,caster,rocker,bump][index](values);
 }
 return {acts,initial,sample};
})();
