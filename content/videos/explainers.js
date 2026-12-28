const videoExplainers = {
  BV1hwzZByEHf: {
    diagram: 'frame',
    series: [
      {
        "bv": "BV1om6bB5Ea9",
        "title": "【02】FSCC莞翎车队关于车架设计的前置人机工程设计",
        "durationSec": 4264,
        "durationText": "01:11:04"
      },
      {
        "bv": "BV1uqFLzVEH5",
        "title": "【03】FSCC莞翎车队关于桁架式钢管车架的设计以及钢管坡口的平面图导出",
        "durationSec": 4696,
        "durationText": "01:18:16"
      },
      {"bv": "BV1NufoBSES2", "title": "【04】FSCC莞翎车队关于SES表的填写以及SE3D模型的制作", "durationSec": 1259, "durationText": "20:59"},
      {
        "bv": "BV1uxFazdEbW",
        "title": "【05】FSCC莞翎车队关于车架模态的前处理以及仿真",
        "durationSec": 4300,
        "durationText": "01:11:40"
      },
      {
        "bv": "BV1tbcKzDECN",
        "title": "【06】FSCC莞翎车队关于车架扭转刚度和弯曲刚度的仿真与计算",
        "durationSec": 1722,
        "durationText": "28:42"
      },
      {
        "bv": "BV1TecKzEEFs",
        "title": "【07】FSCC莞翎车队关于车架的弯曲工况、急转弯工况、紧急制动工况的仿真",
        "durationSec": 1469,
        "durationText": "24:29"
      },
      {
        "bv": "BV1pMfnByEUf",
        "title": "【08】FSCC莞翎车队关于桁架式钢管车架结构的拓扑优化设计",
        "durationSec": 2537,
        "durationText": "42:17"
      }
    ],
    notice: '本互动动画图解依据该视频主题（莞翎车队 D02 桁架车架与座舱安全规则）、FSCC/FS Rules 通行条款及原书第 2 章编写，未逐帧听写原视频音频；具体赛事尺寸请以当季官方规则书为准。',
    steps: [
      ['整车保护笼与三段分区','先在侧视图圈出前隔板、两道防滚环与侧防护。座舱开口和内部截面要分别用规定模板验证。','先固定车手、踏板和动力总成的位置，再连管。把材料、管径、壁厚和连接方式逐一对应到结构等效表（SES）。','像搭帐篷，先给里面的人留够地方，再决定撑杆放在哪儿。'],
      ['主环与前环','主环须用整根连续钢管弯制，不可分段拼焊。冷弯后检查皱褶、压扁与壁厚，前环也要核对截面连续性。','翻滚时，两环撑出头部生存空间。画完环顶连线还要检查主环斜撑一侧，单看主环高度会漏掉后方干涉。','把尺子架在两道拱门上。即使车倒扣，头盔也要和尺子隔开。'],
      ['斜撑与三角化传力','斜撑要接到规定节点。放大中心线交点，检查是否只焊到了横管中段，留下没有支撑的长跨。','理想三角桁架以轴向拉压为主。偏心距 e 会引入附加弯矩 M = F × e。有限元分析（FEA）要保留真实偏置，别把错开的节点自动合并。','给晃动的方框加根对角杆，框就稳了。杆头顶偏了，反而会把边框压弯。'],
      ['前隔板与碰撞吸能区','从车头向后核对吸能器（IA）、防侵入板（AIP）和前隔板的安装顺序、连接与脚部空间，备齐吸能验证资料。','IA 通过压溃吸收能量，AIP 将剩余载荷铺到隔板上。沿上下纵梁追踪力的去向，检查安装面是否会局部弯折。','像快递箱里的缓冲块和硬衬板，一层压缩减速，一层把力摊开。'],
      ['侧面防撞结构','管式车架左右两侧都要检查上管、下管和对角撑。按当季测量基准核对高度带、跨度与接点。','侧撞力要经三角网传到前环和主环。对照两侧截面核查 SES，再检查开孔、接头和焊接热影响区。','像桥边的三角护栏，横杆挡住侧面，斜杆帮它把力送到两头。'],
      ['95 百分位头盔线与 5 秒逃生','用 Percy 模板和每位实车车手分别检查。头盔到两环顶连线净距至少 50 mm，并核对后方限界。全装备系紧后须在 5 秒内独立离车。','按规定坐姿定位髋、肩与头盔，量垂直于基准线的最短距离。实测时从双手握方向盘开始，解带、快拆、越过开口，直到双脚着地。','戴好头盔坐进去，再试着自己出来。能坐下、头顶有余量、能迅速脱身，三件事都要验证。']
    ],
    route: [
      ['规则与安全包络','标出禁入区，核对规则版本',['01'],'2/2.2.4'],
      ['前置人机样架','搭出坐姿样架，实测进出空间',['02'],'1'],
      ['桁架建模与坡口展开','导出切管图，试拼节点间隙',['03'],'2/2.2.2'],
      ['模态前处理与仿真','提交振型图，排查虚接和约束',['05'],'2/2.3.4'],
      ['扭转与弯曲刚度仿真','列出刚度表，对照台架目标',['06'],'2/2.3.3'],
      ['极限工况与拓扑优化','输出改管方案，回到首关复核包络',['07','08'],'2/2.3.2']
    ],
    checks: [
      ['主环由整根钢管连续弯制成形？','沿弯管查拼接痕迹，对照材料证明和弯制记录。','2.1'],
      ['斜撑中心线汇交于节点？','隐藏管面，放大线架测量交点偏差。','2.2.2'],
      ['前隔板框架闭合，吸能器安装面连接完整？','从正面逐边追踪 AIP 和隔板的连接。','2.2.4'],
      ['左右侧防撞管都形成三角形？','逐侧标出上管、下管和斜撑端点。','2.2.4'],
      ['95 百分位模板与车手头盔净空都合格？','量到环顶连线的最短距离，再检查后方限界并计时离车。','2.2.1']
    ]
  }
};

