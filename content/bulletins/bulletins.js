// 分数、名次与队名的逐条核验链接见 qa/badcases.md。
const bulletins = [
  {
    tag: '总冠军荣誉', date: '2026-11-08', mark: '939.2', location: '成都 · 天府国际赛车场',
    title: '2026 FSCC 燃油组：吉林大学吉速车队夺冠，达成「七连冠」',
    short: '吉林大学吉速车队实现七连冠',
    summary: '吉速包揽赛车设计、成本与制造分析、商业报告、直线加速、高速避障、耐久测试六项第一，第八次夺冠。',
    url: 'https://www.formulastudent.cn/',
    image: 'bulletin-1.webp',
    pos: 'center 42%',
    credit: '图源：吉林大学新闻网 / 中国吉林网'
  },
  {
    tag: '电车组荣誉', date: '2026-11', mark: 'FSEC', location: '合肥 · 中国大学生电动方程式大赛',
    title: '2026 FSEC 电动组：深圳技术大学极光车队首夺全国总冠军',
    short: '深技大极光车队首夺电动组总冠军',
    summary: '百余支中外车队齐聚合肥。极光车队（AURORA Racing）拿下直线加速、高速避障和耐久三项第一。',
    url: 'https://www.formulastudent.cn/',
    image: 'bulletin-2.webp',
    pos: '53.5% 64%',
    credit: '图源：深圳技术大学官网'
  },
  {
    tag: '国际赛讯', date: '2026-08', mark: '#33', location: '德国 · 霍根海姆赛道',
    title: 'FSG 2026 德国赛：ETH Zürich（AMZ Racing）卫冕总冠军',
    short: '苏黎世联邦理工卫冕德国赛冠军',
    summary: 'RWTH Aachen（#99）和 NTNU（#63）分获亚军、季军，TU Hamburg（#78）夺得无人驾驶杯。',
    url: 'https://www.formulastudent.de/',
    image: 'bulletin-3.webp',
    pos: 'center 28%',
    credit: '图源：Formula Student Germany'
  },
  {
    tag: '官方规则', date: '2026 赛季', mark: 'v1.1', location: '技术审查 · 规则文件',
    title: 'FS Rules 2026 v1.1 与中国赛官方规则红线查阅',
    short: 'FS Rules v1.1 与中国赛规则红线',
    summary: '重点核对后翼尺寸包络、复合材料层合板和电气安全要求。冻结车架与空套设计前，以当季中国赛勘误为准。',
    url: 'https://www.formulastudent.cn/', rules: true,
    image: 'bulletin-4.webp',
    pos: 'center 42%',
    credit: '图源：FSG Academy 2026'
  },
  {
    tag: '赛季回顾', date: '2025-10', mark: '927.61', location: '郑州 · 合肥',
    title: '2025 赛季回顾：吉林大学郑州卫冕七冠王，强队多点开花',
    short: '吉速郑州卫冕，同济电车合肥摘银',
    summary: '吉速以 927.61 分卫冕。11 月合肥站，同济 DIAN Racing 获电动组亚军、直线加速第一。',
    url: 'https://www.sae-china.org/',
    image: 'bulletin-5.webp',
    pos: 'center 32%',
    credit: '图源：吉林大学新闻网'
  }
];
