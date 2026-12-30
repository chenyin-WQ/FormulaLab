const tireAnim=(()=>{
 const acts=[
  {id:'T01',step:'侧偏峰值',title:'方向打得更大，车就更能转？',subtitle:'看侧向力爬到峰值，再开始回落',
   view:'轮胎俯视变形与 Pacejka 侧向力曲线',dial:'侧向力 Fy',
   sliders:[['侧偏角 α',0,14,'°',.1],['峰值 μ',1.2,2,'',.01],['刚度因子 B',.12,.32,'',.01]],
   presets:[['线性段',2,1.6,.2],['峰值附近',7,1.6,.2],['推过峰值',13,1.6,.2]],
   theory:'侧偏角与魔术公式峰值 · Pacejka Slip Angle\n俯视图中，轮面指向与实际速度方向相差 α。胎面进入接地印痕后受剪切，靠近后缘的橡胶先滑动。图中变形放大，只看力的大小。\n简化魔术公式 Fy = D sin[C atan(Bα)]，取 E = 0、C = 1.65、D = μ × 800 N。B 按每度标定。金色虚线是原点切线，斜率 BCD。峰值角为 tan(π/2C) / B，默认约 7°，增大 B 会使峰值提前。\n红区表示本例 α > 10° 的擦滑提醒。刚度较低时，提醒可能早于峰值。'},
  {id:'T02',step:'载荷转移',title:'总轮载没变，抓地力去哪了？',subtitle:'外轮多赚的，补不回内轮少掉的',
   view:'内外轮侧向力与均载基准对比',dial:'抓地损失',
   sliders:[['单轮基准载荷 Fz',400,900,' N',10],['载荷转移 ΔFz',0,500,' N',10],['敏感度 k',.08,.28,'',.01]],
   presets:[['均载',600,0,.18],['弯中转移',600,350,.18],['内轮离地',500,500,.18]],
   theory:'载荷敏感度与横向转移抓地损失\n单轮峰值力 f(F) = 960 × (F / 600)^(1 − k) N，F 以 N 计。k 越大，增加相同轮载时，重载轮获得的额外侧向力越少。\n令 d = min(ΔFz, Fz)。两轮垂直载荷始终合计 2Fz。由于 0 < k < 1，曲线严格下凹，只要 d > 0，就有 f(Fz + d) + f(Fz − d) < 2f(Fz)。\n损失率 = 1 − 两轮峰值力之和 / 均载峰值力之和。内轮卸载到零后，外轮承担全部轴荷。金色刻线标示均载单轮力。'},
  {id:'T03',step:'摩擦椭圆',title:'出弯给油，还能转多紧？',subtitle:'纵向力和侧向力共用一个椭圆',
   view:'联合滑移需求、摩擦椭圆与实际限幅力矢量',dial:'需求利用率',
   sliders:[['纵向滑移率 κ',0,20,'%',.1],['侧偏角 α',0,12,'°',.1],['垂直载荷 Fz',300,1200,' N',10]],
   presets:[['纯转弯',0,6,800],['联合极限',7.2,6.4,800],['滑出边界',15,8,800]],
   theory:'联合工况摩擦椭圆 · Combined Slip\n纯纵向和纯侧向极限分别设为 X = 1.8Fz、Y = 1.55Fz。用线性需求 Fx* = X × κ / 12%、Fy* = Y × α / 8° 示意滑移。\n需求利用率 u = √[(Fx*/X)² + (Fy*/Y)²]。超过 100% 时，红叉提示需求越界，实际示意力按同一比例缩到边界，即 (Fx*, Fy*) / max(1, u)。\n图中两轴等比例，刻度随载荷调整。此处摩擦系数固定，增大轮载会增大力值，同样滑移下的利用率不变。未模拟瞬态失稳。'},
  {id:'T04',step:'气动拖距',start:1,title:'方向盘先变轻，轮胎还在抓吗？',subtitle:'侧向力还在涨，回正力矩已开始降',
   view:'接地印痕压力分布、侧向力作用点与回正力矩',dial:'气动拖距',
   sliders:[['热胎压',60,140,' kPa'],['侧偏角 α',0,12,'°',.1],['胎面宽度',160,220,' mm']],
   presets:[['低压双肩',65,2,190],['均压',95,3,190],['拖距缩短',95,7,190],['高压胎冠',135,10,190]],
   theory:'胎压印痕面积与气动拖距 · Pneumatic Trail\n假设轮载 800 N、平均接地压力等于热胎压 p，面积 A ≈ 8000 / p cm²。等效长度 L = 100A / 胎面宽度，单位 mm。俯视印痕纵向放大，暖色表示局部压力较高。本例低于 80 kPa 时两肩受力，高于 110 kPa 时胎冠受力。\n气动拖距 t 是侧向力作用点落后印痕中心的距离。设 t = 0.18L × max(0, 1 − (α / 9°)^1.6)²。零侧偏显示小角度极限。\n回正力矩大小 |Mz| ≈ Fy × t，Fy 取第一幕默认曲线。两条曲线各自按峰值归一化。后缘滑动使作用点前移，方向盘可能提前变轻。实车还受机械拖距和助力影响。'},
  {id:'T05',step:'热循环',start:1,title:'胎温回来了，抓地也能回来吗？',subtitle:'看胎面损伤，再看每次冷却后的损失',
   view:'胎面局部纹理与热循环抓地保持率',dial:'抓地保持率',
   sliders:[['胎面温度',40,120,' °C'],['热循环次数',1,25,' 次'],['滑动功率',1,8,' kW',.1]],
   presets:[['冷撕裂',45,1,3],['最佳窗口',80,3,3],['颗粒化',65,10,6],['起泡',112,20,7]],
   theory:'热循环硬化、颗粒化与起泡诊断\n完整升温并冷却计一次。以最佳温度、首次循环为 100%，示意保持率 = exp[−(n − 1) × (0.008 + 0.001P)] × 温度系数 × 表面系数。P 为滑动功率，单位 kW。比较时假设每次循环条件相同。\n温度系数 = 1 − 0.00016 × (T − 80)²。低于 55 °C 示意冷撕裂；低于 72 °C 且功率 ≥ 4 kW 时示意颗粒化；温度 ≥ 105 °C 或温度 ≥ 90 °C 且功率 ≥ 6 kW 时示意起泡。其余归入相对正常窗口。\n三种损伤的表面系数依次取 0.88、0.84、0.72。示例阈值仅用于对比，不能单凭表面温度诊断胎体内部过热。'}
 ];
 const initial=index=>({index,values:acts[index].presets[acts[index].start||0].slice(1)});
 const format=([,,,unit,step=1],v)=>v.toFixed(step===.01?2:step===.1?1:0)+unit;
 const force=(a,mu=1.6,b=.2)=>800*mu*Math.sin(1.65*Math.atan(b*a));
 function slip([a,mu,b]){
  const peak=Math.tan(Math.PI/3.3)/b,fy=force(a,mu,b),slope=800*mu*1.65*b;
  return {peak,fy,slope,curve:x=>force(x,mu,b),fault:a>10,
   level:fy/1600,limit:mu/2,dial:fy.toFixed(0),unit:'N',
   metric:'峰值角 '+peak.toFixed(1)+'°',
   result:a>10?(a>peak?'擦滑警报 · 峰后回落':'擦滑警报 · 滑移增大'):Math.abs(a-peak)<.25?'接近最大抓地力':a>peak?'越过峰值 · 侧向力回落':a<=2?'小角度 · 近似线性':'接近峰值 · 增益变小',
   note:'初始斜率 '+slope.toFixed(0)+' N/°。'+(a>peak?'继续加大侧偏角，侧向力反而减小。':'固定轮载 800 N，峰值力 '+Math.round(800*mu)+' N。')};
 }
 function transfer([fz,delta,k]){
  const d=Math.min(delta,fz),f=z=>960*(z/600)**(1-k);
  const base=f(fz),outer=f(fz+d),inner=f(fz-d),total=outer+inner;
  const loss=1-total/(2*base),lift=d===fz;
  return {d,base,outer,inner,total,fault:lift,level:loss/.2,limit:(1-2**(-k))/.2,
   dial:loss>0&&loss<.0001?'<0.01':(100*loss).toFixed(2),unit:'%',
   metric:'合计 '+Math.round(total)+' N',
   result:lift?'内轮离地 · 转移已封顶':d?'外轮增益小于内轮损失':'均载 · 两轮合力最大',
   note:'总轮载 '+2*fz+' N。'+(d?'外轮多 '+Math.round(outer-base)+' N，内轮少 '+Math.round(base-inner)+' N。':'增加载荷转移，比较两根力条与金线。')};
 }
 function combined([kappa,a,fz]){
  const x=kappa/12,y=a/8,u=Math.hypot(x,y),scale=Math.max(1,u);
  const X=1.8*fz,Y=1.55*fz,fx=X*x/scale,fy=Y*y/scale,fault=u>1+1e-9;
  return {X,Y,x,y,fx,fy,u,fault,level:u/2.3,limit:1/2.3,dial:(100*u).toFixed(1),unit:'%',
   metric:'合力 '+Math.round(Math.hypot(fx,fy))+' N',
   result:fault?'需求越界 · 轮胎滑移':u>=.999999?'恰好饱和 · 无余量':'椭圆内 · 仍有余量',
   note:fault?'红叉表示超出附着极限，实线箭头止于边界。':'保持侧偏角，增加纵向滑移率，观察箭头何时触边。'};
 }
 function patch([p,a,w]){
  const area=8000/p,length=100*area/w,low=p<80,high=p>110;
  const trailAt=x=>.18*length*Math.max(0,1-(x/9)**1.6)**2;
  const trail=trailAt(a),moment=x=>force(x)*trailAt(x)/1000;
  return {area,length,trail,moment,low,high,force,fault:low||high,
   level:trail/16,limit:.18*length/16,dial:trail.toFixed(1),unit:'mm',
   metric:'印痕 '+area.toFixed(1)+' cm²',
   result:(low?'胎压偏低':high?'胎压偏高':'胎压适中')+' · '+(a>=9?'拖距趋零':a>=5?'拖距缩短':low?'双肩受力':high?'胎冠受力':'印痕平坦'),
   note:'回正力矩 '+moment(a).toFixed(2)+' N·m。'+(a>=5?'作用点前移，方向盘可能先变轻。':'增大侧偏角，比较两条曲线的峰值。')};
 }
 function cycles([t,n,p]){
  const state=t<55?0:t>=105||(t>=90&&p>=6)?3:t<72&&p>=4?2:1;
  const decay=.008+.001*p,factor=(1-.00016*(t-80)**2)*[.88,1,.84,.72][state];
  const curve=x=>factor*Math.exp(-(x-1)*decay),grip=curve(n);
  return {state,curve,grip,fault:state!==1,level:grip,limit:factor,dial:(100*grip).toFixed(1),unit:'%',
   metric:'第 '+n+' 次热循环',
   result:['冷撕裂 · Cold Tear','正常窗口 · Optimal','颗粒化 · Graining','起泡 · Blistering'][state],
   note:['低温下胎面被扯裂，留意尖锐裂口。','表面平整。增加热循环次数，观察硬化造成的损失。','滑动剪切让橡胶卷成颗粒，减少有效接触。','热量积聚，胎面出现鼓包或剥落坑。'][state]};
 }
 function sample({index,values}){
  const m=[slip,transfer,combined,patch,cycles][index](values);
  m.description=acts[index].sliders.map((row,i)=>row[0]+format(row,values[i])).join('，')+'。'+m.result;
  return m;
 }
 return {acts,initial,sample,format};
})();