const chassisVideos = [
  {"bv": "BV1Pt411h7zv", "title": "车架培训1-认识车架", "uploader": "梧桐明明桑", "durationText": "15:55", "durationSec": 955, "stage": 1, "role": "车架启蒙", "userPick": true, "aid": 41331573, "seriesGroup": "单期专题"},
  {"bv": "BV1hwzZByEHf", "title": "【01】FSCC莞翎车队关于桁架式钢管车架与座舱安全的规则讲解", "uploader": "Hundred_rivers", "durationText": "51:56", "durationSec": 3116, "stage": 1, "role": "规则与保护笼", "userPick": true, "aid": 115976817344976, "seriesGroup": "莞翎车队【01–08】"},
  {"bv": "BV1MuUPzYEHx", "title": "车架的设计顺序是如何的，如有问题 欢迎各位大佬指教", "aid": 117787783596304, "uploader": "在风中慢慢走", "durationText": "01:29", "durationSec": 89, "stage": 1, "role": "设计顺序总览", "seriesGroup": "单期专题", "userPick": true},
  {"bv": "BV1om6bB5Ea9", "title": "【02】FSCC莞翎车队关于车架设计的前置人机工程设计", "uploader": "Hundred_rivers", "durationText": "01:11:04", "durationSec": 4264, "stage": 2, "role": "前置人机工程", "userPick": false, "seriesGroup": "莞翎车队【01–08】", "aid": 115995356234781},
  {"bv": "BV1NuyTzxEXe", "title": "大学生方程式头枕支架设计分享", "uploader": "yang哥梦想笑了", "durationText": "03:36", "durationSec": 216, "stage": 2, "role": "头枕支架设计", "userPick": true, "aid": 117774881921312, "seriesGroup": "单期专题"},
  {"bv": "BV1xY4y1Q7kA", "title": "FSAE-人体优化-RAMSIS", "aid": 654049242, "uploader": "paul_wei", "durationText": "15:23", "durationSec": 923, "stage": 2, "role": "RAMSIS 人体优化", "seriesGroup": "单期专题", "userPick": true},
  {"bv": "BV1RP4y1P7rm", "title": "从零开始画赛车10（福利案例参数化座椅建模01）", "uploader": "南昌大学梅老板", "durationText": "01:14:43", "durationSec": 4483, "stage": 2, "role": "参数化座椅 01", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 893455657},
  {"bv": "BV1H34y1q7aF", "title": "从零开始画赛车11（福利案例参数化座椅建模02）", "uploader": "南昌大学梅老板", "durationText": "59:32", "durationSec": 3572, "stage": 2, "role": "参数化座椅 02", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 808441713},
  {"bv": "BV1Fb4y1E7zo", "title": "从零开始画赛车12（福利案例参数化座椅建模03）", "uploader": "南昌大学梅老板", "durationText": "01:18:50", "durationSec": 4730, "stage": 2, "role": "参数化座椅 03", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 635976728},
  {"bv": "BV1144y1W7i7", "title": "从零开始画赛车01", "uploader": "南昌大学梅老板", "durationText": "53:57", "durationSec": 3237, "stage": 3, "role": "从零画线框", "userPick": true, "aid": 978351644, "seriesGroup": "从零开始画赛车"},
  {"bv": "BV12V411H7eL", "title": "基于CATIA的FSC车架设计", "uploader": "stovesam", "durationText": "57:02", "durationSec": 3422, "stage": 3, "role": "CATIA 建模", "userPick": true, "aid": 419230254, "seriesGroup": "单期专题"},
  {"bv": "BV1TctVzMEQY", "title": "fsae车架速成01:基座标", "uploader": "sleepy-beluga", "durationText": "14:50", "durationSec": 890, "stage": 3, "role": "速成 01 · 基座标", "seriesGroup": "FSAE 车架速成", "userPick": false, "aid": 114971811841147},
  {"bv": "BV1EKS1BSEv7", "title": "fsae车架速成02：车架建模", "uploader": "sleepy-beluga", "durationText": "19:13", "durationSec": 1153, "stage": 3, "role": "速成 02 · 车架建模", "seriesGroup": "FSAE 车架速成", "userPick": false, "aid": 115644762687734},
  {"bv": "BV1pS4y1o7bD", "title": "从零开始画赛车02", "uploader": "南昌大学梅老板", "durationText": "46:47", "durationSec": 2807, "stage": 3, "role": "从零画赛车 02", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 723349570},
  {"bv": "BV1pP4y177i8", "title": "从零开始画赛车03", "uploader": "南昌大学梅老板", "durationText": "38:07", "durationSec": 2287, "stage": 3, "role": "从零画赛车 03", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 893260208},
  {"bv": "BV1v34y1i7Gd", "title": "从零开始画赛车04", "aid": 808256741, "uploader": "南昌大学梅老板", "durationText": "41:46", "durationSec": 2506, "stage": 3, "role": "从零画赛车 04", "seriesGroup": "从零开始画赛车", "userPick": true},
  {"bv": "BV1y34y1i75F", "title": "从零开始画赛车05", "uploader": "南昌大学梅老板", "durationText": "01:02:17", "durationSec": 3737, "stage": 3, "role": "从零画赛车 05", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 808317467},
  {"bv": "BV1Ca41127Tv", "title": "从零开始画赛车06", "uploader": "南昌大学梅老板", "durationText": "01:07:19", "durationSec": 4039, "stage": 3, "role": "从零画赛车 06", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 210795587},
  {"bv": "BV1mT4y1C7z2", "title": "从零开始画赛车07", "uploader": "南昌大学梅老板", "durationText": "59:51", "durationSec": 3591, "stage": 3, "role": "从零画赛车 07", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 935871098},
  {"bv": "BV1wL411F7Cp", "title": "从零开始画赛车08", "uploader": "南昌大学梅老板", "durationText": "38:07", "durationSec": 2287, "stage": 3, "role": "从零画赛车 08", "seriesGroup": "从零开始画赛车", "userPick": false, "aid": 465906697},
  {"bv": "BV1uqFLzVEH5", "title": "【03】FSCC莞翎车队关于桁架式钢管车架的设计以及钢管坡口的平面图导出", "uploader": "Hundred_rivers", "durationText": "01:18:16", "durationSec": 4696, "stage": 4, "role": "坡口展开图", "userPick": false, "seriesGroup": "莞翎车队【01–08】", "aid": 116006747899495},
  {"bv": "BV1a7b1zzEHX", "title": "如何利用catia制作钢管剖口", "uploader": "sleepy-beluga", "durationText": "10:06", "durationSec": 606, "stage": 4, "role": "CATIA 钢管剖口", "seriesGroup": "FSAE 车架速成", "userPick": false, "aid": 114909115322122},
  {"bv": "BV1Tx9iBSERA", "title": "fsae车架速成03：车架夹具设计", "aid": 116494612564650, "uploader": "sleepy-beluga", "durationText": "13:31", "durationSec": 811, "stage": 4, "role": "速成 03 · 车架夹具", "seriesGroup": "FSAE 车架速成", "userPick": true},
  {"bv": "BV1uxFazdEbW", "title": "【05】FSCC莞翎车队关于车架模态的前处理以及仿真", "uploader": "Hundred_rivers", "durationText": "01:11:40", "durationSec": 4300, "stage": 5, "role": "模态前处理与仿真", "userPick": false, "seriesGroup": "莞翎车队【01–08】", "aid": 116017636445128},
  {"bv": "BV1tbcKzDECN", "title": "【06】FSCC莞翎车队关于车架扭转刚度和弯曲刚度的仿真与计算", "uploader": "Hundred_rivers", "durationText": "28:42", "durationSec": 1722, "stage": 6, "role": "扭转与弯曲刚度", "userPick": false, "seriesGroup": "莞翎车队【01–08】", "aid": 116038825936998},
  {"bv": "BV1TecKzEEFs", "title": "【07】FSCC莞翎车队关于车架的弯曲工况、急转弯工况、紧急制动工况的仿真", "uploader": "Hundred_rivers", "durationText": "24:29", "durationSec": 1469, "stage": 7, "role": "三大极限工况", "userPick": false, "seriesGroup": "莞翎车队【01–08】", "aid": 116038842844719},
  {"bv": "BV1pMfnByEUf", "title": "【08】FSCC莞翎车队关于桁架式钢管车架结构的拓扑优化设计", "uploader": "Hundred_rivers", "durationText": "42:17", "durationSec": 2537, "stage": 8, "role": "结构拓扑优化", "userPick": false, "seriesGroup": "莞翎车队【01–08】", "aid": 116108417894580},
  {"bv": "BV1NufoBSES2", "aid": 116012217271594, "title": "【04】FSCC莞翎车队关于SES表的填写以及SE3D模型的制作", "uploader": "Hundred_rivers", "durationText": "20:59", "durationSec": 1259, "pubDate": "2026-02-04", "views": 993, "favorites": 26, "stage": 1, "role": "SES 与 SE3D", "seriesGroup": "莞翎车队【01–08】", "userPick": false, "note": "SES 与 SE3D", "summary": "把表格中的构件与三维模型逐一对应。", "focus": "同一根管在两处如何编号？"},
  {"bv": "BV1jM411e7Pc", "aid": 524279562, "title": "【Ansys】钢管车架扭转刚度仿真", "uploader": "-CC冲冲冲-", "durationText": "01:14:30", "durationSec": 4470, "pubDate": "2023-02-13", "views": 23667, "favorites": 798, "stage": 6, "role": "钢管车架扭转", "seriesGroup": "-CC冲冲冲- ANSYS 车架仿真", "userPick": false, "note": "钢管车架扭转", "summary": "用钢管车架练习扭转刚度仿真。", "focus": "力臂与转角取自哪里？"},
  {"bv": "BV1bU4y1o7tK", "aid": 682135847, "title": "【ANSYS】FSAE车架有限元分析", "uploader": "-CC冲冲冲-", "durationText": "27:53", "durationSec": 1673, "pubDate": "2022-03-13", "views": 14419, "favorites": 432, "stage": 7, "role": "车架有限元", "seriesGroup": "-CC冲冲冲- ANSYS 车架仿真", "userPick": false, "note": "车架有限元", "summary": "从整架模型入手理解有限元分析。", "focus": "标出载荷和约束的位置。"},
  {"bv": "BV1GPNdejEjM", "aid": 113978466377539, "title": "【小车队入门·ANSYS基操】带副车架的钢管车架扭转刚度仿真", "uploader": "-CC冲冲冲-", "durationText": "33:07", "durationSec": 1987, "pubDate": "2025-02-10", "views": 4848, "favorites": 221, "stage": 6, "role": "副车架扭转", "seriesGroup": "-CC冲冲冲- ANSYS 车架仿真", "userPick": false, "note": "副车架扭转", "summary": "比较带副车架的扭转模型与主车架模型。", "focus": "连接方式怎样影响传力？"},
  {"bv": "BV1MTPoegE1W", "aid": 113940415714260, "title": "【小车队入门·ANSYS基操】FSAE车架仿真报错常见问题", "uploader": "-CC冲冲冲-", "durationText": "32:45", "durationSec": 1965, "pubDate": "2025-02-03", "views": 2748, "favorites": 101, "stage": 5, "role": "ANSYS 排错", "seriesGroup": "-CC冲冲冲- ANSYS 车架仿真", "userPick": false, "note": "ANSYS 排错", "summary": "整理车架仿真常见报错。", "focus": "记录首条错误及触发步骤。"},
  {"bv": "BV14K4y1C7qB", "aid": 882513566, "title": "【FSAE】当我们设计车架时我们在设计什么", "uploader": "梧桐明明桑", "durationText": "17:14", "durationSec": 1034, "pubDate": "2020-03-31", "views": 5142, "favorites": 302, "stage": 1, "role": "设计目标", "seriesGroup": "梧桐明明桑 车架与 CATIA", "userPick": false, "note": "设计目标", "summary": "梳理车架设计要解决的问题。", "focus": "哪些目标受规则约束？"},
  {"bv": "BV1zt411b7Uu", "aid": 41613516, "title": "车架培训2-桁架建模方法", "uploader": "梧桐明明桑", "durationText": "30:23", "durationSec": 1823, "pubDate": "2019-01-25", "views": 22902, "favorites": 696, "stage": 3, "role": "桁架建模", "seriesGroup": "梧桐明明桑 车架与 CATIA", "userPick": false, "note": "桁架建模", "summary": "沿中心线建立桁架几何。", "focus": "交汇杆件是否共用节点？"},
  {"bv": "BV1MK411g7e9", "aid": 500765029, "title": "【FSAE】CATIA_弯曲钢管的绘制", "uploader": "梧桐明明桑", "durationText": "10:51", "durationSec": 651, "pubDate": "2020-12-30", "views": 31866, "favorites": 564, "stage": 3, "role": "CATIA 弯管", "seriesGroup": "梧桐明明桑 车架与 CATIA", "userPick": false, "note": "CATIA 弯管", "summary": "在 CATIA 中表达弯曲钢管。", "focus": "核对弯曲半径与切点。"},
  {"bv": "BV1fy4y187HQ", "aid": 799699275, "title": "FSEC车架规则", "uploader": "南昌大学板爷", "durationText": "32:13", "durationSec": 1933, "pubDate": "2021-03-17", "views": 7796, "favorites": 313, "stage": 1, "role": "FSEC 规则", "seriesGroup": "车架规则 · 坡口 · 单体壳精选", "userPick": false, "note": "FSEC 规则", "summary": "借往届规则学习车架合规检查。", "focus": "按当季规则复核条款。"},
  {"bv": "BV1tb411K71a", "aid": 49093704, "title": "基于ansys的FSEC赛车车架扭转刚度分析", "uploader": "南昌大学板爷", "durationText": "58:10", "durationSec": 3490, "pubDate": "2019-04-12", "views": 23863, "favorites": 610, "stage": 6, "role": "FSEC 扭转分析", "seriesGroup": "车架规则 · 坡口 · 单体壳精选", "userPick": false, "note": "FSEC 扭转分析", "summary": "对照另一套赛车车架扭转分析。", "focus": "比较前先统一边界条件。"},
  {"bv": "BV1C54y1q7bx", "aid": 841415394, "title": "FSAE车架钢管坡口处理", "uploader": "Shawn7ZH", "durationText": "04:58", "durationSec": 298, "pubDate": "2020-07-18", "views": 5842, "favorites": 170, "stage": 4, "role": "钢管坡口", "seriesGroup": "车架规则 · 坡口 · 单体壳精选", "userPick": false, "note": "钢管坡口", "summary": "观察车架钢管端部的坡口处理。", "focus": "管端与相邻管如何贴合？"},
  {"bv": "BV1CyTizCEwT", "aid": 114653111782040, "title": "FSC车架钢管坡口的激光切割预处理", "uploader": "木染水柒", "durationText": "13:28", "durationSec": 808, "pubDate": "2025-06-09", "views": 801, "favorites": 34, "stage": 4, "role": "激光切割准备", "seriesGroup": "车架规则 · 坡口 · 单体壳精选", "userPick": false, "note": "激光切割准备", "summary": "梳理坡口激光切割前的几何准备。", "focus": "核对管端方向和切割轮廓。"},
  {"bv": "BV1ZX4y1V7d3", "aid": 714584420, "title": "#如何打造一块方程式赛车单体壳# The Carbon Fibre Monocoque", "uploader": "FSAEerTV", "durationText": "24:28", "durationSec": 1468, "pubDate": "2021-03-12", "views": 10324, "favorites": 345, "stage": 8, "role": "碳纤维单体壳", "seriesGroup": "车架规则 · 坡口 · 单体壳精选", "userPick": false, "note": "碳纤维单体壳", "summary": "了解碳纤维单体壳的制作。", "focus": "与管架相比，载荷如何传递？"},
  {"bv": "BV1tEME6HEPx", "aid": 116889497901614, "title": "大学生方程式ansys基础焊接仿真教学", "uploader": "yang哥梦想笑了", "durationText": "06:41", "durationSec": 401, "pubDate": "2026-07-09", "views": 957, "favorites": 61, "stage": 7, "role": "焊接仿真", "seriesGroup": "车架规则 · 坡口 · 单体壳精选", "userPick": false, "note": "焊接仿真", "summary": "从基础焊接模型理解局部连接。", "focus": "焊缝附近要观察哪些量？"},
  {"bv": "BV1gJC1zuEPe", "aid": 117779629870034, "title": "以大学生方程式赛车设计的视角打开四种刚度", "uploader": "在风中慢慢走", "durationText": "03:00", "durationSec": 180, "pubDate": "2026-12-13", "views": 783, "favorites": 54, "stage": 6, "role": "四种刚度", "seriesGroup": "车架规则 · 坡口 · 单体壳精选", "userPick": false, "note": "四种刚度", "summary": "区分赛车设计中的不同刚度概念。", "focus": "逐项写出载荷、变形和单位。"}
];

