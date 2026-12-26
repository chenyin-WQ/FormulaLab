// 全球高价值大学生方程式赛车与工程权威网站库（25 个 HTTP 200 实测核验入口）
// 审计文件：scripts/resource-curator/sites_audit.json · 核验日期：2026-12-26
const siteCategories = [
  '赛事官网与规则',
  '工程百科与翼型材料库',
  '开源仿真与车队代码',
  '免费 CAD·CAE·PCB 栈',
  '数采·轴承·测试工具'
];

const curatedSites = [
  {
    id: 'site-01', cat: '赛事官网与规则', name: '中国大学生方程式系列赛事官网', domain: 'www.formulastudent.cn',
    url: 'https://www.formulastudent.cn/', cost: '官方免费', bestFor: '全队 / 队长 / 车检官',
    summary: 'FSCC（油车）、FSEC（电车）、FSAC（无人）官方规则发布、勘误与赛程公告总入口。',
    howToUse: '冻结车架、电池包或空套尺寸前，务必下载当年最新规则书及所有勘误通告。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-02', cat: '赛事官网与规则', name: 'Formula Student Germany (FSG)', domain: 'www.formulastudent.de',
    url: 'https://www.formulastudent.de/', cost: '官方免费', bestFor: '全队 / 规则对照',
    summary: '全球最具影响力的大学生方程式赛事官网，FS Rules 是多国赛事规则与 SES 模板的参考基准。',
    howToUse: '遇到国内规则表述模糊处，常可对照 FSG 同年度规则和官方 FAQ 理解立法意图。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-03', cat: '赛事官网与规则', name: 'FSG Academy 官方公开讲座', domain: 'www.formulastudent.de',
    url: 'https://www.formulastudent.de/academy/20261107-helsing', cost: '公开免费', bestFor: '电控 / 无人 / 答辩',
    summary: 'FSG 官方与行业工程师举办的技术研讨会，定期公开设计审查、无人系统与电控安全资料。',
    howToUse: '赛前集中看历年 Academy 幻灯片与讲义，快速了解裁判最关心的安全与工程权衡点。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-04', cat: '赛事官网与规则', name: 'SAE Formula SAE Online', domain: 'www.fsaeonline.com',
    url: 'https://www.fsaeonline.com/', cost: '官方免费', bestFor: '队长 / 设计报告 / 成本',
    summary: '北美 FSAE 官方站点，汇聚往年规则 Q&A、设计报告/商业报告指南与赛务文档。',
    howToUse: '准备 Design Report、Cost Report 和答辩问答时，优先查它的评分细则与时间节点。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-05', cat: '赛事官网与规则', name: '中国汽车工程学会 (SAE-China)', domain: 'www.sae-china.org',
    url: 'https://www.sae-china.org/', cost: '官方免费', bestFor: '全队 / 获奖查证',
    summary: '中国大学生方程式系列赛事主办方官网，发布赛事新闻、官方成绩公告与行业标准动态。',
    howToUse: '适合查询历年赛季回顾、高校荣誉公告和申请校内立项/宣传所需的权威出处。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-06', cat: '工程百科与翼型材料库', name: 'Airfoil Tools 翼型数据库', domain: 'airfoiltools.com',
    url: 'http://airfoiltools.com/', cost: '完全免费', bestFor: '空气动力学组',
    summary: '收录上千种经典翼型坐标（.dat）及不同雷诺数下的升力/阻力/力矩极曲线（Cl-Cd-Cm）。',
    howToUse: '选前/尾翼翼型时先按 FSAE 典型雷诺数初筛升阻比，再导出坐标进 CAD 和 CFD 验证。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-07', cat: '工程百科与翼型材料库', name: 'NASA Glenn 空气动力学入门百科', domain: 'www1.grc.nasa.gov',
    url: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/', cost: '公益免费', bestFor: '空动新手 / 零基础',
    summary: 'NASA 官方编写的零门槛空气动力学图文指南，把升力方程、失速、雷诺数与边界层讲得极透。',
    howToUse: '先用它建立直觉（为什么速度翻倍下压力变四倍），再去看翼型极曲线和 CFD 云图。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-08', cat: '工程百科与翼型材料库', name: 'The Engineering ToolBox', domain: 'www.engineeringtoolbox.com',
    url: 'https://www.engineeringtoolbox.com/', cost: '完全免费', bestFor: '机械 / 动力 / 冷却',
    summary: '工程师口袋手册级站点，涵盖材料弹性模量、螺栓强度、管道沿程阻力、空气密度与单位换算。',
    howToUse: '做冷却水路压降、车架管材截面积/惯性矩或螺栓预紧力手算时直接查表验算。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-09', cat: '工程百科与翼型材料库', name: 'AZoM 材料科学与工程百科', domain: 'www.azom.com',
    url: 'https://www.azom.com/', cost: '公开免费', bestFor: '机加工 / 车架 / 传动',
    summary: '提供 4130 铬钼钢、6061/7075 铝、304 不锈钢及 Ti-6Al-4V 钛合金化学成分与典型力学数据。',
    howToUse: '写材料选型报告和 SES 证明前核对不同热处理状态下的典型屈服与抗拉强度。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-10', cat: '工程百科与翼型材料库', name: 'Protolabs Network CNC 设计指南', domain: 'www.hubs.com',
    url: 'https://www.hubs.com/guides/cnc-machining/', cost: '公开免费', bestFor: '机械组 / 外协发图',
    summary: '系统讲透 CNC 型腔圆角、深径比、壁厚、螺纹深度、阳极氧化膜厚及成本优化逻辑。',
    howToUse: '给加工厂发 STEP 和 2D 图纸前对照清单逐项自查，避免图纸标错导致报价翻倍。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-11', cat: '工程百科与翼型材料库', name: 'NORAMARK ISO 首选公差配合表', domain: 'www.noramark.com',
    url: 'https://www.noramark.com/resources/charts/preferred-fits-chart/', cost: '公开免费', bestFor: '底盘 / 轮边 / 机加工',
    summary: '清晰的基孔制 ISO 首选配合对照表（H7/g6、H7/h6、H7/k6、H7/p6 等间隙与过盈方向）。',
    howToUse: '确定销轴、衬套和轴承座配合性质时快速初选，最终公差值仍须查具体直径段国标。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-12', cat: '开源仿真与车队代码', name: 'BITFSAE 北理工电车队开源组织', domain: 'github.com',
    url: 'https://github.com/BITFSAE/.github', cost: '开源免费', bestFor: '电控 / 队长 / 新人培养',
    summary: '国内顶尖大学生电动方程式车队公开的新手引导、Git 协作规范与软件分层结构范本。',
    howToUse: '参考它区分 rookie 预备组和主力组的仓库组织方式，解决“换届代码丢一半”的老问题。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-13', cat: '开源仿真与车队代码', name: 'MIT Motorsports 车队官网', domain: 'fsae.mit.edu',
    url: 'https://fsae.mit.edu/', cost: '公开参考', bestFor: '全队 / 工程文化与传承',
    summary: '麻省理工方程式车队官方站点，展示历代电动/无人赛车演进、分组架构与技术总结思路。',
    howToUse: '适合在赛季规划和设计评审时对比顶尖高校车队如何做系统迭代与工程文档沉淀。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-14', cat: '开源仿真与车队代码', name: 'FSDS 无人方程式开源仿真器', domain: 'fs-driverless.github.io',
    url: 'https://fs-driverless.github.io/Formula-Student-Driverless-Simulator/', cost: '开源免费', bestFor: '无人驾驶 / 感知规控',
    summary: '基于 Unreal / AirSim 的大学生方程式无人驾驶开源仿真环境，支持激光雷达、相机与 ROS。',
    howToUse: '没有实车或下雨没法下地时，先用它调试锥桶识别、路径规划与控制器闭环。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-15', cat: '开源仿真与车队代码', name: 'OpenFOAM 开源 CFD 工具箱', domain: 'www.openfoam.com',
    url: 'https://www.openfoam.com/', cost: '开源免费', bestFor: '空气动力学组',
    summary: '业界与高校广泛使用的开源计算流体力学平台，无商业许可证限制，支持多核集群并行。',
    howToUse: '适合预算紧张或需要跑整车批量翼面扫参的空动组，配合 ParaView 后处理分析尾流。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-16', cat: '开源仿真与车队代码', name: 'FreeCAD 开源参数化 CAD', domain: 'www.freecad.org',
    url: 'https://www.freecad.org/', cost: '开源免费', bestFor: '零预算新队 / 创客',
    summary: '跨平台完全免费的参数化三维建模软件，原生支持 STEP/IGES 互操作与基础工程图导出。',
    howToUse: '适合还没拿到商业 CAD 授权的新手队员练习草图约束、拉伸切除与装配基本功。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-17', cat: '开源仿真与车队代码', name: 'GitHub · Formula Student 开源专题', domain: 'github.com',
    url: 'https://github.com/topics/formula-student', cost: '开源免费', bestFor: '电控 / 圈速仿真 / 无人',
    summary: '汇集全球车队开源的圈速仿真器、BMS 固件、CAN 协议解析、SLAM 感知与悬架脚本。',
    howToUse: '立项造轮子前先按关键词搜一遍现有开源实现，重点看 Star 活跃度与开源许可证。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-18', cat: '免费 CAD·CAE·PCB 栈', name: 'Ansys Student 官方免费学生版', domain: 'ansys.synopsys.com',
    url: 'https://ansys.synopsys.com/academic/students', cost: '学生免费', bestFor: '车架 / 悬架 / 空动',
    summary: '官方提供的免费学生版结构静力学、模态与 Fluent CFD 工具包（有网格规模上限）。',
    howToUse: '适合新手在家学习有限元前处理、边界条件设定、网格无关性与结果后处理解读。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-19', cat: '免费 CAD·CAE·PCB 栈', name: 'SimScale 云端 CAE 仿真平台', domain: 'www.simscale.com',
    url: 'https://www.simscale.com/', cost: '免费额度 / 赞助', bestFor: '空动 / 散热 / 无高配电脑',
    summary: '完全运行在浏览器里的云端 CFD 与有限元平台，对没有工作站电脑的本科生极其友好。',
    howToUse: '轻薄本也能快速跑散热风道或简易翼型对比，还可浏览社区公开的 FSAE 仿真案例。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-20', cat: '免费 CAD·CAE·PCB 栈', name: 'KiCad 开源电路与 PCB 设计', domain: 'www.kicad.org',
    url: 'https://www.kicad.org/', cost: '开源免费', bestFor: '电子 / 电控 / BMS 组',
    summary: '无板卡尺寸和层数限制的开源 EDA 套件，支持原理图、多层 PCB、3D 封装与 Gerber 输出。',
    howToUse: '从仪表灯板、传感器转接板到 TSAL/BSPD 安全回路板，都能用 KiCad 协作并接 Git 管理。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-21', cat: '免费 CAD·CAE·PCB 栈', name: 'Onshape Education 教育云 CAD', domain: 'www.onshape.com',
    url: 'https://www.onshape.com/en/education/', cost: '教育免费', bestFor: '异地协作 / 机械总装',
    summary: '浏览器直开的多人实时协作参数化 CAD，自带类似 Git 的分支版本管理，无须本地大显卡。',
    howToUse: '非常适合大学生车队多人同时改同一总装、审查谁改了哪颗螺栓位置并随时回滚版本。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-22', cat: '数采·轴承·测试工具', name: 'AiM Sportline 赛车数据采集', domain: 'www.aim-sportline.com',
    url: 'https://www.aim-sportline.com/', cost: '免费软件 / 硬件', bestFor: '测试 / 驾驶 / 电控组',
    summary: '全球大学生方程式最常见的仪表与数采生态之一，RaceStudio 分析软件支持免费下载学习。',
    howToUse: '可参考其通道命名、圈速分段、GPS 轨迹叠加和摩擦圆分析范式搭建本队测试复盘表。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-23', cat: '数采·轴承·测试工具', name: 'NSK 轴承配合与游隙技术手册', domain: 'www.nsk.com',
    url: 'https://www.nsk.com/tools-resources/abc-bearings/fits-and-internal-clearance/', cost: '公开免费', bestFor: '轮边 / 悬架 / 传动组',
    summary: '权威轴承厂商公开的旋转载荷分类、内外圈公差带建议及压装后游隙缩减量计算逻辑。',
    howToUse: '设计轮毂立柱轴承座与差速器轴承位时对照核查，避免压装过紧导致轴承发热抱死。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-24', cat: '数采·轴承·测试工具', name: 'KEYENCE 三坐标计量 (CMM) 科普', domain: 'www.keyence.com',
    url: 'https://www.keyence.com/products/3d-measure/cmm/', cost: '公开免费', bestFor: '机加工 / 质检 IQC',
    summary: '直观解释三坐标测量机原理、测针标定、形位公差检测与批量来料复测常见应用场景。',
    howToUse: '去学校工程训练中心或外协厂抽检立柱轴承孔同轴度前，先看清需要提交的基准定义。', verifiedDate: '2026-12-26'
  },
  {
    id: 'site-25', cat: '数采·轴承·测试工具', name: 'George Fox 大学车床安全规程', domain: 'maker-hub.georgefox.edu',
    url: 'https://maker-hub.georgefox.edu/wiki/Lathe', cost: '公开免费', bestFor: '金工实习 / 车间安全',
    summary: '高校工程坊公开的普通车床操作与安全检查清单，明确护目镜、袖口、长发与卡盘扳手规范。',
    howToUse: '新人进车间第一课必读：严禁戴手套操作旋转机床，每次上电前确认卡盘扳手已取下。', verifiedDate: '2026-12-26'
  }
];

