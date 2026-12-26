// 输入项依次为：名称、单位、示例、最小值、最大值、滑块步长、滑块最小、滑块最大
// 每项计算器附带 FSC 经验区间标尺 benchmark(rows, values) 与大白话解读
const tools = [
 [1,'静态轴荷与质心','scale','1.4.2',
  [['总质量（含车手）','kg',300,1,3000,5,180,380],['轴距','mm',1600,1,6000,10,1450,1800],['静态前轴占比','%',46,0,100,1,35,60]],
  'F前 = mgβ　 F后 = mg(1 − β)　 x = L(1 − β)',
  '平地静止，β 为前轴质量占比。x 从前轴向后量取。称量时应保持车手和油液状态一致。',
  (m,L,b)=>[['质心距前轴',L*(1-b/100),'mm'],['前轴载荷',m*9.81*b/100,'N'],['后轴载荷',m*9.81*(1-b/100),'N']],
  (rows,v)=>{
    const b=v[2];
    const pct=Math.max(0,Math.min(100,(b-35)/(60-35)*100));
    if(b<42)return {zone:'high',label:'后轴偏重',rangeText:'常见后驱均衡区间 43%–50%',percent:pct,advice:'起步牵引强，但高速出弯与入弯前轮咬地偏弱，容易推头。'};
    if(b<=50)return {zone:'ok',label:'典型合理区间',rangeText:'常见后驱均衡区间 43%–50%',percent:pct,advice:'兼顾直线加速抓地与急刹动态平衡（记得结合质心高度验算制动分配）。'};
    return {zone:'low',label:'前轴偏重',rangeText:'常见后驱均衡区间 43%–50%',percent:pct,advice:'后驱加速容易后轮打滑，刹车时后轴更容易提前卸荷抬起。'};
  }],
 [2,'车架扭转刚度','box','2.3.3',
  [['单侧力','N',500,0,50000,50,100,2000],['左右加载点间距','mm',1200,1,4000,20,800,1600],['相对扭角','°',0.6,0.001,45,0.05,0.1,3]],
  'T = F × d / 1000　 K = T / θ',
  '左右施加等大反向的竖向力，d 为两条作用线的完整间距。θ 取前后截面转角差的绝对值，需扣除夹具变形。仅适用于弹性范围。',
  (f,d,a)=>[['扭转刚度',f*d/1000/a,'N·m/°'],['外加扭矩',f*d/1000,'N·m']],
  (rows)=>{
    const k=rows[0][1];
    const pct=Math.max(0,Math.min(100,k/3000*100));
    if(k<800)return {zone:'low',label:'偏软 · 需加固',rangeText:'常见钢管桁架 1000–2000 N·m/°',percent:pct,advice:'过弯时车架扭曲会吃掉悬架调校效果，优先检查主环斜撑与悬架节点三角化。'};
    if(k<=2200)return {zone:'ok',label:'典型钢架水平',rangeText:'常见钢管桁架 1000–2000 N·m/°',percent:pct,advice:'对于多数 FSC 钢管车架已够用，建议进一步对比“扭转刚度 ÷ 车架重量”比值。'};
    return {zone:'high',label:'高刚度 · 注意减重',rangeText:'常见钢管桁架 1000–2000 N·m/°',percent:pct,advice:'接近高水平单体壳或重型加强钢架区间，核查是否过度增重。'};
  }],
 [4,'悬架偏频与轮心刚度','activity','4.4.2',
  [['单轮簧上质量','kg',60,1,1000,2,35,90],['弹簧刚度','N/mm',50,0.01,2000,2,20,120],['运动比（弹簧行程 / 轮跳）','',0.75,0.001,10,0.05,0.5,1.2]],
  'k轮 = k簧 × MR²　 f = √(1000 k轮 / m) / (2π)',
  '单轮无阻尼模型，忽略轮胎柔度及防倾杆耦合。MR 为静态车高附近的局部运动比，刚度由 N/mm 换成 N/m。',
  (m,k,r)=>[['悬架偏频',Math.sqrt(k*1000*r*r/m)/(2*Math.PI),'Hz'],['轮心刚度',k*r*r,'N/mm']],
  (rows)=>{
    const f=rows[0][1];
    const pct=Math.max(0,Math.min(100,(f-1)/(5-1)*100));
    if(f<1.8)return {zone:'low',label:'偏软（接近街车）',rangeText:'无空套 2.0–3.0 Hz · 强空套 3.0–4.5 Hz',percent:pct,advice:'加减速与过弯侧倾/俯仰较明显，不利于快速响应或稳定离地间隙。'};
    if(f<=3.0)return {zone:'ok',label:'无空套合理区间',rangeText:'无空套 2.0–3.0 Hz · 强空套 3.0–4.5 Hz',percent:pct,advice:'兼顾机械抓地贴地性与响应速度，非常适合新手车队与无空套赛车。'};
    if(f<=4.5)return {zone:'ok',label:'强空套支撑区间',rangeText:'无空套 2.0–3.0 Hz · 强空套 3.0–4.5 Hz',percent:pct,advice:'适合有显著下压力、需要严控车高变化的赛车；颠簸路面需注意减振器低速阻尼匹配。'};
    return {zone:'high',label:'过硬 · 易跳胎',rangeText:'无空套 2.0–3.0 Hz · 强空套 3.0–4.5 Hz',percent:pct,advice:'除非有极强空套或极其平整的路面，否则轮胎容易弹离地面损失抓地力。'};
  }],
 [5,'制动载荷转移','disc-3','5.2.2',
  [['总质量（含车手）','kg',300,1,3000,5,180,380],['轴距','mm',1600,1,6000,10,1450,1800],['质心高度','mm',280,0,2000,10,200,450],['减速度幅值','g',1.2,0,5,0.1,0.2,2.2],['静态前轴占比','%',46,0,100,1,35,60]],
  'ΔF = m a h / L　 F前 = mgβ + ΔF',
  '平路准静态，忽略空气动力和俯仰瞬态。减速度以 g 的倍数输入，g 取 9.81 m/s²。轴荷比例不能直接用作制动管压比例。',
  (m,L,h,a,b)=>{const d=m*9.81*a*h/L, rear=m*9.81*(1-b/100)-d;
   if(rear<=0) throw Error('后轴载荷已降至零或更低，四轮接地模型失效。请检查工况。');
   return [['转移至前轴',d,'N'],['动态前轴载荷',m*9.81-rear,'N'],['动态后轴载荷',rear,'N']];},
  (rows,v)=>{
    const m=v[0], total=m*9.81, frontPct=rows[1][1]/total*100;
    const pct=Math.max(0,Math.min(100,(frontPct-45)/(95-45)*100));
    if(frontPct<60)return {zone:'low',label:'转移幅度较温和',rangeText:'急刹典型前轴占比 62%–78%',percent:pct,advice:'后轮仍分担可观抓地力，但注意避免后轮先抱死导致甩尾。'};
    if(frontPct<=78)return {zone:'ok',label:'急刹典型区间',rangeText:'急刹典型前轴占比 62%–78%',percent:pct,advice:`当前动态前轴占比约 ${frontPct.toFixed(1)}%，反推制动主缸与平衡杆时须以此为基准而非静态 ${v[4]}%。`};
    return {zone:'high',label:'前轴负荷过高',rangeText:'急刹典型前轴占比 62%–78%',percent:pct,advice:`动态前轴占比达 ${frontPct.toFixed(1)}%，后轮极轻极易抱死甩尾；检查是否质心偏高或轴距偏短。`};
  }],
 [7,'传动比与理论车速','gauge','7.2.1',
  [['发动机转速','rpm',9500,0,40000,250,2000,15000],['初级减速比','',2.1,0.01,50,0.05,1,3.5],['挡位齿比','',1.6,0.01,50,0.05,0.8,3.2],['主减速比','',3.5,0.01,50,0.1,2.0,5.5],['滚动半径','mm',230,1,1500,5,180,280]],
  'i = i初 × i挡 × i主　 v = 2π r n × 60 / (10⁶ i)',
  '传动比均为输入转速除以输出转速，无此级时填 1。假设离合器接合、轮胎无滑移，结果仅为该转速对应的车速。',
  (n,a,b,c,r)=>[['理论车速',2*Math.PI*r*n*60/1e6/(a*b*c),'km/h'],['总传动比',a*b*c,''],['车轮转速',n/(a*b*c),'rpm']],
  (rows)=>{
    const v=rows[0][1];
    const pct=Math.max(0,Math.min(100,v/160*100));
    if(v<65)return {zone:'low',label:'低速爆发挡区',rangeText:'FSC 常用赛道极速 95–130 km/h',percent:pct,advice:'适合直线加速起步和出低速发卡弯，注意换挡衔接别太频繁。'};
    if(v<=130)return {zone:'ok',label:'典型赛道覆盖',rangeText:'FSC 常用赛道极速 95–130 km/h',percent:pct,advice:'与多数大学生方程式直线与高速避障车速窗口吻合。'};
    return {zone:'high',label:'齿比偏长',rangeText:'FSC 常用赛道极速 95–130 km/h',percent:pct,advice:'极速余量很大，但可能牺牲 75m 直线加速成绩与出弯扭矩。'};
  }],
 [8,'数据记录容量','cpu','8.4',
  [['通道数','路',16,1,1024,2,4,64],['每通道采样率','Hz',100,0.01,100000,10,10,500],['单样本字节数','B',4,1,64,1,1,8],['持续时间','min',25,0,1440,5,5,60]],
  'R = N × f × B　 V = R × 60t',
  '假设所有通道等频采样，按十进制 MB 计量。仅计算未压缩的样本，文件头、时间戳和冗余记录需要额外空间。',
  (n,f,b,t)=>{if(!Number.isInteger(n)||!Number.isInteger(b))throw Error('通道数和字节数必须是整数。');
   return [['样本容量',n*f*b*t*60/1e6,'MB'],['写入速率',n*f*b/1000,'kB/s']];},
  (rows)=>{
    const mb=rows[0][1];
    const pct=Math.max(0,Math.min(100,mb/200*100));
    if(mb<=50)return {zone:'ok',label:'轻量易回传',rangeText:'单场耐久常见 5–50 MB',percent:pct,advice:'SD 卡毫无压力，导出快、画图不卡顿；适合入门车队先跑通数据分析习惯。'};
    if(mb<=150)return {zone:'ok',label:'中等容量',rangeText:'单场耐久常见 5–50 MB',percent:pct,advice:'注意检查 MCU/SD 卡写入速度峰值与时间戳丢帧风险。'};
    return {zone:'high',label:'数据偏臃肿',rangeText:'单场耐久常见 5–50 MB',percent:pct,advice:'温度等慢变信号没必要采几百 Hz，建议按通道分频采样以防卡死。'};
  }],
 [9,'下压力与空气阻力','wind','9.2',
  [['相对风速','km/h',80,0,500,5,20,140],['空气密度','kg/m³',1.225,0.01,3,0.01,1.0,1.4],['参考面积','m²',1.1,0.01,20,0.05,0.6,1.6],['下压力系数（取正值）','',2.2,0,20,0.1,0,4.5],['阻力系数','',1.1,0,20,0.1,0.3,2.2]],
  'q = ρ(v / 3.6)² / 2　 F = q A C',
  '假设气流稳定，两个系数基于同一参考面积。下压力取向下为正。车高、偏航和流动分离都可能改变系数。',
  (v,r,a,l,d)=>{const q=r*(v/3.6)**2/2;return [['下压力',q*a*l,'N'],['空气阻力',q*a*d,'N'],['动压',q,'Pa']];},
  (rows,v)=>{
    const df=rows[0][1], dr=rows[1][1], ld=dr>0?df/dr:0;
    const pct=Math.max(0,Math.min(100,ld/4*100));
    if(df<118)return {zone:'low',label:`下压力偏弱 · L/D=${ld.toFixed(2)}`,rangeText:'参考 12kg 空套重力约 118 N',percent:pct,advice:`当前车速 ${v[0]} km/h 下压力还抵不过一套 12kg 空套自身重量，低速弯收益存疑。`};
    if(ld<1.8)return {zone:'low',label:`阻力偏大 · L/D=${ld.toFixed(2)}`,rangeText:'典型 FSC 套件 L/D 约 1.8–3.0',percent:pct,advice:'产生了一定下压力，但阻力代价偏高，须结合直道损失核验圈速。'};
    return {zone:'ok',label:`收益健康 · L/D=${ld.toFixed(2)}`,rangeText:'典型 FSC 套件 L/D 约 1.8–3.0',percent:pct,advice:`已超过 12kg 空套自重（约等效多出 ${(df/9.81).toFixed(1)} kg 免费压地力），记得核验悬架防触底。`};
  }],
 [3,'定圆侧向加速度','rotate-cw','3.2.2',
  [['实际轨迹半径','m',9,0.1,2000,0.5,6,20],['单圈用时','s',5.5,0.1,3600,0.1,3.8,9]],
  'v = 2πR / t　 aᵧ = v² / R',
  '假定质心沿水平圆周匀速运动。填一整圈稳定圈的时间，八字绕环须把左右两侧拆开，结果不代表瞬时峰值。',
  (r,t)=>{const v=2*Math.PI*r/t;return [['侧向加速度',v*v/r/9.81,'g'],['平均车速',v*3.6,'km/h'],['向心加速度',v*v/r,'m/s²']];},
  (rows)=>{
    const g=rows[0][1];
    const pct=Math.max(0,Math.min(100,(g-0.5)/(2.2-0.5)*100));
    if(g<1.1)return {zone:'low',label:'起步/磨合水平',rangeText:'常见热熔胎定圆 1.2–1.7 g',percent:pct,advice:'适合检查胎温、胎压与车手走线，若已全力推极限请排查胎压与外倾角。'};
    if(g<=1.75)return {zone:'ok',label:'典型强抓地区间',rangeText:'常见热熔胎定圆 1.2–1.7 g',percent:pct,advice:'已进入优质热熔胎常见稳定绕环范围，可分左右两向对比找平衡偏差。'};
    return {zone:'high',label:'顶尖/高空套水平',rangeText:'常见热熔胎定圆 1.2–1.7 g',percent:pct,advice:'请先复核实际绕环半径和秒表触发误差，以免半径填大造成虚假高 G 值。'};
  }]
];
