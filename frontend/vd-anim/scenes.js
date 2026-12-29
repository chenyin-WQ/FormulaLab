const vdAnim=(()=>{
 const acts=[
  {id:'V01',step:'摩擦圆',name:'轮胎摩擦圆',title:'刹车越狠，留给转弯的力越少',subtitle:'纵向力和侧向力，共用一个抓地上限',
   view:'纵轴 Fy，横轴 Fx。合力箭头越过摩擦圆时，红叉标出超限需求。',
   sliders:[['纵向力 Fx',-3000,3000,-1200,' N',10],['侧向力 Fy',-3000,3000,900,' N',10],['垂向力 Fz',500,2500,1500,' N',10],['摩擦系数 μ',.8,1.6,1.2,'',.01]],
   presets:[['直线制动',-1500,0,1500,1.2],['弯中极限',-1440,1080,1500,1.2],['湿地打滑',-1440,1080,1500,.8]],
   theory:'合力需求 F = √(Fx² + Fy²)，摩擦圆半径为 μ·Fz。等于半径时刚好用尽抓地，超过后轮胎无法提供全部需求。箭头表示需求，圆外部分无法实现。\n\n这里假定纵横向摩擦系数相同。实际轮胎还受滑移率、侧偏角和温度影响。'},
  {id:'V02',step:'载荷转移',name:'载荷转移与轮胎载荷敏感性',title:'外轮多抓的，补不回内轮丢的',subtitle:'重心越高，制动和转弯时轮荷差越大',
   view:'俯视四轮接地载荷，车头朝上。柱高表示各轮垂向力，短横线表示静载。',
   sliders:[['纵向 aₓ',-1.8,1.8,-.6,' G',.05],['横向 aᵧ',-1.8,1.8,1,' G',.05],['重心高 h',220,420,300,' mm'],['轮距 t',1100,1300,1200,' mm']],
   presets:[['静止均载',0,0,300,1200],['刹车入弯',-1,1,300,1200],['高重心急弯',-.8,1.6,420,1100]],
   theory:'示例车重 300 kg，轴距 L = 1500 mm，静态前后各半。加速 aₓ 为正，左转 aᵧ 为正，加速度以 G 表示。总重 W = mg，前移量为 −W·aₓ·h/L，右移量为 W·aᵧ·h/t。\n\n先把横向转移平分给两轴。若某轮卸载，限制支承力为非负并保持前后、左右合力。重心合力线超出支承范围后只显示临界载荷。\n\n以静态单轮载荷 F₀ 为基准，单胎峰值力按 (Fz/F₀)^0.85 缩放。指数仅作示例，损失相对四轮均载计算，不含气动下压力。'},
  {id:'V03',step:'侧倾中心',name:'侧倾中心与侧倾力臂',title:'力臂越长，侧倾力矩越大',subtitle:'抬高侧倾中心，缩短侧倾力臂',
   view:'左图延长前悬架上下摆臂找到瞬心 IC，再连向接地点求前侧倾中心。右图连接前后侧倾中心，标出重心到侧倾轴的垂向力臂。',
   sliders:[['前 RC 高度',-40,120,30,' mm'],['后 RC 高度',-40,120,60,' mm'],['重心高 h',240,400,300,' mm'],['前防倾杆占比',20,80,55,'%',1]],
   presets:[['低侧倾轴',0,20,320,50],['前轴偏硬',70,80,320,75],['后轴偏硬',70,80,320,25]],
   theory:'前视图中，上下摆臂延长线交于瞬心 IC。轮胎接地点到 IC 的连线与车辆中心线相交，得到对称悬架的侧倾中心 RC。前后 RC 连成侧倾轴。图中高度放大，摆臂位置随输入反推。\n\n取簧载质量 270 kg，重心在轴距中点，横向加速度 1 G。力臂 d ≈ h − (RC前 + RC后)/2，侧倾力矩 M ≈ m·g·d。\n\n假设前后静载相等，弹簧侧倾刚度均分且总量与防倾杆相同。前轴转移占比 ≈ [RC前/2 + d·(0.25 + 0.5·前杆占比)]/h。前轴分担越多，前胎因载荷敏感性损失越大，偏向转向不足。仅作趋势比较。'},
  {id:'V04',step:'阿克曼',name:'阿克曼转向几何',title:'同一个弯，内轮要多转一点',subtitle:'两条前轮轴线，能否交在后轴上？',
   view:'左转俯视图。前轮的法线延长至后轴，两个标记重合时为共同瞬时转动中心。',
   sliders:[['基准转角 δ',5,35,25,'°'],['阿克曼比例',0,130,100,'%']],
   presets:[['平行',25,0],['阿克曼',25,100],['超阿克曼',25,130],['反阿克曼',25,100]],
   theory:'低速左转、无侧滑时，内轮半径更小。设轴距 L = 1500 mm、轮距 t = 1200 mm，理想关系为 cot δ外 − cot δ内 = t/L。\n\n滑块按余切差比例定义。0% 为平行，100% 时两条前轮轴线交在后轴的同一点，130% 为超阿克曼。反阿克曼对照将两轮角度互换，外轮转得更多，滑块表示比例的绝对值。基准转角取两轮中较大者。\n\n图中 ΔR 为两轴线在后轴上截距的距离。低速几何不包含高速转弯所需的轮胎侧偏角。'},
  {id:'V05',step:'制动分配',name:'制动分配与 I 曲线',title:'刹得越重，前轴越能吃下制动力',subtitle:'后轮先抱死，车尾更容易甩出去',
   view:'横轴为前轴制动力，纵轴为后轴制动力，均除以整车重力。金色 I 曲线表示同时抱死，直线表示实际分配，叉号提示后轮先锁。',
   sliders:[['前制动占比',45,80,75,'%'],['摩擦系数 μ',.6,1.5,1,'',.01]],
   presets:[['前轮先锁',75,1],['同时抱死',70,1],['后轮先锁',60,1.2]],
   theory:'静态前轴占比 50%，重心高与轴距之比 h/L = 0.2。以车重 W 归一化，制动强度 z = (F前 + F后)/W。\n\n同时抱死的 I 曲线是一条参数抛物线，F前/W = z(0.5 + 0.2z)，F后/W = z(0.5 − 0.2z)。在给定路面上取 z = μ，理想前轴占比为 0.5 + 0.2μ。\n\n实际前轴占比 β 固定，直线斜率为 (1 − β)/β。从原点增加制动力，实心点表示首个车轴抱死，虚线为之后的需求。假定直线制动、前后附着一致，无空气动力及 ABS。'}
 ];
 const initial=index=>({index,values:acts[index].sliders.map(row=>row[3]),reverse:false});
 function sample({index,values:[a,b,h,t],reverse}){
  if(index===0){
   const force=Math.hypot(a,b),limit=h*t,use=force/limit,fault=force>limit+1e-8;
   const margin=Math.abs(limit-force),remaining=margin<.5&&margin>1e-8?'< 1':Math.round(margin);
   return {force,limit,fault,ratio:use,dial:'抓地利用率',value:(100*use).toFixed(1)+'%',
    metric:Math.round(force)+' N',result:fault?'打滑 · 合力越界':margin<1e-8?'极限 · 抓地刚好用尽':'附着 · 圆内有余量',
    note:'上限 '+Math.round(limit)+' N，'+(fault?'超出':'剩余')+' '+remaining+' N。试着在制动时增加侧向力。'};
  }
  if(index===1){
   const weight=300*9.81,front=.5-a*h/1500,right=.5+b*h/t;
   // Solve for front-right load within both axle and side totals.
   const f=Math.min(1,Math.max(0,front)),r=Math.min(1,Math.max(0,right));
   const fr=Math.max(0,f+r-1,Math.min(f,r,(f+r)/2-.25));
   const loads=[f-fr,fr,1-r-f+fr,r-fr].map(x=>x<1e-10?0:x*weight);
   const loss=Math.max(0,1-loads.reduce((sum,x)=>sum+(4*x/weight)**.85,0)/4);
   const tip=right<0||right>1||front<0||front>1,fault=loads.includes(0);
   return {loads,weight,loss,fault,ratio:Math.max(...loads)/weight,dial:'最重单轮占比',value:(100*Math.max(...loads)/weight).toFixed(1)+'%',
    metric:'损失 '+(loss*100).toFixed(2)+'%',result:tip?'超出支承范围 · 临界示意':fault?'内轮卸载 · 失去接地':loss<1e-10?'四轮均载 · 总抓地最高':'轮荷不均 · 总抓地下降',
    note:'对比静态均载的总抓地力。aₓ 为负表示制动，aᵧ 为正表示左转。'};
  }
  if(index===2){
   const arm=h-(a+b)/2,moment=270*9.81*arm/1000,share=(a/2+arm*(.25+t/200))/h;
   return {arm,moment,share,ratio:share,dial:'前轴转移占比',value:(share*100).toFixed(1)+'%',
    metric:arm+' mm',result:Math.abs(share-.5)<1e-8?'前后均衡':share>.5?'前轴先趋饱和 · 转向不足':'后轴先趋饱和 · 转向过度',
    note:'1 G 侧向加速度下，侧倾力矩约 '+Math.round(moment)+' N·m。调整防倾杆，比较前后分担。'};
  }
  if(index===3){
   const rad=Math.PI/180,near=1500/Math.tan(a*rad),far=near+1200*b/100;
   const [inner,outer]=reverse?[far,near]:[near,far];
   const di=Math.atan(1500/inner)/rad,doo=Math.atan(1500/outer)/rad;
   const gap=Math.round(Math.abs(inner+1200-outer)),ideal=gap===0;
   return {inner,outer,di,doo,gap,ideal,ratio:b/130,dial:'阿克曼比例',value:(reverse&&b?'−':'')+b+'%',
    metric:'ΔR '+gap+' mm',result:!b?'平行转向':reverse?'反阿克曼 · 外轮角更大':ideal?'阿克曼 · 共用瞬心':b>100?'超阿克曼 · 角差过大':'部分阿克曼 · 角差不足',
    note:'左转时内轮 '+di.toFixed(1)+'°，外轮 '+doo.toFixed(1)+'°。两点重合时，低速纯滚动几何成立。'};
  }
  const bias=a/100,ideal=.5+.2*b,fault=bias<ideal-1e-9,both=Math.abs(bias-ideal)<1e-9;
  const lock=.5*b/Math.max(bias-.2*b,1-bias+.2*b);
  return {bias,ideal,lock,fault,both,ratio:lock/b,dial:'附着利用率',value:(100*lock/b).toFixed(1)+'%',
   metric:'理想 '+(100*ideal).toFixed(1)+'%',result:both?'前后同时抱死':fault?'后轮先抱死 · 甩尾风险':'前轮先抱死 · 转向不足',
   note:'约 '+lock.toFixed(2)+' G 开始抱死。'+(both?'前后轴同时用尽附着。':fault?'提高前制动占比，减小甩尾风险。':'方向相对稳定，但转向能力下降。')};
 }
 return {acts,initial,sample};
})();