const aeroVideos = [
  {"bv": "BV1tf4y1F7RL", "title": "车身空套组-空气动力学套件入门教程", "uploader": "天印泠风车队", "durationText": "48:18", "durationSec": 2898, "stage": 1, "role": "空套入门总览", "seriesGroup": "车队入门与建模", "userPick": false, "id": 11, "aid": 380868118},
  {"bv": "BV1aByXzAEPe", "title": "大型连续剧-FSAE赛车空气动力学【赛博算命】第001期", "aid": 117666232666646, "uploader": "战术二狗子", "durationText": "41:19", "durationSec": 2479, "stage": 1, "role": "赛博算命 001", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": true},
  {"bv": "BV1Kb4y1n7Yt", "title": "从零开始画赛车09（空套01）", "uploader": "南昌大学梅老板", "durationText": "01:06:30", "durationSec": 3990, "stage": 2, "role": "空套 01 建模", "seriesGroup": "车队入门与建模", "userPick": false, "aid": 635895464},
  {"bv": "BV1XKyfzEEWe", "title": "大型连续剧-FSAE赛车空气动力学【赛博算命】+【赛博要饭】第002期", "uploader": "战术二狗子", "durationText": "24:00", "durationSec": 1440, "stage": 3, "role": "赛博算命 002", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117670896733128},
  {"bv": "BV1gFyrz8EME", "title": "大型连续剧-FSAE空气动力学【赛博算命】-003期-2026北理电车+油车+UIUC概念车", "uploader": "战术二狗子", "durationText": "55:21", "durationSec": 3321, "stage": 3, "role": "赛博算命 003 · 北理/UIUC", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117675678238281},
  {"bv": "BV1KpySz2E7a", "title": "大型连续剧-FSAE空气动力学【赛博算命】-004期-疑似北京大区集合", "uploader": "战术二狗子", "durationText": "51:25", "durationSec": 3085, "stage": 4, "role": "赛博算命 004 · 北京大区", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117681181166114},
  {"bv": "BV1X91WzpEsK", "title": "大型连续剧-FSAE赛车空气动力学【赛博算命】005期-同济油车&上交油电", "uploader": "战术二狗子", "durationText": "49:19", "durationSec": 2959, "stage": 4, "role": "赛博算命 005 · 同济/上交", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117687170630505},
  {"bv": "BV1Pk1uzvE1Q", "title": "大型连续剧-FSAE赛车空气动力学【赛博算命】-006期 南京理工/利物浦/北航/广东工业/安工程/不知名投稿", "uploader": "战术二狗子", "durationText": "01:02:52", "durationSec": 3772, "stage": 5, "role": "赛博算命 006 · 多校合评", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117693999024865},
  {"bv": "BV1di1QzBEJQ", "title": "大型连续剧-FSAE赛车空气动力学【赛博算命】-007期 帝国理工新规车/", "uploader": "战术二狗子", "durationText": "46:52", "durationSec": 2812, "stage": 5, "role": "赛博算命 007 · 帝国理工新规", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117703662634123},
  {"bv": "BV1891Yz5EfG", "title": "大型连续剧-FSAE赛车空气动力学【赛博算命】008期-福建与台湾海峡大区合集", "uploader": "战术二狗子", "durationText": "50:50", "durationSec": 3050, "stage": 6, "role": "赛博算命 008 · 闽台大区", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117709182340001},
  {"bv": "BV1TKk6zSESU", "title": "大型连续剧-FSAE赛车空气动力学【赛博算命】009-第一季完结", "uploader": "战术二狗子", "durationText": "47:09", "durationSec": 2829, "stage": 6, "role": "赛博算命 009 · 第一季完结", "seriesGroup": "FSAE 空动【赛博算命】第一季", "userPick": false, "aid": 117720255366480}
];

const suspensionVideos = [
  {"bv": "BV132AgzkEkj", "title": "【干货】轮胎工作原理无死角教学【开赛车的工程师】第一集", "uploader": "飙狂男", "durationSec": 1928, "durationText": "32:08", "stage": 1, "role": "轮胎工作原理", "aid": 116271324597957, "seriesGroup": "开赛车的工程师"},
  {"bv": "BV1J6XDBkEcQ", "title": "【干货】车辆动态与动力学原理【开赛车的工程师】第二集", "uploader": "飙狂男", "durationSec": 2299, "durationText": "38:19", "stage": 1, "role": "车辆动态原理", "aid": 116312881761291, "seriesGroup": "开赛车的工程师"},
  {"bv": "BV1VqKw67ERR", "title": "【干货】载荷转移（刚性）【开赛车的工程师】第三集", "uploader": "飙狂男", "durationSec": 2028, "durationText": "33:48", "stage": 2, "role": "刚性载荷转移", "aid": 116939426892520, "seriesGroup": "开赛车的工程师"},
  {"bv": "BV1rftm6LEQu", "title": "【干货】用工程学剖析高性能驾驶【开赛车的工程师】第四集", "uploader": "飙狂男", "durationSec": 2264, "durationText": "37:44", "stage": 6, "role": "高性能驾驶剖析", "aid": 117202124540990, "seriesGroup": "开赛车的工程师", "apiTitle": "【干货】最大发挥赛车性能【开赛车的工程师】第四集"},
  {"bv": "BV1yd4y1Z7xD", "title": "让轮胎保持快乐!（大学生方程式秋季校园2020线上会议）帕特 克拉克", "uploader": "葉湘倫的秘密", "durationSec": 7310, "durationText": "02:01:50", "stage": 1, "role": "Pat Clarke 轮胎", "aid": 401413308, "seriesGroup": "OptimumG 悬架与轮胎研讨会"},
  {"bv": "BV1mV4y1o72n", "title": "几何运动学设计方法-悬架设计系列OptimumG 第一集", "uploader": "葉湘倫的秘密", "durationSec": 1227, "durationText": "20:27", "stage": 3, "role": "几何运动学第1集", "aid": 867868253, "seriesGroup": "OptimumG 悬架与轮胎研讨会"},
  {"bv": "BV1TM4y1a74N", "title": "和我一起设计!立柱主销点_悬架设计系列 第二集", "uploader": "葉湘倫的秘密", "durationSec": 1559, "durationText": "25:59", "stage": 4, "role": "立柱主销点第2集", "aid": 910275654, "seriesGroup": "OptimumG 悬架与轮胎研讨会"},
  {"bv": "BV12k4y1p7ag", "title": "减振阻尼器研讨会 日本大学生方程式课程频道", "uploader": "葉湘倫的秘密", "durationSec": 7272, "durationText": "02:01:12", "stage": 5, "role": "减振阻尼器研讨会", "aid": 742079519, "seriesGroup": "OptimumG 悬架与轮胎研讨会"},
  {"bv": "BV1BP411m7a7", "title": "应用于大学生方程式的性能工程 |性能工程系列 - 第五集", "uploader": "葉湘倫的秘密", "durationSec": 2019, "durationText": "33:39", "stage": 6, "role": "性能工程第5集", "aid": 312795488, "seriesGroup": "OptimumG 悬架与轮胎研讨会", "apiTitle": "应用于大学生方程式的性能工程 |性能工程系列OptimumG - 第五集"},
  {"bv": "BV1dM4y1n7dC", "title": "FSAE车辆测试和调校-Claude Rouelle克劳德·鲁埃尔OptimumG- 俄罗斯大学生方程式网络研讨会", "uploader": "葉湘倫的秘密", "durationSec": 5533, "durationText": "01:32:13", "stage": 6, "role": "测试与调校", "aid": 912516133, "seriesGroup": "OptimumG 悬架与轮胎研讨会", "apiTitle": "FSAE车辆测试和调校-Claude Rouelle克劳德·鲁埃尔OptimumG- 俄罗斯大学生方程式网络研讨会 双语字幕"},
  {"bv": "BV1Xg4y1K7x5", "title": "驾驶员和底盘汇报 - Claude Rouelle克劳德·鲁埃尔OptimumG-俄罗斯大学生方程式网络研讨会 双语字幕", "uploader": "葉湘倫的秘密", "durationSec": 5058, "durationText": "01:24:18", "stage": 6, "role": "车手与底盘汇报", "aid": 827550223, "seriesGroup": "OptimumG 悬架与轮胎研讨会", "apiTitle": "FSAE驾驶员和底盘汇报-Claude Rouelle克劳德·鲁埃尔OptimumG-俄罗斯大学生方程式网络研讨会 双语字幕"},
  {"bv": "BV1n7411A7Z6", "title": "VI-grade_FSAE_轮胎数据分析和轮胎模型拟合", "uploader": "VI-grade中国", "durationSec": 9215, "durationText": "02:33:35", "stage": 1, "role": "轮胎模型拟合", "aid": 90232308, "seriesGroup": "车队实操与仿真建模"},
  {"bv": "BV1t7411e7Jr", "title": "FSAE悬架设计培训（1）", "uploader": "张杨北路落日废车", "durationSec": 2347, "durationText": "39:07", "stage": 3, "role": "FSAE 悬架培训", "aid": 84570529, "seriesGroup": "车队实操与仿真建模"},
  {"bv": "BV1GG4y1a7u8", "title": "ADAMS Car快速入门教程（第三讲下：悬架模型建模实例）", "uploader": "小可爱的橙子_", "durationSec": 4394, "durationText": "01:13:14", "stage": 6, "role": "ADAMS Car 建模", "aid": 814523924, "seriesGroup": "车队实操与仿真建模"}
];

const evVideos = [
  ["BV16e411H7GR", 241286170, "Fury电气组2024全体培训第0课-招新题讲解", "Bobb1y灬", 1607, "26:47", 1, "第 0 课 · 招新题", "Fury 电气组 2024 全体培训"],
  ["BV1fK411Y74t", 496309176, "Fury电气组2024全体培训第0课-招新题讲解续", "Bobb1y灬", 330, "05:30", 1, "第 0 课 · 招新续", "Fury 电气组 2024 全体培训"],
  ["BV1Cw411J7YB", 326336446, "Fury电气组2024全体培训第1课-课程大纲及注意事项", "Bobb1y灬", 1514, "25:14", 1, "第 1 课 · 课程大纲", "Fury 电气组 2024 全体培训"],
  ["BV1Fk4y1S7j5", 751749829, "Fury电气组2024全体培训第5讲-高压指示器、DC/DC、HVD和放电回路", "Bobb1y灬", 1902, "31:42", 1, "第 5 讲 · TSAL/HVD/放电", "Fury 电气组 2024 全体培训"],
  ["BV1aj421Q73B", 1650973108, "Fury电气组2024全体培训第8课-安全回路开关及VCU概述", "Bobb1y灬", 1709, "28:29", 2, "第 8 课 · 安全回路与 VCU", "Fury 电气组 2024 全体培训"],
  ["BV1se411Y7U8", 239189992, "Fury电气组2024全体培训第4讲-IMD和电压变送器", "Bobb1y灬", 2082, "34:42", 2, "第 4 讲 · IMD 与电压变送", "Fury 电气组 2024 全体培训"],
  ["BV13V41197Xi", 411501558, "Fury电气组2024全体培训第3课-预充电和AIR", "Bobb1y灬", 1555, "25:55", 3, "第 3 课 · 预充电与 AIR", "Fury 电气组 2024 全体培训"],
  ["BV1Fi4y1W7F7", 538987234, "Fury电气组2024全体培训第2课-电池介绍", "Bobb1y灬", 2298, "38:18", 4, "第 2 课 · 电池介绍", "Fury 电气组 2024 全体培训"],
  ["BV18A4m1L7h7", 1100086114, "Fury电气组2024全体培训第7讲-BMS", "Bobb1y灬", 3685, "01:01:25", 4, "第 7 讲 · BMS", "Fury 电气组 2024 全体培训"],
  ["BV1RA4m1L7S6", 1100135320, "Fury电气组2024全体培训第6讲-BSPD", "Bobb1y灬", 2311, "38:31", 5, "第 6 讲 · BSPD", "Fury 电气组 2024 全体培训"],
  ["BV1Mm411Q7HU", 1900754714, "Fury电气组2024全体培训第9课-华海VCU编程实操", "Bobb1y灬", 4545, "01:15:45", 5, "第 9 课 · 华海 VCU 编程", "Fury 电气组 2024 全体培训"],
  ["BV1RJ4m1e7Fi", 1251154164, "Fury电气组2024全体培训第10课-DBC的解析", "Bobb1y灬", 3203, "53:23", 6, "第 10 课 · DBC 解析", "Fury 电气组 2024 全体培训"],
  ["BV1jz421Q7jN", 1351482478, "Fury电气组2024全体培训第11课-汽车嵌入式V字形开发流程介绍", "Bobb1y灬", 2921, "48:41", 6, "第 11 课 · 嵌入式 V 型开发", "Fury 电气组 2024 全体培训"],
  ["BV1EjSszGEjG", 117839591637967, "【FSG Academy 2026｜07-01】无人驾驶与电气车检：紧急制动、BSPD 和轮边电机互锁【中英双语】", "百渡sama", 2635, "43:55", 2, "FSG 2026 电气车检", "国际车检与遥测实操"],
  ["BV1Cj411f7wk", 91064758, "EESC-USP Formula SAE  大学生方程式 车载与遥测数据", "EMx月玄", 87, "01:27", 6, "车载遥测数采", "国际车检与遥测实操"]
].map(([bv,aid,title,uploader,durationSec,durationText,stage,role,seriesGroup]) =>
  ({bv,aid,title,uploader,durationSec,durationText,stage,role,seriesGroup,
    apiTitle:title.includes('讲-') ? title.replace('讲-','课-') : undefined}));

const preloadVideo = {
  bv:'BV1Fs421M7ja', aid:1855852996, title:'理解机械差速器的预载设定_Optimum G性能工程系列 第四集',
  uploader:'葉湘倫的秘密', durationSec:707, durationText:'11:47'
};
const brakingVideos = [
  ['BV14g3g6iEeu',1,'制动系统科普'],
  ['BV19BuC6BEHE',2,'制动计算表格'],
  ['BV1wrFuzjE9P',3,'制动底板 ANSYS'],
  ['BV1EjSszGEjG',6,'紧急制动与车检'],
  ['BV1VH4y1P72u',4,'轮边二维装配'],
  ['BV1jFAeeXEj6',4,'德累斯顿轮毂制造'],
  ['BV1dJ411k7o8',4,'NTNU 电动轮边'],
  ['BV1fJ411y7dN',5,'差速器原理经典'],
  [preloadVideo.bv,5,'OptimumG 差速器预载']
].map(([bv,stage,role]) => {
  const item = bv === preloadVideo.bv ? preloadVideo : videos.find(v=>v.bv===bv);
  return {...item, aid:item.aid || importRules.catalogAids[bv], stage, role,
    seriesGroup:stage===4 || stage===5 ? '轮边总成、轮毂与差速器' : '制动系统设计与安全校核'};
});

const seriesWorkflows = {
  chassis: {
    slug: 'chassis', diagram: 'frame', shortName:'车架设计', highlight:'3 极限工况',
    title: '桁架式钢管车架设计全流程',
    subtitle: '整合 42 条已核验车架教学视频，涵盖莞翎车队全系列、CATIA 建模、坡口加工、ANSYS 仿真与单体壳制作，以 8 阶段交互动画串联“规则保护笼 → 人机样架 → 线框建模 → 坡口焊接 → 模态仿真 → 刚度标定 → 极限工况 → 拓扑优化闭环”',
    notice: '本图解依据 42 条视频的公开标题、合集结构、FSCC / FS Rules 通行条款及原书第 1–2 章提炼，未逐帧听写原视频音频。图中载荷为教学示例，具体尺寸与管材规格以当季官方规则书为准。',
    videos: chassisVideos,
    stages: [
      {
        title: '认识车架与规则保护笼', shortTitle: '规则保护笼', phase: '定义与合规',
        deliverable: '保护包络图与 SES 清单', keywords: '主环 前环 防滚 离车',
        bookRefs: [['2/2.2.4','车架结构设计'],['2/2.1.4','结构相关文件']], articleIds: [5],
        cards: {
          red: '按 2026 中国赛 T 4.11.1 查主环连续钢管，冷弯是工艺选择。把前隔板、防滚环和侧防护的材料证明、尺寸及连接方式逐项填进 SES。',
          blue: '在侧视图上连起两环顶部，用戴头盔的车手检查净空，再单独验证离车路线。静态净空和动态逃生要分别通过。',
          green: '想象把直尺架在两道门框上。头盔上方要留出余量，车手也得能迅速从门框之间钻出去。'
        }
      },
      {
        title: '前置人机样架与头枕支架', shortTitle: '人机样架', phase: '人机封装',
        deliverable: '坐姿记录与头枕安装图', keywords: '人机样架 头枕支架 视线 肩带 RAMSIS 参数化座椅',
        bookRefs: [['1/1.5.1','驾驶坐姿'],['1/1.5.3','车手安全装置']], articleIds: [0],
        cards: {
          red: '让不同身材的车手穿齐装备试坐。检查踏板全行程、方向盘快拆、肩带走向与头枕支撑，实测离车时间。',
          blue: '以髋点为基准记录眼点、肩点和脚跟。头枕背板通过三角支架把力送到车架节点，逐向检查支架和紧固件。',
          green: '先用能移动的椅子、方向盘和踏板搭一间驾驶室。矮个子踩得到底，高个子转得开手，才值得把位置焊死。'
        }
      },
      {
        title: '空间线框建模与硬点冻结', shortTitle: '空间线框', phase: '几何建模',
        deliverable: '硬点坐标表与中心线模型', keywords: 'CATIA 硬点 节点偏心 基座标 从零开始画赛车',
        bookRefs: [['2/2.2.2','车架建模初步'],['1/1.1','总体布置']], articleIds: [3,4],
        cards: {
          red: '统一坐标原点与轴向，锁定悬架拾取点和动力安装点。加上真实管径后复查装配干涉和焊枪空间。',
          blue: '杆件中心线尽量汇到同一节点。力的作用线偏离节点 e 时，会多出弯矩 F × e，细长管也随之承受弯曲。',
          green: '把几根吸管捏在同一个点上，推力就能直接传过去。错开一指宽，中间那段就像一把小扳手。'
        }
      },
      {
        title: '钢管坡口展开与夹具焊接', shortTitle: '坡口焊接', phase: '下料制造',
        deliverable: '展开样板与三次测量表', keywords: '坡口展开 鱼嘴口 马鞍口 夹具设计 钢管剖口',
        bookRefs: [['2/2.2.3','坡口处理'],['2/2.4','焊接定位']], articleIds: [4],
        cards: {
          red: '从实际管径和夹角导出样板，核对打印比例与周长。试拼检查间隙，焊前、点固后、脱胎后用同一基准复测。',
          blue: '沿母线切开管面，横坐标是圆周弧长，纵坐标是切口高度。分段对称退焊有助于减小单侧热收缩。',
          green: '把纸卷成筒，贴着另一根管子修剪。摊开就能看到鱼嘴轮廓。图上曲线只讲原理，不能直接拿来下料。'
        }
      },
      {
        title: '有限元前处理与自由模态', shortTitle: '自由模态', phase: '动态模态',
        deliverable: '连接检查表与弹性振型图', keywords: '模态分析 梁单元 刚体模态',
        bookRefs: [['2/2.3.1','有限元模型'],['2/2.3.4','模态分析']], articleIds: [4],
        cards: {
          red: '核对截面、密度和总质量。连通的三维自由车架应有六阶近零刚体模态，出现额外零频先查断点与机构。',
          blue: '排除整体平移和转动，再观察第一阶弹性变形。把频率与实际激振频带比较，振型放大倍数不代表行驶位移。',
          green: '端起一把尺子平移，尺子没有变形。让它像琴弦一样起伏，才看得出哪一段最容易弯。'
        }
      },
      {
        title: '扭转刚度与弯曲刚度仿真', shortTitle: '刚度标定', calcIds:[1], phase: '刚度标定',
        deliverable: '扭矩–转角曲线与挠度表', keywords: '扭转刚度 弯曲刚度 比刚度',
        bookRefs: [['2/2.3.3','车架刚度仿真分析']], articleIds: [4,5],
        cards: {
          red: '注明后端约束、加载位置和单位。比较两版模型时保持工装和载荷一致，切勿把弧度读数直接当作度。',
          blue: '两反向力相距 L，力偶矩为 F·L。用前后相对转角求扭转刚度。另做对称加载，以总力除以挠度求弯曲刚度。',
          green: '像拧毛巾一样扭车架，记录同样力矩下转了几度。再称重，看看新增钢管给每公斤换来了多少刚度。'
        }
      },
      {
        title: '三大极限工况校核', shortTitle: '极限工况', phase: '强度校核',
        deliverable: '三工况应力与反力对照表', keywords: '极限工况 急转弯 制动 弯曲',
        bookRefs: [['2/2.3.2','车架强度仿真分析']], articleIds: [2,6],
        subModes: [
          {label:'2g 垂向弯曲', desc:'质量点对称向下加载，前后轮心提供向上反力。', highlight:'跨中上纵梁受压，下纵梁受拉'},
          {label:'1.5g 急转弯侧载', desc:'横向惯性力指向弯外，外侧轮垂向反力增大。', highlight:'侧撞三角网与防滚环横向剪切'},
          {label:'1.5g 紧急制动前俯', desc:'惯性力指向车头，垂向载荷向前轴转移。', highlight:'前悬安装点与前隔板受压路径'}
        ],
        cards: {
          red: '按项目实测或设计依据确定加速度。逐项核对载荷、轮心反力与力矩平衡，分别记录最小安全裕度。',
          blue: '沿箭头追到安装点，区分拉压、剪切和局部弯曲。对尖角应力峰值做网格收敛检查，再评估屈服、失稳与焊缝。',
          green: '一张桌子从上面压、从侧面推、突然停住，最吃力的桌腿会变化。切换工况，看红色路径移到了哪里。'
        }
      },
      {
        title: '拓扑优化、轻量化与车检闭环', shortTitle: '优化闭环', phase: '优化闭环',
        deliverable: '减重对照表与新版 SES', keywords: '拓扑优化 轻量化 车检',
        bookRefs: [['2/2.3','车架仿真优化'],['2/2.1.4','SES 报告']], articleIds: [5,9],
        cards: {
          red: '锁定规则主结构与安装点。任何删杆或降壁厚方案都要重做包络、材料等效性和 SES 复核。',
          blue: '叠加各工况筛选低贡献杆件，把优化结果还原成可焊管件。复算模态、刚度、强度和屈曲，再比较减重收益。',
          green: '桥上的一根斜撑平时看着闲，遇到侧风可能最忙。先把它从模型里拿掉，重跑所有测试，再决定实车怎么改。'
        }
      }
    ].map((stage, i) => ({
      ...stage, id: i + 1, code: '0' + (i + 1),
      videoBvs: chassisVideos.filter(v => v.stage === i + 1).map(v => v.bv)
    })),
    checks: [
      ['连续钢管主环与保护笼已写入 SES？','核对弯管记录、材料证明与头盔净空。','2.1.4'],
      ['头枕三向支撑及 5 秒逃生已验证？','穿全套装备，记录各车手的离车测试。','1.5.3'],
      ['节点中心线共点收敛？','核对坐标表，记录无法消除的偏心。','2.2.2'],
      ['坡口试拼间隙与焊接三次复测合格？','对比焊前、点固和脱胎后的硬点坐标。','2.4'],
      ['已排除 6 阶刚体模态且刚度达标？','复查弹性频率、扭转和弯曲试验边界。','2.3.3'],
      ['三大工况强度通过并回到 01 复核包络？','用最终制造版本更新车检资料。','2.2.4']
    ]
  },
  aero: {
    slug: 'aero', diagram: 'aero', shortName:'空动套件', highlight:'3 CoP 平衡',
    title: 'FSAE 空气动力学套件设计与评审全流程',
    subtitle: '整合《赛博算命》第一季 001–009 全集、从零画赛车空套建模及天印泠风车队入门教程共 11 条视频，以 6 阶段交互动画串联“规则盒权衡 → 多段翼缝隙流 → 前翼外洗 → 侧箱与扩散器 → 压力中心 CoP 平衡 → CFD 与赛道标定闭环”',
    notice: '图解依据公开标题、合集结构、FSCC / FS Rules 与原书第 9 章提炼，未逐帧听写原视频音频。阶段归类与流线仅供教学认知和概念评审参考，规则盒尺寸以当季官方规则为准。',
    videos: aeroVideos,
    stages: [
      {
        title:'目标权衡与规则盒约束', shortTitle:'目标与规则盒', phase:'立项与合规',
        deliverable:'三视图包络与性能预算', keywords:'空套 空动全流程 下压力 阻力 CL CD',
        bookRefs:[['9/9.2.1','下压力的产生'],['9/9.2.2','阻力的产生']], articleIds:[7,11],
        cards:{
          red:'在前、侧、俯三视图叠加当季限界。检查转向和悬架全行程的间隙，再沿支架追踪载荷如何传到车架。',
          blue:'在相同车速和参考面积下比较下压力系数绝对值与阻力系数。把支架增重、弯中收益和直道损失一起放进圈速预算。',
          green:'过弯时想让一只手把车按稳，直道上又怕它拽着车。先看赛道上哪段最费时间，再选这只手有多大。'
        }
      },
      {
        title:'翼型筛选与多段翼缝隙流', shortTitle:'翼型与缝隙', phase:'气动元件',
        deliverable:'翼型极曲线与缝隙扫描表', keywords:'倒置翼型 襟翼 Slot Gap 缝隙流 失速',
        bookRefs:[['9/9.2.1','下压力的产生'],['9/9.3.1','前翼']], articleIds:[10,11],
        cards:{
          red:'固定雷诺数和离地高度，逐次改变襟翼角、缝宽与重叠量。检查装配公差和挠曲后最小间隙，保留失速裕量。',
          blue:'缝隙将较高能量的气流引到下一段翼的吸力面。观察下表面的壁面剪切方向与压力恢复，回流区扩大时要减小偏转或调整缝隙。',
          green:'让气流连续拐三个小弯。每个弯口有一股新气流跟上，最后一段转得太急，气流仍会离开翼面。'
        }
      },
      {
        title:'前翼端板与前轮尾流管理', shortTitle:'前翼外洗', phase:'前部流场',
        deliverable:'转向与侧偏下的尾流切片', keywords:'端板 前翼 外洗 涡流 前轮尾流',
        bookRefs:[['9/9.3.1','前翼'],['9/9.4','CFD 仿真']], articleIds:[7,11],
        cards:{
          red:'确认端板边缘与轮胎动态间隙。仿真加入旋转车轮和移动地面，在直行、转向与侧风下分别检查。',
          blue:'在轮后和底板入口各取一个截面，对比总压损失区的位置。外洗把一部分来流引到轮外，也可能增加阻力，需核对整车收益。',
          green:'前轮像水中的桥墩，后方会拖出乱流。沿蓝色通道往后看，底板入口能否避开这片乱流？'
        }
      },
      {
        title:'侧箱散热通道与底板扩散器', shortTitle:'侧箱与底板', phase:'中部与底板',
        deliverable:'散热流量与车高扫描表', keywords:'侧箱 散热 水箱 文丘里 喉道 底板 扩散器',
        bookRefs:[['9/9.3.3','扩散器'],['9/9.4','CFD 仿真']], articleIds:[11,12],
        cards:{
          red:'同时记录进出口有效面积、散热器压降与冷却液温度。用俯仰和侧倾极限复核喉道余量及底板刚度。',
          blue:'上路靠进出口压差克服芯体阻力。下路在喉道加速降压，再沿扩散段减速回压。扩张过急可能引发分离，先扫车高再定坡度。',
          green:'上层让空气穿过密密的散热片，下层让它先挤过窄门再慢慢散开。窄门贴地太近，能通过的空气反而会变少。'
        }
      },
      {
        title:'尾翼载荷平衡与压力中心 CoP', shortTitle:'压力中心', calcIds:[6], phase:'整车平衡',
        deliverable:'前后气动平衡随姿态变化图', keywords:'尾翼 后翼 CoG CoP 压力中心 过转 推头',
        bookRefs:[['9/9.3.2','后翼'],['9/9.3.1','前翼']], articleIds:[7,10],
        subModes:[
          {label:'平衡基线 · CoP ≈ CoG',desc:'前后示例载荷相等，合力经过质心附近。',highlight:'两标记的纵向位置'},
          {label:'前翼过强 · 偏前过转',desc:'前翼分担的下压力增加，合力前移。',highlight:'后轴相对抓地裕量'},
          {label:'尾翼过强 · 偏后推头',desc:'后翼分担的下压力增加，合力后移。',highlight:'前轴转向裕量'}
        ],
        cards:{
          red:'以同一基准记录质心、压力中心与前轴下压力占比。逐项扫描车速、俯仰和离地高度，不能仅凭两点重合判断操稳。',
          blue:'图中只取两翼，合力位置等于各下压力与作用点坐标乘积之和除以总下压力。实车还需计入底板、车身、轮胎特性与机械平衡。',
          green:'用两根手指按住尺子两端。哪边按得更重，一根手指替代两根时就要往哪边挪。切换工况，看红色标记如何移动。'
        }
      },
      {
        title:'CFD 复盘、赛博算命与赛道标定', shortTitle:'验证闭环', phase:'验证闭环',
        deliverable:'仿真与实测偏差复盘单', keywords:'赛博算命 战术二狗子 CFD 网格 毛线 滑行 标定',
        bookRefs:[['9/9.4','CFD 仿真'],['9/9.2.2','阻力的产生']], articleIds:[11,12],
        cards:{
          red:'保留网格、壁面处理、车高与边界条件。看图评审只能提出假设，比较不同车队方案前先统一工况和参考面积。',
          blue:'检查 y+ 与壁面模型的适配、网格敏感性和力系数收敛。毛线看局部流向，双向滑行结合风速、坡度和滚阻估算阻力，再回到阶段 01 修订目标。',
          green:'先预测哪一排毛线会乱摆，再去赛道看。若实车与预测不合，记下车速和姿态，带着差异回到第一张图。'
        }
      }
    ].map((stage,i) => ({
      ...stage, id:i+1, code:'0'+(i+1), videoBvs:aeroVideos.filter(v=>v.stage===i+1).map(v=>v.bv)
    })),
    checks:[
      ['规则盒包络和安装强度已核查？','复查三视图、动态间隙及支架载荷路径。','9.3'],
      ['多段翼缝隙在目标工况下无明显失速？','对比缝宽、襟翼角与表面回流区。','9.2.1'],
      ['前轮尾流已有效外洗？','核对转向时底板入口的总压分布。','9.3.1'],
      ['散热进出风面积与扩散器喉道已验证？','对照温度记录和车高扫描结果。','9.3.3'],
      ['已核查 CoP 相对 CoG 的位置？','检查俯仰时前后轴下压力分配。','9.3.2'],
      ['毛线与滑行测试已反馈至阶段 01？','标注偏差，更新性能预算并复核规则盒。','9.4']
    ]
  },
  suspension: {
    slug:'suspension', diagram:'suspension', shortName:'轮胎与悬架', highlight:'3 瞬心姿态',
    title:'轮胎与双叉臂悬架设计全流程',
    subtitle:'从轮胎试验曲线出发，确定硬点和轮心刚度，再用仿真与赛道数据复核。',
    notice:'已通过 B 站 API 核对 14 条视频的 BV、标题、UP 主和时长。4 条标题与收录清单不同，另列接口现题。图解依据公开主题与原书编绘，未逐帧听写原视频音频，仅供教学与概念评审参考。',
    videos:suspensionVideos,
    stages:[
      {
        title:'轮胎摩擦圆与载荷敏感性', shortTitle:'轮胎摩擦圆', phase:'轮胎基础',
        deliverable:'分载荷轮胎曲线', keywords:'摩擦系数 侧偏角 滑移率 Pat Clarke',
        bookRefs:[['3/3.2.1','轮胎性能']], articleIds:[2], calcIds:['tools'],
        cards:{
          red:'比较轮胎前固定胎压、温度和外倾角，标明试验覆盖的垂向载荷范围。',
          blue:'摩擦圆近似表示纵横向力的共同上限。若峰值侧向力随载荷呈凹曲线，同轴外轮增加的抓地力少于内轮损失的部分。',
          green:'想象两条轮胎分担同一箱行李。重量越偏向一侧，两条胎合起来能用的抓地力就越少。'
        }
      },
      {
        title:'质心、侧倾中心与载荷转移', shortTitle:'载荷转移', phase:'整车动态',
        deliverable:'内外轮载荷预算', keywords:'CoG RC 侧倾力臂 定圆',
        bookRefs:[['4/4.3.2','侧倾中心'],['4/4.4.3','悬架角刚度']], articleIds:[2], calcIds:[7,3,0],
        cards:{
          red:'统一车手、油量和轮距，记录各轮静载。制动计算器只用于纵向对照，不能代替横向计算。',
          blue:'简化前视模型中，簧上质量的横向惯性力乘以质心到侧倾轴的高度差，得到侧倾力矩。改变侧倾中心也会改变几何传力，不能只看车身倾角。',
          green:'端着托盘转弯，杯子放得越高，手腕越费力。看两根载荷条，一边增加多少，另一边就减少多少。'
        }
      },
      {
        title:'双叉臂瞬心 IC 与外倾增益', shortTitle:'瞬心与外倾', phase:'几何运动学',
        deliverable:'轮跳与外倾曲线', keywords:'双叉臂 A臂 等效臂 硬点 OptimumG',
        bookRefs:[['4/4.3.1','等效臂'],['4/4.2.1','车轮外倾角']], articleIds:[3],
        subModes:[
          {label:'静平衡基准',desc:'以路面法线为零外倾，固定车身内铰点。',highlight:'两条臂轴延长线的交点'},
          {label:'外轮压缩上跳',desc:'下球头上移，短上臂把轮顶向内拉。',highlight:'负外倾增量与瞬心迁移'},
          {label:'过弯车身侧倾',desc:'外侧车身下沉，侧倾抵消部分负外倾。',highlight:'轮面与路面法线的夹角'}
        ],
        cards:{
          red:'在全行程复核球铰摆角、轮辋和车架间隙。图中坐标采用示意图单位，不能直接作为加工硬点。',
          blue:'前视投影内，上下臂延长线相交于瞬心。比较相邻姿态的外倾角变化与轮跳量之比，得到局部外倾增益。',
          green:'把两把直尺分别沿摆臂放长。交点像一根看不见的转轴，轮子跳动时，这根轴也会移动。'
        }
      },
      {
        title:'阿克曼转向与主销定位参数', shortTitle:'阿克曼转向', phase:'转向立柱',
        deliverable:'转角差与拖距图', keywords:'立柱 主销后倾 机械拖距 回正力矩',
        bookRefs:[['4/4.6.5','阿克曼转向'],['4/4.2.2','主销后倾角与拖距']], articleIds:[3],
        cards:{
          red:'检查满舵叠加轮跳时的拉杆干涉和球头余量，并记录方向盘力矩。',
          blue:'低速纯滚动时内轮转角较大，两前轮轴线交于后轴延长线。正机械拖距使接地点位于主销落地点后方，侧向力可产生回正力矩。',
          green:'看田径场的弯道，内道半径更小。内轮需要比外轮多转一点，才能绕同一个圆心走。'
        }
      },
      {
        title:'推杆/拉杆摇臂与杠杆比', shortTitle:'摇臂杠杆比', phase:'弹性阻尼',
        deliverable:'运动比与偏频表', keywords:'推杆 拉杆 Bellcrank MR 弹簧 阻尼',
        bookRefs:[['4/4.5.2','推杆与拉杆'],['4/4.4.2','偏频'],['4/4.4.4','阻尼比']], articleIds:[3], calcIds:[2],
        cards:{
          red:'注明 MR 的定义，扫描全行程，检查减振器触底、弹簧并圈与摇臂死点。',
          blue:'取 MR 为弹簧压缩量与轮跳量之比。忽略预载几何效应且局部运动比近似恒定时，轮心刚度等于弹簧刚度乘 MR²。偏频还取决于簧上质量。',
          green:'像用扳手换握点，摇臂同时改变力和位移。轮子上跳一样多，弹簧压得越多，轮边感觉越硬。'
        }
      },
      {
        title:'ADAMS 仿真与赛道胎温调校闭环', shortTitle:'胎温调校', phase:'验证闭环',
        deliverable:'仿真与实测偏差表', keywords:'K&C 测试 驾驶 胎压 性能工程',
        bookRefs:[['10/10.2.2','八字环绕'],['4/4.2.1','车轮外倾角']], articleIds:[2,3], calcIds:[7],
        cards:{
          red:'同一车手、同一路段、同一测温顺序，记录进站延迟和热胎压。每轮只改一项，保留可恢复的基线。',
          blue:'用 K&C 复核轮跳下的外倾与前束，再对照内中外胎温、圈速和车手反馈。温差受载荷、胎压和滑移共同影响，单次读数无法唯一定位原因。',
          green:'像做对照实验，把调整前后的记录并排放。若变化没有重复出现，回到第一步复查轮胎目标。'
        }
      }
    ].map((stage,i)=>({
      ...stage, id:i+1, code:'0'+(i+1), videoBvs:suspensionVideos.filter(v=>v.stage===i+1).map(v=>v.bv)
    })),
    checks:[
      ['轮胎数据覆盖设计载荷？','核对胎压、温度和外倾范围。','3.2.1'],
      ['载荷转移预算守恒？','对照内外轮载荷之和与轴荷。','4.3.2'],
      ['全行程外倾增益已复核？','叠加侧倾，检查外轮姿态。','4.2.1'],
      ['内外转角差已实测？','记录满舵与轮跳工况。','4.6.5'],
      ['运动比和偏频相符？','用实测减振器行程复算。','4.4.2'],
      ['赛道对照试验已完成？','将胎温和车手反馈写回目标表。','10.2.2']
    ]
  },
  ev: {
    slug:'ev', diagram:'ev', shortName:'电车三电', highlight:'3 种安全回路工况',
    title:'电车三电、安全回路与电气车检全流程',
    subtitle:'沿着一条安全回路，看懂电池如何接通、故障如何切断驱动，以及车检时要拿出哪些证据。',
    notice:'15 条视频的 BV、UP 主与秒数均已通过 B 站接口实时核验。图解依据公开标题、合集与原书整理，未逐帧听写原视频音频，仅供教学与概念评审。高压安全与电气车检严格以当季官方规则书为准。',
    videos:evVideos,
    stages:[
      {
        title:'高低压隔离与 TSAL 警示灯', shortTitle:'高低压隔离', phase:'高压架构',
        deliverable:'分区图与灯态真值表', keywords:'电车三电 TSAL HVD GLVMS 放电 Fury',
        bookRefs:[['8/8.2','电源系统'],['8/8.3.5','指示灯']], articleIds:[0],
        cards:{
          red:'标出高压维修断开装置 HVD、隔离边界和放电路径。灯灭不能证明无电。',
          blue:'红灯监视直流母线电压，绿灯独立核对继电器实际位置与箱侧输出电压。两路判据不能简单取反。',
          green:'就像关水阀后管内还有压力，电池断开后，逆变器电容仍会储能。'
        }
      },
      {
        title:'串联安全回路（Shutdown Circuit）', shortTitle:'串联安全回路', phase:'安全保护',
        deliverable:'SDC 断点与锁存复位记录', keywords:'SDC 急停 互锁 BOTS E-Stop IMD BMS BSPD 电气车检',
        bookRefs:[['8/8.3.6','继电器']], articleIds:[6],
        subModes:[
          {label:'全回路闭合 · AIR 吸合',desc:'假设已获上电许可且预充完成。',highlight:'绿色脉冲如何通过每一对触点'},
          {label:'急停 BOTS/E-Stop 断开',desc:'急停按钮或制动过行程开关任一动作，线圈失电。',highlight:'红环内的开口与下游虚线'},
          {label:'IMD/BMS/BSPD 锁存断开',desc:'任一保护触发，故障信号消失后仍保持断开。',highlight:'锁存触点与人工复位要求'}
        ],
        cards:{
          red:'逐项记录故障源、AIR 实际反馈和母线电压。切断电池供电后仍须确认残压。',
          blue:'低压回路串联给隔离继电器线圈供电。任一断点都会使整链电流归零，VCU 不能绕过硬件保护。',
          green:'切换两种故障，观察同一只线圈。断点虽然不同，线圈都失电，锁存故障还会保留断开状态。'
        }
      },
      {
        title:'预充电与 AIR 吸合时序', shortTitle:'预充电时序', phase:'上电控制',
        deliverable:'母线电压与触点反馈波形', keywords:'预充电 AIR RC Precharge 电容',
        bookRefs:[['8/8.2.1','蓄电池电压输入'],['8/8.3.6','继电器']], articleIds:[8],
        cards:{
          red:'同步记录包电压、母线电压和接触器反馈。达标后先确认 AIR+ 闭合，再断开预充继电器。超时或反馈异常时禁止继续吸合。',
          blue:'理想 RC 模型中，母线电压约在 2.3 RC 达到包电压的 90%。图中门槛仅作示例，实车还要核对负载和采样误差。',
          green:'先用细管慢慢灌水，等两边水位接近再打开大阀，就能减小瞬间冲击。'
        }
      },
      {
        title:'电池箱、BMS 采样与绝缘监测', shortTitle:'电池与绝缘', phase:'动力电池',
        deliverable:'采样点表与绝缘故障记录', keywords:'电池箱 BMS IMD 电芯 均衡 温度',
        bookRefs:[['8/8.2.3','电池'],['8/8.3.4','温度']], articleIds:[8],
        cards:{
          red:'逐一对应模组编号、电压通道与测温点，核查采样断线和绝缘异常能否触发保护。',
          blue:'BMS 从板采集各串电压与温度，主板汇总并管理均衡。IMD 独立监视高压系统相对车架的绝缘。',
          green:'总电压像全班总分，可能掩盖某一节电芯的异常。把各通道并排对照才能找到离群值。'
        }
      },
      {
        title:'APPS 双路踏板、BSPD 与 VCU 扭矩', shortTitle:'踏板与扭矩', phase:'驱动控制',
        deliverable:'踏板一致性与制动保护测试表', keywords:'APPS BSPD VCU 双路踏板 扭矩',
        bookRefs:[['8/8.4.1','模数转换']], articleIds:[6,8],
        cards:{
          red:'分别验证踏板不一致时的零扭矩请求和 BSPD 硬件断开 SDC 的结果，保留时间戳。',
          blue:'两路电压先按各自标定换算为行程。比较行程差与持续时间，BSPD 则独立监测制动和驱动功率。',
          green:'上排看两把尺量出的踏板位置是否一致，下排看重刹时动力系统是否仍在大功率输出。'
        }
      },
      {
        title:'CAN/DBC 遥测、淋雨测试与 V 型开发闭环', shortTitle:'遥测与车检', phase:'验证闭环',
        deliverable:'需求、测试与复测追踪表', keywords:'CAN DBC 遥测 淋雨测试 V型开发 数采',
        bookRefs:[['8/8.4','数据记录系统'],['8/8.4.3','无线通信']], articleIds:[8,9], calcIds:[5],
        cards:{
          red:'按当季车检流程记录淋雨前后绝缘状态与故障日志。异常项须追溯到设计要求并复测。',
          blue:'用 DBC 定义的起始位、字节序、比例和偏移解码 CAN 帧。统一时钟后对照指令与实际反馈。',
          green:'把每条设计要求当成一道考题。沿 V 型右侧逐级交卷，漏掉的证据就回到左侧补齐。'
        }
      }
    ].map((stage,i)=>({
      ...stage, id:i+1, code:'0'+(i+1), videoBvs:evVideos.filter(v=>v.stage===i+1).map(v=>v.bv)
    })),
    checks:[
      ['高低压分区与 TSAL 判据已复核？','对照 HVD 与放电路径，检查两路灯态。','8.3.5'],
      ['安全回路各断点均已验证？','核查线圈失电、锁存及人工复位记录。','8.3.6'],
      ['预充时序有波形佐证？','标出达标时刻、AIR 反馈与超时保护。','8.2.1'],
      ['电池采样与绝缘保护已核对？','对应电芯编号、温度通道与 IMD 日志。','8.2.3'],
      ['踏板与制动保护分别通过？','分开记录零扭矩请求和 BSPD 断路结果。','8.4.1'],
      ['淋雨前后复测证据齐全？','归档 DBC 版本、日志和整改记录。','8.4']
    ]
  },
  braking: {
    slug:'braking', diagram:'braking', shortName:'制动与轮边', highlight:'双回路与轮边传动',
    title:'制动系统与轮边传动全流程', subtitle:'从急刹时的轴荷变化出发，沿踏板、油路和轮毂追踪力的传递，再用轮速与脚感复核设计。',
    notice:'9 条视频的 BV、UP 主与时长均已核验。图解依据公开标题与原书提炼，未逐帧听写原视频音频，仅供教学与概念评审。车检要求以当季官方规则为准。',
    videos:brakingVideos,
    stages:[
      {title:'制动载荷前移与四轮抱死红线', shortTitle:'目标与法规', phase:'轴荷预算', deliverable:'轴荷表与分配曲线',
        keywords:'制动分配 四轮抱死 载荷转移 I 曲线', bookRefs:[['5/5.1','制动系统总体设计'],['5/5.2.2','计算过程']], articleIds:[6,2], calcIds:[3],
        cards:{red:'列出含车手质量、轴距、质心高度与附着假设。检查不同载荷下的抱死顺序。',blue:'平路忽略气动时，前轴增加的载荷为 ma h/L。减速度越高，理想前制动力占比越大。',green:'急停时身体向前扑，前轮也要多担一份重量。沿蓝线向右看，后轮能分担的制动力增长越来越慢。'}},
      {title:'平衡杆与双回路液压分配', shortTitle:'液压分配', phase:'偏置调校', deliverable:'主缸选型与偏置范围',
        keywords:'制动分配 平衡杆 双回路 主缸 踏板', bookRefs:[['5/5.3.3','平衡杆'],['5/5.3.2','制动主缸']], articleIds:[6], calcIds:[3],
        subModes:[
          {label:'前偏置 · 安全锁死',desc:'前轴先到极限，较少出现甩尾，但前轮抱死会丧失转向能力。',highlight:'支点与前主缸的距离'},
          {label:'理想分配参考',desc:'示例假设两主缸等径、两轴制动增益相同，当前动态轴荷为 60∶40。',highlight:'两轴同步临界的条件'},
          {label:'后偏置 · 甩尾风险',desc:'即使前后管压相同，卸载的后轮也可能先抱死。',highlight:'后回路相对参考值的增量'}],
        cards:{red:'检查两路独立性、推杆干涉及单路失效行程。“方向可控”仅指直线姿态相对稳定，抱死后不能依赖转向。',blue:'力臂决定反力比。管压等于推杆力除以主缸面积，还要结合卡钳面积、摩擦系数和有效半径换算轮端力。',green:'像两人用扁担抬箱子。箱子往哪边移，哪边承担的重量就增加。'}},
      {title:'制动盘热容、卡钳活塞与底板刚度', shortTitle:'热与结构', phase:'温升与挠度', deliverable:'单盘温升与底板挠度记录',
        keywords:'制动底板 制动盘 热容 对置卡钳 踏板盒', bookRefs:[['5/5.3.4','制动盘'],['5/5.3.1','制动卡钳']], articleIds:[6,4], calcIds:[8],
        cards:{red:'复核连续制动温升、片盘温度窗口和固定点反力。脚感发软还应排查空气与软管膨胀。',blue:'按单盘吸收的能量估算平均温升。分别测量踏板和主缸座位移，分离底板挠曲与液压行程。',green:'卡钳像夹住转盘的两只手。如果脚下的支架也跟着弯，一部分行程就用在弯支架上。'}},
      {title:'轮边总成载荷与轴承装配', shortTitle:'轮边结构', phase:'剖面与配合', deliverable:'轮边剖面与装配公差链',
        keywords:'轮边总成 轮毂 角接触轴承 立柱 半轴', bookRefs:[['7/7.5.1','立柱'],['7/7.5.2','轮毂']], articleIds:[4],
        cards:{red:'标出内外圈定位肩、配合与预紧依据。压装力施加在有过盈的套圈上，避免经滚珠传力。',blue:'接地点的力经轮毂和轴承传入立柱。径向力偏离支承中心时产生弯矩，还要叠加侧向力矩。',green:'像双手托住伸出的长杆，两排轴承分开支撑。轮子越往外伸，手上抵抗翻转的负担越大。'}},
      {title:'机械差速器（LSD）预载与扭矩分配', shortTitle:'传动差速', phase:'锁止趋势', deliverable:'预载测量与弯中轮速对照',
        keywords:'机械差速器 LSD 预载 传动 限滑', bookRefs:[['7/7.3.1','自由差速器'],['7/7.3.3','摩擦片式限滑差速器']], articleIds:[2], calcIds:[4],
        cards:{red:'记录油温、磨合状态和起滑扭矩测法。比较同一弯道的轮速、油门和方向盘角。',blue:'摩擦片预载提供初始抗差速扭矩。驱动与滑行时的锁止还取决于坡道角和输入扭矩。',green:'转弯时外轮走的路长。两轮拧得太紧会妨碍转弯，放得太松又可能让内轮空转。'}},
      {title:'急刹四轮抱死车检与脚感闭环', shortTitle:'验证闭环', phase:'试验复核', deliverable:'轮速时序与整改复测单',
        keywords:'四轮抱死 车检 急刹 自由行程', bookRefs:[['5/5.1','制动系统总体设计'],['5/5.3.5','制动油管']], articleIds:[6,8],
        cards:{red:'按当季车检要求核查四轮抱死和直线稳定性。前轮先锁本身不足以判定通过，电气保护也需单独验证。',blue:'对齐四路轮速、管压和踏板行程时间戳，结合车速确认抱死顺序。后轴先锁或踏板触底时停止测试。',green:'像回看终点录像，逐个确认四只轮子何时停止转动。把异常带回第一阶段，用实测数据修正假设。'}}
    ].map((stage,i)=>({...stage,id:i+1,code:'0'+(i+1),videoBvs:brakingVideos.filter(v=>v.stage===i+1).map(v=>v.bv)})),
    checks:[
      ['动态轴荷已复算？','附上质心、轴距和附着范围。','5.2.2'],
      ['双回路可独立工作？','记录偏置边界和失效行程。','5.3.3'],
      ['热与刚度有余量？','对照温升和踏板座挠度。','5.3.4'],
      ['轴承定位与预紧有依据？','核对剖面配合、公差和装配顺序。','7.5.2'],
      ['差速器预载可复现？','保留油温与起滑扭矩记录。','7.3.3'],
      ['急刹整改已复测？','归档四轮轮速、脚感和管路检查表。','5.1']
    ]
  },
  machining: {
    slug:'machining', diagram:'machining', shortName:'机加工艺', highlight:'从毛坯到首件',
    title:'机加工艺与赛车零件制造全流程',
    subtitle:'跟着一件赛车立柱，从选毛坯、审图走到装夹和首件验收。',
    notice:'按 B 站公开标题、分集目录与站内工艺指南编绘，未逐帧听写原声。示意用于评审，交付以批准图纸、材料证明和当季规则为准。',
    videos:[
      {"bv": "BV1eF41177RS", "aid": 299057061, "title": "如何制造一辆大学生方程式", "uploader": "吉林大学吉速电车队", "durationSec": 214, "durationText": "03:34", "stage": 1, "role": "FSAE 制造概览", "seriesGroup": "路线与设计"},
      {"bv": "BV1sw411C7Zh", "aid": 319719685, "title": "CNC五轴加工技术解析第三期", "uploader": "CNC技术应用", "durationSec": 327, "durationText": "05:27", "stage": 1, "role": "五轴加工原理", "seriesGroup": "路线与设计"},
      {"bv": "BV1ctqwBYEsb", "aid": 115847666407419, "title": "机械制造工艺学【全160讲】【含资料】【国家级精品课】", "uploader": "爱学习的小刚子", "durationSec": 41569, "durationText": "11:32:49", "stage": 2, "role": "选看 P25–33 · 孔槽与刀具可达性（时长为全集）", "seriesGroup": "路线与设计", "part": 25},
      {"bv": "BV1494y1X7Zi", "aid": 343150536, "title": "七种高性能铣刀的操作和讲解！玉米，方肩，倒角，仿形，圆盘，锯片，陶瓷铣刀", "uploader": "富兰地技术应用", "durationSec": 382, "durationText": "06:22", "stage": 2, "role": "刀型与让位", "seriesGroup": "路线与设计"},
      {"bv": "BV1w64y1c75L", "aid": 584127648, "title": "尺寸公差、形位公差、粗糙度、公差标注讲解", "uploader": "小丸子机械学院", "durationSec": 553, "durationText": "09:13", "stage": 3, "role": "图纸标注", "seriesGroup": "图纸与材料"},
      {"bv": "BV1L5keBFEzu", "aid": 115920865331674, "title": "公差叠加分析基础及与几何尺寸与公差配合的原理Basics of Tolerance Stack-up Analysis and Fits with GD&T", "uploader": "一刀897", "durationSec": 2718, "durationText": "45:18", "stage": 3, "role": "配合与公差链", "seriesGroup": "图纸与材料"},
      {"bv": "BV1KV4y1978f", "aid": 866623016, "title": "工业阳极氧化——全流程详细讲解", "uploader": "湿气太重", "durationSec": 840, "durationText": "14:00", "stage": 4, "role": "氧化流程", "seriesGroup": "图纸与材料"},
      {"bv": "BV1WM411K7sV", "aid": 527425266, "title": "铝合金阳极氧化——挂具的挂点该如何设计", "uploader": "湿气太重", "durationSec": 114, "durationText": "01:54", "stage": 4, "role": "挂点与外观面", "seriesGroup": "图纸与材料"},
      {"bv": "BV1bV41147wf", "aid": 418576294, "title": "《机械制造技术基础》--六点定位原理", "uploader": "龙猫龙猫大龙猫-", "durationSec": 1510, "durationText": "25:10", "stage": 5, "role": "定位原理", "seriesGroup": "制造与检验"},
      {"bv": "BV1Lx411B7Zd", "aid": 12236161, "title": "如何选择和使用氩弧焊Welding Basics & How-To TIG Weld", "uploader": "softkitty87", "durationSec": 4395, "durationText": "01:13:15", "stage": 5, "role": "TIG 工艺", "seriesGroup": "制造与检验"},
      {"bv": "BV1684y1w78U", "aid": 611267942, "title": "测量技术：外径千分尺 ～「使用方法+读数方法」～", "uploader": "万户生", "durationSec": 238, "durationText": "03:58", "stage": 6, "role": "外径测量", "seriesGroup": "制造与检验"},
      {"bv": "BV1944y1S75n", "aid": 988496331, "title": "【手把手掌握三坐标测量】教学三坐标介绍（实操讲解）", "uploader": "顾群老师高端量具培训", "durationSec": 706, "durationText": "11:46", "stage": 6, "role": "三坐标实操", "seriesGroup": "制造与检验"}
    ],
    stages:[
      {title:'工艺路线与毛坯选型', shortTitle:'选型与下料', phase:'工艺规划', machiningRefs:['m-01','m-02','m-03'],
        deliverable:'带余量的毛坯图与工序卡', keywords:'CNC 车铣钻 三轴 五轴 水刀 激光 切管',
        cards:{red:'立柱先圈出轴承孔和安装面，确认下料余量足够加工出共同基准。',blue:'三轴能从固定方向进刀。斜孔多时，比较多次翻面找正与五轴定位的总成本。',green:'沿每个孔看进去，画出刀具进入和退出的方向，再数需要几次装夹。'}},
      {title:'DFM 可制造性设计审查', shortTitle:'DFM 设计', phase:'刀具可达', machiningRefs:['m-04','m-05'],
        deliverable:'刀具包络与薄壁夹持图', keywords:'DFM 内圆角 深径比 薄壁 装夹',
        cards:{red:'用完整刀柄扫过最深处，检查碰壁、排屑和夹爪干涉。薄壁背面留支撑。',blue:'初筛取内圆角 R ≥ 腔深/3、孔深 ≤ 4D（D 为孔径）。这些是询价经验值，需与车间确认。',green:'试把腔深从 18 mm 改到 12 mm，建议内圆角就从 6 mm 降到 4 mm。再查配对件是否需要倒角。'}},
      {title:'公差配合与 GD&T 工程图', shortTitle:'公差图纸', phase:'尺寸链', machiningRefs:['m-06','m-07'],
        deliverable:'极限间隙表与基准标注图', keywords:'公差配合 GD&T 位置度 H7 g6 k6 p6',
        subModes:[
          {label:'间隙配合 H7/g6',desc:'轴带低于孔带。',highlight:'最小孔与最大轴之间的余量'},
          {label:'过渡配合 H7/k6',desc:'轴带与孔带重叠。',highlight:'孔减轴的结果如何跨过零点'},
          {label:'过盈压装 H7/p6',desc:'轴带高于孔带。',highlight:'最小过盈与最大压装应力'}],
        cards:{red:'孔径合格仍可能装不上。以安装面和定位孔建基准，另标孔组位置度。',blue:'按 ISO 286 的 Ø25 mm 示例，最小间隙取最小孔减最大轴，最大间隙取最大孔减最小轴。负值表示过盈。',green:'看轴带是否跨入孔带。两带重叠时，实际装配可能松也可能紧。压装前另算应力和温差。'}},
      {title:'材料牌号、热处理与表面处理', shortTitle:'材料工艺', phase:'状态确认', machiningRefs:['m-08','m-09','m-10','m-11','m-12'],
        deliverable:'材料状态单与遮蔽图', keywords:'6061 7075 4130 阳极氧化 喷砂 热处理',
        cards:{red:'核对材质证明、方向和热处理批次。图中强度沿用站内速查表的分档与样本，不能直接作为许用值。',blue:'热处理可能改变形状，氧化膜会改变配合尺寸。把精加工和终检安排到合适的工序。',green:'用颜色标出轴承座孔、接地点和螺纹，和供应商逐处确认遮蔽与挂点。'}},
      {title:'夹具装夹、切削与焊装实操', shortTitle:'车间制造', phase:'定位与焊接', machiningRefs:['m-02','m-05'],
        deliverable:'装夹图与焊前焊后坐标表', keywords:'六点定位 3-2-1 TIG 退焊 焊装',
        cards:{red:'停机确认工件夹紧、刀路避让和防护。焊接按已评定工艺执行，图中箭头只示意顺序。',blue:'底面三点、侧面两点、端面一点限制六个自由度。夹紧力朝向支承，避免把薄壁压弯。',green:'在焊前、点固和脱胎后量同一对角线，判断偏差来自定位还是焊缩。'}},
      {title:'外协报价、量具质检与安全闭环', shortTitle:'质检闭环', phase:'首件放行', machiningRefs:['m-13','m-14','m-15'],
        deliverable:'分项报价、首件报告与修订号', keywords:'三坐标 卡尺 千分尺 报价 首件 安全',
        cards:{red:'报价分列材料、装夹、加工、表处和检测。开工前确认护目镜、集尘与设备防护，异常件隔离。',blue:'按公差和测量不确定度选量具。卡尺查外形，千分尺测轴径，三坐标按图纸基准评价孔位。',green:'让检验员按同一图号复测，再试装。把偏差、修改原因和新版本写回工序卡。'}}
    ].map((s,i)=>({...s,id:i+1,code:'0'+(i+1),bookRefs:[],articleIds:[],
      videoBvs:[]})),
    checks:[
      ['毛坯留量足够？','标出加工面、余量与翻面顺序。','2.2.3'],
      ['刀柄能到达槽底？','附刀具包络与支撑图。','2.4'],
      ['配合极限已复算？','记录基准和位置度检验方法。','7.5.2'],
      ['材料状态可追溯？','附批次证明与遮蔽范围。','2.2.2'],
      ['脱胎后已复测？','对照焊前焊后硬点。','2.4'],
      ['首件批准放行？','核对报价、量具校准、安全记录和图纸版本。','2.4']
    ]
  },
  testing: {
    slug:'testing', diagram:'testing', shortName:'测试与答辩', highlight:'从赛道到评审席',
    title:'动态赛项、测试数采与设计答辩全流程',
    subtitle:'从一个慢弯出发，把车手反馈、传感器记录和设计决策串成一条证据链。',
    notice:'依据公开标题、合集结构、FSCC / FS Rules 与原书编绘，未逐帧听写原视频音频。轨迹、时间差和温升均为教学示意，尺寸与验收要求以当季官方规则为准。',
    videos:[
      {"bv": "BV1rz17YuEhb", "aid": 113385375012907, "title": "[FSEC 2024] 广东工业大学 E12 八字绕环车载", "uploader": "臻电日记", "durationSec": 338, "durationText": "05:38", "stage": 2, "role": "八字绕环车载", "seriesGroup": "广东工业大学 E12 · FSEC 2024 赛项全录"},
      {"bv": "BV1cz17YgEZC", "aid": 113385375078485, "title": "[FSEC 2024] 广东工业大学 E12 高速避障车载", "uploader": "臻电日记", "durationSec": 109, "durationText": "01:49", "stage": 3, "role": "高速避障车载", "seriesGroup": "广东工业大学 E12 · FSEC 2024 赛项全录"},
      {"bv": "BV1beSxYJEAp", "aid": 113389166663559, "title": "[FSEC 2024] 广东工业大学 E12 耐久测试车载", "uploader": "臻电日记", "durationSec": 2379, "durationText": "39:39", "stage": 4, "role": "耐久测试车载", "seriesGroup": "广东工业大学 E12 · FSEC 2024 赛项全录"},
      {"bv": "BV1gQ4y1M79o", "aid": 710041084, "title": "【FSC】“转向过度”甩出5秒11！？——八字绕环项目第一视角练习记录", "uploader": "武汉理工大学WUT车队", "durationSec": 233, "durationText": "03:53", "stage": 2, "role": "八字绕环过转实录", "seriesGroup": "国内车队赛道实战"},
      {"bv": "BV1JWmhYyEkq", "aid": 113470787818073, "title": "2024FSEC深圳技术大学耐久测试二车手车载——传奇铲桩王耐久赛车载", "uploader": "锦喜Paul_Jason", "durationSec": 1111, "durationText": "18:31", "stage": 4, "role": "2024 深技大耐久车载", "seriesGroup": "国内车队赛道实战"},
      {"bv": "BV1dM4y1n7dC", "aid": 912516133, "title": "FSAE车辆测试和调校-Claude Rouelle克劳德·鲁埃尔OptimumG- 俄罗斯大学生方程式网络研讨会", "uploader": "葉湘倫的秘密", "durationSec": 5533, "durationText": "01:32:13", "apiTitle": "FSAE车辆测试和调校-Claude Rouelle克劳德·鲁埃尔OptimumG- 俄罗斯大学生方程式网络研讨会 双语字幕", "stage": 1, "role": "测试与调校", "seriesGroup": "OptimumG 调校与国际设计评审"},
      {"bv": "BV1Xg4y1K7x5", "aid": 827550223, "title": "驾驶员和底盘汇报 - Claude Rouelle克劳德·鲁埃尔OptimumG-俄罗斯大学生方程式网络研讨会 双语字幕", "uploader": "葉湘倫的秘密", "durationSec": 5058, "durationText": "01:24:18", "apiTitle": "FSAE驾驶员和底盘汇报-Claude Rouelle克劳德·鲁埃尔OptimumG-俄罗斯大学生方程式网络研讨会 双语字幕", "stage": 1, "role": "车手与底盘汇报", "seriesGroup": "OptimumG 调校与国际设计评审"},
      {"bv": "BV1uh411M7mA", "aid": 229899784, "title": "2023赛季FSAE公开设计评审和颁奖典礼-FSAE密西根赛IC 2023", "uploader": "葉湘倫的秘密", "durationSec": 10132, "durationText": "02:48:52", "stage": 5, "role": "2023 密西根公开设计评审", "seriesGroup": "OptimumG 调校与国际设计评审"},
      {"bv": "BV1Nh4y1j7PL", "aid": 615799984, "title": "德国奥地利赛总亚军 设计汇报 匈牙利ART车队第9号车2022赛季大学生方程式设计冻结汇报", "uploader": "葉湘倫的秘密", "durationSec": 3378, "durationText": "56:18", "apiTitle": "德国奥地利赛总亚军 设计汇报 匈牙利ART车队2022赛季第9号车大学生方程式设计冻结汇报", "stage": 5, "role": "匈牙利 ART 设计冻结汇报", "seriesGroup": "OptimumG 调校与国际设计评审"},
      {"bv": "BV1EjSszGE7A", "aid": 117839591637918, "title": "【FSG Academy 2026｜02-02】隆德大学车队如何权衡换代风险与队员留任【中英双语】", "uploader": "百渡sama", "durationSec": 1443, "durationText": "24:03", "stage": 6, "role": "隆德大学换代权衡", "seriesGroup": "OptimumG 调校与国际设计评审"}
    ],
    stages:[
      {title:'测试计划与数采传感器布置',shortTitle:'计划与数采',phase:'定义问题',deliverable:'通道表与基准圈记录',
        keywords:'数采 IMU 轮速 胎温 转向角 踏板压力 测试与调校',bookRefs:[['8/8.4','数据记录系统']],
        cards:{red:'记录安装位置、正方向、单位和采样率。静止归零后检查时钟与丢帧。',blue:'固定胎压、车手和路线。用一次制动对齐压力上升、轮速下降和纵向减速度。',green:'车手说入弯推头时，请他指出弯号。把这个弯的方向盘转角和横向加速度叠起来看。'}},
      {title:'动态赛项物理剖面',shortTitle:'三项赛道',phase:'选择工况',deliverable:'赛道切片与指标对照表',
        keywords:'八字绕环 Skidpad 高速避障 Autocross 22km 耐久 Endurance',bookRefs:[['10/10.2.2','八字环绕'],['10/10.2.3','高速避障'],['10/10.2.4','耐久比赛']],
        subModes:[
          {label:'八字绕环 Skidpad',desc:'剔除进出环过渡段，配对左右稳定圈。',highlight:'相同半径下的侧向加速度差'},
          {label:'高速避障 Autocross',desc:'沿距离轴标出制动、转向和回正。',highlight:'换向后车身响应是否滞后'},
          {label:'22km 耐久 Endurance',desc:'分开统计换手前后的有效圈。',highlight:'温升和每公里能耗是否同时增加'}],
        cards:{red:'按当季赛道图确认计时区、行驶方向和换手要求，单列碰桩与无效圈。',blue:'定圆比较稳态抓地，连续弯比较瞬态响应。长距离还要结合圈速看热量积累与能耗。',green:'选一段车载画面，先找计时线和弯心，再选能解释这段表现的通道。'}},
      {title:'圈速分段与 G-G 图诊断',shortTitle:'圈速与 G-G',phase:'定位损失',deliverable:'分段时间差与弯道复测单',
        keywords:'G-G 图 GG图 加速度包络 圈速分段 高速避障',bookRefs:[['3/3.1','车辆坐标系与赛车基本运动']],
        cards:{red:'按距离对齐有效圈，检查坐标方向和坡度影响。选胎况与路况相近的对照圈。',blue:'每个点对应同一时刻的侧向和纵向加速度。用分段时间差定位慢弯，再回查点迹和制动压力。',green:'示例里 S2 慢了 0.35 秒。先找松刹车的位置，再查出弯速度。'}},
      {title:'耐久可靠性、散热与换车手节奏',shortTitle:'耐久与散热',phase:'长程验证',deliverable:'热趋势图与交接点检表',
        keywords:'耐久测试 换车手 散热 温升 紧固件',bookRefs:[['10/10.2.4','耐久比赛'],['8/8.3.4','温度']],
        cards:{red:'出车前明确报警与停测条件，核查关键紧固件及防松标记。换手按当季规则执行。',blue:'停车后迎风量下降，温度可能继续上升。将车速、环境温度和风扇状态与峰值对齐。',green:'给交接时刻画一条竖线。第二位车手恢复速度后，温度能否回落并趋稳？'}},
      {title:'静态设计答辩闭环',shortTitle:'设计答辩',phase:'举证决策',deliverable:'一页设计证据与版本记录',
        keywords:'静态设计答辩 设计评审 设计冻结 ART 仿真 试制',bookRefs:[['2/2.3.3','车架刚度仿真分析']],
        cards:{red:'每项结论附图号、模型边界、试验条件和原始记录，注明尚未验证的假设。',blue:'以扭转刚度为例，保持载荷和约束一致，用扭矩除以扭角，再查夹具变形对实测值的影响。',green:'评委追问为什么加这根杆时，依次展示目标、预测值、样件、台架结果和下一版改动。'}},
      {title:'赛季复盘与下一代换代权衡',shortTitle:'复盘与换代',phase:'交接验证',deliverable:'风险矩阵与下一季首测计划',
        keywords:'赛季复盘 换代风险 知识留任 隆德大学',bookRefs:[['10/10.1.3','FSAE实车练习']],
        cards:{red:'为高影响变更写明负责人、最晚验证日和回退方案，保留可复测的旧版配置。',blue:'按失效可能性与后果排序。优先验证高风险接口，把成熟模块留作对照组。',green:'让新队员只拿交接包重跑一次基准圈。缺的标定文件和操作步骤写进下一季计划。'}}
    ].map((s,i)=>({...s,id:i+1,code:'0'+(i+1),articleIds:[],videoBvs:[]})),
    checks:[
      ['通道已同步？','附归零记录和制动对齐图。','8.4'],
      ['工况可比？','标出有效计时段和剔除原因。','10.2.2'],
      ['找到慢弯？','对齐分段时间差与 G-G 点迹。','10.2.3'],
      ['换手可追溯？','记录温升、报警与紧固件复核结果。','10.2.4'],
      ['结论有证据？','对照同一边界下的预测与实测。','2.3.3'],
      ['新人能复测？','交接标定版本、原始数据和回退条件。','10.1.3']
    ]
  },
  powertrain: {
    slug:'powertrain', diagram:'powertrain', shortName:'动力与冷却', highlight:'从安装硬点到耐久复测',
    title:'动力布置与冷却散热全流程',
    subtitle:'绕桩时水温上升，跑上直道却又下降？沿着冷却液和空气两条路径找原因。',
    notice:'图解依据公开标题、合集结构、FSCC / FS Rules 与原书提炼，未逐帧听写原视频音频。热负荷、风量与温度曲线为定性示意，尺寸与验收要求以当季官方规则为准。',
    videos:[
      {"bv": "BV1PFaozaEfr", "aid": 115167786440769, "title": "【小车队入门·从零开始手搓FSAE赛车】发动机定位安装专题", "uploader": "-CC冲冲冲-", "durationSec": 5204, "durationText": "01:26:44", "stage": 1, "role": "发动机定位", "seriesGroup": "动力总成布置"},
      {"bv": "BV1atz4B4E8q", "aid": 115955762074057, "title": "散热核心——汽车冷却系统基本结构与原理", "uploader": "F_A_B_G", "durationSec": 1622, "durationText": "27:02", "stage": 2, "role": "冷却回路", "seriesGroup": "冷却系统原理"},
      {"bv": "BV1ua4y1U73i", "aid": 663581270, "title": "FSAE 空套Starccm教程（MRF、水箱散热、前处理）", "uploader": "_空手套白狼", "durationSec": 6863, "durationText": "01:54:23", "stage": 3, "role": "MRF 与水箱", "seriesGroup": "散热仿真"},
      {"bv": "BV1Tq4y1h7JJ", "aid": 593602166, "title": "大学生方程式赛车冷却散热分析3边界条件设置", "uploader": "AA汽修-物流王师傅", "durationSec": 1254, "durationText": "20:54", "stage": 4, "role": "边界设置", "seriesGroup": "散热仿真"},
      {"bv": "BV17A41167Yo", "aid": 308965368, "title": "汽车电子节气门工作原理，发动机进气系统", "uploader": "小屈讲车", "durationSec": 127, "durationText": "02:07", "stage": 5, "role": "节气门原理", "seriesGroup": "进气与传动基础"},
      {"bv": "BV11K411H7tq", "aid": 498842049, "title": "摩托车链条松紧度怎么调节才对呢？", "uploader": "赛科龙摩托", "durationSec": 80, "durationText": "01:20", "stage": 6, "role": "摩托车链条示例", "seriesGroup": "进气与传动基础"}
    ],
    stages:[
      {title:'动力总成定位与悬置布局',shortTitle:'定位与悬置',phase:'确定基准',deliverable:'悬置硬点坐标表与检修包络',
        keywords:'发动机定位安装 电机 后车架 硬点 输出轴',bookRefs:[['1/1.3.1','发动机选型']],
        cards:{red:'按车架坐标记录安装孔和输出轴位置，复核满行程间隙与拆装通道。',blue:'先对齐输出链轮和从动链轮，再将悬置反力引到车架节点。图中十字表示定位中心。',green:'把扳手也画进装配图。螺栓能穿进去，还得有空间把它拧紧。'}},
      {title:'冷却循环回路与节温器路径',shortTitle:'冷却循环',phase:'梳理回路',deliverable:'大小循环与排气点图',
        keywords:'水泵 缸体 节温器 水箱 副水箱 冷却系统',bookRefs:[['6/6.4.1','冷却系统基本组成'],['6/6.4.4','冷却管路']],
        cards:{red:'核对泵的进出口、高点排气和副水箱连接方式。热态带压时禁止开盖。',blue:'冷机时液体经旁通回泵。节温器逐渐开启后，更多热液流向散热器。图示暖机后的主循环与膨胀支路。',green:'从水泵出发沿箭头走一圈，看看热量在哪里进入水里，又在哪里交给空气。'}},
      {title:'三工况热负荷与风道流量',shortTitle:'热负荷与风量',phase:'比较工况',deliverable:'车速、风扇状态与温升对照表',
        keywords:'原地怠速 低速绕桩 高速全油门 风扇 风道 MRF 水箱散热 热负荷',bookRefs:[['6/6.4.3','风扇的选择']],
        subModes:[
          {label:'原地怠速',desc:'风扇主导。迎风接近零，开扇后检查热风是否回吸。',highlight:'风扇抽风方向'},
          {label:'低速绕桩',desc:'高热低风速。反复加速增加排热需求，来流仍弱。',highlight:'风量能否跟上热负荷'},
          {label:'高速全油门',desc:'迎风压差主导。发热与来流一起增加，出口受阻仍会限制散热。',highlight:'芯体前后的压差'}
        ],
        cards:{red:'固定环境温度和起始水温，记录车速、负荷与开扇时刻。图中箭头和色块只表示相对变化。',blue:'水侧排热量可用质量流量 × 比热容 × 进出口温差估算。空气侧要测穿芯流量，不能直接代入车速。',green:'同样是水温升高，停车时先查风扇，绕桩时查漏风，高速时还要看热风能否排出去。'}},
      {title:'散热器 CFD 多孔介质边界设置',shortTitle:'散热器 CFD',phase:'校准阻力',deliverable:'芯体压降曲线与测压截面图',
        keywords:'散热分析 边界条件 多孔介质 CFD 导风罩 负压区',bookRefs:[['6/6.4.2','散热器的设计']],
        cards:{red:'确认阻力曲线的速度定义、单位、芯厚和法向。出口负压需要测量或外流场支持。',blue:'用台架压降与面速度拟合黏性和惯性阻力。对照芯体前后静压和质量流量，再单独校准换热。',green:'空气会绕过阻力大的芯体。先封好导风罩边缝，再比较同一车速下穿过芯体的风量。'}},
      {title:'进气限流阀（20mm）与排气布局',shortTitle:'进排气布局',phase:'检查包络',deliverable:'喉径量检与排气隔热图',
        keywords:'进气限流阀 20mm 节气门 排气歧管 等长 防烫',bookRefs:[['6/6.2.2','进气系统的布置'],['6/6.3.2','排气布置']],
        cards:{red:'20 mm 是汽油机教学示例。按当季组别与燃料核对限流尺寸和安装顺序，检查排气防烫与热间隙。',blue:'节气门调节开度，固定喉道限制流量。按中心线比较各缸排气管长度，兼顾汇流位置、热膨胀和隔热。',green:'视频讲的是能转动的节气门。顺着进气再往后看，图中收窄的固定截面才是限流喉道。'}},
      {title:'耐久热平衡与链条传动点检闭环',shortTitle:'耐久与链条',phase:'复测回写',deliverable:'逐圈温度记录与链条点检表',
        keywords:'耐久热平衡 安全阈 链条张紧度 链传动 松紧度',bookRefs:[['7/7.2.2','链传动的设计'],['10/10.2.4','耐久比赛']],
        cards:{red:'按动力总成限值设报警与停车条件。停机、断能并可靠支撑后检查链条，勿套用视频中摩托车的松紧标准。',blue:'同负荷下比较连续圈的水温斜率和阈值余量。手动转动检查最紧位置，再按本车规范核对松边挠度和链轮共面度。',green:'水温还在逐圈爬升，就继续找热量积在哪里。若链条反复跑偏，带着实测偏差回到 01 查安装基准。'}}
    ].map((s,i)=>({...s,id:i+1,code:'0'+(i+1),articleIds:[],videoBvs:[]})),
    checks:[
      ['硬点可复测？','记录输出轴和车架节点坐标。','1.3.1'],
      ['冷热路径清楚？','分别追踪旁通和水箱回路。','6.4.4'],
      ['三工况可比？','对齐环境温度、车速与开扇时刻。','6.4.3'],
      ['压降可信？','对照台架曲线复核穿芯流量。','6.4.2'],
      ['热区有防护？','标出隔热板和热态间隙。','6.3.2'],
      ['点检已回写？','附逐圈水温与最紧位置挠度。','7.2.2']
    ]
  }
};

for (const wf of [seriesWorkflows.machining,seriesWorkflows.testing,seriesWorkflows.powertrain]) {
  for (const v of wf.videos) wf.stages[v.stage-1].videoBvs.push(v.bv);
}

// Keep the first workflow as the default for search, imports and watch links.
const stagesByVideo = {};
for (const wf of Object.values(seriesWorkflows)) {
  for (const v of wf.videos) {
    (stagesByVideo[v.bv] ??= []).push({...wf.stages[v.stage - 1], slug:wf.slug});
  }
}
const videoToSeriesStage = Object.fromEntries(Object.entries(stagesByVideo).map(([bv,stages]) => [bv, stages[0]]));

const systemCouplings = {
  nodes: {
    powertrain: {name:'动力与冷却', x:630, y:178, notes:['接收后车架节点和可用安装空间。','向车架组返回悬置反力与输出轴坐标。','试装后复核链轮共面度、排气隔热和水管间隙。']},
    testing: {name:'测试与答辩', x:114, y:170, notes:['接收悬架定位、胎压和阻尼基线。','向悬架组返回稳定圈侧向加速度与胎温分布。','把同工况调校对比带入设计答辩。']},
    machining: {name:'机加工艺', x:114, y:276, notes:['接收立柱轴承孔配合与硬点基准。','向悬架组返回首件孔位实测值。','试装偏差回写装夹图与定位基准。']},
    aero: {name:'空气动力学', x:114, y:64, notes:[
      '接收车架的翼架安装点和允许载荷。',
      '向悬架提供不同车速下的前后轴下压力。',
      '用悬架压缩后的离地间隙复核底板气流。']},
    chassis: {name:'车架结构', x:454, y:64, notes:[
      '接收悬架硬点坐标和电池箱防护包络。',
      '向空动组提供前翼、尾翼支架安装节点。',
      '按电池箱质心布局复核扭转刚度和轮边变形。']},
    suspension: {name:'悬架与轮胎', x:454, y:276, notes:[
      '接收车架安装点刚度和空动垂向载荷。',
      '按下压力选弹簧刚度，反馈动态离地间隙。',
      '结合制动分配校核前轴抗点头和后轴反抬升几何。']},
    ev: {name:'电车三电', x:806, y:64, notes:[
      '接收车架防护空间与高低压防火墙包络。',
      '向车架组提供电池箱质量、质心和固定点。',
      '核对 BSPD 制动压力输入与能量回收安全互锁。']},
    braking: {name:'制动与轮边', x:806, y:276, notes:[
      '接收悬架组的动态轴荷与轮边安装边界。',
      '按制动载荷前移量分配前后制动力，反馈轮端力矩。',
      '向 BSPD 提供制动压力，另核对踏板行程与回收互锁。']}
  },
  // Parallel links separate the enclosure limit from the mass and stiffness feedback.
  links: [
    ['chassis','powertrain','悬置硬点'],
    ['testing','suspension','胎温与稳态抓地'],
    ['machining','suspension','立柱孔位与配合'],
    ['chassis','suspension','硬点与轮边刚度'],
    ['chassis','aero','翼架载荷传递'],
    ['chassis','ev','防护与防火墙',-21],
    ['aero','suspension','下压力与车高'],
    ['suspension','braking','抗点头与轴荷'],
    ['braking','ev','BSPD 与回收互锁'],
    ['ev','chassis','质心与扭转刚度',21]
  ]
};
