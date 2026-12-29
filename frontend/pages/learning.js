// Each row points to a lesson, a live exercise and its output or check.
const tasks42=[
 ['设计车架','先定坐姿，再复查两条保护线。保留总布置窗口，下一步查车轮。','study/cockpit','人体模板','study/hoops','保护线','layout.html','总布置'],
 ['转向与轮胎','加宽轮距会改变内轮角。左右扫过安装座，再导出车轮 JSON。','study/steer','转角原理','study/circle','轮胎抓地','wheel.html','限位与扫掠'],
 ['选管与制造','复算后回原总布置窗口选管、导出。将两份 JSON 导入制造页，标 CAD 基准、出清单。','study/sections/design','侧杆复算','study/tube','截面原理','handoff.html','制造交接'],
 ['制动','制动增载改变前轴需求。对照讲者参数，复算踏板力、油压与轮端力矩，留台架记录。','study/brake','轴荷转移','watch/41/check','制动课复算','calc/3','换车重与轴距'],
 ['轮边','轮心偏置放大支承反力。画轮毂剖面，标定位肩和防松，检查装配公差链。','series/braking/4/check','支承反力','machining/m-06','轴承配合','study/stack','公差复算']
];
const dest42=k=>k.includes('.html')?`href="${k}" target="_blank" rel="noopener"`:`href="#${k}"`;
function path42(){
 return '<div class="kentry learn42">'+tasks42.map(([title,why,...links],i)=>`<div><b>${pad(i+1)}　${title}</b><span>${why}</span><div>${[0,2,4].map(j=>`<a ${dest42(links[j])}>${links[j+1]}${links[j].includes('.html')?' ↗':''}</a>`).join(' → ')}</div></div>`).join('')+'</div><div class="kentry"><a href="suspension.html" target="_blank" rel="noopener">实训 · 双叉臂硬点与选簧 ↗</a><a href="review.html" target="_blank" rel="noopener">实训 · 跨组设计评审与交接 ↗</a><a href="partflow.html" target="_blank" rel="noopener">实训 · 真实零件设计到加工全流程 ↗</a><a href="evpack.html" target="_blank" rel="noopener">实训 · 电车三电与高压安全回路 ↗</a><a href="aero.html" target="_blank" rel="noopener">实训 · 空气动力学与规则包络 ↗</a><a href="brake.html" target="_blank" rel="noopener">实训 · 制动液压与抱死车检 ↗</a><a href="powertrain.html" target="_blank" rel="noopener">实训 · 动力齿比与冷却热平衡 ↗</a><a href="testing.html" target="_blank" rel="noopener">实训 · 赛道动态计分与胎温诊断 ↗</a><a href="static.html" target="_blank" rel="noopener">实训 · 静态三赛与千分策略 ↗</a><a href="composites.html" target="_blank" rel="noopener">专项 · 复材夹层 SES 与工艺 ↗</a><a href="electronics.html" target="_blank" rel="noopener">专项 · 低压线束、CAN 与数采 ↗</a><a href="scrut.html" target="_blank" rel="noopener">专项 · 赛场车检六关记录表 ↗</a><a href="workshop.html" target="_blank" rel="noopener">专项 · 紧固件、公差与焊缝轴承 ↗</a><a href="autonomous.html" target="_blank" rel="noopener">专项 · 无人驾驶感知、EBS 与 ASSI ↗</a><a href="steering.html" target="_blank" rel="noopener">专项 · 阿克曼转向与跳动转向 ↗</a><a href="iad.html" target="_blank" rel="noopener">专项 · 缓冲吸能与防侵板 ↗</a><a href="ergo.html" target="_blank" rel="noopener">专项 · 人机座舱与安全带 ↗</a><a href="tire.html" target="_blank" rel="noopener">专项 · 轮胎特性与胎压窗口 ↗</a><a href="telemetry.html" target="_blank" rel="noopener">专项 · 赛道遥测与数采分析 ↗</a><a href="drivetrain.html" target="_blank" rel="noopener">专项 · 驱动传动与半轴校核 ↗</a><a href="stiffness.html" target="_blank" rel="noopener">专项 · 车架扭刚与焊缝疲劳 ↗</a><a href="pitops.html" target="_blank" rel="noopener">专项 · P 房运维与耐久换手 ↗</a><a href="thermal.html" target="_blank" rel="noopener">专项 · 电池包热管理与 60 °C 红线 ↗</a><a href="intake.html" target="_blank" rel="noopener">专项 · 进气限流与喷油标定 ↗</a><a href="weight.html" target="_blank" rel="noopener">专项 · 整车称重与角重配平 ↗</a></div>';
}
const nodes42=[
 ['layout.html','车架总布置','设计车架 车架设计 车架总布置 空间布置 车架入门','先定位 59 根教学中心线，再定车手和踏板'],
 ['layout.html#1','人体与踏板基准','三圆 人体模板 图2.7 T4.10.6','髋圆到踏板后端面 · 径向距离'],
 ['layout.html#2','头盔双线保护','图2.6 T4.10.5 头盔净空','两条保护线各查 50 mm'],
 ['layout.html#3','主环和前环斜撑','T4.14 T4.13 图2.8','接点下移与额外支撑'],
 ['layout.html#4','踏板运动净距','T4.22.3 T4.20.2 R915 图2.7 25mm','区分未踩位置与最大运动'],
 ['layout.html#5','座舱开口板','T5.1 图2.13','水平板垂直下放'],
 ['layout.html#6','前舱通道板','T5.2 图2.14','按踏板位置确定推进终点'],
 ['layout.html#7','选管与截面','选管 管材 壁厚 钢管 截面惯性矩 表2.1 T4.4 T4.4.1','试选与实测分开 · A 与 I'],
 ['wheel.html','车轮边界','轮距 轴距 轮辋 T2.6.1 跳动行程 离地间隙 T3.1.1 T3.2.1 图2.1 T2.1.2 T2.3 T2.4 车轮外露','直行排除区与稳定性'],
 ['wheel.html#1','单轴载荷转移','窄轮距 侧倾力矩 载荷转移','固定力矩，分清转移量和两轮载荷差'],
 ['wheel.html#2','转向与轮胎','转向 轮胎 转向轮胎 轮胎转向 阿克曼 ackermann 转弯半径','观察内外轮路径与角差'],
 ['wheel.html#3','轮胎运动包络','轮胎包络 转向限位 扫掠 T3.3.3','查途中干涉，再定安装座位置'],
 ['handoff.html','制造交接','制造验收 车架交接 管材清单','载入两份 JSON，导出逐杆清单'],
 ['handoff.html#2','鱼嘴与工装复测','鞍口 鱼嘴 修口 下料 脱胎','采样长不作切长'],
 ['handoff.html#3','钢管焊点','T4.4.3 焊点强度','材料证明与规则输入取低'],
 ['handoff.html#4','H 型样件','T4.6 图2.5 95% 焊接试验','核实条文，判据待官方解释'],
 ['handoff.html#5','SES 与 SE3D','T4.9 结构等同性 SES SE3D','按杆号查材料、图纸与证据编号']
];
function suggest42(found,term,norm){
 const q=term.replace(/^(我想|我要|新手|如何|怎么|怎样|为什么|做|学|查|设计)+|[？?]/g,'').replace(/[／/、与和]/g,'').replace(/^图2[.．]/,'图2.');
 if(!q)return;
 const top=key=>{
  const r=searchIndex.find(a=>a[0]===key);
  if(!r)return;
  if(found.includes(r))found.splice(found.indexOf(r),1);
  found.unshift(r);
 };
 for(const [k,t,a,d] of [...nodes42].reverse()){
  if(q===norm(t)||a.split(' ').some(v=>norm(v)===q||(/^t\d/.test(q)&&v!=='T4.4'&&q.startsWith(norm(v)+'.')))||q==='车架'&&k==='layout.html')
   found.unshift([k,t,'教学预检',d]);
 }
 if(/^(轮边|轮边设计|轮边总成|轮边轴承|轮毂|防松|轴承反力|t2\.6(\.[23])?)$/.test(q))top('series/braking/4');
 if(/^(制动|制动设计|液压制动|踏板力|制动计算|t7\.1(\.[129])?)$/.test(q))top('watch/41');
 const needle=term.replace(/^#02/,'');
 if(needle.length>=2)brakeCues.forEach(([a,b,i,j,title,n],k)=>{
  if(norm(title+' '+n).includes(needle))found.push(['watch/41/c'+k,title,'L2 片段',clockStudy(a)+' · 转录 '+i+'–'+j+' · '+n]);
 });
 const key={'#01':'BV1tf4y1F7RL','#02':brakeCourse,'#03':'BV1VH4y1P72u'}[q];
 if(typeof key==='string')top('watch/'+videos.find(v=>v.bv===key).id);
 if(found[0]?.[0].includes('.html')&&!found.some(x=>x[0]==='study'))found.splice(1,0,searchIndex.find(a=>a[0]==='study'));
 if(/^bv[a-z0-9]{10}$/.test(q)){
  const v=videos.find(v=>v.bv.toLowerCase()===q);
  if(v)top('watch/'+v.id);
  if(found.length){
   const copy=found[0].slice();
   if(!copy[0].startsWith('watch/'))copy[2]='索引线索';
   found[0]=copy;
  }
 }
}


searchIndex.push(
  ['suspension.html','双叉臂硬点与选簧','工程实训','悬架几何、轮跳与侧倾选簧','双叉臂 硬点 选簧 侧倾 运动比'],
  ['review.html','跨组设计评审与交接','工程实训','汇总四组文件检查冲突与签核','跨组 评审 交接 签核 冲突'],
  ['partflow.html','零件实战（立柱与吊耳）','工程实训','从设计到 DFM、公差、量具与首检','零件实战 立柱 吊耳 H7 k6 g6 FAI DFM'],
  ['evpack.html','电车三电与高压安全回路','工程实训','电池分段、80 kW 限功、预充放电、SDC/TSAL 与 22 km 能耗','电车三电 电池箱 高压 安全回路 SDC TSAL AIR 预充 放电 80kW 熔断器 22km EV5 EV6'],
  ['aero.html','空气动力学与规则包络','工程实训','T9.3.1 外包络、攻角失速、CoP 平衡与下压力增重权衡','空动 尾翼 前翼 下压力 风阻 CoP 压力中心 T9.3.1 攻角 失速'],
  ['brake.html','制动液压与抱死车检','工程实训','I-曲线、平衡杆双主缸、四轮抱死与盘温升','制动 液压 平衡杆 主缸 卡钳 抱死 I曲线 BSPD T7.1'],
  ['powertrain.html','动力齿比与冷却热平衡','工程实训','95–130 km/h 极速窗、75 m 加速、散热器热平衡与 CV/EV 红线','动力 传动 齿比 加速 75m 冷却 散热器 限流阀 20mm 噪声 110dB 链条'],
  ['testing.html','赛道测试与动态计分','工程实训','动态赛计分、G-G 附着圆、耐久换手与三点胎温诊断','赛道测试 动态计分 GG图 附着圆 八字绕环 胎温 耐久效率 DOO 罚时'],
  ['static.html','静态三赛与千分策略','工程实训','设计 150、成本迟交 100、商业盈亏 75 与 1000 分总策略','静态 设计答辩 成本 BOM 迟交扣分 A8.3 商业答辩 盈亏平衡 千分策略'],
  ['composites.html','复材夹层 SES 与真空袋工艺','工程专项','三点弯 EI 等效、对称铺层、芯材剪切与树脂配比','复材 碳纤维 蜂窝 单体壳 三点弯 SES 铺层 真空袋 树脂'],
  ['electronics.html','低压线束、CAN 与数采预检','工程专项','AWG 压降、CAN 60Ω 终端与负载、采样率防混叠与 90 min 电源预算','低压 线束 AWG 压降 CAN 总线 终端电阻 60欧姆 采样率 混叠 DAQ 电源预算'],
  ['scrut.html','赛场车检六关记录表','工程专项','逃生称重、45°/60°倾斜、噪声淋雨EBS、四轮抱死与放行贴纸','车检 倾斜 60度 45度 逃生 5秒 称重 淋雨 绝缘 EBS 抱死 贴纸'],
  ['workshop.html','紧固件与公差实战','工程专项','ISO 898-1 预紧扭矩、旋合滑牙、WC/RSS 公差叠加、焊缝与轴承寿命','紧固件 螺栓 扭矩 预紧 8.8 10.9 12.9 旋合 公差叠加 RSS 焊缝 轴承 L10h T11.1.1'],
  ['autonomous.html','无人驾驶系统实战','工程专项','LiDAR 视场、EBS ≤200 ms/>10 m/s²、D9.4 循迹计分与 ASSI 状态机','无人驾驶 FSAC 感知 激光雷达 锥桶 EBS ASSI 循迹 D9.4 AV2.3.1 AV4.1.1'],
  ['steering.html','转向几何与阿克曼实战','工程专项','阿克曼比例、主销偏移距、转向力矩、≤7°自由行程与跳动转向','转向 阿克曼 主销 偏移距 后倾 自由行程 7度 跳动转向 bump steer T2.3.1 T3.1.1'],
  ['iad.html','缓冲吸能与防侵板实战','工程专项','7350 J 吸能、20g/40g 减速度、1.5/4.0 mm 防侵板与 8×M8 螺接','缓冲 吸能 防侵板 IAD AIP 7350 20g 40g 蜂窝 T4.24.1 T4.22.1'],
  ['ergo.html','人机座舱与安全带实战','工程专项','95% 模板、915 mm 踏板距、六点安全带角度、头枕间距与方向盘可达性','人机 座舱 95百分位 踏板 安全带 腰带 肩带 头枕 T4.10.5 T6.1.2 T6.4.1'],
  ['tire.html','轮胎特性与胎压窗口实战','工程专项','载荷敏感性、侧偏角曲线、纵侧摩擦圆、外倾推力与雨胎规则','轮胎 侧偏 载荷敏感性 摩擦圆 胎压 外倾 雨胎 暖胎器 T2.6.1 T2.7.1'],
  ['telemetry.html','赛道遥测与数采分析实战','工程专项','分段圈速 Δt、油刹重叠审计、不足转向梯度与减震速度直方图','遥测 数采 MoTeC AiM 圈速 重叠 滑行 不足转向 减震直方图'],
  ['drivetrain.html','驱动传动与半轴校核实战','工程专项','半轴扭转安全系数、临界转速、LSD 预紧锁止与链防护覆盖','驱动 传动 半轴 扭转 临界转速 差速器 LSD 链条 防护罩'],
  ['stiffness.html','车架扭刚与焊缝疲劳实战','工程专项','扭刚/侧倾比、4130 焊缝 HAZ Goodman 疲劳与模态解耦','车架 扭转刚度 焊缝 疲劳 Goodman 4130 模态 固有频率 T4.4.1'],
  ['pitops.html','P 房运维与耐久换手指挥台','工程专项','180 s 耐久换手甘特图、干换雨胎、Tier A/B/C 备件与发车预检','P房 运维 换手 180秒 耐久 雨胎 备件 发车区 预检'],
  ['mastery.html','整车工程全景矩阵','总控面板','四大维度 24 项工作台本机签核进度与整车总包导出','全景 矩阵 汇总 进度 总包 仪表盘 签核'],
  ['thermal.html','电池包热管理与 60 °C 红线实战','工程专项','电芯 I²R 产热、冷板/风冷温差、28 分钟升温曲线与 60 °C 红线','电池 热管理 60度 冷板 风冷 I2R 温升 EV5.3.1'],
  ['intake.html','进气限流与喷油标定实战','工程专项','20mm 限流阀临界流量、Helmholtz 谐振、喷油占空比与 22km 油耗','进气 限流阀 20mm Helmholtz 喷油 Lambda CV1.1.1'],
  ['weight.html','整车称重与角重配平实战','工程专项','质量预算、质心高度、60° 侧翻与四轮角重对角比','称重 角重 质心 侧翻 T3.6.1 S2.7.1']
);