const scrutineeringGallery = [
  {
    img: 'insp-scrut.webp', pos: 'center 48%', badge: '静态车检',
    title: 'SES 与车架安全合规检查',
    desc: '现场核对主环/前环管材、斜撑节点、紧固件防松与电器急停布局。',
    action: '打开规则红线', route: 'chapter/2', notice: true
  },
  {
    img: 'insp-egress.webp', pos: 'center 48%', badge: '安全准入',
    title: '驾驶舱模板与 5 秒逃生',
    desc: '穿戴全套头盔装备独立离车，确认头部防滚线与踏板/转向空间。',
    action: '卷壹总布专题 →', route: 'chapter/1'
  },
  {
    img: 'insp-brake.webp', pos: '45% 56%', badge: '动态测试',
    title: '双回路制动与四轮抱死',
    desc: '两套独立液压油路须一脚同时抱死四轮，并保持直线稳定无甩尾。',
    action: '制动载荷计算器 →', route: 'calc/3'
  },
  {
    img: 'insp-tilt.webp', pos: 'center 52%', badge: '稳态与操控',
    title: '60° 侧倾前提与动态绕桩',
    desc: '通过无泄漏与防侧翻静态验证后，方可在绕桩/耐久赛道释放抓地极限。',
    action: '全球核验网站库 →', route: 'resources'
  }
];
