'use strict';
const mediaCredits = [{"filename": "vol-01.webp", "slot": "vol-01", "sourceType": "scraped_real", "credit": "图源：Oxford Brookes Racing / Formula Student", "sourceUrl": "https://fluidjobs.com/blog/how-formula-student-innovates-beyond-f1", "dimensions": [760, 428], "bytes": 48856, "pos": "center 45%"}, {"filename": "vol-02.webp", "slot": "vol-02", "sourceType": "scraped_real", "credit": "图源：Bradley University Formula SAE", "sourceUrl": "http://cegt401.bradley.edu/projects/2011-2012/FSAE/2012FSAE/mainpage.html", "dimensions": [760, 428], "bytes": 39576, "pos": "center 55%"}, {"filename": "vol-03.webp", "slot": "vol-03", "sourceType": "scraped_real", "credit": "图源：LiU Formula Student", "sourceUrl": "https://liuformulastudent.se/about", "dimensions": [760, 428], "bytes": 25644, "pos": "center 48%"}, {"filename": "vol-04.webp", "slot": "vol-04", "sourceType": "generated_nano_banana", "credit": "AI 生成示意图（Nano Banana）", "sourceUrl": "", "dimensions": [760, 428], "bytes": 31434, "pos": "center 50%"}, {"filename": "vol-05.webp", "slot": "vol-05", "sourceType": "scraped_real", "credit": "图源：Pexels 34277926", "sourceUrl": "https://www.pexels.com/photo/34277926/", "dimensions": [760, 428], "bytes": 22106, "pos": "center 50%"}, {"filename": "vol-06.webp", "slot": "vol-06", "sourceType": "generated_nano_banana", "credit": "AI 生成示意图（Nano Banana）", "sourceUrl": "", "dimensions": [760, 428], "bytes": 57888, "pos": "center 42%"}, {"filename": "vol-07.webp", "slot": "vol-07", "sourceType": "scraped_real", "credit": "图源：FSAE Hybrid Drivetrain Archive", "sourceUrl": "https://cargocollective.com/jingyisu/SAE-Hybrid-Formula-Team-Drive-train-design", "dimensions": [760, 428], "bytes": 36450, "pos": "center 50%"}, {"filename": "vol-08.webp", "slot": "vol-08", "sourceType": "scraped_real", "credit": "图源：ETH Zürich AMZ Racing / MotorBiscuit", "sourceUrl": "https://www.motorbiscuit.com/first-team-to-set-0-60-mph-record-under-1-second-is-not-who-youd-expect/", "dimensions": [760, 428], "bytes": 15922, "pos": "45% 48%"}, {"filename": "vol-09.webp", "slot": "vol-09", "sourceType": "scraped_real", "credit": "图源：Formlabs Formula Student", "sourceUrl": "https://formlabs.com/blog/tu-berlin-formula-student/", "dimensions": [760, 428], "bytes": 58150, "pos": "center 52%"}, {"filename": "vol-10.webp", "slot": "vol-10", "sourceType": "scraped_real", "credit": "图源：Škoda Motorsport Formula Student", "sourceUrl": "https://www.skoda-motorsport.com/cs/formule-student-kdyz-se-studenti-uci-stavbou-zavodnich-vozu/", "dimensions": [760, 428], "bytes": 36766, "pos": "center 52%"}, {"filename": "mach-l1.webp", "slot": "mach-l1", "sourceType": "scraped_real", "credit": "图源：CNC Rush", "sourceUrl": "https://cncrush.com/the-benefits-of-5-axis-cnc-machining-for-complex-parts/", "dimensions": [800, 450], "bytes": 29058, "pos": "center 46%"}, {"filename": "mach-l2.webp", "slot": "mach-l2", "sourceType": "scraped_real", "credit": "图源：Uneed Precision Manufacturing", "sourceUrl": "https://www.uneedpm.com/cnc-machine-tool-calibration-how-to-avoid-scrap-ensure-machining-precision/", "dimensions": [800, 450], "bytes": 20266, "pos": "center 44%"}, {"filename": "mach-l3.webp", "slot": "mach-l3", "sourceType": "scraped_real", "credit": "图源：CNC Rush", "sourceUrl": "https://cncrush.com/aluminum-anodizing-a-step-by-step-guide/", "dimensions": [800, 450], "bytes": 26512, "pos": "center 50%"}, {"filename": "mach-l4.webp", "slot": "mach-l4", "sourceType": "generated_nano_banana", "credit": "AI 生成示意图（Nano Banana）", "sourceUrl": "", "dimensions": [800, 450], "bytes": 23006, "pos": "center 50%"}, {"filename": "cover-articles.webp", "slot": "cover-articles", "sourceType": "scraped_real", "credit": "图源：CAD Engineering Workstation", "sourceUrl": "https://www.primaverse.com/post/the-role-of-cad-drafting-in-modern-engineering", "dimensions": [960, 540], "bytes": 50110, "pos": "center 45%"}, {"filename": "cover-tools.webp", "slot": "cover-tools", "sourceType": "scraped_real", "credit": "图源：Motorsport Telemetry Wall / koala.sh", "sourceUrl": "https://enginestories.com/sport/how-telemetry-is-used-in-race-strategy/", "dimensions": [960, 540], "bytes": 63550, "pos": "center 42%"}, {"filename": "cover-videos.webp", "slot": "cover-videos", "sourceType": "scraped_real", "credit": "图源：University of Southampton Formula Student", "sourceUrl": "https://www.southampton.ac.uk/engineering/news/2019/07/30-international-formula-student-comp.page", "dimensions": [960, 540], "bytes": 86088, "pos": "center 58%"}, {"filename": "route-1.webp", "slot": "route-1", "sourceType": "scraped_real", "credit": "图源：Elon University Formula Electric", "sourceUrl": "https://www.elon.edu/u/news/2023/11/17/students-build-electric-formula-1-racecar-in-new-elon-engineering-program/", "dimensions": [720, 405], "bytes": 38514, "pos": "center 36%"}, {"filename": "route-2.webp", "slot": "route-2", "sourceType": "scraped_real", "credit": "图源：ULL Formula Student / Diario de Avisos", "sourceUrl": "https://diariodeavisos.elespanol.com/2022/08/ull-formula-student/", "dimensions": [720, 405], "bytes": 64900, "pos": "center 50%"}, {"filename": "route-3.webp", "slot": "route-3", "sourceType": "scraped_real", "credit": "图源：Formula Student Netherlands", "sourceUrl": "https://www.formula-student.nl/job-category/judging-engineering-design/", "dimensions": [720, 405], "bytes": 23024, "pos": "center 35%"}, {"filename": "cover-resources.webp", "slot": "cover-resources", "sourceType": "scraped_real", "credit": "图源：ETH Zürich AMZ Racing", "sourceUrl": "https://mavt.ethz.ch/news-and-events/d-mavt-news/2026/01/amz-reaches-number-1-in-formula-student-world-rankings.html", "dimensions": [960, 540], "bytes": 78624, "pos": "center 42%"}, {"filename": "insp-tilt.webp", "slot": "insp-tilt", "sourceType": "scraped_real", "credit": "图源：ETH Zürich AMZ Racing", "sourceUrl": "https://mavt.ethz.ch/news-and-events/events/focus-rollout/focus-rollout-2024/formula-student-electric.html", "dimensions": [760, 428], "bytes": 38462, "pos": "center 52%"}, {"filename": "insp-brake.webp", "slot": "insp-brake", "sourceType": "scraped_real", "credit": "图源：Ü Motorsport URJC Madrid", "sourceUrl": "https://u-motorsport.urjc.es/?page_id=365", "dimensions": [760, 428], "bytes": 58398, "pos": "45% 56%"}, {"filename": "insp-egress.webp", "slot": "insp-egress", "sourceType": "scraped_real", "credit": "图源：HERE / Formula Student", "sourceUrl": "https://www.here.com/learn/blog/formula-student-beats-pro-racing", "dimensions": [760, 428], "bytes": 56076, "pos": "center 48%"}, {"filename": "insp-scrut.webp", "slot": "insp-scrut", "sourceType": "scraped_real", "credit": "图源：IMechE Formula Student UK", "sourceUrl": "https://www.imeche.org/news/news-article/formula-student-2025-scrutineering-queue", "dimensions": [760, 428], "bytes": 56428, "pos": "center 48%"}];
const importRules = {"catalogAids": {"BV19BuC6BEHE": 117080271685607, "BV1VH4y1P72u": 1053753220, "BV1VqKw67ERR": 116939426892520, "BV1n7411A7Z6": 90232308, "BV1Mm411Q7HU": 1900754714, "BV1mV4y1o72n": 867868253, "BV157411a7Dc": 87287840, "BV1t7411e7Jr": 84570529, "BV1XTC8zwEfr": 117751226112325, "BV1ua4y1U73i": 663581270, "BV144411D7SX": 63677400, "BV1nod3BuENe": 116539122522896, "BV1atz4B4E8q": 115955762074057, "BV1GG4y1a7u8": 814523924, "BV1NS4y1o7fM": 723267397, "BV1fJ411y7dN": 78816246, "BV19W411578p": 22497603, "BV1EjSszGE7A": 117839591637918, "BV18A4m1L7h7": 1100086114, "BV1EjSszGEjG": 117839591637967, "BV1wrFuzjE9P": 116001781848687, "BV1Tq4y1h7JJ": 593602166, "BV13V41197Xi": 411501558, "BV1jFAeeXEj6": 114025409157124, "BV1YK4y1m7Pq": 930006695, "BV1dJ411k7o8": 78946072, "BV1gQ4y1M79o": 710041084, "BV1JWmhYyEkq": 113470787818073, "BV1rz17YuEhb": 113385375012907, "BV14g3g6iEeu": 116980615026456, "BV1Cj411f7wk": 91064758}, "token": "(?<![A-Za-z0-9_.])(?:(?:https?://)?(?:[\\w-]+\\.)*bilibili\\.com/video/)?(?:(BV[A-Za-z0-9]{10})|av([1-9][0-9]{0,14}))(?![A-Za-z0-9])|(?<![A-Za-z0-9_.])(?:https?://)?b23\\.tv/([A-Za-z0-9_-]+)", "episode": "第[0-9]{1,3}期|(?<![0-9])[0-9]{2,3}(?![0-9])", "stageChapters": {"powertrain": [1, 6, 6, 6, 6, 7], "testing": [8, 10, 10, 10, 2, 10], "machining": [2, 2, 7, 2, 2, 2], "braking": [5, 5, 5, 7, 7, 5], "ev": [8, 8, 8, 8, 8, 8], "chassis": [2, 2, 2, 2, 2, 2, 2, 2], "aero": [9, 9, 9, 9, 9, 9], "suspension": [3, 4, 4, 4, 4, 10]}, "groups": [["广东工业大学 E12|臻电日记", "广东工业大学 E12 · FSEC 2024 赛项全录"], ["八字绕环|高速避障|耐久测试", "国内车队赛道实战"], ["车辆测试和调校|驾驶员和底盘汇报|设计评审|设计冻结|换代风险", "OptimumG 调校与国际设计评审"], ["Fury电气组|Bobb1y灬", "Fury 电气组 2024 全体培训"], ["FSG Academy.*电气车检|EESC-USP.*遥测", "国际车检与遥测实操"], ["开赛车的工程师|飙狂男", "开赛车的工程师"], ["差速器|LSD|轮毂|轮边|轴承|预载", "轮边总成、轮毂与差速器"], ["制动|平衡杆|双回路|主缸|卡钳|四轮抱死", "制动系统设计与安全校核"], ["OptimumG|葉湘倫的秘密", "OptimumG 悬架与轮胎研讨会"], ["赛博算命|战术二狗子", "FSAE 空动【赛博算命】第一季"], ["莞翎", "莞翎车队【01–08】"], ["车架速成|sleepy-beluga", "FSAE 车架速成"], ["从零开始画赛车09|天印泠风", "车队入门与建模"], ["从零开始画赛车", "从零开始画赛车"]], "stages": [["powertrain", 1, "发动机定位|动力总成定位|发动机悬置|电机悬置"], ["powertrain", 4, "冷却散热分析|散热器.*(CFD|多孔介质)|水箱.*边界条件"], ["powertrain", 3, "水箱散热|三工况热负荷|低速绕桩|高速全油门|原地怠速|散热风扇"], ["powertrain", 6, "耐久热平衡|链条.*(张紧|松紧|调节)|链传动"], ["powertrain", 2, "冷却系统|冷却循环|节温器"], ["powertrain", 5, "进气限流|限流阀|发动机进气|排气歧管|排气布局"], ["testing", 1, "测试计划|数采|车辆测试和调校|驾驶员和底盘汇报|传感器布置"], ["testing", 2, "八字绕环|八字环绕|Skidpad|动态赛项"], ["testing", 3, "高速避障|Autocross|圈速分段|G-G 图|G-G图"], ["testing", 4, "耐久测试|耐久赛|22 *km *耐久|Endurance|换车手"], ["testing", 5, "设计答辩|设计评审|设计冻结"], ["testing", 6, "赛季复盘|换代风险|队员留任|E12的征程"], ["machining", 6, "三坐标|千分尺|游标卡尺|首件检验|外协报价"], ["machining", 3, "公差配合|公差与配合|形位公差|GD&T|位置度|H7/[gkp]6"], ["machining", 2, "DFM|可制造性|结构工艺性|刀柄干涉|内圆角"], ["machining", 4, "阳极氧化|6061|7075|4130|热处理"], ["machining", 5, "六点定位|对称退焊|氩弧焊|TIG焊|机床夹具"], ["machining", 1, "机加工|CNC|五轴加工|水刀切割|线切割|上丝|钼丝|WEDM"], ["ev", 2, "安全回路|SDC|IMD|急停|互锁|电气车检|BOTS|E-Stop"], ["ev", 3, "预充电?|(?<![a-z])AIR(?![a-z])"], ["ev", 4, "电池箱|电池介绍|BMS"], ["ev", 5, "APPS|BSPD|VCU"], ["ev", 6, "DBC|(?<![a-z])CAN(?![a-z])|V *字?[型形] *开发|遥测|淋雨测试"], ["ev", 1, "TSAL|HVD|高低压隔离|高压隔离|电车三电|Fury电气组"], ["braking", 6, "四轮抱死|制动车检|急刹测试"], ["braking", 5, "差速器|LSD|预载|传动"], ["braking", 4, "轮边|轮毂|轴承"], ["braking", 3, "卡钳|制动盘|热容|制动底板|踏板盒"], ["braking", 2, "平衡杆|双回路|主缸|制动计算"], ["braking", 1, "制动科普|制动分配|制动力分配|制动系统|制动载荷"], ["aero", 5, "压力中心|气动平衡|CoP|尾翼|后翼|推头|过转"], ["aero", 4, "扩散器|侧箱|底板|喉道|文丘里|散热通道|diffuser"], ["aero", 3, "端板|外洗|前轮尾流|前翼|front wing"], ["aero", 2, "缝隙流|多段翼|翼型|襟翼|slot gap|airfoil|空套01|空套建模|从零开始画赛车09"], ["aero", 6, "CFD|毛线|滑行|风洞|赛道标定|y\\+"], ["aero", 1, "空套|空动|空气动力|赛博算命|规则盒|下压力|风阻|aero"], ["suspension", 6, "ADAMS|最大发挥赛车性能|调校|驾驶|性能工程|胎温"], ["suspension", 4, "阿克曼|主销|悬架转向"], ["braking", 4, "立柱"], ["suspension", 5, "摇臂|杠杆比|阻尼|偏频|推杆|拉杆"], ["suspension", 2, "载荷转移|侧倾中心"], ["suspension", 3, "双叉臂|双横臂|运动学|瞬心|外倾"], ["suspension", 1, "轮胎|摩擦圆|载荷敏感性|车辆动态"], ["suspension", 3, "悬架|悬挂"], ["chassis", 8, "拓扑|车架轻量化|车检闭环"], ["chassis", 7, "极限工况|急转弯|紧急制动|弯曲工况|强度校核"], ["chassis", 6, "扭转刚度|弯曲刚度|刚度标定|抗扭"], ["chassis", 5, "模态|有限元|梁单元|振型|FEA"], ["chassis", 4, "夹具|焊接|焊装|坡口|剖口|车架加工|鱼嘴|车架速成03"], ["chassis", 2, "RAMSIS|座椅|头枕|人机|人体优化|坐姿|从零开始画赛车1[012]"], ["chassis", 3, "线框|硬点|基座标|基坐标|车架建模|CATIA|从零开始画赛车|车架速成0[12]"], ["braking", 6, "车检"], ["chassis", 1, "车架|防滚|保护笼|座舱|桁架|主环|chassis|SES"]], "chapters": [[4, "悬架|悬挂|转向|减振|双横臂"], [5, "制动|刹车|卡钳"], [6, "发动机|进气|排气|燃油"], [7, "传动|差速器|变速|半轴"], [8, "电控|电子|线束|数采|单片机|电池|电机|CAN总线"], [3, "车辆动力学|赛车动力学|轮胎|载荷转移|抓地"], [10, "驾驶|车手|测试|试车|赛道"], [1, "整车|总体|总布置|FSAE|FSCC"]], "seasonStages": [1, 3, 3, 4, 4, 5, 5, 6, 6]};
const machiningSources = {"hub": {"title": "How to design parts for CNC machining  | Protolabs Network", "url": "https://www.hubs.com/knowledge-base/how-design-parts-cnc-machining/", "verifiedDate": "2026-12-26"}, "cnc": {"title": "CNC machining design guide | Protolabs Network (formerly Hubs)", "url": "https://www.hubs.com/guides/cnc-machining/", "verifiedDate": "2026-12-26"}, "mat": {"title": "How do you select the right materials for CNC machining? | Protolabs Network", "url": "https://www.hubs.com/knowledge-base/selecting-right-cnc-material/", "verifiedDate": "2026-12-26"}, "steel": {"title": "AISI 4130 Alloy Steel (UNS G41300)", "url": "https://www.azom.com/article.aspx?ArticleID=6742", "verifiedDate": "2026-12-26"}, "ti": {"title": "Titanium Alloys - Ti6Al4V Grade 5", "url": "https://www.azom.com/article.aspx?ArticleID=1547", "verifiedDate": "2026-12-26"}, "gb": {"title": "42CrMo Steel Equivalent, Chemical Composition, Mechanical Properties", "url": "https://www.theworldmaterial.com/42crmo-steel-equivalent-composition-properties/", "verifiedDate": "2026-12-26"}, "cr": {"title": "40Cr Steel Equivalent, Mechanical Properties & Chemical Composition", "url": "https://www.theworldmaterial.com/40cr-steel/", "verifiedDate": "2026-12-26"}, "bfit": {"title": "7—Fits and Internal Clearance | NSK Global", "url": "https://www.nsk.com/tools-resources/abc-bearings/fits-and-internal-clearance/", "verifiedDate": "2026-12-26"}, "qc": {"title": "CMM (Coordinate Measuring Machine) | KEYENCE America", "url": "https://www.keyence.com/products/3d-measure/cmm/", "verifiedDate": "2026-12-26"}, "shop": {"title": "Lathe - makerhub", "url": "https://maker-hub.georgefox.edu/wiki/Lathe", "verifiedDate": "2026-12-26"}, "iso": {"title": "ISO Preferred Fits Chart (Hole Basis) | NORAMARK", "url": "https://www.noramark.com/resources/charts/preferred-fits-chart/", "verifiedDate": "2026-12-26"}, "ss": {"title": "Stainless Steel - Grade 304 (UNS S30400)", "url": "https://www.azom.com/article.aspx?ArticleID=965", "verifiedDate": "2026-12-26"}};
const toc = [["1.1", "赛车总体布置", 18], ["1.1.1", "赛车总体布置思路", 18], ["1.1.2", "赛车总体布置基本内容", 20], ["1.2", "整车形式的选择", 20], ["1.2.1", "赛车基本样式", 20], ["1.2.2", "驱动形式", 22], ["1.2.3", "水箱与排气的布置", 23], ["1.3", "重要部件选型", 25], ["1.3.1", "发动机选型", 26], ["1.3.2", "轮胎选型", 27], ["1.4", "重要参数的选取", 29], ["1.4.1", "外形参数", 29], ["1.4.2", "质量参数", 32], ["1.5", "人机设计", 34], ["1.5.1", "驾驶坐姿设计", 35], ["1.5.2", "人机交互界面设计", 39], ["1.5.3", "车手安全装置", 46], ["2.1", "钢管车架常用材料", 56], ["2.1.1", "基准钢铁材料", 56], ["2.1.2", "低碳钢与合金钢管件", 57], ["2.1.3", "其他替代材料", 60], ["2.1.4", "结构相关文件（SES或SRCF报告）", 62], ["2.2", "钢管车架结构设计", 62], ["2.2.1", "初选部分尺寸", 62], ["2.2.2", "车架建模初步", 63], ["2.2.3", "坡口处理", 64], ["2.2.4", "车架结构设计", 65], ["2.3", "钢管车架仿真优化", 73], ["2.3.1", "赛车车架几何模型与有限元模型", 74], ["2.3.2", "车架强度仿真分析", 76], ["2.3.3", "车架刚度仿真分析", 83], ["2.3.4", "模态分析", 87], ["2.4", "车架的焊接定位", 91], ["2.4.1", "铝型材夹具", 91], ["2.4.2", "木夹具", 92], ["2.5", "单体壳简介", 95], ["2.5.1", "单体壳技术简介", 95], ["2.5.2", "单体壳设计", 96], ["2.5.3", "单体壳加工工艺", 101], ["2.5.4", "单体壳技术应用的思考", 103], ["3.1", "车辆坐标系与赛车基本运动", 106], ["3.2", "赛车轮胎", 110], ["3.2.1", "轮胎性能", 111], ["3.2.2", "轮胎动力学", 116], ["3.3", "转向特性", 137], ["4.1", "悬架简介", 142], ["4.1.1", "独立悬架", 142], ["4.1.2", "自由度控制", 143], ["4.1.3", "簧上质量与簧下质量", 144], ["4.2", "车轮定位参数", 145], ["4.2.1", "车轮外倾角", 145], ["4.2.2", "主销后倾角与拖距", 145], ["4.2.3", "主销内侧角与磨胎半径", 147], ["4.2.4", "车轮前束角", 147], ["4.3", "悬架几何", 148], ["4.3.1", "等效臂", 148], ["4.3.2", "侧倾中心", 150], ["4.3.3", "纵倾中心", 151], ["4.4", "刚度控制", 152], ["4.4.1", "悬架线刚度", 153], ["4.4.2", "偏频", 154], ["4.4.3", "悬架角刚度", 154], ["4.4.4", "阻尼比", 155], ["4.5", "悬架结构设计", 156], ["4.5.1", "控制臂", 156], ["4.5.2", "推杆与拉杆", 158], ["4.5.3", "防倾杆", 159], ["4.6", "转向简介", 160], ["4.6.1", "转向系组成", 160], ["4.6.2", "转向系传动比", 161], ["4.6.3", "最小转弯半径", 161], ["4.6.4", "轮跳转向", 162], ["4.6.5", "阿克曼转向", 162], ["4.6.6", "赛车中的阿克曼", 164], ["4.7", "转向结构设计", 165], ["4.7.1", "齿轮齿条计算", 165], ["4.7.2", "转向柱设计", 168], ["4.7.3", "转向旷量", 172], ["5.1", "制动系统总体设计", 174], ["5.2", "制动系统理论计算", 176], ["5.2.1", "制动系统基本工作原理", 176], ["5.2.2", "计算过程", 177], ["5.3", "制动部件的选择", 179], ["5.3.1", "制动卡钳", 179], ["5.3.2", "制动主缸", 181], ["5.3.3", "平衡杆", 183], ["5.3.4", "制动盘", 184], ["5.3.5", "制动油管", 186], ["6.1", "几款常用发动机", 188], ["6.1.1", "CBR600", 189], ["6.1.2", "CRF450", 190], ["6.1.3", "LD450", 190], ["6.2", "进气系统", 191], ["6.2.1", "吸气方式", 191], ["6.2.2", "进气系统的布置", 192], ["6.2.3", "空气滤清器", 194], ["6.2.4", "节气门", 195], ["6.2.5", "限流阀", 196], ["6.2.6", "稳压腔", 197], ["6.2.7", "进气歧管", 197], ["6.2.8", "进气系统的仿真", 198], ["6.3", "排气系统", 200], ["6.3.1", "排气歧管", 201], ["6.3.2", "排气布置", 203], ["6.3.3", "排气材料", 204], ["6.3.4", "噪声测定", 204], ["6.4", "冷却系统", 207], ["6.4.1", "冷却系统基本组成", 208], ["6.4.2", "散热器的设计", 208], ["6.4.3", "风扇的选择", 212], ["6.4.4", "冷却管路", 212], ["6.4.5", "溢流瓶", 212], ["6.4.6", "冷却液", 213], ["6.5", "燃油供给系统", 213], ["6.5.1", "油路回油", 218], ["6.6", "油底壳", 221], ["6.6.1", "湿式油底壳", 221], ["6.6.2", "干式油底壳", 223], ["6.7", "发动机ECU", 225], ["6.7.1", "选择一款ECU", 226], ["6.7.2", "输入/输出信号", 229], ["6.8", "台架实验", 230], ["6.8.1", "台架的搭建", 230], ["6.8.2", "台架标定", 232], ["6.9", "实车测试", 234], ["6.9.1", "换挡切火", 235], ["6.9.2", "起步控制", 236], ["6.9.3", "牵引力控制", 239], ["7.1", "气动换挡", 242], ["7.1.1", "气动元件计算与选型", 243], ["7.1.2", "换挡时序", 251], ["7.2", "主减速器", 254], ["7.2.1", "主减速器传动比的确定", 255], ["7.2.2", "链传动的设计", 259], ["7.3", "差速器", 266], ["7.3.1", "自由差速器", 266], ["7.3.2", "托森差速器", 267], ["7.3.3", "摩擦片式限滑差速器", 268], ["7.4", "半轴总成", 270], ["7.4.1", "传动半轴的设计计算", 270], ["7.4.2", "万向节选型", 271], ["7.5", "车轮系统", 272], ["7.5.1", "立柱", 272], ["7.5.2", "轮毂", 273], ["7.5.3", "轮辋", 274], ["8.1", "主芯片", 278], ["8.1.1", "51单片机", 279], ["8.1.2", "ARM单片机", 280], ["8.2", "电源系统", 281], ["8.2.1", "蓄电池电压输入", 282], ["8.2.2", "发动机ECU电压输入", 282], ["8.2.3", "电池", 283], ["8.2.4", "直流电压转换", 284], ["8.3", "仪表系统", 285], ["8.3.1", "屏幕", 286], ["8.3.2", "转速", 288], ["8.3.3", "挡位", 292], ["8.3.4", "温度", 294], ["8.3.5", "指示灯", 295], ["8.3.6", "继电器", 296], ["8.4", "数据记录系统", 297], ["8.4.1", "模数转换", 298], ["8.4.2", "数据存储", 298], ["8.4.3", "无线通信", 300], ["8.4.4", "上位机", 301], ["9.1", "空气动力学简介", 306], ["9.2", "空气动力学基本原理", 307], ["9.2.1", "下压力的产生", 307], ["9.2.2", "阻力的产生", 309], ["9.3", "空气动力学套件", 312], ["9.3.1", "前翼（Front-Wing）", 312], ["9.3.2", "后翼（Rear-Wing）", 316], ["9.3.3", "扩散器（Diffuser）", 320], ["9.4", "CFD仿真", 323], ["9.5", "复合材料加工工艺", 326], ["9.5.1", "手糊工艺", 327], ["9.5.2", "真空袋压工艺", 328], ["10.1", "车手训练", 332], ["10.1.1", "赛车模拟器", 332], ["10.1.2", "卡丁车练习", 333], ["10.1.3", "FSAE实车练习", 333], ["10.2", "FSAE赛场驾驶技巧", 334], ["10.2.1", "直线加速", 334], ["10.2.2", "八字环绕", 336], ["10.2.3", "高速避障", 339], ["10.2.4", "耐久比赛", 343]];
const icons = {"search": "<circle cx=\"11\" cy=\"11\" r=\"8\" />\n  <path d=\"m21 21-4.3-4.3\" />", "bookmark": "<path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\" />", "arrow-right": "<path d=\"M5 12h14\" />\n  <path d=\"m12 5 7 7-7 7\" />", "arrow-up-right": "<path d=\"M7 7h10v10\" />\n  <path d=\"M7 17 17 7\" />", "arrow-left": "<path d=\"m12 19-7-7 7-7\" />\n  <path d=\"M19 12H5\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\" />\n  <line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\" />\n  <line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\" />", "x": "<path d=\"M18 6 6 18\" />\n  <path d=\"m6 6 12 12\" />", "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" />\n  <path d=\"M12 2v2\" />\n  <path d=\"M12 20v2\" />\n  <path d=\"m4.93 4.93 1.41 1.41\" />\n  <path d=\"m17.66 17.66 1.41 1.41\" />\n  <path d=\"M2 12h2\" />\n  <path d=\"M20 12h2\" />\n  <path d=\"m6.34 17.66-1.41 1.41\" />\n  <path d=\"m19.07 4.93-1.41 1.41\" />", "book-open": "<path d=\"M12 7v14\" />\n  <path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\" />", "calculator": "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\" />\n  <line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\" />\n  <line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\" />\n  <path d=\"M16 10h.01\" />\n  <path d=\"M12 10h.01\" />\n  <path d=\"M8 10h.01\" />\n  <path d=\"M12 14h.01\" />\n  <path d=\"M8 14h.01\" />\n  <path d=\"M12 18h.01\" />\n  <path d=\"M8 18h.01\" />", "play": "<polygon points=\"6 3 20 12 6 21 6 3\" />", "circle-play": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <polygon points=\"10 8 16 12 10 16 10 8\" />", "library": "<path d=\"m16 6 4 14\" />\n  <path d=\"M12 6v14\" />\n  <path d=\"M8 8v12\" />\n  <path d=\"M4 4v16\" />", "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" />\n  <rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />", "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" />\n  <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" />\n  <path d=\"M10 9H8\" />\n  <path d=\"M16 13H8\" />\n  <path d=\"M16 17H8\" />", "circle-plus": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M8 12h8\" />\n  <path d=\"M12 8v8\" />", "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />\n  <polyline points=\"7 10 12 15 17 10\" />\n  <line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" />\n  <path d=\"M3 3v5h5\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "external-link": "<path d=\"M15 3h6v6\" />\n  <path d=\"M10 14 21 3\" />\n  <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />", "scale": "<path d=\"m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\" />\n  <path d=\"m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z\" />\n  <path d=\"M7 21h10\" />\n  <path d=\"M12 3v18\" />\n  <path d=\"M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2\" />", "box": "<path d=\"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z\" />\n  <path d=\"m3.3 7 8.7 5 8.7-5\" />\n  <path d=\"M12 22V12\" />", "activity": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />", "disc-3": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M6 12c0-1.7.7-3.2 1.8-4.2\" />\n  <circle cx=\"12\" cy=\"12\" r=\"2\" />\n  <path d=\"M18 12c0 1.7-.7 3.2-1.8 4.2\" />", "gauge": "<path d=\"m12 14 4-4\" />\n  <path d=\"M3.34 19a10 10 0 1 1 17.32 0\" />", "cpu": "<rect width=\"16\" height=\"16\" x=\"4\" y=\"4\" rx=\"2\" />\n  <rect width=\"6\" height=\"6\" x=\"9\" y=\"9\" rx=\"1\" />\n  <path d=\"M15 2v2\" />\n  <path d=\"M15 20v2\" />\n  <path d=\"M2 15h2\" />\n  <path d=\"M2 9h2\" />\n  <path d=\"M20 15h2\" />\n  <path d=\"M20 9h2\" />\n  <path d=\"M9 2v2\" />\n  <path d=\"M9 20v2\" />", "wind": "<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\" />\n  <path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\" />\n  <path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\" />", "rotate-cw": "<path d=\"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8\" />\n  <path d=\"M21 3v5h-5\" />", "plus": "<path d=\"M5 12h14\" />\n  <path d=\"M12 5v14\" />", "minus": "<path d=\"M5 12h14\" />", "scan-line": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" />\n  <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" />\n  <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" />\n  <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />\n  <path d=\"M7 12h10\" />", "expand": "<path d=\"m21 21-6-6m6 6v-4.8m0 4.8h-4.8\" />\n  <path d=\"M3 16.2V21m0 0h4.8M3 21l6-6\" />\n  <path d=\"M21 7.8V3m0 0h-4.8M21 3l-6 6\" />\n  <path d=\"M3 7.8V3m0 0h4.8M3 3l6 6\" />", "crosshair": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <line x1=\"22\" x2=\"18\" y1=\"12\" y2=\"12\" />\n  <line x1=\"6\" x2=\"2\" y1=\"12\" y2=\"12\" />\n  <line x1=\"12\" x2=\"12\" y1=\"6\" y2=\"2\" />\n  <line x1=\"12\" x2=\"12\" y1=\"22\" y2=\"18\" />", "book-marked": "<path d=\"M10 2v8l3-3 3 3V2\" />\n  <path d=\"M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20\" />", "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" />\n  <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" />\n  <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />", "list-filter": "<path d=\"M3 6h18\" />\n  <path d=\"M7 12h10\" />\n  <path d=\"M10 18h4\" />", "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" />\n  <path d=\"M22 10v6\" />\n  <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "settings-2": "<path d=\"M20 7h-9\" />\n  <path d=\"M14 17H5\" />\n  <circle cx=\"17\" cy=\"17\" r=\"3\" />\n  <circle cx=\"7\" cy=\"7\" r=\"3\" />", "route": "<circle cx=\"6\" cy=\"19\" r=\"3\" />\n  <path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\" />\n  <circle cx=\"18\" cy=\"5\" r=\"3\" />", "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\" />\n  <path d=\"M12 17h.01\" />", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" />\n  <circle cx=\"7\" cy=\"17\" r=\"2\" />\n  <path d=\"M9 17h6\" />\n  <circle cx=\"17\" cy=\"17\" r=\"2\" />", "ruler": "<path d=\"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z\" />\n  <path d=\"m14.5 12.5 2-2\" />\n  <path d=\"m11.5 9.5 2-2\" />\n  <path d=\"m8.5 6.5 2-2\" />\n  <path d=\"m17.5 15.5 2-2\" />", "flag": "<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\" />\n  <line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "thermometer": "<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\" />", "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" />\n  <circle cx=\"12\" cy=\"12\" r=\"3\" />", "target": "<circle cx=\"12\" cy=\"12\" r=\"10\" />\n  <circle cx=\"12\" cy=\"12\" r=\"6\" />\n  <circle cx=\"12\" cy=\"12\" r=\"2\" />", "panels-top-left": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M3 9h18\" />\n  <path d=\"M9 21V9\" />", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "sliders": "<line x1=\"4\" x2=\"4\" y1=\"21\" y2=\"14\" /><line x1=\"4\" x2=\"4\" y1=\"10\" y2=\"3\" /><line x1=\"12\" x2=\"12\" y1=\"21\" y2=\"12\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"3\" /><line x1=\"20\" x2=\"20\" y1=\"21\" y2=\"16\" /><line x1=\"20\" x2=\"20\" y1=\"12\" y2=\"3\" /><line x1=\"2\" x2=\"6\" y1=\"14\" y2=\"14\" /><line x1=\"10\" x2=\"14\" y1=\"8\" y2=\"8\" /><line x1=\"18\" x2=\"22\" y1=\"16\" y2=\"16\" />", "alert-triangle": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z\" /><path d=\"M12 9v4\" /><path d=\"M12 17h.01\" />", "sparkles": "<path d=\"m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z\" />", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><polygon points=\"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76\" />", "arrow-up": "<path d=\"m5 12 7-7 7 7\" /><path d=\"M12 19V5\" />", "arrow-down": "<path d=\"M12 5v14\" /><path d=\"m19 12-7 7-7-7\" />", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><polyline points=\"12 6 12 12 16 14\" />", "tag": "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\" /><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />", "trending-up": "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\" /><polyline points=\"16 7 22 7 22 13\" />", "list": "<line x1=\"8\" x2=\"21\" y1=\"6\" y2=\"6\" /><line x1=\"8\" x2=\"21\" y1=\"12\" y2=\"12\" /><line x1=\"8\" x2=\"21\" y1=\"18\" y2=\"18\" /><line x1=\"3\" x2=\"3.01\" y1=\"6\" y2=\"6\" /><line x1=\"3\" x2=\"3.01\" y1=\"12\" y2=\"12\" /><line x1=\"3\" x2=\"3.01\" y1=\"18\" y2=\"18\" />", "calendar": "<path d=\"M8 2v4\" /><path d=\"M16 2v4\" /><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /><path d=\"M3 10h18\" />", "award": "<circle cx=\"12\" cy=\"8\" r=\"6\" /><path d=\"M15.477 12.89 17 22l-5-3-5 3 1.523-9.11\" />", "wrench": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\" />"};
const chapterMeta = [
{
"stamp": "卷壹·总布志",
"numZh": "壹",
"questions": [
"还没画零件前，整车必须先冻结哪 3 个基准？",
"为什么说“总布置决定质心和轴荷天花板”？",
"大一新生如何用可调木样架验证人机和 5 秒逃生？"
],
"glossary": [
[
"硬点 (Hardpoints)",
"悬架摆臂、转向拉杆等关键铰接点的三维坐标，是全车总布置向底盘交接的“铁钉”。"
],
[
"轴荷分配",
"整车（必须含车手和油液）压在前轴与后轴上的重量比例，直接决定加减速和过弯性格。"
],
[
"质心高度 (CG Z)",
"整车重心离地高度，越低，急刹和过弯时的重量甩移就越少。"
],
[
"人机模板",
"规则规定的检查模具，用来确认驾驶舱宽度、脚部空间和头部防滚保护是否达标。"
]
]
},
{
"stamp": "卷贰·车架志",
"numZh": "贰",
"questions": [
"钢管桁架和碳纤维单体壳，新队该怎么选？",
"为什么车架扭转刚度太软会让悬架调校白费？",
"为什么 SES/车检思维和设计答辩思维必须分开？"
],
"glossary": [
[
"空间桁架",
"用多根钢管首尾交汇成三角形组成的笼式车身，成本低、好焊接、容易修，最适合新手车队。"
],
[
"扭转刚度",
"车架抵抗前后两端反向拧动的能力，单位 N·m/°；越硬越能保证悬架按图纸工作。"
],
[
"SES (结构等效表)",
"规则强制提交的材料与截面计算表，用来向裁判证明你的车架强度不低于官方基准。"
],
[
"焊接夹具",
"焊接前锁死每根钢管三维位置的台架，防止焊后热变形把硬点拉歪。"
]
]
},
{
"stamp": "卷叁·轮胎志",
"numZh": "叁",
"questions": [
"为什么说“一切底盘设计始于轮胎”？",
"载荷敏感性如何导致“载荷转移越大，总抓地力越亏”？",
"怎么用 G-G 摩擦圆看懂车手在弯道里有没有踩满？"
],
"glossary": [
[
"侧偏角 (Slip Angle)",
"车轮朝向与实际滑动方向的夹角；轮胎必须有一点点侧滑扭曲才能产生过弯力。"
],
[
"载荷敏感性",
"压在轮胎上的重量翻倍，抓地力并不会翻倍，单轮效率反而下降（抓地力曲线向下弯曲）。"
],
[
"摩擦圆 (G-G 图)",
"把纵向加减速 G 值和横向过弯 G 值画在同一张圆图上，越贴近圆边缘越接近极限。"
],
[
"转向不足 / 过度",
"过弯前轮先没抓地力叫“推头”（转向不足），后轮先打滑叫“甩尾”（转向过度）。"
]
]
},
{
"stamp": "卷肆·悬架志",
"numZh": "肆",
"questions": [
"外倾角、前束、主销后倾角各自在解决什么问题？",
"侧倾中心和悬架偏频如何影响车身姿态和舒适/支撑？",
"轮跳转向（Bump Steer）和阿克曼转向有什么本质区别？"
],
"glossary": [
[
"双叉臂悬架",
"上下两根 A 形摆臂拉住轮边立柱，能精准控制轮胎在上下跳动时的贴地角度。"
],
[
"运动比 (MR)",
"弹簧压缩行程 ÷ 车轮上下跳动行程；注意算轮心刚度时要乘以运动比的平方 (MR²)。"
],
[
"偏频 (Ride Frequency)",
"衡量整车悬架“软硬”的核心指标（Hz），无空套 FSC 赛车常见 2.0–3.0 Hz。"
],
[
"阿克曼转向",
"过弯时内侧车轮转得比外侧更大，以匹配内外轮半径差，减少拖胎和低速阻力。"
]
]
},
{
"stamp": "卷伍·制动志",
"numZh": "伍",
"questions": [
"为什么急刹车瞬间的热功率比发动机马力还要恐怖？",
"静态前轴占 46%，急刹时前轴真实承重是多少？",
"为什么规则强制要求两套完全独立的液压回路？"
],
"glossary": [
[
"动态载荷转移",
"刹车时惯性把车身重量向前轴甩移，前轮变重抓地力暴涨、后轮变轻容易抱死甩尾。"
],
[
"平衡杆 (Balance Bar)",
"踏板箱里调节前后两个主缸分力比例的机械杠杆，让车手能在赛场微调刹车偏置。"
],
[
"制动偏置 (Bias)",
"前轮分走多少百分比的制动力；前偏过高推头，后偏过高进弯易甩尾。"
],
[
"BOTS (超行程开关)",
"制动失效或管路爆裂导致踏板踩到底时触发的安全开关（电车会直接切断高压）。"
]
]
},
{
"stamp": "卷陆·动力志",
"numZh": "陆",
"questions": [
"油车常用的 600cc 四缸和 450cc 单缸各自优缺点是什么？",
"为什么 20mm 限流阀让进气稳压腔设计格外关键？",
"散热水箱风扇测试时，为什么要统一基线工况？"
],
"glossary": [
[
"限流阀 (Restrictor)",
"规则强制加装在节气门后的咽喉孔（汽油机 20mm），限制最大进气量以控马力。"
],
[
"稳压腔 (Plenum)",
"限流阀后面的缓冲空气箱，用于消除吸气脉冲、让各缸更均匀地呼吸。"
],
[
"ECU 标定",
"根据转速和负荷调整喷油量与点火提前角，平衡动力输出、油温与耐久油耗。"
],
[
"干式油底壳",
"把机油抽到独立油箱里供油，避免过弯强侧向 G 值把机油甩偏导致发动机烧瓦。"
]
]
},
{
"stamp": "卷柒·传动志",
"numZh": "柒",
"questions": [
"主减速比选大还是选小？如何结合直线加速与耐久选型？",
"链传动布置时最容易漏掉哪两个干涉与张紧问题？",
"自由、托森、摩擦片式限滑差速器怎么选？"
],
"glossary": [
[
"主减速比",
"变速箱输出转速与车轮转速的比值，越大起步加速度越猛但极速越低。"
],
[
"限滑差速器 (LSD)",
"过弯允许左右轮有转速差的同时，防止内侧空转轮把全部动力泄走。"
],
[
"立柱 (Upright)",
"连接上下控制臂、转向拉杆、轮毂轴承和刹车卡钳的轮边核心受力铝件。"
],
[
"簧下质量",
"悬架弹簧以外（轮辋、轮胎、立柱、刹车盘等）的重量；越轻轮胎越容易紧贴颠簸路面。"
]
]
},
{
"stamp": "卷捌·电控志",
"numZh": "捌",
"questions": [
"预算只有几百块，车队该优先采集哪几个最值钱的数据？",
"为什么所有传感器线束都要把供电、地线和采样率写进字典？",
"仪表盘上该常显什么，什么才值得用红色报警灯？"
],
"glossary": [
[
"CAN 总线",
"车上各控制器用两根差分线高速“群聊”的工业通信协议，抗干扰能力强。"
],
[
"数采 (DAQ)",
"按固定采样率（如 100 Hz）记录车速、油门、轮速、胎温与 G 值的黑匣子系统。"
],
[
"通道字典",
"统一规定每个数据字段的名字、单位、量程、采样率和标定公式的说明书。"
],
[
"共地干扰",
"大电流负载和微弱传感器共用同一段地线回路，导致电压读数随开风扇/喇叭漂移。"
]
]
},
{
"stamp": "卷玖·空动志",
"numZh": "玖",
"questions": [
"FSAE 弯速只有 40–80 km/h，装尾翼真的能让圈速变快吗？",
"为什么第一年空动组应该先管散热器风道再画大尾翼？",
"看 CFD 云图时，怎么判断仿真结果靠不靠谱？"
],
"glossary": [
[
"下压力 (Downforce)",
"气流穿过翼面和扩散器产生的向下压紧力，等于“不增加惯性的额外体重”。"
],
[
"升阻比 (L/D)",
"下压力 ÷ 空气阻力，衡量空套效率的核心分数；越高说明同样下压力拖慢得越少。"
],
[
"Cl·A / Cd·A",
"系数乘参考面积的积，跨车队对比下压力和阻力时最不容易踩“面积定义不同”的坑。"
],
[
"失速 (Stall)",
"翼片迎角太大导致气流从背面脱离成乱流，下压力骤降且阻力暴增。"
]
]
},
{
"stamp": "卷拾·试车志",
"numZh": "拾",
"questions": [
"为什么下地测试前必须先写好“假设与中止条件表”？",
"八字绕环和耐久测试分别应该怎么切片看数据？",
"如何把车手的口述感受翻译成工程师能改的参数？"
],
"glossary": [
[
"八字绕环 (Skidpad)",
"动态项目之一，在两个相切的定圆上分别跑两圈，专门检验极限横向抓地力与平衡。"
],
[
"稳定圈 / 过渡圈",
"数据分析时必须剔除进出弯加速减速段，只对比半径与速度稳定的圈次。"
],
[
"耐久赛 (Endurance)",
"总分权重最高的动态赛项，考验车辆散热、紧固件防松、续航与可靠性。"
],
[
"设计答辩",
"向企业总工出身的裁判解释“为什么这么选、做过什么权衡、有没有实测验证”。"
]
]
}
];
const guides = [
['整车设计','Vehicle layout','把车手、轮胎和动力总成放进同一套坐标系。用质量清单判断布置是否可行，再把安装点发给各组。','总布置 轴距 轮距 人机 配重 质心 重心',
['1.1','从基准面开始','确定轮心、地面和整车中心面，约定坐标原点、正方向和车高状态。各组输出同一版本的装配包络，先叠合，再检查碰撞。'],
['1.4.2','先算一遍轴荷','表 1-2 可以用来拆分部件。另列车手、油液、紧固件和线束，逐项记录质量、质心位置及称量状态。用四轮秤的前后轴读数核对加权结果。'],
['1.5','把人机布置做成样架','让不同身材的车手带着头盔坐进可调样架，确认踏板全行程、打满方向时的腿部空间和视野。把干涉位置标回总布置图。']],
['车架结构','Chassis','从空间线框到焊接夹具，沿悬架载荷的传递路径检查每一处节点。','车架设计 车架刚度 钢管 桁架 扭转刚度 有限元 FEA 焊接 单体壳',
['2.2.2','用中心线定义车架','先冻结前隔板、前环、主环与底面，再把悬架硬点投进线框。检查多根管的中心线能否交在同一节点，偏置连接要单独评估弯矩。'],
['2.3.3','让仿真和台架对得上','固定同一组基准点，另一端施加等大反向的竖直力。用两端截面的相对转角算刚度。记录力臂、夹具柔度及角度单位，再比较不同方案的单位质量刚度。'],
['2.4','提前验证装夹顺序','在 CAD 里演练管件定位、焊枪接近和夹具退出。为焊前、点固后和脱胎后三次测量保留同一套定位基准，区分定位误差和焊接变形。']],
['赛车动力学','Vehicle dynamics','从轮胎受力入手，区分轮胎特性、载荷变化和转向响应。','轮胎 侧偏角 附着 转向不足 侧向加速度 载荷敏感性',
['3.1','对齐坐标和符号','画出车体坐标系与各轮坐标系，写明正转向、正横摆和正侧偏的方向。导入轮胎数据前用一组左转数据检验符号。'],
['3.2.2','按工况读轮胎曲线','对照图 3-13 标记三个方向的力。固定胎压、外倾角和温度窗口，按垂向载荷分组绘制侧向力随侧偏角的变化，分别比较初始斜率和峰值。'],
['3.3','用定圆数据解释转向','在半径相同的稳定路段，比较方向盘转角随横向加速度的变化。先排除转向传动比、路线偏差和传感器零点的影响，再讨论转向特性。']],
['悬架与转向','Suspension','把轮胎目标转成硬点坐标，用轮跳曲线和轮心刚度检查设计。','悬挂 双横臂 转向系统 弹簧 运动比 阿克曼 侧倾中心 悬架几何',
['4.3.2','追踪侧倾中心','在前视图延长上下控制臂得到瞬心，再连接轮胎接地点与瞬心。对左右两侧重复构图，跟踪交点在同向轮跳和侧倾中的迁移。'],
['4.4.2','用轮心刚度估算偏频','按式（4-6）使用同一侧的簧上质量和等效刚度。若只有弹簧刚度，先按运动比平方换算。摇臂几何变化时应在静态车高附近测局部运动比。'],
['4.6.4','区分轮跳转向和阿克曼','锁定齿条，扫过压缩和回弹行程，记录前束变化。再固定车高并移动齿条，绘制内外轮转角。两条曲线回答的是不同问题。']],
['制动系统','Braking','先估算动态轴荷，再核对从踏板到轮端的力和行程。','刹车 制动力分配 载荷转移 平衡杆 卡钳',
['5.2.2','画整车受力图','以含车手的质量、轴距、质心高度和静态配重为输入，按不同减速度计算前后轴垂向载荷。平路简化模型下，两轴之和应等于整车重力。'],
['5.3.2','分开计算两个回路','像图 5-4 那样画出杠杆与液压传递关系。按平衡杆分力分别核对主缸面积、管压、卡钳形式和有效摩擦半径，同时保留液量与踏板行程计算。'],
['5.3.4','给热负荷留一列','按车速平方差估计单次制动需要耗散的动能。再列出前后分摊、连续制动间隔、散热和材料温度范围，提交指导老师及车队安全负责人复核。']],
['发动机','Engine','把进排气、散热和台架标定放在同一张工况表里。','动力系统 冷却 水箱 进气 排气 ECU 发动机选型',
['6.1','按整车需求比较机型','将发动机连同进排气、冷却和附件一起称量。按赛道常用转速段对比扭矩曲线，并标注安装空间、供应和维护成本。'],
['6.4.2','把水路和风路分开检查','按图 6-23 追踪水泵、发动机和散热器的连接。记录散热器进出口温度、流量和环境温度，结合低速工况检查风道和风扇。'],
['6.8','用同一基线比较改动','建立转速与负荷的工况矩阵。保存环境条件、传感器标定和软件版本，每次只改变一个变量，并复测基线以识别热漂移。']],
['传动系统','Drivetrain','把发动机转速换成轮速，检查传动比、链传动与差速器的选择。','主减速比 齿比 车速 轮毂 轮边 链轮',
['7.2.1','从转速范围推算车速','列出初级减速比、挡位齿比和主减速比，确认没有重复计入。使用实测滚动周长绘制每挡转速与车速的关系，标注换挡后的转速落点。'],
['7.2.2','把链条放回总装','按可采购齿数和节距生成候选组合，检查中心距调整余量、链线对齐和防护空间。核对张紧装置在调整范围两端的可达性。'],
['7.3','对照左右轮速','按入弯、弯心和出弯划分数据，比较方向盘角度、油门与驱动轮速差。先检查内外轮路径差和轮胎半径，再判断差速器特性。']],
['电子系统','Electronics','让每个传感器信号都能追溯到量程、标定和时间戳。','电控 传感器 数据采集 数采 遥测 CAN 仪表',
['8.2','列出供电预算','按支路记录额定电压、持续电流、启动峰值及回流路径。把传感器参考地和大电流负载标在同一张图上，检查测量偏差来源。'],
['8.3','按驾驶任务安排显示','按车手需要作出的决定区分常显信息和异常提示。用数据回放检查阳光下的辨识度、报警优先级和信号断开时的表现。'],
['8.4','写一份通道字典','每个通道记录名称、单位、采样率、标定系数和时间基准。用已知输入检验数值，再做整段记录，检查丢帧、饱和和时钟漂移。']],
['空气动力学','Aerodynamics','同时比较下压力、阻力和前后分配，用一致的边界条件评估整车。','空动 空套 空气动力套件 风阻 前翼 尾翼 CFD 下压力 升阻比',
['9.2.1','先固定参考量','记录空气密度、相对风速、参考面积及升力正方向。对齐参考面积后再比较系数。若面积定义不同，可用系数与面积的乘积比较。'],
['9.3','把单件装到整车上','依次对比基准车、增加前翼、增加后翼和完整底板的工况。分别记录前后轴等效下压力，留意前轮尾流与扩散器入口的相互影响。'],
['9.4','检查 CFD 的可信度','统一地面运动、车轮旋转、车高和偏航角。比较多组网格下的力与力矩，检查收敛历史。将仿真变化趋势与实车测量对照。']],
['驾驶与测试','Track testing','把车手反馈和数据对齐，让下一次测试能回答明确的设计问题。','八字绕环 八字环绕 定圆 耐久 赛车驾驶理论 测试 调校',
['10.1','先设计记录表','写下本次要验证的假设、车辆配置、车手、场地和中止条件。统一圈号与数据文件命名，确保口述反馈能找到对应的数据段。'],
['10.2.2','分方向比较绕环','分别统计顺时针和逆时针稳定圈。记录实际路径半径、胎温、胎压与转角，结合计时估算平均侧向加速度，排除进出环的过渡段。'],
['10.2.4','耐久复盘看趋势','按圈叠加冷却液温度、圈时和车手反馈，标记换人及停车。区分持续升温与单次尖峰，形成下一轮验证清单。']]
];
const sources = [
['中国大学生方程式汽车大赛','赛事官网与公告。按报名组别查阅当季规则、勘误和技术文件。','https://www.formulastudent.cn/'],
['Formula Student Germany','2026 赛季规则 v1.1，适合对照不同赛事的条款。','https://www.formulastudent.de/fileadmin/user_upload/all/2026/rules/FS-Rules_2026_v1.1.pdf'],
['DesignJudges.com 裁判知识库','由资深 FSAE/FS 设计裁判撰写的免费工程科普站，含专门的 First Year Teams 新手栏目。','https://www.designjudges.com/articles'],
['OptimumG · 弹簧与减振器','阅读偏频与刚度的换算，留意不同文献的运动比定义。','https://optimumg.com/wp-content/uploads/2020/01/SpringsDampers_Tech_Tip_1.pdf'],
['NASA Glenn · 升力方程','核对空气密度、参考面积和速度对气动力的影响。','https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation-2/'],
['BITFSAE 北理工电车队开源组织','查看国内顶尖车队的新成员指引、Git 协作规范与电控/动力学分工架构。','https://github.com/BITFSAE/.github']
];
const articles = [
{
id: "art-01",
order: 1, score: 98, reason: "从能否完赛开始排优先级，第一次设计会上就能用。",
stamp: "精读·其一",
category: "全局入门",
level: "零基础",
readMin: 6,
title: "造车别先画图：整车设计的 10 大优先级",
subtitle: "裁判视角的三层决策金字塔，帮大一新生建立“先完赛、再变快、后好开”的工程直觉。",
audience: "刚入队、还没分专业组的新队员 & 新建车队队长",
verifiedDate: "2026-12-26",
sourceTitle: "Overall Vehicle Priorities",
sourceAuthor: "Chris Bachman · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/overall-vehicle-priorities",
linkedChapter: 1,
linkedTool: 0,
linkedPages: [["1.1", "赛车总体布置", 18], ["1.4.2", "质量参数", 32]],
tags: ["总布置", "规则", "零基础", "优先级"],
summary: "新手造车最容易陷入“哪个件帅先画哪个”。裁判给出铁律：一切设计决策必须按三层排序——先保【能完赛】（过车检 + 不坏车），再追【极限性能】（轮胎 μ / 质量 / 动力 / 下压力与阻力），最后打磨【车手发挥】（人机操作 / 平衡 / 稳定）。",
analogy: "就像跑马拉松：第一层是“穿对鞋别在起点被拦下、且能跑到终点”；第二层才是“练心肺提配速”；第三层是“步频稳不稳、好不好发力”。连鞋带都系错，买再贵的碳板也没用。",
takeaways: [
{
heading: "完赛是所有 0 分前面那个 1",
body: "原文把【通过车检】和【可靠性】放在最顶层 [1]。作者坦言自己学生时代既经历过耐久跑一半被黑旗罚下，也经历过没读透规则导致赛场连车都没点着——后者比退赛惨 100 倍。建议把读规则做成趣味活动（拆旧车检查、知识抢答），而不是闷头看 PDF。"
},
{
heading: "5 个决定物理上限的性能参数",
body: "能完赛后，影响圈速的核心只有 5 件事：轮胎摩擦系数 μ、整车质量、可用功率、下压力（Lift/Downforce）、空气阻力（Drag）[1]。每次开会争论“要不要换贵材料/加套件”，都必须回答：它到底让这 5 个数变好了多少？"
},
{
heading: "别忽略让车手敢踩油门的 3 个指标",
body: "车子纸面数据再猛，如果踏板/方向盘反馈诡异、过弯性格飘忽，车手根本不敢逼近极限。控制力与人机、前后平衡、操控稳定性决定车手能榨出赛车几成功力 [1]。"
},
{
heading: "把口号翻译成可测量的数字",
body: "不要写“我们的车要轻、要快”，而要写“整车含车手 ≤ 215 kg”“0–75 m ≤ 4.2 s”这类可验算的顶层指标，再向下拆给悬架、车架、动力各个小组 [1]。"
}
],
warnings: [
"千万别把时间全花在画炫酷外壳上：不读透规则导致死车检，返工成本是前期读规则时间的 100 倍。",
"质心高度、转动惯量、油耗等同样重要，但对新手来说先死磕这 10 项优先级最不容易迷失。"
]
},
{
id: "art-02",
order: 2, score: 94, reason: "把第一年的预算、人手和赛季目标放在一起考虑。",
stamp: "精读·其二",
category: "车队起步",
level: "零基础",
readMin: 5,
title: "从零起步：一支新队伍怎么活过第一年？",
subtitle: "没有现成老车、没有大额赞助时，如何靠 5–10 个核心人撑起一台能下地的方程式。",
audience: "新建车队创始成员、社团负责人、想了解车队运作的大一新生",
verifiedDate: "2026-12-26",
sourceTitle: "Starting A Formula SAE Team From Scratch",
sourceAuthor: "Justin Tussey · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/starting-a-formula-sae-team-from-scratch",
linkedChapter: 1,
linkedTool: 0,
linkedPages: [["1.1.1", "赛车总体布置思路", 18], ["1.5", "人机设计", 34]],
tags: ["团队协作", "新人", "项目管理", "零基础"],
summary: "新队第一年不需要 50 个挂名成员和天价设备，真正能把整台车敲出来的往往只有 5–10 个靠谱骨干。先把人聚齐、把校内免费资源（教室、商学院、校历）和本地加工圈跑通，比空想碳纤维更要紧。",
analogy: "创业第一年先做出能跑的“最简版原型车”，就像先摆出第一张能吃饱的小摊，拿到第一批回头客（半成品车体），第二年再去谈品牌赞助和装修升级。",
takeaways: [
{
heading: "5–10 个铁杆就能造完一整台车",
body: "原文强调把车队当成一个小型创业公司来管 [1]。人多不等于干活多，核心骨干稳定出席、按周推进，比招一大群只露一次面的成员高效得多。"
},
{
heading: "善用校内免费资源与跨学院抱团",
body: "不会写商业赞助计划书？直接去找本校商学院/经管院帮忙对接 [1]。学生活动中心的免费会议室、学校电子日历、院系公告栏都是零成本的招新与拉赞助阵地。"
},
{
heading: "第一批企业拉赞助的正确心态",
body: "第一年刚起步去拜访本地机加工厂和企业，大概率拿不到大钱——这完全正常！核心目的是“混个脸熟，进入对方雷达”。等一年后你手里有半台实打实的赛车照片再去二访，成交率会飙升 [1]。"
},
{
heading: "逢人就讲你的造车计划",
body: "别害羞，把你在做方程式这件事告诉指导老师、校友和本地赛车圈（汽车协会/卡丁车场），很多关键师傅、焊接资源或闲置配件都是顺着一句聊天介绍来的 [1]。"
}
],
warnings: [
"切忌第一年零经验就上全套碳纤维单体壳和复杂空套——按期完赛才是建立车队口碑的唯一捷径。",
"哪怕只有几百美元/几千元启动资金，也要把海报、纳新、财务台账做得像个正规团队。"
]
},
{
id: "art-03",
order: 3, score: 97, reason: "用直观的算例解释弯中抓地力，为悬架和制动打底。",
stamp: "精读·其三",
category: "轮胎与动力学",
level: "零基础",
readMin: 7,
title: "用初二数学看懂轮胎抓地力与底盘调校",
subtitle: "不背微积分公式，用一台 300kg 小车彻底搞懂摩擦圆、载荷敏感性和推头/甩尾。",
audience: "对车辆动力学发怵的新手、悬架/底盘组预备队员（强烈推荐首读）",
verifiedDate: "2026-12-26",
sourceTitle: "Reverse Engineering Tires",
sourceAuthor: "Skitter Yaeger · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/reverse-engineering-tires",
linkedChapter: 3,
linkedTool: 7,
linkedPages: [["3.2.1", "轮胎性能", 111], ["3.2.2", "轮胎动力学", 116]],
tags: ["轮胎", "载荷敏感性", "动力学", "调校", "零基础"],
summary: "所有轮胎模型严格讲都是错的，但有些非常有用。只要一个加速度计、车速信号和“初二数学”，就能估出轮胎抓地力和竖向载荷——而悬架调校的本质，就是通过【载荷敏感性】控制前轮还是后轮先达到抓地力天花板。",
analogy: "把 4 条轮胎想象成 4 个搬砖工：如果两个人各扛 150 kg，干活效率最高；如果把重量甩成一人扛 250 kg、一人只扛 50 kg，扛 250 kg 的那个会累趴降效，两人合力总不如平均扛的时候大！这就是轮胎的“载荷敏感性”。",
takeaways: [
{
heading: "G-G 摩擦圆：抓地力是固定预算",
body: "一条轮胎能提供的总抓地力近似是个固定圆盘 [1]。如果把 100% 抓地力拿去直线急刹或全油门，就没有多余力量用来转弯；反之亦然。把过弯横向 G 值（X 轴）和加减速纵向 G 值（Y 轴）画在一起，就能直观看到赛车有没有跑出性能包络（刹车极值点往往会凸出圆外，因为有空气阻力帮着减速）。"
},
{
heading: "载荷敏感性：压得越重，单位效率越低",
body: "压在轮胎上的重量越大，抓地力绝对值确实会涨，但“抓地力 ÷ 重量”（有效摩擦系数 μ）会越来越小，最后干脆涨不动 [1]。可在本站【工程计算 → 轮胎载荷敏感性交互图】里亲手拖滑块看损失了多少牛顿抓地力。"
},
{
heading: "两台 300 kg 赛车的神级算例",
body: "假设整车 300 kg、前后 50:50（每轴 150 kg）。过右弯时由于总载荷转移不变，外侧两轮总共变重到 250 kg，内侧两轮总共只剩 50 kg [1]。悬架改硬并不会减少“总的载荷转移”，它只会决定这股侧倾力矩由前轴多扛还是后轴多扛！"
},
{
heading: "底盘调校 4 句口诀（加硬哪一轴就会怎样）",
body: "给某一轴加硬弹簧、防倾杆、提高侧倾中心或加硬阻尼，永远会：① 增加该轴侧倾刚度；② 让该轴多扛一份侧倾载荷转移（总抓地力吃亏更多）；③ 帮另一轴少扛一份转移 [1]。所以前轴变硬 → 容易推头（转向不足）；后轴变硬 → 容易甩尾（转向过度）。"
}
],
warnings: [
"经典误区：“把防倾杆/悬架做硬就能减少载荷转移”——错！固定质心高度、轮距和弯道 G 值时，左右总转移量改不了，悬架只改变前后分配比例。",
"胎温、胎压、外倾角和橡胶配方也会显著影响最大抓地力，分析数据时要确保工况一致。"
]
},
{
id: "art-04",
order: 6, score: 89, reason: "学会用一张草图检查悬架运动，再决定哪些参数值得优化。",
stamp: "精读·其四",
category: "悬架与转向",
level: "低门槛",
readMin: 5,
title: "极简悬架运动学：新手别被玄学吓住",
subtitle: "Skitter 裁判写给第一年车队的实操忠告：先画不卡死的参数化草图，再谈精细优化。",
audience: "刚进悬架/转向组、被 KPI/RC/Bump Steer 名词绕晕的新人",
verifiedDate: "2026-12-26",
sourceTitle: "Simple Kinematic Philosophies",
sourceAuthor: "Skitter Yaeger · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/simple-kinematic-philosophies",
linkedChapter: 4,
linkedTool: 2,
linkedPages: [["4.2", "车轮定位参数", 145], ["4.3.2", "侧倾中心", 150]],
tags: ["悬架", "双叉臂", "运动学", "低门槛"],
summary: "如果你是全新的车队，直接在前视图描一套靠谱的 FSAE 双叉臂悬架，保证上下跳动和打满方向时不发生干涉卡死，其实就已经“够用”了！因为运动学在行程很短的赛车上影响往往比你想象得小。",
analogy: "学骑车不用先算清陀螺进动方程。先保证车链不掉、车把不卡住（不干涉），骑出去观察车子怎么歪（画参数化草图看变化），发现哪边别扭再调哪边。",
takeaways: [
{
heading: "写给全新车队的三句话定心丸",
body: "原文专门在开头标出 First Year Teams：新队先做到全行程不干涉、不别劲（no binding）就是巨大胜利 [1]。别一上来就在 Adams 里盲目跑几千次优化却忘了加工误差和装配旷量。"
},
{
heading: "用参数化草图“看见”悬架在干什么",
body: "刚入门悬架设计最好的练习不是背定义，而是去 CAD 里画一堆参数化二维/三维草图（最好把老车硬点先导进去）[1]。亲手拖动车轮上下跳动，看清楚前后轴在前束（Toe）、外倾角（Camber）、侧倾中心（RC）和运动比（MR）上的变化差异。"
},
{
heading: "“Any suspension will work if you don’t let it…”",
body: "赛车界著名格言：“只要你不让它动，任何悬架都能凑合用”[1]。这常出现在强空套车为了死守离地间隙、把悬架做得极硬的情况——但也提醒新手：如果悬架动作都在乱歪，不如先搞明白到底想要哪个运动量。"
},
{
heading: "迭代四步闭环",
body: "看懂现有悬架在做什么 → 找到真正拖后腿的毛病 → 只修那个问题 → 下一代车再重复这个循环 [1]。"
}
],
warnings: [
"切记区分两个完全不同的问题：锁定齿条看轮跳时的前束变化叫【轮跳转向】，固定车高打方向看内外轮转角差叫【阿克曼转向】。",
"运动学只是理想几何，别忽略摇臂支架刚度与球头旷量——1mm 的弹性变形就可能毁掉你精心算出的曲线。"
]
},
{
id: "art-05",
order: 4, score: 95, reason: "先分清强度和刚度，才能给轻量化方案选对验证方法。",
stamp: "精读·其五",
category: "车架与结构",
level: "零基础",
readMin: 6,
title: "怎么造出又强、又刚、又轻的结构件？",
subtitle: "纠偏小白第一大通病：别刚有个想法就开 SolidWorks 画图跑 FEA！",
audience: "车架组、立柱/摇臂/踏板箱等所有结构件设计新人",
verifiedDate: "2026-12-26",
sourceTitle: "Design Of Strong, Stiff, And Light Structures And Joints",
sourceAuthor: "Chris Bachman · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/strong-stiff-light-structures",
linkedChapter: 2,
linkedTool: 1,
linkedPages: [["2.2.4", "车架结构设计", 65], ["2.3.2", "车架强度仿真分析", 76]],
tags: ["车架", "结构设计", "轻量化", "FEA", "零基础"],
summary: "阻挡车队实现性能目标的最大障碍永远是可靠性。新手最常犯的错误是“脑子刚冒出第一个想法，就打开建模软件画实体跑仿真”，结果在细节修改阶段多花十倍时间，还错过更好的构型。",
analogy: "盖房子不能一上来就刷墙贴瓷砖（跑网格优化）。必须先问“承重多少、住几个人”（定指标），画三四张草图比选（多方案），算出钢筋怎么走力最顺（传力路径），最后再盖起来拿沙袋压一压（台架验证）。",
takeaways: [
{
heading: "Phase 1：先写可测量的指标，再碰鼠标",
body: "先做背景调研和简单手算（back-of-the-envelope calculations），把模糊愿望拆成可测量的数字目标 [1]。例如“这根悬架耳片要扛多大拉压剪、允许变形多少毫米、重量上限多少克”。"
},
{
heading: "Phase 2：多方案脑暴 + 权衡矩阵（Trade Study）",
body: "强迫自己至少画出 3 个不同方案，列出各自优缺点，用量化打分表（决策矩阵）选出最优解 [1]。这一页不仅能防自己拍脑袋，也是设计答辩里裁判最爱看的加分项！"
},
{
heading: "Phase 3：三维建模、仿真与快速打样",
body: "把【手算理论 + 电脑仿真（FEA）+ 实物测试】三者结合起来 [1]。不要只信彩色应力云图，先做低成本塑料/木头/简版样件验证装配和接近性。"
},
{
heading: "可靠性藏在接头与传力路径里",
body: "让力沿最直的拉压路径传递（三角形桁架），尽量少让杆件承受弯矩；每一个螺栓接头、耳片焊接处都要关注刚度和偏心加载。"
}
],
warnings: [
"千万别把 FEA 云图“全蓝/绿”当成设计完成——如果约束打错了、螺栓预紧力漏了、或者焊枪根本伸不进去，仿真再漂亮实车照样裂。"
]
},
{
id: "art-06",
order: 5, score: 87, reason: "接着比较钢管截面，知道减重时要向评委交代哪些取舍。",
stamp: "精读·其六",
category: "车架与结构",
level: "低门槛",
readMin: 5,
title: "轻量化车架入门：车检思维 vs 答辩思维",
subtitle: "用截面几何特性造更轻更刚的钢管车架，以及一个课本绝对不会教的实战真相。",
audience: "车架组队员、准备做 SES 结构等效表的负责人",
verifiedDate: "2026-12-26",
sourceTitle: "Engineering A Lighter Chassis, Part 1",
sourceAuthor: "Skitter Yaeger · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/engineering-a-lighter-chassis-part-1",
linkedChapter: 2,
linkedTool: 1,
linkedPages: [["2.1.4", "结构相关文件（SES或SRCF报告）", 62], ["2.3.3", "车架刚度仿真分析", 83]],
tags: ["车架", "SES", "车检", "答辩", "低门槛"],
summary: "面对【规则车检/SES】和【设计答辩】，你必须切换两种完全不同的大脑：答辩裁判喜欢听你大谈减重和刚度权衡；而 SES 审核员与车检官只看安全与合规——他们最讨厌看到刚刚卡在 100.1% 等效边缘的危险设计！",
analogy: "考驾照科目二（车检）你要稳稳停在框中间，留足安全余量让考官一眼判定通过；赛车场圈速赛（答辩）你才会去压着路肩极限切弯。",
takeaways: [
{
heading: "答辩是论文辩论，车检是安全清单",
body: "原文直言：裁判有上百支车队要审，时间极紧 [1]。设计你的车架和文档时，要把【一眼合规、方便检验】放在第一位，别让车检官拿放大镜猜你那根管到底是不是基准钢。"
},
{
heading: "等效强度千万别卡 100.1% 钢丝",
body: "只要你提交的 SES 计算等效强度刚刚高于 100%，审核员就会把你从头到脚严查一遍——因为只要发现一个小数点或单位填错，掉到 99.9% 你的车架就会被直接驳回、不准发车 [1]。"
},
{
heading: "从几何特性（截面惯性矩）理解轻量化",
body: "同样的钢材重量，薄壁大径管比实心小圆棒抗弯抗扭强得多。先用截面特性把主受力管件选对，再配合空间三角桁架布置，减重效率远比瞎挖减重孔高得多。"
}
],
warnings: [
"必须严格核对当年赛区官方规则的管径、壁厚与屈服强度要求——不同赛季和组别（油车/电车/中欧赛）条款可能有细微差异。"
]
},
{
id: "art-07",
order: 7, score: 94, reason: "从制动工况倒推设计标准，给踏板和液压选型找依据。",
stamp: "精读·其七",
category: "制动系统",
level: "零基础",
readMin: 6,
title: "制动其实比发动机更“暴力”：刹车设计准则",
subtitle: "为什么“照抄去年能刹住的老车”和“听车手说手感很好”是两个隐形陷阱？",
audience: "制动组新人、想理解刹车分配与安全冗余的队员",
verifiedDate: "2026-12-26",
sourceTitle: "Introduction To Brake System Criteria",
sourceAuthor: "Mike O'Neil · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/intro-brake-criteria",
linkedChapter: 5,
linkedTool: 3,
linkedPages: [["5.2.2", "计算过程", 177], ["5.3.2", "制动主缸", 181]],
tags: ["制动", "刹车", "载荷转移", "热负荷", "零基础"],
summary: "一台 FSAE 赛车 0–100 km/h 加速 3 秒大概需要 75 马力，但从 100–0 刹停只要 2.2 秒——瞬间转化为热量的功率超过 100 马力！制动才是全车功率最猛的系统，而且它不只是“停下来”，还决定进弯速度和四轮分配。",
analogy: "如果发动机是往水桶里注水的水管，刹车就是一下子拔掉桶底大塞子。而且刹车必须同时精准控制 4 个轮子的塞子，还要经得起一天几十趟测试不衰减。",
takeaways: [
{
heading: "刹车才是全车“最猛动力源”",
body: "原文用一组对比震撼所有新人：0–60 mph 3.0s（~75 hp）vs 60–0 mph 2.2s（>100 hp 动能转热能）[1]。在单圈里，比别人晚刹车往往能拉开比多 5 匹马力更夸张的速度差。"
},
{
heading: "为什么不能盲目照抄去年老车的刹车？",
body: "去年没出事不代表今年最合适！只要今年赛道布局变了、天气/温度变了、换了抓地力更强的轮胎或空套、或者换了新一批车手（油压传感器数据会暴露每个车手踩踏习惯差异巨大），原有刹车配比和散热就可能捉襟见肘 [1]。"
},
{
heading: "警惕车手“这刹车真棒！”的主观错觉",
body: "很多大学生平时开的是家用买菜车，第一次坐进极轻车身 + 高抓地热熔胎 + 五点式安全带的方程式，一脚刹车脸都往前飞，就会兴奋地说“太牛了！”。其实那可能只是车轻胎好的错觉，想真正摸清刹车极限必须靠油压数据与反复练车 [1]。"
},
{
heading: "别只算“能不能抱死”，还要算可控与耐造",
body: "设计目标必须同时覆盖：四轮动态比例匹配、踏板力可控易调节（平衡杆）、一整天测试不需大修、适应干湿地与不同身高腿力的车手。"
}
],
warnings: [
"静态前轴重量占比 ≠ 刹车管压占比！务必用本站【制动载荷转移计算器】先算出急刹时的动态前后轴载荷，再反推主缸与卡钳。"
]
},
{
id: "art-08",
order: 10, score: 93, reason: "算过下压力与阻力，再判断自己的车是否值得装翼。",
stamp: "精读·其八",
category: "空气动力学",
level: "零基础",
readMin: 5,
title: "新手车队到底该不该装尾翼？（空动真相）",
subtitle: "FSAE 弯道远比你以为的慢——什么时候装了大尾翼反而让车变慢？",
audience: "对前翼/尾翼/CFD 跃跃欲试的空动组新人 & 无空套车队决策者",
verifiedDate: "2026-12-26",
sourceTitle: "Adding Aero, Justifying Aero",
sourceAuthor: "Skitter Yaeger · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/adding-aero-justifying-aero",
linkedChapter: 9,
linkedTool: 6,
linkedPages: [["9.2.1", "下压力的产生", 307], ["9.3", "空气动力学套件", 312]],
tags: ["空气动力学", "尾翼", "CFD", "圈速", "零基础"],
summary: "绝大多数赛车空动教材来自高速赛道，而 FSAE 很多弯角速度只有 40–60 km/h 且偏航角极大。如果翼面积效率（Cl·A）不够高，加出来的重量和直道风阻带来的损失，可能比弯道多出来的那点下压力还亏！",
analogy: "就像背着一把大太阳伞去百米冲刺：风速低时它帮不了你压地抓地，反而一直拖着你的后腿，还白白沉了十几斤。",
takeaways: [
{
heading: "先算账再画翼：别说“装了感觉更快”",
body: "原文给出裁判最反感的回答：“装上翅膀后车好像变快了。”正确做法是先查规则尺寸上限、估算可达系数，再把弯道段和直道段拼起来算清楚——到底在刹车、弯心、出弯、直道各赚/亏了多少毫秒 [1]。可在本站【工程计算 → 空套下压力 vs 阻力权衡图】直观验证！"
},
{
heading: "第一年空动黄金法则：又简单、又便宜、又可调",
body: "第一年做空套，目标不是刷 CFD 云图有多漂亮，而是设计出：极其简单、极其便宜、制作极快、足够结实、能产生可感知下压力、而且方便调节迎角做对比测试的套件 [1]。"
},
{
heading: "不管装不装尾翼，水箱散热风道排第一",
body: "哪怕是不装空套的裸车，内部空气动力学（把足够风量顺畅送进散热器）也极其关键。别为了加侧箱挡风板把发动机搞过热，导致连测试里程都攒不够 [1]。"
},
{
heading: "第一年可以放心先放一放的“深水区”",
body: "精细翼型海选、极致气动效率、CFD 网格微调、前后翼复杂干扰、超轻碳纤铺层优化——这些都可以留到第二代、第三代迭代再啃 [1]。"
}
],
warnings: [
"别忘了检查悬架会不会被下压力压到底（触底）！需要提前评估是否加装限位缓冲块（bump rubbers）。",
"验证时要逐个拆装对比（无空套 → 仅前翼 → 加尾翼），在半径不同的定圆上分别测低速弯与高速弯。"
]
},
{
id: "art-09",
order: 11, score: 96, reason: "从手头的测量工具出发，为下一次试车列出数据清单。",
stamp: "精读·其九",
category: "电控与测试",
level: "零基础",
readMin: 5,
title: "没钱也能做数采：从秒表到“厨房温度计”",
subtitle: "别等攒够十万块买专业数采才测试，用最接地气的低成本工具拿数据说话。",
audience: "预算紧张的电控/数采/测试组新人",
verifiedDate: "2026-12-26",
sourceTitle: "Low-Cost Data Acquisition",
sourceAuthor: "Joey Penniman · DesignJudges.com",
sourceUrl: "https://www.designjudges.com/articles/low-cost-data-acquisition",
linkedChapter: 8,
linkedTool: 5,
linkedPages: [["8.4", "数据记录系统", 297], ["10.1", "车手训练", 332]],
tags: ["数采", "测试", "低成本", "电控", "零基础"],
summary: "提到数据采集，大家常以为非得上昂贵的无线遥测和进口记录仪。其实对年轻车队来说，最值钱的数据是【圈速】——从手机秒表、DIY 光电计时门，到测油温水温的电子厨房肉类温度计，零门槛就能启动科学测试！",
analogy: "减肥不需要先买一万块体脂仪，先每天早上上一次 30 块钱体重秤并记本子上，你就已经赢了只凭“感觉瘦了”的人。",
takeaways: [
{
heading: "圈速是永远的第一指标",
body: "所有改动最终都要回答同一个灵魂拷问：“它到底让车变快了吗？”对于定圆、直线加速这类短距离可重复测试，先拿秒表掐着；预算多几百块后，用自动门那种光电开关 + 触发计时器自己搭一套计时门，误差瞬间骤降 [1]。"
},
{
heading: "认真推荐：电子肉类温度计测液温",
body: "赛车最怕过热趴窝。原文直接支招：很多耐高温数字探针厨房温度计（meat thermometers）非常便宜，用来测散热液、机油或表面温度极其管用——“有厨房温度计数据，强过什么数据都没有！”[1]"
},
{
heading: "先跑通“记录 → 对比 → 改车”闭环",
body: "哪怕没有实时遥测，只要每次下地前统一圈号和笔记模板，把改了什么、胎压多少、天气如何、圈速变没变老实记下来，就已经具备了高级工程师的工作习惯。"
}
],
warnings: [
"买昂贵传感器前先问自己：这组数据采回来之后，有没有人负责看？能不能直接指导改一个具体参数？"
]
},
{
id: "art-10",
order: 13, score: 90, reason: "把前面做过的选择、计算和测试组织成能回答追问的证据。",
stamp: "精读·其十",
category: "答辩与车队",
level: "零基础",
readMin: 6,
title: "设计答辩怎么聊 + 国内顶级车队协作实景",
subtitle: "裁判在答辩桌上到底想听什么？顺带一窥北理工电车队的真实新人架构。",
audience: "准备参加设计答辩的全体队员 & 想了解国内头部车队规范的新人",
verifiedDate: "2026-12-26",
sourceTitle: "A Field Guide to the Design Event + BITFSAE Profile",
sourceAuthor: "Chris Warren · DesignJudges.com & BITFSAE (GitHub)",
sourceUrl: "https://www.designjudges.com/articles/a-field-guide-to-the-design-event",
linkedChapter: 10,
linkedTool: 0,
linkedPages: [["10.1.3", "FSAE实车练习", 333], ["10.2.4", "耐久比赛", 343]],
tags: ["答辩", "第一性原理", "车队架构", "Git协作", "零基础"],
summary: "设计答辩不是背 PPT 表演，裁判想和学生进行一场“基于第一性原理的工程师对话”。同时，国内头部车队（如北理工纯电动方程式 BITFSAE）的公开架构表明，规范的新人梯队和文档/代码协作才是长期出成绩的底座。",
analogy: "就像医生问诊而不是背书：裁判不在乎你画了多少页花哨图表，而在乎你能不能顺着“为什么”一路挖到物理本质（比如轮胎摩擦力或空气流量）。",
takeaways: [
{
heading: "设计报告就是你给裁判的第一印象",
body: "裁判在赛场走近你们的车之前，其实已经认真读过设计报告了 [1]。把最想重点展示的亮点提前写清，答辩一开始就主动引导裁判去看你们最扎实的工作。"
},
{
heading: "自检法宝：连问自己 5 个“为什么”",
body: "无论是轮胎接地点能产生的摩擦力，还是通过限流阀的空气质量流量，都要准备一路追问回到最底层的物理原理——别停在“因为去年车队这么做的”或“因为软件算出来是这样”[1]。"
},
{
heading: "别太死盯纸面小分，看懂等第标准",
body: "原文分享北美裁判内部归一化等级：A 档代表基础扎实、还有几处收尾细节；Finalist 代表深度与广度太强、初审时间不够聊，必须拉进决赛继续聊 [1]。"
},
{
heading: "对照国内实景：BITFSAE 新队员如何分层协作",
body: "参考北京理工大学纯电动方程式赛车队（BITFSAE）公开的 GitHub 组织主页 [2]：他们把新人单独划为 rookie（预备组），与 electrical（电控与硬件，再分主力/预备）、vehicle-dynamics（车辆动力学与整车控制）、operations（运营与信息化）隔离协作，并配套《新成员指南》《Git 日常协作对照表》，让每年铁打营盘流水的学生也能把 BMS、仪表、遥测资产稳稳传承下去。"
}
],
warnings: [
"答辩规则因赛区（FSC / FSG / FSUK / FSAE Michigan）而有差异，本文观点供思路参考，具体评分细则请对照当季中国赛官方文件。",
"附加参考出处：[2] 北京理工大学纯电动方程式赛车队开源组织主页 https://github.com/BITFSAE/.github（核验日 2026-12-26）。"
]
},
{
"id": "art-11",
"stamp": "精读·十一",
"order": 8,
"score": 96,
"level": "零基础",
"reason": "只改一个速度值，就能解释尾翼在慢弯和直道上的差别。",
"category": "空气动力学",
"readMin": 3,
"title": "速度翻倍，尾翼下压力会变成几倍？",
"subtitle": "从升力方程读懂动压，再把机翼的例子换成赛车尾翼。",
"audience": "第一次读空气动力学公式的队员",
"verifiedDate": "2026-12-26",
"sourceTitle": "Lift Equation",
"sourceAuthor": "NASA Glenn Research Center",
"sourceUrl": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation-2/",
"linkedChapter": 9,
"linkedTool": 6,
"linkedPages": [
[
"9.2.1",
"下压力的产生",
307
],
[
"9.3.2",
"后翼（Rear-Wing）",
316
]
],
"tags": [
"下压力",
"升力系数",
"动压"
],
"summary": "空气密度、参考面积和升力系数保持不变时，相对气流速度翻倍，下压力的大小变成四倍。",
"analogy": "骑车迎风时，把手掌稍微倾斜，便能感觉到手被托起或压下。车速和手掌角度都会改变这股力。",
"takeaways": [
{
"heading": "先算气流能给多少压力",
"body": "NASA 把 ρV²/2 称为动压 q。用 kg/m³ 表示空气密度 ρ，用 m/s 表示来流速度 V，算出的 q 以 Pa 表示。"
},
{
"heading": "再看翼面如何利用动压",
"body": "升力 L = Cₗ × q × A。形状、迎角和流动条件会影响 Cₗ，复杂外形通常需要实验确定。若把向上定为正，产生下压力的尾翼对应负升力。"
},
{
"heading": "赛车算例 · 只改变车速",
"body": "假设 ρ = 1.2 kg/m³、A = 0.5 m²、|Cₗ| = 1。36 km/h 即 10 m/s，动压是 60 Pa，下压力为 30 N。72 km/h 时，动压变为 240 Pa，下压力为 120 N。"
}
],
"warnings": [
"把 km/h 除以 3.6 再代入。",
"上面的数值是练习假设。改变车高、俯仰或迎角后，需要重新确认系数。"
]
},
{
"id": "art-12",
"stamp": "精读·十二",
"order": 9,
"score": 94,
"level": "零基础",
"reason": "学会检查参考面积，能避免在两份仿真报告之间选错方案。",
"category": "空气动力学",
"readMin": 3,
"title": "风阻系数小，赛车阻力就小吗？",
"subtitle": "用两份假想的风洞报告，找出只比较 Cd 容易漏掉的那一列。",
"audience": "刚接触 CFD 报告的车身组队员",
"verifiedDate": "2026-12-26",
"sourceTitle": "Drag Equation",
"sourceAuthor": "NASA Glenn Research Center",
"sourceUrl": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/",
"linkedChapter": 9,
"linkedTool": 6,
"linkedPages": [
[
"9.2.2",
"阻力的产生",
309
],
[
"9.4",
"CFD仿真",
323
]
],
"tags": [
"阻力",
"CdA",
"参考面积",
"CFD"
],
"summary": "在同一空气密度和来流速度下，应比较阻力系数与参考面积的乘积 CdA。",
"analogy": "同一笔房租，按两个人分和按三个人分，每个人写下的金额不同。要还原总额，还得知道分摊人数。",
"takeaways": [
{
"heading": "从测得的阻力反推系数",
"body": "NASA 给出的关系是 D = ρV² × Cd × A / 2。实验得到阻力 D 后，选定参考面积 A，才能把阻力换成无量纲的 Cd。"
},
{
"heading": "读报告先找面积定义",
"body": "迎风投影面积、翼面积和表面积都可能被用作参考。对同一测量结果，参考面积加倍，写出的 Cd 会减半，测到的力保持原值。"
},
{
"heading": "赛车算例 · 比较两套方案",
"body": "假设甲的 Cd 为 0.8，面积为 1.2 m²，乙的 Cd 为 0.9，面积为 1.0 m²。动压同为 200 Pa 时，甲的阻力是 192 N，乙为 180 N。此时乙的系数更大，阻力却更小。"
}
],
"warnings": [
"记录系数时附上面积数值、单位和定义。",
"比较整车和单个部件前，先统一测量对象及工况。"
]
},
{
"id": "art-13",
"stamp": "精读·十三",
"order": 12,
"score": 91,
"level": "低门槛",
"reason": "从传感器量程到单位换算，跟着一条数据通道检查测量误差。",
"category": "电控与测试",
"readMin": 3,
"title": "皮托管怎样把两路气压变成风速？",
"subtitle": "沿着探头、压差传感器和记录仪追踪一个信号，看看低速数据为什么容易漂。",
"audience": "准备第一次采集气流速度的电控与测试组队员",
"verifiedDate": "2026-12-26",
"sourceTitle": "Pitot – Static Tube – Speedometer",
"sourceAuthor": "NASA Glenn Research Center",
"sourceUrl": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/pitot-static-tube-speedometer/",
"linkedChapter": 8,
"linkedTool": 5,
"linkedPages": [
[
"8.4",
"数据记录系统",
297
],
[
"8.4.1",
"模数转换",
298
],
[
"9.2",
"空气动力学基本原理",
307
]
],
"tags": [
"皮托管",
"传感器",
"数采",
"动压"
],
"summary": "在适用的低速不可压缩流动中，迎风孔总压减去侧孔静压得到动压，结合空气密度就能估算探头处的来流速度。",
"analogy": "把两路压力接到一张薄膜两侧，哪边推得更用力，薄膜就往另一侧偏。传感器把这种差异变成可记录的信号。",
"takeaways": [
{
"heading": "辨认两个取压口",
"body": "NASA 的示意图里，正对来流的中心孔取总压，管身侧孔取静压。两组孔道各自接到差压传感器的一侧，二者的差值是 q。"
},
{
"heading": "赛车算例 · 先算出预期压差",
"body": "由 V = √(2q/ρ)，假设 ρ = 1.2 kg/m³，测得 60 Pa 对应 10 m/s。速度降到 5 m/s，压差只剩 15 Pa，同样的零点漂移会占据更大比例。"
},
{
"heading": "把异常读数追回到探头",
"body": "原文指出，软管夹扁、孔口堵塞或低速时压差太小都会影响测速。车队可先记录静止零点，再对照来流方向与管路连接逐项排查。"
}
],
"warnings": [
"压力用 Pa，密度用 kg/m³。负压差应先排查接管、零点和流向。",
"探头读到的是局部相对风速，受侧风及车身扰流影响，不能直接当作地速。"
]
}
];
const videos = [
{
"id": 11,
"bv": "BV1tf4y1F7RL",
"title": "车身空套组-空气动力学套件入门教程",
"uploader": "天印泠风车队",
"durationSec": 2898,
"durationText": "48:18",
"pubDate": "2022-01-21",
"views": 8801,
"likes": 170,
"favorites": 464,
"coins": 93,
"favRate": 0.05272128,
"chapter": 9,
"sectionId": "9.3",
"tags": [
"空套入门",
"翼型",
"Profili",
"空气动力学"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "从套件结构接到翼型选择和尾翼绘制，适合第一次画翼，旧版规则需另查。",
"scoreBreakdown": {
"density": 37,
"beginner": 24,
"practice": 19,
"community": 11
},
"qualityScore": 91,
"level": "零基础",
"tier": "S级·必看",
"overallRank": 1,
"chapterRank": 1
},
{
"id": 41,
"bv": "BV19BuC6BEHE",
"title": "FSC | 制动计算表格及说明",
"uploader": "爱凡TV",
"durationSec": 818,
"durationText": "13:38",
"pubDate": "2026-08-12",
"views": 605,
"likes": 19,
"favorites": 46,
"coins": 9,
"favRate": 0.07603306,
"chapter": 5,
"sectionId": "5.2.2",
"tags": [
"制动计算",
"液压",
"踏板",
"刹车"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "能沿着整车需求一路核对到卡钳、主缸和踏板，套表前先核实单位与本车输入。",
"scoreBreakdown": {
"density": 39,
"beginner": 22,
"practice": 20,
"community": 9
},
"qualityScore": 90,
"level": "低门槛",
"tier": "S级·必看",
"overallRank": 2,
"chapterRank": 1
},
{
"id": 31,
"bv": "BV1VH4y1P72u",
"title": "【小车队入门·CATIA基操】FASE赛车轮边总成二维装配图绘制",
"uploader": "-CC冲冲冲-",
"durationSec": 3971,
"durationText": "01:06:11",
"pubDate": "2024-04-29",
"views": 5799,
"likes": 126,
"favorites": 258,
"coins": 38,
"favRate": 0.04449043,
"chapter": 7,
"sectionId": "7.5",
"tags": [
"轮边制图",
"CATIA",
"装配"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "天印泠风的新手培训可跟画二维装配图，配合公差仍需对照本队轴承和轮毂复核。",
"scoreBreakdown": {
"density": 36,
"beginner": 21,
"practice": 20,
"community": 10
},
"qualityScore": 87,
"level": "低门槛",
"tier": "S级·必看",
"overallRank": 3,
"chapterRank": 1
},
{
"id": 19,
"bv": "BV1VqKw67ERR",
"title": "【干货】载荷转移（刚性）【开赛车的工程师】第三集",
"uploader": "飙狂男",
"durationSec": 2028,
"durationText": "33:48",
"pubDate": "2026-07-18",
"views": 38170,
"likes": 2078,
"favorites": 3353,
"coins": 744,
"favRate": 0.08784386,
"chapter": 3,
"sectionId": "3.1",
"tags": [
"载荷转移",
"车辆动力学",
"赛车"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "从刚性模型切入便于先画受力图，分析悬架弹性对分配的影响还要另学。",
"scoreBreakdown": {
"density": 36,
"beginner": 23,
"practice": 13,
"community": 15
},
"qualityScore": 87,
"level": "零基础",
"tier": "S级·必看",
"overallRank": 4,
"chapterRank": 1
},
{
"id": 18,
"bv": "BV1n7411A7Z6",
"title": "VI-grade_FSAE_轮胎数据分析和轮胎模型拟合",
"uploader": "VI-grade中国",
"durationSec": 9215,
"durationText": "02:33:35",
"pubDate": "2020-02-20",
"views": 6895,
"likes": 161,
"favorites": 390,
"coins": 116,
"favRate": 0.05656273,
"chapter": 3,
"sectionId": "3.2.2",
"tags": [
"轮胎拟合",
"VI-grade",
"MATLAB",
"轮胎"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "培训把轮胎数据分析接到模型拟合，演示数据只供练习，不能替代本车测试。",
"scoreBreakdown": {
"density": 39,
"beginner": 14,
"practice": 20,
"community": 12
},
"qualityScore": 85,
"level": "进阶",
"tier": "S级·必看",
"overallRank": 5,
"chapterRank": 2
},
{
"id": 50,
"bv": "BV1hwzZByEHf",
"title": "【01】FSCC莞翎车队关于桁架式钢管车架与座舱安全的规则讲解",
"uploader": "Hundred_rivers",
"durationSec": 3116,
"durationText": "51:56",
"pubDate": "2026-01-29",
"views": 1829,
"likes": 31,
"favorites": 77,
"coins": 20,
"favRate": 0.04209951,
"chapter": 2,
"sectionId": "2.2.2",
"tags": [
"桁架",
"座舱",
"车架",
"莞翎车队",
"FSCC"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "莞翎以 D02 串起钢管车架和座舱规则。先画出两道防滚环，再拿当季规则逐项核对净空。",
"scoreBreakdown": {
"density": 38,
"beginner": 22,
"practice": 17,
"community": 8
},
"qualityScore": 85,
"level": "低门槛",
"tier": "S级·必看",
"userPick": true,
"aid": 115976817344976,
"overallRank": 6,
"chapterRank": 1
},
{
"id": 33,
"bv": "BV1Mm411Q7HU",
"title": "Fury电气组2024全体培训第9课-华海VCU编程实操",
"uploader": "Bobb1y灬",
"durationSec": 4545,
"durationText": "01:15:45",
"pubDate": "2024-02-20",
"views": 8702,
"likes": 136,
"favorites": 220,
"coins": 90,
"favRate": 0.02528154,
"chapter": 8,
"sectionId": "8.1",
"tags": [
"VCU编程",
"Simulink",
"电控"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "从工具链接到图形化编程，适合第一次接触 VCU 的队员，换控制器后需重查接口。",
"scoreBreakdown": {
"density": 37,
"beginner": 21,
"practice": 20,
"community": 7
},
"qualityScore": 85,
"level": "低门槛",
"tier": "S级·必看",
"overallRank": 7,
"chapterRank": 1
},
{
"id": 1,
"bv": "BV1mV4y1o72n",
"title": "几何运动学设计方法-悬架设计系列OptimumG 第一集",
"uploader": "葉湘倫的秘密",
"durationSec": 1227,
"durationText": "20:27",
"pubDate": "2023-04-22",
"views": 6584,
"likes": 218,
"favorites": 618,
"coins": 55,
"favRate": 0.09386391,
"chapter": 4,
"sectionId": "4.3",
"tags": [
"悬架几何",
"OptimumG",
"运动学"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "适合对照自己的悬架设计步骤查漏，外文术语可先用原书几何章节预习。",
"scoreBreakdown": {
"density": 36,
"beginner": 18,
"practice": 18,
"community": 13
},
"qualityScore": 85,
"level": "低门槛",
"tier": "S级·必看",
"overallRank": 8,
"chapterRank": 1
},
{
"id": 12,
"bv": "BV1om6bB5Ea9",
"title": "【02】FSCC莞翎车队关于车架设计的前置人机工程设计",
"uploader": "Hundred_rivers",
"durationSec": 4264,
"durationText": "01:11:04",
"pubDate": "2026-02-01",
"views": 2296,
"likes": 39,
"favorites": 128,
"coins": 34,
"favRate": 0.05574913,
"chapter": 1,
"sectionId": "1.5",
"tags": [
"人机布置",
"车架",
"坐姿"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "用莞翎 D02 梳理画车架前的人机准备工作，车手尺寸要换成本队实测值。",
"scoreBreakdown": {
"density": 36,
"beginner": 21,
"practice": 18,
"community": 10
},
"qualityScore": 85,
"level": "低门槛",
"tier": "S级·必看",
"overallRank": 9,
"chapterRank": 1
},
{
"id": 13,
"bv": "BV157411a7Dc",
"title": "方程式赛车CATIA人机工程模拟",
"uploader": "弹弹弹性力学",
"durationSec": 364,
"durationText": "06:04",
"pubDate": "2020-02-07",
"views": 24715,
"likes": 388,
"favorites": 977,
"coins": 204,
"favRate": 0.03953065,
"chapter": 1,
"sectionId": "1.5.1",
"tags": [
"坐姿校核",
"CATIA",
"人机工程"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "六分钟就能聚焦视野和方向盘碰腿两个问题，数字人体还要用真人样架复核。",
"scoreBreakdown": {
"density": 33,
"beginner": 23,
"practice": 20,
"community": 9
},
"qualityScore": 85,
"level": "零基础",
"tier": "S级·必看",
"overallRank": 10,
"chapterRank": 2
},
{
"id": 21,
"bv": "BV1t7411e7Jr",
"title": "FSAE悬架设计培训（1）",
"uploader": "张杨北路落日废车",
"durationSec": 2347,
"durationText": "39:07",
"pubDate": "2020-01-22",
"views": 11987,
"likes": 336,
"favorites": 790,
"coins": 179,
"favRate": 0.06590473,
"chapter": 4,
"sectionId": "4.3",
"tags": [
"悬架设计",
"车队培训",
"硬点"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "作者明确面向新人，适合先搭悬架设计框架，具体硬点仍要按轮胎目标确定。",
"scoreBreakdown": {
"density": 33,
"beginner": 24,
"practice": 15,
"community": 13
},
"qualityScore": 85,
"level": "零基础",
"tier": "S级·必看",
"overallRank": 11,
"chapterRank": 2
},
{
"id": 49,
"bv": "BV1XTC8zwEfr",
"title": "40分钟速通方程式车架",
"uploader": "yang哥梦想笑了",
"durationSec": 2507,
"durationText": "41:47",
"pubDate": "2026-12-08",
"views": 1090,
"likes": 64,
"favorites": 108,
"coins": 32,
"favRate": 0.09908257,
"chapter": 2,
"sectionId": "2.2.1",
"tags": [
"车架思路",
"结构设计",
"入门"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "适合在画第一根管之前梳理设计方向，作者也说明具体技术细节需要另学。",
"scoreBreakdown": {
"density": 33,
"beginner": 24,
"practice": 13,
"community": 14
},
"qualityScore": 84,
"level": "零基础",
"tier": "S级·必看",
"overallRank": 12,
"chapterRank": 2
},
{
"id": 46,
"bv": "BV1ua4y1U73i",
"title": "FSAE 空套Starccm教程（MRF、水箱散热、前处理）",
"uploader": "_空手套白狼",
"durationSec": 6863,
"durationText": "01:54:23",
"pubDate": "2023-11-19",
"views": 5117,
"likes": 185,
"favorites": 439,
"coins": 42,
"favRate": 0.08579246,
"chapter": 6,
"sectionId": "6.4.2",
"tags": [
"水箱散热",
"STAR-CCM+",
"CFD"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "可把水箱散热放回整车流场看，课程也涉及 MRF 和前处理，需要预留较长时间。",
"scoreBreakdown": {
"density": 36,
"beginner": 14,
"practice": 19,
"community": 14
},
"qualityScore": 83,
"level": "进阶",
"tier": "A级·推荐",
"overallRank": 13,
"chapterRank": 1
},
{
"id": 54,
"bv": "BV12V411H7eL",
"title": "基于CATIA的FSC车架设计",
"uploader": "stovesam",
"durationSec": 3422,
"durationText": "57:02",
"pubDate": "2021-07-18",
"views": 11779,
"likes": 304,
"favorites": 732,
"coins": 203,
"favRate": 0.06214449,
"chapter": 2,
"sectionId": "2.4",
"tags": [
"CATIA",
"车架",
"建模"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "近一小时的 CATIA 车架设计专题。建议把模型转成定位基准图，再对照原书检查夹具空间。",
"scoreBreakdown": {
"density": 35,
"beginner": 16,
"practice": 19,
"community": 13
},
"qualityScore": 83,
"level": "进阶",
"tier": "A级·推荐",
"userPick": true,
"aid": 419230254,
"overallRank": 14,
"chapterRank": 3
},
{
"id": 47,
"bv": "BV144411D7SX",
"title": "DM ICEM CFD Fluent FSEC 中国大学生方程式 空套分析流程",
"uploader": "Cherry_Yuan圆",
"durationSec": 2963,
"durationText": "49:23",
"pubDate": "2019-08-14",
"views": 6853,
"likes": 97,
"favorites": 319,
"coins": 64,
"favRate": 0.04654896,
"chapter": 9,
"sectionId": "9.4",
"tags": [
"空套仿真",
"Fluent",
"CFD"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "适合顺着几何、网格和求解工具梳理流程，作者特别提醒湍流模型和边界参数不能照搬。",
"scoreBreakdown": {
"density": 35,
"beginner": 19,
"practice": 19,
"community": 9
},
"qualityScore": 82,
"level": "低门槛",
"tier": "A级·推荐",
"overallRank": 15,
"chapterRank": 2
},
{
"id": 17,
"bv": "BV1nod3BuENe",
"title": "[声音加强][人工校对字幕][转载]WUT-大学生方程式底盘设计",
"uploader": "天狼星李约素",
"durationSec": 1775,
"durationText": "29:35",
"pubDate": "2026-05-08",
"views": 3047,
"likes": 137,
"favorites": 280,
"coins": 19,
"favRate": 0.09189367,
"chapter": 2,
"sectionId": "2.2",
"tags": [
"底盘设计",
"车架",
"字幕"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "校对字幕和章节便于回看底盘设计讨论，做具体接头前还得补结构计算。",
"scoreBreakdown": {
"density": 33,
"beginner": 20,
"practice": 15,
"community": 14
},
"qualityScore": 82,
"level": "低门槛",
"tier": "A级·推荐",
"overallRank": 16,
"chapterRank": 4
},
{
"id": 29,
"bv": "BV1atz4B4E8q",
"title": "散热核心——汽车冷却系统基本结构与原理",
"uploader": "F_A_B_G",
"durationSec": 1622,
"durationText": "27:02",
"pubDate": "2026-01-26",
"views": 12145,
"likes": 401,
"favorites": 860,
"coins": 131,
"favRate": 0.07081103,
"chapter": 6,
"sectionId": "6.4.1",
"tags": [
"冷却原理",
"发动机",
"散热"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "手绘图适合理清冷却回路，记得看补充修正，示意图不能当成实车布管图。",
"scoreBreakdown": {
"density": 32,
"beginner": 24,
"practice": 12,
"community": 14
},
"qualityScore": 82,
"level": "零基础",
"tier": "A级·推荐",
"overallRank": 17,
"chapterRank": 2
},
{
"id": 23,
"bv": "BV1GG4y1a7u8",
"title": "ADAMS Car快速入门教程（第三讲下：悬架模型建模实例）",
"uploader": "小可爱的橙子_",
"durationSec": 4394,
"durationText": "01:13:14",
"pubDate": "2022-08-14",
"views": 28418,
"likes": 396,
"favorites": 526,
"coins": 311,
"favRate": 0.0185094,
"chapter": 4,
"sectionId": "4.5",
"tags": [
"悬架建模",
"Adams",
"仿真"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "初学者可跟着实例搭建悬架模型，第三讲下半节需要先熟悉软件界面。",
"scoreBreakdown": {
"density": 34,
"beginner": 21,
"practice": 19,
"community": 6
},
"qualityScore": 80,
"level": "低门槛",
"tier": "A级·推荐",
"overallRank": 18,
"chapterRank": 3
},
{
"id": 3,
"bv": "BV1NS4y1o7fM",
"title": "车架与总布置组-车架入门基础教程",
"uploader": "天印泠风车队",
"durationSec": 1933,
"durationText": "32:13",
"pubDate": "2022-01-21",
"views": 11004,
"likes": 132,
"favorites": 445,
"coins": 49,
"favRate": 0.04043984,
"chapter": 2,
"sectionId": "2.2",
"tags": [
"车架入门",
"CATIA",
"总布置"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "快捷键和三节规则导读适合入组第一周，旧赛季条款需对照当年规则复核。",
"scoreBreakdown": {
"density": 32,
"beginner": 24,
"practice": 15,
"community": 9
},
"qualityScore": 80,
"level": "零基础",
"tier": "A级·推荐",
"overallRank": 19,
"chapterRank": 5
},
{
"id": 32,
"bv": "BV1fJ411y7dN",
"title": "【中字 | 经典】汽车差速器原理 | 雪佛兰出品 | Around The Corner（1937）| 汽车原理系列",
"uploader": "F哥搬砖公司",
"durationSec": 571,
"durationText": "09:31",
"pubDate": "2019-12-11",
"views": 739795,
"likes": 30050,
"favorites": 40929,
"coins": 9670,
"favRate": 0.05532479,
"chapter": 7,
"sectionId": "7.3.1",
"tags": [
"差速原理",
"差速器",
"中字"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "从简单机构理解左右轮为何需要转速差，开放式原理不能代替限滑差速器选型。",
"scoreBreakdown": {
"density": 32,
"beginner": 25,
"practice": 9,
"community": 14
},
"qualityScore": 80,
"level": "零基础",
"tier": "A级·推荐",
"overallRank": 20,
"chapterRank": 2
},
{
"id": 8,
"bv": "BV19W411578p",
"title": "STAR CCM+ FSAE应用实例",
"uploader": "看大爷的老大门",
"durationSec": 10476,
"durationText": "02:54:36",
"pubDate": "2018-04-24",
"views": 34450,
"likes": 438,
"favorites": 1352,
"coins": 365,
"favRate": 0.03924528,
"chapter": 9,
"sectionId": "9.4",
"tags": [
"整车仿真",
"STAR-CCM+",
"CFD"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "多集前处理和求解演示便于跟做，课程较长且旧版界面可能与手头版本不同。",
"scoreBreakdown": {
"density": 37,
"beginner": 14,
"practice": 19,
"community": 9
},
"qualityScore": 79,
"level": "进阶",
"tier": "A级·推荐",
"overallRank": 21,
"chapterRank": 3
},
{
"id": 14,
"bv": "BV1EjSszGE7A",
"title": "【FSG Academy 2026｜02-02】隆德大学车队如何权衡换代风险与队员留任【中英双语】",
"uploader": "百渡sama",
"durationSec": 1443,
"durationText": "24:03",
"pubDate": "2026-12-24",
"views": 476,
"likes": 27,
"favorites": 17,
"coins": 7,
"favRate": 0.03571429,
"chapter": 1,
"sectionId": "1.1.1",
"tags": [
"整车决策",
"FSG",
"双语"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "03:54",
"editorNote": "适合带着换代成本和留队数据讨论方案取舍，隆德的组织经验要结合本队人手看。",
"scoreBreakdown": {
"density": 35,
"beginner": 23,
"practice": 14,
"community": 7
},
"qualityScore": 79,
"level": "零基础",
"tier": "A级·推荐",
"overallRank": 22,
"chapterRank": 3
},
{
"id": 52,
"bv": "BV1144y1W7i7",
"title": "从零开始画赛车01",
"uploader": "南昌大学梅老板",
"durationSec": 3237,
"durationText": "53:57",
"pubDate": "2022-01-18",
"views": 34820,
"likes": 496,
"favorites": 1032,
"coins": 317,
"favRate": 0.02963814,
"chapter": 2,
"sectionId": "2.2.1",
"tags": [
"车架",
"建模",
"总布置"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "适合带着轴距和车手位置两项输入练习画车。简介没有列出软件或步骤。",
"scoreBreakdown": {
"density": 32,
"beginner": 22,
"practice": 17,
"community": 8
},
"qualityScore": 79,
"level": "零基础",
"tier": "A级·推荐",
"userPick": true,
"aid": 978351644,
"overallRank": 23,
"chapterRank": 6
},
{
"id": 34,
"bv": "BV18A4m1L7h7",
"title": "Fury电气组2024全体培训第7课-BMS",
"uploader": "Bobb1y灬",
"durationSec": 3685,
"durationText": "01:01:25",
"pubDate": "2024-02-03",
"views": 7056,
"likes": 120,
"favorites": 84,
"coins": 88,
"favRate": 0.01190476,
"chapter": 8,
"sectionId": "8.2.3",
"tags": [
"电池管理",
"BMS",
"电控"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "从为什么需要 BMS 进入软硬件分工，实际保护阈值还要依电芯规格复核。",
"scoreBreakdown": {
"density": 36,
"beginner": 22,
"practice": 15,
"community": 5
},
"qualityScore": 78,
"level": "低门槛",
"tier": "A级·推荐",
"overallRank": 24,
"chapterRank": 2
},
{
"id": 51,
"bv": "BV1Pt411h7zv",
"title": "车架培训1-认识车架",
"uploader": "梧桐明明桑",
"durationSec": 955,
"durationText": "15:55",
"pubDate": "2019-01-21",
"views": 21308,
"likes": 383,
"favorites": 824,
"coins": 199,
"favRate": 0.03867092,
"chapter": 2,
"sectionId": "2.1",
"tags": [
"车架",
"入门",
"FSAE"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "不到 16 分钟的车架入门课。先认清各段管件，再读材料表，分清构件用途与选材。",
"scoreBreakdown": {
"density": 30,
"beginner": 25,
"practice": 12,
"community": 9
},
"qualityScore": 76,
"level": "零基础",
"tier": "A级·推荐",
"userPick": true,
"aid": 41331573,
"overallRank": 25,
"chapterRank": 7
},
{
"id": 43,
"bv": "BV1EjSszGEjG",
"title": "【FSG Academy 2026｜07-01】无人驾驶与电气车检：紧急制动、BSPD 和轮边电机互锁【中英双语】",
"uploader": "百渡sama",
"durationSec": 2635,
"durationText": "43:55",
"pubDate": "2026-12-24",
"views": 70,
"likes": 2,
"favorites": 2,
"coins": 2,
"favRate": 0.02857143,
"chapter": 5,
"sectionId": "5.1",
"tags": [
"制动车检",
"BSPD",
"FSG",
"双语"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "17:59",
"editorNote": "可按章节定位 BSPD 信号断开测试，德国赛现场经验要对照参赛组别和当季文件使用。",
"scoreBreakdown": {
"density": 37,
"beginner": 17,
"practice": 19,
"community": 2
},
"qualityScore": 75,
"level": "进阶",
"tier": "A级·推荐",
"overallRank": 26,
"chapterRank": 2
},
{
"id": 25,
"bv": "BV1wrFuzjE9P",
"title": "FSEC制动底板总成ansys分析",
"uploader": "苏格mf",
"durationSec": 902,
"durationText": "15:02",
"pubDate": "2026-02-02",
"views": 1218,
"likes": 23,
"favorites": 66,
"coins": 8,
"favRate": 0.05418719,
"chapter": 5,
"sectionId": "5.1",
"tags": [
"制动底板",
"ANSYS",
"有限元"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "实习培训素材可用来检查底板分析流程，约束和踏板载荷要按自己的总成重设。",
"scoreBreakdown": {
"density": 32,
"beginner": 16,
"practice": 19,
"community": 8
},
"qualityScore": 75,
"level": "进阶",
"tier": "A级·推荐",
"overallRank": 27,
"chapterRank": 3
},
{
"id": 28,
"bv": "BV1Tq4y1h7JJ",
"title": "大学生方程式赛车冷却散热分析3边界条件设置",
"uploader": "AA汽修-物流王师傅",
"durationSec": 1254,
"durationText": "20:54",
"pubDate": "2022-01-28",
"views": 6626,
"likes": 95,
"favorites": 147,
"coins": 75,
"favRate": 0.02218533,
"chapter": 6,
"sectionId": "6.4.2",
"tags": [
"散热边界",
"冷却",
"仿真"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "专看散热仿真的边界条件，系列第三讲适合已有模型的队员对照排查。",
"scoreBreakdown": {
"density": 34,
"beginner": 15,
"practice": 19,
"community": 6
},
"qualityScore": 74,
"level": "进阶",
"tier": "A级·推荐",
"overallRank": 28,
"chapterRank": 3
},
{
"id": 35,
"bv": "BV13V41197Xi",
"title": "Fury电气组2024全体培训第3课-预充电和AIR",
"uploader": "Bobb1y灬",
"durationSec": 1555,
"durationText": "25:55",
"pubDate": "2024-01-20",
"views": 8833,
"likes": 135,
"favorites": 88,
"coins": 78,
"favRate": 0.00996264,
"chapter": 8,
"sectionId": "8.2",
"tags": [
"预充电路",
"AIR",
"电控"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "适合在图纸上追踪预充和继电器信号，高压操作须由有资质人员按安全流程完成。",
"scoreBreakdown": {
"density": 35,
"beginner": 15,
"practice": 18,
"community": 5
},
"qualityScore": 73,
"level": "进阶",
"tier": "A级·推荐",
"overallRank": 29,
"chapterRank": 3
},
{
"id": 53,
"bv": "BV1NuyTzxEXe",
"title": "大学生方程式头枕支架设计分享",
"uploader": "yang哥梦想笑了",
"durationSec": 216,
"durationText": "03:36",
"pubDate": "2026-12-13",
"views": 428,
"likes": 25,
"favorites": 23,
"coins": 11,
"favRate": 0.05373832,
"chapter": 2,
"sectionId": "2.2.3",
"tags": [
"头枕",
"座舱",
"支架"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "三分多钟聚焦头枕支架。可对照座椅看连接位置，原帖无简介，强度和安装要求需另核。",
"scoreBreakdown": {
"density": 25,
"beginner": 20,
"practice": 15,
"community": 8
},
"qualityScore": 68,
"level": "低门槛",
"tier": "B级·拓展",
"userPick": true,
"aid": 117774881921312,
"overallRank": 30,
"chapterRank": 8
},
{
"id": 6,
"bv": "BV1jFAeeXEj6",
"title": "德累斯顿工业大学轮边减速器轮毂如何设计制造？| The Life of a Wheelhub 【FSAE】",
"uploader": "Yang5121",
"durationSec": 187,
"durationText": "03:07",
"pubDate": "2025-02-20",
"views": 25599,
"likes": 557,
"favorites": 574,
"coins": 45,
"favRate": 0.02242275,
"chapter": 7,
"sectionId": "7.5.2",
"tags": [
"轮毂制造",
"加工制造",
"轮边"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "从设计到上赛道的轮毂案例适合梳理工序，三分钟短片不宜用来确定加工公差。",
"scoreBreakdown": {
"density": 26,
"beginner": 17,
"practice": 16,
"community": 8
},
"qualityScore": 67,
"level": "低门槛",
"tier": "B级·拓展",
"overallRank": 31,
"chapterRank": 3
},
{
"id": 7,
"bv": "BV1YK4y1m7Pq",
"title": "车架的简易焊接夹具搭建",
"uploader": "-CC冲冲冲-",
"durationSec": 102,
"durationText": "01:42",
"pubDate": "2021-04-09",
"views": 4314,
"likes": 56,
"favorites": 56,
"coins": 19,
"favRate": 0.01298099,
"chapter": 2,
"sectionId": "2.4",
"tags": [
"焊接夹具",
"加工制造",
"焊接"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "简易夹具给第一次做定位的队员一个参照，仍要自己核算刚度和焊接变形。",
"scoreBreakdown": {
"density": 24,
"beginner": 21,
"practice": 15,
"community": 5
},
"qualityScore": 65,
"level": "零基础",
"tier": "B级·拓展",
"overallRank": 32,
"chapterRank": 9
},
{
"id": 30,
"bv": "BV1dJ411k7o8",
"title": "【中字】 NTNU车队 电动方程式 轮边设计",
"uploader": "Baja-骐骥车队",
"durationSec": 194,
"durationText": "03:14",
"pubDate": "2019-12-14",
"views": 14573,
"likes": 180,
"favorites": 529,
"coins": 35,
"favRate": 0.03630001,
"chapter": 7,
"sectionId": "7.5",
"tags": [
"电车轮边",
"轮边",
"中字"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "轮边设计有中文字幕和修改版，适合建立部件印象，短片未提供可直接套用的选型依据。",
"scoreBreakdown": {
"density": 24,
"beginner": 21,
"practice": 12,
"community": 8
},
"qualityScore": 65,
"level": "零基础",
"tier": "B级·拓展",
"overallRank": 33,
"chapterRank": 4
},
{
"id": 38,
"bv": "BV1gQ4y1M79o",
"title": "【FSC】“转向过度”甩出5秒11！？——八字绕环项目第一视角练习记录",
"uploader": "武汉理工大学WUT车队",
"durationSec": 233,
"durationText": "03:53",
"pubDate": "2020-04-02",
"views": 1898,
"likes": 29,
"favorites": 7,
"coins": 10,
"favRate": 0.00368809,
"chapter": 10,
"sectionId": "10.1.3",
"tags": [
"绕环练习",
"八字绕环",
"车载"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "武汉理工车队给出了练习场地和最佳成绩，适合观察修正动作，单圈表现不足以判断调校效果。",
"scoreBreakdown": {
"density": 24,
"beginner": 21,
"practice": 14,
"community": 4
},
"qualityScore": 63,
"level": "零基础",
"tier": "B级·拓展",
"overallRank": 34,
"chapterRank": 1
},
{
"id": 42,
"bv": "BV1JWmhYyEkq",
"title": "2024FSEC深圳技术大学耐久测试二车手车载——传奇铲桩王耐久赛车载",
"uploader": "锦喜Paul_Jason",
"durationSec": 1111,
"durationText": "18:31",
"pubDate": "2024-11-13",
"views": 1290,
"likes": 43,
"favorites": 15,
"coins": 22,
"favRate": 0.01162791,
"chapter": 10,
"sectionId": "10.2.4",
"tags": [
"耐久测试",
"车载",
"赛道"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "较长的二车手车载适合记录连续圈的路线变化，简介没有遥测，无法据此归因失误。",
"scoreBreakdown": {
"density": 24,
"beginner": 18,
"practice": 15,
"community": 5
},
"qualityScore": 62,
"level": "低门槛",
"tier": "B级·拓展",
"overallRank": 35,
"chapterRank": 2
},
{
"id": 37,
"bv": "BV1rz17YuEhb",
"title": "[FSEC 2024] 广东工业大学 E12 八字绕环车载",
"uploader": "臻电日记",
"durationSec": 338,
"durationText": "05:38",
"pubDate": "2024-10-28",
"views": 1079,
"likes": 53,
"favorites": 6,
"coins": 31,
"favRate": 0.0055607,
"chapter": 10,
"sectionId": "10.2.2",
"tags": [
"八字绕环",
"车载",
"广工"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "简介标明二车手第一轮的成绩，可练习分辨左右环的节奏，车载视角难以量出准确半径。",
"scoreBreakdown": {
"density": 23,
"beginner": 20,
"practice": 13,
"community": 6
},
"qualityScore": 62,
"level": "零基础",
"tier": "B级·拓展",
"overallRank": 36,
"chapterRank": 3
},
{
"id": 26,
"bv": "BV14g3g6iEeu",
"title": "赛车知识科普 | FSAE赛车制动系统讲解",
"uploader": "中北大学行知车队",
"durationSec": 157,
"durationText": "02:37",
"pubDate": "2026-07-28",
"views": 279,
"likes": 9,
"favorites": 4,
"coins": 2,
"favRate": 0.01433692,
"chapter": 5,
"sectionId": "5.2.1",
"tags": [
"制动入门",
"刹车",
"车队科普"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "两分多钟适合先认识车队制动系统，详细的主缸和踏板计算请接着看计算表。",
"scoreBreakdown": {
"density": 24,
"beginner": 24,
"practice": 10,
"community": 3
},
"qualityScore": 61,
"level": "零基础",
"tier": "B级·拓展",
"overallRank": 37,
"chapterRank": 4
},
{
"id": 4,
"bv": "BV1Cj411f7wk",
"title": "EESC-USP Formula SAE  大学生方程式 车载与遥测数据",
"uploader": "EMx月玄",
"durationSec": 87,
"durationText": "01:27",
"pubDate": "2020-02-23",
"views": 3348,
"likes": 48,
"favorites": 29,
"coins": 5,
"favRate": 0.00866189,
"chapter": 8,
"sectionId": "8.4",
"tags": [
"车载遥测",
"数采",
"车载"
],
"verified": true,
"verifiedDate": "2026-12-26",
"watchFrom": "",
"editorNote": "可以练习对齐车手动作与遥测变化，87 秒的车载片段无法交代传感器标定。",
"scoreBreakdown": {
"density": 20,
"beginner": 17,
"practice": 12,
"community": 4
},
"qualityScore": 53,
"level": "低门槛",
"tier": "B级·拓展",
"overallRank": 38,
"chapterRank": 4
}
];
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
['主环由整根钢管连续冷弯成形？','沿弯管查拼接痕迹，对照材料证明和弯制记录。','2.1'],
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
red: '从主环整根连续冷弯的要求查起。把前隔板、防滚环和侧防护的材料证明、尺寸及连接方式逐项填进 SES。',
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
['连续冷弯主环与保护笼已写入 SES？','核对弯管记录、材料证明与头盔净空。','2.1.4'],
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
const notices = {
rules: [
{
id: "rule-01",
tag: "红线",
urgency: "高危",
title: "车架主环/前环与 SES 等效强度",
meta: "第 2 章 · 车检必查",
summary: "钢管材质、外径、壁厚与斜撑交点必须严格合规；等效强度切忌卡在 100.1% 边缘。",
points: [
["壹 · 查什么", "主环（Main Hoop）、前环、前隔板及防侧撞结构的管材规格与三角化节点偏心量。"],
["贰 · 常见挂科", "自改管材但 SES 计算书漏改单位，或焊点偏置未做加强补强，导致现场返工甚至拒检。"],
["叁 · 自查动作", "先在本站阅读《精读·其六：车检思维 vs 答辩思维》，并预留足够安全余量方便裁判核验。"]
],
link: "#article/5",
linkText: "阅读车架合规精读 →"
},
{
id: "rule-02",
tag: "红线",
urgency: "高危",
title: "双独立液压制动与四轮抱死测试",
meta: "第 5 章 · 动态准入",
summary: "行车制动必须具备两套独立液压回路（任一失效仍能制动），且需在动态车检中一脚同时抱死四轮。",
points: [
["壹 · 查什么", "前/后双主缸独立油路、防爆钢喉管路保护、踏板行程限位及高位制动灯。"],
["贰 · 常见挂科", "制动踏板刚度不足或管路排空不彻底，踩到底仍无法同时抱死四轮；电车漏装/误调超行程开关（BOTS）。"],
["叁 · 自查动作", "先用《制动载荷转移计算器》估算急刹前后轴配重，核对主缸缸径与平衡杆分力。"]
],
link: "#calc/3",
linkText: "打开制动载荷转移计算器 →"
},
{
id: "rule-03",
tag: "红线",
urgency: "必查",
title: "5 秒安全逃生与人机模板",
meta: "第 1 章 · 安全第一",
summary: "车手穿戴全套装备后须在规定时间（如 5 秒）内独立离车，驾驶舱必须顺利通过官方检测模板。",
points: [
["壹 · 查什么", "座椅、安全带锚点角度、头部防滚区与方向盘快拆机构的顺畅度，以及车手视线覆盖。"],
["贰 · 常见挂科", "先画死车架再往里塞人，结果高个车手腿顶转向柱或头盔超出主环与前环连线。"],
["叁 · 自查动作", "总布阶段先做可调木样架实坐，提前在 1.5 节确认踏板全行程与转弯手臂干涉。"]
],
link: "#chapter/1",
linkText: "进入第 1 章总布置专题 →"
},
{
id: "rule-04",
tag: "红线",
urgency: "必查",
title: "进气限流阀（油车）与高压防护（电车）",
meta: "第 6/8 章 · 动力安全",
summary: "燃油车需合规安装限流阀且严防燃油泄漏；电动赛车需满足高压绝缘、IMD/BMS 监控与防火墙隔离。",
points: [
["壹 · 查什么", "油车：20mm 限流阀通止规检验、噪声测试上限与油路隔热；电车：绝缘监测、急停按钮与雨淋测试。"],
["贰 · 常见挂科", "为了追求峰值马力忽略噪声/排气管高温烘烤碳纤维车身，导致赛场拆改。"],
["叁 · 自查动作", "动工前先通读当年最新报名组别官方规则与所有勘误公告（ESF/SES）。"]
],
link: "#resources",
linkText: "查看赛事官网入口 →"
},
{
id: "rule-05",
tag: "红线",
urgency: "提醒",
title: "紧固件防松与开口销/防松螺母",
meta: "全车 · 静态复检",
summary: "悬架、转向、制动等关键安全连接严禁仅靠普通平垫圈硬拧，必须按规则做机械防松并留够露牙数。",
points: [
["壹 · 查什么", "球头、立柱螺栓、转向万向节及轮边螺母的防松措施（如尼龙锁紧螺母/开口销/保险丝）与螺纹啮合长度。"],
["贰 · 常见挂科", "买到过短螺栓，螺母只咬合 2 牙；或重复拆装已经失效的旧尼龙锁紧螺母。"],
["叁 · 自查动作", "在总装清单里给每个关键紧固件单列“防松方式 + 扭矩 + 露牙检查”三栏。"]
],
link: "#article/4",
linkText: "阅读结构与接头精读 →"
}
],
timeline: [
{
id: "tl-01",
tag: "阶段 01",
urgency: "第 1–2 周",
title: "规则研读与车队分工定岗",
meta: "招新期 · 决定全年不返工",
summary: "通读当季《中国大学生方程式汽车大赛规则》，完成新人摸底，冻结车队目标（完赛优先 / 提速升级）。",
points: [
["壹 · 核心交付", "全队规则考试或拆旧车检查清单、明确各组负责人与预备组（rookie）导师制。"],
["贰 · 避坑提示", "参考《精读·其一》与《精读·其二》，新队先保简洁可靠，别同时启动 5 个高风险新坑。"],
["叁 · 推荐阅读", "完成本站「新手入门 3 步路线」，把每人要看的原书章节划到个人名下。"]
],
link: "#articles",
linkText: "浏览新手精读文章库 →"
},
{
id: "tl-02",
tag: "阶段 02",
urgency: "第 1–2 月",
title: "概念设计与总布置硬点冻结",
meta: "设计期 · 牵一发而动全身",
summary: "先定轮胎和人机样架，再定悬架硬点、轴距/轮距、动力总成包络和质心目标。",
points: [
["壹 · 核心交付", "整车坐标系约定、质量与质心预算表、全车硬点表格（Hardpoints v1.0）。"],
["贰 · 避坑提示", "硬点一旦冻结，不要一边加工一边随意挪动控制臂安装点——否则夹具和半轴全报废。"],
["叁 · 推荐工具", "使用本站「静态轴荷与质心」「悬架偏频」「轮胎载荷敏感性」联合初算。"]
],
link: "#tools",
linkText: "打开工程计算台 →"
},
{
id: "tl-03",
tag: "阶段 03",
urgency: "第 3–5 月",
title: "详细设计、仿真与 SES 提交",
meta: "出图期 · 预留评审缓冲",
summary: "完成三维数模、干涉检查、有限元/CFD/运动学仿真、正式二维加工图与 SES 结构等效文件。",
points: [
["壹 · 核心交付", "多方案权衡记录（为设计答辩攒素材）、可加工图纸、采购 BOM 与紧固件清单。"],
["贰 · 避坑提示", "提前 2 周做内部设计评审，让非本组队员挑刺“这颗螺栓扳手伸不伸得进去”。"],
["叁 · 推荐阅读", "《精读·其五：又强又刚又轻》+《精读·其六：SES 与答辩双思维》。"]
],
link: "#chapter/2",
linkText: "进入车架结构专题 →"
},
{
id: "tl-04",
tag: "阶段 04",
urgency: "第 6–8 月",
title: "加工制造、夹具焊接与总装",
meta: "车间期 · 留出调试时间",
summary: "按“先骨骼（车架）→ 再四肢（悬架/轮边/转向/制动）→ 后心脏与线束”顺序装配落地。",
points: [
["壹 · 核心交付", "焊前/点固/脱胎三次测量记录、线束与管路标签化、第一次静态称重与四轮定位。"],
["贰 · 避坑提示", "宁可少装一对花哨空套，也要保证赛前至少提前 3–4 周让车子自己跑起来！"],
["叁 · 推荐视频", "查看视频课堂中“车架加工实录”“焊接夹具”“轮边装配演示”标签内容。"]
],
link: "#videos",
linkText: "查看视频课堂 →"
},
{
id: "tl-05",
tag: "阶段 05",
urgency: "赛前 1 月",
title: "下地测试、低成本数采与答辩演练",
meta: "冲刺期 · 找真问题不改大架构",
summary: "跑完定圆、加速、八字绕环和模拟耐久；记录数据并组织全真模拟车检与设计答辩。",
points: [
["壹 · 核心交付", "测试日志（配置/胎压/温度/圈速）、模拟设计答辩提问清单与备件箱打包。"],
["贰 · 避坑提示", "记住《精读·其九》：秒表 + 光电门 + 厨房温度计就能做出极高价值的测试对比。"],
["叁 · 推荐阅读", "《精读·其十：设计答辩怎么聊》。"]
],
link: "#article/9",
linkText: "阅读答辩指南 →"
}
],
perks: [
{
id: "pk-01",
tag: "资源",
urgency: "长期免费",
title: "DesignJudges.com 裁判科普库",
meta: "英文 · 含 First Year Teams 专栏",
summary: "由多位资深 FSAE/FS 裁判共同维护的免费图文站，本站首批 9 篇精读文章均已全文通读并提炼自此。",
points: [
["壹 · 适合谁", "想看原汁原味裁判思路、少踩低级设计坑的全体队员。"],
["贰 · 怎么用", "在本站先看中文精读抓核心，需要深入细节时点击文章底部原文链接对照图解。"],
["叁 · 核验说明", "2026-12-26 实测可访问，无付费墙。"]
],
link: "#articles",
linkText: "先看中文精读合集 →"
},
{
id: "pk-02",
tag: "资源",
urgency: "车队赞助",
title: "工程仿真与 CAD 学生车队正版支持",
meta: "CAD / FEA / CFD / 动力学",
summary: "多数主流工业软件（SolidWorks、CATIA、ANSYS、MATLAB/Simulink 等）常年面向注册方程式车队提供免费或赞助版授权。",
points: [
["壹 · 常见渠道", "以学校官方车队名义（带指导老师证明与往届照片）在各厂商“Academic / Student Formula Sponsorship”页申请。"],
["贰 · 注意事项", "不同年份赞助政策与名额会调整，建议队长在赛季初集中提交申请并留出审批周期。"],
["叁 · 新手建议", "软件只是工具，先用本队老队员最熟练的软件栈，避免每人装一套不同格式没法总装。"]
],
link: "#resources",
linkText: "前往资料中心 →"
},
{
id: "pk-03",
tag: "资源",
urgency: "开源参考",
title: "BITFSAE 北理工电车队开源组织",
meta: "GitHub · 中文工程协作范本",
summary: "公开了新队员指引、Git 协作规范和电控/车辆动力学分层架构，非常适合作为国内车队的工程管理抄作业模板。",
points: [
["壹 · 看点", "如何把新手预备组（rookie）和主力组权限分开，如何用 README 管理几十个固件与硬件仓库。"],
["贰 · 适合谁", "电控组、软件/数采组以及想提升车队传承效率的队长。"],
["叁 · 核验说明", "2026-12-26 实测公开可读，来源 github.com/BITFSAE/.github。"]
],
link: "#article/9",
linkText: "看精读·其十摘录 →"
},
{
id: "pk-04",
tag: "资源",
urgency: "经典 PDF",
title: "OptimumG 公开技术锦囊（Tech Tips）",
meta: "底盘 / 弹簧阻尼 / 定圆抓地力",
summary: "赛车工程培训机构 OptimumG 免费放出的多篇短篇技术 Tip，公式简明，特别适合配合悬架和动力学计算。",
points: [
["壹 · 推荐篇目", "Springs & Dampers Tech Tip 1（偏频与刚度换算）、Getting to Grips（定圆抓地力）。"],
["贰 · 避坑提示", "阅读时注意核对对方“运动比”定义是【弹簧/轮跳】还是【轮跳/弹簧】，两者互为倒数！"],
["叁 · 核验说明", "资料中心已内置直达链接。"]
],
link: "#resources",
linkText: "前往资料中心打开 →"
}
]
};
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
}],
[5,'制动盘热容与温升','disc-3','5.3.4',
[['整车质量','kg',300,1,3000,5,180,380],['制动初速','km/h',90,0,400,5,0,160],['单盘吸收占比','%',30,0,100,1,0,100],['单盘质量','kg',1,0.01,50,0.05,0.2,3],['材料比热容','J/(kg·K)',500,1,5000,10,300,1000]],
'Q = ½ m v² × 单盘吸收占比　ΔT = Q / (m盘 c)',
'单次刹停，车速换算为 m/s。占比指整车平动动能进入这一只盘的比例。忽略转动惯量与散热，均温估计不能代表摩擦面峰值。',
(m,v,p,d,c)=>{
const q=0.5*m*(v/3.6)**2*p/100;
return [['单盘吸热',q/1000,'kJ'],['单盘热容',d*c,'J/K'],['平均温升',q/(d*c),'℃']];
}]
];
function renderChartsSection() {
return `
  <section class="charts-stack" aria-label="工程权衡可视化">
    <div class="chart-card" id="chart-tire">
      <div class="chart-head">
        <div>
          <span class="mini-tag">INTERACTIVE CURVE · 01</span>
          <h3>轮胎载荷敏感性：为什么载荷转移越多越“亏”？</h3>
          <p>拖动滑块模拟单轴过弯时的左右载荷转移。因为抓地力曲线向下弯曲（斜率递减），外轮变重涨的抓地力，永远补不回内轮变轻丢的抓地力。</p>
        </div>
        <a class="chip-link" href="#article/2">配套精读·其三 →</a>
      </div>
      <div class="chart-body">
        <div class="chart-controls">
          <label class="slider-row">
            <span>整车总质量（含车手）</span>
            <strong id="ct-mass-val">300 kg</strong>
            <input type="range" id="ct-mass" min="200" max="360" step="10" value="300">
          </label>
          <label class="slider-row">
            <span>单轴横向载荷转移比例</span>
            <strong id="ct-xfer-val">67%</strong>
            <input type="range" id="ct-xfer" min="0" max="88" step="1" value="67">
          </label>
          <div class="chart-kpis" id="ct-kpis"></div>
        </div>
        <div class="chart-canvas" id="ct-svg-wrap"></div>
      </div>
    </div>

    <div class="chart-card" id="chart-aero">
      <div class="chart-head">
        <div>
          <span class="mini-tag">PARETO ENVELOPE · 02</span>
          <h3>空套速度权衡：多少 km/h 下压力才算“回本”？</h3>
          <p>下压力和阻力都随车速平方暴涨。把空套自重画成一条水平线，立刻看懂低速弯里为什么装了大尾翼反而可能拖慢车速。</p>
        </div>
        <a class="chip-link" href="#article/7">配套精读·其八 →</a>
      </div>
      <div class="chart-body">
        <div class="chart-controls">
          <label class="slider-row">
            <span>有效下压力面积 Cl·A</span>
            <strong id="ca-cla-val">2.4 m²</strong>
            <input type="range" id="ca-cla" min="0.5" max="4.5" step="0.1" value="2.4">
          </label>
          <label class="slider-row">
            <span>有效阻力面积 Cd·A</span>
            <strong id="ca-cda-val">1.1 m²</strong>
            <input type="range" id="ca-cda" min="0.4" max="2.0" step="0.05" value="1.1">
          </label>
          <label class="slider-row">
            <span>空套总增重（含支架）</span>
            <strong id="ca-wt-val">12 kg</strong>
            <input type="range" id="ca-wt" min="5" max="25" step="1" value="12">
          </label>
          <div class="chart-kpis" id="ca-kpis"></div>
        </div>
        <div class="chart-canvas" id="ca-svg-wrap"></div>
      </div>
    </div>
  </section>`;
}
const tireGrip = fz => Math.max(0, fz * (1.85 - 0.00028 * fz));
const aeroForce = (v, area) => 0.5 * 1.225 * (v / 3.6) ** 2 * area;
const aeroCrossSpeed = (weight, area) => Math.sqrt(weight / aeroForce(1, area));
function attachCharts() {
if (!$('#chart-tire')) return;
const updateTire = () => {
const m = Number($('#ct-mass').value);
const xfer = Number($('#ct-xfer').value) / 100;
$('#ct-mass-val').textContent = m + ' kg';
$('#ct-xfer-val').textContent = Math.round(xfer * 100) + '%';
const fy = tireGrip;
const axleFz = m * 9.81 * 0.5;
const f0 = axleFz * 0.5;
const dF = f0 * xfer;
const fIn = f0 - dF;
const fOut = f0 + dF;
const gIn = fy(fIn), gOut = fy(fOut), g0 = fy(f0);
const totalEqual = 2 * g0;
const totalNow = gIn + gOut;
const loss = totalEqual - totalNow;
const lossPct = totalEqual > 0 ? (loss / totalEqual * 100) : 0;
$('#ct-kpis').innerHTML = `
      <div class="ckpi"><span>内 / 外轮载荷</span><b>${Math.round(fIn / 9.81)} / ${Math.round(fOut / 9.81)} kg</b></div>
      <div class="ckpi"><span>理论总抓地力（转移后）</span><b>${Math.round(totalNow)} N</b></div>
      <div class="ckpi accent"><span>相比均载损失抓地力</span><b>−${Math.round(loss)} N（${lossPct.toFixed(1)}%）</b></div>
    `;
const W = 560, H = 260, pl = 52, pr = 20, pt = 20, pb = 38;
const maxFz = 2800, maxFy = 3100;
const sx = x => pl + (x / maxFz) * (W - pl - pr);
const sy = y => H - pb - (y / maxFy) * (H - pt - pb);
let curveD = '';
for (let x = 0; x <= maxFz; x += 40) {
curveD += (x === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(fy(x)).toFixed(1) + ' ';
}
const linD = `M${sx(0).toFixed(1)},${sy(0).toFixed(1)} L${sx(maxFz).toFixed(1)},${sy(maxFz * 1.85).toFixed(1)}`;
const avgY = (gIn + gOut) / 2;
const chordD = `M${sx(fIn).toFixed(1)},${sy(gIn).toFixed(1)} L${sx(fOut).toFixed(1)},${sy(gOut).toFixed(1)}`;
let grid = '';
for (let i = 0; i <= 4; i++) {
const yVal = i * 750;
const yy = sy(yVal);
grid += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="svg-grid"/>`;
grid += `<text x="${pl - 8}" y="${yy + 4}" text-anchor="end" class="svg-axis">${yVal}</text>`;
}
for (let i = 0; i <= 4; i++) {
const xVal = i * 700;
const xx = sx(xVal);
grid += `<text x="${xx}" y="${H - pb + 18}" text-anchor="middle" class="svg-axis">${xVal}</text>`;
}
$('#ct-svg-wrap').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="trade-svg" role="img" aria-label="轮胎载荷敏感性抓地力曲线">
        ${grid}
        <text x="${(pl + W - pr) / 2}" y="${H - 4}" text-anchor="middle" class="svg-label">单轮垂向载荷 Fz (N)</text>
        <text x="14" y="${(pt + H - pb) / 2}" text-anchor="middle" transform="rotate(-90 14 ${(pt + H - pb) / 2})" class="svg-label">侧向抓地力 Fy (N)</text>
        <clipPath id="ct-clip"><rect x="${pl}" y="${pt}" width="${W - pl - pr}" height="${H - pt - pb}"/></clipPath>
        <g clip-path="url(#ct-clip)">
          <path d="${linD}" class="svg-ref" stroke-dasharray="5 5"/>
          <path d="${curveD}" class="svg-curve"/>
          <path d="${chordD}" class="svg-chord"/>
          <line x1="${sx(f0)}" x2="${sx(f0)}" y1="${sy(avgY)}" y2="${sy(g0)}" class="svg-loss"/>
          <circle cx="${sx(fIn)}" cy="${sy(gIn)}" r="5.5" class="svg-dot-muted"/>
          <circle cx="${sx(fOut)}" cy="${sy(gOut)}" r="5.5" class="svg-dot-muted"/>
          <circle cx="${sx(f0)}" cy="${sy(g0)}" r="6" class="svg-dot-ideal"/>
          <circle cx="${sx(f0)}" cy="${sy(avgY)}" r="5.5" class="svg-dot-accent"/>
        </g>
        <text x="${pl + 8}" y="${pt + 14}" class="svg-legend">虚线：理想恒定 μ（无损失）</text>
        <text x="${sx(fOut) - 4}" y="${Math.max(pt + 28, sy(gOut) - 12)}" text-anchor="end" class="svg-note">外轮</text>
        <text x="${sx(fIn) - 2}" y="${Math.max(pt + 28, sy(gIn) - 12)}" text-anchor="middle" class="svg-note">内轮</text>
      </svg>`;
};
const updateAero = () => {
const cla = Number($('#ca-cla').value);
const cda = Number($('#ca-cda').value);
const wt = Number($('#ca-wt').value);
$('#ca-cla-val').textContent = cla.toFixed(1) + ' m²';
$('#ca-cda-val').textContent = cda.toFixed(2) + ' m²';
$('#ca-wt-val').textContent = wt + ' kg';
const wtN = wt * 9.81;
const df = v => aeroForce(v, cla);
const dr = v => aeroForce(v, cda);
const vCross = aeroCrossSpeed(wtN, cla);
const df80 = df(80), ld = cla / cda;
$('#ca-kpis').innerHTML = `
      <div class="ckpi"><span>升阻比效率 L/D</span><b>${ld.toFixed(2)}</b></div>
      <div class="ckpi"><span>80 km/h 下压力</span><b>${Math.round(df80)} N（${(df80 / 9.81).toFixed(1)} kg）</b></div>
      <div class="ckpi accent"><span>抵平自重最低车速</span><b>${vCross.toFixed(1)} km/h</b></div>
    `;
const W = 560, H = 260, pl = 52, pr = 20, pt = 20, pb = 38;
const vMin = 20, vMax = 120, maxY = 1800;
const sx = v => pl + ((v - vMin) / (vMax - vMin)) * (W - pl - pr);
const sy = y => H - pb - (Math.min(y, maxY) / maxY) * (H - pt - pb);
let dfD = '', drD = '';
for (let v = vMin; v <= vMax; v += 2) {
dfD += (v === vMin ? 'M' : 'L') + sx(v).toFixed(1) + ',' + sy(df(v)).toFixed(1) + ' ';
drD += (v === vMin ? 'M' : 'L') + sx(v).toFixed(1) + ',' + sy(dr(v)).toFixed(1) + ' ';
}
let grid = '';
for (let i = 0; i <= 4; i++) {
const yVal = i * 450;
const yy = sy(yVal);
grid += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="svg-grid"/>`;
grid += `<text x="${pl - 8}" y="${yy + 4}" text-anchor="end" class="svg-axis">${yVal}</text>`;
}
for (let v = 20; v <= 120; v += 20) {
grid += `<text x="${sx(v)}" y="${H - pb + 18}" text-anchor="middle" class="svg-axis">${v}</text>`;
}
const crossX = vCross >= vMin && vCross <= vMax ? sx(vCross) : -1;
$('#ca-svg-wrap').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="trade-svg" role="img" aria-label="空气动力学下压力与阻力速度曲线">
        <rect x="${sx(35)}" y="${pt}" width="${sx(65) - sx(35)}" height="${H - pt - pb}" class="svg-band"/>
        <text x="${(sx(35) + sx(65)) / 2}" y="${pt + 14}" text-anchor="middle" class="svg-band-label">FSAE 典型低速弯</text>
        ${grid}
        <text x="${(pl + W - pr) / 2}" y="${H - 4}" text-anchor="middle" class="svg-label">相对车速 (km/h)</text>
        <text x="14" y="${(pt + H - pb) / 2}" text-anchor="middle" transform="rotate(-90 14 ${(pt + H - pb) / 2})" class="svg-label">气动力 (N)</text>
        <line x1="${pl}" x2="${W - pr}" y1="${sy(wtN)}" y2="${sy(wtN)}" class="svg-ref" stroke-dasharray="6 4"/>
        <text x="${W - pr - 4}" y="${sy(wtN) - 6}" text-anchor="end" class="svg-note">空套自重 ${Math.round(wtN)} N</text>
        <path d="${dfD}" class="svg-curve"/>
        <path d="${drD}" class="svg-curve-alt"/>
        ${crossX > 0 ? `<circle cx="${crossX}" cy="${sy(wtN)}" r="6" class="svg-dot-accent"/><line x1="${crossX}" x2="${crossX}" y1="${sy(wtN)}" y2="${H - pb}" class="svg-loss" stroke-dasharray="3 3"/>` : ''}
        <text x="${pl + 8}" y="${pt + 32}" class="svg-legend">主线：下压力　｜　灰线：空气阻力</text>
      </svg>`;
};
$('#ct-mass').oninput = updateTire;
$('#ct-xfer').oninput = updateTire;
$('#ca-cla').oninput = updateAero;
$('#ca-cda').oninput = updateAero;
$('#ca-wt').oninput = updateAero;
updateTire();
updateAero();
}
const localBook = '';
let book = localBook;
function bindLocalPdfInput() {
const input = document.getElementById('pdfFile');
if (!input) return;
input.onchange = async e => {
const file = e.target.files[0];
const p = e.target.dataset.page;
e.target.value = '';
if (!file) return;
if (!(await file.slice(0, 5).text()).startsWith('%PDF-')) {
return toast('请选择有效的 PDF 文件');
}
if (book && book.startsWith('blob:')) URL.revokeObjectURL(book);
book = URL.createObjectURL(file);
const y = window.scrollY;
render();
window.scrollTo(0, y);
toast('本次已关联 ' + file.name);
if (p) window.open(book + '#page=' + p, '_blank', 'noopener');
};
}
function pdfLink(p) {
const label = 'PDF 第 ' + p + ' 页';
return book
? `<a target="_blank" rel="noopener noreferrer" href="${book}#page=${p}">${label} ${icon('arrow-up-right', 14)}</a>`
: `<button data-act="bind" data-page="${p}">${label} · 关联原书 ${icon('folder-open', 14)}</button>`;
}
function articleToMarkdown(art) {
const lines = [
`# ${art.title}`,
``,
`> ${art.subtitle}`,
``,
`- 适用对象：${art.audience}`,
`- 门槛：${art.level} · 预计阅读 ${art.readMin} 分钟`,
`- 核验日期：${art.verifiedDate}`,
`- 原文出处：[${art.sourceTitle}](${art.sourceUrl})（${art.sourceAuthor}）`,
``,
`## 01 一句话先说结论`,
art.summary,
``,
`> **大白话类比**：${art.analogy}`,
``,
`## 02 原文核心干货拆解`,
...art.takeaways.flatMap((t, idx) => [`### ${idx + 1}. ${t.heading}`, t.body, ``]),
`## 03 ⚠️ 新手高频踩坑与红线`,
...art.warnings.map(w => `- ${w}`),
``,
`## 04 配套原书章节`,
...art.linkedPages.map(([id, name, p]) => `- ${id} ${name}（PDF 第 ${p} 页）`),
``
];
return lines.join('\n');
}
async function copyTextSafe(text) {
try {
if (navigator.clipboard && window.isSecureContext) {
await navigator.clipboard.writeText(text);
return true;
}
} catch {}
const ta = document.createElement('textarea');
ta.value = text;
ta.style.position = 'fixed';
ta.style.opacity = '0';
document.body.appendChild(ta);
ta.select();
let ok = false;
try { ok = document.execCommand('copy'); } catch {}
ta.remove();
return ok;
}
const machLayers = {
L1: '工艺入门与选型', L2: 'DFM 可制造性与公差配合',
L3: '赛车材料、热处理与表面处理', L4: '外协报价、质检与车间安全'
};
function machiningGuide(order, layer, title, subtitle, parts, summary, rows, mistakes, checks, linkedChapter, refs) {
return {
id: 'm-' + String(order).padStart(2, '0'), order, layer, layerTitle: machLayers[layer],
title, subtitle, difficulty: ({L1:'零基础', L2:'进阶', L3:'进阶', L4:'低门槛'})[layer],
readMin: 2, fsaeParts: parts.split(' '), summary,
rules: rows.map(([metric,value,note]) => ({metric,value,note})),
pitfalls: mistakes.map(([bad,good]) => ({bad,good})), checklist: checks,
linkedChapter, sources: refs.split(' ').map(id => machiningSources[id])
};
}
const machiningGuides = [
machiningGuide(1,'L1','车、铣、钻，还是切割成形？','从毛坯到功能面的七条路径','轴套 吊耳 支架',
'先圈出决定装配的面，再安排毛坯工序。外轮廓和精孔通常值得分开报价。',[
['车削','工件旋转','轴套内外圆同装夹车出，利于控制跳动。小批用棒料，批量再算送料成本。'],
['铣削与钻孔','铣轮廓，钻底孔','铣刀扫出平面和型腔，钻头沿轴线进给。定位孔留量铰或镗，单独验位置。'],
['激光切割','热熔切缝','薄板多件套排快，检查挂渣、热影响区与孔口锥度。'],
['磨料水刀','高速射流冲蚀','厚板或怕热件可少一道热影响处理，慢切改善下缘拖尾，机时随之增加。'],
['线切割','电极丝放电蚀除','导电件窄缝与淬硬通槽可多次修切。内轮廓留穿丝孔，单件也要计穿丝时间。'],
['折弯','模具压弯板料','重复件分摊调模费。按实际板厚、模具和回弹试折，孔靠近弯线容易拉长。']],
[['按激光割孔直接配销','切割只做预孔，以折弯后的安装面定位精加工。'],['用线切割挖盲腔','改铣削或评估成形电火花，电极丝需贯穿工件。']],
['在图上区分下料边和配合面','确认批量、排样和二次装夹费','首件同时检查入口与出口'],1,'cnc hub'),
machiningGuide(2,'L1','六类赛车零件怎样排工序','从立柱到碳板的询价清单','立柱 摇臂 马鞍口 吊耳 防倾杆 花键轴 碳板',
'按载荷传递顺序列出孔、肩和贴合面，再决定哪里可以直接用下料精度。',[
['立柱 Upright','粗铣后精镗','以轮毂轴承孔和止推端面建立坐标，复核卡钳面偏置与球头孔位置。'],
['摇臂 Rocker','板坯切割再铣','同次定位完成支点与推杆孔，核对孔距和两侧垫片空间。'],
['车架管与 Tab','切管配鞍口，套排耳片','在管上刻方向线防镜像。试装看根部间隙，焊后复查双耳孔轴线。'],
['防倾杆与花键轴','车轴肩，专刀成齿','与供应商核对齿形、配对量规和热后磨削余量。扭转段避免突变。'],
['碳板 CNC','支承背板与封边','交有复材集尘能力的工位，首件检查出口分层，按铺层方向编号。']],
[['左右件只交一份模型','提交独立件号及装车方向图，明确镜像与非镜像特征。'],['用螺栓强拉歪耳片','先复测自由状态孔距，排查焊缩与工装偏移。']],
['标出轮心与车身方向','配套件随首件试装','让工厂分别报下料和精加工'],3,'cnc mat'),
machiningGuide(3,'L1','三轴翻面、分度与五轴联动','用刀具可达性决定轴数','立柱 摇臂 转向节',
'把每个加工面画成一根进刀箭头。方向少且有稳定定位面时，先询三轴翻面方案。',[
['三轴双面','两次定位','先铣平面和定位孔，再用软爪或销定位翻面。把高关联孔留在同一工序。'],
['3+2 分度','转到角度后锁定','斜孔、斜耳面可分度加工，减少夹具数量。仍需验证刀柄、主轴鼻端与夹具。'],
['五轴联动','切削中改变刀轴','深凹曲面若需连续避让或缩短悬伸，再比较联动程序、仿真和试切费。']],
[['看见斜孔就指定五轴','允许斜垫块或分度方案，要求提交基准转换和首件测量结果。'],['承诺翻面省一半','在同一数量、交期、检测条件下比较两份含夹具报价。']],
['画出刀杆与夹爪包络','标记翻面后的重复定位面','确认内凹区残料可以清根'],3,'hub cnc'),
machiningGuide(4,'L2','型腔圆角、深孔与薄壁','把刀具尺寸带进 CAD','摇臂 立柱 减重腔',
'先按腔深放大竖向内圆角，再检查配对件能否坐实。以下是常规询价起点，强度另算。',[
['竖向内角','建议 R ≥ 腔深 / 3','深 12 mm 可从 R4 开始。刀具半径应略小于设计 R，留出圆弧插补空间。'],
['孔与腔','钻深优先 ≤ 4D','D 为孔径。型腔深度先控制在宽度的 4 倍内，另核刀具有效刃长和排屑。'],
['薄壁','金属 ≥ 0.8 mm，塑料 ≥ 1.5 mm','高悬壁即使满足建议也会让刀，先粗后精、对称去料，松夹复测。'],
['底角与倒角','平底或 R0.5 / R1 mm','底角随刀尖，外缘去锐单列。定位肩检查对件倒角能否跨过根部圆角。']],
[['减重槽画尖内角','非承力区可评估清角槽，承力区先查应力集中。'],['只检查刀尖可达','建出刀柄和夹头模型，检查最深处的退刀路线。']],
['按最深截面测 R','核对底部残厚','复查松夹后的平面度'],3,'hub'),
machiningGuide(5,'L2','翻面装夹与孔系细节','从装夹草图检查沉头孔、螺纹和退刀槽','耳片 螺纹底孔 轮轴',
'在模型里同时放入毛坯、夹具、刀柄和最终紧固件。给装夹、切削、装配各做一次干涉检查。',[
['定位约束','3 点支承、2 点侧靠、1 点止挡','用于刚性棱柱件。翻面保留已加工基准，夹紧力对准支承点。'],
['沉头与沉孔','锥座和圆柱座分开画','按实购螺钉确认头径、角度或座深。留扳手外径和退出路径。'],
['盲螺纹','有效牙长与钻深分标','按螺距和切削或挤压丝锥查底孔表，给导入牙、切屑、钻尖留空间。'],
['轴肩退刀','先查配合件倒角','以刀尖圆弧和砂轮越程定槽形，核算槽底净截面及疲劳。']],
[['把钻尖深度当完整牙长','用最长螺栓和最薄垫片校核底部余隙。'],['两根紧圆销锁死孔距','一圆销一削边销释放重复约束，明确削边方向。']],
['翻面后仍能找正','沉头后剩余壁厚合格','用实际套筒演练拆卸'],2,'hub cnc'),
machiningGuide(6,'L2','H7 配合、轴承游隙与位置度','从极限尺寸推到工作状态','轴承座 轮毂 销轴',
'先用 ISO 286 对应公称直径段查上下偏差，再叠加温差、涂层和压装变形。孔径合格仍可能装偏。',[
['间隙区间','最小孔 − 最大轴 至 最大孔 − 最小轴','H7/g6 留隙，H7/h6 下限可为零。H7/k6、H7/m6 可能跨零，按尺寸段核实。'],
['轴承套圈','座孔 J7 / K7 / M7，轴 k5 / m5','仅作候选。判断载荷相对哪一圈旋转，查厂商载荷表，复核压装后的剩余游隙。'],
['GD&T','端面 A、轴线 B、定向面 C','用基本尺寸和位置度约束孔组。需同轴时明确公共轴线或相对基准轴的跳动要求，避免笼统写同轴。'],
['表面纹理','普通加工 Ra 3.2 μm 示例','密封、滑动和轴承座按配套件要求另定 Ra、纹向与测量条件，尺寸公差无法代替粗糙度。']],
[['所有轴承都压紧两圈','先识别浮动端的热伸长路径，再确认游隙等级。'],['卡尺量两个孔边就判位置度','用功能检具或按图建基准做三坐标评定。']],
['记录公称直径段和偏差单位','计算冷态和热态最坏间隙','复核压装力传递到被装套圈'],3,'iso bfit cnc'),
machiningGuide(7,'L2','交付一套工厂能验收的图纸','STEP 与 2D 图纸如何分工','外协图纸 立柱 安装板',
'模型描述形状，工程图约定功能和验收。把每个紧公差追溯到一个装配失效模式。',[
['版本','一件号、一版本','STEP 与 PDF 同名同版，写明单位、数量、左右件及冲突时的澄清流程。'],
['尺寸链','从装配基准标关键尺寸','用卡钳安装面到盘中心的允许偏差反算各环预算，参考尺寸避免重复约束。'],
['一般公差','写清适用标准与等级','非功能外形不统一标 ±0.02 mm。单列轴承孔、定位面、位置度和检验方法。'],
['技术条件','明确最终验收状态','材料牌号、供货状态、热处理、表面处理、遮蔽区、去毛刺与报告要求逐条签认。']],
[['旧图配新模型','撤回旧版并附变更云线，要求回签再开料。'],['把关键要求写在聊天里','同步到图纸或受控附件，随订单归档。']],
['重新导入 STEP 检查尺度','独立复算闭合尺寸链','逐项确认检具可达'],1,'hub cnc qc'),
machiningGuide(8,'L3','6061、7075 与 2024 怎么选','从失效模式筛铝材','立柱 摇臂 支架',
'先确认零件受刚度、疲劳还是屈服控制。换高强铝并不能按屈服强度比例减薄挠度受限的支架。',[
['6061-T6','通用机加和支架优先询价','易加工、供货广。焊接时单独评估热影响区软化，不能沿用母材 T6 强度。'],
['7075-T6','高载非焊接整体件','高强且可切削，熔焊有热裂和局部性能损失风险。优先整料或机械连接，检查短横向性能。'],
['2024','核对具体状态与防腐','铝铜系可用于疲劳敏感板件，关注孔边裂纹与腐蚀，常规熔焊需慎重。'],
['韧性筛选','同厚度、同取向比较','索取断裂韧性和疲劳数据，关注轧向、缺口与表面处理。屈服值无法排序裂纹扩展寿命。']],
[['按强度最高直接选材','把加工余量、原料尺寸和防腐一并称重报价。'],['焊后仍按 T6 验算','取得焊接工艺评定和接头数据后再放行。']],
['核验牌号、状态与炉批','标出板厚和轧向','复核孔边承压与疲劳'],3,'mat cnc'),
machiningGuide(9,'L3','4130 管架与吊耳的焊接准备','把焊缩留给工装验证','车架 马鞍口 吊耳 25CrMo4',
'4130 兼顾强度、管材加工与可焊性。实际结构先按当季规则核查材料和截面，再用同批试片验证接头。',[
['材质','4130 与 25CrMo4 逐项核对','近似牌号不可直接互换。核对化学成分、交货状态、壁厚偏差和证明文件。'],
['坡口','按接头和壁厚定','先修马鞍口贴合，清除油、锈与涂层。根部间隙、坡口及预热按批准的焊接工艺执行。'],
['热循环','先点固，再交替分段施焊','记录对角线及悬架点变化。正火涉及整体组织和尺寸变化，须由工艺人员评定，禁止局部凭颜色补热。']],
[['靠大焊缝填错口','返修切口并复核夹具，过多热输入会放大变形。'],['只在夹具上验收','完全冷却、松夹后复测，再按接头等级检查焊缝。']],
['核对管板材证和焊材批次','同厚度试片确认熔合','保存脱胎前后硬点坐标'],2,'steel'),
machiningGuide(10,'L3','半轴、花键与齿轮的热处理路线','分别定义心部韧性与表层耐磨性','45# 40Cr 42CrMo 销轴 Ti-6Al-4V',
'先区分疲劳断裂、齿面磨损与扭转屈服。把性能要求落实到取样位置、硬化层和热后尺寸。',[
['45# 与 40Cr','中碳钢与合金钢分开询价','普通销轴可先评估 45 钢。截面淬透性或耐磨要求提高时评估 40Cr 调质再表面淬火。'],
['42CrMo','半轴或高载花键候选','调质即淬火后高温回火。粗加工留磨量，复查花键根部圆角、直线度和热后裂纹。'],
['齿轮','渗碳与表淬分路线','渗碳优先另选匹配的低碳渗碳钢，约定有效层深与心部要求，避免直接套用中碳钢工艺。'],
['Ti-6Al-4V','按每克减重成本比较','把刀具消耗、抗咬合处理和检验费计入增量成本，再除以实际减重。先检查截面刚度。']],
[['只写淬火不写回火与验收','明确最终硬度范围、测试位置及变形限值。'],['把试棒强度写成半轴许用应力','按成品截面和循环载荷验证，并索取随炉报告。']],
['给热处理厂最终截面图','标注磨削余量和不可硬化区','热后复检跳动与齿形'],7,'cr gb ti'),
machiningGuide(11,'L3','阳极氧化后，H7 孔为什么装不进','把表面处理纳入尺寸链','轴承孔 立柱 紧固件 304',
'孔壁朝内生长，外圆朝外增大。先约定最终尺寸和遮蔽边界，再让处理厂给出实际单边增量。',[
['普通与硬质阳极氧化','外观防护与耐磨分选','硬质膜通常更厚，确认封闭、挂点、颜色和磨损要求。总膜厚不等于向外生长量。'],
['孔径预算','终孔径 = 预孔径 − 2g','g 为每侧净增厚。若两侧不同则分别扣除。H7 座孔可遮蔽或按试片结果预补偿，处理后测量。'],
['钢件','发黑、镀锌或钝化','发黑件配油防锈；镀锌复查螺纹与高强钢氢脆风险；304 钝化前去除游离铁污染。'],
['异种接触','隔离与排水','铝件接触碳板或不锈钢时检查绝缘垫、孔壁和紧固件旁路，避免积水形成电偶。']],
[['整件硬氧后强压轴承','隔离超差件，复核处理报告和孔径，评审返修后再装。'],['只标颜色','补充配合面、接地面及螺纹遮蔽图。']],
['注明处理后验收','留同批试片','复测孔径、接地连续性和装配面'],3,'cnc ss bfit'),
machiningGuide(12,'L4','读懂报价单的六个降本动作','把一次性费用和单件费用拆开','夹具 立柱 摇臂',
'同版图、同数量、同交期询价。先找成本最大的工序，任何减重槽或公差变更都要回到功能验证。',[
['单件成本','变动费 + 固定费 / 合格件数','变动费含毛坯、机时×费率、刀耗、表处理与检验。编程、夹具和首件按批分摊。'],
['① ② 毛坯与刀具','靠近库存规格，统一内圆角','减少切屑量和换刀次数，先核对夹持余量与应力集中。'],
['③ ④ 装夹与孔系','合并进刀方向，统一螺纹规格','减少找正和专刀，保留拆装空间、有效啮合和防松要求。'],
['⑤ ⑥ 检测与批量','仅功能面紧公差，同版合批','非配合面放宽前复核尺寸链。合并备件分摊调机费，先签首件再批产。']],
[['比较两家裸单价','补齐税运、材证、检验和返工条件后再排序。'],['删掉安全件检测降价','要求拆列检测工时，先消除重复装夹。']],
['列两档数量的含税总价','确认最低开机和表处理批费','冻结版次与交付清单'],1,'cnc hub'),
machiningGuide(13,'L4','IQC 来料检验与超差沟通','让下一位检验员能复现读数','千分尺 内径百分表 塞规 CMM',
'先核件号和材证，清洁、等温、校零后再测。关键配合和安全特性按批准的检验计划放行。',[
['外形与轴径','游标卡尺初筛，外径千分尺复核','检查校准有效期与测力。在两端和中部沿相互垂直方向测量，记录原始值。'],
['精密内孔','内径百分表对标准环规置零','沿轴向多个截面摆动找转折点，核对偏差正负。两点测量不能证明完整圆度。'],
['批量快检','光滑塞规与螺纹止通规分用','按相应规程判通止，禁止强拧。通止结果不能替代位置和垂直度。'],
['孔组位置','CMM 三坐标','图纸基准建系，记录装夹、测点与拟合方法。首件或换线优先复核，抽检异常隔离同批。']],
[['量到边界就取整放行','复核测量不确定度与判定规则，必要时换量具复测。'],['只说孔太小','发送“件号／版次／批号，图限与实测，量具及基准见附件，请确认隔离范围和返工方案”。']],
['拍照记录包装、批号与毛刺','保存量具编号和测量方向','偏差经设计与质量负责人签认'],3,'qc iso'),
machiningGuide(14,'L4','旋转机床开机前的安全红线','车床、铣床、台钻的停机边界','车床 铣床 台钻 铁屑钩',
'严禁戴手套操作车床、铣床、台钻。未培训授权、护罩失效、工件夹持不稳，任一项出现都不得开机。',[
['人员','护目镜、长发盘起、袖口收紧','摘下首饰、挂绳，按飞溅风险加面屏。旁观者退出切屑和甩出路径。'],
['夹持','卡盘扳手用完立即取下','手离开扳手前先从卡盘拔出。台钻薄板用夹具固定，确认工件、刀具和防护装置。'],
['清屑','完全停转后用铁屑钩或刷子','不得徒手拉长屑、用气流吹向人员或在旋转中测量。清堵和维修由授权人员隔离能源。'],
['异常','立即停机并通知指导教师','提前确认急停、报警电话、洗眼设施和急救箱位置。遇卷入立即急停呼救，勿擅自反转。']],
[['戴防割手套靠近旋转件','手套可能被卷入，清屑也先停机并使用工具。'],['异响时伸手扶料','退开危险区并停机，查明原因后由指导人员批准重启。']],
['确认已获该机床授权','检查扳手、夹具和护罩','说出急停位置和车间求救流程'],2,'shop'),
machiningGuide(15,'L4','焊接工装与脱胎复测','从卷贰硬点坐标回到基准平板','定位销 车架 双耳支座',
'工装既要能定位，也要允许焊后取件。先用空夹具复测基准，再比较点固、焊后和脱胎三组坐标。',[
['建系','基准平板、中心线、前后站位','按整车坐标标出左右和高度零位，检查平板与支座，定位销可拆且避开焊枪。'],
['点固','先主结构，再配成对吊耳','用间隔套保持耳距，模拟焊枪和拔销路径。点固后复核轴距方向与对角线。'],
['脱胎','冷却后逐步卸载','按批准工艺焊接并记录顺序。松夹后用同一坐标系测硬点，区分夹具偏差和回弹。'],
['偏移量','自由状态坐标 − 目标坐标','分别记录 X、Y、Z 带符号差值，再用实际杆端和垫片验证全行程。']],
[['两条对角线相等就放行','继续检查高度、孔轴方向和左右硬点，一对长度无法反映空间扭曲。'],['用夹紧力把管子拉到位','先修配鞍口，避免松夹后弹回。']],
['校验空工装与基准销','点固后复测再满焊','归档自由状态测量表与装车结果'],2,'steel qc')
];
const machTables = [
{title:'材料与工艺', refs:['mat','steel','cr','gb','ss','ti'],
note:'典型参考值，实测以材料证书为准。铝与 POM 为材料族密度及供应商强度分档，非指定状态保证值。两种调质钢按 25 mm 试样列下限。不可用作设计许用值。',
columns:['材料','密度 g/cm³','屈服 MPa','焊接性','典型零件','注意红线'], rows:[
['6061-T6','2.65–2.80','200–400（分档）','较好','支架','焊区软化'],
['7075-T6','2.65–2.80','400–600（分档）','常规熔焊慎用','立柱','核对取向与腐蚀'],
['4130','7.85','460（资料样本）','需工艺评定','车架管','核对交货状态'],
['40Cr','7.8–7.9','≥785（调质）','较差','销轴','热后复测'],
['42CrMo','7.8–7.9','≥930（调质）','受限','半轴','查淬透性和裂纹'],
['304','8.00','≥205（板材）','良好','隔热罩','防铁污染'],
['Ti-6Al-4V','4.42','910（典型 Rp0.2）','需保护','轻量连接件','防咬合'],
['POM / Delrin','1.40–1.42','30–60（分档）','另评塑焊','导套','核算蠕变与热胀']]},
{title:'孔轴配合',refs:['iso','bfit'],note:'以孔径减轴径为间隙。示例只供初选，按实际公称直径段查 ISO 286。轴承套圈另查厂商偏差和游隙表。',
columns:['公差带','类型','间隙方向','赛车应用候选','复核项'],rows:[
['H7/g6','间隙','正','滑动导销','润滑与污染'],['H7/h6','间隙','下限为零','可拆定位套','热胀与毛刺'],
['H7/k6','过渡','可正可负','摇臂定位毂','拆装力'],['H7/m6','过渡','偏紧，按尺寸段查','定位销固定端','薄壁变形'],
['H7/p6','过盈初选','通常为负，小尺寸查表','压入衬套','校核接触压力'],
['J7 / K7 / M7','轴承座孔','依次趋紧','立柱外圈','铝座热胀、载荷方向'],
['k5 / m5','轴承轴颈','后者偏紧','轮毂内圈','剩余游隙与温升']]},
{title:'CNC DFM',refs:['hub','cnc'],note:'D 为孔或螺纹公称直径。常规栏为 Protolabs Network 示例，加价与否须询厂。未注公差按订单约定执行。',
columns:['特征','常规询价起点','可能加价或需验证','图纸动作'],rows:[
['竖向内圆角','R ≥ 腔深 / 3','小 R 深腔、尖角','放大 R 或设计清角槽'],
['孔深径比','≤ 4D','接近 10D 查排屑，更深询专刀','标有效深度'],
['最小壁厚','金属 0.8 / 塑料 1.5 mm','低至 0.5 / 1.0 mm 须评估','松夹后验形'],
['攻丝深度','有效牙长 1.5–3D 初筛','超过 3D 先核必要性','底孔另留余量，校核抗拔'],
['未注线性公差','示例 ±0.125 mm','±0.050 至 ±0.025 mm','签认等级与尺寸段'],
['表面 Ra','3.2 μm','低至 0.4 μm 可能追加精加工','限定区域与纹向']]}
];
const instruments = [
{
id:'caliper', short:'游标卡尺', name:'游标卡尺', guide:'m-14',
task:'读出隔套外径', keywords:'游标卡尺 主尺 副尺 内径爪 外径爪 深度尺 台阶面 量具',
plate:['0.02 mm · 50 分度','±0.03 mm（短量程外测）','≥ 0.20 mm','指尖轻推，测面贴合即停'],
range:['动爪开度',0,45,0.02,18.36,'mm'],
sop:['停机取件，擦净两爪，合拢查零。','用外径爪根部轻夹，尺身垂直于轴线。','先看游标零线左侧整毫米，再找重合线。','退开量爪，擦净并松锁入盒。'],
notes:['禁止带转测量或用量爪划线。毛刺会划伤测面。','游标 50 格占主尺 49 mm，每格相差 0.02 mm。零线对齐时按第 0 格读。','大爪夹外径，小爪撑内孔，尾杆探深度，背面量台阶。']
},
{
id:'micrometer', short:'千分尺', name:'外径千分尺', guide:'m-06',
task:'核对轮毂轴肩', keywords:'外径千分尺 测微螺杆 棘轮测力 微分筒 变形 半格',
plate:['0.01 mm · 0–25 mm','±0.002 mm（外测）','≥ 0.10 mm','棘轮约 5–10 N，依型号'],
range:['螺杆开度',0,25,0.01,12.78,'mm'],
sop:['擦净测砧和螺杆端面，恒温后核零。','扶隔热垫，转棘轮轻触轴肩，按说明书停手。','沿基线查最后露出的半格，再读微分筒。','退开螺杆，测面留隙，松锁防潮。'],
notes:['勿拧紧微分筒硬夹。薄壁件压扁会使外径读数偏小。','螺距 0.5 mm，一圈 50 格。漏读下排半格会少报 0.50 mm。','棘轮打滑就是提醒你停手。试试过力模式，看同一薄壁件少读多少。']
},
{
id:'dial-indicator', short:'百分表', name:'百分表 / 杠杆百分表', guide:'m-14',
task:'检查制动盘端面跳动', keywords:'杠杆表 百分表 跳动 TIR 余弦误差 端面 偏摆',
plate:['0.01 mm · 100 格/圈','±0.015 mm（表头示例）','≥ 0.10 mm','轻预压，直杆示例 ≤ 1.5 N'],
modes:['正常 · 0.03 mm','偏摆超差 · 0.14 mm','杠杆倾斜 30°'],
range:['手转制动盘',0,360,1,180,'°'],
sop:['停机防启动，擦净安装面，固定表座。','测头轻预压，直杆沿端面法线，杠杆尽量平行盘面。','手转一圈，同一半径记最大与最小值。','先退测头再拆表座，卸载归盒。'],
notes:['严禁开动力带表旋转。倾角修正只适用于图示杠杆表几何。','TIR 是一圈的峰谷差。图示杠杆偏离盘面 θ，真实值 = 读数 × cos θ。直杆表应重新找正。','盯住同一条圆周。指针来回扫过多少格，比停在哪一格更重要。']
},
{
id:'bore-gauge', short:'内径百分表', name:'内径百分表 / 缸径规', guide:'m-06',
task:'找立柱轴承孔的拐点', keywords:'内径百分表 缸径规 拐点 摆动 弦长 H7 轴承孔',
plate:['0.01 mm · 比较测量','±0.015 mm（系统示例）','≥ 0.10 mm','定心桥贴合，靠弹簧测力'],
range:['轴向摆角',-12,12,0.5,-6,'°'],
sop:['擦净孔壁，用 Ø42 标准环规设零，核对示值方向。','沿孔径定心，轻压活动测头，避免碰撞孔口。','沿轴向摆过零角，取换算孔径最小值。换深度和方向复测。','斜退测头，复核零位，擦净环规入盒。'],
notes:['这只 0.01 mm 表只示范找拐点。H7 放行需更细的比较仪和经验证的测量方案。','定心后，轴向倾斜使跨距变长。横截面偏心则量到短弦。实际指针方向取决于表头。','像让一根斜放的杆慢慢摆正。读数从降转升的地方，才是这一截面的孔径。']
},
{
id:'height-gauge', short:'高度尺', name:'高度尺与大理石检验平台', guide:'m-07',
task:'测量销轴中心高', keywords:'高度尺 大理石平台 检验平台 V 型块 00 级 台阶高差',
plate:['0.01–0.02 mm · 图示 0.01','±0.03 mm（短行程）','≥ 0.10 / 0.20 mm','轻触，避免划针压弯'],
modes:['01 擦净平台归零','02 V 型块架稳基准','03 测孔心 / 台阶高差'],
sop:['擦净 00 级平台和底座，测头接触平台置零。','V 型块支稳标定销，复查无摇晃。','测销顶，扣半径得中心高。两台阶分别轻触取差。','抬起测头后移开，清洁平台并加盖。'],
notes:['切屑会抬高基准。禁止在平台敲击、拖拽工件或用划针刮平台。','示例用无间隙的 Ø20 mm 芯轴代表孔轴线。真实孔心要验证芯轴配合与姿态。','先把桌面当零，再量到圆顶，减掉半个直径就回到圆心。']
},
{
id:'go-nogo', short:'通止规', name:'光面塞规与螺纹通止规', guide:'m-07',
task:'判别通孔是否越界', keywords:'通止规 塞规 光面 螺纹 Go No-Go 报废',
plate:['极限判定 · 无分度','无示值，查规径公差与磨损限','按极限量规设计选规','手感轻推或轻旋，禁止加力'],
modes:['合格 · PASS','偏小 · REWORK','偏大 · SCRAP'],
sop:['核对规号、有效期与磨损状态，清洁孔口。','光面通端对正轻推，螺纹规用手轻旋。','按检验规程依次试通端与止端，记录结果。','轻退、清洁、防锈，分规格归盒。'],
notes:['严禁砸入或借扳手强拧。异常先隔离复核，返修或报废须经评审。','图示光面孔。螺纹通端应旋过有效全长，止端允许旋入量按适用标准和图纸判断。','通端查孔够不够大，止端查它有没有过大。量规只能回答过不过，不能报出直径。']
},
{
id:'cmm', short:'三坐标', name:'三坐标测量机 CMM', guide:'m-07',
task:'评定立柱卡钳孔位置度', keywords:'CMM 三坐标 GD&T 位置度 同轴度 基准 红宝石',
plate:['0.001 mm · 示例显示步距','长度误差限约 0.001–0.003 mm（短程示例）','≥ 0.010 mm · 仅初筛','按测头配置标定触测力'],
modes:['01 拟合基准面 A','02 拟合轴线 B','03 扫描卡钳孔'],
sop:['清洁测球和工件，恒温后校验测针。','稳定装夹，核查避让路径，采分散点拟合 A。','多截面拟合 B 和被测孔轴线，按基准约束评定。','安全退针，归档点集、拟合方法和报告。'],
notes:['先做防撞检查。若 A、B 未锁定绕轴转角，按图纸处理剩余自由度，不得擅自补基准。','位置度看轴线是否落在公差圆柱内。图示为平行轴单截面，实际须检查全长及测量不确定度。','卡尺只给两点间距，不能同时建立基准面和轴线，无法单独验证位置度与同轴度。']
},
{
id:'wire-edm', kind:'machine', short:'线切割机', name:'DK7735 快走丝线切割机', guide:'m-01',
task:'先识整机结构，再按 6 步完成上丝与起割',
keywords:'DK7735 维度 线切割 快走丝 WEDM-HS 上丝 上丝按钮 运丝按钮 穿丝 储丝筒 钼丝 导轮 导电块 紧丝 张紧轮 紧丝轮 断丝 乳化液 高频 BV1UHFjzGEZg 魅影',
plate:['Ø0.18 mm 钼丝 · 快走丝','约 ±0.015–0.02 mm（多次修切可提升）','单层排丝 · 换向限位留余量','断高频上丝 · 冲液包丝再起割'],
sop:['确认高频脉冲电源与运丝电机断电，擦净导轮、导电块与储丝筒。','侧壁双限位留余量，前端插柄压丝固定，先穿导轮与导电块，再单层排丝。','张紧器均匀拉紧消除松弛，拔下摇把，再校直切割区钼丝。','空载往复换向 2–3 次无异常，开乳化液包丝冲屑后再合高频起割。'],
notes:['上丝与穿丝期间严禁合高频电源或带电扶丝。断液、水柱不包丝或叠丝卡滞都会瞬间烧断或拉断钼丝。','储丝筒往复运丝（约 8–11 m/s）与丝杠同步横移保证单层排丝；导电块引入微秒级脉冲，乳化液完成冷却、消电离与排屑。','先认清机器身上哪块管存丝、哪块管走正、哪块管通电和喷水，再按“装盘→压头→穿闭环→绕整齐→拉直→试跑喷水开电”一步步来。'],
plateLabels:['电极丝','参考精度','排丝要求','安全联锁'],
sopLabels:['断电备丝','穿轮排丝','紧丝校直','试跑起割'],
basis:'快走丝电火花线切割机（WEDM-HS）标准车间上丝规程',
revision:'流程顺序已按“先上丝穿导轮 → 再排丝与张紧”调整；后续可根据车间实机细节持续补充。',
breaks:[0,.14,.26,.48,.72,.86], previews:[0,.235,.37,.6,.82,.96],
cameras:[[47,25,.95],[29,20,.93],[9,12,.96],[32,27,.94],[-23,19,.94],[15,18,.94]],
fault:[3,'平整单层排丝 ✓','叠丝松圈卡断 ✗','叠丝松圈，换向时易挤伤卡断钼丝。停机断电后重新排丝。'],
video:{bv:'BV1UHFjzGEZg',aid:116005992927581,title:'魅影—线切割机上丝过程讲解',uploader:'魅影菜鸡',
durationText:'13:12',durationSec:792,pubDate:'2026-02-03',views:3465,favorites:81,likes:39,coins:16,
url:'https://www.bilibili.com/video/BV1UHFjzGEZg',shortUrl:'https://b23.tv/BXJf15h'},
parts:[
['储丝筒','储丝筒沿前后 Z 轴往复，与向右伸出的 X 轴丝架垂直（90°）。后端接电机，前端插摇把，左侧双挡块控制换向。','检查排丝间距和两端换向余量。','一圈挨一圈，两头都留空。'],
['上下导轮与导电块','精密导轮定位丝路，硬质合金导电块贴靠钼丝，引入高频脉冲电流。','查导轮跳动和导电块磨痕，起槽及时换位。','轮子管走向，触块管通电。'],
['上下丝架臂','支承上下导轮，维持切割区电极丝刚度与垂直度，减小厚板上下口锥度误差。','检查丝架锁紧和上下导轮对正。','上下对齐，切口才直。'],
['张紧轮与紧丝机构','位于储丝筒与立柱之间的走丝走廊。垂直轴 V 槽张紧轮从侧面垂直压向钼丝，拉紧通往后下导轮的丝段。','按本机要求核对张力和张紧轮行程。','消掉松圈，别把丝绷到极限。'],
['X-Y 十字滑台与工件夹具','驱动工件按 CNC 程序进给。图示工件接正极，钼丝接负极。','复查装夹和进给间隙，内轮廓预留穿丝孔。','台子带着工件走，丝沿轮槽跑。'],
['乳化液箱与同轴喷嘴','乳化液冷却、绝缘消电离并带走切屑。断液或水柱不包丝会瞬间烧丝。','检查液位、滤网和喷嘴对中。','让水柱从四周裹住钼丝。'],
['上丝按钮与高频电源','床身前左角的就地上丝/运丝按钮盒控制运丝（绿开、红停）。右侧独立高频脉冲电源柜控制放电和脉宽。','检查绝缘和联锁，上丝期间严禁合高频。','先让丝跑稳、液流包住丝，再开高频。']
],
steps:[
['装钼丝盘','断开高频和运丝电机电源，清洁丝路，调好左侧双限位。将 Ø0.18 mm 钼丝盘装到前侧托架，锁好阻尼套。','轻拉丝头，放手后丝盘不应继续散圈。'],
['丝筒压头','沿 Z 轴移筒至起始端并留换向余量。用前端盖螺钉压住丝头，插入 L 型摇把，手摇预绕 2–3 圈（图示 3 圈）。','确认丝头夹牢，预绕圈不打滑。'],
['导轮穿丝','断电穿丝。沿筒面切线引出，经后下轮、下臂、前下轮和下导电块穿过割缝，再经上导电块、前上轮、上臂和后上轮回到筒的另一端。','钼丝入槽，上下导电块贴靠丝面，回丝端固定。'],
['单层排丝','确认手摇机构已脱开，按床身前左角上丝按钮。丝筒旋转与 Z 轴丝杠横移同步，从前向后逐圈排丝。','相邻线圈紧密、不交叉，换向前留足余量。'],
['紧丝校直','床身前左角上丝按钮绿灯亮，筒柱间张紧轮压丝，自动张紧。近限位按停，确认停稳后沿 +Z 拔出摇把。','⚠ 开机前必拔摇把。对正上下导轮，核对 0.0° 垂直基准。'],
['试跑起割','关好防护，空载往复换向 2–3 个周期，确认不撞限位。开乳化液冲屑，水柱包丝后再合高频起割。','断丝急救　① 停高频 → ② 停运丝 → ③ 回原点查断口重穿']
]
},
{
id:'cnc-mill', kind:'machine', short:'数控铣床', name:'VMC-850 立式加工中心', guide:'m-03',
keywords:'加工中心 数控铣床 VMC 寻边器 分中棒 对刀 G54 虎钳 刀库 BT40 铣削 BV1es4beYEZ1',
task:'用分中棒找正立柱毛坯，建立 G54 工件坐标系',
plateLabels:['装夹','主轴接口','寻边示例','工件原点'],
plate:['平口虎钳 · 平行垫铁','BT40 · 立式主轴','500 RPM · 按分中棒说明书核定','G54 · 顶面中心'],
sopLabels:['清擦装夹','双侧寻边','设定原点','复核试切'],
sop:['停机清屑，去毛刺。垫铁等高，夹紧后复查两端贴合。','按探头规格设速。同轴后轻触至甩偏，退开、抬高，再找对边。','同轴两侧触点读数取平均。核对 G54 的 X、Y 和刀长补偿。','移走对刀块，检查夹具净空。关门联锁，先空跑再试切。'],
notes:['换刀、装夹前停稳主轴。禁止用手扶正旋转探头，禁止绕过防护门联锁。','同一直径的测头从两侧寻边，半径项在取平均时抵消。单边取零须补偿测头半径。','分中棒下端先收圆，刚一甩开就退。两边读数的中点就是这一轴的中心。'],
basis:'立式加工中心（VMC）标准寻边对刀规程',
video:{bv:'BV1es4beYEZ1',aid:113129019147611,title:'发那科数控铣床使用分中棒对刀的方法教学',uploader:'上帝叫我人才',
durationText:'05:18',durationSec:318,pubDate:'2024-09-13',views:22585,favorites:555,likes:332,coins:47,
url:'https://www.bilibili.com/video/BV1es4beYEZ1'},
breaks:[0,.16,.30,.52,.66,.82], previews:[.1,.265,.405,.59,.795,.965],
cameras:[[-24,24,.86],[-16,12,.82],[-9,10,.65],[-24,40,.8],[-16,11,.76],[-25,23,.82]],
fault:[2,'500 RPM 轻触甩偏 ✓','停转硬撞 / 超速甩飞 ✗','⚠ 硬撞可能断棒，超速可能使测头飞出。立即停机检查，禁止继续对刀。'],
parts:[
['床身与 X-Y 滑台','铸铁底座承托十字滑台，T 型槽固定虎钳。','核对压板、槽口和全行程净空。'],
['平口虎钳与工件','固定钳口定位，活动钳口将 FSAE 铝合金立柱毛坯夹紧在平行垫铁上。','轻查两根垫铁，防止单边架空。'],
['主轴与寻边器/铣刀','BT40 刀柄由主轴拉紧。分中棒找侧面，立铣刀切削轮廓。','检查拉钉与锥面，按工具规格限速。'],
['刀库与换刀臂','圆盘刀库选刀，双端换刀臂在换刀位交换刀柄。','核对刀号、刀长和换刀区净空。'],
['冷却喷嘴与排屑槽','喷嘴把乳化液送到切削区，切屑随液流进入床身排屑槽。','停机后调整喷嘴，清理滤网。'],
['数控面板与手轮','手轮按选定轴和倍率点动，坐标页显示机床位置与工件偏置。','先核对轴向，再选小倍率接近。'],
['防护罩与安全联锁','透明门隔离飞屑。图中透视显示门内动作。','门锁未确认，禁止启动自动循环。']
],
steps:[
['擦钳装夹找平','停机擦净钳口和垫铁，放平毛坯，夹紧后复查基准面。','观察活动钳口合拢，确认毛坯无翘起。'],
['装寻边器设 500 RPM','主轴停稳后装入分中棒，确认夹紧、关门，按示例低速旋转。','500 RPM 仅适用于允许该转速的探头。'],
['碰边偏心甩开分中','从侧面微量接近，测头由偏心转为同轴，突跳时记录位置并退开。抬高越过毛坯，再找对侧。','X、Y 各测两侧，分别取平均值。'],
['写入 G54 工件原点','把两轴中点写入 G54，抬高后移至中心，核对顶面十字标记。','此时只确定 X、Y，Z 仍需对刀。'],
['换铣刀 Z 轴对刀','停转换装立铣刀，轻触已知高度的对刀块。扣除块高，核对刀长补偿。','工件顶面 Z = 0.00，块顶读数应为块高。'],
['安全高度空跑与试切','退刀，移除对刀块。高于夹具空跑轮廓，再关门供液，按工艺参数试切。','核对刀路、余量与首件尺寸。']
]
},
{
id:'lathe', kind:'machine', short:'卧式车床', name:'CA6140 普通/数控车床', guide:'m-06',
keywords:'车床 卧式车床 CA6140 数控车床 三爪卡盘 卡盘扳手 尾座 顶尖 刀架 对中心高 车外圆 对刀 BV1nt4y1L7oP',
task:'从安全装夹到轴套试切，分清 Z 端面与 X 直径基准',
plateLabels:['主轴','夹持','刀尖高度','坐标约定'],
plate:['水平轴线 · Z 向右为正','三爪自定心 · 钢制轴套棒料','与顶尖等高 · 偏差 0.0 mm','数车示例 · X 直径编程'],
sopLabels:['夹紧拔匙','校中心高','试切对刀','退刀检验'],
sop:['停机夹稳棒料，随手拔出卡盘扳手，复查伸出量和干涉。','用尾座顶尖检查刀尖高度，锁紧刀架，退开尾座。','试车端面建立 Z0。试车外圆后沿 Z 退刀，停稳测径。','粗车留量，精车倒角。退刀停转后量轴径和肩距。'],
notes:['⚠ 开机前必拔卡盘扳手！严禁戴手套接近旋转件。主轴完全停稳后才能测量、清屑。','端面确定 Z0，轴线确定 X0。按直径编程时，试车表面对应实测直径，不能直接写零。','先让刀尖和顶尖一样高。端面告诉你从哪儿算长度，试切后的直径告诉你离中心多远。'],
basis:'卧式车床（CA6140 / 数车）标准装夹对刀规程',
video:{bv:'BV1nt4y1L7oP',aid:983798633,title:'零基础学数车 第7课《数控车床对刀操作:Z轴对刀》',uploader:'鹰眼的大舅子',
durationText:'06:50',durationSec:410,pubDate:'2022-07-26',views:167499,favorites:2952,likes:2209,coins:481,
url:'https://www.bilibili.com/video/BV1nt4y1L7oP'},
breaks:[0,.18,.34,.50,.66,.86], previews:[.135,.29,.43,.635,.81,.965],
cameras:[[-22,15,.92],[-12,9,.79],[-35,17,.76],[-24,22,.8],[-19,26,.82],[-25,16,.87]],
fault:[0,'拔除扳手再开机 ✓','忘拔扳手开机飞出 ✗','⚠ 卡盘扳手会沿切向飞出，可能造成人身伤害。严禁实机演示！'],
parts:[
['主轴箱与变速手柄','主轴箱传递转矩，手柄选择转速范围。','按本机说明停机换挡。'],
['三爪卡盘与扳手','三个卡爪同步向心移动，夹持 FSAE 钢制轴套棒料。','⚠ 开机前必拔卡盘扳手！'],
['四方刀架与外圆车刀','方刀架锁紧刀杆，硬质合金刀片切削外圆与端面。','检查刀尖中心高，尽量缩短悬伸。'],
['大中小拖板与刻度盘','大拖板沿床身走 Z，中拖板径向走 X，小拖板可转角进给。','换向时消除丝杠间隙。'],
['尾座与顶尖','尾座沿床身移动，套筒中的活顶尖可支承有中心孔的长轴。','此处用于比对高度，试车前退开。'],
['铸铁床身与丝杠光杠','导轨保证直线运动，丝杠用于车螺纹，光杠传递机动进给。','停稳后用刷子清屑，保护导轨。'],
['急停脚刹与操作面板','脚刹制动主轴，急停用于紧急情况。图示为普车结构，坐标输入仅对应数车。','开机前先熟悉本机停机方式。']
],
steps:[
['装夹棒料必拔扳手','停机夹紧棒料，拧紧后三爪同步收拢，立即向上拔出 T 型扳手。','⚠ 开机前必拔卡盘扳手！'],
['车刀对准尾座中心高','主轴保持停止，将刀尖与尾座顶尖并排比高。调整垫片后锁紧，退开尾座。','刀尖高度偏差 0.0 mm。'],
['试切端面设 Z0','清场关好防护，启动主轴。刀尖沿端面径向进给至中心，退出时保留端面位置。','数车以切平的端面为 Z0。'],
['试切外圆测径设 X0','短程纵车，保持 X 沿 Z 退出。主轴停稳后测外径，在数车刀补页输入实测直径。','X0 位于轴线，切削表面对应实测直径。'],
['粗精车阶梯轴肩','粗车沿 Z 进给至肩部，退刀返回。精车去除剩余径向余量。','留出卡爪间隙，避免刀架撞肩。'],
['倒角退刀停机检验','沿端边倒角，退离工件后停转。待主轴完全静止再测量轴径与肩距。','用外径千分尺复查配合段。']
]
},
{
id:'drill-press', kind:'machine', short:'立式台钻', name:'Z4116 立式台钻 · 精孔加工', guide:'m-04',
keywords:'台钻 钻床 Z4116 钻孔 铰孔 中心钻 麻花钻 倒角 禁戴手套 压板 平口钳 BV11t411D7tJ',
task:'给钢制吊耳板钻铰定位孔，观察钻通瞬间的夹紧作用',
plateLabels:['工件','定位','孔径目标','孔口处理'],
plate:['FSAE 吊耳板 · Tab','平口钳固定在 T 槽台面','H7 · 按图纸公称直径查限差','90° 锪钻 · 按图倒角'],
sopLabels:['停机防护','打点夹紧','钻底孔','精铰检验'],
sop:['护目、束发、收紧袖口。摘掉手套，确认急停与防护罩有效。','划线打样冲眼，夹牢工件并固定虎钳。孔底留空，锁紧工作台。','停稳换刀并取下夹头钥匙。先点窝，再分级钻孔，接近钻通时减小进给。','留量低速铰孔，退刀停稳换锪钻。倒角后停机，用刷子清屑，按图检验孔径与孔位。'],
notes:['⚠ 严禁戴手套防卷入。禁止手扶薄板、用手清屑或抓停夹头。异常时立即停机。','钻通时切削刃可能突然咬住孔口，扭矩会带着薄板转动。钳口夹住板，压板把载荷传给工作台。','先打个小窝给钻头带路。底孔给铰刀留一层薄余量，最后量过孔才知道是否合格。'],
basis:'立式台钻精孔加工及车间安全规程',
video:{bv:'BV11t411D7tJ',aid:37343074,title:'钳工-钻孔',uploader:'篱下旁观者',
durationText:'05:57',durationSec:357,pubDate:'2018-12-03',views:25511,favorites:390,likes:173,coins:34,
url:'https://www.bilibili.com/video/BV11t411D7tJ'},
breaks:[0,.16,.34,.50,.70,.86],previews:[.08,.295,.425,.655,.79,.965],
cameras:[[-31,17,1],[-28,32,.9],[-16,12,.8],[-27,19,.78],[-20,20,.8],[-30,28,.92]],
fault:[1,'虎钳压板锁死 ✓','手扶薄板钻通甩飞 ✗','⚠ 钻通时薄板被咬住，可能旋转甩飞。立即急停，切勿伸手拦挡或实机模仿。'],
parts:[
['皮带轮箱与调速档位','机头内的阶梯带轮改变主轴转速。','调档前停机隔离电源，复位箱盖后再开机。'],
['钻夹头与刀具','三爪夹持刀柄。点窝、扩孔、精铰和倒角各用对应刀具。','刀柄夹正，取下夹头钥匙。'],
['三柄进给手柄与深度尺','转动手柄，套筒带动主轴沿立柱方向进给。','用深度尺核对行程，避免钻到钳体。'],
['升降工作台与立柱锁紧','工作台沿镀铬立柱升降，T 槽用于固定夹具。','调整后锁紧抱箍，复查钻头下方净空。'],
['平口钳与压板夹具','平口钳约束吊耳板，黄铜压板将钳座锁在工作台上。','检查两侧压紧点，禁止徒手扶板。'],
['急停启停按钮盒','绿色启动，红色停止，蘑菇头用于急停。','先确认本机按钮功能和急停位置。'],
['防护罩与禁戴手套红线','透明罩隔离飞屑，旋转件仍有缠绕风险。','⚠ 严禁戴手套防卷入。束发、护目、收紧袖口。']
],
steps:[
['禁戴手套安全自检','停机检查夹头钥匙、护罩和急停。戴好护目镜，束好长发，收紧袖口。','⚠ 严禁戴手套防卷入'],
['样冲定心压板锁死','按划线交点打样冲眼，夹紧吊耳板，再把虎钳压紧在工作台上。','确认孔底有退刀空间，禁止手扶薄板。'],
['中心钻点窝引正','停稳装短中心钻，合罩后轻进给，在样冲眼处切出浅锥窝。','锥窝引导下一把钻头，避免起钻走偏。'],
['麻花钻分级扩孔排屑','先钻导孔，停稳换大一级麻花钻。分次进给，提刀排屑，钻通前减小进给。','按铰刀和材料选底孔余量，停机后用刷子清屑。'],
['低速铰孔达到 H7','停稳换多刃铰刀，按工艺润滑，低速均匀进给，保持正转退刀。','H7 是孔径公差目标。铰孔难以纠正孔位偏差，须分别检验。'],
['90° 锪钻倒角退刀','停稳换锪钻，轻触孔口去毛刺，按图控制倒角大小，退刀停机。','待主轴停稳，清屑后用相应塞规或内径量具检验。']
]
},
{
id:'tig-welder',kind:'machine',short:'TIG 氩弧焊',name:'WSME-315 TIG 氩弧焊工位',guide:'m-11',
keywords:'氩弧焊 TIG 4130 车架 焊接 马鞍口 钨极 氩气 流量计 鱼鳞纹 焊枪 送丝 滞后停气 BV1eS4y1p78d',
task:'在 4130 车架节点上观察气体保护、点固顺序与送丝节奏',
plateLabels:['接头','保护气示例','与切线夹角','滞后停气'],
plate:['4130 铬钼钢管 · 马鞍口','氩气 · 8–12 L/min','推焊 75° · 送丝 15°','3–5 秒 · 按焊接工艺规程调整'],
sopLabels:['清洁试装','定位防护','点固施焊','收弧检查'],
sop:['按焊接工艺规程核对材料、焊丝和热管理要求。清油、去氧化层，检查全周间隙。','夹稳管件，接好回路线。固定气瓶，检漏，开启排烟，戴焊帽和焊接手套，隔离弧光。','核对气流和极性，先在试件上验证。对称点固，分段施焊，保持短弧，焊丝热端留在保护区。','衰减电流、填满弧坑，原位保气。按规程冷却，检查缺陷和变形，按要求检验后放行。'],
notes:['焊前清除可燃物，气瓶直立固定。使用合适遮光等级的焊帽、阻燃防护服和手套。保障通风，防止氩气积聚缺氧。','保护气要覆盖钨极、熔池和刚凝固的焊道。断气或横风会引入空气，造成氧化和气孔。','看熔池前缘，一次送一点丝。最后填平弧坑，熄弧后焊枪多留一会儿，让热金属在氩气里冷却。'],
basis:'4130 钢管车架 TIG 氩弧焊标准工艺',
revision:'图示参数仅作教学示例，实焊遵循经评定的焊接工艺规程（WPS）。',
prepGuide:'m-09',
video:{bv:'BV1eS4y1p78d',aid:727958247,title:'焊工科目二-氩弧焊操作要点',uploader:'鲁班大课堂',
durationText:'13:52',durationSec:832,pubDate:'2022-06-29',views:54424,favorites:936,likes:512,coins:85,
url:'https://www.bilibili.com/video/BV1eS4y1p78d'},
breaks:[0,.16,.30,.48,.62,.86],previews:[.1,.26,.435,.575,.805,.915],
cameras:[[-21,28,1],[-20,20,.96],[-18,24,1],[-28,33,.96],[-12,28,.9],[-21,27,.95]],
fault:[2,'氩气充足 · 银亮鱼鳞纹 ✓','忘开氩气/过风 · 发黑气孔烧钨极 ✗','⚠ 缺气后果预览。焊道氧化发黑、出现气孔，钨极烧损。停焊，检查供气、漏点和横风。'],
parts:[
['WSME-315 逆变焊机','面板设定电流与气体时序，输出连接焊枪和工件。','核对本机接线与 WPS，显示值仅作示意。'],
['氩气瓶与双表流量计','双表显示压力，透明流量管中的浮子显示供气流量。','气瓶直立固定，通气时读流量，检查接头泄漏。'],
['氩弧焊枪与瓷嘴钨极','粉红瓷嘴引导氩气包围尖磨钨极与熔池。','钨极碰池应停焊，按规程处理污染。'],
['填充焊丝与送丝角','焊丝从熔池前缘低角度点入，送丝后略微回抽。','避免碰钨，热端留在气罩内。'],
['4130 马鞍口与夹具','支管鱼嘴贴合主管曲面，夹具限制点固时的位移。','检查全周贴合和车架基准尺寸。'],
['地线夹与导电回路','工件夹接在清洁裸露的金属上，使电流沿回路线返回焊机。','工件回路线与设备保护接地各有用途，不能互相替代。'],
['脚踏电流控制与防护','脚踏控制起弧、焊接电流和收弧。','戴好焊帽和手套，检查排烟与遮光屏，再操作踏板。']
],
steps:[
['4130 管口清油查间隙','去油并打磨至露出金属本色，清除残留物。试合鱼嘴，沿相贯线检查间隙。','马鞍口间隙 ≤ 0.5 mm 为本例目标，实件按 WPS。'],
['夹具锁紧并夹地线','按车架基准定位，夹具两侧压紧。将回路线夹接在靠近焊口的洁净主管上。','核对管件角度、回路接触和焊枪可达性。'],
['开氩气调 8–12 L/min','气瓶固定并检漏后，在试气状态读取浮子。检查瓷嘴至焊口之间有无横风。','示例流量随瓷嘴和现场条件调整。下方可预览保护失效的后果。'],
['十字对称四点点固','沿马鞍口先点一对相对点，再点另一对，缩短单侧受热时间。','每对点固后复核间隙与角度。'],
['75° 推焊与 15° 送丝','沿迎面半圈匀速推焊，在熔池前缘周期点送焊丝。角度以局部焊道切线为基准。','观察弧长、熔合和保护范围。鱼鳞纹外观不能证明焊透。'],
['滞后停气 3–5 秒防缩孔','逐渐减小电流并补丝填平弧坑，降低缩孔风险。熄弧后保持枪位，让氩气继续保护热端。','本例保气 4 秒。滞后停气用于防氧化，不能替代填坑。']
]
}
];
const gaugeCases = [
['±0.5 mm 焊接下料',1,'caliper',0.02,'游标卡尺（量程覆盖短料）','1 mm 钢尺刻线太粗。长料还要另选足量程的量具。'],
['±0.1 mm 常规铣削',0.2,'caliper',0.02,'游标卡尺','0.05 mm 粗分度卡尺超出门槛，临界尺寸还应复测。'],
['±0.02 mm 精密轴肩',0.04,'micrometer',0.001,'数显外径千分尺','图示 0.01 mm 机械尺不够细，选用同原理的更高分辨力型号。'],
['Ø42 H7 轴承孔 (+0.025)',0.025,'bore-gauge',0.001,'精密内径比较仪 + 校准环规','0.02 mm 游标卡尺只有 1.25 格覆盖公差带，图示 0.01 mm 缸径规也不够。'],
['盘面跳动 ≤0.05 mm',0.05,'dial-indicator',0.001,'千分表 + 刚性表座','图示 0.01 mm 百分表只有 5 格，表座挠曲还会影响峰谷差。'],
['位置度 Ø0.03 | A | B',0.03,'cmm',0.001,'三坐标测量机 CMM','卡尺无法重建基准和孔轴线。还须确认测量策略和任务不确定度。']
];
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
'use strict';
const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const icon = (name, n = 18) =>
`<svg class="ico" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
const pad = n => String(n).padStart(2, '0');
const navMap = {
home: '首页',
articles: '精读文章',
library: '原书专题',
machining: '机加工艺',
tools: '工程计算',
videos: '视频课堂'
};
const marks = ['car', 'box', 'gauge', 'activity', 'disc-3', 'thermometer', 'settings', 'cpu', 'wind', 'flag'];
const chapterName = n => guides[n - 1][0];
const chapterContents = n => toc.filter(t => parseInt(t[0]) === n);
const refSection = id => toc.find(t => t[0] === id);
const biliUrl = v => 'https://www.bilibili.com/video/' + v.bv + '/';
let toastTimer, currentCalc = 0, latestCsv = null;
let activeArticleCat = '全部';
let activeSiteCat = '全部';
let articleSort = '推荐阅读顺序';
const videoFilter = { view: '阶梯总榜', system: '全部', level: '全部', tier: '全部' };
const videoById = new Map(videos.map(v => [v.id, v]));
const topVideos = videos.filter(v => v.tier.startsWith('S'));
const escapeText = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
let activeNoticeTab = 'rules';
let activeNoticeId = 'rule-01';
function toast(msg) {
clearTimeout(toastTimer);
const el = $('#toast');
if (!el) return;
el.textContent = msg;
toastTimer = setTimeout(() => { el.textContent = ''; }, 2400);
}
function storeGet(key, fallback) {
try { return JSON.parse(localStorage.getItem('flab2.' + key)) ?? fallback; } catch { return fallback; }
}
function storeSet(key, val) {
try { localStorage.setItem('flab2.' + key, JSON.stringify(val)); return true; } catch { return false; }
}
const saved = new Set(storeGet('saved', []));
const reviews = storeGet('reviews', {});
const noticeSeen = storeGet('noticeSeen', false);
const progressOf = n => guides[n - 1].slice(4).filter(([id]) => reviews[id]?.done).length;
function starBtn(key) {
const on = saved.has(key);
return `<button class="star ${on ? 'on' : ''}" data-save="${key}" aria-pressed="${on}" aria-label="${on ? '取消收藏' : '收藏'}" title="${on ? '取消收藏' : '收藏'}">${icon('bookmark', 17)}</button>`;
}
function setTheme(mode) {
document.documentElement.dataset.theme = mode;
storeSet('theme', mode);
const btn = $('[data-act="theme"]');
if (btn) {
btn.innerHTML = icon(mode === 'dark' ? 'sun' : 'moon', 18);
btn.title = mode === 'dark' ? '切换为图纸暖纸（浅色）' : '切换为碳纤夜墨（深色）';
btn.setAttribute('aria-label', btn.title);
}
$$('[data-set-theme]').forEach(el => el.setAttribute('aria-pressed', el.dataset.setTheme === mode));
}
function setAccent(accent) {
document.documentElement.dataset.accent = accent;
storeSet('accent', accent);
$$('[data-set-accent]').forEach(el => el.setAttribute('aria-pressed', el.dataset.setAccent === accent));
}
function setMenu(open) {
const h = $('header');
if (!h) return;
h.classList.toggle('open', open);
const btn = $('.hamburger');
if (btn) {
btn.innerHTML = icon(open ? 'x' : 'menu', 19);
btn.setAttribute('aria-expanded', open);
btn.setAttribute('aria-label', open ? '关闭菜单' : '展开菜单');
}
}
function secHead(stamp, eyebrow, title, desc, to = '', moreText = '') {
return `<div class="sec-head">
    <div class="sec-head-left">
      <span class="vstamp">${stamp}</span>
      <div>
        <div class="eyebrow">${eyebrow}</div>
        <h2>${title}</h2>
        ${desc ? `<p>${desc}</p>` : ''}
      </div>
    </div>
    ${to ? `<a class="more-link" href="#${to}">${moreText} ${icon('arrow-right', 15)}</a>` : ''}
  </div>`;
}
function pageHeader(stamp, eyebrow, title, desc, back = 'home', backLabel = '首页', rightHtml = '') {
return `<a class="crumb" href="#${back}">${icon('arrow-left', 15)} 返回${backLabel}</a>
  <div class="page-header">
    <div class="page-header-left">
      <span class="vstamp accent">${stamp}</span>
      <div>
        <div class="eyebrow">${eyebrow}</div>
        <h1>${title}</h1>
        <p class="page-lead">${desc}</p>
      </div>
    </div>
    ${rightHtml ? `<div class="page-actions">${rightHtml}</div>` : ''}
  </div>`;
}
function listRow(url, heading, desc, mark) {
return `<div class="row"><a href="#${url}">${url.startsWith('chapter/') ? `<span class="volume-thumb" style="background-image:var(--img-vol-${pad(url.split('/')[1])})"></span>` : `<span class="mark">${icon(mark, 19)}</span>`}<span><strong>${heading}</strong><small>${desc}</small></span>${icon('chevron-right', 16)}</a>${starBtn(url)}</div>`;
}
function toolRow(i) {
const [n, name, g, , fields] = tools[i];
return `<div class="panel-row">${listRow('calc/' + i, name, chapterName(n) + ' · ' + fields.map(x => x[0].split('（')[0]).join(' / '), g)}</div>`;
}
const searchIndex = [
['instruments','测量仪器与量具动画实验室','机加工艺',`${instruments.length} 大仪器 · 10:1 量具选型`,'计量 公差 量具选型 10:1'],
...instruments.map(t=>['instruments/'+t.id,t.name,t.kind==='machine'?'车间加工':'量具动画',t.task,t.keywords,t.id.replaceAll('-',' ')]),
['quiz','静态设计答辩 · 裁判快问快答','答辩自测','8 大系统 · 20 道模拟题 · 错题重做','quiz 快问快答 静态答辩 模拟答辩 错题本 刷题'],
['onboarding','新队员 7 天零基础入队通关路线图','学习路线','每天三步，完成自检后打卡','7天 七天 新人 萌新 打卡'],
['series','全流程专题合集','视频课堂','车架 · 空动 · 悬架 · 电车 · 制动与轮边 · 机加工艺','全部专题 系列动画 工作室'],
['import','快速导入与分析 B 站视频','视频课堂','离线解析 · 本地合集','导入分析 粘贴链接 b23.tv 分享文案 BV av'],
...Object.values(seriesWorkflows).flatMap(wf => [
['series/' + wf.slug, wf.title, '系列专题', `${wf.videos.length} 条视频 · ${wf.stages.length} 阶段交互动画`,
['braking','machining','testing','powertrain'].includes(wf.slug) ? wf.stages.map(s=>s.keywords).join(' ') :
wf.slug === 'ev' ? '电车三电 安全回路 SDC TSAL 预充电 AIR BMS IMD BSPD APPS VCU DBC Fury 淋雨测试' :
wf.slug === 'suspension' ? '悬架 轮胎 双叉臂 OptimumG 开赛车的工程师 Pat Clarke ADAMS' : wf.slug === 'aero' ? '空动全流程 赛博算命 战术二狗子' : '车架全流程 系列合集 莞翎'],
...wf.stages.map(s => ['series/' + wf.slug + '/' + s.id, s.title, '系列专题', s.code + ' · ' + s.phase,
[s.keywords, ...wf.videos.filter(v => v.stage === s.id).map(v => [v.bv,v.uploader,v.title,v.role].join(' '))].join(' ')])
]),
...machiningGuides.map(g => ['machining/' + g.id, g.title, '机加工艺', g.layer + ' · ' + g.layerTitle,
[g.subtitle, g.summary, ...g.fsaeParts, ...g.rules.flatMap(Object.values)].join(' ')]),
...machTables.map((t,i) => ['machining/table' + i, t.title, '工程速查', '机加工艺', t.rows.flat().join(' ')]),
...articles.map((a, i) => ['article/' + i, a.title, '精读文章', `${a.category} · ${a.level} · ${a.readMin} 分钟`, a.subtitle + ' ' + a.tags.join(' ') + ' ' + a.summary]),
...guides.map(([name, en, desc, kw, ...tasks], i) => ['chapter/' + (i + 1), name, '原书专题', `${chapterMeta[i].stamp} · ${desc}`, kw + ' ' + en + ' ' + tasks.flat().join(' ')]),
...tools.map(([n, name, , id, , formula, desc], i) => ['calc/' + i, name, '工程计算', chapterName(n) + ' · ' + id, desc + ' ' + formula]),
...videos.map(v => ['watch/' + v.id, escapeText(v.title), '视频课堂', `${v.tier} · ${chapterName(v.chapter)} · ${escapeText(v.uploader)}`, [v.bv, v.aid ? 'av'+v.aid : '', v.userPick ? '用户推荐' : '', videoExplainers[v.bv] ? '互动图解 互动动画图解' : '', v.level, v.tags.join(' '), v.editorNote].join(' ')]),
...toc.map(([id, name, p]) => ['chapter/' + parseInt(id) + '/' + id, name, '原书目录', `${id} · PDF 第 ${p} 页`, chapterName(parseInt(id))]),
...sources.map(([t, d], i) => ['resources/' + i, t, '参考资料', d, '']),
...curatedSites.map(s => ['resources/' + s.id, s.name, '全球网站', `${s.cat} · ${s.cost} · ${s.domain}`, `${s.bestFor} ${s.summary} ${s.howToUse}`])
];
const calcVisuals = (() => {
const fmt = (n, digits = 1) => n >= 1e5 || (n > 0 && n < 10 ** -digits)
? n.toExponential(1) : +n.toFixed(digits);
const path = (d, color = 'blue', width = 3, fill = 'none') =>
`<path d="${d}" stroke="var(--${color})" stroke-width="${width}" fill="${fill}" stroke-linejoin="round"/>`;
const box = (x,y,w,h,color,opacity = 1) =>
`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--${color})" opacity="${opacity}"/>`;
const dot = (x,y,r,color,fill = 'bg') =>
`<circle cx="${x}" cy="${y}" r="${r}" stroke="var(--${color})" stroke-width="4" fill="var(--${fill})"/>`;
const label = (x,y,text,color = 'ink',anchor = 'middle') =>
`<text x="${x}" y="${y}" text-anchor="${anchor}" fill="var(--${color})">${text}</text>`;
function arrow(x,y,angle,length,color = 'red') {
if (!length) return '';
const head = Math.min(14,length);
return `<g transform="translate(${x} ${y}) rotate(${angle})">
      ${box(0,-3,length-head,6,color)}
      ${path(`M${length} 0l-${head} -8v16Z`,color,1,`var(--${color})`)}
    </g>`;
}
function ruler(x,y,w,value,lo,hi,segments) {
const pos = n => x + w * Math.max(0, Math.min(1, (n-lo)/(hi-lo)));
const mark = pos(value);
return segments.map(([end,c],i) => {
const start = pos(i ? segments[i-1][0] : lo);
return box(start,y,pos(end)-start,14,c);
}).join('') + path(`M${mark-9} ${y-17}h18l-9 13Z`,'ink',2,'var(--ink)') +
path(`M${mark} ${y}v20`,'ink',3);
}
function axles([,L], [reading,front,rear], braking = false) {
const lift = front == null;
const wheelbase = 270 + 80 * Math.tanh((L-1600)/480);
const a = 205 - wheelbase/2, b = a + wheelbase;
const wheel = x => dot(x,132,26,'ink','surface') + dot(x,132,13,'blue') + dot(x,132,3,'blue','blue');
const car = `<g transform="rotate(${lift ? -6 : 0} ${a} 132)">
      ${path(`M${a-43} 137l9-15 130-24 25 3 22 13h28l20-30 34 12L${b+12} 121v16Z`,
        'blue',3,'var(--surface)')}
      ${path(`M${a-46} 139h36M${a+46} 133l48-26 39 26 41-15 22 15H${a+46}M${a+169} 109l11-41 12 22M${b} 119l12-38h22m-38 0h39v10h-39Z`)}
      ${wheel(a)}${wheel(b)}</g>`;
const bar = (x,load,name,c) => {
const pct = 100*load/(front+rear);
const share = pct>0 && pct<.1 ? '&lt;0.1' : +pct.toFixed(1);
const h = 124*load/Math.max(3000,front,rear);
return box(x-24,48,48,124,c,.11) + box(x-24,172-h,48,h,c) +
label(x,33,`${load>0 && load<1 ? '&lt;1' : Math.round(load)} N`,c) + label(x,212,`${name} ${share}%`,c);
};
const base = path('M14 159H398','muted',2) + car +
path(`M${a} 169v25m0-12H${b}m0-13v25`,'blue',2) + label(205,222,`轴距 ${fmt(L)} mm`,'blue');
if (lift) return base + label(205,34,'后轮离地风险','red') +
label(520,101,'后轴 ≤ 0 N','red') + label(520,146,'模型失效','red');
const loads = bar(465,front,'前','blue') + bar(579,rear,'后','green');
if (braking) return base + loads + arrow(349,55,180,285*reading/(reading+400)) +
label(205,32,`前移 ΔF  ${fmt(reading)} N`,'red');
const cog = a + wheelbase * reading/L;
return base + loads + path(`M${cog} 50V159`,'red',2) + dot(cog,92,15,'red') +
path(`M${cog-23} 92h46M${cog} 69v46`,'red') + label(Math.max(118,Math.min(289,cog)),34,`CoG  ${fmt(reading)} mm`,'red');
}
function torsion([F,d,angle],[k]) {
const x = 165, half = 97 + 26*Math.tanh((d-1200)/600);
const rotation = 13*angle/(angle+1.5), len = 62*F/(F+400);
const frame = `M${x-half} 126l40-51H${x+half-40}l40 51-37 38H${x-half+37}Z`;
return label(x,32,`θ ${fmt(angle,3)}° · 形变示意`) +
`<g stroke-dasharray="7 6">${path(frame,'muted',2)}</g>
      <g transform="rotate(${rotation} 165 126)">
        ${path(frame,'blue',5)}${path(`M${x-half+40} 75l${2*half-77} 89M${x+half-40} 75l-${2*half-77} 89`)}
        ${dot(x,126,7,'blue')}${dot(x-half,126,5,'red')}${dot(x+half,126,5,'red')}
      </g>` +
arrow(x-half,126-half*Math.sin(rotation*Math.PI/180),-90,len) +
arrow(x+half,126+half*Math.sin(rotation*Math.PI/180),90,len) +
label(24,78,'+F','red') + label(307,185,'−F','red') + label(x,222,`±${fmt(F)} N`,'red') +
label(485,60,'扭转刚度') + label(485,100,`${fmt(k)} N·m/°`,'blue') +
ruler(360,143,248,k,0,3000,[[800,'warn'],[2200,'green'],[3000,'blue']]) +
label(360,193,'0','ink','start') + label(608,193,'3000+','ink','end');
}
function suspension([m],[f,k]) {
const top = 72 + 75*m*9.81/(m*9.81+25*k);
let coil = `M104 ${top}v7`;
for (let i=0;i<13;i++) coil += `L${i%2 ? 133 : 75} ${top+8+(175-top)*i/12}`;
return box(36,top-45,136,45,'blue',.14) +
path(`M36 ${top}h136v-45H36Z`) + label(104,top-15,`${fmt(m)} kg`,'blue') +
path(coil+'L104 191v7','red',4) + path('M32 199H176m-132 0-13 15m40-15-13 15m40-15-13 15m40-15-13 15m40-15-13 15m37-15-13 15') +
label(420,40,`偏频  ${fmt(f,2)} Hz`,'blue') +
label(420,76,`轮心刚度  ${fmt(k,2)} N/mm`) +
ruler(216,121,400,f,1,5,[[1.8,'warn'],[3,'green'],[4.5,'blue'],[5,'red']]) +
label(255,174,'偏软','warn') + label(356,174,'无空套合理','green') +
label(490,174,'强空套','blue') + label(587,174,'过硬','red') +
[1.8,3,4.5].map(n=>label(216+100*(n-1),217,n)).join('');
}
function speed([rpm,...gear],[v]) {
const maxN = Math.max(15000,rpm);
const end = tools[4][7](maxN,...gear)[0][1];
const maxV = Math.max(160, v*1.15);
const y = n => 192 - 142*n/maxV;
const px = 54 + 340*rpm/maxN, py = y(v);
return box(54,y(130),340,y(95)-y(130),'green',.21) +
path('M54 43V192H400','ink',2) +
path(`M54 192L${54+340*Math.min(1,maxV/end)} ${y(Math.min(maxV,end))}`,'blue',5) +
`<g stroke-dasharray="6 5">${path(`M54 ${py}H${px}V192`,'red',2)}</g>` + dot(px,py,8,'red','surface') +
label(24,29,`v · ${fmt(maxV,0)} km/h`,'ink','start') + label(38,222,'0') +
label(397,222,`n · ${maxN} rpm`,'ink','end') +
label(516,57,`${fmt(rpm)} rpm`,'red') + label(516,94,`${fmt(v,2)} km/h`,'blue') +
label(516,159,'常用极速','green') + label(516,196,'95–130 km/h','green');
}
function logging(values,[mb,rate]) {
const c = mb < 5 ? 'muted' : mb <= 50 ? 'green' : mb <= 150 ? 'blue' : 'red';
const fill = 106*Math.min(1,mb/1000);
return path('M42 21H148L182 55V217H42Z','blue',4,'var(--surface)') +
[56,76,96,116,136].map(x=>box(x,33,12,27,'warn')).join('') +
box(54,98,116,106,c,.1) + box(54,204-fill,116,fill,c,.6) +
label(112,90,'SD · 1 GB','blue') + label(112,144,`${fmt(mb/10,2)}%`,c) +
label(112,184,mb>1000 ? '超容量' : '已占用',c) +
label(419,36,`写入  ${fmt(rate,2)} kB/s`,'blue') +
box(228,55,380,13,'blue',.14) + box(228,55,380*rate/(rate+32),13,'blue') +
label(419,110,`记录  ${fmt(mb,2)} MB`,c) +
ruler(228,146,380,mb,0,200,[[5,'muted'],[50,'green'],[150,'blue'],[200,'red']]) +
label(276,200,'5–50','green') + label(418,200,'50–150','blue') + label(560,200,'>150','red');
}
function aero(values,[down,drag]) {
const ld = drag > 0 ? down/drag : null;
const length = force => 123*force/(force+320);
return path('M24 64Q53 44 142 65L286 47Q221 85 112 94Q35 100 24 64Z','blue',4,'var(--surface)') +
path('M35 69Q91 94 260 56','muted',1.5) + arrow(135,73,90,length(down)) +
arrow(135,73,0,length(drag),'blue') + dot(135,73,4,'ink','ink') +
label(161,31,`阻力  ${fmt(drag)} N`,'blue') + label(161,225,`下压力  ${fmt(down)} N`,'red') +
`<g stroke-dasharray="6 4">${path(`M29 ${73+length(118)}H310`,'green',2)}</g>` +
label(229,139,'12 kg 自重','green') + label(229,171,'≈ 118 N','green') +
label(477,60,'气动效率') + label(477,102,ld == null ? 'L/D  —' : `L/D  ${fmt(ld,2)}`,'blue') +
(ld == null ? label(477,166,'阻力为零','warn') :
ruler(347,146,260,ld,0,4,[[1.8,'warn'],[3,'green'],[4,'blue']]) +
label(347,194,'0') + label(464,194,'1.8') + label(542,194,'3') + label(607,194,'4+'));
}
function skidpad([radius],[g,speed]) {
const r = 46 + 45*radius/(radius+10);
const x = 121 + r;
return `<circle cx="121" cy="115" r="${r}" fill="none" stroke="var(--line)" stroke-width="28"/>
      <circle cx="121" cy="115" r="${r}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="9 7"/>` +
path('M110 115h22M121 104v22','ink',2) +
box(x-10,94,20,42,'blue') + box(x-7,100,14,8,'surface') +
arrow(x,94,-90,85*speed/(speed+24),'blue') + arrow(x,115,180,r*g/(g+.55)) +
label(121,226,`R ${fmt(radius,2)} m`) + label(435,42,`切向速度  ${fmt(speed)} km/h`,'blue') +
label(435,83,`向心加速度  ${fmt(g,2)} g`,'red') +
ruler(264,126,346,g,.5,2.2,[[1.1,'warn'],[1.2,'muted'],[1.7,'green'],[2.2,'blue']]) +
label(319,184,'磨合','warn') + label(473,184,'常见热熔胎','green') + label(473,218,'1.2–1.7 g','green');
}
const diagrams = [
['suspension',2,axles], ['chassis',6,torsion], ['suspension',5,suspension],
['braking',1,(v,r)=>axles(v,r,true)], ['braking',5,speed],
['ev',6,logging], ['aero',1,aero], ['suspension',6,skidpad]
];
function card(i) {
if (!diagrams[i]) return '';
const [slug,stage] = diagrams[i];
const wf = seriesWorkflows[slug];
return `<figure class="calc-visual">
      <svg viewBox="0 0 640 240" data-calc-visual="${i}" role="img" aria-label="${tools[i][1]}示意图"></svg>
      <figcaption><span>${wf.shortName} · ${wf.stages[stage-1].shortTitle}</span>
        <a class="chip-link" href="#series/${slug}/${stage}">配套全流程动画专题 →</a>
      </figcaption></figure>`;
}
function update(i,values,rows,validFields) {
const svg = $('[data-calc-visual]');
if (!svg) return;
svg.innerHTML = rows || (i === 3 && validFields)
? diagrams[i][2](values, rows ? rows.map(row=>row[1]) : [])
: label(320,128,'请检查输入参数','red');
}
return {card,update};
})();
function frameDiagram(index) {
const datum = '<path class="dash" d="M345 155L615 58"/>';
const hoops = '<path class="draw" d="M365 326L345 155M590 326L615 58"/>';
const driver = `<g class="driver">
    <path d="M561 186L578 200L528 309Q514 322 486 314L351 277L231 310L222 292L350 247L485 277L521 195Z"/>
    <path d="M543 207L477 245L414 197" fill="none" stroke-width="16"/>
    <circle cx="541" cy="159" r="33"/><path d="M509 151H542L531 165H510" fill="var(--surface)"/>
    <path d="M397 219L428 175M412 197L351 210" fill="none" stroke-width="7"/>
  </g>`;
const nodes = [[170,235],[170,326],[345,155],[353,226],[365,326],[599,226],[590,326],[615,58],[743,222],[825,312],[825,222]];
const layers = [
`<path fill="url(#zoneA)" d="M65 326V254L170 235L345 155L365 326Z"/>
     <path fill="url(#zoneB)" d="M345 155L615 58L590 326H365Z"/>
     <path fill="url(#zoneA)" d="M615 58L743 222H825V312L590 326Z"/>
     <path class="draw" d="M170 326V235L345 155L365 326L599 226L615 58L743 222L590 326H170"/>
     <text x="152" y="380">前隔板区</text><text x="418" y="380">座舱保护区</text><text x="670" y="380">动力舱后部</text>
     <path class="thin" d="M90 150V84M90 150H39" marker-mid="none" marker-end="url(#tip)"/><text x="46" y="181">+X</text><text x="75" y="73">+Z</text>`,
`${hoops}${datum}<text x="213" y="134">前环</text><path class="thin" d="M270 131L345 155M685 58V326M672 58H698M672 326H698"/>
      <text x="638" y="43">主环</text><text x="706" y="183">主环高度</text><text x="291" y="64">头盔防滚基准线</text>
      <path class="thin" d="M405 77L448 118"/><text x="360" y="385">主环 · 整根连续冷弯管</text>`,
`<path class="draw" d="M615 58L743 222L590 326L599 226Z"/>
      <path class="flow" d="M623 69L733 210M726 234L607 315M598 242L592 309"/>
      <text x="680" y="95">轴向拉压</text><text x="653" y="383">共点传力</text>
      <path class="dash" d="M365 326L541 226M541 211V241M541 206H600"/>
      <circle class="pulse" cx="541" cy="226" r="10"/><path class="thin" d="M541 215L440 89H196"/>
      <text x="191" y="72">节点偏心 → 附加弯矩</text><text x="560" y="196">e</text>`,
`<path class="draw" d="M170 235V326M159 230V331"/>
      <path class="flow" d="M25 280H144M180 231L332 161M185 326H350"/>
      <path class="thin" d="M111 249L99 142H47M159 228V99H220M170 332L206 370H288"/>
      <text x="40" y="130">吸能器 IA</text><text x="150" y="84">防侵入板 AIP</text>
      <text x="221" y="400">前隔板</text><text x="385" y="145">上纵梁</text><text x="385" y="378">下纵梁</text>`,
`<path fill="url(#zoneB)" d="M353 226H599L590 326H365Z"/>
      <path class="draw" d="M353 226H599L365 326H590"/>
      <path class="dash" d="M337 214H613L603 339H350Z"/>
      <text x="386" y="196">上侧撞管</text><text x="399" y="381">下侧撞管</text>
      <path class="thin" d="M478 278L645 159H785"/><text x="657" y="144">对角斜撑</text>
      <text x="79" y="83">左右两侧 · 最低防侵入包络示意</text>`,
`${datum}${hoops}${driver}
      <path class="thin" d="M509 96L521 129M499 100L519 92M511 133L531 125M514 112L646 110"/>
      <text x="655" y="117">≥ 50 mm</text>
      <path class="flow" d="M480 212Q425 87 289 52"/>
      <text x="66" y="51">5 秒独立离车</text><text x="87" y="162">方向盘快拆</text>
      <path class="thin" d="M192 166L412 197M546 161L675 173M382 233V258M382 246H586M586 233V258"/>
      <text x="685" y="180">Percy 示意</text><text x="370" y="383">座舱开口 · 实测通行</text>`
];
return `<svg class="frame-sheet" viewBox="0 0 920 440" role="img" aria-label="桁架式钢管车架侧视示意，车头向左，非比例图">
    <defs>
      <pattern id="grid9" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="currentColor" opacity=".12"/></pattern>
      ${['A','B'].map((id,i)=>`<linearGradient id="zone${id}" x2="0" y2="1"><stop stop-color="var(--${i?'red':'blue'})" stop-opacity=".04"/><stop offset="1" stop-color="var(--${i?'red':'blue'})" stop-opacity=".32"/></linearGradient>`).join('')}
      <marker id="tip" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="var(--red)"/></marker>
    </defs>
    <rect width="920" height="440" fill="url(#grid9)"/>
    <g class="skeleton" opacity="${index===0?1:.48}">
      <path stroke-width="1" stroke-dasharray="12 6" d="M36 347H884"/>
      <path stroke-width="6" d="M170 326V235L345 155L365 326H590L615 58L743 222H825V312L590 326H170L353 226H599L365 326M170 235L365 326M599 226L825 222L743 317L599 226M590 326L743 222L825 312"/>
      <path stroke-width="3" fill="url(#zoneA)" d="M68 255L159 238V324L68 308ZM84 253V310M101 249V313M118 246V317M135 243V320"/>
      ${nodes.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="var(--surface)" stroke-width="3"/>`).join('')}
    </g>
    ${index<2 ? `<g opacity=".28">${driver}</g>` : ''}
    <g data-layer="${index+1}">${layers[index]}</g>
  </svg>`;
}
const diagramRenderers = {frame:frameDiagram};
function renderExplainer(v) {
const d = videoExplainers[v.bv];
const episodes = [v,...d.series];
const external = (ep,label) => `<a href="${biliUrl(ep)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
return `<section class="explainer" data-bv="${v.bv}">
    <h2>互动动画图解</h2><p class="ex-note">${d.notice}</p>
    <div class="ex-controls">
      <div>${d.steps.map((s,i)=>`<button data-step="${i}" aria-label="${pad(i+1)} · ${s[0]}">${pad(i+1)}</button>`).join('')}</div>
      <div><button data-nav="-1">上一步</button><button data-play>自动演示</button><button data-nav="1">下一步</button></div>
    </div>
    <div class="ex-stage"></div>
    <p class="ex-note">示意图不按比例绘制。具体尺寸与管材规格以当季 FSCC 正式规则为准。</p>
    <h2>车架设计全流程路线图</h2>
    <div class="ex-route">${d.route.map(([name,out,nums,chapter],i)=>`<div>
      <b>${i+1} · ${name}</b><p>${out}</p><div>${nums.map(n=>{
        const ep = episodes.find(e=>e.title.startsWith('【'+n+'】'));
        return ep===v ? '01 当前页' : ep ? external(ep,n) : '';
      }).join(' / ')}　<a href="#chapter/${chapter}">原书</a></div></div>`).join('')}</div>
    <div class="ex-bottom">
      <section class="ex-check"><h2>1 分钟车检自查</h2><output></output>
        <progress max="${d.checks.length}" value="0" aria-label="自查进度"></progress>
        ${d.checks.map(([q,h,id])=>`<div><label><input type="checkbox"> ${q}</label><small>${h} <a href="#chapter/2/${id}">查阅 ${id} →</a></small></div>`).join('')}
        <p class="ex-note">勾选仅记录自查进度，正式车检以裁判判定为准。</p>
      </section>
      <section class="ex-series"><h2>同系列全流程连载（【01】→【08】）</h2>
        <b>正在查看第 01 集 · ${v.durationText}</b>
        ${d.series.map(ep=>external(ep,escapeText(ep.title)+' · '+ep.durationText)).join('')}
      </section>
    </div>
  </section>`;
}
function mountExplainer(signal, reduced) {
const root = $('.explainer');
const d = videoExplainers[root.dataset.bv];
const play = root.querySelector('[data-play]');
const buttons = [...root.querySelectorAll('[data-step]')];
let timer, index = Number(root.dataset.index || 0);
function show(n) {
index = (n + buttons.length) % buttons.length;
root.dataset.index = index;
buttons.forEach((b,i)=>{
b.setAttribute('aria-pressed',i===index);
if (i===index) b.classList.add('visited');
});
const [title,...copy] = d.steps[index];
root.querySelector('.ex-stage').innerHTML = `<h3 aria-live="polite">${pad(index+1)} · ${title}</h3>
      ${diagramRenderers[d.diagram](index)}
      <div class="ex-cards">${copy.map((text,i)=>`<div><b>${['规则红线','工程师思维','小白大白话'][i]}</b><p>${text}</p></div>`).join('')}</div>`;
}
function pause() {
clearInterval(timer);
timer = null;
play.textContent = '自动演示';
}
play.disabled = reduced;
play.title = reduced ? '减少动效模式下请手动切换' : '';
root.addEventListener('click', e=>{
const b = e.target.closest('button');
if (!b) return;
if (b===play && !timer && !reduced) {
timer = setInterval(()=>show(index+1), 8000);
play.textContent = '暂停';
} else {
pause();
if (b!==play) show(b.dataset.nav ? index+Number(b.dataset.nav) : Number(b.dataset.step));
}
},{signal});
function count() {
const n = root.querySelectorAll('input:checked').length;
root.querySelector('progress').value = n;
root.querySelector('output').textContent = `已自查 ${n} / ${d.checks.length} 项` + (n===d.checks.length ? '　PRE-CHECK PASS ✓' : '');
}
root.addEventListener('change', count, {signal});
signal.addEventListener('abort', pause, {once:true});
window.addEventListener('pagehide',pause,{signal});
show(index);
count();
}
function renderChassisWorkflowSvg(stageIndex, subMode = 0) {
const s = seriesWorkflows.chassis.stages[stageIndex];
const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
const line = (d,c='blue',w=3,cls='') =>
`<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" ${cls === 'draw' ? 'pathLength="1200"' : ''} class="${cls}"/>`;
const flow = d => line(d,'red',4,'flow');
const node = (x,y,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--surface)" stroke="var(--green)" stroke-width="4"/>`;
const pulse = (x,y) => `<circle class="pulse" cx="${x}" cy="${y}" r="11"/>${node(x,y)}`;
const tri = 'M110 305V226L310 168L324 305L510 216L540 89L715 207L810 225V305ZM110 226L324 305L310 168M110 305L310 168M510 216L495 305L715 207L810 305M495 305L540 89M310 168L510 216H715V305';
const space = `<g transform="translate(0 30) skewY(-4)">
    ${line('M104 292L221 214L392 158L551 182L792 219L692 311ZM104 292L285 226L392 158M285 226L441 264L551 182M441 264L692 311M221 214L285 226M441 264L392 158M551 182L692 311','muted',3)}
    ${line('M104 292V235L221 157V214M104 235L285 169L392 101V158M285 169V226L104 235M221 157L392 101L551 182M285 169L441 264L466 90L574 28L551 182M466 90L692 311V248L792 156V219M574 28L792 156L551 182M441 264L692 248','blue',4,'draw')}
    ${[[104,292],[221,214],[441,264],[692,248],[792,156]].map(p=>pulse(...p)).join('')}</g>`;
const driver = `<g class="driver">
    <path d="M515 180L555 194L512 297Q499 319 462 310L320 266L185 302L176 273L320 232L460 267Z"/>
    <path d="M528 199L452 235L380 184" fill="none" stroke-width="16"/>
    <circle cx="525" cy="141" r="34"/><path d="M492 135H530L516 149H492" fill="var(--surface)"/>
    <path d="M362 212L398 157M380 184L306 204" stroke-width="8"/></g>`;
let art;
switch (s.id) {
case 1:
art = `<path fill="var(--blue)" opacity=".1" d="M48 321V255L150 232L310 152L330 321ZM568 321L606 56L741 218H850V321Z"/>
        <path fill="var(--green)" opacity=".13" d="M310 152L606 56L568 321H330Z"/>
        ${line('M48 321V255L150 232V321H850V218H741L606 56M150 232L310 152M150 321L310 152M150 232L330 321L582 221L741 218L568 321L850 218M330 321L310 152M320 226H582L741 321','muted',4)}
        ${driver}${line('M330 321L310 152M568 321L606 56','red',6,'draw')}
        ${line('M310 152L606 56','blue',2,'dash')}${line('M525 83V107M516 83H534M516 107H534','green')}
        ${flow('M441 207Q420 12 239 72')}
        ${label(46,55,'5s · 独立离车','red')}${label(244,138,'前环','red')}${label(614,52,'连续冷弯主环','red')}
        ${label(394,52,'头盔净空 ≥50 mm','green')}${label(55,374,'前隔板 · IA / AIP')}${label(377,374,'座舱保护区','green')}${label(692,374,'后部动力舱')}`;
break;
case 2:
art = `<path fill="var(--green)" opacity=".15" d="M507 139L52 56V174Z"/>
        ${line('M52 56L507 139L52 174','green',2)}
        ${line('M120 330H690M437 326H514L585 183M514 326H628M582 326A68 68 0 0 0 545 265','ink',4)}
        ${line('M131 307Q136 209 308 215L410 158Q469 54 543 81Q597 102 562 187L509 318H421L314 284Z','blue',2,'dash')}
        ${driver}${line('M144 257L160 305H211L190 244M349 234A83 83 0 0 1 409 137','green',5)}
        <path fill="var(--blue)" opacity=".2" d="M528 198L831 183V272Z"/>
        ${line('M528 198L831 183M528 198L831 272','blue',2,'dash')}
        ${line('M574 96V186M585 106L722 72L585 169L704 148L722 72M585 106L704 148','red',6,'draw')}
        ${label(59,45,'视线锥','green')}${label(254,85,'方向盘可达弧','green')}${label(548,43,'头枕背板 · 三向三角支撑','red')}
        ${label(660,234,'肩带锚点角度带','blue')}${label(85,372,'踏板行程','green')}${label(277,407,'5%–95% 车手包络','blue')}${label(556,371,'座椅倾角')}`;
break;
case 3:
art = `${label(42,50,'01   冻结悬架 / 动力硬点','green')}${label(42,85,'02   连接空间中心线','red')}
        <g transform="translate(0 60) scale(.86)">${space}</g>
        <circle cx="752" cy="123" r="106" fill="var(--surface)" stroke="var(--blue)" stroke-width="3"/>
        ${line('M678 87L711 130L744 87M711 130V164M682 130H744','green',4)}${node(711,130)}
        ${line('M765 87L789 130H824M813 87V166','red',4)}${pulse(789,130)}
        ${label(687,193,'共点','green')}${label(766,193,'偏心 e','red')}${label(643,263,'M = F × e','red')}
        ${line('M663 196L594 260','blue',2,'dash')}${label(46,409,'硬点坐标 → 杆件交汇 → 偏心检查')}`;
break;
case 4:
art = `${label(55,52,'A   相贯管端 · 鱼嘴口')}${label(514,52,'B   1:1 展开样板示意')}
        <g stroke="var(--blue)" stroke-width="3" fill="var(--surface)">
          <path d="M91 105V281C91 308 223 308 223 281V105Z"/><ellipse cx="157" cy="105" rx="66" ry="19"/>
          <path d="M163 146Q261 196 163 246L350 276V176Z"/><ellipse cx="350" cy="226" rx="25" ry="50"/></g>
        ${line('M163 146Q261 196 163 246','red',6,'draw')}${line('M163 146Q73 196 163 246','blue',2,'dash')}
        <g class="unwrap">${flow('M390 198H494')}</g>${label(404,166,'展开','red')}
        ${line('M522 146V281H862V146M522 99H862M522 89V109M862 89V109','blue')}
        ${[607,692,777].map(x=>line(`M${x} 132V280`,'blue',2,'dash')).join('')}
        ${line('M522 146C550 93 579 93 607 146S664 199 692 146S749 93 777 146S834 199 862 146','red',5,'draw')}
        ${label(620,87,'管周长 πD','blue')}${label(582,254,'沿母线裁开 · 核对比例')}
        ${line('M45 332H875','muted',1)}${label(56,391,'01  点固定位','green')}${label(248,391,'→  02  对称退焊','blue')}${label(466,391,'→  03  焊前 / 点固 / 脱胎三次复测','red')}`;
break;
case 5:
art = `${label(46,45,'1D Beam · 梁单元抽线')}${label(623,45,'合并重合节点','green')}
        ${line('M72 130L193 72L328 130L458 72L590 130L718 72L849 130H72M193 72H718','blue',4)}
        ${[72,193,328,458,590,718,849].map((x,i)=>node(x,i%2?72:130)).join('')}
        ${label(45,185,'第 1 阶弹性振型 · 弯曲示意','red')}
        ${line('M72 254H849','blue',2,'dash')}
        <g class="oscillate">${line('M72 211C286 318 636 318 849 211M72 226C286 333 636 333 849 226','red',5)}</g>
        ${[['muted',45,210],['red',272,268],['green',557,313]].map(([c,x,w])=>line(`M${x} 350h${w}`,c,14)).join('')}
        ${label(45,397,'≈0 Hz · 6 阶刚体模态')}${label(289,397,'路面 / 悬架激振带','red')}${label(570,397,'目标 1 阶弹性模态安全区','green')}`;
break;
case 6:
art = `<g transform="translate(5 42) scale(.69 .8)">${space}</g>
        ${line('M469 222L446 269H492ZM541 146L520 191H562Z','blue',4)}
        <g class="twist">${line('M77 296L158 200','red',7)}${flow('M77 296V170')}${flow('M158 200V330')}</g>
        ${line('M77 296H223M136 296A59 59 0 0 0 115 251','green',3)}
        ${label(45,153,'+F','red')}${label(173,328,'−F','red')}${label(139,278,'θ','green')}${label(45,48,'前减振塔 · 反向力偶')}${label(384,311,'后隔板固定','blue')}
        <rect x="584" y="75" width="308" height="198" rx="8" fill="var(--surface)" stroke="var(--blue)"/>
        ${label(610,116,'扭转刚度','blue')}${label(610,163,'K_t = (F·L) / θ','red')}${label(610,201,'单位  N·m/°')}${label(610,245,'L 为力线间距')}
        ${line('M44 388H400','blue',10)}${line('M481 388H867','green',10)}
        ${label(44,365,'弯曲挠度 δ  ·  同载荷下越小越好','blue')}${label(481,365,'比刚度 K_t / m  ·  越高越好','green')}`;
break;
case 7: {
const load = s.subModes[subMode];
art = `${label(40,43,load.label,'red')}${label(410,43,load.highlight)}
        ${subMode === 1 ? `<g transform="translate(0 43) scale(1 .96)">${space}</g>
          ${flow('M381 147L257 244')}${flow('M572 170L448 267')}
          ${line('M104 345L285 270L441 296L466 127L574 61M104 292L285 270L285 216L441 296L104 345','red',6)}
          ${flow('M106 403V327')}${flow('M693 403V335')}${label(235,397,'弯外侧 · 轮心反力增大','green')}` :
          `${line(tri,'blue',4)}${[142,779].map(x=>`<circle cx="${x}" cy="282" r="49" fill="none" stroke="var(--muted)" stroke-width="5"/>`).join('')}
          ${subMode === 0 ? `${[220,380,540,700].map(x=>flow(`M${x} 70V159`)).join('')}
            ${flow('M142 405V282')}${flow('M779 405V282')}${flow('M314 171L428 199')}${flow('M608 211L490 214')}
            ${flow('M433 305H229')}${flow('M471 305H675')}${label(334,371,'下弦拉伸 · 上弦压缩','red')}` :
          `${flow('M453 114H158')}${flow('M428 254H202')}${flow('M142 413V282')}${flow('M779 356V282')}
            ${line('M110 305V226L310 168L324 305L110 226','red',6,'draw')}${pulse(110,226)}${pulse(324,305)}
            ${label(227,385,'← 车头 · 前轴载荷转移峰值','red')}`}`}`;
break;
}
case 8:
art = `${line(tri,'blue',3)}
        ${line('M110 305L310 168L324 305L510 216L540 89L715 207L810 305M110 305H810','red',8,'draw')}
        ${line('M110 226L495 305L810 225M324 305L715 207','muted',5,'dim')}
        ${label(47,48,'主结构 · 锁定规则下限','red')}${label(564,48,'辅助杆件 · 分级降壁厚复算','blue')}
        ${label(612,155,'虚线 · 待验证冗余杆')}
        ${flow('M810 319C888 418 365 428 206 357')}${label(44,396,'01 · 规则 / SES 复核','green')}`;
}
return workflowSheet(s,subMode,art);
}
function blueprintGrid(id, height) {
return `<defs><pattern id="${id}" width="23" height="23" patternUnits="userSpaceOnUse">
    <path d="M23 0H0V23" fill="none" stroke="currentColor" opacity=".19"/></pattern></defs>
    <rect width="920" height="${height}" fill="url(#${id})"/>`;
}
function workflowSheet(s,subMode,art) {
return `<svg class="frame-sheet workflow-svg" viewBox="0 0 920 440" data-workflow-stage="${s.id}" data-submode="${subMode}"
    role="img" aria-label="${s.title} · ${s.subModes?.[subMode]?.label || s.deliverable}">
    ${blueprintGrid('wf-grid',440)}
    <defs><marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="var(--red)"/></marker></defs>
    <g stroke-linejoin="round" stroke-linecap="round">${art}</g></svg>`;
}
function renderAeroWorkflowSvg(stageIndex, subMode = 0) {
const s = seriesWorkflows.aero.stages[stageIndex];
const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
const line = (d,c='blue',w=3) => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}"/>`;
const flow = d => `<path d="${d}" class="flow"/>`;
const panel = (d,c='blue') => `<path d="${d}" fill="var(--${c})" fill-opacity=".12" stroke="var(--${c})" stroke-width="3"/>`;
const band = (x,y,w,h,c='blue') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" stroke="var(--${c})" stroke-width="2" fill="var(--${c})" fill-opacity=".08"/>`;
const wheel = x => `<g transform="translate(${x} 289) scale(${s.id === 5 ? .85 : 1} 1)" stroke="var(--ink)" fill="var(--bg)">
    <circle r="58" stroke-width="9"/><circle r="40" stroke-width="2"/><circle r="12" stroke-width="5"/>
    ${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -39V-13M0 13V39" stroke-width="5"/>`).join('')}</g>`;
const car = `${line('M34 353H886','muted',2)}
    ${panel('M91 297L150 265L345 209L394 210L438 246L504 246L552 165L595 178L676 222L769 245L774 311L628 330H310L245 308Z')}
    ${line('M320 332H638L737 298M517 239L555 133H570L625 213M760 261L810 130M753 263L797 197','ink',5)}
    ${panel('M361 270L438 247H622L675 296L565 320H340Z','green')}
    ${panel('M70 310L139 291L153 322H65ZM757 121L850 99L865 153L764 166Z')}
    ${line('M72 319L148 304M765 137L854 117M772 150L856 132','blue')}
    ${wheel(233)}${wheel(687)}`;
let art;
switch (s.id) {
case 1:
art = `<g transform="translate(0 63) scale(.7)">${car}</g>
        ${[[28,239,85,77],[211,191,218,125],[517,103,104,114]].map(([x,y,w,h])=>
          `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="9 6"/>`).join('')}
        ${label(35,52,'01 / 侧视限界 · 示意比例','blue')}
        ${label(31,221,'前翼区','red')}${label(241,175,'侧箱区','red')}${label(527,87,'尾翼区','red')}
        ${flow('M46 145H174')}${label(46,122,'来流')}
        ${line('M160 329V344H480V329','green')}${label(219,383,'复核安装点与强度','green')}
        ${band(648,40,244,360)}
        ${label(672,80,'|CL| / CD · 权衡')}
        ${[['下压力','blue',166],['阻力','red',112],['增重','green',72]].map(([name,c,w],i)=>
          label(674,132+76*i,name,c)+line(`M679 ${155+i*76}h182`,'line',10)+line(`M679 ${155+i*76}h${w}`,c,10)).join('')}
        ${label(673,369,'相对示意 · 非实测')}`;
break;
case 2:
art = `${label(44,54,'三段倒置翼 / 来流 →','blue')}
        ${panel('M91 252C95 210 228 274 398 218C298 295 86 322 91 252Z')}
        ${panel('M421 247C412 209 534 226 603 141C591 210 440 287 421 247Z')}
        ${panel('M629 173C604 149 732 123 793 49C771 116 649 200 629 173Z')}
        ${flow('M43 206Q220 246 349 216Q396 202 412 249C435 292 557 232 606 180')}
        ${flow('M309 166Q470 229 578 150Q607 122 621 173Q655 207 774 106')}
        ${flow('M47 295C243 365 487 294 597 223Q732 197 832 66')}
        ${line('M391 112V174L408 225M588 82V119L614 154','green',2)}
        ${label(316,98,'Slot Gap · 缝隙','green')}${label(527,66,'二级襟翼','blue')}
        ${label(144,278,'主翼','blue')}${label(458,238,'一级襟翼','blue')}
        ${line('M709 175Q776 202 828 138M747 186C812 235 885 161 853 141Q828 127 831 163','red',2)}
        <circle class="pulse" cx="747" cy="186" r="10"/>
        ${line('M753 205L784 250','red',2)}${label(650,281,'偏转过大 · 分离风险','red')}
        ${line('M504 283L464 350H161','green',2)}
        ${label(161,387,'气流穿过缝隙，补充下表面近壁流动的动量','green')}`;
break;
case 3:
art = `${label(31,44,'俯视 / 前翼外洗','blue')}
        ${panel('M150 191L362 179L631 140L868 150V290L631 300L362 261L150 249Z')}
        ${panel('M568 164L865 180V260L568 276L645 220Z','green')}
        ${line('M331 103L497 184L409 112M331 337L497 256L409 328','ink',5)}
        ${[61,303].map(y=>`<g transform="translate(306 ${y})">${band(0,0,145,76,'ink')}
          ${[14,38,62].map(t=>line(`M10 ${t}H135`,'muted',4)).join('')}</g>`).join('')}
        ${[0,1,2].map(i=>panel(`M${88+36*i} 91l26 -9v276l-26 -9Q${110+36*i} 220 ${88+36*i} 91Z`)).join('')}
        ${line('M74 96L208 60M74 344L208 380','green',9)}
        ${[0,1].map(i=>`<g transform="${i?'translate(0 440) scale(1 -1)':''}">
          ${flow('M33 158Q158 171 230 83C275 21 368 25 479 35S654 85 785 51')}
          ${flow('M33 188Q172 193 254 147Q275 139 285 151T271 164Q239 163 283 111Q295 65 320 48')}
          ${line('M464 86C559 28 579 149 666 83S819 114 877 67M464 110Q525 78 573 109T692 101T878 104','muted',2)}
          ${line('M212 205Q401 146 534 176L819 200','blue',3)}</g>`).join('')}
        ${label(325,106,'前轮')}${label(325,348,'前轮')}
        ${label(614,142,'轮后低总压区')}${label(590,227,'底板入口 · 洁净区','green')}
        ${label(33,408,'外倾端板','green')}${label(610,408,'外洗 · 绕开前轮','red')}`;
break;
case 4:
art = `${label(36,46,'上路 / 侧箱散热','blue')}
        ${panel('M80 119L290 75L547 91L796 49V95L562 181H292L80 167Z')}
        ${panel('M353 80L407 83L456 181H402Z','green')}
        ${Array.from({length:7},(_,i)=>line(`M${358+i*7} 85l45 91`,'green',2)).join('')}
        ${[116,144].map((y,i)=>flow(`M33 ${y+14}L273 ${y}H534Q609 ${y} 833 ${60+i*24}`)).join('')}
        ${label(355,56,'散热器芯体','green')}${label(89,202,'进风口')}${label(730,144,'热风出口')}
        <defs><linearGradient id="pressure"><stop stop-color="var(--blue)" stop-opacity=".26"/><stop offset="1" stop-color="var(--green)" stop-opacity=".04"/></linearGradient></defs>
        <path fill="url(#pressure)" d="M75 265Q199 325 331 325H480Q643 318 852 234V365H75Z"/>
        ${line('M75 265Q199 325 331 325H480Q643 318 852 234','ink',6)}
        ${line('M40 365H880','muted',4)}
        ${[0,1,2].map(i=>flow(`M36 ${293+27*i}Q200 ${334+10*i} 331 ${334+10*i}H480Q635 ${334+10*i} 868 ${261+43*i}`)).join('')}
        ${label(35,247,'下路 / 底板','blue')}${label(288,260,'喉道 · 低压','blue')}
        ${[335,391,447].map(x=>flow(`M${x} 275v39`)).join('')}
        ${label(597,232,'扩散段 · 压力恢复','green')}
        ${label(201,408,'收缩加速 →')}${label(520,408,'扩压减速 →','green')}`;
break;
case 5: {
const front = [50,65,35][subMode];
const x = 810 - 700*front/100;
const vector = (cx,base,load) => `${line(`M${cx} ${base-load*2}V${base-14}`,'blue',9)}
        <path fill="var(--blue)" d="M${cx-16} ${base-24}h32l-16 26Z"/>`;
art = `<g transform="translate(0 60) scale(1 .85)">${car}</g>
        ${vector(110,303,front)}${vector(810,141,100-front)}
        ${label(39,153,`前翼 ${front}%`,'blue')}${label(628,47,`尾翼 ${100-front}%`,'blue')}
        ${line('M460 154V362','green',3)}<circle cx="460" cy="286" r="15" fill="var(--bg)" stroke="var(--green)" stroke-width="4"/>
        ${line('M442 286H478M460 268V304','green')}
        ${label(481,305,'CoG · 质心','green')}
        <g class="cop-marker" data-x="${x}">${flow(`M${x} 107V255`)}
          <circle cx="${x}" cy="266" r="8" fill="var(--red)"/>
          ${label(x-60,91,'CoP · 合力','red')}</g>
        ${label(38,48,'两翼载荷占比 / 示意')}
        ${label(382,406,['中性平衡','偏前易过转','偏后易推头'][subMode],subMode?'red':'green')}`;
break;
}
case 6:
art = `${label(36,51,'06 / 以赛道数据检验设计假设','blue')}
        ${[35,350,665].map((x,i)=>band(x,86,220,204,['blue','blue','green'][i])).join('')}
        ${Array.from({length:7},(_,i)=>line(`M99 ${115+i*14}h93M${99+i*15.5} 115v84`,'blue',1.5)).join('')}
        ${panel('M74 172Q72 125 220 149Q167 155 85 182Z','green')}
        ${[0,1,2].map(i=>panel(`M387 ${133+i*31}q15 -24 ${133+i*7} -12l-123 23Z`)).join('')}
        ${line('M702 128Q745 103 848 126M702 159Q745 134 848 157M702 190Q745 165 848 188','green',4)}
        ${[128,159,190].map(y=>`<circle cx="702" cy="${y}" r="6" fill="var(--green)"/>`).join('')}
        ${flow('M268 185H336')}${flow('M583 185H651')}
        ${label(68,252,'网格 / y+ 复核')}${label(367,252,'多队方案对照评审')}${label(674,252,'毛线贴片 / 滑行标定')}
        ${flow('M774 304C770 409 559 373 328 373')}
        ${label(54,380,'01 · 规则盒与目标复核','green')}`;
}
return workflowSheet(s,subMode,art);
}
function renderSuspensionWorkflowSvg(index, subMode = 0) {
const s = seriesWorkflows.suspension.stages[index];
const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
const line = (d,c='blue',w=3,attrs='') =>
`<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" ${attrs}/>`;
const dash = d => line(d,'red',2,'stroke-dasharray="8 7"');
const arrow = d => line(d,'red',4,'marker-end="url(#tip)"');
const flow = d => `<path class="flow" d="${d}"/>`;
const dot = (x,y,c='green',r=7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${c})"/>`;
const box = (x,y,w,h,c='blue') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"
    fill="var(--${c})" fill-opacity=".09" stroke="var(--${c})" stroke-width="3"/>`;
let art;
if (index === 0) {
art = `${label(56,44,'联合滑移 · 摩擦圆','blue')}${label(508,44,'同一胎压与温度 · 峰值 μ','blue')}
      ${line('M55 219H395M225 68V370','muted',2)}
      <circle cx="225" cy="219" r="134" stroke="var(--red)" stroke-width="3" stroke-dasharray="9 7" fill="none"/>
      <g class="tire-force">${arrow('M225 219L310 134')}</g>${dot(225,219)}
      ${label(374,249,'Fy')}${label(238,83,'Fx')}${label(60,406,'纵向用力越多，侧向余量越小','red')}
      ${line('M510 85V337H872','muted',2)}${line('M532 117Q668 139 841 232','blue',5)}
      ${[0,.5,1].map(t=>dot(532+272*t+37*t*t,117+44*t+71*t*t)).join('')}
      ${label(528,94,'μ')}${label(751,369,'垂向载荷 Fz')}
      ${label(505,406,'载荷越不均，双胎总抓地力越低','green')}`;
} else if (index === 1) {
art = `${label(46,45,'前视 · 左侧为内轮','blue')}${label(608,45,'横向惯性力 →','red')}
      ${box(305,85,310,134)}${box(182,155,70,130,'ink')}${box(668,155,70,130,'ink')}
      ${line('M252 185L305 153M252 236L305 210M615 153L668 185M615 210L668 236','blue',6)}
      ${dash('M460 75V285M355 137H460M355 246H460')}${line('M365 137V246M356 137H374M356 246H374','green')}
      <g class="lateral-force">${arrow('M460 137H800')}</g>
      ${dot(460,137,'red')}${dot(460,246)}${label(425,118,'CoG')}${label(482,256,'RC','green')}
      ${label(380,195,'h_CG − h_RC')}${line('M90 286H830M90 391H830','muted',2)}
      <g class="inner-load">${box(163,351,108,40,'green')}</g>
      <g class="outer-load">${box(649,301,108,90,'red')}</g>
      ${dash('M125 326H795')}${label(335,319,'静载基准')}${label(288,378,'内轮 −ΔFz','green')}${label(514,378,'外轮 +ΔFz','red')}`;
} else if (index === 2) {
const jump = [0,40,50][subMode], roll = [0,0,4][subMode];
const lx = 460 + Math.sqrt(264**2-jump**2), ly = 285-jump;
const dx = lx-520, dy = ly-205, d = Math.hypot(dx,dy);
const a = (200**2+55**2-135**2-4**2+d*d)/(2*d);
const b = Math.sqrt(200**2+55**2-a*a);
const ux = 520+(a*dx+b*dy)/d, uy = 205+(a*dy-b*dx)/d;
const top = (uy-205)/(ux-520), bottom = (ly-285)/(lx-460);
const ix = (80+520*top-460*bottom)/(top-bottom), iy = 285+bottom*(ix-460);
const camber = Math.atan2(ux-lx,ly-uy)*180/Math.PI;
const rad = roll*Math.PI/180;
const x = 460+(ix-460)*Math.cos(rad)-(iy-285)*Math.sin(rad);
const y = 285+(ix-460)*Math.sin(rad)+(iy-285)*Math.cos(rad);
art = `${label(40,44,s.subModes[subMode].label,'blue')}
      ${label(330,44,'路面外倾 γ = '+(camber+roll).toFixed(1)+'°','red')}
      ${label(597,44,'车身侧倾 '+roll+'°')}
      <g transform="rotate(${roll} 460 285)">
        ${line('M460 285L520 205V109M434 285H460','muted',9)}
        ${dash(`M520 205L${ix} ${iy}L460 285`)}
        ${line(`M520 205L${ux} ${uy}M460 285L${lx} ${ly}`,'blue',9)}
        <g transform="translate(${lx} ${ly}) rotate(${camber})">
          ${box(34,-194,76,252,'ink')}${line('M0 -135V0M0 -68H73','green',10)}
          ${line('M72 -180V44','blue',3)}
        </g>
        ${dot(520,205)}${dot(460,285)}${dot(ux,uy)}${dot(lx,ly)}
      </g>
      <circle class="pulse" cx="${x}" cy="${y}" r="12"/>${dot(x,y,'red')}
      ${label(44,398,`瞬心 IC  (${x.toFixed(1)}, ${y.toFixed(1)})`,'red')}
      ${label(555,101,'上 A 臂','blue')}${label(549,323,'下 A 臂','blue')}
      ${label(655,202,'立柱','green')}${label(485,398,'虚线为摆臂延长线 · 图纸坐标')}`;
} else if (index === 3) {
art = `${label(38,45,'俯视 · 低速纯滚动','blue')}${label(518,45,'侧视 · 车头朝右 →','blue')}
      ${line('M245 146H409V333H245ZM245 146L275 208H379L409 146','blue',4)}
      ${dash('M409 146L55 333H456M245 146L55 333')}
      ${[[245,146,-44.54],[409,146,-27.84],[245,333,0],[409,333,0]].map(([x,y,r])=>
        `<g transform="translate(${x} ${y}) rotate(${r})">${box(-14,-39,28,78,'ink')}</g>`).join('')}
      ${dot(55,333)}${label(34,236,'转弯中心','green')}${label(143,101,'内轮')}${label(363,91,'外轮')}
      ${label(100,403,'内轮转角 ＞ 外轮转角','red')}
      <circle cx="686" cy="226" r="107" fill="none" stroke="var(--ink)" stroke-width="9"/>
      ${line('M520 338H882M686 226V338','muted',2)}${dash('M686 79V226')}
      ${line('M624 78L733 338','blue',5)}${dot(686,226)}${dot(733,338,'red')}
      ${line('M663 171Q675 166 686 166','green')}${label(705,110,'主销后倾角','green')}
      ${flow('M614 246Q664 305 749 257')}${label(494,284,'回正力矩','red')}
      ${line('M686 345V371M733 345V371M686 361H733','green')}
      ${label(632,403,'机械拖距','green')}`;
} else if (index === 4) {
art = `${label(40,46,'轮跳输入 → 摇臂 → 弹簧压缩','blue')}
      <g class="push-link">${box(58,251,73,131,'ink')}${line('M96 330L264 170','blue',9)}${dot(96,330)}</g>
      ${flow('M37 343V239')}${label(143,328,'推杆')}${label(149,367,'轮跳 Δz','red')}
      <g class="rocker-link">${line('M264 170L350 120L330 200Z','blue',8)}${dot(264,170)}${dot(350,120)}</g>
      ${dot(330,200,'green',11)}${label(283,248,'摇臂支点','green')}
      <g class="spring-link">${line('M350 120H534','muted',8)}
      ${line('M362 120L372 93L387 147L402 93L417 147L432 93L447 147L462 93L477 147L492 93L506 120','red',4)}</g>
      ${line('M534 84V156','ink',7)}${arrow('M391 178H480')}${label(380,211,'压缩 Δs','red')}
      ${box(570,64,310,162)}${label(608,110,'MR = Δs / Δz')}
      ${label(608,166,'K_w = K_s × MR²','blue')}${label(608,202,'局部线性近似')}
      ${label(420,290,'目标偏频 · 相同簧上质量','green')}
      ${['blue','green','red'].map((c,i)=>box(420+155*i,315,142,21,c)+label(465+155*i,374,['偏软','常用','偏硬'][i],c)).join('')}`;
} else {
art = `${box(34,52,239,219)}${box(337,52,246,219,'green')}${box(647,52,239,219)}
      ${label(54,91,'K&amp;C 运动学复核','blue')}${line('M67 123V229H245','muted',2)}
      ${line('M79 141Q144 151 229 215','blue',4)}${dash('M79 151L229 199')}
      ${label(90,253,'轮跳 / 外倾')}${flow('M283 158H325')}${flow('M593 158H635')}
      ${label(365,91,'胎面温度 · 示意','green')}
      ${['内','中','外'].map((t,i)=>box(368+69*i,124+i*15,45,85-i*15,['red','green','blue'][i])+label(380+69*i,248,t)).join('')}
      ${label(677,91,'单变量微调','blue')}
      ${['阻尼','胎压'].map((t,i)=>`<g transform="translate(0 ${i*60})">${label(669,152,t)}${line('M737 145H860')}${dot(774+i*51,145,'red',10)}</g>`).join('')}
      ${flow('M767 284C767 393 154 393 154 286')}${label(298,407,'01 · 轮胎目标与外倾复核','red')}`;
}
return workflowSheet(s,subMode,art);
}
function renderEvWorkflowSvg(index, subMode = 0) {
const s = seriesWorkflows.ev.stages[index];
const text = (x,y,t,c='ink') => `<text text-anchor="middle" x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
const line = (d,c='blue',attrs='') => `<path d="${d}" fill="none" stroke-width="3" stroke="var(--${c})" ${attrs}/>`;
const box = (x,y,w,h,c='blue') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"
    fill="var(--${c})" fill-opacity=".07" stroke="var(--${c})" stroke-width="2"/>`;
const dot = (x,y,c,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${c})"/>`;
const flow = (d,c='blue') => line(d,c,`class="flow" style="stroke:var(--${c});marker-end:none"`);
const arrow = (x,y,w,c='blue') => flow(`M${x} ${y}h${w}`,c)+line(`M${x+w-10} ${y-8}l10 8-10 8`,c);
const dash = 'stroke-dasharray="7 7"';
let art;
if (index === 0) {
art = box(32,28,416,94,'green') + dot(68,75,'green',14) +
text(262,66,'TSAL 绿常亮 · 低压已开启','green') + text(262,101,'AIR 与预充均开，箱侧电压低') +
box(472,28,416,94,'red') + `<circle class="ev-flash" cx="510" cy="75" r="14" fill="var(--red)"/>` +
text(702,66,'TSAL 红闪烁 · 低压已开启','red') + text(702,101,'任一母线电容电压超限') +
box(32,154,390,248,'red') + box(498,154,390,248) +
line('M454 151V407M466 151V407','ink',dash) + text(460,258,'隔')+text(460,290,'离') +
text(227,194,'TS 高压域','red') + text(693,194,'LV 低压域','blue') +
box(54,220,154,60,'red') + text(131,257,'TS 电池箱') + arrow(212,250,44,'red') +
box(262,220,136,60,'red') + text(330,257,'HVD','red') +
line('M330 280V302H131V318','red') + text(227,343,'逆变器  →  电机') +
text(227,381,'母线放电 · 主动 / 被动','red') +
['LV 电池','GLVMS','VCU'].map((t,i)=>box(518+i*124,239,102,64)+text(569+i*124,278,t)).join('') +
flow('M620 271H642M744 271H766') + text(693,363,'控制信号跨域需隔离','blue');
} else if (index === 1) {
const fault = [-1,1,4][subMode], state = subMode ? 'red' : 'green';
const xs = [94,246,390,514,674];
const gap = xs[fault];
const downstream = 'H802q5-34 15 0t15 0t15 0t15 0H884V272H38V229';
const chain = 'M38 218V185' + downstream;
art = text(460,54,'SDC  ·  低压串联链路','blue') +
(subMode ? line(`M38 218V185H${gap-26}`)+line(`M${gap+26} 185`+downstream,'muted',dash)
: line(chain,'green') + `<g class="ev-current">${flow(chain,'green')}</g>`) +
xs.map((x,i)=>{
const c = fault===i ? 'red' : !subMode ? 'green' : i>fault ? 'muted' : 'blue';
return text(x,104,['GLVMS','急停 / 过行程','互锁','惯性开关','锁存继电器'][i]) +
(fault===i ? `<circle class="pulse" cx="${x}" cy="185" r="42"/>` + line(`M${x-26} 185l45-34`,c) : '') +
dot(x-26,185,c,7)+dot(x+26,185,c,7);
}).join('') + text(246,249,'E-Stop / BOTS',fault===1?'red':'ink') +
text(674,249,'IMD / BMS / BSPD',fault===4?'red':'ink') +
text(832,104,'AIR 线圈') +
text(832,232,subMode?'失电':'得电',state) +
line('M26 218H50M32 229H44','blue') + text(90,232,'LV','blue') +
box(112,304,696,104,state) + dot(172,356,state,12) +
text(475,345,subMode?'AIR 释放 · 高压切断':'AIR 吸合 · 高压就绪',state) +
text(475,383,['已完成预充 · 全链导通','整链电流为零 · 母线仍可能带电','需人工排查复位，禁止自动重合'][subMode]);
} else if (index === 2) {
const curve = Array.from({length:81},(_,i)=>`${i?'L':'M'}${90+i*5} ${382-140*(1-Math.exp(-i/20))}`).join('');
art = text(112,101,'TS 电池箱','red') + line('M111 73V48H309M361 48H796V95M796 111V166H361M309 166H111V121','red') +
line('M212 48V107H309M361 107H447l10-12 18 24 18-24 18 24 10-12H640V48','blue') +
text(335,87,'预充继电器','blue') + text(490,81,'限流电阻') +
line('M309 166H361','green') +
line('M309 48H361','green','class="ev-main"') +
line('M309 107l46.33 23.61','blue','class="ev-bypass"') +
[48,107,166].map(y=>dot(309,y,'blue')+dot(361,y,'blue')).join('') +
text(253,36,'AIR+') + text(335,151,'AIR−') + line('M765 95H827M765 111H827','red') +
text(689,147,'逆变器母线电容') + line('M90 216V382H505','ink') +
text(193,222,'母线 / 包电压') + text(53,264,'90%','green') +
line('M90 256H490M320 256V382','green',dash) +
line(curve,'blue','class="ev-curve"') + dot(320,256,'green',8) +
text(320,412,'2.3 RC') + text(477,412,'时间') +
box(540,210,348,195) + text(714,246,'≥90% 后切换 · 绿条为闭合','green') +
line('M782 256V394','green',dash) +
['AIR−','Precharge','AIR+'].map((t,i)=>text(612,287+i*46,t) +
line(`M682 ${280+i*46}H858`,'muted') +
line(['M682 280H858','M682 326H798','M782 372H858'][i],'green','style="stroke-width:10"')).join('');
} else if (index === 3) {
art = box(36,36,526,362,'red') + text(299,76,'TS 电池箱 · 串联模组','red') +
line('M66 150H530','red') + Array.from({length:6},(_,i)=>{
const x=98+80*i;
return box(x-29,108,58,84,'red')+text(x,139,`C${i+1}`)+dot(x,175,'blue',4)+
flow(`M${x} 192V253`)+dot(x,253,'blue',4);
}).join('') + box(66,253,466,65) + text(299,294,'BMS 从板 · 单体电压 / 温度采样','blue') +
text(299,366,'通道编号与电芯位置一一对应') + arrow(533,285,82) +
box(620,245,260,132) + text(750,284,'BMS 主板','blue') + text(750,322,'极值判断 · 均衡控制') +
text(750,356,'异常 → 断开 SDC','red') +
line('M530 150H638M577 150V165l-9 6 18 12-18 12 9 6V216H758V166','red') +
box(638,52,242,114) + text(759,94,'IMD 绝缘监测','blue') + text(759,133,'TS 对车架电阻') +
line('M758 216v7m-19 0h38m-31 7h24m-17 7h10','ink');
} else if (index === 4) {
art = text(460,53,'踏板行程一致性 · 软件限扭','blue') +
['APPS 1','APPS 2','急刹信号','大功率信号'].map((t,i)=>{
const y=[82,152,270,340][i];
return box(42,y,166,50)+text(125,y+33,t)+arrow(211,y+25,66);
}).join('') + box(282,82,300,120) + text(432,120,'标定为同一行程尺度') +
text(432,160,'偏差 >10% 且持续超限','red') + arrow(586,141,64) +
box(656,82,222,120) + text(767,122,'VCU 扭矩限制','blue') + text(767,165,'请求归零','red') +
text(460,244,'制动与驱动冲突 · 独立硬件保护','red') +
box(282,270,300,120,'red') + text(432,314,'BSPD 独立判断','red') +
text(432,357,'两条件同时持续成立') + arrow(586,330,64,'red') +
box(656,270,222,120,'red') + text(767,315,'断开 SDC','red') + text(767,357,'AIR 释放');
} else {
art = ['CAN 总线帧','DBC 解码遥测','淋雨绝缘复测'].map((t,i)=>{
const x=156+i*304;
return box(x-122,44,244,116,i===2?'green':'blue')+text(x,89,t,i===2?'green':'blue')+
text(x,132,['ID · 数据 · 时间戳','字节序 · 比例 · 单位','复核前后绝缘记录'][i]);
}).join('') + arrow(282,102,52)+arrow(586,102,52) +
line('M230 211L460 323L690 211','blue') + dot(460,323,'blue') +
text(218,199,'需求分解') + text(702,199,'整车验证','green') +
text(460,254,'V 型开发') + text(460,297,'实现与单测','blue') +
flow('M844 162Q893 377 617 377','green') + line('M630 366l-14 11 14 11','green') +
box(254,350,350,54,'green') + text(429,385,'01 · 高低压架构与规则复核','green') +
line('M254 377Q87 377 87 178M76 191l11-14 11 14','green');
}
return workflowSheet(s,subMode,art);
}
function fabricationMarks() {
const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" text-anchor="middle" style="fill:var(--${c})">${t}</text>`;
const path = (d,c='blue',w=3) => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}"/>`;
const flow = d => `<path d="${d}" class="flow"/>`;
const box = (x,y,w,h,c='blue',r=8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="var(--${c})" stroke-width="3" fill="var(--${c})" fill-opacity=".1"/>`;
const ring = (x,y,r,c='blue',w=3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--${c})" stroke-width="${w}"/>`;
const strip = (t,c='green') => box(40,351,840,60,c)+label(460,389,t,c);
return {label,path,flow,box,ring,strip};
}
function renderBrakingDriveSvg(index, subMode = 0) {
const s = seriesWorkflows.braking.stages[index];
const {label,path,flow,box,ring,strip} = fabricationMarks();
let art;
if (index === 0) {
art = label(222,49,'急刹 · 载荷向前轴转移','blue') +
path('M40 290H428M44 244L60 222L182 194L241 190L265 144H286L321 198L386 207V246H44Z') +
path('M352 205V173H407V187H352M45 251H96M213 189L228 171L241 190','blue',5) +
[116,348].map(x=>ring(x,249,36,'ink',9)+ring(x,249,16)).join('') +
flow('M332 110H129') + flow('M116 281V145') + flow('M348 281V218') +
label(116,325,'前轴 ↑','green') + label(348,325,'后轴 ↓') +
path('M492 74V306H881','ink') + label(539,47,'后制动力') + label(823,337,'前制动力') +
path('M492 306Q619 104 869 113','blue',5) + path('M492 306L867 144','green',4) +
label(774,93,'理想 I 曲线','blue') + label(798,218,'实际分配线','green') +
label(609,116,'后轮先抱死甩尾区','red') + label(736,281,'前轮先抱死稳定区','green') +
strip('前轮先锁时仍会失去转向能力 · 车检还需确认四轮均能抱死');
} else if (index === 1) {
const front = [70,60,50][subMode];
const pivot = 230 + 4.6*(100-front);
art = label(139,57,'平衡杆 · 俯视','blue') + label(731,57,'等径主缸 · 相对管压') +
label(pivot,47,'踏板力 F_p','red') + flow(`M${pivot} 62V118`) +
path('M230 128H690','blue',13) + ring(pivot,128,13,'red',7) +
label(pivot,181,'支点','red') +
[front,100-front].map((p,i)=>{
const x = i ? 690 : 230;
return path(`M${x} 138V217`,'ink',7) + box(x-98,205,196,52) +
label(x,239,i?'后主缸 · P_r':'前主缸 · P_f','blue') +
flow(`M${x} 259V288`) + box(x-163,292,326,37,'ink') +
`<rect x="${x-160}" y="295" width="${3.2*p}" height="31" rx="5" fill="var(--blue)" opacity=".65"/>` +
label(x+122,318,p+'%');
}).join('') + strip(['前轴先抱死 · 方向可控（直线姿态，转向受限）','四轮接近同步临界','后轴先抱死 · 易甩尾失稳'][subMode],subMode===2?'red':'green');
} else if (index === 2) {
art = label(223,47,'对置活塞 · 制动盘剖面','blue') +
box(208,84,30,225,'red',2) + path('M84 211V68H362V211','blue',12) +
box(82,137,91,70) + box(274,137,91,70) + box(177,116,20,112,'ink') + box(249,116,20,112,'ink') +
flow('M101 172H172') + flow('M346 172H275') +
[0,1,2].map(i=>path(`M${183-i*23} 245q-28 31 0 62M${263+i*23} 245q28 31 0 62`,'red')).join('') +
label(222,337,'热扩散 · ΔT = Q / (mc)','red') + label(676,47,'踏板盒 · 固定点反力','blue') +
box(493,270,373,25) + path('M560 267L644 92M610 171H768M766 132V267','blue',10) +
box(634,75,66,32) + box(681,146,81,50) + ring(560,264,13,'green',6) +
flow('M506 92H625') + [525,825].map(x=>ring(x,282,7,'green')+flow(`M${x} 337V298`)).join('') +
label(674,331,'底板反力锚点','green') + strip('脚感发软或有绵感时，检查底板挠度、油路排气和软管膨胀');
} else if (index === 3) {
art = label(159,47,'立柱 Upright','blue') + label(437,47,'背靠背角接触轴承') + label(764,47,'轮毂 Hub','blue') +
path('M158 61L286 105M763 60L641 109') +
box(269,98,278,47) + box(269,269,278,47) + box(71,191,565,32,'ink') +
path('M297 180H615V96H642V316H615V235H297','blue',10) +
[342,474].map((x,i)=>[158,256].map(y=>ring(x,y,18,'green',5)+
path(`M${x-30} ${y+(i?1:-1)*(y<200?30:-30)}L${x+30} ${y-(i?1:-1)*(y<200?30:-30)}`,'green',2)).join('')).join('') +
box(568,71,16,103,'red',2) + box(568,241,16,97,'red',2) +
label(134,170,'半轴')+label(173,305,'制动盘','red')+path('M224 299L252 331H565','red',2) +
flow('M851 206H656') + label(763,181,'过弯轴向力 F_a','red') +
flow('M695 330V239') + label(796,313,'径向载荷 F_r','red') +
flow('M231 237A75 75 0 0 1 264 137') + label(134,102,'偏置力矩','red') +
strip('装配复核 · 定位肩 → 套圈配合 → 预紧与端跳');
} else if (index === 4) {
art = label(155,50,'内轮 · 短弧') + label(765,50,'外轮 · 长弧') + label(460,50,'摩擦片式 LSD','blue') +
flow('M82 273Q43 185 128 103') + flow('M840 312Q914 155 759 79') +
path('M160 203H760','blue',13) + box(307,112,306,182) +
[161,759].map(x=>box(x-37,130,74,146,'ink',20)+
[152,178,228,254].map(y=>path(`M${x-24} ${y}h48`,'ink',4)).join('')).join('') +
[361,530].map(x=>[0,1,2,3].map(i=>box(x+i*12,141,7,124,i%2?'green':'blue',2)).join('')).join('') +
path('M410 204l10 -27 16 54 16 -54 16 54 16 -54 16 54 16 -54 11 27','ink') +
flow('M288 162H351')+flow('M632 162H578')+label(460,327,'预载弹簧与摩擦片组','green') +
box(35,353,414,57,'red') + label(242,390,'低预载 · 出弯内轮易滑转','red') +
box(471,353,414,57) + label(678,390,'高预载 · 直线及入弯锁止趋势','blue');
} else {
art = label(258,48,'直线急刹 · 对齐四路轮速','blue') + box(40,80,441,177) +
path('M54 168H459','ink',2) + box(293,124,144,89) +
[286,414].map(x=>[105,206].map(y=>box(x,y,38,25,'ink')+path(`M${x-101} ${y+12}h95`,'red',6)).join('')).join('') +
flow('M75 168H237') + label(261,297,'同步或前轴先锁 → 确认四轮抱死','green') +
label(693,48,'踏板自由行程与脚感','blue') + box(538,81,339,176) +
path('M576 231H837M616 224L679 114','blue',9) + ring(616,223,10,'green',6) +
path('M616 224L736 114','green',4) + flow('M688 100Q721 92 750 108') +
label(789,184,'接触点','green') + label(705,297,'复测行程、回位与刚度') +
flow('M844 320Q844 386 760 386H589') + box(80,355,500,59,'green') +
label(330,393,'01 · 制动分配与目标复核','green');
}
return workflowSheet(s,subMode,art);
}
function renderMachiningWorkflowSvg(index, subMode = 0) {
const s = seriesWorkflows.machining.stages[index];
const {label,path,flow,box,ring,strip} = fabricationMarks();
let art;
if (index === 0) {
art = label(167,66,'立柱 · 摇臂 · 支架','blue') +
box(54,105,226,205) + path('M94 154L218 131L250 261L139 285Z') +
ring(165,207,43) + ring(119,172,10) + ring(220,245,10) +
label(167,362,'毛坯形状与余量') + flow('M286 210H350') + path('M353 41V395');
['车削｜回转轴肩','铣钻｜立柱型腔与孔系','激光｜薄板轮廓','水刀｜厚板冷切割','线切割｜导电材料窄缝','折弯｜板件成角','切管｜桁架下料'].forEach((t,i)=>{
const y=41+i*59;
art += flow(`M355 ${y}H441`) + box(454,y-22,410,44,i<2?'blue':'green') + label(659,y+7,t);
});
} else if (index === 1) {
art = label(225,43,'× 尖内角 · 过深盲槽','red') + label(690,43,'✓ 圆角 · 倒角让位','green') +
path('M38 130H177V293H273V130H409V320H38Z','red',4) +
path('M504 130H584L600 146V190Q600 242 652 242H728Q780 242 780 190V146L796 130H878V320H504Z','green',4) +
box(150,76,150,100,'red') + box(205,176,40,93) + box(616,66,148,50) + box(661,116,58,123) +
ring(176,150,27,'red') + ring(274,150,27,'red') + flow('M112 182V267') + flow('M690 135V216') +
label(225,116,'刀柄干涉','red') + label(690,289,'合理悬伸 · R ≥ 腔深/3','green') +
strip('初筛建议 · 孔深 ≤ 4D，薄壁留支撑，复查刀柄扫掠范围');
} else if (index === 2) {
const [shaft,lo,hi,part] = [['g6',-20,-7,'踏板滑动导向轴'],['k6',2,15,'摇臂定位销'],['p6',22,35,'支架压入衬套']][subMode];
const signed = n => n>0 ? '+'+n : String(n);
const y = n => 230-5*n;
art = label(280,33,'ISO 286 · Ø25 mm · 偏差 / μm') +
path('M88 48V335M88 230H535','ink',2) +
[-20,0,20,35].map(n=>label(48,y(n)+7,signed(n))+path(`M80 ${y(n)}h16`,'ink')).join('') +
box(128,y(21),166,105,'blue',2) + label(211,168,'基准孔 H7','blue') + label(211,201,'0 … +21') +
`<g class="mach-shaft" style="--shift:${hi*5}px" transform="translate(0 ${y(hi)})">` +
box(336,0,176,65,'red',2) + label(424,22,'轴 '+shaft,'red') + label(424,55,signed(lo)+' … '+signed(hi)) + '</g>' +
box(566,74,318,213,'green') + label(725,118,s.subModes[subMode].label,'green') +
label(725,171,'孔 − 轴 / μm') + label(725,211,signed(-hi)+' … '+signed(21-lo),'green') +
label(725,259,'示例 · '+part) + strip(['始终有间隙 · 最小 7 μm','可能松也可能紧 · 逐件复核','始终过盈 · 压入前校核环向应力'][subMode]);
} else if (index === 3) {
art = label(120,48,'材料状态') + label(371,48,'屈服强度 / MPa') + label(648,48,'可焊性') + label(811,48,'零件');
[['6061-T6',200,400,'较好','支架'],['7075-T6',400,600,'慎用熔焊','立柱'],['4130 铬钼钢',460,460,'工艺评定','车架管']].forEach(([name,l,h,w,part],i)=>{
const y=123+i*87;
art += label(120,y+7,name,'blue') + path(`M216 ${y}h310`,'ink',1) +
box(216+l/2,y-13,Math.max(5,(h-l)/2),26,'blue',1) +
label(370,y-25,l===h?'460 样本':l+' – '+h) + label(648,y+7,w) + label(811,y+7,part,'green');
});
art += flow('M216 323H520') + strip('喷砂与阳极氧化前 · 标明配合孔、螺纹和接地面的遮蔽范围');
} else if (index === 4) {
art = label(224,46,'3–2–1 · 定位基准','blue') + label(690,46,'对称退焊 · 分段控热','blue') +
box(66,154,300,154) + path('M66 154L140 98H440L366 154M440 98V252L366 308') +
[[110,310],[296,262],[322,310],[172,96],[363,96],[402,227]].map(([x,y],i)=>ring(x,y,15,'green',4)+label(x,y+7,i+1)).join('') +
flow('M105 206H318') + label(179,256,'进刀方向') +
box(508,102,360,86) + box(508,204,360,86) + path('M508 196H868','red',4) +
flow('M670 162H542') + flow('M706 162H834') + label(606,136,'①') + label(770,136,'②') +
label(688,255,'交替施焊 · 脱胎复测') + strip('底面 3 点支承 · 侧面 2 点导向 · 端面 1 点止推');
} else {
art = label(460,43,'外协报价 · 材料、装夹、加工、表处和检测分列') +
box(28,83,260,204) + box(343,83,232,204) + box(630,83,260,204,'green') +
label(158,122,'首件检验','blue') + label(459,122,'试装复核','blue') + label(760,122,'安全防护','green') +
path('M77 154V211L96 192V169H240M177 154V210L158 192V169M115 154h125') +
ring(459,184,41) + ring(459,184,25,'green') + path('M694 158H826L813 201H778L760 180L742 201H707Z','green') +
label(158,260,'卡尺 / 千分尺 / 三坐标') + label(459,260,'孔位与间隙') + label(760,260,'护目镜与集尘') +
flow('M293 184H336') + flow('M581 184H624') + flow('M760 294Q760 382 669 382H557') +
box(64,349,479,65,'green') + label(303,390,'01 · 工艺路线与图纸更新','green');
}
return workflowSheet(s,subMode,art);
}
function renderTestingWorkflowSvg(index, subMode = 0) {
const s = seriesWorkflows.testing.stages[index];
const {label,path,flow,box,ring,strip} = fabricationMarks();
let art;
if (index === 0) {
art = path('M148 178L365 136H546L710 158V242L546 264H365L148 222Z', 'blue', 5) +
box(119,107,26,186) + box(718,116,28,168) + box(365,160,128,80,'blue',35) +
path('M246 110V290M634 110V290M350 167V233M300 181V219') +
flow('M254 200H450') + flow('M628 200H485');
for (const x of [246,634]) for (const y of [110,290]) {
art += box(x-45,y-22,90,44,'blue',12) + ring(x,y,9,'green');
}
for (const [x,y,tx,ty,t] of [[246,110,190,53,'轮速'],[350,168,390,53,'转向角'],
[634,88,680,53,'胎温'],[300,215,381,315,'踏板压力'],[461,200,520,315,'IMU']]) {
art += ring(x,y,6,'red') + path(`M${x} ${y}L${tx} ${ty+(ty<100?12:-25)}`,'green') + label(tx,ty,t);
}
art += strip('车头朝左　｜　统一时间戳，核对零点和信号方向');
} else if (index === 1) {
const [track,metric,unit,focus] = [
['M295 187a109 109 0 1 0 -218 0a109 109 0 1 0 218 0a109 109 0 1 1 218 0a109 109 0 1 1 -218 0',
'稳态侧向加速度','|aᵧ| = v² / R','固定半径 R，对照左环与右环的稳定车速'],
['M54 280H119C210 280 148 85 241 85S292 287 382 287S431 97 532 97',
'横摆响应延迟','Δt = t响应 − t转向','用同一触发判据，比较转向输入与横摆响应的时间差'],
['M97 271Q26 246 98 136L146 83Q190 42 260 110T392 110C496 22 579 179 495 261Q468 290 410 264L327 225Q286 206 237 260Q185 315 97 271Z',
'单位里程能耗','e = ΔE / Δs','分段累计能量消耗，结合圈速和温升检查后程衰减']
][subMode];
art = `<g opacity=".18">${path(track,'blue',32)}</g>` + path(track,'blue',7) + flow(track) +
box(572,57,307,250) + label(725,111,s.subModes[subMode].label,'blue') +
label(725,182,metric) + label(725,248,unit,'red') + strip(focus);
if (!subMode) art += label(186,195,'左环') + label(404,195,'右环');
if (subMode===1) for (const [x,y] of [[130,224],[240,135],[381,238],[489,144]]) {
art += path(`M${x} ${y-12}l-10 22h20Z`,'red');
}
if (subMode===2) art += ring(97,271,15,'green',5) + label(300,181,'重复圈 · 22 km');
} else if (index === 2) {
art = label(235,48,'纵向加速度 / g') + label(408,148,'侧向 / g') +
path('M60 192H450M235 67V327','ink',2) + ring(235,192,120) +
flow('M146 250Q209 304 283 274T337 166') +
label(660,53,'分段耗时 − 基准圈（示例）','blue');
for (const [i,dt] of [0.08,0.35,0.12].entries()) {
const y=108+i*86, c=i===1?'red':'blue';
art += label(502,y+7,'S'+(i+1)) + box(544,y-16,dt*625,32,c) + label(826,y+7,'+'+dt.toFixed(2)+' s',c);
}
art += strip('蓝圈为参考包络　｜　回查 S2 红色点迹对应的松刹车位置');
} else if (index === 3) {
art = label(202,52,'车手 A') + label(460,52,'换车手','red') + label(714,52,'车手 B') +
box(68,77,348,28) + box(416,77,88,28,'red') + box(504,77,348,28,'green') +
path('M68 145V293H852M460 108V293','blue',2) + label(186,156,'温升趋势（示意）') +
flow('M69 276C214 210 311 230 420 179Q466 117 503 150T618 192T850 158') +
label(78,327,'0 km') + label(460,327,'约 11 km') + label(823,327,'22 km') +
strip('紧固件点检　｜　出车前核对扭矩记录，收车后检查防松标记');
} else if (index === 4) {
art = label(460,53,'车架扭转刚度　/　从设计目标到台架复测','blue');
['目标','计算 / 仿真','试制','实测','改进'].forEach((t,i)=>{
const x=112+i*174, c=i>2?'green':'blue';
art += ring(x,157,61,c,4) + label(x,164,t,c) +
label(x,265,['刚度门槛','预测扭角','样件图号','扭矩与扭角','修订杆件'][i]);
if (i<4) art += flow(`M${x+66} 157h40`);
});
art += flow('M808 287V319H112V287') + strip('回到目标　｜　相同约束下复测，记录偏差和版本号');
} else {
art = label(246,46,'失效可能性 ↑') + label(271,326,'后果由轻到重 →');
['加强监测','优先验证','沿用基线','准备回退'].forEach((t,i)=>{
const x=58+i%2*186, y=i<2?74:189, c=['blue','red','green','blue'][i];
art += box(x,y,178,106,c) + label(x+89,y+60,t,c);
});
art += flow('M441 184H520') + box(541,74,320,221,'green') +
label(701,125,'知识留任 · 交接包','green') + label(701,190,'标定文件 + 失效记录') +
label(701,247,'新人独立复现基准圈') + strip('回流 01　｜　把未解决的风险写成下一季首测问题');
}
return workflowSheet(s,subMode,art);
}
function renderPowertrainWorkflowSvg(index, subMode = 0) {
const s = seriesWorkflows.powertrain.stages[index];
const {label,path,flow,box,ring,strip} = fabricationMarks();
const core = x => box(x,85,92,220) + Array.from({length:14},(_,i)=>
path(`M${x+6} ${96+i*15}h80`,'blue',2)).join('');
let art;
if (index === 0) {
art = label(460,44,'后车架俯视 · 动力总成定位') +
path('M118 70L276 103H653L803 144V246L653 287H276L118 320ZM118 70L276 287V103L118 320M653 103V287L803 144M653 103L803 246','blue',5) +
box(326,126,266,138,'blue',26) + box(592,166,104,58) +
ring(459,195,36) + path('M403 195H515M459 145V245','red') +
label(459,325,'发动机 / 电机中心','red') + path('M677 166L742 86','green') + label(766,70,'输出轴');
for (const x of [276,653]) for (const y of [103,287]) {
art += flow(`M${x<400?350:568} ${y<200?146:244}L${x} ${y}`) + ring(x,y,13,'green',6);
}
art += strip('四处悬置 → 车架节点　｜　复测输出轴与链轮基准');
} else if (index === 1) {
art = core(735) + label(804,34,'散热水箱') + box(98,93,174,100) + label(185,150,'缸体水套') +
ring(185,270,43) + label(185,277,'水泵') + box(367,111,124,64) + label(429,150,'节温器') +
flow('M185 227V194') + flow('M272 143H367') + flow('M491 143H733') +
flow('M781 159V256') + flow('M735 270H230') +
path('M429 175V238H222','blue',4) + label(365,221,'冷机旁通','blue') +
box(542,30,124,58,'green') + label(604,66,'副水箱','green') + path('M666 59H748V85','green') +
label(493,312,'散热后回泵') + strip('暖机后主循环　｜　水泵 → 缸体 → 节温器 → 水箱 → 水泵');
} else if (index === 2) {
const [heat,air,reach,driver] = [[2,2,235,'风扇主导'],[5,3,135,'高热低风速'],[6,6,46,'迎风压差主导']][subMode];
art = label(460,42,s.subModes[subMode].label+' · '+driver,'blue') +
path('M59 124L348 85H440L618 116M59 266L348 305H440L618 274','blue',4) +
core(348) + ring(529,195,72) + ring(529,195,13,'green',5);
for (let a=0;a<360;a+=60) {
art += `<g transform="rotate(${a} 529 195)">${path('M529 181Q495 133 534 132Q551 149 534 181Z','blue',4)}</g>`;
}
for (let i=0;i<air;i++) {
const y = 195+(i-(air-1)/2)*23;
art += flow(`M${reach} ${y}H341`) + flow(`M444 ${y}H${620+air*9}`);
}
art += label(157,83,'穿芯气流') + label(395,332,'散热芯') + label(537,332,'风扇') +
label(779,109,'排热需求','red') + label(779,232,'穿芯风量','green');
for (let i=0;i<6;i++) {
art += box(704+i*26,134,17,40,i<heat?'red':'muted',2) + box(704+i*26,254,17,40,i<air?'green':'muted',2);
}
art += strip(['检查开扇后的抽风方向与热风回吸','来流偏弱，关注连续绕桩后的水温斜率','核对出口背压与芯体前后压差'][subMode]+'　·　相对示意');
} else if (index === 3) {
art = core(437) + path('M67 145H181L437 85M67 245H181L437 305M529 85L752 142H866M529 305L752 248H866','blue',5) +
label(121,113,'进风口') + label(305,76,'导风罩') + label(483,50,'多孔介质芯体') + label(765,107,'出风负压区') +
ring(397,113,9,'green') + ring(569,113,9,'green') + label(397,324,'静压 P₁','green') + label(569,324,'静压 P₂','green') +
strip('用实测 Δp = P₁ − P₂ 与面速度曲线校准阻力');
for (const d of [-1,0,1]) art += flow(`M63 ${195+32*d}H178L437 ${195+65*d}H529L753 ${195+30*d}H858`);
} else if (index === 4) {
art = label(138,53,'节气门') + label(346,53,'固定喉道 · Ø20 mm','red') + label(720,53,'稳压腔') +
path('M53 85H220L322 122H368L553 85H847V193H553L368 156H322L220 193H53','blue',5) +
path('M114 98L160 180','green',7) + ring(137,139,8) + flow('M59 139H803') +
path('M345 75V121M345 158V201','red') + label(143,278,'等长支管') +
path('M215 232H332Q366 232 396 271M215 310H332Q366 310 396 271M396 271H840','blue',8) +
flow('M220 232H330Q365 232 396 271H832') + flow('M220 310H330Q365 310 396 271') +
path('M485 247V226H817V247M485 295V316H817V295','green',5) + label(652,305,'隔热板','green') +
strip('汽油机尺寸示例　｜　核对当季规则与热态间隙');
} else {
art = label(228,47,'耐久水温 / 圈次') + path('M67 82V296H417') +
path('M67 111H417','red') + label(312,96,'报警阈值','red') +
path('M74 271C176 265 162 162 266 162S340 156 406 157','green',5) +
flow('M74 271C176 265 162 162 266 162S340 156 406 157') +
label(302,213,'趋稳后查余量','green') + label(675,47,'链轮与松边挠度') +
ring(553,185,45) + ring(774,185,83) + ring(553,185,13) + ring(774,185,22) +
path('M545 141L760 103A83 83 0 1 1 760 267Q633 273 545 229A45 45 0 0 1 545 141Z','blue',5) +
flow('M545 141L760 103') + path('M545 229L760 267','green') + flow('M643 207V259') +
label(647,314,'停机断能后点检') + strip('温升或链线异常 → 回到 01 复核安装与风道空间');
}
return workflowSheet(s,subMode,art);
}
const workflowDiagramRenderers = {
powertrain:renderPowertrainWorkflowSvg,
testing:renderTestingWorkflowSvg,
machining:renderMachiningWorkflowSvg,
braking:renderBrakingDriveSvg,
ev:renderEvWorkflowSvg,
frame:renderChassisWorkflowSvg, aero:renderAeroWorkflowSvg, suspension:renderSuspensionWorkflowSvg
};
function couplingPanel(slug) {
const {name,notes} = systemCouplings.nodes[slug];
return `<h3>${name} · 接口约束</h3>
    ${notes.map(note=>`<p>${note}</p>`).join('')}
    <a href="#series/${slug}">进入${name}动画工作室 →</a>`;
}
function renderSystemsCouplingMap(activeSlug = 'chassis') {
const {nodes,links} = systemCouplings;
const svg = `<svg class="frame-sheet coupling-svg" viewBox="0 0 920 340" role="group"
    aria-label="整车系统耦合，选择节点查看接口约束" text-anchor="middle">
    ${blueprintGrid('coupling-grid',340)}
    ${links.map(([from,to,label,dy=0])=>{
      const a = nodes[from], b = nodes[to];
      return `<g data-couple-link="${from} ${to}">
        <path d="M${a.x} ${a.y+dy}L${b.x} ${b.y+dy}"/>
        <text x="${(a.x+b.x)/2}" y="${(a.y+b.y)/2+dy+6}">${label}</text></g>`;
    }).join('')}
    ${Object.entries(nodes).map(([slug,{x,y,name}])=>`<g transform="translate(${x} ${y})"
      role="button" tabindex="0" data-couple-node="${slug}" aria-pressed="${slug===activeSlug}">
      <rect x="-90" y="-43" width="180" height="86" rx="9"/>
      <text y="-6">${name}</text><text y="28">${seriesWorkflows[slug].videos.length} 条视频</text>
    </g>`).join('')}</svg>`;
return `<section class="coupling-map">
    <div><h2>整车系统耦合图 <small>选择系统，查看相互影响</small></h2>${scrollableSheet(svg)}</div>
    <div class="coupling-panel" aria-live="polite">${couplingPanel(activeSlug)}</div>
  </section>`;
}
function mountArticleVisual(id) {
const priorities = [
['安全与完赛','chassis','先验证车架防护和车手逃生，再用耐久测试找出会让赛车退赛的故障。'],
['规则与可靠','braking','按当季规则核查制动双回路，模拟单路失效，记录剩余制动能力。'],
['车手信心','testing','让同一位车手重复跑同一路段。圈速离散大时，先查制动脚感和转向响应。'],
['机械抓地','suspension','固定胎压和轮胎温度，比较不同侧倾刚度下的定圆速度与转向平衡。'],
['轻量化','machining','先称重，再核对载荷路径。减掉材料后，复查刚度、强度和加工余量。'],
['空套与高阶电控','aero','保留基准车设定，逐项试装空套或启用控制策略，用分段计时验证收益。']
];
const temperatures = [
['理想均匀',[76,75,74],'三点温度接近。记录热胎压和圈速，保留这组设定作对照。'],
['胎压过高',[69,86,68],'中间比两肩热。先核对热胎压，若偏高，在厂商允许范围内小幅降压复测。'],
['胎压过低',[84,66,83],'两肩比中间热。先核对热胎压，若偏低，在厂商允许范围内小幅升压复测。'],
['负外倾过大',[88,76,64],'从内到外逐渐变冷。核对前束和外倾角，试着减小负外倾，再跑同一路段。']
];
const cards = {
0: {title:'造车先解决哪一层？', note:'从上往下选一层，查看下一步要验证的事。'},
1: {draw:team, title:'新队第一年，缺什么就先找谁？', slug:'chassis', modes:['缺人手','缺预算','缺加工'],
note:'把最小可行的样车定为首年目标。每周碰头时，核对负责人、费用和下一次交付日期。'},
2: {draw:grip, title:'外轮多抓的，能补回内轮丢的吗？', slug:'suspension', range:['载荷转移 ΔFz',0,90,5,60,'%'],
note:'教学模型取整车 300 kg、前后轴均载。转移量按单轮静载的百分比计算，轴荷不变。'},
3: {title:'双叉臂的瞬心 IC 在哪里？', slug:'suspension', stage:2, modes:['静平衡','压缩','侧倾'],
note:'沿上下摆臂的虚线找交点。图中坐标仅用于比较姿态。'},
4: {title:'换个工况，力沿哪些杆件传递？', slug:'chassis', stage:6, modes:['垂向弯曲','急转弯','紧急制动'],
note:'先给强度、允许变形和质量定目标，再比较三种构型。沿受力路径检查接头偏心，最后用台架实测核对仿真。'},
5: {draw:section, title:'钢材用量不变，增大外径有什么用？', slug:'chassis', range:['外径 D',20,40,1,30,' mm'],
note:'与直径 20 mm 的实心棒等长、同材、等截面积。答辩可比较抗弯刚度，车检还要按当季规则复核壁厚、材料与等效裕量。'},
6: {title:'移动平衡杆支点，哪一轴先抱死？', slug:'braking', stage:1, modes:['前压 70%','前压 60%','前压 50%'],
note:'假设动态轴荷前后比为 60∶40，主缸等径，两轴制动增益和附着系数相同。实车要结合管压、轮速和温升复测。'},
7: {draw:aero, title:'尾翼要跑多快才能抵平自重？', slug:'aero', range:['车速 v',20,120,1,60,' km/h'],
note:'假设无风，ρ = 1.225 kg/m³，CₗA = 2.4 m²。“回本”只比较力的大小，圈速还受增重、阻力和赛道影响。'},
8: {draw:thermal, title:'从三点胎温看调校方向', slug:'testing', modes:temperatures.map(t=>t[0]),
note:'示例温度仅供比较。每次按相同顺序尽快测温，一次只改一项，用多圈数据验证。'},
9: {title:'裁判继续追问，你能拿出什么证据？', slug:'testing', modes:['慢在哪','怎么验证','如何交接'],
stages:[2,4,5], answers:[
'S2 慢了 0.35 秒。先按距离对齐两圈，再对照制动压力、松刹车位置和出弯速度，找出损失原因。',
'车架够刚吗？给出目标和实测值，再用相同约束下的扭矩与扭角解释仿真偏差。',
'新人能复现基准圈吗？把标定版本、测试条件和失效记录一起交接，让下一位队员独立复测。'],
note:'试着连问五次“为什么”。请队友从报告里的结论追问到原始数据和物理依据。'},
10: {draw:downforce, title:'车速翻倍，尾翼下压力变成几倍？', slug:'aero', range:['来流速度',18,90,9,72,' km/h'],
note:'按文中算例取 ρ = 1.2 kg/m³、A = 0.5 m²、|Cₗ| = 1。动压 q = ρV²/2，下压力大小为 q × |Cₗ| × A。'},
11: {draw:drag, title:'甲的 Cd 更小，阻力也更小吗？', slug:'aero', range:['甲的参考面积',0.9,1.5,0.025,1.2,' m²'],
note:'动压固定为 200 Pa，两方案的 Cd 各自固定。滑块模拟改变甲的设计。若只换同一份报告的面积定义，须同步换算 Cd，阻力不变。'},
12: {draw:pitot, title:'皮托管两路压力相减，风速是多少？', slug:'testing', range:['压差 q',0,240,5,60,' Pa'],
note:'低速不可压缩流动，ρ = 1.2 kg/m³。读数是探头处的相对风速。若压差为负，先检查接管、零点和来流方向。'}
};
const card = cards[id];
if (!card) return;
const calc = articles[id].linkedTool;
const [name,min,max,step,start,unit] = card.range || [];
const controls = card.range ? `<label class="av-range">${name}<output></output>
      <input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${start}"></label>`
: card.modes ? `<div class="switches" role="group" aria-label="${card.title}">
      ${card.modes.map((m,i)=>`<button data-av-mode="${i}">${m}</button>`).join('')}</div>` : '';
$('.reading-guide').insertAdjacentHTML('afterend', `<section class="article-visual" aria-labelledby="av-title">
    <span class="mini-tag">交互图解　/　FIG. ${pad(articles[id].order)}</span>
    <h2 id="av-title">${card.title}</h2>${controls}
    ${scrollableSheet(`<svg class="frame-sheet av-sheet" viewBox="0 0 840 340" role="${id===0?'group':'img'}"
      aria-label="${card.title}"></svg>`)}
    <p class="av-result" aria-live="polite"></p>
    <p class="av-note">${card.note}</p>
    <div class="av-links"><a class="ghost-btn"></a>
      <a class="ghost-btn" href="#calc/${calc}">试算 · ${tools[calc][1]} →</a>
      <a class="ghost-btn" href="#quiz">裁判快问快答 →</a>
      <a class="ghost-btn" href="#onboarding">7 天入队路线 →</a></div>
  </section>`);
const root = $('.article-visual');
const svg = root.querySelector('.av-sheet');
const slider = root.querySelector('input');
const zoom = root.querySelector('.sheet-toggle');
toggleSheet(zoom);
zoom.onclick = () => toggleSheet(zoom);
function label(x,y,value,color='ink',size=26) {
return `<text x="${x}" y="${y}" text-anchor="middle" style="fill:var(--${color});font-size:${size}px">${value}</text>`;
}
function line(d,color='blue',width=3,dashed=false) {
return `<path d="${d}" fill="none" stroke="var(--${color})" stroke-width="${width}" ${dashed?'stroke-dasharray="8 7"':''}/>`;
}
function point(x,y,color) {
return `<circle cx="${x}" cy="${y}" r="9" fill="var(--${color})" stroke="var(--bg)" stroke-width="3"/>`;
}
function team(mode) {
const [source,action,output,advice] = [
['校内社团','排每周工时','分工表','找 5–10 个能稳定出席的骨干。把样车拆成每周能交付的小任务，逐项写明负责人。'],
['经管同学','核算现金缺口','预算表','先列免费场地和借用设备，再给必须采购的零件询价。按账上的钱安排首批采购。'],
['本地加工厂','带图纸询价','试制件','初访先问清材料、工艺和交期。拿到试制件后拍下装车效果，回访时再谈下一批支持。']
][mode];
const {box} = fabricationMarks();
const art = [source,action,output].map((text,i)=>{
const x = 142+i*278, c = ['blue','ink','green'][i];
return label(x,67,['找谁','一起做什么','本周交付'][i],c)
+ box(x-108,112,216,110,c) + label(x,177,text,c,29)
+ (i<2 ? line(`M${x+117} 167h44l-13 -12m13 12-13 12`,'blue',4) : '');
}).join('') + line('M698 234v43H142v-43l-10 13m10-13 10 13','green')
+ label(420,314,'下周复盘 · 更新计划','green');
return [art,advice];
}
function section(diameter) {
const inner = Math.sqrt(diameter**2-20**2);
const ratio = 2*(diameter/20)**2-1; // 等面积时，I / I₀ = (D² + d²) / D₀²
const art = [20,diameter].map((d,i)=>{
const x = 210+420*i, r = 2.5*d, hole = i ? 2.5*inner : 0;
return label(x,41,i?'等质量方案':'实心基准','blue')
+ `<circle cx="${x}" cy="162" r="${(r+hole)/2}" stroke-width="${r-hole}" stroke="var(--blue)" fill="none"/>`
+ line(`M${x-118} 162h236`,'red',2,true)
+ label(x,310,i ? `抗弯刚度 × ${ratio.toFixed(2)}` : '抗弯刚度 × 1.00','green',29);
}).join('');
return [art,inner ? `内径 ${inner.toFixed(2)} mm，壁厚 ${((diameter-inner)/2).toFixed(2)} mm。材料离中性轴越远，截面惯性矩越大。模量不变时，抗弯刚度增至基准的 ${ratio.toFixed(2)} 倍。`
: '内径为零，两根都是实心棒。增大右侧外径，观察同样多的钢材怎样分布到截面外围。'];
}
function funnel() {
return priorities.map(([title],i)=>{
const x = 26+i*18, y = 15+i*52;
return `<g role="button" tabindex="0" data-av-mode="${i}" aria-label="${title}">
        <path d="M${x} ${y}H${600-x}l-16 45H${x+16}Z"/>
        ${label(x+55,y+32,pad(i+1),'blue',24)}${label(300,y+32,title)}</g>`;
}).join('') + ['守住底线','跑得稳定','提高上限'].map((text,i)=>{
const y = 23+i*104;
return line(`M604 ${y}h12v80h-12M616 ${y+40}h32`,'muted',2) + label(733,y+49,text,'blue',27);
}).join('');
}
function grip(percent) {
const f0 = 300*9.81/4, delta = f0*percent/100;
const loss = tireGrip(f0)-tireGrip(f0-delta), gain = tireGrip(f0+delta)-tireGrip(f0);
const total = 2*tireGrip(f0)+gain-loss;
const wheels = [f0-delta,f0+delta].map((load,i)=>{
const x = i ? 308 : 106, color = i ? 'green' : 'red';
const height = 66*load/f0, head = Math.min(21,height*.65);
return `${label(x,46,i?'外轮':'内轮',color,28)}
        <rect x="${x-48}" y="69" width="96" height="152" rx="22" fill="var(--subtle)" stroke="var(--ink)" stroke-width="4"/>
        ${line(`M${x-28} 78v132m56 0V78`,'muted',2,true)}
        <path d="M-10 -${height}h20V-${head}h12L0 0l-22 -${head}h12Z" fill="var(--${color})" transform="translate(${x} 210)"/>
        ${label(x,262,`Fz ${load.toFixed(0)} N`, 'ink',24)}
        ${label(x,310,percent ? `${i?'+':'−'}${(i?gain:loss).toFixed(1)} N` : '0 N',color)}`;
}).join('');
const ratio = percent/90;
const art = wheels + line('M28 224H386M414 24V316','muted',2)
+ label(622,46,'双胎总抓地力','blue') + label(622,96,`${total.toFixed(1)} N`,'ink',36)
+ line('M458 120V264H792','muted',2) + line('M458 132Q625 132 792 251','blue',6)
+ line(`M${458+334*ratio} 264V${132+119*ratio**2}`,'red',3,true)
+ point(458+334*ratio,132+119*ratio**2,'red')
+ label(464,308,'0%') + label(625,308,'ΔFz') + label(786,308,'90%');
const result = percent ? `外轮增加 ${gain.toFixed(1)} N < 内轮损失 ${loss.toFixed(1)} N，合计少了 ${(loss-gain).toFixed(1)} N。`
: '内外轮均载，双胎总抓地力达到本模型的最大值。';
return [art,result];
}
function aero(speed) {
const weight = 12*9.81, area = 2.4;
const force = aeroForce(speed,area), cross = aeroCrossSpeed(weight,area);
const x = v => 383+3.5*v, y = f => 264-195*f/aeroForce(120,area);
const color = force < weight ? 'red' : 'green';
const art = label(182,39,'下压力 F<tspan dy="5" font-size="19">down</tspan>','blue') + label(182,99,`${force.toFixed(1)} N`,color,40)
+ [0,14,28].map(offset=>line(`M32 ${163-offset}Q172 ${169-offset} 328 ${130-offset*.6}`,'blue',2)).join('')
+ `<path d="M49 177Q151 186 315 133Q175 214 60 204C25 202 23 175 49 177Z" fill="var(--blue)"/>
        <path d="M169 211h22v${force/36}h12l-23 22-23-22h12Z" fill="var(--${color})"/>`
+ label(182,314,'12 kg 自重 ≈ 118 N','red',25) + line('M357 24V316','muted',2)
+ label(535,39,'回本临界速度','green') + label(535,99,`${cross.toFixed(1)} km/h`,'green',40)
+ line('M383 65V264H804','muted',2)
+ line(`M383 ${y(weight)}H803`,'red',3,true)
+ line('M383 264Q593 264 803 69','blue',6)
+ line(`M${x(cross)} ${y(weight)}V123h78`,'green',3)
+ point(x(cross),y(weight),'green')
+ line(`M${x(speed)} 264V${y(force)}`,color,3,true) + point(x(speed),y(force),color)
+ label(388,311,'0') + label(592,311,'车速 / km/h') + label(798,311,'120');
return [art,`${speed} km/h 时，下压力比空套自重${force<weight?'小':'大'} ${Math.abs(force-weight).toFixed(1)} N。`];
}
function thermal(mode) {
const [title,temps,advice] = temperatures[mode];
const bands = temps.map((temp,i)=>{
const x = 210+i*210, color = temp>80?'red':temp<70?'blue':'green';
return label(x,43,['内侧','中部','外侧'][i]) + label(x,98,`${temp} °C`,color,42)
+ line(`M${x} 113v37`,color,3)
+ `<rect x="${x-103}" y="151" width="206" height="64" rx="8" fill="var(--${color})" opacity=".84"/>
          ${point(x,151,color)}`;
}).join('');
const art = `<path d="M134 316C32 310 22 140 123 140H717C818 140 808 310 706 316L699 285C748 276 754 223 706 223H134C86 223 92 276 141 285Z"
      fill="var(--subtle)" stroke="var(--ink)" stroke-width="4"/>`
+ line('M106 300C42 263 59 154 111 156M734 300C798 263 781 154 729 156','muted',3,true)
+ bands + line('M121 205H719M128 212H712','bg',2,true)
+ label(420,288,`最大温差 ${Math.max(...temps)-Math.min(...temps)} °C`,'ink',30);
return [art,`${title} · ${advice}`];
}
function forceBars(rows,scale) {
return rows.map(([name,detail,force],i)=>{
const y = 46+164*i, color = i ? 'green' : 'blue';
return label(150,y,name,color,29) + label(548,y,detail)
+ line(`M54 ${y+61}H639`,'line',32)
+ line(`M54 ${y+61}h${force*scale}`,color,32)
+ label(730,y+72,`${force} N`,color,34);
}).join('');
}
function downforce(speed) {
const q = .6*(speed/3.6)**2, factor = speed/36;
const art = forceBars([['36 km/h','10 m/s　·　动压 60 Pa',30],
[speed+' km/h',`${speed/3.6} m/s　·　动压 ${q} Pa`,q*.5]],3);
return [art,`来流速度是基准的 ${factor} 倍，动压和下压力都是基准的 ${factor**2} 倍。`];
}
function drag(area) {
const force = Math.round(200*.8*area);
const art = forceBars([['甲　Cd 0.8',`A = ${area} m²　·　CdA = ${force/200} m²`,force],
['乙　Cd 0.9','A = 1 m²　·　CdA = 0.9 m²',180]],2.4);
return [art,force===180 ? '两者的 CdA 都是 0.9 m²，阻力相等。'
: `甲的阻力比乙${force>180?'大':'小'} ${Math.abs(force-180)} N。同一动压下，比较 CdA 就能判断阻力大小。`];
}
function pitot(q) {
const speed = Math.sqrt(q/.6);
const art = label(152,56,'迎风孔 · 总压','red') + label(347,302,'侧孔 · 静压','blue')
+ (q ? line(`M${111-5*speed} 158H132l-15-12m15 12-15 12`,'ink',5) : '') + label(80,123,'来流')
+ line('M156 145Q170 97 223 97H456M156 171Q170 219 223 219H456','ink',5)
+ line('M155 158H400V117H512','red',6) + line('M302 219V198H512','blue',6)
+ line('M152 71V133','red') + line('M302 230V268','blue')
+ point(155,158,'red') + point(302,219,'blue')
+ fabricationMarks().box(508,69,306,186,'green')
+ label(661,111,'总压 − 静压') + label(661,167,`${q} Pa`,'blue',34)
+ label(661,226,`${speed.toFixed(2)} m/s`,'green',40)
+ label(661,302,'V = √(2q / ρ)');
return [art,q ? `若零点偏高 1 Pa，压差读数就会偏高 ${(100/q).toFixed(1)}%。把压差从 60 Pa 调到 15 Pa，观察低速时的误差占比。`
: '两路压力相等，推算风速为零。静止时先记下零点，再检查软管是否夹扁、孔口是否堵塞。'];
}
function update(value) {
let art, result, slug = card.slug;
const stage = card.stages ? card.stages[value] : card.stage;
if (id === 0) {
const [title,series,detail] = priorities[value];
slug = series;
result = `${pad(value+1)} ${title} · ${detail}`;
} else if (stage !== undefined) {
const workflow = seriesWorkflows[slug];
art = workflowDiagramRenderers[workflow.diagram](stage, card.stages ? 0 : value);
result = card.answers?.[value] ?? workflow.stages[stage].subModes[value].desc;
svg.innerHTML = art;
} else {
[art,result] = card.draw(value);
svg.innerHTML = blueprintGrid('av-grid',340) + art;
}
if (slider) root.querySelector('output').textContent = value+unit;
root.querySelectorAll('[data-av-mode]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.avMode===value));
root.querySelector('.av-result').textContent = result;
const link = root.querySelector('.av-links a');
link.href = '#series/'+slug;
link.textContent = `动画专题 · ${seriesWorkflows[slug].shortName} →`;
}
if (id === 0) {
svg.innerHTML = blueprintGrid('av-grid',340) + funnel();
svg.onkeydown = e => {
if (e.key==='Enter' || e.key===' ') {
e.preventDefault();
update(+e.target.dataset.avMode);
}
};
}
root.onclick = e => {
const button = e.target.closest('[data-av-mode]');
if (button) update(+button.dataset.avMode);
};
if (slider) slider.oninput = () => update(slider.valueAsNumber);
update(start ?? 0);
}
const onboardingDays = [
['看懂比赛与造车优先级', 25, '给第一辆车排出三件最先要做的事。',
[['article/0','读设计优先级'], ['article/1','看新队第一年'], ['chapter/1','查整车总布置']],
'能向队友解释，为什么先把车安全地跑完，再谈圈速。'],
['车架保护笼与 5 秒逃生', 35, '找出保护车手的结构，梳理离开座舱的动作。',
[['series/chassis/1','认保护笼'], ['watch/50','看座舱安全讲解'], ['calc/1','算扭转刚度']],
'能指着车架说出哪里保护头部，并讲清 5 秒内怎么脱身。'],
['轮胎抓地与载荷转移', 25, '分清静止时的轴荷和刹车时的载荷变化。',
[['article/2','读轮胎抓地力'], ['series/suspension/1','看摩擦圆'], ['calc/0','移动质心']],
'能说出刹车时哪根轴更吃力，为什么猛刹时更难转弯。'],
['双叉臂几何、摇臂与偏频', 30, '沿着车轮、摇臂和弹簧追踪一次悬架压缩。',
[['series/suspension/3','找瞬心'], ['series/suspension/5','看摇臂杠杆比'], ['calc/2','试算偏频']],
'能画出车轮上跳时摇臂怎么转，并解释弹簧变硬后偏频怎么变。'],
['制动安全红线与轮边传动', 30, '把前后制动力分配和轮边零件的装配要求联系起来。',
[['series/braking/2','看液压分配'], ['calc/3','算制动载荷转移'], ['series/machining/3','查轮边配合公差']],
'能解释后轮先抱死的风险，并指出轮边图纸上一处要标公差的配合。'],
['尾翼回本与电车安全回路', 25, '判断尾翼值不值得装，找出安全回路的断开点。',
[['article/7','算尾翼得失'], ['series/aero/5','看压力中心'], ['series/ev/2','追踪安全回路']],
'能说出尾翼增加的两项成本，并解释串联回路断一处会怎样。'],
['动力散热、车检通关与答辩思维', 40, '用一次模拟车检和一组散热数据练习答辩。',
[['series/powertrain/3','估算散热风量'], ['library','练车检模拟器'], ['series/testing/5','练设计答辩']],
'能说出一项车检失败后的整改办法，再用数据解释散热器为什么选这么大。']
];
function renderOnboarding() {
return `<div class="wrap page-wrap rookie">
    ${pageHeader('入队','ROOKIE ROADMAP','新队员 7 天<span>零基础</span>入队通关路线图','每天完成三个动作，合上资料讲给队友听。能讲清楚就打卡，进度保存在本机。','series','全部专题')}
    <div class="rookie-summary">
      <output aria-live="polite"></output>
      <progress max="7" aria-label="入队打卡进度"></progress>
      <button type="button" data-reset-rookie aria-expanded="false">重置打卡</button>
      <button type="button" data-clear-rookie hidden>确认清空打卡</button>
    </div>
    ${onboardingDays.map(([title, minutes, goal, links, check], i) => `
      <section class="rookie-day">
        <div><strong>DAY ${pad(i+1)}</strong><small>约 ${minutes} 分钟</small></div>
        <div><h2>${title}</h2><p>${goal}</p>
          <div class="rookie-links">${links.map(([route,label]) => `<a href="#${route}">${label} →</a>`).join('')}</div>
          <p><b>自检</b> ${check}</p>
        </div>
        <label><input type="checkbox" aria-label="第 ${i+1} 天打卡">打卡</label>
      </section>`).join('')}
    <div class="rookie-links"><a href="#quiz">静态设计答辩 · 裁判快问快答（20 题）→</a></div>
    <details><summary>拓展练习 · 8 个实时计算器</summary>
      ${tools.slice(0,8).map(([,name],i)=>`<a href="#calc/${i}">${name}</a>`).join('')}
    </details>
    <details><summary>延伸阅读 · ${articles.length} 篇新手精读</summary>
      ${articles.map((a,i)=>`<a href="#article/${i}">${escapeText(a.title)}</a>`).join('')}
    </details>
  </div>`;
}
const onboardingKey = 'fl_onboarding';
function readOnboardingProgress() {
let saved;
try { saved = JSON.parse(localStorage.getItem(onboardingKey)); } catch { saved = null; }
return onboardingDays.map((_, i) => Array.isArray(saved) && saved[i] === true);
}
function mountOnboarding() {
const boxes = $$('.rookie-day input');
const reset = $('[data-reset-rookie]');
const clear = $('[data-clear-rookie]');
const saved = readOnboardingProgress();
function update() {
const count = boxes.filter(box => box.checked).length;
$('.rookie progress').value = count;
$('.rookie output').textContent = count + ' / 7 ' + (count === 7 ? 'ROOKIE READY ✓' : '已打卡');
clear.hidden = true;
reset.setAttribute('aria-expanded', 'false');
reset.disabled = !count;
}
boxes.forEach((box, i) => {
box.checked = saved[i];
box.onchange = () => {
update();
try { localStorage.setItem(onboardingKey, JSON.stringify(boxes.map(b => b.checked))); }
catch { toast('本机存储不可用，本次打卡仅在当前页面有效'); }
};
});
reset.onclick = () => {
clear.hidden = !clear.hidden;
reset.setAttribute('aria-expanded', String(!clear.hidden));
};
clear.onclick = () => {
try { localStorage.removeItem(onboardingKey); }
catch { toast('无法清空本机打卡记录'); return; }
boxes.forEach(box => box.checked = false);
update();
boxes[0].focus();
};
update();
}
const quizSystems = {
chassis:'车架', suspension:'悬架', aero:'空动', braking:'制动',
ev:'电车', powertrain:'动力散热', machining:'机加工', testing:'测试与答辩'
};
const judgeQuestions = [
{
id:'twist', system:'chassis', calc:1,
ask:'车架台架上，左右各施加 500 N 反向力，间距 1.2 m，净扭角 0.6°。你们怎么算扭转刚度？',
options:['用两倍单侧力乘间距，再除以扭角','用单侧力乘完整间距，再除以扭角','用单侧力乘半间距，再除以扭角'], answer:1,
point:'能否画清力偶，解释台架读数代表哪两个截面的相对转角。',
model:'两侧各贡献 300 N·m，合计 600 N·m。扣除夹具变形后，前后截面转角差为 0.6°，刚度为 600 ÷ 0.6 = 1,000 N·m/°。再用多档载荷核对线性段斜率。'
},
{
id:'mount', system:'chassis', stage:3,
ask:'悬架组把上叉臂安装点向前移了 35 mm，支耳落在一根长管中部。冻结车架前，你先查什么？',
options:['沿叉臂力方向追到相邻节点，比较局部弯曲和硬点位移','用原来的整车扭转刚度估算支耳位移','保持焊缝总长度，沿用原支耳强度报告'], answer:0,
point:'硬点一动，载荷传递路径和管件受力方式会怎样改变。',
model:'把同一轮端工况换算到新硬点。长管跨中承受横向力会产生弯矩，我会对比移到节点和增设斜撑两版的位移、应力与增重，再和悬架组定坐标。'
},
{
id:'bench', system:'chassis', stage:6,
ask:'仿真扭转刚度比台架高 25%。你只能补做一次试验，怎样判断差距是否来自夹具？',
options:['把载荷加倍，检查刚度差距是否缩小','增加网格密度，重算相同约束下的扭角','同步测夹具转角和车架前后截面转角'], answer:2,
point:'能否分离串联柔度，避免用材料参数掩盖边界条件错误。',
model:'在同一载荷步记录台架总转角、夹具转角和车架两端转角。用车架自身的相对转角重算刚度，再按实测支承位置更新仿真，报告剩余偏差。'
},
{
id:'rocker', system:'suspension', calc:2,
ask:'轮心上跳 10 mm，弹簧压缩 8 mm。静态附近运动比恒定，弹簧刚度 50 N/mm，为什么轮心刚度不是 40 N/mm？',
options:['运动比要取倒数，约为 78 N/mm','轮心和弹簧受力相同，仍为 50 N/mm','力和位移各换算一次，得到 32 N/mm'], answer:2,
point:'能否先定义运动比，再用虚功说明为什么要平方。',
model:'取弹簧行程除以轮跳，运动比为 0.8。轮跳 1 mm 时弹簧力增加 40 N，按虚功折回轮端再乘 0.8，得到 32 N/mm。实车还要测全行程的运动比。'
},
{
id:'camber', system:'suspension', stage:3,
ask:'外侧前轮在定圆时相对车身增加了 1° 负外倾，车身却向外侧倾 2°。和直行相比，轮胎相对路面的外倾怎么变？',
options:['负外倾增加 3°','向正外倾方向变化 1°','负外倾增加 1°'], answer:1,
point:'能否把悬架几何输出和轮胎实际接地姿态放到同一参考系。',
model:'先忽略柔度和转向影响。车身侧倾给外轮带来 +2°，轮跳补偿 −1°，净变化为 +1°。还要叠加静态值，再对照轮跳、侧倾和胎温记录。'
},
{
id:'grip', system:'suspension', stage:1,
ask:'同一弯道，同样的入弯速度和转角，带刹车的那一圈前轴先推头。你会先拿哪组数据解释？',
options:['按距离对齐制动压力、纵横向加速度和前轮滑移率','比较两圈的最高横向加速度和最高车速','用静态前轴荷与轮胎峰值摩擦系数相乘'], answer:0,
point:'能否用联合滑移解释制动与转弯同时发生时的抓地限制。',
model:'前轮同时承担纵向制动力和侧向力。把推头位置与制动释放、轮速和横向响应对齐，再以相近入弯速度提前释放部分制动复测，区分联合滑移与几何问题。'
},
{
id:'wing', system:'aero', calc:6,
ask:'报告说尾翼在 80 km/h 能产生 200 N 下压力。裁判指着一个 40 km/h 的慢弯问，这里还能有多少？',
options:['约 100 N，速度减半','约 50 N，动压降到四分之一','仍有 200 N，翼型和攻角都没变'], answer:1,
point:'能否把设计点换算到赛道工况，并说出换算的前提。',
model:'相同空气密度、参考面积和系数下，下压力随相对风速的平方变化，200 × (40/80)² = 50 N。车高和偏航会改变系数，所以还要核对慢弯姿态。'
},
{
id:'balance', system:'aero', stage:5,
ask:'同速下前后轴原有气动下压力 180 N 和 220 N。改尾翼后，前轴不变、后轴增至 320 N。压力中心往哪走？',
options:['向前，前轴分担比例增加','位置不变，前翼没有改动','向后，前轴分担比例降到 36%'], answer:2,
point:'能否区分下压力总量和前后轴气动平衡。',
model:'前轴份额从 180/400 = 45% 降到 180/500 = 36%。等效压力中心从前轴后方 55% 轴距移到 64%。我会再查不同车高下的平衡和高速弯转向响应。'
},
{
id:'bias', system:'braking', calc:3,
ask:'静态前轴占 46%，质心高 280 mm，轴距 1,600 mm。平路以 1.2 g 减速，忽略空动，准静态前轴荷占比是多少？',
options:['约 67%，还需按制动器参数换算管压','约 63.5%，由质心高度与轴距之比决定','约 67%，所以前回路管压占比也应为 67%'], answer:0,
point:'能否区分动态轴荷、目标制动力和液压回路压力。',
model:'前移份额为 1.2 × 280/1,600 = 21%，加上 46% 得 67%。从目标轮胎力反推管压还要考虑轮胎半径、盘有效半径、活塞面积与摩擦片系数。'
},
{
id:'lock', system:'braking', stage:6,
ask:'车检时四轮最终都抱死，但车手说车尾先甩。你用什么证据复核制动偏置？',
options:['停车后的四条拖印长度之和','同一时间轴上的四轮轮速、参考车速和前后管压','踏板最大行程和两只主缸的标称直径'], answer:1,
point:'能否识别抱死先后顺序和后轴先失去侧向能力的风险。',
model:'对齐各轮滑移率突增时刻与管压曲线，核对左右差异和传感器零点。若后轴持续先锁，检查实际力矩分配，调整后在受控场地逐级复测。'
},
{
id:'rotor', system:'braking', calc:8,
ask:'换轻量化刹车盘后，单盘质量降低 20%。同材质、单次吸收热量相同且忽略散热，平均温升怎么变？',
options:['增加 20%','降低 20%','增加 25%'], answer:2,
point:'能否把一次制动的热容量估算与连续制动的散热问题分开。',
model:'由 ΔT = Q/(mc)，质量变成 0.8 倍，温升变成 1/0.8 = 1.25 倍。连续制动还要测初温、峰值和两次制动间的冷却曲线，不能把单次温升当最高盘温。'
},
{
id:'precharge', system:'ev', stage:3,
ask:'预充日志里，电池包电压稳定，直流母线电压却一直停在包电压的一半。你会怎样解释禁止进入驱动就绪状态的原因？',
options:['母线与电池仍有较大压差，主接触器闭合可能产生浪涌','已经充入一半能量，剩余能量只影响续航','预充只影响仪表读数，判断依据应是电机转速'], answer:0,
point:'能否把电容充电曲线、接触器保护和故障退出条件联系起来。',
model:'预充用于限制母线电容的充电电流。电压平台异常时应保持禁止就绪并记录故障，用隔离台架数据排查采样、预充支路和异常负载，复核超时保护。'
},
{
id:'shutdown', system:'ev', stage:2,
ask:'安全回路断开后，日志里的扭矩请求已经归零。裁判追问，这能证明高压已经隔离吗？',
options:['能，零扭矩意味着母线没有电压','不能，还要核对接触器反馈和母线电压衰减','能，只需再确认车轮转速为零'], answer:1,
point:'软件命令、触点物理状态和母线残余能量是三件事。',
model:'我会展示同一次故障注入的回路状态、线圈命令、辅助触点反馈和母线电压曲线。命令归零不能排除触点粘连或电容残压，判据按当季规则和安全规程核对。'
},
{
id:'cooling', system:'powertrain', stage:3,
ask:'散热器要向空气排出 12 kW 热量。允许空气升温 15 K，空气比热取 1 kJ/(kg·K)。稳态下至少需要多少空气穿过芯体？',
options:['0.18 kg/s','1.25 kg/s','0.80 kg/s'], answer:2,
point:'是否分清空气侧温升、冷却液温降和风扇标称流量。',
model:'按热平衡，12 kJ/s 除以每千克空气带走的 15 kJ，得到 0.80 kg/s。再用密度换算体积流量，对照风扇与风道阻力曲线核查实际穿芯流量。'
},
{
id:'duct', system:'powertrain', stage:4,
ask:'仿真穿芯风量比台架高三成，模型把散热器画成了一个空窗口。第一项边界修正是什么？',
options:['用芯体压降与迎面风速的实测曲线标定阻力','将入口风速统一下调三成，使流量对齐','把出口温度固定为台架实测值'], answer:0,
point:'模型有没有包含决定流量的主要阻力，标定后能否独立验证。',
model:'在多个流量点测芯体前后静压差，把压降曲线写入多孔介质模型。保留一组未参与拟合的风速验证，再查密封间隙和旁通流量。'
},
{
id:'bore', system:'machining', stage:3,
ask:'图纸要求常温间隙配合。孔径为 20.000～20.021 mm，轴径为 19.980～19.993 mm。最小直径间隙是多少？',
options:['0.041 mm','0.007 mm','0.020 mm'], answer:1,
point:'能否从尺寸极限找出最紧装配状态，并区分直径与半径间隙。',
model:'用最小孔减最大轴，20.000 − 19.993 = 0.007 mm，即 7 μm。最大间隙是 41 μm。还要检查形位误差、表面处理和工作温差会不会吃掉余量。'
},
{
id:'pocket', system:'machining', stage:2,
ask:'外协说立柱减重腔的内角太贵。腔深 24 mm，平面内角 R1，配对件不接触这里。你先改哪里？',
options:['放宽腔底粗糙度，保留 R1','改用更长的同直径刀具，保持切深','检查壁厚与应力后放大内角半径，允许更粗的刀具'], answer:2,
point:'能否把图纸上的圆角要求翻译成刀具直径和伸出量约束。',
model:'常规立铣刀清到 R1，直径最多约 2 mm，24 mm 深腔意味着很大的长径比。放大非配合圆角后可选更粗的刀，再核对质量、干涉和加工报价。'
},
{
id:'paired', system:'testing', stage:1,
ask:'换防倾杆后快了 0.3 秒，但新设定只在下午跑，赛道也更热了。明天只有四组测试，怎么排？',
options:['按 A–B–B–A 排列，控制车手、胎况和起始载荷','先连跑两组 A，再连跑两组 B，比较最快圈','四组都跑 B，和昨天上午的 A 比平均圈速'], answer:0,
point:'能否降低车手熟悉度和赛道随时间变化造成的混淆。',
model:'把基准 A 放在首尾，减小近似线性时间漂移的影响。统一暖胎和有效圈标准，记录胎压与地温，比较同一弯段的时间差及离散度。若差异落在波动内，暂不判定哪组更快。'
},
{
id:'sector', system:'testing', stage:3,
ask:'两圈总用时相同。车手说新设定改善了出弯，你会在答辩屏幕上叠哪两条曲线？',
options:['按时间叠加整圈发动机转速和水温','按距离叠加车速和累计时间差，标出弯心到下一制动点','按圈次叠加最高车速和最大横向加速度'], answer:1,
point:'能否定位时间的得失，避免让整圈平均值掩盖局部变化。',
model:'把两圈对齐到同一赛道位置，比较弯心至下一制动点的用时和出口车速，再找哪里丢回了这段收益。用油门和制动通道交叉检查车手操作差异。'
},
{
id:'decision', system:'testing', stage:5,
ask:'新支架轻了 160 g，台架位移却从 0.8 mm 增至 1.3 mm。原定同载荷位移上限为 1.0 mm。你会怎样答辩？',
options:['按减重比例换算积分，支持新件直接上车','说明强度安全系数合格，用它替代位移验收','保留达标基线，说明超限原因和改版复测条件'], answer:2,
point:'当优化收益和设计约束冲突时，能否用事先约定的指标决策。',
model:'同载荷下新件超限 0.3 mm。先核查夹具和测量重复性，确认后保留原件，沿载荷路径改筋。下一版在相同边界下复测位移和质量，并记录放行依据。'
}
];
function renderQuiz() {
return `<div class="wrap page-wrap quiz">
    ${pageHeader('自测','DESIGN REVIEW / 20 QUESTIONS','静态设计答辩 <span><i>· </i>裁判快问快答</span>',
      '先口述你的判断，再选出最有依据的回答。模拟题仅供练习，规则以当季官方文件为准。','series/testing/5','设计答辩专题')}
    <div class="quiz-layout">
      <section aria-label="答题区">
        <div class="quiz-toolbar">
          <select aria-label="按系统筛选">
            <option value="all">全部系统</option>
            ${Object.entries(quizSystems).map(([slug,name])=>`<option value="${slug}">${name}</option>`).join('')}
            <option value="wrong" hidden>仅看错题</option>
          </select>
          <button class="ghost-btn" data-retry></button>
        </div>
        <div class="quiz-sheet"></div>
      </section>
      <aside aria-label="薄弱系统统计">
        <div class="quiz-totals"></div>
        <div class="quiz-legend">各系统错题 <span>错题 / 题量</span></div>
        <div class="quiz-bars"></div>
        <div class="quiz-key"><span>答对</span><span>答错</span><span>未答</span></div>
        <div class="quiz-reset">
          <small>按最近一次作答统计 · 本机保存</small>
          <button data-reset-quiz aria-expanded="false">重置记录</button>
          <button data-clear-quiz hidden>确认清空答题记录</button>
        </div>
      </aside>
    </div>
  </div>`;
}
const quizKey = 'fl_judge_quiz';
function readQuizProgress() {
const answers = {};
let saved;
try { saved = JSON.parse(localStorage.getItem(quizKey)); } catch { saved = null; }
for (const q of judgeQuestions) {
const value = saved?.[q.id];
if (Number.isInteger(value) && value >= 0 && value < q.options.length) answers[q.id] = value;
}
return answers;
}
function mountQuiz() {
const root = $('.quiz');
const sheet = $('.quiz-sheet');
const filter = $('.quiz select');
const retry = $('.quiz [data-retry]');
const reset = $('[data-reset-quiz]');
const clear = $('[data-clear-quiz]');
const answers = readQuizProgress();
let round, index;
const unanswered = q => answers[q.id] === undefined;
const wrong = q => !unanswered(q) && answers[q.id] !== q.answer;
function confirmReset(open) {
clear.hidden = !open;
reset.setAttribute('aria-expanded', String(open));
reset.textContent = open ? '取消重置' : '重置记录';
}
function stats() {
const count = Object.keys(answers).length;
const errors = judgeQuestions.filter(wrong).length;
$('.quiz-totals').innerHTML = `<h2>答题记录</h2><span>已答 <b>${count}</b> / ${judgeQuestions.length}</span>`;
$('.quiz-bars').innerHTML = Object.entries(quizSystems).map(([slug,name]) => {
const group = judgeQuestions.filter(q=>q.system===slug);
const misses = group.filter(wrong).length;
return `<button data-system="${slug}" aria-pressed="${filter.value===slug}" aria-label="${name}，共 ${group.length} 题，答错 ${misses} 题，未答 ${group.filter(unanswered).length} 题">
        ${name}<span>${group.map(q=>`<i class="${unanswered(q)?'':wrong(q)?'miss':'hit'}"></i>`).join('')}</span>
        <b class="${misses?'miss':''}">${misses} / ${group.length}</b></button>`;
}).join('');
retry.textContent = `重做错题（${errors}）`;
retry.disabled = !errors;
reset.disabled = !count;
confirmReset(false);
}
function start(mode, focus = true) {
filter.value = mode;
const pool = judgeQuestions.filter(q=>mode==='all' || q.system===mode);
round = mode==='wrong' ? judgeQuestions.filter(wrong) : pool.filter(unanswered);
if (!round.length) round = pool;
index = 0;
stats();
showQuestion(focus);
}
function showQuestion(focus) {
const q = round[index];
if (!q) {
const correct = round.length - round.filter(wrong).length;
sheet.innerHTML = `<h2 tabindex="-1">本轮完成 · 答对 ${correct} / ${round.length} 题</h2>
        <p>${correct===round.length?'试着合上解析，把设计依据和验证方法讲给队友听。':'重做错题时，先说出上次判断漏掉的条件。'}</p>
        <button class="primary" data-again>${filter.value==='wrong'?'返回全部系统':'再练一轮'} →</button>`;
} else {
sheet.innerHTML = `<div class="quiz-meta"><strong>${quizSystems[q.system]}</strong>单选
          <span>本轮 ${pad(index+1)} / ${pad(round.length)}</span></div>
        <h2 tabindex="-1">${q.ask}</h2>
        <div class="quiz-options">${q.options.map((s,i)=>`<button data-choice="${i}"><b>${'ABC'[i]}</b>${s}</button>`).join('')}</div>
        <div class="quiz-feedback"></div>`;
}
if (focus) {
sheet.querySelector('h2').focus({preventScroll:true});
sheet.scrollIntoView({block:'nearest',behavior:'instant'});
}
}
function answer(choice) {
const q = round[index];
answers[q.id] = choice;
try { localStorage.setItem(quizKey, JSON.stringify(answers)); }
catch { toast('本机存储不可用，答题记录仅在当前页面有效'); }
stats();
$$('.quiz-options button').forEach((b,i) => {
b.disabled = true;
if (i === q.answer || i === choice) {
b.className = i===q.answer ? 'hit' : 'miss';
b.insertAdjacentHTML('beforeend', `<strong>${i===q.answer?'✓':'✕'}</strong>`);
}
});
const link = q.stage ? 'series/'+q.system+'/'+q.stage : 'calc/'+q.calc;
const title = q.stage ? '动画专题 · '+seriesWorkflows[q.system].stages[q.stage-1].shortTitle : '计算器 · '+tools[q.calc][1];
const feedback = $('.quiz-feedback');
feedback.innerHTML = `<h3 tabindex="-1" class="${wrong(q)?'miss':'hit'}">${wrong(q)?'答错了':'回答正确'} · 正确答案 ${'ABC'[q.answer]}</h3>
      <p><b>裁判考什么</b>${q.point}</p>
      <p><b>工程高分答法</b>${q.model}</p>
      <div><a href="#${link}">直达${title} →</a>
        <button class="primary" data-next>${index+1===round.length?'查看本轮结果':'下一题'} →</button></div>`;
feedback.querySelector('h3').focus({preventScroll:true});
feedback.scrollIntoView({block:'nearest',behavior:'instant'});
}
filter.onchange = () => start(filter.value);
retry.onclick = () => start('wrong');
reset.onclick = () => confirmReset(clear.hidden);
clear.onclick = () => {
try { localStorage.removeItem(quizKey); }
catch { toast('无法清空本机答题记录'); return; }
for (const id of Object.keys(answers)) delete answers[id];
start('all');
};
root.onclick = e => {
const b = e.target.closest('button');
if (!b || b.disabled) return;
if (b.dataset.system) start(b.dataset.system);
if (b.dataset.choice !== undefined) answer(Number(b.dataset.choice));
if (b.hasAttribute('data-next')) { index++; showQuestion(true); }
if (b.hasAttribute('data-again')) start(filter.value==='wrong'?'all':filter.value);
};
start('all', false);
}
function workflowWithImports(slug) {
const wf = seriesWorkflows[slug];
const local = getImportedVideos().filter(v => v.targetSeries === slug);
const videos = [...wf.videos, ...local];
if (!['testing','chassis'].includes(slug)) videos.sort((a,b) => a.stage - b.stage);
return {...wf, videos};
}
const seriesProgressKey = 'fl_series_progress';
function readSeriesProgress() {
let raw;
try { raw = JSON.parse(localStorage.getItem(seriesProgressKey)); } catch { return {}; }
if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
return raw;
}
function progressFor(wf, records = readSeriesProgress()) {
const row = records[wf.slug] || {};
const valid = (items,min,n) => Array.isArray(items)
? [...new Set(items.filter(i=>Number.isInteger(i) && i>=min && i<min+n))] : [];
const visited = valid(row.visited,1,wf.stages.length);
return {lastStage:visited.includes(row.lastStage) ? row.lastStage : visited.at(-1) || 1,
visited, checks:valid(row.checks,0,wf.checks.length)};
}
function seriesComplete(wf, {visited, checks}) {
return visited.length === wf.stages.length && checks.length === wf.checks.length;
}
function mountSeriesHub() {
const map = $('.coupling-map');
function selectSystem(node) {
const slug = node.dataset.coupleNode;
const neighbors = new Set();
for (const edge of map.querySelectorAll('[data-couple-link]')) {
const ends = edge.dataset.coupleLink.split(' ');
const active = ends.includes(slug);
edge.classList.toggle('connected', active);
if (active) ends.forEach(end=>neighbors.add(end));
}
for (const other of map.querySelectorAll('[data-couple-node]')) {
other.setAttribute('aria-pressed', other === node);
other.classList.toggle('connected', neighbors.has(other.dataset.coupleNode));
}
map.querySelector('.coupling-panel').innerHTML = couplingPanel(slug);
}
selectSystem(map.querySelector('[aria-pressed=true]'));
map.onclick = e => {
const node = e.target.closest('[data-couple-node]');
if (node) selectSystem(node);
if (e.target.matches('.sheet-toggle')) {
toggleSheet(e.target);
const active = map.querySelector('[data-couple-node][aria-pressed=true]');
const {left,width} = active.getBoundingClientRect();
sheet.scrollLeft += left + width/2 - sheet.getBoundingClientRect().left - sheet.clientWidth/2;
}
};
map.onkeydown = e => {
if (e.target.matches('[data-couple-node]') && ['Enter',' '].includes(e.key)) {
e.preventDefault();
selectSystem(e.target);
}
};
const sheet = map.querySelector('.sheet-scroll');
if (sheet.scrollWidth > sheet.clientWidth) toggleSheet(map.querySelector('.sheet-toggle'));
const reset = $('[data-reset-series]');
const confirm = $('[data-confirm-series]');
reset.onclick = () => {
confirm.hidden = !confirm.hidden;
reset.setAttribute('aria-expanded', !confirm.hidden);
};
confirm.onclick = () => {
try { localStorage.removeItem(seriesProgressKey); }
catch { confirm.textContent = '无法清除，请检查浏览器存储权限'; return; }
render();
$('[data-reset-series]').focus();
};
}
function renderSeriesHub() {
const workflows = Object.values(seriesWorkflows);
const entries = workflows.flatMap(wf=>wf.videos);
return `<div class="wrap page-wrap">
    ${pageHeader('系列·专题','DESIGN WORKFLOWS','全流程专题合集','按设计阶段看图解，按原合集追课，完成交付自查。','videos','视频课堂')}
    <div class="series-switch series-summary">
      <strong>${workflows.length} 大专题 · ${entries.length} 条视频条目（去重后 ${new Set(entries.map(v=>v.bv)).size} 条）</strong>
      <a href="#onboarding">新队员 7 天入队路线图 →</a>
      <a href="#import">＋ 快速导入分析视频</a>
      <button data-reset-series aria-expanded="false">重置学习进度</button>
      <button data-confirm-series hidden>确认清空全部专题进度</button>
    </div>
    ${renderSystemsCouplingMap()}
    <div class="series-hub">${Object.keys(seriesWorkflows).map(slug => {
      const wf = workflowWithImports(slug);
      const {lastStage,visited,checks} = progressFor(wf);
      const done = seriesComplete(wf, {visited,checks});
      return `<article class="series-card" data-slug="${slug}">
        <strong>${slug.toUpperCase()} · ${wf.highlight}</strong>
        <h2>${wf.title}</h2>
        <p>${wf.videos.length} 条视频 · ${seriesDuration(wf.videos)} · ${wf.stages.length} 阶段</p>
        <div>${wf.stages.slice(0,4).map(s=>`<a href="#series/${slug}/${s.id}">${s.code} ${s.shortTitle}</a>`).join('')}</div>
        <div class="series-metrics">
          <label>已阅阶段 ${visited.length} / ${wf.stages.length}<progress value="${visited.length}" max="${wf.stages.length}"></progress></label>
          <label>自查完成 ${checks.length} / ${wf.checks.length}<progress value="${checks.length}" max="${wf.checks.length}"></progress></label>
        </div>
        <a href="#series/${slug}/${lastStage}">${done ? '✓ 已完成复习' : visited.length ? '继续第 '+pad(lastStage)+' 阶段 →' : '开始学习 →'}</a>
      </article>`;
    }).join('')}</div></div>`;
}
function seriesSwitch(slug) {
const local = getImportedVideos();
return `<div class="series-switch"><a href="#series">全部专题</a>${Object.values(seriesWorkflows).map(wf =>
    `<a href="#series/${wf.slug}" ${slug === wf.slug ? 'aria-current="page"' : ''}>${wf.shortName || wf.title}全流程
    （${wf.videos.length + local.filter(v=>v.targetSeries===wf.slug).length}）</a>`).join('')}
    <a href="#import">＋ 导入视频</a></div>`;
}
function seriesDuration(items) {
const sec = items.reduce((n,v) => n + (v.durationSec || 0), 0);
const unknown = items.filter(v => !v.durationSec).length;
return `${pad(Math.floor(sec/3600))}:${pad(Math.floor(sec/60)%60)}:${pad(sec%60)}${unknown ? ' · '+unknown+' 条时长待补' : ''}`;
}
function playlistRows(wf, view) {
if (view !== 'group') {
const ordered = ['testing','chassis'].includes(wf.slug) ? [...wf.videos].sort((a,b)=>a.stage-b.stage) : wf.videos;
return ordered.map(v => seriesVideo(v,true)).join('');
}
const groups = new Map();
for (const v of wf.videos) {
if (!groups.has(v.seriesGroup)) groups.set(v.seriesGroup, []);
groups.get(v.seriesGroup).push(v);
}
const episodePattern = new RegExp(importRules.episode);
const episode = v => wf.slug === 'testing' ? 0 : wf.slug === 'ev'
? Number(v.title.match(/第(\d+)[课讲]/)?.[1] ?? 999)
: wf.slug === 'suspension'
? (suspensionVideos.indexOf(v) + 1 || 999)
: Number(v.title.match(episodePattern)?.[0].match(/\d+/)[0] || 999);
return [...groups].map(([name,items]) =>
`<section class="playlist-group"><h3>${escapeText(name)}<small>${items.length} 条 · ${seriesDuration(items)}</small></h3>
    ${items.sort((a,b)=>episode(a)-episode(b)).map(v => seriesVideo(v,true)).join('')}</section>`).join('');
}
function seriesVideo(item, directory = false) {
const id = item.bv === preloadVideo.bv ? item.bv : videos.find(v => v.bv === item.bv)?.id ??
(videoToSeriesStage[item.bv]?.slug === 'powertrain' ? item.bv : null);
const local = !!item.canonicalUrl;
return `<div class="series-video" data-bv="${item.bv}">
    ${directory ? `<button data-jump-stage="${item.stage}" aria-label="跳到阶段 ${pad(item.stage)}">${pad(item.stage)} ↗</button>` : ''}
    <div><strong>${escapeText(item.title)}</strong>${item.apiTitle ? `<small>B 站现题 · ${escapeText(item.apiTitle)}</small>` : ''}<small>${local ? '<b class="series-badge">本地导入</b>' : item.role} · UP ${escapeText(item.uploader || '待补')} · ${escapeText(item.durationText || '时长待补')}${item.userPick ? ' · 用户投稿' : ''}</small></div>
    <div>${id != null ? `<a href="#watch/${id}">站内详情</a>` : ''}
    <a href="${item.canonicalUrl || biliUrl(item) + (item.part ? '?p='+item.part : '')}" target="_blank" rel="noopener noreferrer">B 站原帖 ↗</a>
    ${local ? removeImportButton(item) : ''}</div>
  </div>`;
}
const sheetToggleLabel = '查看全图 · 当前可左右滑动 ↔';
function scrollableSheet(svg) {
return `<button class="sheet-toggle" aria-pressed="false">${sheetToggleLabel}</button>
    <div class="sheet-scroll" tabindex="0" aria-label="工程图，窄屏可横向滚动">${svg}</div>`;
}
function toggleSheet(button) {
const fit = button.nextElementSibling.classList.toggle('overview');
button.setAttribute('aria-pressed', fit);
button.textContent = fit ? '放大图纸 ↗' : sheetToggleLabel;
}
function stageDiagram(wf, index, mode, control) {
const s = wf.stages[index];
const load = s.subModes?.[mode];
return `${load ? `<div class="stage-submodes">${s.subModes.map((m,i) =>
    `<button data-${control}="${i}" aria-pressed="${i === mode}">${m.label}</button>`).join('')}</div>
    <p aria-live="polite">${load.desc}重点看${load.highlight}。</p>` : ''}
    ${scrollableSheet(workflowDiagramRenderers[wf.diagram](index, mode))}`;
}
function replaceDiagram(container, html, sameStage, reduced) {
const sheet = container.querySelector('.sheet-scroll');
const left = sameStage ? sheet.scrollLeft : 0;
const fit = sheet.classList.contains('overview');
const previous = sheet.querySelector('.cop-marker')?.dataset.x;
container.innerHTML = html;
if (fit) toggleSheet(container.querySelector('.sheet-toggle'));
container.querySelector('.sheet-scroll').scrollLeft = left;
const marker = container.querySelector('.cop-marker');
if (sameStage && marker && previous && !reduced) {
marker.animate([{transform:`translateX(${previous - marker.dataset.x}px)`},{transform:'none'}], {duration:420,easing:'ease-out'});
}
}
function seriesStage(wf, index, mode = 0) {
const s = wf.stages[index];
const load = s.subModes?.[mode];
return `<div class="series-heading">
    <h2 aria-live="polite">${s.code} · ${s.title}${load ? ' / ' + load.label : ''}</h2>
    <span>交付物 · ${s.deliverable}</span></div>
    ${stageDiagram(wf,index,mode,'loadcase')}
    <div class="ex-cards">${[['red','规则与交付红线'],['blue','工程师底层逻辑'],['green','小白大白话类比']].map(([key,title]) =>
      `<div><b>${title}</b><p>${s.cards[key]}</p></div>`).join('')}</div>
    <section class="stage-videos"><h3>本阶段配套视频</h3>
      ${wf.videos.filter(v => v.stage === s.id).map(v => seriesVideo(v)).join('')}
      <div class="stage-refs">
        ${wf.slug==='machining' && [3,6].includes(s.id) ? '<a href="#instruments">量具动画实验室 · 读数与选型 →</a>' : ''}
        ${(s.machiningRefs || []).map(id=>`<a href="#machining/${id}">指南 · ${machiningGuides.find(g=>g.id===id).title}</a>`).join('')}
        ${wf.slug==='machining' && s.id===5 ? '<a href="#watch/7">车架焊接夹具搭建</a><a href="#series/chassis/4">钢管坡口展开与焊接视频</a>' : ''}
        ${s.bookRefs.map(([key,label]) => `<a href="#chapter/${key}">原书 ${key.split('/')[1]} · ${label}</a>`).join('')}
        ${s.articleIds.map(id => `<a href="#article/${id}">精读 · ${articles[id].title}</a>`).join('')}
        ${(s.calcIds || []).map(i=>i === 'tools' ? '<a href="#tools">工具 · 轮胎曲线</a>' :
          `<a href="#calc/${i}">计算 · ${tools[i][1]}</a>`).join('')}
        ${s.id === wf.stages.length ? `<button data-jump-stage="1">回到 01 · ${wf.slug === 'powertrain' ? '复核悬置与链线' : wf.slug === 'testing' ? '更新测试计划' : wf.slug === 'machining' ? '工艺路线与图纸更新' : wf.slug === 'braking' ? '制动分配与目标复核' : wf.slug === 'suspension' ? '轮胎目标与外倾复核' : '规则复核'} ↩</button>` : ''}
      </div>
    </section>`;
}
function renderSeriesPage(slug, initialStage = progressFor(seriesWorkflows[slug]).lastStage) {
const wf = workflowWithImports(slug);
const index = Number.isInteger(initialStage) && wf.stages[initialStage - 1] ? initialStage - 1 : 0;
return `<div class="wrap page-wrap">
    ${pageHeader('系列·专题', `${slug.toUpperCase()} WORKFLOW / ${wf.videos.length} VIDEOS / ${wf.stages.length} STAGES`, wf.title, wf.subtitle,
      'videos', '视频课堂', starBtn('series/' + slug))}
    ${seriesSwitch(slug)}
    <div class="series-meta"><span>${wf.videos.length} 条视频</span><span>${seriesDuration(wf.videos)}</span>
      <span>${wf.stages.length} 个交互阶段</span><span>${wf.checks.length} 项交付自查</span>
      ${slug === 'testing' ? '<a href="#quiz">裁判快问快答 →</a>' : ''}</div>
    <section class="series-studio" data-slug="${slug}">
      <p class="ex-note"><strong>编绘说明　</strong>${wf.notice}</p>
      <div class="series-stepper" style="--steps:${wf.stages.length}" role="group" aria-label="设计阶段">${wf.stages.map((s,i) =>
        `<button data-step="${i}" aria-pressed="${i === index}"><b>${s.code}</b>${s.shortTitle}<small>${s.phase}</small></button>`).join('')}</div>
      <div class="series-player">
        <div class="ex-controls">
          <div><button data-nav="-1">← 上一步</button><button data-play>自动演示</button><button data-nav="1">下一步 →</button></div>
          <small class="series-keys"><kbd>←</kbd> <kbd>→</kbd> 阶段　<span><kbd>空格</kbd> 播放 / 暂停　</span><kbd>1–3</kbd> 工况</small>
          <button data-present aria-haspopup="dialog">投影演示模式</button>
          <button data-act="close">退出演示 · Esc</button>
        </div>
        <div class="series-stage">${seriesStage(wf, index)}</div>
      </div>
      <dialog class="series-present" aria-label="${wf.shortName}投影演示模式"></dialog>
      <section class="series-playlist"><h2>全系列目录 · ${wf.videos.length} 条</h2>
        <div class="playlist-switch" role="group" aria-label="目录排序">
          <button data-playlist-view="stage" aria-pressed="true">按设计阶段 01→${pad(wf.stages.length)}</button>
          <button data-playlist-view="group" aria-pressed="false">按同系列合集分组</button>
        </div>
        <p class="ex-note">阶段号与课程编号独立。${slug==='chassis'?'莞翎系列已收录【01–08】。':''}观看 B 站原帖需联网。</p>
        <div class="playlist-rows">${playlistRows(wf, 'stage')}</div>
      </section>
      <section class="series-check ex-check"><h2>全流程交付自查</h2><output>0 / 6</output>
        <progress aria-label="自查进度" value="0" max="6"></progress>
        ${wf.checks.map(([q,note,ref]) => `<div><label><input type="checkbox">${q}</label>
          <small>${note} <a href="#chapter/${parseInt(ref)}/${ref}">原书 ${ref} ↗</a></small></div>`).join('')}
      </section>
    </section></div>`;
}
function mountSeriesStudio(signal, reduced) {
const root = $('.series-studio');
let wf = workflowWithImports(root.dataset.slug);
let view = $('.playlist-switch [aria-pressed=true]').dataset.playlistView;
const steps = $$('.series-stepper button');
const play = $('.series-studio [data-play]');
const stage = $('.series-stage');
const player = $('.series-player');
const dialog = $('.series-present');
const present = $('[data-present]');
let index = Number($('.workflow-svg').dataset.workflowStage) - 1;
let timer;
function stop() {
clearInterval(timer);
timer = null;
play.textContent = '自动演示';
play.setAttribute('aria-pressed', false);
}
const progress = progressFor(wf);
function persist() {
const all = readSeriesProgress();
delete all[wf.slug];
all[wf.slug] = progress;
try { localStorage.setItem(seriesProgressKey, JSON.stringify(all)); }
catch { root.querySelector('.ex-note strong').textContent = '进度无法保存 · 编绘说明　'; }
}
function mark() {
progress.lastStage = index + 1;
if (!progress.visited.includes(index+1)) progress.visited.push(index+1);
persist();
steps.forEach((b,i) => b.setAttribute('aria-pressed', i === index));
const active = steps[index];
steps.forEach((b,i) => b.classList.toggle('visited',progress.visited.includes(i+1)));
const strip = active.parentElement;
strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
}
function show(next, mode = 0) {
index = (next + steps.length) % steps.length;
const same = Number($('.workflow-svg').dataset.workflowStage) === index + 1;
replaceDiagram(stage, seriesStage(wf,index,mode), same, reduced);
mark();
history.replaceState(null, '', '#series/' + wf.slug + '/' + (index + 1));
}
mark();
stop();
play.disabled = reduced;
if (reduced) stage.querySelector('.cop-marker')?.getAnimations().forEach(a=>a.cancel());
present.addEventListener('click', () => {
dialog.append(player);
dialog.showModal();
if (matchMedia('(max-width:800px)').matches && !stage.querySelector('.overview')) {
toggleSheet(stage.querySelector('.sheet-toggle'));
}
dialog.scrollTop = 0;
}, {signal});
dialog.addEventListener('close', () => {
stop();
dialog.before(player);
present.focus({preventScroll:true});
}, {signal});
window.addEventListener('keydown', e => {
if (e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey ||
e.target.isContentEditable || e.target.closest?.('input, textarea, select, button[dialog]') ||
$('dialog[open]:not(.series-present)')) return;
let button;
if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
button = player.querySelector(`[data-nav="${e.key === 'ArrowLeft' ? -1 : 1}"]`);
} else if (e.key === ' ') {
button = play;
} else if (/^[123]$/.test(e.key)) {
button = stage.querySelector(`[data-loadcase="${Number(e.key)-1}"]`);
}
if (!button) return;
e.preventDefault();
if (!e.repeat && !button.disabled) button.click();
}, {signal});
root.addEventListener('click', e => {
const b = e.target.closest('button');
if (!b || b === present) return;
if (b === play) {
if (timer || reduced) return stop();
play.textContent = '暂停演示';
play.setAttribute('aria-pressed', true);
timer = setInterval(() => show(index + 1), 7500);
return;
}
stop();
if (b.matches('.sheet-toggle')) return toggleSheet(b);
const d = b.dataset;
if (d.playlistView) {
view = d.playlistView;
$$('.playlist-switch button').forEach(el => el.setAttribute('aria-pressed', el === b));
$('.playlist-rows').innerHTML = playlistRows(wf, view);
b.focus({preventScroll:true});
}
if (d.removeImport && removeImport(d.removeImport)) {
wf = workflowWithImports(wf.slug);
const fresh = document.createElement('div');
fresh.innerHTML = renderSeriesPage(wf.slug,index+1);
for (const selector of ['.page-header .eyebrow','.series-switch','.series-meta','.series-playlist h2','.stage-videos']) {
$(selector).replaceWith(fresh.querySelector(selector));
}
$('.playlist-rows').innerHTML = playlistRows(wf, view);
$('.playlist-switch [aria-pressed=true]').focus({preventScroll:true});
}
if (d.step != null) show(+d.step);
if (d.nav) show(index + Number(d.nav));
if (d.loadcase != null) {
show(index, +d.loadcase);
$(`[data-loadcase="${d.loadcase}"]`).focus({preventScroll:true});
}
if (d.jumpStage) {
show(Number(d.jumpStage) - 1);
steps[index].focus({preventScroll:true});
$('.series-stepper').scrollIntoView({behavior:reduced ? 'instant' : 'smooth'});
}
}, {signal});
const boxes = $$('.series-check input');
boxes.forEach((box,i)=>box.checked = progress.checks.includes(i));
function updateChecks() {
const n = progress.checks.length;
$('.series-check progress').value = n;
$('.series-check output').value = `${n} / ${wf.checks.length}${n === wf.checks.length ? ' · PRE-CHECK PASS ✓' : ''}`;
}
updateChecks();
$('.series-check').addEventListener('change', () => {
progress.checks = boxes.flatMap((box,i)=>box.checked ? [i] : []);
updateChecks();
persist();
}, {signal});
signal.addEventListener('abort', stop, {once:true});
window.addEventListener('pagehide', stop, {signal});
}
const importedKey = 'fl_imported_videos';
const importCatalog = [...Object.values(seriesWorkflows).flatMap(wf=>wf.videos),
...videos.filter(v=>!videoToSeriesStage[v.bv]).map(v=>({...v,aid:v.aid || importRules.catalogAids[v.bv]}))];
const importAttr = value => escapeText(String(value ?? '')).replaceAll('"','&quot;');
function importIdentity(bv, aid, shortUrl) {
if (/^BV[A-Za-z0-9]{10}$/.test(bv)) return 'https://www.bilibili.com/video/' + bv;
if (Number.isSafeInteger(aid) && aid > 0) return 'https://www.bilibili.com/video/av' + aid;
return /^https:\/\/b23\.tv\/[A-Za-z0-9_-]+$/.test(shortUrl) ? shortUrl : '';
}
function getImportedVideos() {
try {
const items = JSON.parse(localStorage.getItem(importedKey) || '[]');
return items.filter(v => v && ['title','bv','shortUrl','uploader','seriesGroup','durationText'].every(k=>typeof v[k]==='string') &&
(!v.bv || /^BV[A-Za-z0-9]{10}$/.test(v.bv)) && v.canonicalUrl &&
v.canonicalUrl === importIdentity(v.bv,v.aid,v.shortUrl) &&
Number.isInteger(v.stage) && (v.targetSeries === 'standalone' ? v.stage === 0 :
Object.hasOwn(seriesWorkflows,v.targetSeries) && seriesWorkflows[v.targetSeries].stages[v.stage-1]) &&
(v.durationSec === null || Number.isSafeInteger(v.durationSec)));
} catch { return []; }
}
function writeImports(items) {
try {
if (items.length) localStorage.setItem(importedKey, JSON.stringify(items));
else localStorage.removeItem(importedKey);
return true;
} catch {
toast('本机存储不可用，请导出 JSON 保存。');
return false;
}
}
function removeImport(url) {
return writeImports(getImportedVideos().filter(v=>v.canonicalUrl !== url));
}
function removeImportButton(v) {
return `<button data-remove-import="${v.canonicalUrl}" aria-label="删除 ${importAttr(v.title)}">删除</button>`;
}
function classifyVideo(title, uploader = '') {
const episode = title.match(new RegExp(importRules.episode,'i'))?.[0] || '';
const seriesGroup = importRules.groups.find(([pattern]) => new RegExp(pattern,'i').test(title+' '+uploader))?.[1] || '本地导入';
let targetSeries = 'standalone', stage = 0, chapter = 1;
const tags = new Set();
for (const [slug,n,pattern] of importRules.stages) {
const found = title.match(new RegExp(pattern,'gi')) || [];
if (found.length && !tags.size) {
targetSeries = slug;
stage = n;
chapter = importRules.stageChapters[slug][n-1];
}
found.forEach(tag=>tags.add(tag));
}
if (!tags.size) {
for (const [n,pattern] of importRules.chapters) {
const found = title.match(new RegExp(pattern,'gi'));
if (found) {
chapter = n;
found.forEach(tag=>tags.add(tag));
break;
}
}
}
const seasonStage = importRules.seasonStages[Number(episode.match(/\d+/)?.[0])-1];
if (title.includes('赛博算命') && seasonStage) {
targetSeries = 'aero';
chapter = 9;
stage = seasonStage;
}
return {episode,seriesGroup,targetSeries,stage,chapter,tags:[...tags]};
}
function analyzeVideoInput(raw) {
const catalog = [...importCatalog,...getImportedVideos()];
const results = new Map();
let pending = '';
for (const line of raw.split(/\r?\n/)) {
let start = 0;
for (const match of line.matchAll(new RegExp(importRules.token,'gi'))) {
const prefix = line.slice(start,match.index).trim() || pending;
pending = '';
start = match.index + match[0].length;
const caption = (prefix.match(/【(.+)】/)?.[1] ?? (/[?&=/]/.test(prefix) ? '' : prefix))
.replace(/\s*[-–—]?\s*哔哩哔哩\s*$/,'').trim();
let bv = match[1] ? 'BV'+match[1].slice(2) : '';
let aid = Number(match[2]) || null;
const shortUrl = match[3] ? 'https://b23.tv/'+match[3] : '';
const known = catalog.find(v => (bv && bv===v.bv) || (aid && aid===v.aid) ||
(shortUrl && (shortUrl===v.shortUrl || (caption && caption===v.title))));
bv = known?.bv || bv;
aid = known?.aid || aid;
const canonicalUrl = importIdentity(bv,aid,shortUrl);
if (results.has(canonicalUrl)) continue;
const title = known?.title || caption;
const uploader = known?.uploader || '';
const info = classifyVideo(title,uploader);
const wfStage = videoToSeriesStage[bv];
const targetSeries = wfStage?.slug || known?.targetSeries || info.targetSeries;
results.set(canonicalUrl, {...info,bv,aid,shortUrl,canonicalUrl,title,uploader,targetSeries,
chapter:known?.chapter || (wfStage ? importRules.stageChapters[targetSeries][wfStage.id-1] : info.chapter),
stage:wfStage?.id ?? known?.stage ?? info.stage, seriesGroup:known?.seriesGroup || info.seriesGroup,
durationText:known?.durationText || '', durationSec:known?.durationSec || null, notes:known?.notes || '',
existing:!!known});
}
if (!start && line.trim()) pending = line.trim();
}
return [...results.values()];
}
function importSuggestions(v) {
const score = x => (x.chapter===v.chapter ? 10 : 0) +
(videoToSeriesStage[x.bv]?.slug===v.targetSeries && videoToSeriesStage[x.bv]?.id===v.stage ? 6 : 0) +
v.tags.filter(t=>[x.title,...x.tags,x.editorNote].join(' ').toLowerCase().includes(t.toLowerCase())).length*3;
const related = videos.filter(x=>x.bv!==v.bv).sort((a,b)=>score(b)-score(a)).slice(0,3);
return `<p>${v.episode ? '集数 '+escapeText(v.episode)+' · ' : ''}${v.tags.length ? escapeText(v.tags.join(' / ')) : '关键词不足，请补充标题或手动选择'}
    · <a href="#chapter/${v.chapter}">原书第 ${v.chapter} 章 · ${chapterName(v.chapter)} ↗</a></p>
    <div class="related-imports">${related.map(x=>`<a href="#watch/${x.id}">${escapeText(x.title)} ↗</a>`).join('')}</div>`;
}
function importStages(slug, stage) {
return seriesWorkflows[slug]?.stages.map(s=>`<option value="${s.id}" ${s.id===stage?'selected':''}>${s.code} · ${s.title}</option>`).join('') ||
'<option value="0">独立视频</option>';
}
function importCard(v,i) {
const field = (name,label,placeholder='',wide=false) =>
`<label class="${wide?'wide':''}">${label}<input name="${name}" value="${importAttr(v[name])}" placeholder="${placeholder}" maxlength="300"></label>`;
return `<form class="import-preview" data-source="${importAttr(JSON.stringify(v))}">
    <h3>${pad(i+1)} · <span>${v.existing?'站内已有':'全新待导入'}</span> <small>${v.shortUrl || v.bv || 'av'+v.aid}</small></h3>
    <div class="import-fields">
      ${field('title','视频标题','填写标题以自动推荐专题',true)}
      ${field('uploader','UP 主','待补') }${field('durationText','时长','分:秒 或 时:分:秒')}
      <label>目标专题<select name="targetSeries">${[...Object.values(seriesWorkflows).map(w=>[w.slug,w.shortName]),['standalone','独立视频']].map(([val,label])=>
        `<option value="${val}" ${val===v.targetSeries?'selected':''}>${label}</option>`).join('')}</select></label>
      <label>对应阶段<select name="stage">${importStages(v.targetSeries,v.stage)}</select></label>
      ${field('seriesGroup','合集名称')}${field('notes','备注','例如，复查模型边界条件')}
    </div>
    <div class="import-suggestions">${importSuggestions(v)}</div>
    <div class="import-actions"><button class="primary" type="submit" ${v.existing?'disabled':''}>保存到本地合集</button>
      <button type="button" data-export-one>导出 JSON</button>
      <button type="button" data-cli>复制 CLI 解析命令</button></div>
  </form>`;
}
function importDestination(v) {
return v.targetSeries==='standalone' ? '#import' : `#series/${v.targetSeries}/${v.stage}`;
}
function importStrip() {
const items = getImportedVideos();
return items.length ? `<div class="import-strip"><a href="#import">我的本地导入 (${items.length})</a>
    ${items.map(v=>`<a href="${importDestination(v)}">${escapeText(v.title)}</a>`).join('')}</div>` : '';
}
function importLibrary() {
const items = getImportedVideos();
return `<h2>我的本地导入库 · ${items.length}</h2>${items.length ?
    `<div class="import-actions"><button data-export-all>导出全部 JSON</button><button data-clear-imports>清空本地导入</button></div>
    ${items.map(v=>`<div class="series-video"><div><strong>${escapeText(v.title)}</strong>
      <small>${escapeText([v.seriesGroup,v.uploader,v.durationText,v.notes].filter(Boolean).join(' · '))}</small></div>
      <div>${v.stage ? `<a href="${importDestination(v)}">${seriesWorkflows[v.targetSeries].shortName} · 阶段 ${pad(v.stage)} ↗</a>` : ''}
      <a href="${v.canonicalUrl}" target="_blank" rel="noopener noreferrer">B 站原帖 ↗</a>${removeImportButton(v)}</div></div>`).join('')}` :
    '<p>还没有本地视频。保存后可从这里跳转到对应专题，也可以导出备份。</p>'}`;
}
function renderImporter() {
return `<div class="wrap page-wrap importer">
    ${pageHeader('视频·导入','LINK IMPORTER / OFFLINE ANALYZER','快速导入与分析 B 站视频',
      '粘贴分享文案或视频编号，按标题匹配原书章节和设计阶段。记录仅保存在当前浏览器。','videos','视频课堂')}
    <section class="import-box">
      <label for="importInput">分享文案或链接 <small>可一次粘贴多条，建议每行一条</small></label>
      <textarea id="importInput" rows="4" placeholder="【视频标题-哔哩哔哩】 https://b23.tv/…&#10;也支持 BV 号、av 号和完整视频链接"></textarea>
      <div class="import-actions"><button class="primary" data-analyze>立即分析</button><button data-example>填入示例</button><button data-reset-input>清空</button>
      <output id="importStatus" aria-live="polite"></output></div>
      <p>离线模式不会访问 B 站。短链只保留地址，真实时长、UP 主与官方合集可用 CLI 联网查询。</p>
    </section>
    <div id="importResults"></div>
    <section class="imported-library">${importLibrary()}</section></div>`;
}
function exportImports(data) {
const a = document.createElement('a');
a.href = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
a.download = 'formula-lab-videos.json';
a.click();
setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function readImportCard(form) {
const v = JSON.parse(form.dataset.source);
const fields = Object.fromEntries([...new FormData(form)].map(([k,s])=>[k,s.trim()]));
const {title,uploader,durationText,targetSeries} = fields;
if (durationText && !/^(?:\d{1,3}:)?[0-5]?\d:[0-5]\d$/.test(durationText)) {
toast('请按 12:34 或 01:02:03 填写时长');
form.elements.durationText.focus();
return;
}
const durationSec = durationText ? durationText.split(':').reduce((n,s)=>60*n+Number(s),0) : null;
const info = classifyVideo(title,uploader);
const chapter = targetSeries==='standalone' ? (title===v.title ? v.chapter : info.chapter) : importRules.stageChapters[targetSeries][Number(fields.stage)-1];
return {...v,...fields,title:title || v.bv || v.shortUrl || 'av'+v.aid,seriesGroup:fields.seriesGroup || '本地导入',
stage:Number(fields.stage),chapter,durationSec,episode:info.episode,tags:info.tags};
}
function mountImporter(signal) {
const root = $('.importer');
const input = $('#importInput');
const results = $('#importResults');
const status = $('#importStatus');
function refreshLibrary() {
$('.imported-library').innerHTML = importLibrary();
for (const form of $$('.import-preview')) {
const v = JSON.parse(form.dataset.source);
const known = analyzeVideoInput(v.canonicalUrl)[0].existing;
form.querySelector('[type=submit]').disabled = known;
form.querySelector('h3 span').textContent = known?'站内已有':'全新待导入';
}
}
root.addEventListener('change',e=>{
const form = e.target.form;
if (!form) return;
const fields = form.elements;
if (e.target.name==='title') {
const info = classifyVideo(fields.title.value,fields.uploader.value);
fields.targetSeries.value = info.targetSeries;
fields.stage.innerHTML = importStages(info.targetSeries,info.stage);
fields.seriesGroup.value = info.seriesGroup;
} else if (e.target.name==='targetSeries') {
fields.stage.innerHTML = importStages(fields.targetSeries.value,1);
}
const v = readImportCard(form);
if (v) form.querySelector('.import-suggestions').innerHTML = importSuggestions(v);
},{signal});
root.addEventListener('submit',e=>{
e.preventDefault();
const v = readImportCard(e.target);
if (!v) return;
if (analyzeVideoInput(v.canonicalUrl)[0].existing) return toast('站内已有此视频');
if (writeImports([v,...getImportedVideos()])) {
refreshLibrary();
toast('已保存到本地合集');
}
},{signal});
root.addEventListener('click',async e=>{
const b = e.target.closest('button');
if (!b) return;
const d = b.dataset;
if ('example' in d || 'resetInput' in d) {
input.value = 'example' in d ? '【车架夹具设计练习-哔哩哔哩】 https://b23.tv/demoFixture\nBV1aByXzAEPe' : '';
results.replaceChildren();
status.value = input.value ? '示例短链仅供离线演示' : '';
input.focus();
}
if ('analyze' in d) {
const items = analyzeVideoInput(input.value);
status.value = items.length ? `识别 ${items.length} 条 · 新增候选 ${items.filter(v=>!v.existing).length} 条` : '未识别到有效的 BV、av 或 b23.tv 短链';
results.innerHTML = items.map(importCard).join('');
}
if ('exportAll' in d) exportImports(getImportedVideos());
if ('exportOne' in d) {
const v = readImportCard(b.form);
if (v) exportImports([v]);
}
if ('cli' in d) {
const v = JSON.parse(b.form.dataset.source);
const cmd = `python scripts/import_video.py "${v.shortUrl || v.canonicalUrl}"`;
try { await navigator.clipboard.writeText(cmd); toast('已复制联网解析命令'); }
catch { window.prompt('请复制命令',cmd); }
}
if (d.removeImport && removeImport(d.removeImport)) refreshLibrary();
if ('clearImports' in d && confirm('清空本机全部导入记录？此操作无法撤销。') && writeImports([])) refreshLibrary();
},{signal});
}
const layerKeys = Object.keys(machLayers);
const layerCover = key => 'mach-' + key.toLowerCase();
function moduleBanner(cover, label, title, description, action = '', back = 'home') {
return `<section class="dark-banner module-banner-bg" style="--photo:var(--img-${cover})">
    <div><a class="crumb" href="#${back}">${icon('arrow-left',14)} ${back === 'home' ? '首页' : '机加工艺'}</a>
      <div class="mach-label">${label}</div><h1>${title}</h1><p>${description}</p>${action}</div>
  </section>`;
}
function machiningStrip() {
return `<section class="wrap mach-strip">
    <div class="mach-cover" style="background-image:var(--img-mach-l1)"><b>WORKSHOP　/　01—04</b></div>
    <div><h2>车间·机加工艺</h2><div class="mach-options">${layerKeys.map((k,i) =>
      `<a href="#machining/${k}">${k} · ${['选工艺','做设计','挑材料','进车间'][i]}</a>`).join('')}<a href="#instruments">量具动画实验室 · ${instruments.length} 大仪器 →</a></div></div>
    <a class="primary" href="#machining">进入机加工艺模块 →</a></section>`;
}
function machTable(columns, rows) {
return `<div class="mach-scroll" tabindex="0"><table><thead><tr>${columns.map(c=>`<th>${c}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function machRefs(refs) {
return refs.map(r=>`<a href="${r.url}" target="_blank" rel="noopener noreferrer">${escapeText(r.title)} ↗</a>`).join('');
}
function quickTable(i) {
const t = machTables[i];
return `<div class="mach-options">${machTables.map((item,j)=>`<button data-table="${j}" aria-pressed="${i===j}">${item.title}</button>`).join('')}</div>
    <p>${t.note}</p>${machTable(t.columns,t.rows)}
    <details><summary>查阅数据来源</summary>${machRefs(t.refs.map(id=>machiningSources[id]))}</details>`;
}
function renderMachining(route) {
const layer = layerKeys.includes(route) ? route : '';
return `<div class="wrap page-wrap mach">
    ${moduleBanner('mach-l1','WORKSHOP　/　FSAE','机加工艺',`4 层　/　${machiningGuides.length} 篇指南　/　3 张速查表　/　<span style="white-space:nowrap">${Object.keys(machiningSources).length} 个核验来源</span>`,
      '<button class="btn-pill solid" data-jump="mach-tables">工程速查表 ↓</button>')}
    <div class="mach-branches"><button data-jump="mach-list">机加工艺指南 · ${machiningGuides.length} 篇 ↓</button>
      <a href="#instruments">测量仪器与量具动画实验室 · ${instruments.length} 大仪器 →</a></div>
    <div class="mach-options"><a href="#series/machining">制造全流程 · 6 阶段动画与视频 →</a></div>
    <div class="mach-layers">${layerKeys.map(k=>`<button data-layer="${k}" aria-pressed="${k===layer}">
      <span class="mach-cover" style="background-image:var(--img-${layerCover(k)})"><b>${k}　/　${machiningGuides.filter(g=>g.layer===k).length} 篇</b></span>
      <strong>${machLayers[k]}</strong></button>`).join('')}</div>
    <section id="mach-list"><h2>工艺指南</h2>
      <div class="mach-options">${['',...layerKeys].map(k=>`<button data-layer="${k}" aria-pressed="${k===layer}">${k||'全部'}</button>`).join('')}</div>
      <div class="mach-grid">${machiningGuides.map(g=>`<a href="#machining/${g.id}" data-level="${g.layer}" ${layer && g.layer!==layer?'hidden':''}>
        <small>${g.layer}　/　${pad(g.order)}　·　${g.difficulty}　↗</small><h3>${g.title}</h3><p>${g.summary}</p></a>`).join('')}</div>
    </section>
    <section id="mach-tables"><h2>工程速查表</h2><div id="quick-sheet">${quickTable(/^table[0-2]$/.test(route) ? Number(route.at(-1)) : 0)}</div></section>
  </div>`;
}
document.addEventListener('click', e => {
const b = e.target.closest('button[data-layer],button[data-table]');
if (!b) return;
if (b.hasAttribute('data-table')) {
$('#quick-sheet').innerHTML = quickTable(Number(b.dataset.table));
$('#quick-sheet [aria-pressed="true"]').focus({preventScroll:true});
return;
}
const k = b.dataset.layer;
$$('[data-layer]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.layer===k));
$$('[data-level]').forEach(el=>el.hidden=!!k && el.dataset.level!==k);
if (b.closest('.mach-layers')) $('#mach-list').scrollIntoView();
});
function machiningDetail(g) {
const related = instruments.filter(t=>t.guide===g.id);
const wf = seriesWorkflows.machining;
const stages = wf.stages.filter(s=>s.machiningRefs.includes(g.id));
const first = stages[0];
return `<div class="wrap page-wrap mach">
    ${moduleBanner(layerCover(g.layer),g.layer+'　/　'+g.layerTitle,g.title,g.subtitle,
      `<div class="mach-actions">${starBtn('machining/'+g.id)} ${g.difficulty} · 约 ${g.readMin} 分钟</div>`,'machining')}
    <section class="mach-preview watch-mini-diagram mini-stage" data-slug="machining">
      <div class="mini-art">${stageDiagram(wf, first.id-1, 0, 'mini-mode')}</div>
      <div class="mach-overview">
        <small>制造图解　/　${first.code} · ${first.phase}</small>
        <h2>${first.title}</h2>
        <p>${g.summary}</p>
        <div class="mach-options">${stages.map(s=>`<a href="#series/machining/${s.id}">制造动画 · ${s.code} ${s.shortTitle} →</a>`).join('')}</div>
      </div>
    </section>
    <article class="mach-detail">
      ${related.length ? `<div class="mach-options">车间实操
        ${related.map(t=>`<a href="#instruments/${t.id}">${t.short} →</a>`).join('')}</div>` : ''}
      <h2>工程规则</h2><div class="mach-rules">${machTable(['检查对象','判定依据','加工与验证'],g.rules.map(r=>[r.metric,r.value,r.note]))}</div>
      <h2>常见误区</h2><div class="mach-pitfalls">${g.pitfalls.map(p=>`<div><b>别这么做</b>${p.bad}</div><div><b>应该这么做</b>${p.good}</div>`).join('')}</div>
      <h2>车间自检</h2><div class="mach-checklist">${g.checklist.map(t=>`<label><input type="checkbox"> ${t}</label>`).join('')}</div>
      <a class="primary" href="#chapter/${g.linkedChapter}">原书 · ${chapterName(g.linkedChapter)} →</a>
      <h2>参考来源</h2>${machRefs(g.sources)}
    </article></div>`;
}
const cad3d = (() => {
const tau = 2*Math.PI;
const sub = (a,b)=>a.map((v,i)=>v-b[i]);
const cross = ([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const unit = v=>v.map(n=>n/(Math.hypot(...v)||1));
const grid = (m,n,point)=>{
const vertices=[], indices=[];
for(let i=0;i<=m;i++) for(let j=0;j<=n;j++) {
vertices.push(...point(i,j));
const k=i*(n+1)+j;
if(i<m && j<n) indices.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2);
}
return {vertices,indices};
};
function quad(mesh,a,b,c,d,na,nb,nc,nd) {
const k=mesh.vertices.length/6, normal=na || unit(cross(sub(b,a),sub(c,a)));
mesh.vertices.push(...a,...normal,...b,...(nb||normal),...c,...(nc||normal),...d,...(nd||normal));
mesh.indices.push(k,k+1,k+2,k,k+2,k+3);
}
function prism(points,d) {
const mesh={vertices:[],indices:[]}, front=points.map(p=>[...p,d/2]), back=points.map(p=>[...p,-d/2]);
for(let i=0;i<points.length;i++) {
const j=(i+1)%points.length;
quad(mesh,back[i],back[j],front[j],front[i]);
if(i && j) {
quad(mesh,front[0],front[i],front[j],front[j]);
quad(mesh,back[0],back[j],back[i],back[i]);
}
}
return mesh;
}
function box(w,h,d) {
return prism([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],d);
}
function chamferBox(w,h,d,c=Math.min(w,h)*.12) {
const a=w/2,b=h/2,e=Math.min(c,a*.42,b*.42);
return prism([[-a+e,-b],[a-e,-b],[a,-b+e],[a,b-e],[a-e,b],[-a+e,b],[-a,b-e],[-a,-b+e]],d);
}
function lathe(profile,segs=24,sweep=tau,start=0) {
const mesh={vertices:[],indices:[]};
for(let i=1;i<profile.length;i++) {
const [r,y]=profile[i-1], [s,h]=profile[i];
const p=(a,r,y)=>[r*Math.cos(a),y,r*Math.sin(a)];
const n=a=>unit([(h-y)*Math.cos(a),r-s,(h-y)*Math.sin(a)]);
for(let j=0;j<segs;j++) {
const a=start+sweep*j/segs,b=start+sweep*(j+1)/segs;
quad(mesh,p(a,r,y),p(a,s,h),p(b,s,h),p(b,r,y),n(a),n(a),n(b),n(b));
}
}
return mesh;
}
function cylinder(rTop,rBot,h,segs=24) {
return lathe([[0,-h/2],[rBot,-h/2],[rTop,h/2],[0,h/2]],segs);
}
function sphere(r,lat=14,lon=20) {
return grid(lat,lon,(i,j)=>{
const u=Math.PI*(i/lat-.5),v=tau*j/lon, c=Math.cos(u);
const n=[c*Math.cos(v),Math.sin(u),c*Math.sin(v)];
return [...n.map(x=>x*r),...n];
});
}
function torus(R,r,segU=28,segV=12) {
return grid(segU,segV,(i,j)=>{
const u=tau*i/segU,v=-tau*j/segV,c=Math.cos(v),s=Math.sin(v);
return [(R+r*c)*Math.cos(u),r*s,(R+r*c)*Math.sin(u),c*Math.cos(u),s,c*Math.sin(u)];
});
}
function tube(points,r,segs=10) {
const end=points.length-1, loop=Math.hypot(...sub(points[0],points[end]))<1e-6;
let side;
const frames=points.map((p,i)=>{
const t=unit(sub(points[i===end ? (loop?1:end) : i+1],points[i===0 ? (loop?end-1:0) : i-1]));
if(!side || Math.hypot(...cross(t,side))<.001) side=Math.abs(t[1])<.9 ? [0,1,0] : [1,0,0];
const up=unit(cross(t,side));
side=cross(up,t);
return [side,up];
});
if(loop) frames[end]=frames[0];
return grid(end,segs,(i,j)=>{
const [a,b]=frames[i], u=-tau*j/segs;
const n=a.map((x,k)=>x*Math.cos(u)+b[k]*Math.sin(u));
return [...points[i].map((x,k)=>x+r*n[k]),...n];
});
}
function helix(R,length,turns,wireR,segsPerTurn=14) {
const count=Math.ceil(turns*segsPerTurn);
return tube(Array.from({length:count+1},(_,i)=>{
const a=tau*turns*i/count;
return [R*Math.cos(a),length*(i/count-.5),R*Math.sin(a)];
}),wireR,8);
}
const vertex=`#version 300 es
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    uniform mat4 modelView, projection, lightVP;
    out vec3 N, P, shadowPos, vLocal;
    void main(){
      vec4 p=modelView*vec4(position,1.);
      gl_Position=projection*p;
      N=transpose(inverse(mat3(modelView)))*normal;
      P=p.xyz;
      vLocal=position;
      shadowPos=(lightVP*p).xyz*.5+.5;
    }`;
const fragment=`#version 300 es
    precision highp float;
    in vec3 N, P, shadowPos, vLocal;
    uniform vec3 color;
    uniform vec4 material;
    uniform float highlight, dark;
    uniform highp sampler2DShadow shadows;
    out vec4 pixel;
    vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){
      float metal=material.x, rough=material.y;
      if(metal<0.){
        float d=dot(vLocal.xz,vLocal.xz);
        float inSh=float(all(greaterThan(shadowPos.xy,vec2(.002))) && all(lessThan(shadowPos.xy,vec2(.998))));
        float fsh=0.;
        for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++)
          fsh+=texture(shadows,shadowPos+vec3(vec2(x,y)*1.6/2048.,-.0012))/9.;
        float castSh=inSh*(1.-fsh)*.25*(1.-smoothstep(.18,.96,d));
        float aoSh=.24*(1.-smoothstep(.01,.64,d));
        vec2 gcoord=vLocal.xz*7.;
        vec2 gdist=abs(fract(gcoord-.5)-.5)/max(fwidth(gcoord),vec2(1e-4));
        float gridLine=(1.-min(min(gdist.x,gdist.y),1.))*(1.-smoothstep(.08,.92,d));
        float gAlpha=gridLine*(dark>.5?.14:.09);
        float sAlpha=clamp(aoSh+castSh,0.,.42);
        vec3 gCol=dark>.5?vec3(.58,.66,.78):vec3(.22,.27,.34);
        float outA=max(sAlpha,gAlpha);
        vec3 outC=mix(vec3(.04,.045,.055),gCol,clamp(gAlpha/max(outA,1e-4),0.,1.));
        pixel=vec4(outC,outA);
        return;
      }
      float grain=fract(52.982*fract(dot(vLocal,vec3(29.831,71.753,37.719))))-.5;
      float brush=metal>.72 ? sin(63.*vLocal.y+grain*.8)*.04+sin(19.*vLocal.y)*.018+grain*.065 : 0.;
      rough=clamp(rough+brush,.12,1.);
      vec3 n=normalize(gl_FrontFacing?N:-N), v=normalize(vec3(-P.xy*.18,1.));
      if(metal>=.22 && metal<=.58 && rough>.42) n=normalize(n+vec3(grain,-grain*.5,grain*.7)*.042);
      vec3 l=normalize(vec3(-1.2,1.8,1.5)), rim=normalize(vec3(1.5,.9,-1.2));
      float diff=max(dot(n,l),0.), nv=clamp(dot(n,v),.001,1.), edge=pow(1.-nv,3.);
      float shadow=0.;
      for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++)
        shadow+=texture(shadows,shadowPos+vec3(vec2(x,y)*1.45/2048.,-.0012-.0018*(1.-diff)))/9.;
      vec3 base=pow(color,vec3(2.2)), r=reflect(-v,n);
      float ao=.84+.16*smoothstep(-.75,.65,n.y);
      vec3 sky=mix(vec3(.17,.18,.22),vec3(.65,.72,.82),.5+.5*n.y)*(1.-.18*dark)*ao;
      if(metal>=.22 && metal<=.58 && rough>.45) base*=1.+grain*.34;
      float strip=exp(-pow(abs(r.y+.18*r.x-.54+brush*.34)/(.105+.32*rough),2.))
                 +.68*exp(-pow(abs(r.x-.67)/(.065+.23*rough),2.))
                 +.45*exp(-pow(abs(r.x+.72)/(.075+.26*rough),2.));
      float room=.035+smoothstep(.035,.23+.22*rough,abs(r.y+.09))*
        (mix(.23,.53,smoothstep(-.6,.65,r.y))+strip*(metal>.85?2.15:1.85)*(1.-rough))*(1.+brush);
      vec3 warm=base.r>base.b+.22?vec3(1.06,.98,.88):vec3(1.);
      vec3 h=normalize(l+v), F0=mix(vec3(.04),base,metal);
      vec3 F=F0+(1.-F0)*pow(1.-clamp(dot(h,v),0.,1.),5.);
      float a2=pow(rough,4.), nh=max(dot(n,h),0.), k=(rough+1.)*(rough+1.)/8.;
      float den=nh*nh*(a2-1.)+1.;
      float ggx=a2*diff/(12.56637*den*den*mix(nv,1.,k)*mix(diff,1.,k));
      vec3 light=sky+vec3(1.1,1.,.87)*diff*(.19+.81*shadow)+vec3(.55,.74,1.)*max(dot(n,rim),0.);
      vec3 c=base*light*(.87-.75*metal)+F0*warm*room*(.45+.55*ao)*(.36+.64*shadow)+F*ggx*shadow;
      float edgeGlint=clamp(length(fwidth(n))*.38,0.,1.)*(.25+.75*metal);
      c+=vec3(.45,.66,.91)*edge*(.14+.33*metal)+vec3(.78,.86,.96)*edgeGlint*.16+base*material.z;
      if(material.w<.5) c+=vec3(.62,.82,.96)*edge*.55;
      c+=highlight*vec3(1.,.35,.055)*(.18+.45*edge+.15*diff);
      vec3 x=aces(c);
      pixel=vec4(mix(12.92*x,1.055*pow(x,vec3(1./2.4))-.055,step(vec3(.0031308),x)),material.w);
    }`;
return {geo:{box,chamferBox,prism,cylinder,lathe,sphere,torus,tube,helix,quad},vertex,fragment};
})();
function createCad3DViewer(container,options) {
const canvas=document.createElement('canvas'), labels=document.createElement('div');
canvas.className='cad3d-canvas';
canvas.setAttribute('aria-label',options.name+'，拖拽旋转，滚轮缩放');
labels.className='cad3d-labels';
container.replaceChildren(canvas,labels);
const gl=canvas.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:true});
const fallback=()=>container.innerHTML='<p>当前设备无法显示 WebGL2 模型，请切换至「2D 精密图纸」。</p>';
if(!gl) {
fallback();
return {unavailable:true,destroy:()=>container.replaceChildren(),update(){}};
}
const controller=new AbortController(), {signal}=controller;
const listen=(el,event,fn,params={})=>el.addEventListener(event,fn,{...params,signal});
const {model}=options, root=document.documentElement;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const meshes=new Map(), programs=[];
let frame=0, resize, theme, depth, target;
function destroy() {
if(signal.aborted) return;
cancelAnimationFrame(frame);
controller.abort();
resize?.disconnect();
theme?.disconnect();
for(const {vao,vbo,ibo} of meshes.values()) {
gl.deleteVertexArray(vao);
gl.deleteBuffer(vbo);
gl.deleteBuffer(ibo);
}
meshes.clear();
programs.forEach(p=>gl.deleteProgram(p));
if(target) gl.deleteFramebuffer(target);
if(depth) gl.deleteTexture(depth);
gl.getExtension('WEBGL_lose_context')?.loseContext();
container.replaceChildren();
}
listen(canvas,'webglcontextlost',()=>{destroy(); fallback(); options.onLoss?.();});
function shaderProgram(vertex,fragment) {
const p=gl.createProgram();
programs.push(p);
for(const [kind,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
const shader=gl.createShader(kind);
gl.shaderSource(shader,code);
gl.compileShader(shader);
gl.attachShader(p,shader);
gl.deleteShader(shader);
if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
}
gl.linkProgram(p);
if(!gl.getProgramParameter(p,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
const uniforms={};
for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++) {
const {name}=gl.getActiveUniform(p,i);
uniforms[name]=gl.getUniformLocation(p,name);
}
return {p,...uniforms};
}
function upload(geo) {
if(meshes.has(geo)) return meshes.get(geo);
const {vertices,indices}=geo;
const mesh={vao:gl.createVertexArray(),vbo:gl.createBuffer(),ibo:gl.createBuffer(),count:indices.length};
meshes.set(geo,mesh);
gl.bindVertexArray(mesh.vao);
gl.bindBuffer(gl.ARRAY_BUFFER,mesh.vbo);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.ibo);
gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(indices),gl.STATIC_DRAW);
for(let i=0;i<2;i++) {
gl.enableVertexAttribArray(i);
gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12);
}
const ranges=[[Infinity,-Infinity],[Infinity,-Infinity],[Infinity,-Infinity]];
for(let i=0;i<vertices.length;i+=6) for(let k=0;k<3;k++) {
ranges[k][0]=Math.min(ranges[k][0],vertices[i+k]);
ranges[k][1]=Math.max(ranges[k][1],vertices[i+k]);
}
mesh.corners=[];
for(const x of ranges[0]) for(const y of ranges[1]) for(const z of ranges[2]) mesh.corners.push({x,y,z});
return mesh;
}
let studio,shadow;
const ground={material:{color:[0,0,0],metal:-1,opacity:.42},highlight:0};
try {
studio=shaderProgram(cad3d.vertex,cad3d.fragment);
shadow=shaderProgram(`#version 300 es
      layout(location=0) in vec3 position;
      uniform mat4 mvp;
      void main(){gl_Position=mvp*vec4(position,1.);}`, '#version 300 es\nprecision highp float; void main(){}');
depth=gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D,depth);
gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,2048,2048);
for(const [key,value] of [[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],
[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])
gl.texParameteri(gl.TEXTURE_2D,key,value);
target=gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER,target);
gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,depth,0);
gl.drawBuffers([gl.NONE]);
gl.readBuffer(gl.NONE);
if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE) throw Error('阴影缓冲不可用');
ground.mesh=upload(cad3d.geo.box(2,.001,2));
for(const group of model.groups) for(const item of group.items) {
item.mesh=upload(item.geo);
item.bounds=item.mesh.corners.map(p=>item.matrix.transformPoint(p));
}
} catch(error) {
destroy();
fallback();
console.warn(error);
return {unavailable:true,destroy:()=>container.replaceChildren(),update(){}};
}
gl.enable(gl.DEPTH_TEST);
gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const matrix=(loc,m)=>gl.uniformMatrix4fv(loc,false,m.toFloat32Array());
function draw(item) {
if(item.material.doubleSide) gl.disable(gl.CULL_FACE);
else gl.enable(gl.CULL_FACE);
gl.bindVertexArray(item.mesh.vao);
const {count}=item.mesh, fraction=item.fraction;
gl.drawElements(gl.TRIANGLES,fraction==null ? count :
Math.max(0,Math.floor((count*Math.min(1,fraction))/3)*3),gl.UNSIGNED_INT,0);
}
const iso=model.iso||[-25,21];
let [yaw,pitch]=iso, dist=1, explode=0, goal=0, drag, state={}, last=0, camera;
const minDist=.35,maxDist=2.8;
const reduced=()=>root.dataset.motion==='reduced';
function request() {
if(!frame && !signal.aborted) frame=requestAnimationFrame(render);
}
function annotate(vp,width,height) {
const occupied=[];
while(labels.childElementCount>model.labels.length) labels.lastChild.remove();
model.labels.forEach(({group,point,text,warning,tip},i)=>{
const [x,y,z]=point, p=vp.multiply(group.world).transformPoint({x,y,z});
const el=labels.children[i] || labels.appendChild(document.createElement('span'));
el.classList.toggle('edm-warning',!!warning);
el.classList.toggle('cad-tip',!!tip);
el.hidden=p.w<=0 || !group.visible;
if(el.hidden) return;
if(el.textContent!==text) {
const caption=document.createElement('b');
caption.textContent=text;
el.replaceChildren(caption);
}
const ax=(1+p.x/p.w)*width/2, ay=(1-p.y/p.w)*height/2;
const hw=el.offsetWidth/2+7, hh=el.offsetHeight/2+6;
const mx=Math.max(width*.06,hw), my=Math.max(height*.06,hh);
const left=clamp(ax+(ax<width/2?-1:1)*Math.min(width*.1,75),mx,width-mx);
const above=ay<height*.6;
let top=above ? my : height-my;
if(occupied.some(b=>Math.abs(left-b.x)<hw+b.w && Math.abs(top-b.y)<hh+b.h))
top=above ? height-my : my;
occupied.push({x:left,y:top,w:hw,h:hh});
el.style.left=100*left/width+'%';
el.style.top=100*top/height+'%';
el.style.setProperty('--length',Math.hypot(ax-left,ay-top)+'px');
el.style.setProperty('--angle',Math.atan2(ay-top,ax-left)+'rad');
});
}
let projection,down;
function pick(e) {
if(state.process!==false || !projection || !down || Math.hypot(e.clientX-down.clientX,e.clientY-down.clientY)>4) return;
const r=canvas.getBoundingClientRect(), x=2*(e.clientX-r.left)/r.width-1, y=1-2*(e.clientY-r.top)/r.height;
let depth=Infinity,part;
for(const g of model.groups) if(g.visible) for(const item of g.items) {
if(item.material.opacity<.3 || !item.mv) continue;
const m=projection.multiply(item.mv),{vertices:v,indices}=item.geo;
const corners=item.mesh.corners.map(c=>m.transformPoint(c));
if(['x','y'].some((k,i)=>corners.every(p=>p[k]<[x,y][i]) || corners.every(p=>p[k]>[x,y][i]))) continue;
const points=[];
for(let i=0;i<v.length;i+=6) points.push(m.transformPoint({x:v[i],y:v[i+1],z:v[i+2]}));
for(let i=0;i<indices.length*(item.fraction??1)-2;i+=3) {
const a=points[indices[i]],b=points[indices[i+1]],c=points[indices[i+2]];
const det=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
if(!det) continue;
const u=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/det;
const w=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/det;
if(u<0 || w<0 || u+w>1) continue;
const z=u*a.z+w*b.z+(1-u-w)*c.z;
if(z<depth) { depth=z; part=g.part; }
}
}
if(part!=null) options.onPart(part);
}
function render(now) {
frame=0;
const width=canvas.clientWidth,height=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,2);
if(!width || !height) return;
const w=Math.round(width*dpr),h=Math.round(height*dpr);
if(canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
const still=reduced();
const dt=Math.min(80,now-last);
explode+=(goal-explode)*(still?1:1-Math.exp(-dt/85));
if(camera) {
const [a,b,d]=camera, t=still?1:1-Math.exp(-dt/270);
yaw+=((a-yaw+540)%360-180)*t;
pitch+=(b-pitch)*t;
dist+=(d-dist)*t;
if(Math.abs((a-yaw+540)%360-180)+Math.abs(b-pitch)+Math.abs(d-dist)*100<.02) camera=null;
}
last=now;
if(Math.abs(goal-explode)<.002) explode=goal;
const moving=model.update(state,still?0:now/1000);
const rotation=new DOMMatrix().rotateSelf(pitch,0,0).rotateSelf(0,yaw,0);
const solid=[],glass=[];
let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
let left=Infinity,right=-Infinity,minY=Infinity,back=Infinity,front=-Infinity;
for(const g of model.groups) {
if(!g.visible) continue;
g.world=new DOMMatrix().translateSelf(...g.explodeVec.map(v=>v*explode)).multiplySelf(g.matrix);
const mv=rotation.multiply(g.world);
for(const item of g.items) {
item.mv=mv.multiply(item.matrix);
item.highlight=g.highlight || item.material.highlight || 0;
(item.material.opacity<1?glass:solid).push(item);
if(g.skipFit) continue;
for(const corner of item.bounds) {
const p=g.world.transformPoint(corner);
left=Math.min(left,p.x); right=Math.max(right,p.x); minY=Math.min(minY,p.y);
back=Math.min(back,p.z); front=Math.max(front,p.z);
const {x,y,z}=mv.transformPoint(corner);
x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y);
z0=Math.min(z0,z); z1=Math.max(z1,z);
}
}
}
const radius=Math.hypot(x1-x0,y1-y0,z1-z0)*.55;
const center=new DOMMatrix().scaleSelf(1/radius,1/radius,1/radius).translateSelf(-(x0+x1)/2,-(y0+y1)/2,-(z0+z1)/2);
const scale=Math.min(width*.87/(x1-x0),(height-65)*.92/(y1-y0))/dist;
const proj=new DOMMatrix().scaleSelf(2*scale*radius/width,2*scale*radius/height,-.8);
const light=new DOMMatrix().scaleSelf(1,1,-1).rotateSelf(43,0,0).rotateSelf(0,38.66,0);
for(const item of [...solid,...glass]) item.mv=center.multiply(item.mv);
ground.mv=center.multiply(rotation).translateSelf((left+right)/2,minY-.15,(back+front)/2)
.scaleSelf((right-left)*.85,1,Math.max((front-back)*.92,(right-left)*.18));
if(pitch>0) glass.push(ground);
gl.bindFramebuffer(gl.FRAMEBUFFER,target);
gl.viewport(0,0,2048,2048);
gl.clear(gl.DEPTH_BUFFER_BIT);
gl.useProgram(shadow.p);
for(const item of solid) {
matrix(shadow.mvp,light.multiply(item.mv));
draw(item);
}
gl.bindFramebuffer(gl.FRAMEBUFFER,null);
gl.viewport(0,0,w,h);
gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
gl.useProgram(studio.p);
matrix(studio.projection,proj);
matrix(studio.lightVP,light);
gl.uniform1f(studio.dark,root.dataset.theme==='dark'?1:0);
function shade(item,view=item.mv) {
const {color,metal=.4,rough=.4,emissive=0,opacity=1}=item.material;
matrix(studio.modelView,view);
gl.uniform3fv(studio.color,color);
gl.uniform4f(studio.material,metal,rough,emissive,opacity);
gl.uniform1f(studio.highlight,item.highlight);
draw(item);
}
solid.forEach(item=>shade(item));
function translucent(items) {
if(!items.length) return;
gl.enable(gl.BLEND);
gl.depthMask(false);
items.sort((a,b)=>a.mv.m43-b.mv.m43).forEach(item=>shade(item));
gl.depthMask(true);
gl.disable(gl.BLEND);
}
translucent(glass);
const detail=model.detail;
if(detail && !explode && width>630 && dist>=.6) {
const n=Math.round(Math.min(width*(detail.compact ? .19 : .23),height*.46)*dpr), pad=Math.round(15*dpr);
const y=Math.round((h-n)/2);
const focus=center.multiply(rotation).transformPoint({x:detail.point[0],y:detail.point[1],z:detail.point[2]});
const zoom=2*radius/detail.size;
gl.enable(gl.SCISSOR_TEST);
gl.scissor(pad-2,y-2,n+4,n+4);
gl.clearColor(root.dataset.theme==='dark'?.38:.18,root.dataset.theme==='dark'?.44:.31,root.dataset.theme==='dark'?.52:.48,1);
gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
gl.scissor(pad,y,n,n);
gl.viewport(pad,y,n,n);
const bg=root.dataset.theme==='dark' ? .14 : .94;
gl.clearColor(bg,bg,bg,1);
gl.clear(gl.COLOR_BUFFER_BIT);
gl.clearColor(0,0,0,0);
const local=new DOMMatrix().translateSelf(-focus.x,-focus.y,detail.view?-focus.z:0);
const inset=detail.view?new DOMMatrix().rotateSelf(detail.view[1],0,0).rotateSelf(0,detail.view[0],0)
.multiplySelf(rotation.inverse()).multiplySelf(local):null;
if(inset) matrix(studio.lightVP,light.multiply(inset.inverse()));
const closeup=new DOMMatrix().scaleSelf(zoom,zoom,-.8);
matrix(studio.projection,inset?closeup:closeup.multiply(local));
const transparent=[];
for(const g of model.groups) if(g.visible && !g.skipDetail && detail.parts.includes(g.part)) {
for(const item of g.items) {
const mv=inset?inset.multiply(item.mv):item.mv;
if(item.material.opacity===1) shade(item,mv);
else if(detail.glass) transparent.push({...item,mv});
}
}
translucent(transparent);
gl.disable(gl.SCISSOR_TEST);
gl.viewport(0,0,w,h);
}
projection=proj;
annotate(proj.multiply(center).multiply(rotation),width,height);
if(!still && (moving || explode!==goal || camera)) request();
}
function setCamera(a,b,d=1) {
camera=a==null ? null : [a%360,clamp(b,-78,78),clamp(d,minDist,maxDist)];
request();
}
function setView(view) {
camera=null;
[yaw,pitch]=({iso,front:[0,0],top:[0,78]})[view]||iso;
dist=1;
request();
}
function zoom(factor) { camera=null; options.onOrbit?.(); dist=clamp(dist*factor,minDist,maxDist); request(); }
listen(canvas,'pointerdown',e=>{
if(e.button!==0 || drag) return;
canvas.setPointerCapture(e.pointerId);
down=drag=e;
});
listen(canvas,'click',pick);
listen(canvas,'pointermove',e=>{
if(drag?.pointerId!==e.pointerId) return;
camera=null;
yaw=(yaw+(e.clientX-drag.clientX)*.48)%360;
pitch=clamp(pitch+(e.clientY-drag.clientY)*.48,-78,78);
drag=e;
options.onOrbit?.();
request();
});
for(const event of ['pointerup','pointercancel','lostpointercapture'])
listen(canvas,event,e=>{if(drag?.pointerId===e.pointerId) drag=null;});
listen(canvas,'wheel',e=>{
e.preventDefault();
zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?16:1),-160,160)*.0018));
},{passive:false});
resize=new ResizeObserver(request);
resize.observe(canvas);
theme=new MutationObserver(request);
theme.observe(root,{attributes:true,attributeFilter:['data-theme','data-motion']});
return {destroy,setView,setCamera,zoom,setExplode(value){goal=clamp(value,0,1); request();},update(next){state=next; request();}};
}
function machineMotion(s,mill) {
const {progress:p,step:i,fault}=s;
const t=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const span=(a,b,c,d)=>t(a,b)-t(c,d);
if(mill) {
const side=p<.44 ? -1 : 1, touch=p<.44 ? .39 : .49;
const hit=span(touch,touch+.006,touch+.019,touch+.025);
const edge=span(.34,.39,.409,.425)+span(.46,.49,.509,.52);
const seek=span(.26,.32,.425,.455)-span(.425,.455,.52,.574);
const cut=t(.916,.94), lap=(t(.84,.903)+t(.94,1))%1*4;
const path=(a,c)=>Math.min(1,Math.max(0,lap-a))-Math.min(1,Math.max(0,lap-c));
const u=span(.823,.84,.903,.916)+cut;
const probe=p<.695, angle=360*16*t(.23,.522);
const kick=fault?9+7*t(.30,.52):hit*3.2;
Object.assign(s,{
clamp:t(.035,.15),probe,angle,cut,
x:-19*seek-5*side*edge+u*(10-20*path(0,2)),
z:u*(6-12*path(1,3)),
y:46-16*(span(.32,.34,.417,.425)+span(.455,.46,.51,.52))-9*span(.737,.785,.82,.836)-13*cut,
offset:-side*kick+(1-edge)*1.1*Math.cos(angle*Math.PI/180),
lift:10*(1-t(.16,.23)+span(.663,.694,.70,.735)),
block:p>=.735 && p<.835,origin:i===3,hit,
cue:[p<.04?'清擦垫铁与钳口':'夹紧立柱毛坯 · 复查找平',p<.23?'装入 BT40 分中棒':'低速旋转 · 500 RPM',
fault?'⚠ 断棒 / 测头飞出':hit?'碰边！偏心头甩开':'500 RPM · '+(p<.425?'接近右侧壁':p<.455?'抬高越过毛坯':'复测左侧壁'),
'G54 · 顶面中心',p<.735?'停转换立铣刀':p<.785?'轻触对刀块':'扣除块高 · Z = 0.00',
cut?'供液试切 · 沿轮廓进给':'抬至安全高度 · 空跑轮廓'][i]
});
} else {
const out=t(.085,.16), flight=.24+.76*t(.07,.17);
const face=t(.36,.45), test=t(.515,.565), rough=t(.67,.742), fine=t(.771,.849);
const bevel=t(.875,.905), away=t(.906,.95);
const first=span(.35,.36,.45,.49), high=span(.18,.25,.305,.34);
const feed=span(.5,.515,.59,.62)+span(.66,.67,.742,.758)+span(.761,.771,.849,.863);
const x=24-8*t(.305,.35)-8*test+8*t(.565,.59)-25*rough+25*t(.758,.77)-25*fine+25*t(.863,.875)+5*away-bevel;
const z=13-13*high-first*(4.5+8.5*face)-feed*(5+1.5*t(.63,.66)+1.3*t(.758,.77))-span(.863,.875,.906,.95)*(8.8-bevel);
Object.assign(s,{x,z,high,rough,fine,test,bevel,flight,out,face,height:3*(1-t(.21,.285)),
spin:360*(9*t(.34,.59)+12*t(.66,.95)),jaw:3*(1-t(.015,.08)),
cue:[fault?'⚠ 扳手飞出 · 禁止实机演示':'⚠ 开机前必拔卡盘扳手！',
'刀尖高度偏差 '+(3*(1-t(.21,.285))).toFixed(1)+' mm',
'径向车端面 · Z0',p<.59?'短程试车外圆':'停稳测径 · X0 在轴线',
p<.742?'粗车 · 留精车余量':p<.771?'退刀返回':'精车 · 成形轴肩',
p<.905?'端边倒角':p<.95?'退刀 · 停转主轴':'停稳检验 · 复测轴径与肩距'][i]});
}
}
const seamAngle=(()=>{
const lengths=[0];
let last=10;
for(let i=1;i<=180;i++) {
const y=Math.sqrt(100-(7*Math.sin(i*Math.PI/180))**2);
lengths.push(lengths[i-1]+Math.hypot(7*Math.PI/180,y-last));
last=y;
}
return lap=>{
const d=lap*lengths[180],i=Math.max(1,lengths.findIndex(v=>v>=d));
return 181-i-(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
};
})();
function workshopMotion(s,tig) {
const {progress:p,step:i,fault}=s;
const t=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const span=(a,b,c,d)=>t(a,b)-t(c,d);
if(!tig) {
const cycle=t(.16,.34),fly=fault?t(.18,.34):0;
const pilot=span(.505,.54,.54,.555)*11+span(.555,.582,.582,.598)*15;
const drill=span(.605,.633,.633,.648)*12+span(.648,.676,.676,.697)*15;
const ream=span(.707,.789,.798,.854),bevel=span(.87,.925,.937,.982);
const feed=fault?15:9.5*span(.35,.424,.434,.493)+pilot+drill+15*ream+11*bevel;
const bit=fault?2:i<3?0:i===3?(p<.6?1:2):i-1;
const depth=(a,b,c,d)=>Math.max(3*t(a,b),6*t(c,d));
Object.assign(s,{bit,feed,fly,clamp:fault?0:t(.215,.307),punch:span(.16,.196,.201,.22),
spin:360*(fault?14*cycle:8*t(.346,.495)+6*t(.502,.596)+5*t(.604,.698)+2*t(.704,.852)+3*t(.869,.98)),
spot:t(.19,.2)*.3+1.2*t(.412,.424),pilotDepth:depth(.53,.54,.57,.582),
drillDepth:depth(.624,.633,.664,.676),reamDepth:6*t(.751,.789),bevel:t(.916,.925),
chip:i===3 && feed>4,
cue:['⚠ 严禁戴手套防卷入',fault?'⚠ 薄板甩飞 · 禁止手扶':p<.216?'样冲定位':'夹紧吊耳 · 锁死压板',
'中心钻 · 浅锥窝',p<.6?'导孔 · 啄钻排屑':'扩孔 · 留铰削余量',
'多刃铰刀 · H7 待检',p<.938?'90° 锪钻 · 孔口倒角':p<.983?'抬刀退出':'主轴停稳 · 检验孔径'][i]});
return;
}
const lap=t(.62,.86),index=t(.48,.62)*4,k=Math.min(3,Math.floor(index)),phase=index-k;
const stops=[90,270,0,180,180],mix=Math.min(1,phase*2);
const angle=i<3?90:i===3?stops[k]+(stops[k+1]-stops[k])*Math.max(0,2*phase-1):seamAngle(lap);
const gas=fault?0:t(.30,.408)*(1-t(.955,.96)),arc=i===4 || i===3 && phase<.5;
const dip=(1-Math.cos(lap*40*Math.PI))/2;
Object.assign(s,{angle,lap,gas,arc,dip,clean:t(0,.15),clamp:t(.16,.24),ground:t(.222,.295),
lift:10*(1-t(.30,.46)+t(.968,1))+(i===3?5*Math.sin(Math.PI*Math.max(0,phase*2-1)):0),
tacks:i<3?0:i===3?k+Number(mix>.4):4,beads:fault?20:Math.floor(lap*40+.00001),
cue:['马鞍口间隙 ≤ 0.5 mm',p<.239?'夹具对称压紧':'夹牢回路线',
fault?'⚠ 断气 · 氧化气孔 / 烧钨极':'氩气 '+(10*gas).toFixed(1)+' L/min',
'对称点固 · '+(k+1)+' / 4','75° 推焊 · 15° 点送',
p<.96?'熄弧保气 · '+((.96-p)*40).toFixed(1)+' s':'停气 · 检查弧坑'][i]});
}
function edmDriveState(p) {
const t=Math.min(1,Math.max(0,(p-.72)/.06));
return {
motor:p>=.48 && p<.81 || p>=.86,
stop:p>=.81 && p<.86,
tight:t*t*(3-2*t),
pull:Math.min(1,Math.max(0,(p-.81)/(.85-.81))),
pulse:p>=.952
};
}
const machine3DRegistry = {};
function buildInstrument3D(id) {
const geo=cad3d.geo, groups=[], cache=new Map(), model={groups,labels:[]};
const rad=a=>a*Math.PI/180, each=(n,fn)=>{for(let i=0;i<n;i++) fn(i,i*360/n);};
const mat=(hex,metal=.7,rough=.32,emissive=0,opacity=1)=>({
color:[16,8,0].map(b=>((hex>>b)&255)/255),metal,rough,emissive,opacity
});
const steel=mat(0xc7cdd4,.86,.26), alum=mat(0x8c99a8,.78,.34), iron=mat(0x383c44,.35,.62);
const black=mat(0x151c26,.24,.52), white=mat(0xe8e9e4,.22,.47), brass=mat(0xcfa24e,.88,.28);
const blue=mat(0x21527e,.52,.38), enamel=mat(0x406983,.42,.39), red=mat(0xd6333f,.15,.18);
const green=mat(0x179560,.24,.32), ruby=mat(0xf21e32,.17,.15,.55), wire=mat(0x4798e0,.85,.24,.23);
const X=[0,0,-90],Z=[90,0,0], O=[0,0,0];
const pose=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new DOMMatrix().translateSelf(x,y,z)
.rotateSelf(0,0,rz).rotateSelf(0,ry,0).rotateSelf(rx,0,0);
function group(part,explodeVec,matrix=pose()) {
const g={part,explodeVec,matrix,items:[],visible:true,highlight:0};
groups.push(g);
return g;
}
function label(group,point,text) { model.labels.push({group,point,text}); }
function shape(kind,...args) {
const key=kind+args.join(',');
if(!cache.has(key)) cache.set(key,geo[kind](...args));
return cache.get(key);
}
function add(g,geometry,material,matrix) { g.items.push({geo:geometry,material,matrix}); }
function box(g,m,x,y,z,w,h,d,rot=O) {
add(g,shape('box',w,h,d),m,pose(x,y,z,...rot));
}
function cyl(g,m,x,y,z,r,h,rot=O,n=40) {
add(g,shape('cylinder',r,r,h,n),m,pose(x,y,z,...rot));
}
function ball(g,m,x,y,z,r) { add(g,shape('sphere',r),m,pose(x,y,z)); }
function turned(g,m,x,y,z,profile,rot=O,n=48) {
add(g,shape('lathe',profile,n),m,pose(x,y,z,...rot));
}
function ring(g,m,x,y,z,r,bore,h,rot=O,sweep=360,start=0) {
const t=h/2, profile=[[bore,-t],[r,-t],[r,t],[bore,t],[bore,-t]];
add(g,shape('lathe',profile,64,rad(sweep),rad(start)),m,pose(x,y,z,...rot));
if(sweep<360) for(const a of [start,start+sweep]) {
const mid=(r+bore)/2;
add(g,shape('box',r-bore,h,.025),m,pose(x,y,z,...rot).rotateSelf(0,-a,0).translateSelf(mid,0,0));
}
}
function pipe(g,m,points,r) { add(g,geo.tube(points,r),m,pose()); }
function screw(g,x,y,z,r=.8,rot=Z) {
const p=pose(x,y,z,...rot);
add(g,shape('cylinder',r,r,r*.55,16),steel,p);
add(g,shape('cylinder',r*.52,r*.52,r*.59,6),black,p);
}
function knurl(g,m,x,y,z,r,length,count=32) {
cyl(g,m,x,y,z,r,length,X,48);
each(count,(_,a)=>box(g,alum,x,y+r*Math.cos(rad(a)),z+r*Math.sin(rad(a)),length*.92,r*.064,r*.07,[a,0,0]));
}
function arc(cx,cy,z,r,a,b,n=24) {
return Array.from({length:n+1},(_,i)=>{
const t=rad(a+(b-a)*i/n);
return [cx+r*Math.cos(t),cy+r*Math.sin(t),z];
});
}
function digits(g,value,x,y,z,size,material=black) {
const s=String(value);
[...s].forEach((d,i)=>{
const cx=x+(i-(s.length-1)/2)*size*.76;
const bits=[63,6,91,79,102,109,125,7,127,111][+d];
[[0,.5],[.28,.25],[.28,-.25],[0,-.5],[-.28,-.25],[-.28,.25],[0,0]].forEach(([u,v],k)=>{
if(bits&(1<<k)) box(g,material,cx+u*size,y+v*size,z,(u ? .09 : .55)*size,(u ? .49 : .09)*size,.045);
});
});
}
function dial(part,vec,r) {
const face=group(part,vec), hand=group(part,vec);
cyl(face,black,0,0,0,r,r*.55,Z,64);
cyl(face,white,0,0,.29*r,r*.95,r*.06,Z,64);
ring(face,steel,0,0,.28*r,r*1.01,r*.91,r*.14,Z);
each(100,(i,a)=>{
const l=r*(i%5 ? .07 : .14), c=Math.cos(rad(a)),s=Math.sin(rad(a));
box(face,black,s*(.88*r-l/2),c*(.88*r-l/2),.325*r,.014*r,l,.025*r,[0,0,-a]);
if(i%10===0) digits(face,i,s*.62*r,c*.62*r,.33*r,.125*r);
});
box(face,blue,0,-.32*r,.331*r,.42*r,.065*r,.02*r);
box(hand,red,0,.31*r,.37*r,.045*r,1.02*r,.04*r);
cyl(hand,brass,0,0,.4*r,.095*r,.09*r,Z);
return (matrix,ticks)=>{
face.matrix=matrix;
hand.matrix=matrix.rotate(0,0,-ticks*3.6);
};
}
function caliper() {
model.iso=[-16,17];
const beam=group(0,[-5,1,-7]), slide=group(1,[6,-3,8]), rod=group(2,[15,3,-2]);
box(beam,steel,62,0,0,140,13,3);
box(beam,alum,66,1,1.51,131,1.25,.06);
each(131,i=>{
const h=i%10===0?4:i%5===0?3:1.9;
box(beam,black,i,-5.4+h/2,1.56,.115,h,.07);
if(i%10===0) digits(beam,i,i,3.55,1.58,2.35);
});
function jaw(g,sign) {
const outline=(points,d)=>add(g,geo.prism(points,d),steel,pose(0,0,0,0,sign===1?0:180));
outline([[0,-34],[2,-34],[8,-19],[8,-5.5],[0,-5.5]],4);
outline([[0,6],[5,6],[5,12],[0,21]],3.8);
box(g,alum,sign*.48,-23,0,.94,22,4.1);
}
jaw(beam,-1); jaw(slide,1);
box(slide,alum,24.5,0,-2.3,51,14,1.6);
box(slide,steel,24.5,-9,0,51,7.2,5.4);
box(slide,alum,24.5,7.4,0,51,2.4,5.4);
box(slide,white,24.5,-9,2.78,50.6,6.7,.24);
for(let i=0;i<=50;i++) {
const x=.98*i,h=i%5===0?3:1.55;
box(slide,black,x,-5.75-h/2,2.94,.1,h,.06);
if(i%10===0) digits(slide,i/5,x,-10.6,2.96,1.6);
}
box(slide,blue,23,7.4,2.76,24,2,.16);
for(const x of [3,46]) screw(slide,x,7.4,2.85,1.03);
cyl(slide,iron,10,9,0,1.45,2.7);
cyl(slide,brass,10,11,0,2.6,2.4);
box(slide,alum,24,-13,0,12,3,3.4);
cyl(slide,brass,24,-15,0,3.4,4,Z);
screw(slide,24,-15,2.1,1.3);
box(rod,alum,66,0,-1.7,132,1.9,.65);
model.update=({v})=>{
slide.matrix=rod.matrix=pose(v);
model.labels=[];
label(slide,[4,-18,2],'活动量爪 · '+v.toFixed(2)+' mm');
label(beam,[104,1,2],'主尺');
};
}
function micrometer() {
model.iso=[-21,15];
const body=group(0,[-4,-7,-4]), shaft=group(1,[5,4,0]), sleeve=group(2,[15,4,0]), work=group(3,[-5,0,12]);
ring(body,iron,0,-5,0,24,15,8,Z,180,0);
ring(body,blue,0,-5,0,23.8,15.5,9.5,Z,104,38);
ring(body,black,0,-5,0,22.8,16.5,9.8,Z,96,42);
for(const s of [-1,1]) {
box(body,iron,s*19.5,-2,0,9,9,8);
cyl(body,iron,s*19.5,0,0,5,9,X);
screw(body,s*12,-20,5,1.25);
}
cyl(body,steel,-15,0,0,2.8,6,X);
cyl(body,black,-12.3,0,0,2.82,.6,X);
cyl(body,steel,38,0,0,3.5,28,X);
box(body,black,37.5,0,3.51,26,.13,.06);
each(26,i=>box(body,black,25+i,.9,3.46,.09,i%5?1.7:2.6,.19));
cyl(body,brass,20,5,0,1.85,2);
cyl(shaft,steel,10,0,0,2.5,44,X);
turned(sleeve,alum,0,0,0,[[0,0],[3.7,0],[5.5,5],[5.5,22],[5,23],[0,23]],X);
each(50,(i,a)=>{
const p=pose(0,0,0,a).translateSelf(0,3.77,0);
add(sleeve,shape('box',i%5?2.5:4.6,.12,.12),black,p.rotate(0,0,19.8).translateSelf(i%5?1.25:2.3,0,0));
});
knurl(sleeve,iron,16,0,0,5.62,10);
cyl(sleeve,brass,22.5,0,0,5.3,.9,X);
knurl(sleeve,black,27,0,0,3.6,8,24);
ring(work,brass,0,0,0,6,5.17,8,Z);
model.update=({v,pressure})=>{
const gap=v-(pressure ? .02 : 0);
shaft.matrix=pose(gap);
sleeve.matrix=pose(25+gap,0,0,-gap*720);
work.visible=gap>.01;
work.matrix=pose(-12+gap/2).scaleSelf(gap/12,Math.max(.2,v/12)*(pressure?1.15:1),1);
work.highlight=pressure ? .68 : 0;
model.labels=[];
label(sleeve,[15,0,0],'微分筒 · '+gap.toFixed(2)+' mm');
label(body,[0,-24,5],pressure?'薄壁件过力压缩':'隔热弓架');
};
}
function rotorSector(inner,outer) {
const mesh={vertices:[],indices:[]}, rim=[],hole=[],mid=(inner+outer)/2;
function vertex(r,a) {
const x=r*Math.cos(rad(a)),z=r*Math.sin(rad(a)),scale=.67/Math.hypot(x-mid,z);
rim.push([x,z]);
hole.push([mid+(x-mid)*scale,z*scale]);
}
for(const s of [1,-1]) {
for(let i=0;i<4;i++) vertex(mid+s*(outer-inner)*(i/4-.5),-s*15);
for(let i=0;i<12;i++) vertex(s===1?outer:inner,s*(2.5*i-15));
}
const at=([x,z],y)=>[x,y,z];
each(rim.length,i=>{
const j=(i+1)%rim.length, a=rim[i],b=rim[j],c=hole[i],d=hole[j],h=1.05;
geo.quad(mesh,at(a,h),at(c,h),at(d,h),at(b,h));
geo.quad(mesh,at(a,-h),at(b,-h),at(d,-h),at(c,-h));
geo.quad(mesh,at(c,-h),at(d,-h),at(d,h),at(c,h));
if(i%16>=4) geo.quad(mesh,at(a,-h),at(a,h),at(b,h),at(b,-h));
});
return mesh;
}
function indicator() {
model.iso=[-27,24];
const base=group(0,[-7,0,-4]), disc=group(1,[6,-6,7]), tip=group(2,[0,6,0]);
const point=dial(2,[0,6,0],10);
box(base,iron,-22,0,-9,14,9,14);
box(base,blue,-22,1,-9,14.3,6,14.3);
cyl(base,brass,-22,1,-1.5,2.6,1.5,Z);
cyl(base,steel,-22,18,-9,1.45,31);
cyl(base,alum,-9,27,-9,1.15,29,X);
for(const x of [-22,4]) {
box(base,iron,x,27,-9,5,5,5);
screw(base,x,27,-6,1.55);
}
cyl(base,alum,4,27,2,1.2,23,Z);
const bands=[rotorSector(12,15),rotorSector(15,18),rotorSector(18,21)];
ring(disc,iron,0,.15,0,12,5,3);
ring(disc,alum,0,1.5,0,7,5,2.3);
each(12,(i,a)=>{
const p=pose(0,0,0,0,a);
bands.forEach((band,k)=>add(disc,band,steel,p.rotate(0,5*k,0)));
add(disc,shape('box',7,.065,.34),iron,p.rotate(0,-9,0).translate(16.2,1.06,0).rotate(0,-22,0));
if(i%2===0) add(disc,shape('cylinder',1,1,.6,6),brass,p.translate(9,1.84,0));
});
box(disc,red,20.5,0,0,1.1,2.2,2);
cyl(tip,steel,0,3,0,.64,6);
ball(tip,ruby,0,0,0,.88);
model.update=({v,mode})=>{
const delta=Math.round((mode?14:3)*(1-Math.cos(rad(v)))/2);
disc.matrix=pose(10,0,2,0,-v);
const h=1.93+delta*.025, angle=mode===2?30:0;
tip.matrix=pose(4-6*Math.sin(rad(angle)),h,16,0,0,-angle);
point(pose(4,h+16,16),98+delta);
model.labels=[];
label(tip,[0,0,0],angle?'杠杆测头 · 30°':'测头 · '+((98+delta)/100).toFixed(2)+' mm');
label(disc,[17*Math.cos(rad(v)),1,-17*Math.sin(rad(v))],'制动盘 · '+v+'°');
};
}
function bore() {
model.iso=[-24,18];
const hub=group(0,[-8,-8,0]), stem=group(1,[4,8,2]), bridge=group(2,[6,1,10]);
const point=dial(1,[4,8,2],12);
ring(hub,alum,0,0,0,28,21,19,O,268,136);
ring(hub,steel,0,9,0,27,21,1.8,O,268,136);
for(const s of [-1,1]) {
box(hub,alum,s*27,-1,-6,9,17,14);
ring(hub,iron,s*28,7.6,-6,3.1,1.75,1);
}
cyl(stem,steel,0,20,0,2.1,40);
cyl(stem,black,0,26,0,3.7,19);
for(const y of [16,36]) cyl(stem,brass,0,y,0,3.9,1);
box(bridge,iron,0,0,0,27,5,6);
cyl(bridge,steel,0,0,0,1.8,39,X);
for(const s of [-1,1]) {
ball(bridge,brass,s*19.5,0,0,1.5);
box(bridge,alum,s*12,0,0,4,4,13);
for(const z of [-5,5]) cyl(bridge,alum,s*15,0,z,1.15,6,X);
}
model.update=({v})=>{
const scale=1/Math.cos(rad(v));
stem.matrix=pose(0,0,0,0,0,v);
bridge.matrix=stem.matrix.scale(scale,1,1);
point(stem.matrix.translate(0,51,0),Math.round(4201*scale)-4200);
model.labels=[];
label(hub,[-21,2,0],'轴承孔 · Ø42 H7');
label(stem,[0,35,0],v===0?'最小值 · 0°':'测杆 · '+v+'°');
};
}
function height() {
const base=group(0,[0,-4,0]), ruler=group(1,[-5,1,-3]), slide=group(2,[4,3,9]), fixture=group(3,[9,0,0]);
box(base,black,0,-3,0,90,6,51);
box(base,iron,0,-.5,0,90.2,1,51.2);
box(ruler,iron,-23,3,0,23,6,23);
box(ruler,alum,-23,6,0,19,2,19);
box(ruler,steel,-23,38,0,10,64,5);
box(ruler,blue,-23,71,0,11,3,6);
each(61,i=>box(ruler,black,-26,i+8,2.55,i%5?2.3:4,.125,.12));
box(slide,alum,-23,9,0,15,14,9);
box(slide,blue,-23,9,4.6,12,11,.5);
cyl(slide,brass,-32,12,0,2.2,4,X);
box(slide,iron,-13,6,0,7,9,7);
box(slide,steel,2,2.5,0,32,3,4);
add(slide,geo.prism([[13,1],[20,0],[20,4],[13,4]],4),steel,pose());
box(fixture,iron,19,3,0,30,6,24);
for(const s of [-1,1]) {
const profile=[[4,6],[17.5,6],[7.5,16],[4,16]].map(([x,y])=>[19+s*(x-19),y]);
add(fixture,geo.prism(s===1?profile:profile.reverse(),24),alum,pose());
}
cyl(fixture,steel,19,20.67,0,10,39,Z,56);
cyl(fixture,alum,19,20.67,19.6,7,.25,Z);
screw(fixture,19,20.67,19.9,1.2);
model.update=({mode})=>{
const h=[0,39,30.67][mode];
slide.matrix=pose(0,h);
fixture.visible=mode>0;
model.labels=[];
label(slide,[20,0,0],'划针 · '+h.toFixed(2)+' mm');
label(base,[-31,0,20],'00 级平台');
};
}
function limits() {
model.iso=[-23,19];
const gauges=[], sleeves=[];
for(const i of [0,1]) {
const y=i?-15:15;
const plug=group(i,[-8,i?-6:6,5]);
gauges.push(plug);
knurl(plug,iron,0,0,0,4.7,30);
for(const sign of [-1,1]) {
const go=sign===(i?-1:1), r=go?7:8.7;
cyl(plug,go?green:red,sign*14,0,0,5.2,3,X);
cyl(plug,alum,sign*18,0,0,3.6,6,X);
turned(plug,steel,sign*26,0,0,[[0,-6],[r-.65,-6],[r,-5.35],[r,5.35],[r-.65,6],[0,6]],X);
}
for(const [mode,bore] of [7.8,6,9.5].entries()) {
const sleeve=group(2,[9,i?-3:3,-5]);
ring(sleeve,alum,28,y,0,13,bore,29,X,245,145);
for(const x of [16,40]) ring(sleeve,iron,x,y,0,13.2,12.9,1.4,X,245,145);
sleeves.push({sleeve,mode});
}
}
model.update=({mode})=>{
model.labels=[];
for(const s of sleeves) s.sleeve.visible=mode===s.mode;
gauges.forEach((g,i)=>{
const pass=mode===2 || (!i && mode===0);
g.matrix=pose(pass?-1:-19,i?-15:15);
label(g,[14,0,4],(i?'止端':'通端')+(pass?' · 通过':' · 止于孔口'));
});
};
}
function cmm() {
model.iso=[-29,24];
const base=group(0,[0,-7,0]), bridge=group(1,[0,8,-10]), truck=group(2,[9,9,0]);
const ram=group(3,[0,5,10]), hub=group(4,[-6,0,7]), zone=group(4,[-6,0,7]);
box(base,black,0,-4,0,76,8,56);
box(base,iron,0,-.5,0,76.2,1,56.2);
for(const x of [-32,32]) {
box(base,steel,x,.5,0,5,1,55);
box(bridge,blue,x,3,0,8,4,13);
box(bridge,white,x,20,0,6,32,8);
box(bridge,alum,x,21,4,2,26,.3);
for(const z of [-19,19]) cyl(base,black,x,-10,z,4,4);
}
box(bridge,white,0,38,0,70,8,8);
box(bridge,blue,0,40,4,70,2,.6);
box(bridge,steel,0,36,4.1,63,1,.4);
box(truck,blue,0,38,4,13,13,12);
box(truck,enamel,0,38,10,11,11,.7);
for(const x of [-4,4]) for(const y of [34,42]) screw(truck,x,y,10.5,.58);
box(ram,steel,0,31,0,4.8,46,4.8);
box(ram,blue,0,54,0,5.6,2,5.6);
cyl(ram,black,0,7,0,2.9,5);
cyl(ram,brass,0,4.6,0,2.5,1);
cyl(ram,steel,0,2.5,0,.38,4);
ball(ram,ruby,0,0,0,1);
ring(hub,alum,-5,5,4,14,8,10,O,296,101);
ring(hub,steel,-5,10,4,11,8,.8,O,296,101);
for(const z of [-5,13]) {
box(hub,alum,8,4,z,13,8,7,[0,z>0?-14:14,0]);
ring(hub,steel,15,4,z,5,2.8,8,O,z>0?247:360,126);
}
cyl(zone,mat(0x27be76,.05,.18,.25,.5),15,8,13,2.78,16);
ring(zone,green,15,16,13,2.85,2.55,.32);
model.update=({mode})=>{
const [x,y,z]=[[-15,11,5],[-5,8,11],[15,7.5,14.8]][mode];
bridge.matrix=pose(0,0,z-7);
truck.matrix=pose(x,0,z-7);
ram.matrix=pose(x,y,z);
zone.visible=mode===2;
model.labels=[];
label(ram,[0,5,0],['红宝石测球 · 基准面 A','轴线 B · 内壁取点','公差带 · Ø0.05 mm'][mode]);
};
}
function edm() {
model.iso=[-23,19];
const iron=mat(0x2e333b,.36,.58), paint=mat(0x3f4752,.42,.44), steel=mat(0x9da7b2,.80,.32);
const chrome=mat(0xd8dfe6,.94,.16), brass=mat(0xcca042,.88,.26), amber=mat(0xc99a2e,.20,.42);
const rubber=mat(0x181b20,.08,.72), wire=mat(0x62beff,.88,.18,.28), lamp=mat(0x1ace79,.18,.27,.72);
const vec=[[-15,2,7],[4,4,17],[0,15,-11],[0,13,26],[10,0,11],[4,-13,1],[19,0,-9]];
const unit=i=>group(i,vec[i]);
const bed=group(-1,[0,-5,-4]), drive=unit(0), carriage=unit(0), drum=unit(0), crank=group(0,[-15,2,22]);
const turns=unit(0), mess=unit(0), clamp=unit(0), prewind=unit(0), feed=unit(0), spool=unit(0), rack=unit(0);
const wheels=unit(1), arms=unit(2), tension=unit(3), table=unit(4), tank=unit(5), cabinet=unit(6);
const lock=unit(6), run=unit(6), sparks=unit(4), gauge=unit(1);
const panel=group(6,[-20,0,19]), startKey=group(6,panel.explodeVec), stopKey=group(6,panel.explodeVec);
const parts=[carriage,wheels,arms,tension,table,tank,panel];
const anchors=[[0,9,0],[24,50,14],[8,50,3],[0,7,2],[22,32,17],[29,39,11],[0,4,2]];
const cx=-36, cy=26, plane=11;
box(bed,iron,-8,0,0,102,9,42);
box(bed,paint,-36,0,6,44,9,82);
box(bed,steel,-36,4.6,6,44,1,82);
for(const [x,z] of [[-52,-29],[-52,41],[-20,41],[35,15],[35,-15]]) {
cyl(bed,rubber,x,-6,z,3.4,3);
cyl(bed,steel,x,-4.8,z,3.6,.7);
}
box(bed,paint,-36,0,47,38,6,1);
for(const x of [-52,-20]) screw(bed,x,0,48);
for(const x of [-45,-27]) {
box(drive,iron,x,6,6,4,2,78);
cyl(drive,chrome,x,8,6,1.28,78,Z);
}
cyl(drive,steel,cx,7,6,1.4,78,Z);
add(drive,geo.helix(1.46,76,50,.24),chrome,pose(cx,7,6,...Z));
box(carriage,paint,0,-15,0,27,3.5,42);
for(const s of [-1,1]) {
const z=s*18.8;
add(carriage,shape('prism',[[-11,-13.5],[11,-13.5],[11,-8],[7,5],[4,8],[-4,8],[-7,5],[-11,-8]],3.8),iron,pose(0,0,z));
cyl(carriage,paint,0,0,z,6.3,4.2,Z);
cyl(carriage,chrome,0,0,z,4.6,4.6,Z);
cyl(carriage,black,0,0,z,3.6,5,Z);
for(const x of [-7,7]) screw(carriage,x,-9,z+2,.95);
cyl(drum,steel,0,0,s*15.5,10.4,1.2,Z,72);
cyl(drum,chrome,0,0,s*16.3,8.6,.55,Z,64);
each(6,(_,a)=>screw(drum,7.4*Math.cos(rad(a)),7.4*Math.sin(rad(a)),s*16.66,.76));
}
cyl(drum,chrome,0,0,0,9.3,30,Z,96);
cyl(drum,chrome,0,0,0,3.1,44,Z);
cyl(drum,rubber,0,0,22,2.05,.12,Z,6);
cyl(carriage,iron,0,0,-29,6.9,15,Z);
each(18,(_,a)=>box(carriage,paint,7*Math.cos(rad(a)),7*Math.sin(rad(a)),-29,1.25,.66,12,[0,0,a]));
for(const z of [-36,-22]) cyl(carriage,steel,0,0,z,7.45,1.25,Z);
cyl(carriage,paint,0,0,-37,6.4,1.5,Z);
add(carriage,shape('prism',[[-4,0],[4,0],[0,6.7]],.25),mat(0xffc323,.14,.38,.24),pose(0,-12,20.9));
box(carriage,black,0,-8.3,21.1,.81,2.6,.25);
ball(carriage,black,0,-10.5,21.2,.53);
cyl(crank,chrome,0,0,25,1.55,8,Z,6);
box(crank,chrome,5,0,29,10,2.3,2);
for(const x of [0,10]) cyl(crank,chrome,x,0,29,1.65,2.4,Z);
cyl(crank,chrome,10,0,34,1.12,10,Z);
cyl(crank,rubber,10,0,35,1.65,7,Z);
cyl(drive,chrome,-60,3,6,1,72,Z);
for(const z of [-29,41]) box(drive,paint,-59,2,z,5,6,3);
box(drive,amber,-59.5,0,10,2,9,16);
for(const z of [6,14]) {
cyl(drive,rubber,-61,0,z,2.45,1.6,X);
cyl(drive,lamp,-62,0,z,1.65,1.4,X);
}
const stops=[-1,1].map(s=>{
const g=unit(0);
box(g,steel,-60,4,0,4,12,3.6);
knurl(g,chrome,-63,8,0,1.75,3.2,14);
return g;
});
panel.matrix=pose(-52,5,47,-38,-6);
box(panel,iron,0,0,0,20,10.5,5);
box(panel,rubber,0,0,2.55,19.6,10,.5);
box(panel,paint,0,0,3,18.9,9.4,.7);
for(const s of [-1,1]) {
box(panel,iron,s*9.4,0,3.6,.85,10,2.6);
box(panel,iron,0,s*4.75,3.6,18.5,.8,2.6);
cyl(panel,rubber,s*4.8,0,3.5,3.75,1,Z);
ring(panel,chrome,s*4.8,0,4,3.45,2.85,.85,Z);
}
const goLight=mat(0x04ed62,.12,.23,1.1), stopLight=mat(0xff1721,.12,.23,1.1), pilot=mat(0xffbd18,.1,.28);
const goOff=mat(0x075538,.1,.46), stopOff=mat(0x821520,.1,.46);
cyl(panel,pilot,0,2.4,3.6,.94,1,Z);
for(const key of [startKey,stopKey]) {
cyl(key,rubber,0,0,-.9,2.78,1.6,Z);
turned(key,key===startKey?goLight:stopLight,0,0,0,[[0,-.7],[2.76,-.7],[2.76,.45],[2.4,.8],[0,.8]],Z);
}
const coil=(g,z,length,n)=>add(g,geo.helix(9.54,length,n,.255,40),wire,pose(0,0,z,-90,0,90));
coil(prewind,13.2,2.4,3);
coil(turns,0,24,32);
box(clamp,brass,0,9.6,15.5,3,1.3,2.1);
screw(clamp,0,10.4,15.5,1,O);
const snarl=[];
each(421,i=>{
const a=i*.174,r=10.2+4.7*Math.sin(a*.72)**2;
snarl.push([r*Math.cos(a),r*Math.sin(a),3+6.9*Math.sin(a*.31)+2.8*Math.sin(a*1.59)]);
});
pipe(mess,ruby,snarl,.55);
box(rack,paint,-18,8,33,8,7,9);
box(rack,iron,-18,16,32,3,15,3);
cyl(rack,chrome,-18,22,37,1.6,14,Z);
cyl(spool,steel,0,0,0,5.6,7,Z);
for(const z of [-3.6,3.6]) {
cyl(spool,paint,0,0,z,7,1,Z);
cyl(spool,brass,0,0,z,2.8,1.6,Z,6);
}
pipe(feed,wire,[[-18,27.6,38],[-17,34,31],[-22,36,16],[-30,35.54,11],[cx,35.54,11]],.3);
box(arms,iron,-3,31,-7,14,53,14);
box(arms,paint,-3,58,-7,15,3,15);
for(const x of [-7,1]) box(arms,chrome,x,31,.3,1.8,47,.9);
for(const y of [13,50]) {
box(arms,iron,-3,y,1,15,13,3);
box(arms,paint,8,y,4,40,8,7);
box(arms,steel,8,y+3.2,7.6,36,.75,.4);
for(const x of [-9,24]) {
box(arms,iron,x,y,7,10,11,3);
wheel(wheels,x,y);
}
for(const x of [1,15]) screw(arms,x,y,7.8,.93);
}
function wheel(g,x,y) {
turned(g,chrome,x,y,plane,[[0,-2],[5.38,-2],[5.38,-.9],[4.62,0],[5.38,.9],[5.38,2],[0,2]],Z,56);
cyl(g,iron,x,y,13,3.75,.3,Z);
ring(g,brass,x,y,13.3,3.25,2.5,.4,Z);
screw(g,x,y,13.6,1.8);
}
for(const y of [19,44]) {
box(wheels,white,25.5,y,10,4.8,3,5);
box(wheels,brass,28.25,y,11,1,3.2,3);
screw(wheels,25.5,y,12.6,.87);
}
box(table,iron,21,13,-11,34,15,16);
for(const x of [10,32]) box(table,chrome,x,21,-8,4,2,22);
box(table,paint,21,23,-7,36,3,24);
for(const z of [-13,1]) box(table,chrome,21,25,z,37,2,3);
box(table,iron,21,27,-5,38,3,22);
each(16,i=>{
const x=4.5+i*2.15;
for(const s of [-1,1]) box(table,rubber,x+s*.52,17.2,.4,1.62,7.2,.95,[0,s*47,0]);
});
for(const x of [6,13.5,21,28.5,36]) {
box(table,steel,x,28.6,-5,4,.8,22);
box(table,steel,x,29.35,-5,6.3,.82,22);
}
for(const x of [12,36]) {
box(table,paint,x,29,9,7,3,18);
box(table,brass,x,33.4,9,4,1.7,12);
cyl(table,steel,x,33,6,1,6);
cyl(table,iron,x,35,6,1.75,1.5,O,6);
}
box(table,steel,23.85,31.5,6,26,2,6);
box(table,steel,25.7,31.5,13,5.8,2,8);
box(table,steel,33,31.5,13,7.2,2,8);
ring(table,steel,18.2,31.5,13,5.5,2.7,2);
box(table,alum,21.4,31.5,13,3,2,8);
box(tank,paint,20,0,23.8,39,9,7);
box(tank,alum,20,4.7,23.8,40,1,7.6);
box(tank,black,26,0,27.4,18,4,.4);
box(tank,wire,26,-.45,27.7,16,1.9,.3);
cyl(tank,brass,7,5.5,24,2.5,1.5);
const jets=[];
for(const s of [-1,1]) {
const jet=unit(5);
jets.push(jet);
const y=31.5+s*8;
turned(tank,brass,29,y,11,[[.6,-2],[1.5,-2],[3,1],[3,2],[.6,2],[.6,-2]],s===1?O:[180,0,0]);
pipe(tank,rubber,[[29,y,9],[29,y,5],[32,y,3],[33,y+s*3,1],[33,y+s*6,-4]],.87);
cyl(jet,mat(0x208cee,.05,.16,.35,.54),29,31.5+s*3.4,11,1.63,5.7);
for(let i=0;i<5;i++) {
const a=i*2.4;
pipe(jet,wire,[[29+Math.cos(a),y-s*2,11+Math.sin(a)],[29+1.6*Math.cos(a),31.5+s*1.2,11+1.6*Math.sin(a)]],.1);
}
}
each(17,(i,a)=>{
const r=3.7+(i%5)*.95;
pipe(sparks,i%3?mat(0xff7210,.08,.22,2.5):mat(0xffeb92,.05,.3,3),
[[0,0,0],[r*Math.cos(rad(a)),r*Math.sin(rad(a)),2+i%5]],.32);
});
ball(sparks,mat(0xffdf66,.15,.2,3),0,0,0,1.4);
box(cabinet,iron,55,-4,-5,21,6,23);
box(cabinet,alum,55,25,-5,20,54,22);
box(cabinet,steel,55,17,6,18,34,.8);
box(cabinet,paint,55,43,6,19,17,1);
box(cabinet,black,55,44,6.6,15,10,.35);
for(const x of [46.7,63.3]) box(cabinet,iron,x,44,7,1,12,1);
const trace=[];
for(let i=0;i<4;i++) {
const x=48.5+i*3.2;
trace.push([x,42,7],[x+.55,42,7],[x+.55,46,7],[x+2,46,7],[x+2,42,7],[x+3,42,7]);
}
pipe(cabinet,mat(0x56dda2,.1,.4,.5),trace,.17);
for(let i=0;i<6;i++) box(cabinet,iron,55,4+i*1.4,6.6,13,.56,.4);
for(const x of [49,55,61]) cyl(cabinet,iron,x,29,7,2,1.4,Z);
cyl(lock,ruby,49,29,8,1.54,1,Z);
cyl(run,lamp,55,29,8,1.6,1,Z);
cyl(cabinet,amber,61,29,8,2.5,1.2,Z);
cyl(cabinet,red,61,29,9.5,2,2.2,Z);
box(cabinet,iron,62,19,7,1.5,6,1.5);
const tangent=(y,sign)=>{
const dx=-9-cx, dy=y-cy;
return (Math.atan2(dy,dx)+sign*Math.acos((9.54-5)/Math.hypot(dx,dy)))*180/Math.PI;
};
const low=tangent(13,-1), high=tangent(50,1);
const path=arc(cx,cy,plane,9.54,90,360+low,18);
const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
function straight(end) {
const start=path.at(-1), count=Math.ceil(Math.hypot(...start.map((x,i)=>x-end[i]))/.75);
for(let i=1;i<=count;i++) path.push(lerp(start,end,i/count));
}
function around(x,y,a,b) {
const [first,...rest]=arc(x,y,plane,5,a,b,Math.ceil((b-a)/8));
straight(first);
path.push(...rest);
}
const exit=path.length-1;
around(-9,13,low,-90);
const entry=path.length-1-Math.ceil((-90-low)/8);
const press=exit+Math.round((entry-exit)*(-18.5-path[exit][0])/(path[entry][0]-path[exit][0]));
const [tx,ty]=path[press];
const bridge=unit(3), grip=unit(3);
box(bridge,iron,tx,6.1,19,7.6,2,16);
box(bridge,paint,tx,8,25,7,4,3);
cyl(bridge,chrome,tx,8.2,21,1,13,Z);
add(bridge,geo.helix(1.52,5.5,6,.3),brass,pose(tx,8.2,20.8,...Z));
box(tension,iron,0,-2.7,2.5,5,1.65,7);
cyl(tension,chrome,0,1,0,1.3,8);
turned(tension,chrome,0,0,0,[[0,-1.8],[3.7,-1.8],[3.7,-1.1],[2.85,0],[3.7,1.1],[3.7,1.8],[0,1.8]],O,56);
cyl(tension,brass,0,2.2,0,2.15,.8);
knurl(grip,steel,0,0,0,2.35,6,22);
screw(tension,0,9.4,0,1.4,O);
around(24,13,-90,0);
around(24,50,0,90);
around(-9,50,90,high);
const split=path.length-1, rear=path[split];
const finish=arc(cx,cy,plane+24,9.54,high,90,8);
straight(finish[0]);
const returned=path.length-1, route=unit(1), back=unit(1), wrap=unit(1), bead=unit(1);
const spans=[unit(1),unit(1),unit(1),route], cuts=[0,exit,press,entry,split];
spans.forEach((g,i)=>{
g.skipFit=true;
pipe(g,wire,path.slice(cuts[i],cuts[i+1]+1),.42);
});
pipe(back,wire,path.slice(split),.42);
pipe(wrap,wire,finish,.42);
path.push(...finish.slice(1));
ball(bead,mat(0xffc84c,.15,.25,1.8),0,0,0,1.65);
ball(bead,mat(0xffb12b,.1,.4,1,.35),0,0,0,2.8);
const markers=Array.from({length:14},()=>{
const g=unit(1);
ball(g,mat(0xa1eaff,.1,.35,1),0,0,0,.62);
return g;
});
function along(i,slack) {
const j=Math.floor(i);
const pt=lerp(path[j],path[j+1]||path[j],i-j);
if(i>exit && i<entry) pt[2]+=slack*(i<press?(i-exit)/(press-exit):(entry-i)/(entry-press));
return pt;
}
cyl(gauge,lamp,32,31.5,16,.32,25);
cyl(gauge,ruby,34,31.5,16,.27,25,[0,0,-7]);
box(gauge,steel,33,19,16,8,1,3);
for(const g of [turns,mess,clamp,prewind,sparks,drum,bead,feed,route,back,wrap,...markers]) g.skipFit=true;
const ramp=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
model.update=({process,part,step,fault,progress,playing,live},time)=>{
const p=process?progress:1, phase=(a,b)=>ramp(p,a,b);
const {motor,stop,tight,pull,pulse}=edmDriveState(process?p:0);
const jam=process && step===3 && fault, running=process && p>=.86, on=pulse;
const start=phase(.14,.185), wind=phase(.215,.26), lay=phase(.48,.72);
const slack=Math.min(1.6,4*(1-tight));
const clock=running ? (p-.86)*40+(live?time:0) : 0;
const travel=!process ? 0 : running ? 12*Math.cos(clock*2*Math.PI) : -14.4*start+2.4*wind+24*lay;
const angle=process ? -360*(3*wind+32*lay+(travel-12)*Number(running)/.75) : 0;
carriage.matrix=pose(cx,cy,plane+travel);
drum.matrix=turns.matrix=prewind.matrix=mess.matrix=pose(cx,cy,plane+travel,0,0,angle);
clamp.matrix=drum.matrix.translate(0,process?2*(1-phase(.18,.2)):0,0);
crank.visible=!process || p>=.18 && p<.86;
crank.matrix=pose(cx,cy,plane+travel+(process?13*(1-phase(.18,.215))+18*pull:0),0,0,90-360*3*wind);
stops.forEach((g,i)=>{
g.matrix=pose(0,0,10+(i?1:-1)*(18+(process?5*(1-phase(.015,.09)):0)));
});
rack.visible=spool.visible=process && p<.72;
spool.matrix=pose(-18,22+16*(1-phase(.06,.14)),38,0,0,angle*.65);
feed.visible=process && p>=.185 && p<.72;
feed.items[0].fraction=phase(.185,.20);
turns.items[0].fraction=lay;
prewind.items[0].fraction=wind;
mess.visible=!!jam;
tension.matrix=pose(tx,ty,plane+3.27+4*(1-tight));
grip.matrix=tension.matrix.translate(0,6.3,0).rotate(0,0,90);
startKey.matrix=panel.matrix.translate(-4.8,0,motor?4.42:5.65);
stopKey.matrix=panel.matrix.translate(4.8,0,stop?4.42:5.65);
startKey.items[1].material=motor?goLight:goOff;
stopKey.items[1].material=motor?stopOff:stopLight;
pilot.emissive=motor ? .85 : 0;
gauge.visible=process && step===4;
const tip=split*phase(.26,.437)+(returned-split)*phase(.437,.46)+8*phase(.46,.48);
spans.forEach((g,i)=>g.items[0].fraction=ramp(tip,cuts[i],cuts[i+1]));
for(const [g,end] of [[spans[1],exit],[spans[2],entry]]) {
const slope=slack/(tx-path[end][0]);
g.matrix=pose(0,0,-slope*path[end][0]);
g.matrix.m13=slope;
}
back.items[0].fraction=phase(.437,.46);
wrap.items[0].fraction=phase(.46,.48);
wrap.matrix=pose(0,0,travel-12);
const skew=(travel-12)/(finish[0][0]-rear[0]);
back.matrix=pose(0,0,-skew*rear[0]);
back.matrix.m13=skew;
bead.visible=process && step===2;
const point=along(tip,slack);
if(tip>split) point[2]+=tip>returned ? travel-12 : skew*(point[0]-rear[0]);
bead.matrix=pose(...point);
markers.forEach((g,i)=>{
g.visible=running;
if(!running) return;
const t=(i/markers.length+(12-travel)*.22)%1*returned, point=along(t,slack);
if(t>split) point[2]+=skew*(point[0]-rear[0]);
g.matrix=pose(...point);
});
lock.visible=!on;
run.visible=sparks.visible=on;
jets.forEach((g,i)=>{
const y=31.5+(i?6:-6);
g.visible=running && p>.93;
g.matrix=pose(0,y,0).scaleSelf(1,Math.max(.001,phase(.93,.948)),1).translateSelf(0,-y,0);
});
sparks.matrix=pose(29,33,11,0,0,16*Math.sin(clock*32)).scaleSelf(.92+.24*Math.cos(clock*46));
for(const g of groups) g.highlight=!process && g.part===part ? (part===0 ? .09 : .25) : 0;
for(const g of stops) if(process && step===0) g.highlight=.96;
if(process && step===1) clamp.highlight=1.2;
if(gauge.visible) tension.highlight=.4;
model.labels=[];
if(!process) label(parts[part],anchors[part],instruments.find(t=>t.id===id).parts[part][0]);
else {
const [g,pt,name]=[
[p<.07?stops[0]:spool,p<.07?[-62,6,0]:[0,0,4],p<.07?'侧壁换向限位':'Ø0.18 mm 新钼丝盘'],
[crank.visible?crank:carriage,crank.visible?[10,0,35]:[0,8,15],p<.2?'移筒 · 端盖压头':'插柄预绕 3 圈'],
[bead,O,'闭环电极丝'],
jam?[carriage,[0,9,12-24*lay],'叠丝松圈 · 卡断风险']:[startKey,O,'上丝按钮 · 运丝启动'],
stop?[stopKey,O,'近限位 · 按停']:[tension,anchors[3],'张紧轮 · 自动张紧'],
[tank,[29,39,11],on?'冲液 · 脉冲起割':p>.93?'乳化液包丝':'空载往复换向']
][step];
label(g,pt,name);
if(g===bead) model.labels[0].tip=true;
if(stop) model.labels.push({group:crank,point:[10,0,35],text:'⚠ 开机前必拔摇把',warning:true});
else label(cabinet,[on?55:49,29,8],on?'高频 ON':'高频 OFF');
}
return running && live && !playing;
};
}
function assembly(vectors,iso) {
model.iso=iso;
const tool=instruments.find(t=>t.id===id);
const unit=i=>group(i,vectors[i]);
const focus=(s,parts,actions)=>{
const [g,point]=s.process?actions[s.step]:parts[s.part];
model.labels=[{group:g,point,text:s.process?s.cue:tool.parts[s.part][0],warning:!!s.fault || s.cue?.includes('⚠')}];
for(const a of groups) a.highlight=!s.process && s.part===a.part ? .32 : 0;
};
return {unit,focus};
}
const paint=mat(0x206864,.35,.53), yellow=mat(0xffb82c,.35,.37), light=mat(0x32ecad,.15,.28,.75);
const glass=mat(0x7ebcdb,.12,.18,.05,.12), chrome=mat(0xe2e7ed,.93,.19);
function wheel(g,x,y,z,r,rot=Z) {
const m=pose(x,y,z,...rot);
add(g,shape('torus',r,.65),chrome,m);
add(g,shape('cylinder',1.6,1.6,3,24),iron,m);
each(3,(_,a)=>add(g,shape('box',r,.85,.95),steel,m.rotate(0,a,0).translate(r/2,0,0)));
add(g,shape('cylinder',.8,.8,3.5,18),black,m.translate(r,1.6,0));
}
function drillPress() {
const {unit,focus}=assembly([[0,16,-5],[0,4,16],[21,5,0],[0,-12,0],[0,1,13],[-18,5,0],[-18,0,20]],[-33,18]);
const head=unit(0),spindle=unit(1),hub=unit(2),stand=unit(3),vise=unit(4),pads=unit(4);
const tab=unit(4),guard=unit(6),buttons=unit(5),punch=unit(4),trail=unit(4),chip=unit(1);
const enamel=mat(0x306285,.36,.52),edge=mat(0x8ab4c9,.21,.24,.1,.26);
box(stand,iron,0,2,-3,52,4,65);
box(stand,enamel,0,5,-3,49,3,62);
cyl(stand,iron,0,9,-23,10,7);
cyl(stand,chrome,0,51,-23,5.2,86);
cyl(stand,enamel,0,23,-23,7,13);
box(stand,enamel,0,22,-9,13,7,24);
cyl(stand,steel,9,24,-23,1.5,7,X);
cyl(stand,black,13,20,-23,1,10);
ball(stand,red,13,15,-23,1.7);
box(stand,iron,0,25,9,54,5,38);
each(5,i=>box(stand,steel,0,28,-6.2+7.6*i,54,1.5,6.1));
for(const x of [-17,-6,6,17]) box(stand,black,x,6.52,7,1.6,.1,32);
box(vise,blue,0,30,10,42,2.5,26);
for(const k of [-1,1]) {
box(vise,iron,10*k,33,10,8,4,15);
box(vise,enamel,0,34,10+k*10,31,6,5);
box(vise,steel,0,37,10+k*8.5,31,4,2);
box(pads,brass,21*k,32.25,10,10,2,6);
cyl(pads,steel,22*k,33.5,10,1.7,3,O,6);
box(pads,iron,24*k,30,10,4,2.5,6);
}
cyl(vise,steel,0,34,24,2.1,5,Z,6);
cyl(vise,chrome,0,34,27,.65,16,X);
for(const x of [-8,8]) ball(vise,black,x,34,27,1.2);
for(const k of [-1,1]) {
box(tab,steel,9.75*k,0,0,10.5,6,15);
box(tab,steel,0,0,6*k,9,6,3);
}
each(4,(_,a)=>{
each(8,j=>{
const corner=b=>[3.5*Math.cos(rad(b)),3.5*Math.sin(rad(b))];
const u=-45+j*11.25,v=u+11.25;
add(tab,shape('prism',[corner(u),[4.5,4.5*Math.tan(rad(u))],[4.5,4.5*Math.tan(rad(v))],corner(v)],6),steel,pose(0,0,0,90,a));
});
});
turned(tab,steel,0,0,0,[[3,-3],[3.5,-3],[3.5,3],[3,2.5],[3,-3]]);
const layers=[unit(4),unit(4),unit(4),unit(4)];
const dimple=unit(4);
cyl(layers[0],steel,0,.5,0,1.5,1);
turned(dimple,alum,0,0,0,[[1.5,0],[0,-1]]);
ring(layers[1],steel,0,.5,0,2.65,1.5,1);
ring(layers[2],steel,0,.5,0,3,2.65,1);
turned(layers[3],steel,0,0,0,[[3,0],[3.5,.5],[3,.5],[3,0]]);
cyl(punch,iron,0,0,0,.85,7);
turned(punch,chrome,0,-3.5,0,[[0,-1.6],[.85,0]]);
pipe(trail,ruby,Array.from({length:37},(_,i)=>[19*Math.cos(i*.15),44,10+19*Math.sin(i*.15)]),.55);
add(trail,shape('prism',[[0,0],[6,1],[1,4]],1),ruby,pose(13,44,-5,90));
box(head,enamel,0,85,-4,25,17,44);
cyl(head,enamel,0,85,12,12.5,17);
cyl(head,iron,0,82,-31,10,23);
each(15,(_,a)=>add(head,shape('box',1.2,17,2),alum,pose(0,82,-31,0,a).translate(0,0,10)));
for(const [y,r,h,m] of [[94,14,2,black],[98,14,6,enamel],[101.5,13,1,alum]]) {
box(head,m,0,y,-10,r*2,h,44);
for(const z of [-32,12]) cyl(head,m,0,y,z,r,h);
}
each(5,i=>box(head,black,-8+i*4,102.1,-29,2,.3,10));
box(head,black,0,86,24,13,5,1);
digits(head,4116,0,86,24.55,3.3,white);
box(buttons,iron,-13,82,16,10,17,9);
box(buttons,white,-13,82,20.6,9,16,.7);
cyl(buttons,yellow,-13,86,21,3.7,1,Z);
cyl(buttons,ruby,-13,86,23,2.8,3,Z);
for(const k of [-1,1]) cyl(buttons,k<0?green:red,-13+k*2.15,78,21.6,1.65,2,Z);
box(guard,alum,-10,64,15,1.5,26,2);
ring(guard,edge,0,59,10,12,11.7,25,O,145,18);
ring(guard,yellow,0,71,10,12.3,11.5,1.3,O,145,18);
ring(guard,iron,0,46.5,10,12.1,11.7,.6,O,145,18);
box(guard,yellow,-7,66,20,5,5,.6);
cyl(guard,red,-7,66,20.4,1.9,.4,Z);
box(guard,white,-7,66,20.65,3,.55,.2,[0,0,-45]);
box(head,alum,12.6,83,-5,1,15,4);
each(11,i=>box(head,black,13.2,77+1.2*i,-5,.3,.25,i%5?1.5:3));
cyl(hub,iron,0,0,0,4.5,7,X);
each(3,(_,a)=>{
const m=pose(3,0,0,a+12);
add(hub,shape('cylinder',.85,.85,17),chrome,m.translate(0,10,0));
add(hub,shape('sphere',2.5),black,m.translate(0,19,0));
add(hub,shape('cylinder',2,2,3),red,m.translate(0,17,0));
});
cyl(spindle,chrome,0,32,0,4.8,17);
turned(spindle,iron,0,0,0,[[0,15],[4,15],[6.3,19],[6.3,24],[5,25],[0,25]]);
cyl(spindle,steel,0,22,0,6.45,3);
each(24,(_,a)=>add(spindle,shape('box',.42,2.8,.4),iron,pose(0,22,0,0,a).translate(0,0,6.43)));
each(3,(_,a)=>add(spindle,shape('box',2.2,4,1.6),chrome,pose(0,14,0,0,a).translate(0,0,2.7)));
const bits=Array.from({length:5},()=>unit(1));
turned(bits[0],chrome,0,0,0,[[0,0],[.8,.6],[.8,1.8],[2.5,3.5],[2.5,16]]);
for(const [b,r] of [[bits[1],1.5],[bits[2],2.65]]) {
turned(b,alum,0,0,0,[[0,0],[r,1],[r,16]]);
for(const a of [0,180]) add(b,shape('helix',r-.21,10,1.25,.32,28),iron,pose(0,6,0,0,a));
}
cyl(bits[3],iron,0,7.5,0,2.72,15);
each(8,(_,a)=>add(bits[3],shape('box',.72,11,.46),chrome,pose(0,5.5,0,0,a).translate(0,0,2.76)));
turned(bits[4],chrome,0,0,0,[[0,0],[5,5],[5,7],[2,7],[2,16]]);
each(3,(_,a)=>add(bits[4],shape('box',.8,6,.55),iron,pose(0,0,0,0,a).rotate(45,0,0).translate(0,3.7,0)));
add(chip,shape('helix',1.2,7,2.6,.28),chrome,pose(0,0,0,0,0,-58));
model.update=s=>{
const a=s.process?s:{feed:0,spin:0,clamp:1,fly:0,bit:2,punch:0,spot:0,pilotDepth:0,drillDepth:0,reamDepth:0,bevel:0};
const {feed,spin,clamp,fly,bit}=a,y=49-feed-(bit===4?1:0);
hub.matrix=pose(16,84,9,feed*5);
pads.matrix=pose(0,5*(1-clamp),0);
vise.visible=pads.visible=!s.fault;
tab.matrix=pose(24*fly,38+10*fly,10+9*fly,fly*24,spin*(s.fault?1:0),fly*23);
trail.visible=!!s.fault;
tab.items.forEach(item=>item.material=s.fault?ruby:steel);
dimple.visible=!s.fault && a.spot>0 && !a.pilotDepth;
dimple.matrix=tab.matrix.translate(0,3,0).scale(1,a.spot||1,1);
layers.forEach((g,j)=>{
const cut=[Math.max(a.spot,a.pilotDepth),a.drillDepth,a.reamDepth,a.bevel][j];
g.visible=!s.fault && (j===3?cut<1:cut<6);
g.matrix=tab.matrix.translate(0,j===3?2.5:-3,0).scale(1,j===3?1-cut:6-cut,1);
});
punch.visible=!!a.punch && !s.fault;
punch.matrix=pose(0,50-4*a.punch,10);
spindle.matrix=pose(0,y,10,0,spin);
bits.forEach((g,j)=>{g.visible=j===bit && (!s.process || s.step>=2 || !!s.fault);g.matrix=spindle.matrix;});
chip.visible=!!a.chip;
chip.matrix=pose(4,43+Math.sin(rad(spin)),10,0,spin);
model.detail=s.process && s.step>0?{point:[0,43,10],size:s.fault?49:24,parts:[1,4]}:null;
focus(s,[[head,[0,99,25]],[spindle,[0,10,1]],[hub,[3,0,0]],[stand,[7,24,-22]],
[pads,[22,33,10]],[buttons,[-13,86,25]],[guard,[-7,66,21]]],
[[guard,[-7,66,21]],[tab,[8,3,0]],[spindle,O],[spindle,O],[spindle,O],[spindle,O]]);
};
}
function tigWelder() {
const {unit,focus}=assembly([[-22,4,0],[21,7,-6],[0,17,11],[22,1,16],[0,-8,0],[-12,8,17],[-6,0,24]],[-18,24]);
const power=unit(0),tank=unit(1),float=unit(1),torch=unit(2),handle=unit(2),gas=unit(2),arc=unit(2),filler=unit(3);
const table=unit(4),joint=unit(4),clamps=unit(4),brush=unit(4),earth=unit(5),pedal=unit(6);
const bottle=mat(0x147458,.38,.43),pink=mat(0xf39698,.08,.48),copper=mat(0xd18454,.8,.3);
const silver=mat(0xe4edf4,.81,.22,.08),soot=mat(0x292421,.22,.84),ceramic=mat(0xeffaff,.12,.2,4);
const plasma=mat(0x145aff,.05,.2,1.8,.29),shield=mat(0x4acfec,.09,.3,.32,.15);
box(table,iron,-6,17,0,120,4,64);
box(table,alum,-6,19,0,120,1.4,64);
for(const x of [-61,48]) for(const z of [-27,27]) {
box(table,iron,x,7.5,z,5,15,5);
cyl(table,black,x,.7,z,4,1.4);
}
each(11,i=>{for(const z of [-26,-17,17,26]) cyl(table,black,45-10*i,19.72,z,1.1,.1,O,16);});
box(table,yellow,-6,17,32.1,118,1,.3);
for(const x of [-19,20]) {
box(table,blue,x,22,2,7,4.5,30);
for(const z of [-10,14]) {
cyl(table,chrome,x,33,z,1.1,21);
cyl(clamps,brass,x,43,z,2.1,3,O,6);
}
box(clamps,enamel,x,41,2,6,2.2,29);
box(clamps,steel,x,40,2,5,1,7);
}
ring(joint,steel,0,30,2,10,8.65,79,X);
const saddle=geo.lathe([[5.9,0],[7,0],[7,34],[5.9,34],[5.9,0]],80);
for(let i=0;i<saddle.vertices.length;i+=6) {
const v=saddle.vertices;
if(v[i+1]===0) v[i+1]=Math.sqrt(100-v[i+2]**2);
}
add(joint,saddle,steel,pose(0,30,2));
const root=a=>pose(0,30,2,0,-a).translate(7,Math.sqrt(100-(7*Math.sin(rad(a)))**2),0);
const weld=a=>{
const z=7*Math.sin(rad(a)),slope=z*Math.cos(rad(a))/Math.sqrt(100-z*z);
return root(a).rotate(Math.atan(slope)*180/Math.PI,0,0).rotate(0,0,-43);
};
const tacks=[90,270,0,180].map(a=>{
const g=unit(4);g.matrix=weld(a);ball(g,silver,0,.1,0,1.48);return g;
});
const bead=unit(4),pores=unit(4);
each(40,i=>{
const m=weld(seamAngle((i+.5)/40));
add(bead,shape('sphere',1,8,14),silver,m.rotate(17,0,0).scale(1.8,1.04,.77));
if(i%3===1) add(pores,shape('sphere',.35),black,m.translate(.32,1.04,0));
});
cyl(brush,brass,0,0,0,2,2);
cyl(brush,iron,0,4,0,.9,7);
box(power,black,-51,34,-10,26,28,35);
box(power,blue,-51,35,-10,27,25,32);
box(power,iron,-51,34,7.6,24,26,1);
box(power,black,-54,42,8.3,13,6,.6);
digits(power,315,-54,42,8.7,4,light);
cyl(power,alum,-44,42,9,2.7,3,Z);
box(power,white,-44,43.2,10.6,.55,2,.2);
each(6,i=>box(power,black,-51,31+i*1.25,8.3,20,.68,.65));
for(const x of [-58,-51,-44]) {
cyl(power,x===-51?brass:red,x,25,9,2.3,2,Z);
cyl(power,black,x,25,10,1.65,2,Z);
}
for(const x of [-60,-42]) box(power,black,x,50,-11,2,6,4);
box(power,black,-51,53,-11,20,2.5,4);
pipe(power,black,[[-44,25,11],[-44,22,19],[-35,21,23],[-30,22,12],[-30,26,8]],1.1);
pipe(power,black,[[-58,25,11],[-60,21,19],[-64,19,33],[-63,7,39],[-56,2,40],[-39,2,39],[-31,2,36]],.86);
box(pedal,black,-26,2,38,15,3,17);
box(pedal,alum,-26,5,38,14,2,17,[14,0,0]);
each(6,i=>box(pedal,iron,-26,7.6-i*.57,32.5+i*2.3,12,.6,1,[14,0,0]));
box(earth,brass,-31,40,2,6,3,18);
box(earth,brass,-31,29,12,6,4,19,[64,0,0]);
cyl(earth,steel,-31,37,9,2,7,X);
box(earth,black,-31,26,12,6,3,10,[64,0,0]);
turned(tank,bottle,67,0,-12,[[0,0],[8,0],[10,2],[10,61],[9.5,65],[8,68],[5,70],[3,71],[3,74],[0,74]]);
for(const y of [6,46]) ring(tank,iron,67,y,-12,10.35,9.9,2);
box(tank,iron,55,26,-12,3,49,4);
box(tank,iron,56,46,-12,6,2,4);
cyl(tank,brass,67,76,-12,2.7,6);
cyl(tank,black,67,80,-12,4,2);
cyl(tank,brass,64,76,-6,2.1,10,Z);
cyl(tank,brass,57,76,-2,1.5,20,X);
for(const x of [57,68]) {
cyl(tank,brass,x,80,-1,5.1,3,Z);
cyl(tank,white,x,80,.65,4.4,.65,Z);
box(tank,black,x-.65,81,1.1,.48,3.2,.25,[0,0,34]);
each(9,i=>add(tank,shape('box',.32,.78,.25),iron,pose(x,80,1.12,0,0,120-30*i).translate(0,3.6,0)));
}
cyl(tank,brass,48,72,-2,2.4,9);
cyl(tank,glass,48,78,-2,2.2,14);
box(tank,green,48,81,-4,4,3,.6);
each(7,i=>box(tank,iron,49.8,74+i*1.5,-.5,1.1,.25,.6));
ball(float,ruby,48,74,-2,1.32);
pipe(tank,black,[[48,69,-2],[48,60,-6],[47,35,-20],[39,23,-27],[-25,23,-30],[-48,28,-26]],.85);
turned(torch,pink,0,0,0,[[1.7,5.7],[2.4,5.7],[3.2,11],[2.5,13],[1.7,13],[1.7,5.7]]);
cyl(torch,iron,0,16,0,3.5,7);
cyl(torch,black,0,23,0,1.7,8);
cyl(torch,red,0,13.8,0,3.6,1.2);
handle.skipDetail=true;
pipe(handle,black,[[0,16,0],[0,17,5],[0,18,11],[0,18,22]],2.5);
cyl(handle,blue,0,18,16,2.8,13,Z);
turned(torch,chrome,0,0,0,[[0,2.7],[.47,3.9],[.47,8]]);
turned(gas,shield,0,0,0,[[0,.1],[5.6,.1],[2.25,5.8],[0,5.8]]);
turned(arc,ceramic,0,0,0,[[0,0],[1.55,0],[.48,2.9],[0,2.9]]);
ball(arc,plasma,0,1.45,0,2.1);
ball(arc,mat(0x1688ff,.08,.3,1,.13),0,1.45,0,3.7);
cyl(filler,copper,0,16,0,.47,32);
ball(filler,brass,0,0,0,.55);
model.update=s=>{
const a=s.process?s:{angle:90,clean:1,clamp:1,ground:1,lift:2,gas:0,dip:0,beads:0,tacks:0};
const {angle,gas:flow,lift,arc:on,dip,beads}=a;
const m=weld(angle);
clamps.matrix=pose(0,6*(1-a.clamp),0);
earth.matrix=pose(-3*(1-a.ground),7*(1-a.ground),0);
float.matrix=pose(0,7*flow,0);
brush.visible=s.process && s.step===0 && a.clean<1;
brush.matrix=weld(180*(1-a.clean)).translate(0,1,0).rotate(0,a.clean*1080,0);
torch.matrix=handle.matrix=gas.matrix=arc.matrix=m.rotate(15,0,0).translate(0,lift,0);
torch.items.at(-1).material=s.fault?soot:chrome;
filler.matrix=m.rotate(-75,0,0).translate(0,1.85-1.52*dip+lift,0);
filler.visible=!s.process || s.step>=4;
gas.visible=flow>0;
arc.visible=!!on;
pedal.matrix=pose(0,on?-1:0,0);
tacks.forEach((g,i)=>g.visible=i<a.tacks);
bead.visible=beads>0;
bead.items.forEach((item,i)=>{item.fraction=Number(i<beads);item.material=s.fault?soot:silver;});
pores.visible=!!s.fault;
pores.items.forEach((item,i)=>item.fraction=Number(3*i+1<beads));
const point=root(angle).transformPoint(new DOMPoint());
model.detail=s.process?{point:[point.x,point.y+2,point.z],size:19,parts:[2,3,4],
compact:true,glass:true,view:[angle-38,2]}:null;
focus(s,[[power,[-54,42,9]],[tank,[57,80,1]],[torch,[0,6,0]],[filler,[0,11,0]],
[joint,[0,38,9]],[earth,[-31,40,9]],[pedal,[-26,5,38]]],
[[joint,[0,38,9]],[earth,[-31,40,9]],s.fault?[joint,[0,38,9]]:[float,[48,74,-2]],
[torch,[0,7,0]],[torch,[0,9,0]],[torch,[0,7,0]]]);
};
}
function mill() {
const {unit,focus}=assembly([[0,-8,0],[0,8,16],[0,19,2],[-19,9,0],[-8,2,17],[20,1,6],[0,0,32]],[-26,19]);
const bed=unit(0),saddle=unit(0),table=unit(0),vice=unit(1),jaw=unit(1),stock=unit(1);
const head=unit(2),holder=unit(2),probe=unit(2),tip=unit(2),cutter=unit(2),block=unit(1),zero=unit(1);
const magazine=unit(3),arm=unit(3),nozzle=unit(4),jets=unit(4),panel=unit(5),door=unit(6);
const channel=unit(4);
channel.skipDetail=true;
box(bed,iron,0,3,-3,88,6,66);
box(bed,blue,0,8,-3,84,5,62);
box(bed,white,0,47,-24,34,78,20);
box(bed,blue,0,86,-23,35,4,23);
for(const k of [-1,1]) {
box(bed,steel,k*12,50,-13,3,68,2);
box(bed,iron,k*20,11,1,4,2,49);
box(bed,white,k*42,20,-22,4,26,24);
box(channel,black,k*35,10.6,3,10,.6,44);
each(12,i=>box(channel,alum,k*35,11,23-i*3.6,10,.6,.7));
for(const z of [-29,23]) cyl(bed,black,k*36,0,z,4,2);
}
each(19,i=>box(bed,black,0,19+i*3.3,-12,20,2.8,i%2?3:5));
box(saddle,iron,0,13,0,54,4,28);
box(table,black,0,16,0,58,3,27);
each(6,i=>box(table,steel,0,18,11.25-i*4.5,58,2,3.65));
box(vice,blue,0,20.5,0,36,3,24);
for(const k of [-1,1]) {
box(vice,steel,8*k,23,0,3,2,16);
screw(vice,16*k,22,7,1,O);
}
for(const [g,z] of [[vice,-10],[jaw,10]]) {
box(g,iron,0,26,z,30,8,4);
box(g,steel,0,28,z,30.5,5,4);
for(const k of [-1,1]) screw(g,10*k,28,z+2,.9);
}
cyl(jaw,steel,0,24.5,13,2,4,Z,6);
box(stock,chrome,0,29,0,24,10,16);
box(block,brass,0,35.5,0,9,3,8);
for(const k of [-1,1]) {
box(zero,light,0,34.25,0,29,.5,.65,[0,45+45*k,0]);
}
cyl(zero,light,0,39,0,.42,10);
ring(zero,light,0,34.5,0,4,3.45,.6);
box(head,white,0,34,-3,26,22,24);
box(head,blue,0,40,9,26,8,1);
box(head,black,0,46,-4,17,3,14);
each(6,i=>box(head,iron,6,26+i*1.4,9.15,10,.55,.45));
digits(head,850,0,40,9.6,4,white);
turned(head,iron,0,0,0,[[0,20],[7,20],[9,22],[9,24],[0,24]]);
turned(holder,steel,0,0,0,[[0,11],[3.2,11],[4,14],[4,17],[6,17],[6,18],[5,18.5],[6,19],[6,20],[4,20],[3,26],[0,26]]);
cyl(probe,steel,0,8.5,0,2,6);
cyl(probe,black,0,6,0,2.08,.6);
box(probe,yellow,0,8.5,2,.65,3,.18);
cyl(tip,chrome,0,2.8,0,2,5.6);
cyl(tip,yellow,0,4.5,0,2.1,.9);
cyl(cutter,steel,0,6,0,2,12);
each(3,(_,a)=>add(cutter,shape('helix',1.94,7,.32,.42),brass,pose(0,3.6,0,0,a)));
for(const k of [-1,1]) {
pipe(nozzle,blue,[[k*10,24,6],[k*13,19,8],[k*12,14,9],[k*9,11,7]],1.2);
pipe(nozzle,brass,[[k*9,11,7],[k*7,9,5]],1.55);
pipe(jets,mat(0x59baff,.05,.2,.24,.56),[[k*7,9,5],[k*3,4,2],[k*1.7,1,1]],1.05);
}
box(magazine,iron,-25,63,-24,23,12,10);
cyl(magazine,blue,-34,64,-14,18,10,Z);
ring(magazine,steel,-34,64,-8,17.5,11,2,Z);
cyl(magazine,iron,-34,64,-7,8,4,Z);
each(12,(_,a)=>{
const x=-34+14*Math.cos(rad(a)),y=64+14*Math.sin(rad(a));
cyl(magazine,black,x,y,-6,2.8,4,Z);
cyl(magazine,chrome,x,y,-2,1.6,6,Z);
});
box(arm,iron,0,0,0,36,2,4);
cyl(arm,brass,0,1,0,3,5);
for(const k of [-1,1]) ring(arm,brass,16*k,0,0,4.6,3.4,2,O,245,55);
pipe(panel,iron,[[14,79,-24],[48,79,-24],[48,79,15],[48,64,15]],1.8);
box(panel,yellow,48,49,16,22,34,6);
box(panel,black,48,49,19,20,32,.8);
box(panel,enamel,48,57,19.6,17,11,.5);
digits(panel,500,48,57,20,4,light);
each(24,i=>box(panel,i%8?white:blue,40.5+i%8*2.1,49-2*Math.floor(i/8),19.8,1.6,1.35,1));
wheel(panel,52,39,21,3);
cyl(panel,yellow,42,40,20,2.6,2,Z);
cyl(panel,ruby,42,40,22,2,3,Z);
cyl(panel,light,46,36,20,1.25,2,Z);
for(const k of [-1,1]) {
box(door,white,k*40,43,28,3,68,3);
box(door,glass,k*21,43,28,39,65,.6);
box(door,iron,k*37,43,30,1,14,2);
box(door,alum,0,43+33*k,28,82,2,3);
}
box(door,green,36,73,30,4,4,2);
model.update=s=>{
if(s.process && s.x==null) machineMotion(s,true);
const a=s.process?s:{x:0,y:40,z:0,angle:0,probe:true,offset:1,clamp:1,lift:0};
const {x,y,z,lift,angle,cut}=a;
saddle.matrix=pose(0,0,z);
table.matrix=vice.matrix=block.matrix=zero.matrix=pose(x,0,z);
stock.matrix=pose(x,6*(1-a.clamp),z);
jaw.matrix=pose(x,0,z+5*(1-a.clamp));
head.matrix=nozzle.matrix=jets.matrix=pose(0,y,0);
holder.matrix=probe.matrix=cutter.matrix=pose(0,y-lift,0,0,angle+3600*(cut||0));
tip.matrix=pose(a.offset,y-lift+(s.fault?5:0),s.fault?8:0,0,angle,s.fault?-40:0);
probe.visible=tip.visible=a.probe && (!s.process || s.step>0);
holder.visible=probe.visible || !a.probe;
cutter.visible=!a.probe;
block.visible=!!a.block;
zero.visible=!!a.origin;
jets.visible=cut>0;
tip.items[0].material=s.fault?ruby:a.hit?light:chrome;
model.detail=s.process && s.step>=1 ? {point:[s.fault?a.offset/2:0,y+4,0],size:s.fault?42:29,parts:[1,2,4]} : null;
const swap=s.process?Math.max(0,Math.min(1,(s.progress-.663)/.072)):0;
arm.matrix=pose(-16,63,0,0,90+180*swap);
focus(s,[[table,[20,18,11]],[stock,[8,34,8]],[probe,[0,7,0]],[magazine,[-34,78,1]],
[nozzle,[8,10,6]],[panel,[48,55,20]],[door,[36,73,30]]],
[[jaw,[0,30,12]],[probe,[0,7,0]],[tip,[0,3,0]],[zero,[0,34,0]],[a.probe?tip:cutter,O],[cutter,O]]);
};
}
function lathe() {
const {unit,focus}=assembly([[-15,5,-5],[-3,16,7],[0,14,16],[0,0,20],[20,6,0],[0,-9,-7],[0,-4,24]],[-18,25]);
const head=unit(0),chuck=unit(1),key=unit(1),trail=unit(1),stock=unit(1);
const carriage=unit(3),cross=unit(3),post=unit(2),tool=unit(2),tail=unit(4),bed=unit(5),panel=unit(6);
post.skipDetail=true;
const facing=unit(1);
cyl(facing,steel,0,0,0,8.5,1,X,64);
for(const x of [-51,54]) {
box(bed,paint,x,1,0,29,22,36);
box(bed,black,x,-10,0,31,2,38);
box(bed,iron,x,1,18,23,16,1);
box(bed,paint,x,1,18.6,21,14,.6);
each(5,i=>box(bed,black,x,5-i*1.8,19,15,.5,.6));
}
box(bed,iron,0,7,0,146,2,41);
box(bed,paint,0,11,0,144,6,32);
for(const k of [-1,1]) {
box(bed,steel,0,15,k*11,142,2,5);
box(bed,chrome,0,16,k*11,142,1.5,2,[45,0,0]);
}
for(const y of [7,12]) cyl(bed,steel,16,y,18,1.1,108,X);
add(bed,geo.helix(1.25,105,58,.23),iron,pose(16,12,18,...X));
box(bed,paint,70,10,18,4,10,6);
box(head,paint,-53,32,0,38,36,35);
box(head,iron,-53,50,0,39,2,36);
box(head,steel,-53,51.5,0,37,1,34);
box(head,white,-53,34,18,34,26,1);
box(head,blue,-53,42,18.6,32,8,.4);
each(9,i=>box(head,steel,-67+i*3.5,42,19,.45,6,.4));
for(const x of [-62,-48]) {
ring(head,black,x,29,19,5,3.8,1,Z);
cyl(head,steel,x,29,21,3.5,5,Z);
pipe(head,iron,[[x,29,23],[x+4,34,26]],1);
ball(head,black,x+4,34,26,2);
}
cyl(head,iron,-33,37,0,14,5,X);
ring(chuck,steel,0,0,0,16,6,10,X);
ring(chuck,iron,5,0,0,14,13,.7,X);
ring(chuck,chrome,5,0,0,11,10,.8,X);
const jaws=[];
each(3,(_,a)=>{
const m=pose(0,0,0,a);
add(chuck,shape('box',.6,9,5),black,m.translate(5,10.5,0));
add(chuck,shape('cylinder',2.3,2.3,1,20),iron,m.translate(0,16,0));
add(chuck,shape('cylinder',1.5,1.5,1.3,4),black,m.translate(0,16,0));
const jaw=unit(1);
box(jaw,iron,7,3.5,0,4,7,4.6);
box(jaw,steel,10,2,0,3,4,4.6);
each(3,i=>box(jaw,chrome,11.5,i+1,0,.35,.4,4.6));
jaws.push(jaw);
});
cyl(key,iron,0,6,0,1.35,14);
cyl(key,chrome,0,12,0,1.05,20,X);
for(const k of [-1,1]) ball(key,black,10*k,12,0,1.5);
const flightPath=u=>[-26+48*u,55+23*u-30*u*u,5*u];
each(15,i=>pipe(trail,ruby,[flightPath(i/15),flightPath((i+.6)/15)],.6));
pipe(trail,ruby,[[16,48,5],[22,48,5],[22,54,5]],.8);
const layers=[8.5,8,6.5,5.2].map((r,i)=>{
const g=unit(1);
cyl(g,i<2?steel:chrome,.5,0,0,r,1,X,64);
return g;
});
turned(stock,chrome,0,0,0,[[0,0],[5.2,0],[4.2,1],[0,1]],X);
box(carriage,iron,0,19,0,24,5,34);
box(carriage,paint,0,11,22,24,18,8);
wheel(carriage,-4,11,28,6);
cyl(carriage,steel,7,12,27,3,3,Z);
pipe(carriage,black,[[7,12,29],[10,17,31]],.9);
ball(carriage,red,10,17,31,1.5);
box(cross,steel,0,23,0,17,4,33);
cyl(cross,iron,0,23,19,3,6,Z);
ring(cross,chrome,0,23,21,3.3,2,2,Z);
each(28,(_,a)=>box(cross,black,3.3*Math.cos(rad(a)),23+3.3*Math.sin(rad(a)),21,.22,.22,1.4));
wheel(cross,0,23,24,4.5);
cyl(post,iron,0,26,0,8,2);
box(post,alum,0,28,0,21,3,11);
cyl(post,steel,12,28,0,2.1,4,X);
wheel(post,15,28,0,3,X);
box(post,iron,0,34,0,14,9,14);
box(post,steel,0,40,0,15,3,15);
for(const k of [-5,0,5]) for(const j of [-5,5]) screw(post,k,42,j,1.2,O);
cyl(post,black,0,43,0,2.4,4);
pipe(post,chrome,[[0,44,0],[7,46,4],[11,46,7]],.85);
ball(post,black,11,46,7,1.65);
box(tool,blue,2,-2,10,4,4,20);
box(tool,steel,5,-2,17,6,4,4);
box(tool,yellow,1,-.4,1.5,2.8,1,2.8,[0,15,0]);
screw(tool,1,.1,1.6,.5,O);
box(tail,iron,22,19,0,24,5,29);
box(tail,paint,22,28,0,21,15,17);
cyl(tail,paint,22,37,0,8.5,22,X);
turned(tail,steel,0,37,0,[[0,0],[3.6,6],[3.6,8],[5,8],[5,12],[0,12]],X);
cyl(tail,chrome,35,37,0,2.5,5,X);
wheel(tail,38,37,0,7,X);
pipe(tail,steel,[[25,39,5],[25,48,9]],.8);
ball(tail,black,25,48,9,1.6);
box(panel,iron,-53,15,21,36,10,6);
box(panel,yellow,-63,15,24,8,8,1);
for(const [x,m] of [[-63,ruby],[-53,green],[-45,red]]) cyl(panel,m,x,15,25,2.6,3,Z);
box(panel,iron,0,-6,21,83,2,5);
box(panel,yellow,0,-5,21,32,1,5);
each(8,i=>box(panel,black,-14+4*i,-4.4,21,1.5,.3,5));
model.update=s=>{
if(s.process && s.x==null) machineMotion(s,false);
const a=s.process?s:{x:20,z:10,spin:0,jaw:0,height:0,high:0,rough:0,fine:0,test:0,bevel:0,out:0};
const {x,z,spin,jaw,height,high,rough,fine,test,bevel,out,flight}=a;
chuck.matrix=pose(-26,37,0,spin);
jaws.forEach((g,i)=>g.matrix=chuck.matrix.rotate(120*i,0,0).translate(0,8.5+jaw,0));
key.visible=!s.process || s.step===0 && (out<1 || !!s.fault);
key.matrix=s.fault?pose(...flightPath(flight),0,0,-310*flight):pose(-26,53+13*out,0,0,90*(jaw/3),0);
key.items[0].material=s.fault?ruby:iron;
trail.visible=!!s.fault;
const ends=[16-Math.max(8*test,25*rough),16-25*rough,16-25*fine,16-bevel];
layers.forEach((g,i)=>g.matrix=pose(-22,37,0,spin).scaleSelf(22+ends[i],1,1));
const radius=1-(a.face||0);
facing.visible=radius>0;
facing.matrix=pose(16.5,37,0,spin).scaleSelf(1,radius,radius);
stock.visible=bevel>0;
stock.matrix=pose(16-bevel,37,0,spin).scaleSelf(bevel||1,1,1);
carriage.matrix=pose(x+6,0,0);
cross.matrix=pose(x+8,0,z+12);
post.matrix=pose(x+10,0,z+16);
model.detail=s.process && s.step>0 ? {point:[x,37,z],size:29,parts:[1,2,4],compact:true} : null;
tool.matrix=pose(x,37-height,z);
tail.matrix=pose(34-10*high,0,0);
focus(s,[[head,[-56,34,19]],[chuck,[4,13,0]],[tool,O],[carriage,[-4,11,28]],
[tail,[3,37,0]],[bed,[40,12,18]],[panel,[-63,15,25]]],
[[key.visible?key:chuck,[0,12,0]],[tool,O],[tool,O],[layers[1],[1,8,0]],[tool,O],[tool,O]]);
};
}
const prefab={
handwheel(g,x,y,z,r=5.5,rot=Z) {
wheel(g,x,y,z,r,rot);
const m=pose(x,y,z,...rot);
add(g,shape('cylinder',1.95,1.95,.6,24),brass,m.translate(0,1.2,0));
add(g,shape('torus',2.15,.2),chrome,m.translate(0,1.52,0));
},
buttonBox(g,x,y,z,rot=O,onGreen=true,onRed=false) {
const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,r=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...r));
put(shape('chamferBox',6.4,10.6,3.8,.75),iron,0,0,0);
put(shape('box',5.6,9.8,.5),steel,0,0,1.95);
for(const a of [-2.2,2.2]) for(const b of [-4.2,4.2]) put(shape('cylinder',.35,.35,.3,10),black,a,b,2.28,Z);
put(shape('cylinder',1.35,1.35,.6,20),black,0,2.2,2.3,Z);
put(shape('cylinder',1.02,1.02,.7,20),onGreen?mat(0x28e070,.1,.2,.72):green,0,2.2,2.55,Z);
put(shape('cylinder',1.35,1.35,.6,20),black,0,-.4,2.3,Z);
put(shape('cylinder',1.02,1.02,.7,20),onRed?ruby:red,0,-.4,2.55,Z);
put(shape('cylinder',.92,.92,.5,18),black,0,-3.1,2.28,Z);
put(shape('sphere',.68),onGreen?light:onRed?ruby:yellow,0,-3.1,2.5);
},
cncPanel(g,x,y,z,val=90,rot=O) {
const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,r=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...r));
put(shape('chamferBox',18,26,5.2,1.6),yellow,0,0,0);
put(shape('box',16.4,24.4,.8),black,0,0,2.6);
put(shape('box',13.8,8.8,.5),enamel,0,6.2,3.1);
const tmp={items:[]};
digits(tmp,val,0,6.2,3.45,3.2,light);
tmp.items.forEach(it=>add(g,it.geo,it.material,m.multiply(it.matrix)));
each(18,i=>put(shape('box',1.55,1.2,.8),i%6?white:blue,-5.2+(i%6)*2.08,-.6-Math.floor(i/6)*2,3.25));
put(shape('cylinder',2.2,2.2,1.2,20),yellow,-4.6,-8.6,3.15,Z);
put(shape('cylinder',1.65,1.65,2.2,20),ruby,-4.6,-8.6,4.25,Z);
put(shape('cylinder',2.1,2.1,1.1,24),brass,4.2,-8.6,3.2,Z);
put(shape('box',.55,3.2,.8),black,4.2,-8.6,3.9);
},
hydraulicCyl(g,x,y,z,r=3.5,bodyH=14,rodExt=6,rot=O) {
const m=pose(x,y,z,...rot), put=(s,ma,a,b,c)=>add(g,s,ma,m.translate(a,b,c));
put(shape('cylinder',r,r,bodyH,28),blue,0,0,0);
for(const s of [-1,1]) put(shape('cylinder',r*1.28,r*1.28,1.5,24),steel,0,s*(bodyH/2-.75),0);
put(shape('cylinder',r*.72,r*.72,1.6,22),iron,0,-bodyH/2-.8,0);
if(rodExt>0) put(shape('cylinder',r*.46,r*.46,rodExt,20),chrome,0,-bodyH/2-rodExt/2,0);
},
bellows(g,x,y,z,w,h,d,folds=7,axis='y') {
each(folds,i=>{
const u=(i+.5)/folds-.5, k=i%2?1:.76;
if(axis==='x') box(g,black,x+u*w,y,z,w/folds*.92,h*k,d*k);
else if(axis==='z') box(g,black,x,y,z+u*d,w*k,h*k,d/folds*.92);
else box(g,black,x,y+u*h,z,w*k,h/folds*.92,d*k);
});
},
clamp(g,x,y,z,rot=O) {
const m=pose(x,y,z,...rot), put=(s,ma,a,b,c)=>add(g,s,ma,m.translate(a,b,c));
put(shape('box',11,1.6,3.6),steel,0,2.8,0);
each(3,i=>put(shape('box',3.2,1.1+i*.9,3.6),iron,-4.2,i*.55,.0));
put(shape('cylinder',.65,.65,5.2,14),steel,1.2,2.6,0);
put(shape('cylinder',1.3,1.3,1.1,6),brass,1.2,4.15,0);
},
footPedal(g,x,y,z,rot=O,pressed=false) {
const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,r=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...r));
put(shape('box',8.4,.8,11.6),iron,0,.4,0);
put(shape('box',.7,6.2,10.2),yellow,-3.85,3.5,0);
put(shape('box',.7,6.2,10.2),yellow,3.85,3.5,0);
put(shape('box',8.4,.7,10.2),yellow,0,6.6,0);
put(shape('box',5.2,.8,8.6),black,0,pressed?1.35:2.25,.8,[pressed?2:12,0,0]);
put(shape('cylinder',.85,.85,1.8,14),black,0,1.2,-6.4,Z);
},
beacon(g,x,y,z,active='green') {
cyl(g,steel,x,y+5,z,.75,10,O,14);
cyl(g,black,x,y+10.5,z,2.1,1.2,O,20);
const tiers=[['green',0x28e070,12.8],['amber',0xffb82c,16],['red',0xf2283c,19.2]];
for(const [k,hex,ty] of tiers) {
const on=active===k;
cyl(g,mat(hex,.12,.22,on?.95:0,on?1:.55),x,y+ty,z,1.9,2.8,O,20);
cyl(g,black,x,y+ty+1.55,z,2.0,.45,O,20);
}
},
gauge(g,x,y,z,r=3.2,rot=Z) {
const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,rr=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...rr));
put(shape('cylinder',r,r,r*.55,28),brass,0,0,0);
put(shape('cylinder',r*.86,r*.86,.18,28),white,0,r*.24,0);
put(shape('torus',r*.94,.24),chrome,0,r*.26,0);
put(shape('box',.24,.18,r*.65),black,r*.12,r*.35,-r*.16,[0,35,0]);
put(shape('cylinder',.4,.4,.25,14),red,0,r*.36,0);
}
};
const matsMap={steel,alum,iron,black,white,brass,blue,enamel,red,green,ruby,wire,paint,yellow,light,glass,chrome};
const M=m=>typeof m==='string'?matsMap[m]:m;
function emit(g,rows) {
for(const [k,m,...a] of rows) {
const ma=M(m);
if(k==='b') box(g,ma,a[0],a[1],a[2],a[3],a[4],a[5],a[6]||O);
else if(k==='cb') add(g,shape('chamferBox',a[3],a[4],a[5],a[6]||Math.min(a[3],a[4])*.12),ma,pose(a[0],a[1],a[2],...(a[7]||O)));
else if(k==='c') cyl(g,ma,a[0],a[1],a[2],a[3],a[4],a[5]||O,a[6]||32);
else if(k==='r') ring(g,ma,a[0],a[1],a[2],a[3],a[4],a[5],a[6]||O);
else if(k==='s') ball(g,ma,a[0],a[1],a[2],a[3]);
else if(k==='p') pipe(g,ma,a[0],a[1]);
}
}
const cad={
bed(g,w,h,d,y0=0,body=iron,top=steel) {
const bw=w*.92,bd=d*.92;
for(const sx of [-1,1]) for(const sz of [-1,1]) {
cyl(g,black,sx*(w*.42),y0+1,sz*(d*.42),3.2,2,O,18);
screw(g,sx*(w*.45),y0+h-.1,sz*(d*.43),.95,O);
}
box(g,black,0,y0+3.5,0,bw,3,bd);
add(g,shape('chamferBox',w,h-7,d,Math.min(h-7,2.4)*.55),M(body),pose(0,y0+5+(h-7)/2,0));
add(g,shape('chamferBox',w+1.4,2,d+1.4,.55),M(top),pose(0,y0+h-1,0));
for(const sx of [-1,1]) box(g,black,sx*(w/2+.3),y0+h*.48,0,.8,h*.5,d*.84);
},
tTable(g,y,w,d,slots=5) {
box(g,black,0,y,0,w,2.6,d);
const step=d/slots;
each(slots,i=>box(g,steel,0,y+1.4,-d/2+step*(i+.5),w,1.4,step*.72));
},
vise(g,x,y,z,open=0,w=22) {
const d=w*.72;
box(g,iron,x,y+1.5,z,w,3,d);
box(g,iron,x,y+5,z-d/2+2.4,w*.9,5,3.2);
box(g,steel,x,y+5.2,z-d/2+4.2,w*.9,4.2,1);
box(g,iron,x,y+5,z+open+2.4,w*.9,5,3.2);
box(g,steel,x,y+5.2,z+open+.6,w*.9,4.2,1);
cyl(g,chrome,x,y+4.4,z+open+6.2,1.1,6.5,Z,16);
cyl(g,brass,x,y+4.4,z+open+9.8,1.9,1.8,Z,6);
},
guard(g,x,y,z,w,h,d=1.2,rot=O) {
const m=pose(x,y,z,...rot),put=(s,ma,a,b,c)=>add(g,s,ma,m.translate(a,b,c));
put(shape('box',w,h,.38),glass,0,0,0);
for(const sx of [-1,1]) put(shape('box',1.4,h,d),alum,sx*(w/2-.7),0,0);
put(shape('box',w,1.4,d),alum,0,h/2-.7,0);
put(shape('box',w,2,d),yellow,0,-h/2+1,0);
put(shape('box',1,9,1.4),black,w/2-3.4,0,d/2+.7);
},
sparks(g,x,y,z,dirX=1,count=10) {
const spark=mat(0xffaa28,.1,.2,1);
each(count,i=>{
const u=i/Math.max(1,count-1)-.5;
const len=6+(i*3.7%7),ang=u*46;
pipe(g,spark,[[x,y,z],[x+dirX*len*Math.cos(rad(ang)),y+len*Math.sin(rad(ang))*.55+Math.abs(u)*2.5,z+u*5]],.28);
});
},
arrow(g,pts,m=ruby,r=.65) {
const ma=M(m);
pipe(g,ma,pts,r);
const a=pts.at(-2),b=pts.at(-1);
if(!a||!b) return;
const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz)||1;
const yaw=Math.atan2(dx,dz)*180/Math.PI,pitch=Math.acos(Math.max(-1,Math.min(1,dy/len)))*180/Math.PI;
add(g,shape('cylinder',0,r*2.6,r*5.4,16),ma,pose(b[0],b[1],b[2],pitch,yaw,0));
}
};
const create={'drill-press':drillPress,'tig-welder':tigWelder,'cnc-mill':mill,lathe,caliper,micrometer,
'dial-indicator':indicator,'bore-gauge':bore,'height-gauge':height,'go-nogo':limits,cmm,'wire-edm':edm};
const ctx={geo,groups,model,mat,mats:matsMap,
X,Z,O,pose,rad,each,group,label,shape,add,box,cyl,ball,turned,ring,pipe,screw,knurl,arc,digits,wheel,prefab,cad,emit,assembly};
if(machine3DRegistry[id]) machine3DRegistry[id](ctx);
else create[id]();
return model;
}
const instrumentDrawings = (() => {
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const line = (d,c='') => `<path d="${d}" class="${c}"/>`;
const circle = (x,y,r,c='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const label = (x,y,value,c='') => `<text x="${x}" y="${y}" class="${c}">${value}</text>`;
const part = (name,html) => `<g class="${name}">${html}</g>`;
const node = name => $('.instrument-sheet .'+name);
const move = (name,x,y=0) => node(name).style.transform = `translate(${x}px,${y}px)`;
const write = (name,value) => node(name).textContent = value;
const spin = (name,angle) => node(name).style.transform = `rotate(${angle}deg)`;
const show = (name,on) => node(name).style.opacity = on ? 1 : 0;
const rad = angle => angle*Math.PI/180;
const mm = n => n.toFixed(2)+' mm';
function caliper() {
const html = line('M112 85H664V136H112Z','steel') +
repeat(111,i=>line(`M${112+i*4.8} 85v${i%5 ? 10 : 20}`,'fine')) +
line('M112 45L93 62V85H74V151L96 218H112Z','steel') +
part('depth',line('M420 111H664V120H420Z','moving')) +
part('jaw',line('M112 45L131 62V81H198V151H150L128 218H112Z','moving') +
line('M116 109H193M157 80V67H180V80')+circle(174,130,10,'paper')+
repeat(16,i=>line(`M${117+i*5} 109v${i%5 ? -9 : -17}`,'fine'))) +
line('M67 40H87L103 54M66 175H88M757 76V107H664','leader') +
part('step-leader',line('M198 142V175H510','leader'))+
label(64,32,'内径爪')+label(65,247,'外径爪')+label(507,202,'台阶面')+label(757,55,'深度尺')+
line('M38 264H882V399H38Z','paper')+
label(86,303,'主尺','small')+label(86,377,'游标','small')+
line('M143 330H866','fine')+
repeat(51,i=>line(`M${150+14*i} 329v${i%5 ? -16 : -28}`,'fine')+
(i%5 ? '' : label(150+14*i,292,'0','major-'+i+' small'))) +
line('M150 299V330','reference')+
part('vernier',repeat(51,i=>line(`M${150+14*49*i/50} 333v${i%5 ? 15 : 27}`,'fine')+
(i%5 ? '' : label(150+14*49*i/50,387,i,'small'))))+
part('match',line('M150 301V360','focus')+line('M142 297L150 306L158 297Z','solid'))+
label(393,242,'放大读数窗  /  50 格 = 49 mm','small')+
label(764,242,'','align accent');
return {html, update(v) {
const ticks = Math.round(v*50), whole = Math.floor(ticks/50), k = ticks%50;
move('jaw',v*4.8);
node('step-leader').style.transformOrigin = '510px 175px';
node('step-leader').style.transform = `scaleX(${1-v*4.8/312})`;
move('depth',v*4.8);
move('vernier',k*14/50);
move('match',k*14);
for (let i=0;i<=50;i+=5) write('major-'+i,whole+i);
write('align',`第 ${k} 格重合`);
return [mm(v),`主尺 ${whole} + ${k} × 0.02 = ${mm(v)}`];
}};
}
function micrometer() {
const html = line('M49 98H91V168C91 244 269 244 269 165V98H313V165C313 304 49 304 49 165Z','steel')+
line('M104 218Q180 256 258 218L270 249Q180 295 92 249Z','grip')+
line('M90 103H120V131H90Z','steel')+
part('spindle',line('M120 105H345V129H120Z','moving'))+
line('M294 85H505V149H294Z','steel')+line('M326 70H355V161H326Z','paper')+
line('M356 117H505')+repeat(51,i=>line(`M${360+i*2.9} 117v${i%2 ? 17 : -19}`,'fine'))+
part('drum',line('M360 80L416 65H496V169H416L360 154Z','moving')+
repeat(9,i=>line(`M${424+i*8} 67V167`,'fine'))+
line('M496 95H511V139H496Z','steel')+
part('ratchet',line('M511 85H567V149H511Z','grip')+repeat(6,i=>line(`M${516+i*9} 90V144`,'knurl')))+
part('drumTicks',repeat(11,i=>line(`M362 ${87+i*6}h${i%5 ? 19 : 36}`,'fine'))))+
label(139,46,'测砧与测微螺杆')+line('M118 55V98','leader')+
label(441,46,'固定套筒')+label(765,46,'棘轮测力','accent')+
label(645,216,'咔哒三声停手 · 约 5–10 N','accent')+
label(645,254,'','pressure small')+
line('M37 296H883V402H37Z','paper')+
label(123,335,'套筒','small')+label(123,378,'半格 ↓','small')+
line('M208 350H590','reference')+
repeat(7,i=>line(`M${250+50*i} 350v${i%2 ? 28 : -23}`,'fine'))+
label(440,322,'','base small')+label(344,394,'下排 0.5','micro')+
part('edge',line('M450 302H575V398H450Z','moving')+
repeat(5,i=>line(`M450 ${310+i*20}h${i===2 ? 48 : 24}`,i===2 ? 'focus':'fine')+
(i%2 ? '' : label(540,317+i*20,'0','ring-'+i+' micro'))))+
label(788,335,'微分筒 · 50 格','small')+label(788,380,'','division accent');
return {html, update(v,mode,force) {
const ticks = Math.round(v*100) - (force ? 2 : 0);
const whole = Math.floor(ticks/100), half = ticks%100>=50, k = ticks%50, value = ticks/100;
move('spindle',value*5.8);
move('drum',value*5.8);
move('drumTicks',0,(k%5>2 ? k%5-5 : k%5)*6);
move('edge',ticks%100);
write('base',whole);
for (let i=0;i<5;i+=2) write('ring-'+i,pad((k+52-i)%50));
write('division',`第 ${k} 格`);
write('pressure',force ? '薄壁件受压 · 假设缩小 0.02 mm' : '恒力接触 · 避免过压');
return [mm(value),`${whole} + ${half ? '0.5' : '0'} + ${k} × 0.01 = ${mm(value)}`];
}};
}
function dial() {
return `<g transform="translate(695 194)">`+circle(0,0,157,'steel')+circle(0,0,146,'paper')+
repeat(100,i=>`<path transform="rotate(${i*3.6})" d="M0 -144v${i%5 ? 11 : 21}" class="fine"/>`)+
repeat(10,i=>label(106*Math.sin(rad(i*36)),7-106*Math.cos(rad(i*36)),i*10,'small'))+
label(0,-46,'0.01 mm','small')+
`<g transform="translate(0 54)">`+circle(0,0,29,'steel')+
repeat(10,i=>`<path transform="rotate(${i*36})" d="M0 -28v7"/>`)+
part('counter',line('M0 4V-22','reference'))+'</g>'+
part('needle',line('M-4 24L0 -136L4 24Z','solid'))+circle(0,0,9,'solid')+'</g>'+
label(695,395,'','dial-value accent');
}
function point(ticks) {
spin('needle',ticks*3.6);
spin('counter',ticks*0.36);
}
function indicator() {
const html = label(243,40,'制动盘 · 手转一圈')+
`<g transform="translate(218 212)">`+part('rotor',
circle(0,0,137,'steel')+circle(0,0,119)+circle(0,0,83)+circle(0,0,43,'paper')+
repeat(6,i=>circle(63*Math.cos(rad(i*60)),63*Math.sin(rad(i*60)),10,'paper'))+
repeat(18,i=>circle(102*Math.cos(rad(i*20)),102*Math.sin(rad(i*20)),4,'grip'))+
line('M0 -86V-136','focus'))+'</g>'+
line('M411 78V346','guide')+
part('face',line('M411 78H432V346H411Z','steel'))+
part('tip',circle(440,212,8,'solid')+part('lever',line('M440 212V114','reference'))+
part('plunger',line('M444 212H513','reference')))+
label(249,392,'','phase')+dial();
return {html, update(angle,mode) {
const tilt = mode===2, span = [3,14,14][mode];
const delta = Math.round(span*(1-Math.cos(rad(angle)))/2);
spin('rotor',angle);
move('face',delta*2); move('tip',delta*2);
show('plunger',!tilt); show('lever',tilt);
node('lever').setAttribute('transform','rotate(30 440 212)');
point(98+delta);
write('phase',`${angle}° · ${tilt ? '杠杆偏转 30°' : '直杆法向接触'}`);
write('dial-value',`当前 ${mm((98+delta)/100)}`);
const tir = span/100;
return ['TIR '+mm(tir),`整圈 Max − Min = ${(0.98+tir).toFixed(2)} − 0.98 = ${mm(tir)}。`+
(tilt ? `真实值 = 读数 × cos 30° ≈ ${mm(tir*Math.cos(rad(30)))}` :
`按 0.05 mm 示例限值，${mode ? '超差' : '未超限'}。侧视位移放大。`)];
}};
}
function bore() {
const html = label(262,39,'立柱轴承孔 · 轴向剖面')+
line('M45 122H112V347H45ZM412 122H479V347H412Z','steel')+
repeat(8,i=>line(`M45 ${152+i*26}l30 -30M449 ${152+i*26}l30 -30`,'fine'))+
line('M262 63V365M112 242H412','guide')+
`<g transform="translate(262 242)">`+part('rock',
line('M-11 -172H11V10H-11Z','steel')+line('M-25 -174H25V-109H-25Z','grip')+
repeat(5,i=>line(`M-22 ${-166+i*11}h44`,'knurl'))+
part('bridge',line('M-150 0H150','reference'))+
part('left-ball',circle(0,0,8,'solid'))+part('right-ball',circle(0,0,8,'solid'))+
line('M-89 -14H89V14H-89Z','moving')+circle(0,0,8,'paper'))+'</g>'+
label(262,309,'','tilt accent')+label(262,394,'Ø42 H7  /  0 ~ +0.025 mm')+dial();
return {html, update(angle) {
const scale = 1/Math.cos(rad(angle)), ticks = Math.round(4201*scale);
spin('rock',angle);
node('bridge').style.transform = `scaleX(${scale})`;
move('left-ball',-150*scale); move('right-ball',150*scale);
point(ticks-4200);
write('tilt',angle ? angle+'° · 斜跨孔壁' : '0° · 最小值拐点');
write('dial-value',`相对 Ø42  +${mm((ticks-4200)/100)}`);
return [mm(ticks/100),`42.01 ÷ cos(${angle}°) ≈ ${mm(ticks/100)}。`+
(angle ? '摆向 0°，观察指针回转。' : '拐点命中，真实孔径示例为 42.01 mm。')];
}};
}
function height() {
const html = line('M42 348H876V380H42Z','grip')+
line('M90 314H286V348H90ZM148 36H213V314H148Z','steel')+
repeat(51,i=>line(`M148 ${45+i*5}h${i%5 ? 13 : 29}`,'fine'))+
part('fixture',line('M356 238H400L471 309L542 238H586V347H356Z','steel')+
circle(471,224,60,'paper')+line('M380 224H562M471 153V300','guide')+
label(471,231,'Ø20','small')+label(471,339,'V 型块','small'))+
part('slider travel',line('M127 265H237V324H127Z','moving')+
line('M237 306H482L471 348L457 320H237Z','moving')+
label(182,303,'','height small'))+
label(450,46,'沿立柱升降')+label(737,141,'','height-caption')+
label(737,202,'','height-result accent')+
label(737,315,'00 级检验平台')+label(460,409,'基准面  /  0.00 mm','small');
return {html, update(_,mode) {
const h = [0,39,30.67][mode];
show('fixture',mode>0);
move('slider',0,-h*6);
write('height',h.toFixed(2));
write('height-caption',['平台归零','抬针让位','销顶 − 半径'][mode]);
write('height-result',['0.00 mm','V 型块支稳','中心高 20.67'][mode]);
return [mm(h),['擦净平台和底座，轻触基准面归零。','测头抬至 39.00 mm 留出间隙，装稳芯轴。','中心高 = 30.67 − 20.00 ÷ 2 = 20.67 mm。台阶高差取两次读数之差。'][mode]];
}};
}
function limits() {
const html = label(448,44,'光面孔剖视 · 两端分别试入')+
['通端  GO','止端  NO-GO'].map((name,i)=>{
const y = 147+i*165;
return `<g transform="translate(0 ${y})">`+
part('plug-'+i,line('M40 -24H226V24H40Z','grip')+
repeat(14,j=>line(`M${50+j*12} -21l-8 42`,'knurl'))+
line(`M207 -${i?36:28}H384L390 -20V20L384 ${i?36:28}H207Z`,i?'steel':'moving'))+
part('upper-'+i,line('M397 -36H568V0H397Z','steel'))+
part('lower-'+i,line('M397 0H568V36H397Z','steel'))+
label(132,-53,name,'small')+label(737,8,'','test-'+i+' accent')+'</g>';
}).join('');
return {html, update(_,mode) {
const gap = [32,24,41][mode];
for (let i=0;i<2;i++) {
const pass = gap>(i ? 36 : 28);
move('upper-'+i,0,-gap); move('lower-'+i,0,gap);
move('plug-'+i,pass ? 194 : 7);
write('test-'+i,pass ? '穿过孔口' : '止于入口');
}
return [['PASS','REWORK','SCRAP'][mode],['通端通过，止端止于入口。光面孔判定合格。','通端卡住，孔偏小。确认余量与图纸后再安排铰修。','止端也能进入，孔偏大。隔离并提交报废评审。'][mode]];
}};
}
function cmm() {
const ring = (x,y,r,n) => Array.from({length:n},(_,i)=>[x+r*Math.cos(rad(i*360/n)),y+r*Math.sin(rad(i*360/n))]);
const paths = [[[95,130],[438,103],[137,310]],ring(231,221,92,8),ring(442,293,34,12)];
const dx = 0.012, dy = 0.016, radius = 0.025;
const x = 714+100*dx/radius, y = 216-100*dy/radius;
const html = label(257,39,'立柱俯视 · 红宝石测球')+
line('M63 111L118 83L447 66Q497 68 496 121V302L449 355H120L63 294Z','steel')+
circle(231,221,92,'paper')+circle(442,293,34,'paper')+
line('M111 221H351M231 102V337M391 293H493M442 242V344','guide')+
paths.map((pts,i)=>part('points-'+i,pts.map(([x,y])=>circle(x,y,5,'dot')).join(''))).join('')+
label(231,231,'B')+label(383,151,'面 A')+label(258,399,'','sequence small')+
part('ruby',line('M0 -10V-41','reference')+circle(0,0,11,'ruby-ball')+circle(-3,-3,3,'paper'))+
label(714,55,'Ø0.05 | A | B')+circle(714,216,119,'paper')+
line('M569 216H859M714 75V353','guide')+
part('zone',circle(714,216,100,'tolerance')+
line(`M714 216L${x} ${y}`,'reference')+circle(x,y,8,'solid'))+
label(714,384,'','zone-label accent');
return {html, update(_,mode) {
paths.forEach((pts,i)=>show('points-'+i,i<=mode));
show('zone',mode===2);
const pts = paths[mode];
move('ruby',...pts.at(-1));
write('sequence',['分散取点 · 约束平面','双截面采圆 · 轴向投影','沿孔壁采点 · 拟合孔心'][mode]);
write('zone-label',['先建立基准面','确定轴线原点','位置度 Ø0.040'][mode]);
return [['基准面 A','轴线 B','Ø'+(2*Math.hypot(dx,dy)).toFixed(3)+' mm'][mode],
['分散触测三个不共线点，建立平面 A。实测宜增加采点。','在主轴承孔两个深度采圆，拟合轴线 B。图中两圈投影重合。','2 × √(0.012² + 0.016²) = 0.040 mm ≤ Ø0.05 mm，示例截面在带内。'][mode],
pts.map(([x,y])=>({transform:`translate(${x}px,${y}px)`}))];
}};
}
function wireEdm() {
const tag = (x,y,s,c='') => label(x,y,s,'small '+c);
const wheel = (x,y,r) => circle(x,y,r,'steel')+circle(x,y,r-6,'paper')+circle(x,y,5,'grip');
const coils = (x,y,h,n,pitch) => repeat(n,i=>line(`M${x+i*pitch} ${y}l-3 ${h}`,'edm-turn'));
const screw = (x,y,n) => line(`M${x} ${y}h${n*12}v12H${x}Z`,'paper')+
repeat(n,i=>line(`M${x+5+i*12} ${y}l-5 12`,'fine'));
const lock = tag(803,43,'高频 OFF','edm-red')+line('M730 15H876V58H730Z','edm-stop');
const loop = 'M180 268L362 294Q363 294 366 294H646A26 26 0 0 0 672 268V116A26 26 0 0 0 646 90H366Q360 90 355 91L180 116A77 77 0 0 0 180 268Z';
const drum = line('M89 290H268V306H89ZM114 290V168L148 126H213L246 168V290Z','steel')+
circle(180,192,77,'paper')+repeat(4,i=>circle(180,192,62+i*4,'edm-turn'))+
circle(180,192,51,'steel')+circle(180,192,17,'paper')+
line('M169 186L180 180L191 186V198L180 204L169 198Z','grip')+
part('edm-crank',line('M180 192L215 219H231','focus')+circle(231,219,6,'grip'))+
line('M48 141H58V265H48ZM33 155H75V166H33ZM33 244H75V255H33Z','moving')+
line('M26 183H79V227H26Z','steel')+circle(52,195,5,'grip')+circle(52,214,5,'grip');
const arms = line('M401 78H464V315H401ZM464 103H646V128H464ZM464 254H646V279H464Z','steel')+
line('M418 89H447V302H418ZM470 140V242M475 114H613M475 267H613','fine')+
repeat(4,i=>circle(432,108+i*60,4,'paper'));
const guides = wheel(363,275,19)+wheel(363,109,19)+wheel(646,268,26)+wheel(646,116,26)+
line('M642 142H672V153H642ZM642 231H672V242H642Z','moving');
const tension = line('M275 306V296H329V306Z','steel')+
part('edm-pressure',line('M296 295V258H308V295Z','grip')+
line('M289 239H315V263H289ZM279 273H325V280L318 286L325 292V297H279V292L286 286L279 280Z','steel')+
repeat(5,i=>line(`M${293+4*i} 242v18`,'fine'))+line('M281 280H324M281 292H324','fine'));
const buttons = line('M30 305H142V353H30ZM36 311H136V347H36Z','steel')+
circle(60,329,15,'paper')+circle(112,329,15,'paper')+
circle(60,329,11,'edm-green')+circle(112,329,11,'edm-red')+circle(86,318,4,'grip');
const table = line('M506 310V211H555V310ZM521 215H612V230H521ZM539 201H617V215H539Z','steel')+
line('M565 179H665V206H565ZM679 179H759V206H679Z','moving')+
line('M548 171H582V189H561V210H548ZM744 171H777V210H762V189H744Z','steel')+
repeat(4,i=>line(`M${581+i*18} 202l17 -19M${685+i*14} 202l14 -19`,'fine'))+
line('M516 246H545M516 258H545M516 270H545M516 282H545');
const fluid = line('M486 318H726V359H486ZM655 156H689L681 170H663ZM655 228H689L681 214H663Z','moving')+
line('M496 337q12 -9 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0M712 318V234H690M712 234V156H689','edm-blue');
const cabinet = line('M793 101H879V307H793ZM803 114H869V173H803Z','steel')+
line('M809 151h9v-23h12v23h10v-23h12v23h11','edm-blue')+circle(816,193,7,'ruby-ball')+
circle(852,193,7,'paper')+repeat(6,i=>line(`M809 ${229+10*i}h54`,'fine'));
const bed = line('M47 307H882V322H47ZM70 322H859V359H70ZM89 359H151V370H89ZM777 359H839V370H777Z','steel')+
line('M108 340H414M186 327V354M339 327V354','fine');
function machine() {
const hotspot = (i,art,x,y,name,d) => `<g data-edm-part="${i}">${art}${line(d,'leader')}${tag(x,y,pad(i+1)+' '+name)}</g>`;
return bed+hotspot(2,arms,496,38,'上下丝架臂 +X','M496 48V69L489 103')+
hotspot(5,fluid,607,399,'液箱与同轴喷嘴','M607 378V359')+
hotspot(0,drum,125,77,'储丝筒 · Z ⊙','M125 86L155 119')+
hotspot(3,tension,319,214,'张紧轮','M319 221L305 239')+
hotspot(1,guides,678,38,'导轮与导电块','M678 48V65L656 92')+
hotspot(4,table,547,163,'滑台夹具','M547 167L522 211')+
hotspot(6,cabinet+buttons+line('M86 353V376H132V382','leader')+
tag(141,401,'上丝按钮盒（绿开 / 红停）'),827,76,'高频电源柜','M836 84V101')+line(loop,'edm-route')+
tag(133,33,'Z 轴 ⟂ X 臂 · 90°','edm-blue-text')+
tag(75,123,'侧壁双限位')+tag(312,155,'前插摇把')+line('M306 163L237 217','leader')+
tag(306,43,'后端驱动电机','edm-blue-text');
}
function spool() {
return lock+label(224,53,'Ø0.18 mm 新钼丝盘')+
line('M77 338H404V359H77ZM113 338L191 211H273L357 338Z','steel')+
circle(233,203,113,'moving')+circle(233,203,98,'paper')+
repeat(8,i=>circle(233,203,59+i*5,'edm-turn'))+
part('edm-reel',repeat(6,i=>`<path transform="rotate(${60*i} 233 203)" d="M233 150v25"/>`))+
circle(233,203,26,'steel')+line('M221 196L233 189L245 196V210L233 217L221 210Z','grip')+
line('M234 108H560Q598 108 598 146V192','focus')+
wheel(560,146,38)+line('M585 175l13 18 13 -18','edm-stop')+
line('M259 209L413 257H482M233 90V65','leader')+
label(618,266,'阻尼套控制放丝张力')+tag(236,394,'放丝架 · 锁紧轴端')+
tag(617,326,'轻拉出丝，松手不散圈','edm-green')+tag(676,121,'出丝 ↓');
}
function winding(fault,prewind) {
const lay = !prewind && !fault;
const turns = coils(194,124,145,prewind ? 3 : 51,10);
const feed = part('edm-feed',line('M552 75H680Q694 75 694 89V124M685 103L694 113L703 103','edm-blue'));
const tangled = line('M398 124C411 24 529 225 468 196S427 38 505 146S415 328 466 225S515 97 545 269M388 267L529 124M424 123L510 271','edm-stop');
return lock+label(340,45,prewind?'Z 轴展开 · 前端留换向余量':'Z 轴展开 · 丝筒旋转与丝杠同步横移')+
(prewind ? line('M79 89V307M79 104H144m-10 -7l10 7 -10 7M89 97l-10 7 10 7','leader') : '')+
line('M51 307H833V322H51ZM89 164H822V229H89Z','steel')+screw(110,326,56)+
part(lay?'edm-carriage':'',
line('M145 124H731V269H145Z','paper')+
(lay ? `<clipPath id="edm-laid"><rect class="edm-edge" x="145" y="124" width="551" height="145"/></clipPath>
            <g clip-path="url(#edm-laid)">${turns}</g>` : turns)+
line('M144 107H172V286H144ZM718 107H746V286H718Z','moving')+
line('M141 286H750V307H141Z','steel')+circle(158,165,9,'grip')+
line('M158 165L194 124','focus')+
(prewind ? line('M211 269L366 286','focus')+line('M168 170L292 200H343','leader')+
label(488,210,'端盖螺钉压紧丝头') : fault ? tangled : '')+
part(fault?'':'edm-rotation',line('M798 147A49 49 0 1 1 763 230m0 16v-16h16','edm-blue'))) +
(lay ? feed : '')+
(prewind ? label(450,389,'前端插柄预绕 3 圈 · 后端接驱动电机') :
label(450,389,fault?'叠丝松圈 · 换向时易挤伤卡断钼丝':'✓ 单层紧密 · 无交叉、无松圈',fault?'edm-red':'edm-green'));
}
function threading(step) {
const align = step===4, cut = step===5;
const jet = part('edm-jet',line('M666 168V216M678 168V216M658 174L651 168M686 174L693 168M658 211L651 217M686 211L693 217','edm-blue'));
const spark = part('edm-spark',line('M675 181L678 189L686 186L681 193L687 199L678 197L675 205L673 196L665 199L670 192L666 186L673 189Z','solid'));
const caption = cut ? tag(173,43,'① 空载换向 2–3 周期')+tag(474,43,'② 乳化液包丝','edm-blue-text')+tag(765,43,'③ 合高频起割','edm-red') :
lock+tag(169,43,align?'张紧轮压紧出丝段':'后上导轮 → 储丝筒')+tag(556,43,'上丝架臂 / 上导轮');
return arms+(cut ? fluid : '')+table+guides+tension+drum+caption+
tag(307,210,'张紧轮')+line('M307 217L302 239','leader')+
(cut ? jet+line('M119 82V109M246 82V109','edm-stop')+
part('edm-stroke',line('M119 82H135L127 96Z','solid')) : '')+
`<path d="${loop}" class="edm-route" pathLength="100"/>`+line(loop,cut ? 'edm-wire-flow edm-reverse' : 'edm-wire-flow')+
(cut ? spark+line('M686 184L752 116H805','leader')+tag(808,101,'放电间隙')+
tag(223,390,'确认两端不撞限位','edm-green')+tag(608,394,'先冲液，再放电','edm-blue-text') :
align ? line('M672 116L698 268','edm-tilt')+
part('edm-loose',line('M180 268Q272 321 362 294','guide'))+
line('M810 116V268M810 247H831V268M791 268H884','edm-blue')+
line('M810 116L867 268','edm-tilt')+tag(820,96,'校直对照')+
tag(817,307,'0.0° 垂直','edm-green')+tag(817,345,'倾斜锥度','edm-red')+
buttons+label(463,380,'近限位按停 · 拔下摇把 · 对正上下轮槽') :
tag(829,154,'上导电块')+tag(829,244,'下导电块')+
line('M762 147H684l10 -6m-10 6 10 6M762 237H684l10 -6m-10 6 10 6','edm-blue')+
tag(176,337,'储丝筒 → 导丝轮')+tag(571,337,'下丝架臂 / 下导轮')+
tag(827,204,'↑ 切割区','edm-red')+tag(461,392,'沿虚线看穿丝方向 · 两端均固定在筒上','edm-blue-text'));
}
const cues=[
[0,'断电清机 · 高频 OFF'],[.025,'调整侧壁双限位挡块'],[.075,'装入 Ø0.18 mm 新钼丝盘'],
[.14,'沿 Z 轴移筒 · 留出换向余量'],[.185,'前端盖螺钉压住丝头'],[.2,'插入 L 型摇把'],
[.215,'手摇预绕'],[.26,'正在穿：储丝筒 → 后下导轮'],
[.31,'正在穿：后下导轮 → 下臂'],[.328,'正在穿：下臂 → 前下导轮'],
[.347,'正在穿：前下导轮 → 下导电块'],[.36,'正在穿：前下导轮 → 工件切缝'],
[.375,'正在穿：工件切缝 → 上导电块'],[.387,'正在穿：上导电块 → 前上导轮'],
[.4,'正在穿：前上导轮 → 上臂'],[.423,'正在穿：上臂 → 后上导轮'],
[.437,'正在穿：后上导轮 → 储丝筒'],[.46,'四轮闭环 · 固定回丝端'],
[.48,'按床身前左角上丝按钮 · 单层排丝'],[.72,'自动张紧 · 筒柱间张紧轮压丝'],
[.81,'近限位按停 · ⚠ 开机前必拔摇把'],
[.86,'空载往复换向 · 高频 OFF'],[.93,'冲乳化液 · 确认水柱包丝'],
[.952,'高频 ON · 脉冲起割'],[1,'上丝完成 · 高频 ON']
];
function cue({progress,step,fault},t) {
const text=cues.findLast(([at])=>progress>=at)[1];
if(step===1 && progress>=.215) return text+' · '+(3*(progress-.215)/.045).toFixed(1)+' / 3 圈';
if(step===3) return fault?'叠丝松圈 · 停机重排':text+' · '+Math.round(t*100)+'%';
return text;
}
function seek({progress,step,fault},t,reduced) {
const art=$('.il-art');
if(step===3 && !fault) {
art.querySelector('.edm-edge').setAttribute('width',45+506*t);
art.querySelector('.edm-feed').setAttribute('transform',`translate(${506*(t-1)} 0)`);
}
if(step===2) art.querySelector('.edm-route').style.strokeDasharray=(100*t)+' 101';
const controls=edmDriveState(progress);
if(step===2 || step>=4) {
art.querySelector('.edm-pressure').setAttribute('transform',`translate(0 ${7*(1-controls.tight)})`);
art.querySelector('.edm-crank').style.visibility=controls.pull===1?'hidden':'visible';
}
if(step===4) {
art.querySelector('.edm-loose').style.opacity=1-controls.tight;
art.querySelector('circle.edm-green').setAttribute('r',controls.motor?13:8);
art.querySelector('circle.edm-red').setAttribute('r',controls.stop?13:8);
}
if(!reduced) {
for(const animation of art.getAnimations({subtree:true})) {
animation.pause();
animation.currentTime=t*[4000,3000,8800,4000,1600,6200][step];
}
}
if(step===5) {
art.querySelector('.edm-jet').style.visibility=progress>.93?'visible':'hidden';
art.querySelector('.edm-spark').style.visibility=controls.pulse?'visible':'hidden';
}
}
return {machine,seek,cue,process:(i,fault)=>i===0 ? spool() : i===1 || i===3 ? winding(fault,i===1) : threading(i)};
}
function workshopSheet(tool) {
const tig=tool.id==='tig-welder';
const rect=(x,y,w,h,c='steel')=>line(`M${x} ${y}h${w}v${h}h-${w}Z`,c);
const tick=(x,y,n)=>repeat(n,i=>line(`M${x} ${y+i*5}h${i%5?7:14}`,'fine'));
const drillBits=[
line('M443 194h24v23l-8 8v7l-4 4-4-4v-7l-8-8Z','steel'),
rect(449,194,12,39)+line('M449 233l6 3 6-3Z','steel')+repeat(4,i=>line(`M449 ${204+i*9}l12-8`)),
rect(444,194,22,37)+line('M444 231l11 5 11-5Z','steel')+repeat(4,i=>line(`M444 ${204+i*9}l22-8`)),
rect(442,194,26,42)+repeat(5,i=>line(`M${445+i*5} 202v34`)),
rect(449,194,12,20)+line('M435 210h40v6l-20 20-20-20Z','steel')
];
const joint=a=>[455+54*Math.cos(rad(a)),211+27*Math.sin(rad(a))];
const parts=tig?[
['逆变焊机',115,45,153,173,rect(65,156,155,136)+rect(79,169,127,45,'paper')+
label(120,200,'315','meter')+circle(181,191,12,'moving')+repeat(5,i=>line(`M82 ${225+i*7}h118`))+
repeat(3,i=>circle(100+40*i,274,8,'grip'))],
['气瓶 / 供气',786,45,794,105,line('M766 315V162Q766 138 790 135V118H816V135Q841 138 841 162V315Z','moving')+
rect(766,193,75,10)+rect(766,280,75,10)+line('M805 132V94H728V134')+
repeat(2,i=>circle(776+i*49,93,22,'paper')+line(`M${776+i*49} 93l-9-12`))+
rect(716,119,24,93,'paper')+rect(717,138,22,19,'moving')+tick(740,125,16)+part('float',circle(728,198,6,'ruby-ball'))],
['焊枪 / 钨极',304,44,390,139,part('torch',line('M455 238v-28','fine')+line('M446 226l-6-35h30l-6 35Z','solid')+
rect(437,169,36,23,'grip')+rect(448,134,14,35)+rect(358,169,79,19,'moving')+
part('shield',line('M446 226l-14 17h46l-14-17Z','moving'))+part('plasma',circle(455,239,7,'dot')+line('M455 233v9','edm-blue')))],
['送丝角',601,44,593,202,part('rod',line('M455 238l173-46','edm-blue')+line('M481 239h104M522 220q4 9 3 19','guide'))],
['马鞍口 / 夹具',457,390,502,249,rect(275,207,365,66)+line('M401 91H509V211Q455 265 401 211Z','steel')+
line('M401 211Q455 157 509 211','guide')+line('M455 73V283M263 240H654','guide')+
rect(253,299,419,15)+repeat(2,i=>rect(338+i*216,272,27,27))+
part('clamps',repeat(2,i=>rect(342+i*216,202,19,72,'moving')+rect(335+i*216,192,33,10)))+
part('seam',repeat(40,i=>circle(...joint(seamAngle((i+.5)/40)),5,'moving')))+
part('tacks',[90,270,0,180].map(a=>circle(...joint(a),6,'edm-green')).join(''))],
['地线夹',140,390,289,266,line('M180 275Q188 362 295 268')+part('earth',line('M270 203h43v9h-29v49h29v10h-43Z','moving')+circle(280,244,6,'paper'))],
['脚踏控制',764,390,675,325,line('M100 275Q92 347 206 347H633')+line('M624 348h95v-13l-95-17Z','steel')+repeat(6,i=>line(`M${635+i*12} ${321+i*2}v8`))]
]:[
['带轮箱',254,46,368,91,rect(277,75,259,45,'moving')+rect(300,120,206,33)+
circle(324,97,16)+circle(455,97,13)+line('M324 81l131 3M324 113l131-3')+repeat(7,i=>line(`M${335+i*9} 127v19`))],
['夹头 / 刀具',453,46,455,174,part('quill',rect(438,124,34,35)+line('M427 159h56v20l-13 15h-30l-13-15Z','steel')+
rect(427,166,56,9,'grip')+part('bit',drillBits[2]))],
['进给手柄 / 深度尺',728,47,594,140,rect(507,123,58,24)+tick(515,127,12)+
part('feed',repeat(3,i=>{const a=rad(120*i+10),x=595+65*Math.cos(a),y=136+65*Math.sin(a);
return line(`M595 136L${x} ${y}`,'edm-blue')+circle(x,y,11,'grip');})+circle(595,136,16,'steel'))],
['升降台 / 立柱',186,396,318,298,rect(294,115,32,233)+rect(253,338,350,19)+rect(278,298,312,16,'moving')+
rect(286,290,49,35)+line('M286 305h-37v21')+circle(249,327,5,'grip')],
['平口钳 / 压板',634,396,549,279,rect(356,282,202,16)+part('clamps',rect(361,250,22,33)+rect(527,250,22,33)+
rect(342,274,33,8,'moving')+rect(536,274,33,8,'moving'))+
part('tab',rect(383,260,144,18)+part('hole',line('M455 260v1','paper')))+part('punch',line('M455 240v20','edm-blue'))],
['急停 / 启停',120,160,254,154,rect(231,116,52,80)+circle(257,140,15,'ruby-ball')+circle(246,177,8,'edm-green')+circle(268,177,8,'ruby-ball')],
['防护罩',757,230,503,228,line('M405 150V246H505V150','edm-blue')+line('M409 155V242H501V155','fine')]
];
const order=tig?[0,1,4,5,6,2,3]:[3,0,4,5,1,2,6];
function sheet(process) {
return order.map(i=>{
const [title,x,y,u,v,body]=parts[i];
const dy=y>350?-26:10;
return process?body:`<g data-edm-part="${i}">${body}${line(`M${x} ${y+dy}L${u} ${v}`,'leader')}${label(x,y,pad(i+1)+' '+title,'small')}</g>`;
}).join('')+(process?label(460,42,tig?'4130 · 马鞍口展开示意':'Z4116 · 主轴剖视示意','small')+
label(460,407,'','readout'):'');
}
function seek(s) {
write('readout',s.cue);
node('readout').setAttribute('class','readout '+(s.fault || s.cue.includes('⚠')?'edm-red':'edm-blue-text'));
move('clamps',0,-16*(1-s.clamp));
if(tig) {
const [x,y]=joint(s.angle);
move('float',0,-50*s.gas);move('earth',-30*(1-s.ground));
node('torch').setAttribute('transform',`translate(${x-455} ${y-238-3*s.lift}) rotate(-15 455 238)`);
move('rod',x-455+10*(1-s.dip),y-238-3*(1-s.dip));
show('rod',s.step>=4);show('shield',s.gas>0);show('plasma',s.arc);
for(const [name,n] of [['seam',s.beads],['tacks',s.tacks]]) {
[...node(name).children].forEach((e,i)=>{
e.style.opacity=Number(i<n);
if(name==='seam') e.setAttribute('class',s.fault?'grip':'moving');
});
}
} else {
move('quill',0,3*s.feed);
show('bit',s.step>=2 || s.fault);
node('feed').setAttribute('transform',`rotate(${5*s.feed} 595 136)`);
if(node('bit').dataset.bit!==String(s.bit)) {
node('bit').innerHTML=drillBits[s.bit];
node('bit').dataset.bit=s.bit;
}
show('punch',s.punch>0);move('punch',0,-14*(1-s.punch));
show('clamps',!s.fault);
node('tab').setAttribute('transform',`translate(${170*s.fly} ${-47*s.fly}) rotate(${s.fault?s.spin:0} 455 269)`);
node('tab path').setAttribute('class',s.fault?'ruby-ball':'steel');
const depth=3*(s.fault?6:Math.max(s.spot,s.pilotDepth)),r=s.reamDepth?13:s.drillDepth||s.fault?11:s.pilotDepth?6:3;
node('hole path').setAttribute('d',`M${455-r-4*s.bevel} 260l${4*s.bevel} ${4*s.bevel}V${260+depth}h${2*r}V${260+4*s.bevel}l${4*s.bevel} ${-4*s.bevel}`);
show('hole',depth>0);
}
}
return {machine:()=>sheet(false),process:()=>sheet(true),seek,cue:s=>s.cue,motion:s=>workshopMotion(s,tig)};
}
function machineSheet(tool) {
const mill=tool.id==='cnc-mill';
const rect=(x,y,w,h,c='steel')=>line(`M${x} ${y}h${w}v${h}h-${w}Z`,c);
const hand=(x,y)=>circle(x,y,21,'paper')+circle(x,y,17)+circle(x,y,5,'grip')+
repeat(3,i=>line(`M${x} ${y}l${16*Math.cos(rad(i*120))} ${16*Math.sin(rad(i*120))}`));
const parts=mill?[
['床身 / X-Y 滑台',152,381,285,322,rect(190,306,522,40)+rect(340,67,215,238)+
repeat(14,i=>rect(355,77+i*15,183,8,'grip'))+part('xy',rect(272,284,352,25,'moving')+
repeat(8,i=>line(`M${290+i*44} 284v10h-6v6h18v-6h-6v-10`)))],
['虎钳与毛坯',435,381,431,269,part('vice',rect(324,263,250,20)+rect(349,228,28,35)+
part('slide',rect(521,228,28,35))+part('blank',rect(377,212,144,51,'moving')+
repeat(7,i=>line(`M${379+19*i} 259l18 -18`,'fine'))))],
['主轴 / BT40',447,36,449,90,part('head',rect(372,94,154,29,'paper')+rect(380,99,138,13,'moving')+
line('M404 123h90l-10 15h-70Z','steel')+part('holder',line('M421 138h56v12h-6l-7 15h-30l-7-15h-6Z','steel')+
part('probe',rect(437,165,24,20)+part('tip',rect(437,185,24,22,'moving')))+
part('flute',rect(437,165,24,42)+repeat(3,i=>line(`M437 ${181+i*12}l24 -15`,'edm-blue')))))],
['圆盘刀库',127,36,230,101,circle(240,139,70,'steel')+circle(240,139,33,'paper')+
repeat(12,i=>circle(240+51*Math.cos(rad(i*30)),139+51*Math.sin(rad(i*30)),9,'moving'))+
line('M240 139L331 179','reference')+circle(331,179,10,'paper')],
['喷嘴 / 排屑槽',710,381,646,318,part('nozzle',line('M513 113l26 20 -36 43 -13 -8 27 -35 -11 -9Z','moving')+
part('cool',line('M495 171L462 206M500 174L469 210','edm-blue')))+repeat(7,i=>line(`M${604+i*13} 315l-10 20`))],
['面板与手轮',790,111,742,154,rect(676,133,115,143)+rect(689,146,89,43,'moving')+
repeat(10,i=>rect(692+i%5*17,197+13*Math.floor(i/5),12,8,'paper'))+hand(752,246)+circle(704,244,11,'ruby-ball')],
['防护门锁',708,36,630,86,line('M164 306V60H644V306M177 306V72H632V306')+rect(615,82,26,41,'moving')]
]:[
['主轴箱',106,40,166,142,rect(79,128,172,158)+rect(92,143,145,36,'moving')+
repeat(9,i=>line(`M${104+i*15} 149v24`))+hand(127,220)+hand(194,220)],
['三爪卡盘',305,40,285,140,rect(251,147,58,108)+part('jaws',part('jawTop',rect(293,154,35,16,'grip'))+part('jawBottom',rect(293,232,35,16,'grip')))+
part('key',line('M275 147V99H243V90H315V99H283V147Z','steel'))+
part('shaft',rect(317,169,226,64,'moving'))],
['刀架与外圆刀',505,40,546,223,part('tool',line('M544 201l23 7 18 52h-24Z','moving')+
line('M544 201l17 6 -12 12Z','solid')+rect(545,248,81,27)+rect(556,238,59,10,'grip'))],
['拖板与刻度盘',482,387,565,307,part('saddle',rect(522,276,120,42,'moving')+hand(558,301)+circle(613,299,14,'paper'))],
['尾座与顶尖',757,40,735,159,part('tail',rect(695,151,103,129)+rect(653,187,42,28)+line('M653 187l-31 14 31 14Z','steel')+
rect(798,197,48,8)+hand(847,201))],
['床身与丝杠',752,387,719,322,rect(73,283,760,50)+rect(96,333,122,16)+rect(686,333,123,16)+
rect(86,299,733,14,'paper')+repeat(50,i=>line(`M${90+14*i} 313l9 -14`,'fine'))],
['急停与脚刹',164,387,128,267,rect(89,248,141,31)+circle(110,263,10,'ruby-ball')+circle(141,263,9,'edm-green')+rect(272,337,161,11,'grip')]
];
const order=mill?[0,6,3,5,1,4,2]:[5,0,1,4,6,3,2];
function sheet(process) {
return order.map(i=>{
const [name,x,y,u,v,items]=parts[i];
return process?items:`<g data-edm-part="${i}">${items}${line(`M${x} ${y+(y<200?8:-22)}L${u} ${v}`,'leader')}${label(x,y,pad(i+1)+' '+name,'small')}</g>`;
}).join('')+(mill?line('M449 50V294','guide'):line('M216 201H853','guide'));
}
function process() {
return sheet(true)+(mill?
part('zero',line('M424 212H474M449 187V237','tolerance')+circle(449,212,10,'edm-green'))+
part('block',rect(423,194,52,18,'moving'))+line('M105 286V223m-7 9 7-9 7 9M105 286h57l-9-7m9 7-9 7','edm-blue')+
label(105,208,'Z','small')+label(175,290,'X','small'):
part('throw',line('M280 100Q428 2 612 130l-24 -2m24 2-8 -23','edm-tilt'))+
line('M547 169V111H629m-10 -7 10 7-10 7','edm-blue')+label(664,118,'+Z','small'))+
label(mill?174:460,38,tool.short+' · '+(mill?'主轴正视':'刀路展开示意'),'small')+label(460,393,'','readout');
}
function seek(s) {
const {x,y,step,fault,z}=s;
write('readout',s.cue);
node('readout').setAttribute('class','readout '+(fault?'edm-red':'edm-blue-text'));
if(mill) {
move('xy',6*x); move('vice',6*x); move('slide',24*(1-s.clamp)); move('blank',0,-18*(1-s.clamp));
const dy=5-6*(y-34);
move('head',0,dy); move('nozzle',0,dy); move('holder',0,6*s.lift);
show('holder',step>0); show('probe',s.probe); show('flute',!s.probe);
move('tip',5*s.offset,fault?-12:0);
node('tip path').setAttribute('class',fault?'ruby-ball':'moving');
show('zero',s.origin); move('zero',6*x); show('block',s.block); show('cool',s.cut>0);
} else {
move('jawTop',0,-4*s.jaw); move('jawBottom',0,4*s.jaw);
move('tail',-38*s.high); move('saddle',5*(x-16));
move('tool',5*(x-16),3.75*z+4*s.height);
show('key',step===0 && (fault || s.out<1)); show('throw',fault);
node('key').setAttribute('transform',fault?`translate(${327*s.flight} ${95*s.flight*s.flight-90*s.flight}) rotate(60 280 117)`:`translate(0 ${-42*s.out})`);
node('key path').setAttribute('class',fault?'ruby-ball':'steel');
const a=543-5*Math.max(8*s.test,25*s.rough),b=543-125*s.rough,c=543-125*s.fine;
node('shaft path').setAttribute('d',`M317 169H${a}v2H${b}v5H${c}v5H${543-4*s.bevel}L543 ${181+4*s.bevel}V${221-4*s.bevel}L${543-4*s.bevel} 221H${c}v5H${b}v5H${a}v2H317Z`);
}
}
return {machine:()=>sheet(false),process,seek,cue:s=>s.cue,motion:s=>machineMotion(s,mill)};
}
return {'drill-press':workshopSheet,'tig-welder':workshopSheet,'cnc-mill':machineSheet,lathe:machineSheet,
caliper,micrometer,'dial-indicator':indicator,'bore-gauge':bore,
'height-gauge':height,'go-nogo':limits,cmm,'wire-edm':wireEdm};
})();
const machine2DRegistry = {};
const machine2DKit = (() => {
const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
const line = (d,c='') => `<path d="${d}" class="${c}"/>`;
const rect = (x,y,w,h,c='steel') => line(`M${x} ${y}h${w}v${h}h-${w}Z`,c);
const circle = (x,y,r,c='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const label = (x,y,value,c='') => `<text x="${x}" y="${y}" class="${c}">${value}</text>`;
const part = (name,html) => `<g class="${name}">${html}</g>`;
const node = name => $('.instrument-sheet .'+name);
const move = (name,x,y=0) => { const n=node(name); if(n) n.style.transform=`translate(${x}px,${y}px)`; };
const write = (name,value) => { const n=node(name); if(n) n.textContent=value; };
const spin = (name,angle) => { const n=node(name); if(n) n.style.transform=`rotate(${angle}deg)`; };
const show = (name,on) => { const n=node(name); if(n) n.style.opacity=on?1:0; };
const rad = angle => angle*Math.PI/180;
const hand = (x,y,r=18) => circle(x,y,r,'paper')+circle(x,y,r-4)+circle(x,y,4,'grip')+
repeat(3,i=>line(`M${x} ${y}l${(r-4)*Math.cos(rad(i*120))} ${(r-4)*Math.sin(rad(i*120))}`));
const partsSheet = (parts,processMode,title='',extra='') => {
const geom = parts.map((p,i)=>part('',p[5]).replace('<g class="">',`<g data-edm-part="${i}">`)).join('');
if (processMode) return geom + (title ? label(460,34,title,'small') : '') + extra + label(460,418,'','readout');
const ann = parts.map(([text,tx,ty,ax,ay],i)=>
line(`M${ax} ${ay}L${tx} ${ty}`,'leader')+label(tx,ty-6,`${pad(i+1)} ${text}`,'small')).join('');
return geom + ann;
};
return {repeat,line,rect,circle,label,part,node,move,write,spin,show,rad,hand,partsSheet};
})();
function gaugeAdvice(index) {
const [,width,id,resolution,name,risk] = gaugeCases[index];
return `<div><small>总公差 ÷ 10</small><strong>${width} ÷ 10 = ${+(width/10).toFixed(4)} mm</strong></div>
    <div><small>推荐 · 分辨力 ${resolution} mm</small><a href="#instruments/${id}">${name} · 看原理 →</a></div>
    <div><small>高风险选法</small><p>${risk}</p></div>`;
}
function renderInstrumentsPage(activeId) {
const t = instruments.find(item=>item.id===activeId) || instruments[0];
const machine = t.kind==='machine';
const plateLabels = t.plateLabels || ['分度 / 分辨力','示值误差 MPE','总公差初筛','测力要求'];
const sopLabels = t.sopLabels || ['清擦对零','夹持测力','读数判定','保养归位'];
const tabs=(title,isMachine)=>`<div><b>${title}</b>${instruments.map((item,i)=>(item.kind==='machine')===isMachine ?
    `<a href="#instruments/${item.id}" ${item===t ? 'aria-current="page"' : ''}><small>${pad(i+1)}</small>${item.short}</a>` : '').join('')}</div>`;
const [name,min,max,step,start] = t.range || [];
const guide = machiningGuides.find(g=>g.id===t.guide);
return `<div class="wrap page-wrap instrument-lab" data-tool="${t.id}" data-kind="${t.kind || 'gauge'}">
    <div class="il-heading"><a href="#machining">← 机加工艺</a>
      <h1>测量仪器与量具动画实验室</h1><button data-jump="gauge-picker">10:1 量具选型 ↓</button></div>
    <div class="il-tabs">${tabs('精密量具 · 7',false)}${tabs('车间加工设备',true)}</div>
    <div class="il-work">
      <section class="il-board">
        <div class="il-head"><h2>${t.name}</h2>
          <div class="il-view-switch il-switch">
            <button data-il-view="3d" aria-pressed="true">3D 实体模型</button>
            <button data-il-view="2d" aria-pressed="false">2D 精密图纸</button>
          </div>
          <button class="il-zoom" aria-pressed="false" hidden>放大图纸 ＋</button>
        </div>
        ${machine ? `<div class="il-switch edm-view-switch"><button data-edm-view="machine" aria-pressed="true">01 整机结构解剖</button><button data-edm-view="process" aria-pressed="false">02 全程操作动画</button></div>` : ''}
        <div class="il-stage-3d">
          <div class="cad3d-viewport"></div>
          <div class="cad3d-bar">
            <button data-cad-view="iso" aria-pressed="true">等轴测 3D</button>
            <button data-cad-view="front" aria-pressed="false">正视</button>
            <button data-cad-view="top" aria-pressed="false">俯视</button>
            <button data-explode aria-pressed="false">爆炸拆解</button>
            <button data-zoom="0.8" aria-label="放大模型">＋</button>
            <button data-zoom="1.25" aria-label="缩小模型">－</button>
            <span>拖拽 360° 旋转 · 滚轮缩放</span>
          </div>
        </div>
        <div class="il-scroll" hidden tabindex="0" aria-label="仪器原理图，放大后可横向滚动">
          <svg class="instrument-sheet" role="img" viewBox="0 0 920 ${machine && t.id!=='wire-edm'?440:420}" aria-labelledby="il-title il-desc">
            <title id="il-title">${t.name} · ${t.task}</title><desc id="il-desc">${t.notes[1]}</desc><g class="il-art"></g>
          </svg>
        </div>
        <div class="il-control">
          ${machine ? machineControls(t) : ''}
          ${t.modes ? `<div class="il-switch">${t.modes.map((m,i)=>`<button data-mode="${i}" aria-pressed="${i===0}">${m}</button>`).join('')}</div>` : ''}
          ${t.range ? `<label class="il-range">${name}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}" aria-label="${name}"><b></b></label>` : ''}
          ${t.id==='micrometer' ? '<button class="il-force" aria-pressed="false">模拟过力 · 薄壁件压缩 0.02 mm</button>' : ''}
        </div>
      </section>
      <aside class="il-plate"><small>${t.task}</small>
        <output aria-live="polite"><strong></strong><span></span></output>
        <h3>技术铭牌 <small>${machine ? '教学示例 · 以本机为准' : '教学示例 · 20 °C'}</small></h3>
        <dl>${t.plate.map((val,i)=>`<div><dt>${plateLabels[i]}</dt><dd>${val}</dd></div>`).join('')}</dl>
        <a href="#machining/${t.guide}">${guide.title} →</a>
      </aside>
    </div>
    <div class="ex-cards">${t.notes.map((text,i)=>`<div><b>${['操作红线','工程逻辑','大白话'][i]}</b><p>${text}</p></div>`).join('')}</div>
    <section class="il-sop"><h2>车间操作 · SOP</h2><ol>${t.sop.map((s,i)=>`<li><b>${pad(i+1)}　${sopLabels[i]}</b>${s}</li>`).join('')}</ol></section>
    ${t.prepGuide ? `<p><a href="#machining/${t.prepGuide}">${machiningGuides.find(g=>g.id===t.prepGuide).title} →</a></p>` : ''}
    ${machine ? machineVideo(t) : ''}
    <section id="gauge-picker"><h2>10:1 量具选型决策器</h2>
      <p>分辨力 ≤ 总公差 / 10。双边公差先取上下限之差，跳动用允许峰谷差，位置度用公差带直径。</p>
      <div class="il-switch">${gaugeCases.map(([title],i)=>`<button data-case="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}</div>
      <div class="il-advice" aria-live="polite">${gaugeAdvice(0)}</div>
    </section>
    <p class="il-note">本实验室按 ISO 13385、ISO 3611、ISO 286 等 ISO / GB 概念教学。分度、分辨力、最大允许误差（MPE）、测力及 20 °C 参考温度均为教学参考，图中位移可放大。10:1 仅作初筛，正式验收须依据图纸、量具校准证书及最新适用国标或国际标准，评估测量不确定度。</p>
  </div>`;
}
function machineVideo({video:v,basis,revision}) {
return `<section class="edm-video-card">
    <div><h2>${v.title}</h2><small>UP主：${v.uploader} · ${v.durationText} · ${v.bv} · 发布 ${v.pubDate}</small></div>
    <a href="${v.url}" target="_blank" rel="noopener">前往 B 站观看原视频 ↗</a>
    <p>本页流程拆解依据视频主题《${v.title}》及${basis}整理，不虚构原视频未核实的逐字口播或时间码；实际操作请结合原视频与本机说明书。${revision || ''}</p>
  </section>`;
}
function machineControls(tool) {
const choices = (key,items) => items.map(([name],i)=>
`<button data-edm-${key}="${i}" aria-pressed="${!i}">${pad(i+1)} ${name}</button>`).join('');
return `<div class="il-switch edm-parts">${choices('part',tool.parts)}</div>
    <div class="edm-process" hidden>
      <div class="edm-timeline">
        <div class="il-switch edm-transport">
          <button data-edm-nav="auto" aria-pressed="false">播放全程</button>
          <button data-edm-speed aria-label="切换 1× / 0.5× 慢放" aria-pressed="false">1×</button>
          <button data-edm-follow aria-pressed="true">跟随镜头</button>
        </div>
        <span class="edm-status"></span>
        <input type="range" class="edm-scrubber" min="0" max="100" step="0.5" value="0" aria-label="全程操作进度">
      </div>
      <div class="il-switch edm-steps">${choices('step',tool.steps)}</div>
      <div class="il-switch edm-quality" hidden>
        <button data-edm-fault="0" aria-pressed="true">${tool.fault[1]}</button>
        <button data-edm-fault="1" aria-pressed="false">${tool.fault[2]}</button>
      </div>
      <div class="il-switch edm-nav">
        <button data-edm-nav="prev">上一步</button><button data-edm-nav="next">下一步</button>
      </div>
    </div>`;
}
function mountMachineLab(lab,tool,drawing,signal,reduced,syncModel) {
const art=$('.il-art'), auto=$('[data-edm-nav="auto"]'), slider=$('.edm-scrubber');
const speed=$('[data-edm-speed]'), follow=$('[data-edm-follow]'), status=$('.edm-status');
const selected=key=>+lab.querySelector(`button[data-edm-${key}][aria-pressed=true]`).getAttribute('data-edm-'+key);
const pressed=b=>b.getAttribute('aria-pressed')==='true';
const {breaks,previews,cameras}=tool, faultStep=tool.fault[0];
let process=pressed($('[data-edm-view=process]')), part=selected('part'), fault=selected('fault');
let progress=+slider.value/100, step, frame=0, last, previous='', live=slider.dataset.live==='true';
function press(key,value) {
const attr='data-edm-'+key;
for(const el of lab.querySelectorAll('['+attr+']')) el.setAttribute('aria-pressed',el.getAttribute(attr)===String(value));
}
function draw() {
step=breaks.findLastIndex(n=>progress>=n);
if(step!==faultStep || !process) fault=0;
const state={process,part,step,fault,progress,playing:!!frame,live:live&&!reduced};
if(process) drawing.motion?.(state);
const key=process?'step'+step+fault:'part'+part;
if(key!==previous) {
previous=key;
$('.edm-parts').hidden=process;
$('.edm-process').hidden=!process;
$('.edm-quality').hidden=step!==faultStep;
press('view',process?'process':'machine');
if(process) {
art.innerHTML=drawing.process(step,fault);
press('step',step);
press('fault',fault);
$('[data-edm-nav="prev"]').disabled=step===0;
$('[data-edm-nav="next"]').disabled=step===tool.steps.length-1;
} else {
if(!art.querySelector('[data-edm-part]')) art.innerHTML=drawing.machine();
press('part',part);
}
const index=process?step:part;
const [name,detail,check,hint]=(process?tool.steps:tool.parts)[index];
const note=fault?tool.fault[3]:check;
$('.il-plate strong').textContent=pad(index+1)+' '+name;
$('.il-plate output span').innerHTML=`${detail}<b class="${fault || check.includes('⚠') || note.includes('急救') ? 'edm-red' : ''}">${note}</b>${hint || ''}`;
$('#il-desc').textContent=[name,detail,note,hint].join(' ');
}
if(process) {
const percent=Math.floor(progress*200+1e-7)/2;
slider.value=percent;
slider.dataset.live=live;
const t=(progress-breaks[step])/((breaks[step+1]??1)-breaks[step]);
const cue=drawing.cue(state,t);
const text=percent+'% · '+cue;
if(status.textContent!==text) {
status.textContent=text;
status.classList.toggle('edm-warning',!!fault || cue.includes('⚠'));
slider.setAttribute('aria-valuetext',text);
}
drawing.seek(state,t,reduced);
}
syncModel(state,
frame && pressed(follow)?cameras[step]:null);
}
function stop() {
cancelAnimationFrame(frame);
frame=0;
auto.textContent='播放全程';
auto.setAttribute('aria-pressed','false');
}
function tick(now) {
progress=Math.min(1,progress+Math.max(0,now-last)/(pressed(speed)?80000:40000));
last=now;
if(progress===1) stop();
else frame=requestAnimationFrame(tick);
draw();
}
auto.disabled=reduced;
auto.title=reduced?'减弱动态已开启，请拖动时间轴':'从当前位置播放至结束';
slider.addEventListener('input',()=>{
stop();
live=false;
progress=+slider.value/100;
draw();
},{signal});
lab.addEventListener('click',e=>{
const target=e.target.closest('[data-edm-view],[data-edm-part],[data-edm-step],[data-edm-fault],[data-edm-nav],[data-edm-speed],[data-edm-follow]');
if(!target) return;
const {edmView,edmPart,edmStep,edmFault,edmNav}=target.dataset;
if(target===speed || target===follow) {
target.setAttribute('aria-pressed',!pressed(target));
if(target===speed) speed.textContent=pressed(speed)?'0.5× 慢放':'1×';
draw();
return;
}
if(edmNav==='auto') {
if(frame || reduced) stop();
else {
if(progress>=1) progress=0;
if(tool.id!=='drill-press' && tool.id!=='tig-welder') fault=0;
live=false;
last=performance.now();
frame=requestAnimationFrame(tick);
auto.setAttribute('aria-pressed','true');
auto.textContent='暂停播放';
}
} else {
stop();
if(edmView) process=edmView==='process';
if(edmPart!==undefined) part=+edmPart;
if(edmStep!==undefined || edmNav) {
const index=edmNav?step+(edmNav==='next'?1:-1):+edmStep;
progress=previews[index];
live=index===5;
}
if(edmFault!==undefined) fault=+edmFault;
}
draw();
},{signal});
signal.addEventListener('abort',stop,{once:true});
draw();
}
function mountInstrumentsLab(signal, reduced) {
const lab = $('.instrument-lab');
const tool = instruments.find(t=>t.id===lab.dataset.tool);
const drawing = (machine2DRegistry[tool.id] || instrumentDrawings[tool.id])(tool);
const input = $('.il-range input'), force = $('.il-force');
const stage=$('.il-stage-3d'), bar=$('.cad3d-bar'), explode=$('[data-explode]');
let viewer, state;
function syncModel(next,camera) {
if(camera!==state?.camera && viewer?.setCamera) {
viewer.setCamera(...(camera||[]));
if(camera) markView(null);
}
next.camera=camera;
state=next;
viewer?.update(state);
}
function markView(view) {
for(const b of bar.querySelectorAll('[data-cad-view]')) b.setAttribute('aria-pressed',b.dataset.cadView===view);
}
function releaseCamera() {
markView(null);
if(tool.kind==='machine') {
$('[data-edm-follow]').setAttribute('aria-pressed','false');
state.camera=null;
}
}
function switchView(is3D) {
for(const b of lab.querySelectorAll('[data-il-view]')) b.setAttribute('aria-pressed',(b.dataset.ilView==='3d')===is3D);
stage.hidden=!is3D;
$('.il-scroll').hidden=$('.il-zoom').hidden=is3D;
if(!is3D) {
viewer?.destroy();
viewer=null;
} else if(!viewer) {
viewer=createCad3DViewer($('.cad3d-viewport'),{
onPart:i=>lab.querySelector(`button[data-edm-part="${i}"]`).click(),
model:buildInstrument3D(tool.id),name:tool.name,onOrbit:releaseCamera,onLoss:()=>bar.hidden=true
});
bar.hidden=!!viewer.unavailable;
markView('iso');
explode.setAttribute('aria-pressed','false');
viewer.update(state);
if(state.camera) viewer.setCamera?.(...state.camera);
}
}
let mode = Number($('[data-mode][aria-pressed="true"]')?.dataset.mode || 0);
const play = (selector,frames,duration) => {
const target = lab.querySelector(selector);
target.getAnimations().forEach(a=>a.cancel());
target.animate(frames,{duration,easing:'ease-out'});
};
function update(animate=false) {
const v = Number(input?.value || 0);
if (input) {
const value = v.toFixed(tool.range[5]==='mm' ? 2 : Number(!Number.isInteger(v)))+' '+tool.range[5];
$('.il-range b').textContent = value;
input.setAttribute('aria-valuetext',value);
}
if (force) {
force.disabled = v<0.02;
if (force.disabled) force.setAttribute('aria-pressed','false');
}
const pressure = force?.getAttribute('aria-pressed')==='true';
const [reading,formula,frames] = drawing.update(v,mode,pressure);
syncModel({v,mode,pressure});
$('.il-plate strong').textContent = reading;
if (tool.id==='go-nogo') lab.dataset.verdict = reading;
$('.il-plate output span').textContent = formula;
if (!animate || reduced) return;
if (frames) play('.ruby',frames,frames.length*120);
if (tool.id==='go-nogo') {
for (const i of [0,1]) {
const target = '.plug-'+i;
play(target,[{transform:'translateX(-24px)'},{transform:$(target).style.transform}],480);
}
}
if (force && !pressure) play('.ratchet',Array.from({length:7},(_,i)=>({transform:`translateY(${i%2 ? -5 : 0}px)`})),540);
}
if (tool.kind==='machine') mountMachineLab(lab,tool,drawing,signal,reduced,syncModel);
else {
$('.il-art').innerHTML = drawing.html;
update();
}
switchView(!stage.hidden);
signal.addEventListener('abort',()=>viewer?.destroy(),{once:true});
input?.addEventListener('input',()=>update(),{signal});
input?.addEventListener('change',()=>update(true),{signal});
lab.addEventListener('click',e=>{
const b = e.target.closest('button');
if (!b) return;
if (b.dataset.ilView) switchView(b.dataset.ilView==='3d');
else if (b.dataset.cadView) {
releaseCamera();
markView(b.dataset.cadView);
viewer.setView(b.dataset.cadView);
} else if (b===explode) {
const on=b.getAttribute('aria-pressed')!=='true';
b.setAttribute('aria-pressed',on);
viewer.setExplode(Number(on));
} else if (b.dataset.zoom) viewer.zoom(+b.dataset.zoom);
else if (b.matches('[data-case],[data-mode]')) {
for (const sibling of b.parentElement.children) sibling.setAttribute('aria-pressed',sibling===b);
if (b.hasAttribute('data-case')) $('.il-advice').innerHTML = gaugeAdvice(+b.dataset.case);
else { mode = +b.dataset.mode; update(true); }
} else if (b===force || b.matches('.il-zoom')) {
const on = b.getAttribute('aria-pressed')!=='true';
b.setAttribute('aria-pressed',on);
if (b===force) update(true);
else {
$('.il-scroll').classList.toggle('enlarged',on);
b.textContent = on ? '恢复全图 −' : '放大图纸 ＋';
}
}
},{signal});
signal.addEventListener('abort',()=>lab.getAnimations({subtree:true}).forEach(a=>a.cancel()),{once:true});
}
function renderBulletins() {
return `<section class="wrap sec bulletins" aria-label="官方赛讯与荣誉榜" aria-roledescription="轮播">
    ${secHead('官方·赛讯', 'OFFICIAL BULLETINS &amp; HONORS', '官方赛讯与荣誉榜')}
    <div class="bulletin-stage">
      <div class="bulletin-frame">
        <div class="bulletin-track">
          ${bulletins.map((b, i) => `
            <article class="bulletin-slide" aria-label="${i+1} / ${bulletins.length}" ${i ? 'inert' : ''}>
              <div class="bulletin-image" style="background-image:var(--img-${b.image.split('.')[0]});background-position:${b.pos || 'center 35%'}"></div>
              <div class="bulletin-grid"></div>
              <span class="bulletin-mark" aria-hidden="true">${b.mark}</span>
              <div class="bulletin-venue">
                <svg viewBox="0 0 100 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 33 36 7 Q40 3 45 6 L55 15 Q60 19 66 16 L85 9 C98 4 100 20 89 23 L60 32 Q55 34 52 29 L47 22 Q43 17 38 24 L24 45 C17 56 0 44 9 33Z"/>
                  <path d="M9 33 36 7 Q40 3 45 6" stroke="#ffb961" stroke-width="3"/><circle cx="9" cy="33" r="3" fill="white"/>
                </svg>${b.location}
              </div>
              <div class="bulletin-caption">
                <div class="bulletin-meta"><strong>${b.tag}</strong>${b.date}</div>
                <h3>${b.title}</h3><p>${b.summary}</p>
                <div class="bulletin-actions">
                  <a href="${b.url}" target="_blank" rel="noopener noreferrer">官方公告 ${icon('arrow-up-right',15)}</a>
                  ${b.rules ? '<button data-act="notice">打开规则告示板</button>' : ''}
                  ${b.credit ? `<span class="bulletin-credit">${b.credit}</span>` : ''}
                </div>
              </div>
            </article>`).join('')}
        </div>
        <button class="bulletin-prev" aria-label="上一条赛讯">${icon('chevron-right',20)}</button>
        <button class="bulletin-next" aria-label="下一条赛讯">${icon('chevron-right',20)}</button>
        <div class="bulletin-dots">${bulletins.map((b,i) =>
          `<button data-slide="${i}" aria-label="第 ${i+1} 条，${b.short}"><i></i></button>`).join('')}
        </div>
        <span class="bulletin-page"></span>
      </div>
      <div class="bulletin-index">
        ${bulletins.map((b,i) => `<button data-slide="${i}">
          <b>${pad(i+1)}</b><span>${b.tag}<small>${b.date}</small></span><strong>${b.short}</strong>
        </button>`).join('')}
        <button class="bulletin-all" data-act="notice">查看全部规则红线与备赛节点 ${icon('arrow-right',16)}</button>
      </div>
    </div>
  </section>`;
}
function attachBulletins(signal) {
const stage = $('.bulletin-stage');
const frame = $('.bulletin-frame');
const track = $('.bulletin-track');
const slides = $$('.bulletin-slide');
const controls = $$('.bulletins [data-slide]');
let index = Number($('.bulletin-index [aria-current=true]')?.dataset.slide || 0);
function show(next) {
index = (next + slides.length) % slides.length;
if (track.contains(document.activeElement)) $('.bulletin-next').focus({preventScroll:true});
track.style.transform = `translateX(-${index * 100}%)`;
slides.forEach((slide, i) => slide.inert = i !== index);
controls.forEach(b => b.setAttribute('aria-current', Number(b.dataset.slide) === index));
$('.bulletin-page').textContent = `${pad(index+1)} / ${pad(slides.length)}`;
}
show(index);
stage.addEventListener('click', e => {
const button = e.target.closest('button');
if (!button) return;
if (button.dataset.slide != null) show(Number(button.dataset.slide));
if (button.matches('.bulletin-prev')) show(index-1);
if (button.matches('.bulletin-next')) show(index+1);
if (button.dataset.act === 'notice') {
activeNoticeTab = 'rules';
activeNoticeId = 'rule-01';
}
}, {signal});
stage.addEventListener('keydown', e => {
if (!['ArrowLeft','ArrowRight'].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return;
e.preventDefault();
show(index + (e.key === 'ArrowLeft' ? -1 : 1));
if (e.target.matches('[data-slide]')) e.target.parentElement.children[index].focus({preventScroll:true});
}, {signal});
stage.addEventListener('animationend', e => {
if (e.animationName === 'bulletin-fill' && e.target.closest('[aria-current=true]')) show(index+1);
}, {signal});
let start;
frame.addEventListener('touchstart', e => {
start = e.touches.length === 1 ? e.touches[0] : null;
stage.classList.add('touching');
}, {passive:true, signal});
frame.addEventListener('touchcancel', () => stage.classList.remove('touching'), {signal});
frame.addEventListener('touchend', e => {
stage.classList.remove('touching');
if (!start) return;
const dx = e.changedTouches[0].clientX - start.clientX;
const dy = e.changedTouches[0].clientY - start.clientY;
if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.3)) show(index + (dx < 0 ? 1 : -1));
start = null;
}, {signal});
const pauseHidden = () => stage.classList.toggle('is-hidden', document.hidden);
document.addEventListener('visibilitychange', pauseHidden, {signal});
pauseHidden();
}
function renderHome() {
const verifiedArtCount = articles.length;
const count = n => `<b data-count="${n}" style="min-width:${String(n).length}ch">${n}</b>`;
return `
  <section class="studio-hero" aria-label="方程式工坊主视觉">
    <div class="studio-bg" style="background-image:var(--img-garage)"></div>
    <canvas id="windTunnelCanvas" aria-hidden="true"></canvas>
    <div class="studio-grid"></div>
    <div class="wrap studio-inner">
      <div class="studio-pill"><b>FORMULA LAB</b><span>大学生方程式赛车设计 · 新手百科手账</span></div>
      <h1 class="studio-title">方程式工坊 <em>Formula Lab</em></h1>
      <p class="studio-sub">从总布置图到赛道测试，读懂设计取舍，动手试算，跟车队学实操。</p>
      <div class="studio-stats tabular">
        <span><i></i>原书 ${count(guides.length)} 章 · ${count(toc.length)} 节目录</span>
        <span><i></i>中文精读 ${count(verifiedArtCount)} 篇</span>
        <span><i></i>${tools.length} 个试算器 · 2 张交互图</span>
        <span><i></i>视频 ${count(videos.length)} 条 · S 级必看 ${count(topVideos.length)} 条</span>
      </div>
      <button class="studio-search" data-act="search">
        ${icon('search', 18)}
        <span>搜章节、公式、UP 主或 BV 号</span>
        <kbd>Ctrl K</kbd>
        <b>${icon('arrow-right', 18)}</b>
      </button>

      <div class="pillars">
        <a class="pillar" href="#articles">
          <div class="pillar-top"><span class="pillar-num">壹 · 精读</span><small>${verifiedArtCount} 篇已核验</small></div>
          <h3>小白入门精读</h3>
          <ul class="pillar-mini">
            <li><span>整车设计 10 大优先级</span><span class="mini-badge soft">零基础</span></li>
            <li><span>初二数学看懂轮胎抓地</span><span class="mini-badge">必读</span></li>
            <li><span>新手该不该装尾翼？</span><span class="mini-badge soft">空动</span></li>
          </ul>
          <span class="pillar-foot">进入精读文章库 ${icon('arrow-right', 14)}</span>
        </a>

        <a class="pillar" href="#tools">
          <div class="pillar-top"><span class="pillar-num">贰 · 试算</span><small>9 工具 + 2 图</small></div>
          <h3>工程计算与权衡</h3>
          <ul class="pillar-mini">
            <li><span>轮胎载荷敏感性交互图</span><span class="mini-badge">交互</span></li>
            <li><span>悬架偏频与轮心刚度</span><span class="mini-badge soft">标尺</span></li>
            <li><span>空套速度回本曲线</span><span class="mini-badge soft">权衡</span></li>
          </ul>
          <span class="pillar-foot">打开工程计算台 ${icon('arrow-right', 14)}</span>
        </a>

        <a class="pillar" href="#library">
          <div class="pillar-top"><span class="pillar-num">叁 · 卷册</span><small>10 卷 ${toc.length} 节</small></div>
          <h3>原书与设计专题</h3>
          <ul class="pillar-mini">
            <li><span>卷壹 · 总布与人机样架</span><span class="mini-badge soft">1.1–1.5</span></li>
            <li><span>卷贰 · 车架刚度与焊接</span><span class="mini-badge soft">2.1–2.5</span></li>
            <li><span>卷肆 · 悬架几何与转向</span><span class="mini-badge soft">4.1–4.7</span></li>
          </ul>
          <span class="pillar-foot">翻阅原书 10 大专题 ${icon('arrow-right', 14)}</span>
        </a>

        <a class="pillar" href="#videos">
          <div class="pillar-top"><span class="pillar-num">肆 · 视频</span><small>${videos.length} 条 · S 级 ${topVideos.length} 条</small></div>
          <h3>车队视频阶梯榜</h3>
          <ul class="pillar-mini">
            ${topVideos.slice(0,3).map(v => `<li><span>#${pad(v.overallRank)}　${v.tags[0]}</span><span class="mini-badge">${v.qualityScore} 分</span></li>`).join('')}
          </ul>
          <span class="pillar-foot">查看全部视频 ${icon('arrow-right',14)}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="wrap prep-dashboard" aria-label="我的 FSAE 备赛控制台">
    <h2>我的 FSAE 备赛控制台</h2>
    <div aria-live="polite">${prepLinks()}</div>
  </section>

  ${renderBulletins()}

  <section class="wrap sec">
    ${secHead('先选路线', 'QUICK START ROUTES', '刚进车队不知道从哪下手？按你的阶段选一条路线', '每条路线选两篇精读，再配一个原书专题或试算工具。', 'articles', '查看全部精读')}
    <div class="route-grid">
      <div class="route-card">
        <div class="route-cover" style="background-image:var(--img-route-1);background-position:center 36%"><span>ROUTE 01</span></div>
        <span class="route-tag">其一 · 零基础萌新</span>
        <h3>还没分专业组 / 刚入队第 1 周</h3>
        <p>先搞懂比赛怎么赢、车队怎么运转、为什么读规则比画图更重要，建立整车大局观。</p>
        <div class="route-links">
          <a href="#onboarding"><span>新队员 7 天零基础入队路线图</span>${icon('arrow-right', 14)}</a>
          <a href="#article/0"><span>${pad(articles[0].order)}. 整车设计的 10 大优先级</span>${icon('arrow-right', 14)}</a>
          <a href="#article/1"><span>${pad(articles[1].order)}. 新队伍怎么活过第一年？</span>${icon('arrow-right', 14)}</a>
          <a href="#import"><span>＋ 快速导入分析视频</span>${icon('arrow-right', 14)}</a>
          <a href="#chapter/1"><span>原书卷壹 · 整车总布置与人机</span>${icon('arrow-right', 14)}</a>
        </div>
      </div>
      <div class="route-card">
        <div class="route-cover" style="background-image:var(--img-route-2);background-position:center 50%"><span>ROUTE 02</span></div>
        <span class="route-tag">其二 · 机械与底盘组</span>
        <h3>车架 / 悬架 / 轮胎 / 制动</h3>
        <p>跳过枯燥公式推导，直接用直观物理模型看懂载荷转移、车架刚度与刹车安全红线。</p>
        <div class="route-links">
          <a href="#article/2"><span>${pad(articles[2].order)}. 初二数学看懂轮胎与调校</span>${icon('arrow-right', 14)}</a>
          <a href="#article/3"><span>${pad(articles[3].order)}. 极简悬架运动学指南</span>${icon('arrow-right', 14)}</a>
          <a href="#series/suspension"><span>专题：轮胎与双叉臂悬架（14 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#series"><span>${Object.keys(seriesWorkflows).length} 大专题 · 查看学习进度</span>${icon('arrow-right', 14)}</a>
          <a href="#series/chassis"><span>专题：车架设计全流程（${seriesWorkflows.chassis.videos.length} 视频 · 8 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#calc/2"><span>工具：悬架偏频 + 经验标尺</span>${icon('arrow-right', 14)}</a>
        </div>
      </div>
      <div class="route-card">
        <div class="route-cover" style="background-image:var(--img-route-3);background-position:center 35%"><span>ROUTE 03</span></div>
        <span class="route-tag">其三 · 空动 / 电控 / 答辩</span>
        <h3>套件验证 / 测试数采 / 静态答辩</h3>
        <p>算清楚尾翼何时回本，学会用秒表和低成本温度计拿数据说话，并掌握裁判的提问逻辑。</p>
        <div class="route-links">
          <a href="#series/braking"><span>专题：制动与轮边（9 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#series/ev"><span>专题：电车三电与电气车检（15 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#series/aero"><span>专题：空动套件全流程（11 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#article/7"><span>${pad(articles[7].order)}. 新手到底该不该装尾翼？</span>${icon('arrow-right', 14)}</a>
          <a href="#article/8"><span>${pad(articles[8].order)}. 从秒表到“厨房温度计”数采</span>${icon('arrow-right', 14)}</a>
          <a href="#article/9"><span>${pad(articles[9].order)}. 设计答辩与北理工车队实景</span>${icon('arrow-right', 14)}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap sec">
    ${secHead('整车透视', 'INTERACTIVE ANATOMY', '点选车身关键部位，直达对应系统与工具', '图版固定在档案亮纸底上，深浅模式下均保持真实车身涂装质感。')}
    <div class="anatomy-card">
      <div class="plate">
        <div class="plate-grid"></div>
        <div class="stage" id="anatomyStage">
          <img class="car" src="${getComputedStyle(document.documentElement).getPropertyValue('--img-car').trim().slice(5,-2)}" width="1672" height="941" alt="红白涂装 27 号大学生方程式赛车透视图">
          <svg class="lines" viewBox="0 0 1000 563" aria-hidden="true">
            <path d="M512 127 L434 56 H292 M210 308 L142 222 H42 M643 389 L772 478 H925 M105 426 L68 486 H18 M780 96 L832 54 H960"/>
          </svg>
          ${[
            [2, '车架结构', 51.2, 22.56, 29.2, 9.8],
            [4, '悬架系统', 21.0, 54.7, 4.2, 39.2],
            [7, '轮边与制动', 64.3, 69.1, 77.2, 84.8],
            [9, '前翼与空动', 10.5, 75.7, 1.8, 86.4],
            [9, '尾翼与扩散', 78.0, 17.0, 83.2, 9.6]
          ].map(([num, label, x, y, l, t]) =>
            `<a class="tag" href="#chapter/${num}" style="--x:${x}%;--y:${y}%;--l:${l}%;--t:${t}%"><span>${label} ${icon('arrow-up-right', 12)}</span><i></i></a>`
          ).join('')}
        </div>
        <div class="plate-key">
          <svg viewBox="0 0 72 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M34 5v24L11 42m7 0h-7l3-7M30 11l4-6 4 6M34 29l24 12-3-7m3 7-8 1"/>
            <g fill="currentColor" stroke="none"><text x="0" y="52">+X</text><text x="55" y="52">+Y</text><text x="40" y="10">+Z</text></g>
          </svg>
          <b>SAE J670 · +X 前进 / +Y 左 / +Z 上</b>
          <span>FS SPEC · WB 1550–1600mm · TRACK ~1200mm · CGz ~280mm</span>
        </div>
        <div class="plate-tools">
          <button data-act="tags" aria-pressed="true">${icon('crosshair', 14)} 标注</button>
          <button data-act="zoom" aria-label="查看大图">${icon('expand', 14)} 大图</button>
        </div>
      </div>
      <div class="anatomy-side">
        <div class="eyebrow">CHASSIS EXPLORER</div>
        <h3>五大高频设计核心区</h3>
        <p>点击图中红点或下方索引，直接跳转对应卷册的名词词典、原书页码与设计任务。</p>
        <div class="hotspot-list">
          <a href="#chapter/2"><span><em>02</em>车架结构与 SES 合规</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/4"><span><em>04</em>双叉臂悬架与转向几何</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/5"><span><em>05</em>制动载荷转移与双回路</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/7"><span><em>07</em>传动链、差速器与轮边</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/9"><span><em>09</em>前翼、尾翼与扩散器空动</span>${icon('arrow-up-right', 15)}</a>
        </div>
        <div class="anatomy-tip">提示：赛车示意图由 AI 生成，仅用于系统认知与结构导览，不可直接用于下料或加工。</div>
      </div>
    </div>
  </section>

  <section class="wrap sec home-picks">
    ${secHead('编辑精选', 'VIDEO CLASSROOM', 'S 级必看视频 Top 3', '按标题、简介、分集与互动数据评分，未逐条完整观影。', 'videos', '查看视频总榜')}
    ${podium()}
  </section>

  <section class="wrap sec">
    ${secHead('十卷全览', 'DESIGN MONOGRAPH · VOL 01–10', '全书 10 大系统卷册', '对应桌面《大学生方程式赛车设计》全部 186 个小节，附每章白话词典与检查表。', 'library', '完整目录')}
    ${pitWall(true)}
    <div class="topic-grid">
      ${guides.map(([name, en], i) => {
        const meta = chapterMeta[i];
        const secCount = chapterContents(i + 1).length;
        const done = progressOf(i + 1);
        return `<a class="topic-card" href="#chapter/${i + 1}">
          <div class="topic-cover" style="background-image:var(--img-vol-${pad(i+1)})"><span class="volume-number">${pad(i+1)}</span></div>
          <div class="topic-card-top">
            <span class="topic-stamp">${meta.stamp}</span>
            ${done === 3 ? techPass : icon('arrow-up-right', 15)}
          </div>
          <h3>${name}</h3>
          <small>${en.toUpperCase()}</small>
          <div class="topic-meta tabular">${secCount} 节${done ? ` · 已完成 ${done}/3` : ''}</div>
        </a>`;
      }).join('')}
    </div>
  </section>

  <section class="wrap sec scrut-section" aria-label="车检实景与准入红线">
    ${secHead('车检·实景', 'TECH SCRUTINEERING', '先过这四关，再谈上赛道刷圈速', '四张真实国内外方程式赛事车检与动态测试现场，点开直达规则红线与全球工具库。', 'resources', '全球核验网站库')}
    <div class="scrut-grid">
      ${scrutineeringGallery.map(s => `
        <article class="scrut-card">
          <div class="scrut-cover" style="background-image:var(--img-${s.img.replace('.webp','')});background-position:${s.pos}">
            <span>${s.badge}</span>
          </div>
          <div class="scrut-body">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
            ${s.notice
              ? `<button class="scrut-link" data-act="notice">${s.action} ${icon('arrow-right', 14)}</button>`
              : `<a class="scrut-link" href="#${s.route}">${s.action}</a>`}
          </div>
        </article>`).join('')}
    </div>
  </section>

  ${machiningStrip()}
  <section class="wrap sec resonance" aria-label="车房共鸣">
    <span class="vstamp accent">车房·共鸣</span>
    ${[
      ['车检铁律', '没过车检的车，跑得再快也进不了赛道。', '先读规则红线与安全结构等效，再画第一个零件。', 'chapter/2'],
      ['轮胎本质', '你设计的不是悬架和车架，你是在帮四块巴掌大的橡胶干活。', '一切载荷转移与几何设定，最终都回到轮胎附着椭圆。', 'article/2'],
      ['工程传承', '赛场上的 0.1 秒，藏在上一届留在仓库里的那本测试笔记里。', '把每次调校、每次失误和实测数采沉淀下来。', 'library']
    ].map(([label, quote, note, route], i) => `
      <a href="#${route}"><h3>${pad(i+1)} · ${label} ${icon('arrow-up-right',14)}</h3>
        <blockquote>「${quote}」</blockquote><p>${note}</p></a>`).join('')}
  </section>`;
}
function prepLinks() {
const records = readSeriesProgress();
const workflows = Object.values(seriesWorkflows);
const complete = workflows.filter(wf => seriesComplete(wf, progressFor(wf, records))).length;
const slug = Object.keys(records).reverse().find(k =>
Object.hasOwn(seriesWorkflows, k) && progressFor(seriesWorkflows[k], records).visited.length);
const stage = slug && progressFor(seriesWorkflows[slug], records).lastStage;
const gates = readScrutineeringProgress();
const nextGate = scrutGates.findIndex((_, i) => !gates.has(i+1)) + 1;
const days = readOnboardingProgress();
const nextDay = days.indexOf(false) + 1;
const answered = Object.keys(readQuizProgress()).length;
const link = (route, label, count, total, action) =>
`<a href="#${route}"><strong>${label}</strong><b>${count}/${total}</b>
      <progress aria-label="${label}" value="${count}" max="${total}"></progress>
      <small>${action} →</small></a>`;
return [
link(slug ? `series/${slug}/${stage}` : 'series', '全流程专题', complete, workflows.length,
slug ? `${seriesWorkflows[slug].shortName} · 阶段 ${pad(stage)}` : '选择专题'),
link('library/scrut', '车检模拟', gates.size, scrutGates.length, nextGate ? `第 ${nextGate} 关` : '复查六关'),
link(nextDay ? 'onboarding/'+nextDay : 'onboarding', '入队打卡', days.filter(Boolean).length, days.length,
nextDay ? `第 ${nextDay} 天` : '回顾路线'),
link('quiz', '裁判快问快答', answered, judgeQuestions.length, answered === judgeQuestions.length ? '回顾答题' : answered ? '继续答题' : '开始答题')
].join('');
}
window.addEventListener('storage', event => {
const panel = $('.prep-dashboard > div');
if (panel && [null, seriesProgressKey, scrutineeringKey, onboardingKey, quizKey].includes(event.key)) {
panel.innerHTML = prepLinks();
}
});
function renderArticles() {
const cats = ['全部', ...new Set(articles.map(a => a.category))];
const filtered = articles.filter(a => activeArticleCat === '全部' || a.category === activeArticleCat);
filtered.sort((a,b) => {
if (articleSort === '系统分类') return a.linkedChapter - b.linkedChapter || a.order - b.order;
if (articleSort === '零基础优先') return Number(b.level === '零基础') - Number(a.level === '零基础') || b.score - a.score || a.order - b.order;
return a.order - b.order;
});
return `<div class="wrap page-wrap">
    ${moduleBanner('cover-articles','READING ROOM','新手精读文章库', articles.length + ' 篇中文精读 · 从整车决策到测试答辩。星越少，入门越容易。', `<a class="btn-pill solid" href="#article/${articles.findIndex(a => a.order === 1)}">从推荐路线第一篇开始 →</a>`)}
    <div class="catalog-bar">
      <div class="switches" role="group" aria-label="文章排序">
        ${['推荐阅读顺序','零基础优先','系统分类'].map(label => `<button data-art-sort="${label}" aria-pressed="${articleSort === label}">${label}</button>`).join('')}
      </div>
      <span aria-live="polite">共 ${filtered.length} 篇</span>
    </div>
    <div class="filters art-cats">
      ${cats.map(c => `<button data-art-cat="${c}" aria-pressed="${activeArticleCat === c}">${c}</button>`).join('')}
    </div>
    <div class="article-grid">
      ${filtered.map(a => {
        const idx = articles.indexOf(a);
        return `<a class="article-card" href="#article/${idx}">
          <div class="ac-meta">
            <strong class="step">STEP ${pad(a.order)}</strong>
            <span class="badge">${a.level === '零基础' ? '★☆☆' : '★★☆'} ${a.level}</span>
            <span class="badge dashed">${a.category}</span>
            <span class="tabular">${icon('clock', 13)} ${a.readMin} 分钟</span>
          </div>
          <h3>${a.title}</h3>
          <p>${a.reason}</p>
          <div class="ac-foot">
            <span><strong>推荐 ${a.score}</strong> / 100 · ${chapterName(a.linkedChapter)}</span>
            <span>精读全文 →</span>
          </div>
        </a>`;
      }).join('')}
    </div>
  </div>`;
}
function citedText(text) {
return escapeText(text).replace(/\s*\[([12])\]/g, (_, n) =>
`<sup><button class="citation" data-jump="ref-${n}" aria-label="查看参考出处 ${n}">[${n}]</button></sup>`);
}
function updateReadingProgress() {
const bar = $('.reading-progress');
if (!bar) return;
const end = $('.article-page article').getBoundingClientRect().bottom + scrollY - innerHeight;
const fraction = Math.min(1, scrollY / Math.max(1, end));
bar.style.transform = `scaleX(${fraction})`;
bar.setAttribute('aria-valuenow', Math.round(fraction * 100));
}
function renderArticleDetail(idx) {
const a = articles[idx];
const prevIdx = articles.findIndex(x => x.order === (a.order === 1 ? articles.length : a.order - 1));
const nextIdx = articles.findIndex(x => x.order === (a.order % articles.length + 1));
const linkedTool = tools[a.linkedTool];
const extraSource = a.warnings.find(w => w.startsWith('附加参考出处：'));
return `<div class="wrap page-wrap article-page">
    ${pageHeader(
      a.stamp,
      `STEP ${pad(a.order)}　/　${a.category}　/　核验于 ${a.verifiedDate}`,
      a.title,
      a.subtitle,
      'articles', '精读文章库',
      `<button class="ghost-btn" data-act="copy-md" data-art="${idx}">${icon('copy', 15)} 复制为 Markdown</button>${starBtn('article/' + idx)}`
    )}

    <div class="meta-strip">
      <div><small>适用对象</small><strong>${a.audience}</strong></div>
      <div><small>阅读门槛与时长</small><strong>${a.level} · 约 ${a.readMin} 分钟</strong></div>
      <div><small>对应原书系统</small><strong><a href="#chapter/${a.linkedChapter}">${chapterMeta[a.linkedChapter - 1].stamp} · ${chapterName(a.linkedChapter)} →</a></strong></div>
    </div>

    <details class="article-toc">
      <summary>本页目录</summary>
      <div>
        <button data-jump="sec-summary">一句话结论与类比</button>
        ${a.takeaways.map((t,i) => `<button data-jump="point-${i}">${pad(i+1)}　${escapeText(t.heading)}</button>`).join('')}
        <button data-jump="sec-warn">新手高频踩坑与红线</button>
        <button data-jump="sec-links">延伸阅读与原书页码</button>
        <button data-jump="ref-1">参考原文出处</button>
      </div>
    </details>
    <div class="sticky-subnav">
      <div class="subnav-links">
        <button data-jump="sec-summary"><b>01</b>一句话结论</button>
        <button data-jump="sec-body"><b>02</b>核心干货</button>
        <button data-jump="sec-warn"><b>03</b>避坑红线</button>
        <button data-jump="sec-links"><b>04</b>延伸阅读</button>
      </div>
      <div class="subnav-right">
        <button class="ghost-btn" data-act="top">${icon('arrow-up', 14)} 顶部</button>
      </div>
      <div class="reading-progress" role="progressbar" aria-label="阅读进度" aria-valuenow="0"></div>
    </div>

    <div class="reader-layout">
      <article>
        <section class="doc-block reading-guide" id="sec-summary">
          <h2><em>01</em>一句话先说结论</h2>
          <div class="doc-lead">${citedText(a.summary)}</div>
          <div class="doc-analogy"><strong>大白话类比</strong>${citedText(a.analogy)}</div>
        </section>

        <section class="doc-block" id="sec-body">
          <h2><em>02</em>原文核心干货拆解</h2>
          ${a.takeaways.map((t, i) => `
            <div class="takeaway" id="point-${i}">
              <h3>${pad(i + 1)}. ${t.heading}</h3>
              <p>${citedText(t.body)}</p>
            </div>`).join('')}
        </section>

        <section class="doc-block" id="sec-warn">
          <div class="warning-box">
            <h2><em>03</em>${icon('alert-triangle',20)} 新手高频踩坑与红线</h2>
            <ul style="margin:0;padding-left:20px">
              ${a.warnings.filter(w => w !== extraSource).map(w => `<li>${citedText(w)}</li>`).join('')}
            </ul>
          </div>
        </section>

        <section class="doc-block" id="sec-links">
          <h2><em>04</em>延伸阅读与原书页码</h2>
          <div class="row-list">
            ${a.linkedPages.map(([id, name, p]) =>
              listRow(`chapter/${parseInt(id)}/${id}`, `${id} ${name}`, `《大学生方程式赛车设计》 · PDF 第 ${p} 页`, 'book-open')
            ).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;margin-top:26px;flex-wrap:wrap">
            <a class="ghost-btn" href="#article/${prevIdx}">${icon('arrow-left', 14)} 上一篇：${articles[prevIdx].title.slice(0, 14)}…</a>
            <a class="primary" href="#article/${nextIdx}">下一篇：${articles[nextIdx].title.slice(0, 14)}… ${icon('arrow-right', 14)}</a>
          </div>
        </section>
      </article>

      <aside>
        <div class="side-card">
          <h3>配套工程试算器</h3>
          ${listRow('calc/' + a.linkedTool, linkedTool[1], 'FSC 经验标尺 · CSV 导出', linkedTool[2])}
        </div>
        <div class="side-card references">
          <h3>参考原文出处</h3>
          <div class="source-cite">
            <strong id="ref-1" tabindex="-1">[1] ${a.sourceTitle}</strong><br>
            作者：${a.sourceAuthor}<br>
            核验日期：${a.verifiedDate}<br><br>
            <a class="primary" href="${a.sourceUrl}" target="_blank" rel="noopener noreferrer" style="width:100%;justify-content:center">查看英文原文 ${icon('arrow-up-right', 15)}</a>
            ${extraSource ? `<p id="ref-2" tabindex="-1">${escapeText(extraSource.split('：')[1]).replace(/https:\/\/[\w./-]+/, '<a href="$&" target="_blank" rel="noopener noreferrer">$&</a>')}</p>` : ''}
          </div>
        </div>
        <div class="side-card">
          <h3>本文标签</h3>
          <div class="vc-tags">
            ${a.tags.map(t => `<span class="badge">${t}</span>`).join('')}
          </div>
        </div>
      </aside>
    </div>
  </div>`;
}
const scrutGates = [
{
name: '机械逃生', title: '机械车检与 5 秒逃生',
notes: [
'头盔到前环与主环顶部连线的净空 ≥50 mm。全装备独立离车须少于 5 秒。',
'按实际坐姿系紧安全带，双手握住装好的方向盘。检查头盔与防滚架的安全包络。',
'每位车手都要练。解带、摘方向盘、从侧面离车，双脚落地才停表。'
],
draw: escapeDrawing
},
{
name: '称重倾斜', title: '称重与倾斜测试',
modes: ['45° 油液不泄漏', '60° 整车不侧翻'],
notes: [
'45° 预检油液泄漏。到 60° 仍须无泄漏，四轮始终接触台面。',
'先用四轮秤记录总重和各轮载荷。平台倾斜时，重力线仍竖直，越过下坡侧支点就会翻车。',
'按规定加满油液，由最高的车手系紧安全带。先查接头和通气口，再看高侧轮胎有没有离台。'
],
draw: tiltDrawing
},
{
name: '淋雨绝缘', title: '淋雨测试与绝缘监测',
notes: [
'仅电车。喷淋 120 秒，再观察 120 秒。绝缘监测器（IMD）不得触发，高压系统须保持激活。',
'IMD 响应值按最高系统电压设定，至少 500 Ω/V。以 400 V 为例，最低设定值为 200 kΩ。',
'核对高压箱体、插头和线束入口的 IP 防护。带电喷淋仅限受控车检现场。油车可确认本关不适用。'
],
draw: rainDrawing
},
{
name: '声浪上电', title: '声浪上限 / 高压上电与 TSAL',
modes: ['油车声浪', '电车绿灯', '电车红闪'],
notes: [
'油车怠速上限 103 dB(C)，规定测试转速范围上限 110 dB(C)。电车核对高压状态指示灯（TSAL）。',
'低压供电时，隔离及预充继电器均断开、车侧电压达标才亮绿灯。直流母线电容电压超限时红灯闪烁。',
'油车逐个排气口测，取最高读数。电车两灯独立判断，不能只凭绿灯确认可以接触高压部件。'
],
draw: powerDrawing
},
{
name: '四轮抱死', title: '急刹四轮抱死测试',
modes: ['前轮先抱死', '四轮同步'],
notes: [
'最终四轮均须抱死，赛车直线停稳。只有前轮拖印，或后轮先锁导致甩尾，都要复查。',
'对比同侧拖印长度，前轮先锁时前轮拖印更长。另查制动系统合理性装置（BSPD），重刹与驱动功率异常并存时应切断安全回路。',
'在指定测试区按裁判指令操作。对照四条胎印和轮速记录，确认没有偏航，再核对互锁测试结果。'
],
draw: brakeDrawing
},
{
name: '贴纸放行', title: '放行贴纸与动态赛项入场',
notes: [
'逐项核对车检记录、官方贴纸和复检要求。本站印章只记录模拟自查，不能作为入场凭证。',
'六盏灯对应上方六关。点击任一关可复查，取消勾选会立即撤销模拟通关印章。',
'车辆有改动就先找裁判确认是否需要复检。带齐车手装备，确认赛项和发车顺序再去排队。'
],
draw: stickerDrawing
}
];
const scrutineeringKey = 'fl_scrut_sim';
function readScrutineeringProgress() {
const done = new Set();
try {
const ids = JSON.parse(localStorage.getItem(scrutineeringKey));
if (Array.isArray(ids)) ids.forEach(id => {
if (Number.isInteger(id) && id >= 1 && id <= scrutGates.length) done.add(id);
});
} catch { /* 存储不可用或记录损坏时仍可在当前页面自查。 */ }
return done;
}
function mountScrutineering() {
const root = $('.scrut-sim');
const done = readScrutineeringProgress();
const total = scrutGates.length;
let current = scrutGates.findIndex((_, i) => !done.has(i + 1));
if (current < 0) current = total - 1;
let mode = 0;
root.innerHTML = `
    <div class="scrut-head">
      <h2>车检六关通关动画模拟</h2>
      <div><progress max="${total}" aria-label="车检自查进度"></progress>
        <strong role="status"></strong><button data-scrut-reset>重置自查</button>
      </div>
    </div>
    <div class="scrut-gates" role="group" aria-label="选择车检关卡">
      ${scrutGates.map((g, i) => `<button data-scrut-gate="${i+1}"><span>${pad(i+1)}</span>${g.name}<i aria-hidden="true"></i></button>`).join('')}
    </div>
    <div class="scrut-panel">
      <div class="scrut-tools"><h3 aria-live="polite"></h3><div class="scrut-modes" role="group" aria-label="切换演示工况"></div></div>
      <div class="scrut-workbench">
        <div class="scrut-figure"></div>
        <div class="scrut-side">
          <div class="scrut-notes"></div>
          <div class="scrut-actions"><label><input type="checkbox">本关已自查</label><button data-scrut-next></button></div>
        </div>
      </div>
    </div>
    <p class="scrut-ref">赛前自查示意 · 参考 FS Rules 2026 v1.1。流程、限值及放行资格以当季赛事规则和现场裁判为准。</p>`;
const tabs = [...root.querySelectorAll('[data-scrut-gate]')];
const modes = root.querySelector('.scrut-modes');
const check = root.querySelector('input');
const next = root.querySelector('[data-scrut-next]');
function progress() {
root.querySelector('progress').value = done.size;
root.querySelector('[role=status]').textContent = `${done.size} / ${total} ${done.size === total ? '已通关' : '已自查'}`;
tabs.forEach((tab, i) => {
const passed = done.has(i + 1);
tab.classList.toggle('passed', passed);
tab.querySelector('i').textContent = passed ? '✓' : '';
tab.setAttribute('aria-label', `${pad(i+1)} ${scrutGates[i].name} · ${passed ? '已自查' : '待自查'}`);
});
check.checked = done.has(current + 1);
}
function draw(previous = mode) {
const gate = scrutGates[current];
[...modes.children].forEach((b, i) => b.setAttribute('aria-pressed', i === mode));
root.querySelector('.scrut-figure').innerHTML = `<svg class="scrut-svg" viewBox="0 0 920 380" role="img"
      aria-label="${gate.title} ${gate.modes?.[mode] || ''}" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      ${gate.draw(mode, previous, done)}
    </svg>`;
}
function show(index) {
current = index;
mode = 0;
const gate = scrutGates[index];
tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
root.querySelector('h3').textContent = `${pad(index+1)}　${gate.title}`;
modes.innerHTML = (gate.modes || []).map((name,i) => `<button data-scrut-mode="${i}">${name}</button>`).join('');
const labels = ['规则红线', '工程逻辑', '现场自查'];
root.querySelector('.scrut-notes').innerHTML = gate.notes.map((note, i) =>
`<p><b>${labels[i]}</b>${note}</p>`).join('');
next.textContent = index === total - 1 ? '回顾首关 ↺' : '下一关 →';
progress();
draw(-1);
}
function save() {
try {
if (done.size) localStorage.setItem(scrutineeringKey, JSON.stringify([...done]));
else localStorage.removeItem(scrutineeringKey);
} catch { toast('本地存储不可用，本次修改仅在当前页面生效'); }
}
tabs.forEach((tab, i) => tab.onclick = () => show(i));
modes.onclick = e => {
const button = e.target.closest('button');
if (!button) return;
const previous = mode;
mode = Number(button.dataset.scrutMode);
draw(previous);
};
check.onchange = () => {
if (check.checked) done.add(current + 1);
else done.delete(current + 1);
save();
progress();
if (done.size === total && current !== total - 1) show(total - 1);
else if (current === total - 1) draw();
};
next.onclick = () => {
show((current + 1) % total);
root.querySelector('.scrut-gates').scrollIntoView({block:'nearest'});
};
root.querySelector('[data-scrut-reset]').onclick = () => {
done.clear();
save();
show(0);
};
show(current);
}
function escapeDrawing() {
return `
    <path class="s-faint" d="M42 312H876M54 325H855" stroke-width="3"/>
    <path class="s-blue" d="M70 242H145L292 62L345 276H525L585 157L699 226L840 264V279H76Z" fill="var(--surface)"/>
    <path class="s-blue" d="M165 273L292 62L303 269M585 157V270M303 269L407 214L490 271L585 157M92 224V156H57V172H138V156H92M808 276H873V288H791"/>
    <path d="M315 179L377 252L450 216L567 247M488 192L510 226M46 287H860" stroke-width="9"/>
    <path d="M354 187L407 231L460 209M374 197L420 206L495 201" class="s-blue" stroke-width="17"/>
    <path class="s-blue" fill="var(--surface)" d="M333 176A36 36 0 1 1 401 157L408 180L371 186Z"/>
    <path class="s-blue" d="M373 151H400L402 162H374Z" fill="currentColor"/>
    ${[182,711].map(x=>`<g transform="translate(${x} 252)">
      <circle r="60" fill="var(--surface)" stroke-width="10"/><circle r="39"/><circle r="12" class="s-blue"/>
      <path d="M0 -38V-12M36 -12L12 -4M23 31L8 11M-23 31L-8 11M-36 -12L-12 -4"/></g>`).join('')}
    <g class="s-red">
      <path stroke-dasharray="12 9" d="M145 242L292 62L585 157"/>
      <path d="M364 85L354 116M352 81L376 89M342 112L366 120M369 103L424 48H471" stroke-width="4"/>
      <text x="480" y="60">≥50 mm</text>
    </g>
    <g class="s-green">
      <path class="s-trace" pathLength="1" d="M446 172Q531 66 663 110"/>
      <path d="M642 86L668 112L633 124"/>
      <text x="688" y="122">&lt; 5 s</text>
    </g>
    <text x="50" y="64">安全包络</text>
    <text x="460" y="363" text-anchor="middle">全装备离车 · 双脚落地</text>`;
}
function tiltDrawing(mode, previous) {
const angle = mode ? 60 : 45;
return `
    <path class="s-faint" d="M58 342H860M196 355H630"/>
    <g transform="translate(240 342)" style="--angle:${angle}deg;--from:${previous < 0 ? 0 : previous ? 60 : 45}deg">
      <path class="s-blue" d="M0 0H168A168 168 0 0 0 ${mode ? '84 -145.49' : '118.79 -118.79'}Z" fill="currentColor" opacity=".12"/>
      <path class="s-blue" d="M168 0A168 168 0 0 0 ${mode ? '84 -145.49' : '118.79 -118.79'}"/>
      <g class="s-platform">
        <path stroke-width="12" d="M0 0H340"/>
        <path class="s-blue" d="M54 -34L121 -72H209L276 -34L220 -18H110ZM54 -34L118 -18M276 -34L212 -18M114 -71L137 -137Q165 -157 193 -137L216 -71" fill="var(--surface)"/>
        <path d="M133 -72L144 -111H186L197 -72M144 -93H186"/>
        ${[26,266].map(x=>`<rect x="${x}" y="-74" width="38" height="69" rx="9" fill="var(--ink)"/>`).join('')}
        <path d="M103 -56H227L209 -18H121Z" class="s-blue" fill="var(--surface)"/>
        <g transform="translate(165 -54)" class="s-red">
          <circle r="10" fill="currentColor"/>
          <g class="s-gravity"><path d="M0 0V129M-12 112L0 129L12 112" stroke-width="7"/></g>
        </g>
      </g>
      <circle r="12" fill="var(--surface)"/>
    </g>
    <text class="s-blue" x="427" y="315">${angle}°</text>
    <g transform="translate(552 0)">
      <text y="78" class="s-green">${mode ? '四轮保持接地' : '油液无泄漏'}</text>
      <path d="M0 106H304" class="s-faint"/>
      <path class="s-red" d="M12 145V188M3 178L12 188L21 178"/>
      <text x="48" y="181" class="s-red">重力竖直向下</text>
      <path d="M0 240H36M4 240V220H32V240" class="s-blue"/>
      <text x="48" y="245" class="s-blue">称重核对轮荷</text>
    </g>`;
}
function rainDrawing() {
return `
    <g class="s-blue">
      <path d="M64 60H469M88 60V76H445V60" stroke-width="9"/>
      <path class="s-rain" stroke-dasharray="12 22" d="${Array.from({length:12},(_,i)=>`M${88+i*32} 94l${(i-5.5)*7} 82`).join(' ')}"/>
      <rect x="108" y="193" width="321" height="116" rx="14" fill="var(--surface)"/>
      <rect x="119" y="204" width="299" height="94" rx="9"/>
      <path d="M429 226H454V275H429M108 233H84V269H108M84 251H48V313M25 313H71M34 325H62M43 337H53"/>
      <text x="268" y="265" text-anchor="middle">IP 防护</text>
    </g>
    <path stroke-dasharray="8 9" d="M454 251H532V177H598"/>
    <g transform="translate(722 196)">
      <path class="s-red" d="M-133 0A133 133 0 0 1 0 -133" stroke-width="19"/>
      <path class="s-green" d="M0 -133A133 133 0 0 1 133 0" stroke-width="19"/>
      <path d="M0 -157V-110M-112 -64L-94 -54M112 -64L94 -54"/>
      <path class="s-needle" d="M0 0L65 -82" stroke-width="9"/><circle r="11" fill="currentColor"/>
      <text y="57" text-anchor="middle">IMD 门槛</text>
      <text y="121" class="s-green" text-anchor="middle">≥500 Ω/V</text>
    </g>`;
}
function powerDrawing(mode) {
if (!mode) return `
    <path d="M45 204H90V154H293V225H90V204M292 174H400V207H292M112 154V225M269 154V225"/>
    <path d="M426 171Q447 190 426 210M449 145Q489 190 449 235M475 117Q536 190 475 263" class="s-blue s-trace" pathLength="1"/>
    <path class="s-blue" d="M398 222V290H540V222M398 273L411 290L398 307M540 273L527 290L540 307"/>
    <text x="468" y="347" text-anchor="middle" class="s-blue">0.5 m</text>
    <text x="184" y="111" text-anchor="middle">排气口</text>
    <path d="M548 190H609" stroke-width="22"/><circle cx="550" cy="190" r="24" fill="var(--ink)"/>
    <rect x="613" y="50" width="257" height="280" rx="22" fill="var(--surface)"/>
    <text x="742" y="113" text-anchor="middle">dB(C)</text>
    <path d="M636 140H846" class="s-faint"/>
    <g class="s-red" text-anchor="middle"><text x="742" y="207">怠速 ≤103</text><text x="742" y="280">测试 ≤110</text></g>`;
const red = mode === 2;
return `
    <g class="s-blue">
      <path d="M104 263V115H214M298 115H440V175M440 211V263H104"/>
      <path d="M77 173H131M91 196H117M104 155V209" stroke="var(--surface)" stroke-width="13"/>
      <path d="M104 155V173M77 173H131M91 196H117M104 196V209M414 175H466M414 211H466"/>
      <path d="M214 115L298 ${red ? 115 : 67}" stroke-width="9"/>
      <circle cx="214" cy="115" r="7"/><circle cx="298" cy="115" r="7"/>
      <text x="256" y="331" text-anchor="middle">${red ? '母线电容超阈值' : '继电器均断开'}</text>
    </g>
    <text x="263" y="205" text-anchor="middle">直流示意</text>
    <g class="${red ? 's-red' : 's-green'}" transform="translate(694 149)">
      <circle r="94" stroke-width="8"/><circle r="68" fill="currentColor" class="${red ? 's-flash' : 's-light'}"/>
      <text y="177" text-anchor="middle">${red ? '红闪 2–5 Hz' : '车侧 ≤60 V'}</text>
    </g>
    <text x="694" y="163" text-anchor="middle">TSAL</text>`;
}
function brakeDrawing(mode) {
return `
    <path d="M47 190H851" class="s-faint" stroke-dasharray="36 24"/>
    <g stroke-width="19" stroke-linecap="butt">
      ${[85,295].map(y=>`<path class="s-blue s-skid" pathLength="1" d="M${mode ? 90 : 180} ${y}H445"/>`).join('')}
      ${[118,262].map(y=>`<path class="s-red s-skid" pathLength="1" d="M355 ${y}H710"/>`).join('')}
    </g>
    <path class="s-blue" d="M382 121V260M445 85V295M710 118V262M823 110V270" stroke-width="12"/>
    <path d="M395 168L509 125H630L704 163L831 179V201L704 217L630 255H509L395 212Z" fill="var(--surface)"/>
    <path class="s-blue" d="M494 136V244M589 146Q693 190 589 234H550V146ZM710 118L761 190L710 262M823 190H878L856 169M878 190L856 211"/>
    <circle cx="585" cy="190" r="26" fill="var(--ink)"/>
    ${[[445,85],[445,295],[710,118],[710,262]].map(([x,y])=>`<rect x="${x-49}" y="${y-22}" width="98" height="44" rx="10" fill="var(--ink)"/>`).join('')}
    <text class="s-blue" x="63" y="52">${mode ? '后轮同步' : '后轮稍后'}</text>
    <text class="s-red" x="63" y="245">${mode ? '前轮同步' : '前轮先锁'}</text>
    <text x="773" y="54" text-anchor="middle">直线停稳</text>
    <text x="671" y="358" text-anchor="middle" class="s-green">另查 BSPD 互锁</text>`;
}
function stickerDrawing(mode, previous, done) {
const passed = done.size === scrutGates.length;
return `
    <g class="${passed ? 's-green s-stamp' : 's-blue'}">
      <rect x="54" y="41" width="812" height="298" rx="22" stroke-width="8" fill="var(--surface)"/>
      <path d="M78 132H842M78 244H842" stroke-dasharray="14 10" stroke-width="3"/>
      <text x="460" y="103" text-anchor="middle">模拟车检 · ${done.size} / 6</text>
      <text x="460" y="207" text-anchor="middle" class="s-verdict">${passed ? 'SCRUTINEERING PASSED ✓' : '待完成全部自查'}</text>
    </g>
    ${scrutGates.map((g, i) => `<g class="${done.has(i+1) ? 's-green' : 's-faint'}" transform="translate(${150+i*124} 290)">
      <circle r="28"/>${done.has(i+1) ? '<path d="M-14 0L-4 10L15 -12" stroke-width="8"/>' : '<path d="M-11 0H11"/>'}</g>`).join('')}`;
}
const techPass = '<span class="tech-pass">TECH PASS ✓</span>';
function pitWall(compact = false) {
const counts = guides.map((_, i) => progressOf(i + 1));
const total = counts.reduce((sum, n) => sum + n, 0);
const led = n => `<i class="pit-led ${n === 3 ? 'passed' : n ? 'active' : ''}"></i>`;
if (compact) return `<a class="pit-mini" href="#library">备赛进度 ${counts.map(led).join('')} <b>${total} / 30</b></a>`;
return `<section class="pit-wall">
    <div class="pit-heading"><h2>整车备赛进度灯 <small>PIT-WALL READINESS</small></h2>
      <span>${total} / 30 项设计任务　${counts.filter(n => n === 3).length} / 10 卷</span>
    </div>
    <div class="pit-volumes">${counts.map((n,i) => `
      <a href="#chapter/${i+1}" title="${guides[i][0]} · ${n}/3">
        VOL.${pad(i+1)}${led(n)}${n === 3 ? techPass : n + ' / 3'}
      </a>`).join('')}</div>
  </section>`;
}
function renderLibrary() {
return `<div class="wrap page-wrap">
    ${pageHeader(
      '原书·十卷',
      `DESIGN MONOGRAPH · 10 VOLUMES · ${toc.length} SECTIONS`,
      '原书与 10 大设计专题',
      '对应桌面《大学生方程式赛车设计》（367 页扫描版）完整结构。由于扫描版无法全文检索，每卷额外补充了「必懂 3 个问题 + 白话名词词典 + 自检任务」。',
      'home', '首页', '<a class="ghost-btn" href="#quiz">裁判快问快答 →</a>'
    )}
    ${pitWall()}
    <section class="scrut-sim" aria-label="车检六关通关动画模拟"></section>
    <div class="grid-2">
      ${guides.map(([name, en, d], i) => {
        const meta = chapterMeta[i];
        const done = progressOf(i + 1);
        return `<div class="panel-row">${listRow('chapter/' + (i + 1), `${meta.stamp} · ${name}${done === 3 ? techPass : done ? `（${done}/3）` : ''}`, `${en.toUpperCase()} · ${d}`, marks[i])}</div>`;
      }).join('')}
    </div>
  </div>`;
}
function renderSectionRow([id, name, p]) {
return `<div class="toc ${id.split('.').length === 2 ? 'parent' : ''}"><span>${id}</span><b>${name}</b>${pdfLink(p)}${starBtn('chapter/' + parseInt(id) + '/' + id)}</div>`;
}
function renderChapter(n, selectedId = '') {
const [name, en, d, , ...tasks] = guides[n - 1];
const meta = chapterMeta[n - 1];
const relArts = articles.map((a, i) => [a, i]).filter(([a]) => a.linkedChapter === n);
const relTools = tools.map((t, i) => [t[0], i]).filter(([c]) => c === (n === 10 ? 3 : n));
const relVids = videos.filter(v => v.chapter === n);
const secs = chapterContents(n);
const done = progressOf(n);
return `<div class="wrap page-wrap">
    <div class="dark-banner volume-banner" style="--garage:var(--img-vol-${pad(n)})">
      <div>
        <a class="crumb" href="#library">${icon('arrow-left', 14)} 返回全部 10 卷专题</a>
        <div class="banner-pills">
          <span class="bpill accent">${meta.stamp}</span>
          <span class="bpill">CHAPTER ${pad(n)}</span>
          <select class="sibling-select" id="chapterSwitcher" aria-label="切换其他系统专题">
            ${guides.map(([gn], i) => `<option value="${i + 1}" ${i + 1 === n ? 'selected' : ''}>切换：${chapterMeta[i].stamp} · ${gn}</option>`).join('')}
          </select>
        </div>
        <h1>${name}</h1>
        <p>${d}</p>
        <div class="banner-ctas">
          <button class="btn-pill solid" data-jump="ch-glossary">白话词典 ↓</button>
          <button class="btn-pill" data-jump="ch-contents">原书目录 (${secs.length}) ↓</button>
          ${starBtn('chapter/' + n)}
        </div>
      </div>
      <div class="volume-panel">
        <span class="volume-mark" aria-hidden="true">VOL.${pad(n)}</span>
        ${n <= 4 ? `<div class="blueprint p${n-1}" aria-hidden="true" style="background-image:var(--img-parts)"></div>` :
          `<div class="telemetry">
            <div><strong>原书 ${secs.length} 节</strong><span>设计自检 <b id="volumeDone">${done} / 3</b></span></div>
            <progress aria-label="本卷设计自检" max="3" value="${done}"></progress>
            <div>
              ${relArts.length ? `<a href="#article/${relArts[0][1]}">推荐精读 ${icon('arrow-right',14)}</a>` : `<button data-jump="ch-contents">本卷目录 ↓</button>`}
              <a href="#watch/${relVids[0].id}">本卷视频 #01 ${icon('play',14)}</a>
            </div>
          </div>`}
      </div>
    </div>

    <div class="kpi-strip tabular">
      <div><small>原书小节数</small><b>${secs.length} 节</b></div>
      <div><small>配套精读文章</small><b>${relArts.length} 篇</b></div>
      <div><small>关联计算器</small><b>${relTools.length} 个</b></div>
      <div><small>设计自检进度</small><b id="progressTop">${done} / 3</b></div>
    </div>

    <div class="sticky-subnav">
      <div class="subnav-links">
        <button data-jump="ch-glossary"><b>01</b>必懂问题与词典</button>
        <button data-jump="ch-tasks"><b>02</b>设计任务 <span id="taskCount">(${done}/3)</span></button>
        <button data-jump="ch-contents"><b>03</b>原书目录跳转</button>
        <button data-jump="ch-practice"><b>04</b>配套练习</button>
      </div>
      <div class="subnav-right">
        <button class="ghost-btn" data-act="top">${icon('arrow-up', 14)} 顶部</button>
      </div>
    </div>

    <div class="reader-layout">
      <article>
        ${selectedId ? `<section class="doc-block"><h2><em>定位</em>当前跳转小节</h2>${renderSectionRow(refSection(selectedId))}</section>` : ''}

        <section class="doc-block" id="ch-glossary">
          <h2><em>01</em>本章必懂 3 个问题 & 白话名词词典</h2>
          <ol class="q-list">
            ${meta.questions.map(q => `<li>${q}</li>`).join('')}
          </ol>
          <div class="glossary-grid">
            ${meta.glossary.map(([term, def]) => `<div class="gloss-item"><strong>${term}</strong><span>${def}</span></div>`).join('')}
          </div>
        </section>

        <section class="doc-block" id="ch-tasks">
          <h2><em>02</em>设计检查任务</h2>
          ${tasks.map(([r, h, p]) => `
            <div class="task">
              <h3><label class="done"><input type="checkbox" data-done="${r}" ${reviews[r]?.done ? 'checked' : ''}>${h}</label></h3>
              <p>${p}</p>
              <div class="source"><span>${r} · ${refSection(r)[1]}</span>${pdfLink(refSection(r)[2])}</div>
              <details>
                <summary>${reviews[r]?.note ? '查看记录' : '添加记录'}</summary>
                <textarea maxlength="2000" rows="3" data-note="${r}" aria-label="任务记录" placeholder="记录方案、实测数据和下一步要验证的问题"></textarea>
              </details>
            </div>`).join('')}
        </section>

        <section class="doc-block" id="ch-contents">
          <h2><em>03</em>原书目录（共 ${secs.length} 节）</h2>
          ${secs.map(renderSectionRow).join('')}
          <div style="margin-top:24px;display:flex;justify-content:flex-end">
            <a class="primary" href="#chapter/${n % 10 + 1}">下一卷：${chapterMeta[n % 10].stamp} · ${chapterName(n % 10 + 1)} ${icon('arrow-right', 14)}</a>
          </div>
        </section>
      </article>

      <aside id="ch-practice">
        <div class="review-bar">
          <strong id="progress">${done} / 3 已完成</strong>
          <button id="exportReview">${icon('download', 14)} 导出记录</button>
        </div>

        ${relArts.length ? `<div class="side-card"><h3>相关精读文章</h3><div class="row-list">${relArts.map(([a, i]) => listRow('article/' + i, a.title, `${a.level} · ${a.readMin} 分钟`, 'file-text')).join('')}</div></div>` : ''}

        ${relTools.length ? `<div class="side-card"><h3>相关工程计算</h3><div class="row-list">${relTools.map(([, i]) => listRow('calc/' + i, tools[i][1], '含 FSC 经验标尺', tools[i][2])).join('')}</div></div>` : ''}

        ${relVids.length ? `<div class="side-card"><h3>本卷精选视频</h3><div class="row-list">${relVids.map(v => listRow('watch/' + v.id, escapeText(v.title), v.tags.join(' / '), 'circle-play')).join('')}</div></div>` : ''}

        <div class="note">
          导读依据《大学生方程式赛车设计》整理。PDF 页码从文件首页计数，正文印刷页码需减 16。勾选和记录仅保存在本机浏览器。
          <div style="margin-top:10px"><button data-act="bind">${icon('folder-open', 14)} ${book ? '更换本地原书 PDF' : '关联本地原书 PDF'}</button></div>
        </div>
      </aside>
    </div>
  </div>`;
}
function attachChapterReview(n) {
const sw = $('#chapterSwitcher');
if (sw) sw.onchange = () => { location.hash = 'chapter/' + sw.value; };
for (const area of $$('textarea[data-note]')) {
const id = area.dataset.note;
area.value = reviews[id]?.note || '';
area.oninput = () => {
(reviews[id] ??= {}).note = area.value;
area.previousElementSibling.textContent = area.value ? '查看记录' : '添加记录';
storeSet('reviews', reviews);
};
}
for (const box of $$('[data-done]')) {
box.onchange = () => {
(reviews[box.dataset.done] ??= {}).done = box.checked;
storeSet('reviews', reviews);
const d = progressOf(n);
if ($('#progress')) $('#progress').textContent = d + ' / 3 已完成';
if ($('#progressTop')) $('#progressTop').textContent = d + ' / 3';
$('#taskCount').textContent = `(${d}/3)`;
if ($('#volumeDone')) {
$('#volumeDone').textContent = d + ' / 3';
$('.telemetry progress').value = d;
}
};
}
const exp = $('#exportReview');
if (exp) exp.onclick = exportAllReviews;
}
function exportAllReviews() {
const body = guides.map(([name, , , , ...tasks], i) => {
const list = tasks.map(([id, title, tip]) => {
const r = reviews[id];
return `[${r?.done ? '✓' : ' '}] ${title}　${id} · PDF 第 ${refSection(id)[2]} 页\n${tip}\n记录：${r?.note || '待补充'}`;
});
return `${pad(i + 1)}　${chapterMeta[i].stamp} ${name}（${progressOf(i + 1)}/3）\n${list.join('\n\n')}`;
});
const a = document.createElement('a');
a.href = URL.createObjectURL(new Blob(['\ufeff方程式工坊　设计检查记录\n\n' + body.join('\n\n\n')], { type: 'text/plain;charset=utf-8' }));
a.download = '方程式工坊-设计检查记录.txt';
a.click();
setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const calcDrafts = {};
function renderTools() {
return `<div class="wrap page-wrap">
    ${moduleBanner('cover-tools','ENGINEERING TOOLS','工程计算与权衡看板','9 个离线试算器 · 2 张交互曲线，拖动滑块比较设计方案。')}
    ${renderChartsSection()}
    ${secHead('参数试算', 'PARAMETRIC CALCULATORS', '全部 9 个离线工程计算器', '修改参数实时出数，支持导出 UTF-8 CSV 归档进车队设计报告。')}
    <div class="grid-2">
      ${tools.map((_, i) => toolRow(i)).join('')}
    </div>
  </div>`;
}
function renderCalculator(i) {
const [n, name, , id, fields, formula, desc] = tools[i];
return `<div class="wrap page-wrap">
    ${pageHeader(
      `算筹·${pad(i + 1)}`,
      `ENGINEERING CALCULATOR　/　${chapterMeta[n - 1].stamp}`,
      name,
      '支持直接键入数值或拖动滑块实时试算。输入限值仅用于防误填，不代表规则极限。',
      'tools', '工程计算台',
      starBtn('calc/' + i)
    )}

    <div class="calc-grid">
      <form class="calc-panel" id="calcInputs">
        <div class="calc-sub"><span>输入参数</span><button type="reset">${icon('rotate-ccw', 14)} 恢复示例</button></div>
        ${fields.map(([label, u, val, min, max, step, smin, smax], j) => `
          <div class="calc-field">
            <div class="calc-field-top">
              <label for="ci-${j}">${label}</label>
              <b><input id="ci-${j}" data-idx="${j}" aria-label="${label}" type="number" required step="any" min="${min}" max="${max}" value="${val}"><span>${u}</span></b>
            </div>
            <input type="range" data-range="${j}" min="${smin}" max="${smax}" step="${step}" value="${Math.min(smax, Math.max(smin, val))}" aria-label="${label}滑块">
          </div>`).join('')}
        ${calcVisuals.card(i)}
      </form>

      <div class="calc-panel">
        <div class="calc-sub"><span>计算结果与经验标尺</span><button data-act="download">${icon('download', 14)} 导出 CSV</button></div>
        <div id="results" aria-live="polite"></div>
        <div id="benchmarkBox"></div>
        <code class="formula">${formula}</code>
        <p style="font-size:13px;color:var(--muted);line-height:1.7">${desc}</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="panel-row">${listRow('chapter/' + n + '/' + id, '查阅原书 · ' + refSection(id)[1], `${chapterName(n)} · PDF 第 ${refSection(id)[2]} 页`, 'book-open')}</div>
      <div class="panel-row">${listRow('tools', '返回全部计算器与权衡图', '查看轮胎载荷敏感性与空套速度曲线', 'sliders')}</div>
    </div>
    <div class="note">工具仅供概念设计与教学估算，实车设计必须按当季规则完成工程复核与试验验证。</div>
  </div>`;
}
function runCalc() {
const form = $('#calcInputs');
if (!form) return;
const [, , , , fields, formula, desc, run, bench] = tools[currentCalc];
const inputs = $$('#calcInputs input[type="number"]');
const values = inputs.map(el => el.valueAsNumber);
calcDrafts[currentCalc] = inputs.map(el => el.value);
const bad = inputs.findIndex(el => !el.validity.valid || !Number.isFinite(el.valueAsNumber));
inputs.forEach((el, j) => el.setAttribute('aria-invalid', bad === j));
latestCsv = null;
let rows;
try {
if (bad >= 0) {
const [nm, u, , min, max] = fields[bad];
throw Error(`请填写${nm}，允许范围 ${min} 至 ${max} ${u}。`);
}
rows = run(...values);
const fmt = x => x !== 0 && Math.abs(x) < 0.01 ? x.toPrecision(3) : Number(x.toFixed(3)).toLocaleString('zh-CN');
$('#results').innerHTML = rows.map(([nm, x, u]) => `<div class="res-row"><span>${nm}</span><b>${fmt(x)} <small>${u}</small></b></div>`).join('');
if (bench) {
const bm = bench(rows, values);
const badgeCls = bm.zone === 'ok' ? 'ok' : (bm.zone === 'low' ? 'warn' : 'accent');
$('#benchmarkBox').innerHTML = `
        <div class="benchmark">
          <div class="bm-head">
            <span class="badge ${badgeCls}">${bm.label}</span>
            <span style="color:var(--muted);font-family:var(--mono);font-size:11.5px">${bm.rangeText}</span>
          </div>
          <div class="bm-track"><div class="bm-fill ${bm.zone}" style="width:${bm.percent.toFixed(1)}%"></div></div>
          <div class="bm-advice">${bm.advice}</div>
        </div>`;
}
latestCsv = [['项目', '数值', '单位'], ...fields.map(([nm, u], j) => [nm, values[j], u]), ...rows, ['公式', formula], ['假设', desc]];
} catch (e) {
$('#results').innerHTML = `<p class="error">${e.message}</p>`;
if ($('#benchmarkBox')) $('#benchmarkBox').innerHTML = '';
}
calcVisuals.update(currentCalc, values, rows, bad < 0);
const dl = $('[data-act="download"]');
if (dl) dl.disabled = !latestCsv;
}
function attachCalcEvents() {
const form = $('#calcInputs');
if (!form) return;
if (calcDrafts[currentCalc]) {
$$('#calcInputs input[type="number"]').forEach((el, j) => {
el.value = calcDrafts[currentCalc][j];
const rng = form.querySelector(`[data-range="${j}"]`);
if (rng) rng.value = Math.min(Number(rng.max), Math.max(Number(rng.min), Number(el.value)));
});
}
form.oninput = e => {
const t = e.target;
if (t.dataset.range !== undefined) {
const num = form.querySelector(`[data-idx="${t.dataset.range}"]`);
if (num) num.value = t.value;
} else if (t.dataset.idx !== undefined) {
const rng = form.querySelector(`[data-range="${t.dataset.idx}"]`);
if (rng && Number.isFinite(t.valueAsNumber)) {
rng.value = Math.min(Number(rng.max), Math.max(Number(rng.min), t.valueAsNumber));
}
}
runCalc();
};
form.onreset = () => setTimeout(runCalc, 0);
form.onsubmit = e => e.preventDefault();
runCalc();
}
function downloadCsv() {
if (!latestCsv) return;
const csv = latestCsv.map(r => r.map(x => '"' + String(x).replaceAll('"', '""') + '"').join(',')).join('\r\n');
const a = document.createElement('a');
a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
a.download = '方程式工坊-' + tools[currentCalc][1] + '.csv';
a.click();
setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const tiers = ['S级·必看', 'A级·推荐', 'B级·拓展'];
const scoreAxes = [['density','干货密度',40], ['beginner','新手友好度',25], ['practice','工程实操性',20], ['community','社区认可度',15]];
const videoSystems = guides.map(g => g[0]);
function videoButtons(key, label, values, counts) {
return `<div class="${key === 'view' ? 'switches' : 'filters'} filter-${key}" role="group" aria-label="${label}">
    ${key === 'view' ? '' : `<strong>${label}</strong>`}
    ${values.map((value,i) => {
      const text = key === 'tier' && i ? value[0] + '<span>级</span>' : value;
      const name = counts ? `${value} ${counts[i]} 条` : value;
      return `<button data-filter="${key}" value="${value}" aria-label="${name}" aria-pressed="${videoFilter[key] === value}">${text}${counts ? ` <b>${counts[i]}</b>` : ''}</button>`;
    }).join('')}
  </div>`;
}
function videoStats(v) {
return `<div class="video-meta">
    <span>UP · ${escapeText(v.uploader)}</span><span>${v.durationText}</span>
    <span>${v.views.toLocaleString('zh-CN')} 播放</span>
    <span>${v.favorites.toLocaleString('zh-CN')} 收藏</span><span>收藏率 ${(v.favRate * 100).toFixed(2)}%</span>
  </div>`;
}
function videoSummary(v, grouped = false) {
return `<div class="vc-top">
    <span class="rank-stamp">${grouped ? '卷内 ' : ''}#${pad(grouped ? v.chapterRank : v.overallRank)}</span>
    <b class="tier">${v.tier}</b>
    <span class="badge ok">已核验</span>
    <strong class="total-score">${v.qualityScore}<small> / 100</small></strong>
  </div>`;
}
function videoNote(v) {
return `<blockquote class="vc-note"><strong>实测点评</strong>${v.editorNote}</blockquote>`;
}
function videoActions(v) {
return `<div class="vc-foot">
    <a href="#watch/${v.id}">评分与原书小节 ${icon('arrow-right',14)}</a>
    <a href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">B 站原帖 ${icon('arrow-up-right',14)}</a>
    ${starBtn('watch/' + v.id)}
  </div>`;
}
function podium() {
return `<div class="podium" aria-label="编辑部总榜前三名">
    ${videos.slice(0,3).map((v,i) => `<article class="video-card podium-card" data-bv="${v.bv}">
      <div class="vc-top">
        <strong class="honor">${['状元','榜眼','探花'][i]} · <b>#${pad(v.overallRank)}</b></strong>
        <span class="total-score">${v.qualityScore}<small> / 100</small></span>
      </div>
      <h3><a href="#watch/${v.id}">${escapeText(v.title)}</a></h3>
      <div class="video-meta"><span>UP · ${escapeText(v.uploader)}</span><span>${v.durationText}</span><span>收藏率 ${(v.favRate*100).toFixed(2)}%</span></div>
      ${videoNote(v)}
      ${videoActions(v)}
    </article>`).join('')}
  </div>`;
}
function videoCard(v, grouped) {
const stage = videoToSeriesStage[v.bv];
return `<article class="video-card" data-bv="${v.bv}">
    ${videoSummary(v, grouped)}
    ${stage ? `<a class="series-badge" href="#series/${stage.slug}/${stage.id}">全流程 · 阶段 ${stage.code} ↗</a>` : ''}
    ${videoExplainers[v.bv] ? `<a class="diagram-badge" href="#watch/${v.id}">互动动画图解 ↗</a>` : ''}
    <h3><a href="#watch/${v.id}">${escapeText(v.title)}</a></h3>
    ${videoStats(v)}
    <div class="vc-tags"><span class="badge">${v.level}</span><span class="badge">${chapterName(v.chapter)}</span>
      ${v.tags.slice(0,2).map(t => `<span class="badge dashed">${t}</span>`).join('')}
    </div>
    ${videoNote(v)}
    ${videoActions(v)}
  </article>`;
}
function videoMatches(v, query) {
const synonyms = {刹车:'制动', 悬挂:'悬架', 空动:'空气动力学', 重心:'质心', 头枕:'座舱'};
const text = [v.title,v.bv,v.aid ? 'av'+v.aid : '',v.uploader,...v.tags,v.editorNote,chapterName(v.chapter)].join(' ').toLowerCase();
return query.trim().toLowerCase().split(/\s+/).every(q =>
text.includes(q) || text.includes(q.replace(/刹车|悬挂|空动|重心|头枕/g, word => synonyms[word])));
}
function videoBoard(query = '') {
const {view, system, level, tier} = videoFilter;
const grouped = view === '按系统分组';
const pool = videos.filter(v => videoMatches(v, query) && (level === '全部' || level === v.level) && (tier === '全部' || tier === v.tier));
const counts = [pool.length, ...videoSystems.map((_,i) => pool.filter(v => v.chapter === i+1).length)];
const shown = pool.filter(v => system === '全部' || chapterName(v.chapter) === system);
const featured = !grouped && shown.length === videos.length;
const remaining = featured ? shown.slice(3) : shown;
const groups = grouped ? videoSystems : tiers;
return `<div class="catalog-bar video-toolbar">
      ${videoButtons('view','展示方式',['阶梯总榜','按系统分组'])}
      <div class="video-filters">
        ${videoButtons('level','门槛',['全部','零基础','低门槛','进阶'])}
        ${videoButtons('tier','梯队',['全部', ...tiers])}
      </div>
      <span aria-live="polite">已选 ${shown.length} / ${videos.length} 条</span>
      <button data-act="clear-video">清除筛选</button>
    </div>
    ${videoButtons('system','系统',['全部', ...videoSystems],counts)}
    ${featured ? podium() : ''}
    ${shown.length ? groups.map((name, i) => {
      const rows = remaining.filter(v => (grouped ? chapterName(v.chapter) : v.tier) === name);
      if (!rows.length) return '';
      return `<section class="rank-group">
        <h2><em>${grouped ? chapterMeta[i].stamp : ['84–100','72–83','0–71'][i]}</em>${name}<small>${rows.length} 条</small></h2>
        <div class="video-grid">${rows.map(v => videoCard(v, grouped)).join('')}</div>
      </section>`;
    }).join('') : `<div class="empty">没有符合这组条件的视频。<button data-act="clear-video">清除筛选</button></div>`}`;
}
function renderVideos() {
return `<div class="wrap page-wrap">
    <div class="dark-banner video-banner" style="--garage:var(--img-cover-videos)">
      <div>
        <a class="crumb" href="#home">${icon('arrow-left',14)} 返回首页</a>
        <div class="banner-pills">
          <span class="bpill accent">视频课堂</span><span class="bpill">${videos.length} 条已核验</span>
          <span class="bpill">${topVideos.length} 条 S 级必看</span>
        </div>
        <h1>车队实操与技术视频</h1>
        <p>按系统找课，或从总榜第一课开始。评分依据 B 站标题、简介、分集和互动数据，未逐条完整观影。播放需联网。</p>
      </div>
      <div class="collage" aria-hidden="true">
        ${[0,1,2,3].map(i => `<div class="collage-cell c${i}" style="background-image:var(--img-lessons)"></div>`).join('')}
      </div>
    </div>
    <div class="videos-hub-bar">
      <span><a href="#series"><span>8 大专题 · </span>车架${seriesWorkflows.chassis.videos.length} / 空动11 / 悬架14 / 电车15 / 制动9 / 加工12 / 测试${seriesWorkflows.testing.videos.length} / 动力6</a></span>
      <a href="#import">＋ 导入视频</a>
    </div>
    ${importStrip()}
    <div class="video-search"><input type="search" id="videoQuery" aria-label="搜索视频" placeholder="搜标题、BV号、av号、UP主、车队或标签（如 莞翎 / CATIA / av41331573）"><button data-act="clear-query">清空</button></div>
    <div id="videoBoard">${videoBoard()}</div>
  </div>`;
}
function relatedVideos(v) {
return videos.filter(x => x !== v).map(x => {
let score = 0;
const reasons = [];
function add(points, reason) { score += points; reasons.push(reason); }
if (videoExplainers[v.bv]?.series.some(e=>e.bv===x.bv) || videoExplainers[x.bv]?.series.some(e=>e.bv===v.bv)) add(25,'同系列');
else if (v.uploader === x.uploader) add(25,'同 UP 主');
if (x.chapter === v.chapter) add(40,'同系统·'+chapterName(v.chapter));
for (const tag of x.tags) if (v.tags.includes(tag)) add(18,'共享标签·'+tag);
if ((v.level==='零基础' && x.level!=='零基础') || (v.level==='低门槛' && x.level==='进阶')) add(8,'进阶衔接');
if (videoExplainers[x.bv]) add(10,'互动图解');
return {x, score, reasons};
}).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,4);
}
function renderPowertrainLesson(bv) {
const v = seriesWorkflows.powertrain.videos.find(item=>item.bv===bv);
const stage = videoToSeriesStage[bv];
return `<div class="wrap page-wrap watch-page">
    ${pageHeader('系列补充课','POWERTRAIN / '+stage.code,escapeText(v.title),`UP ${escapeText(v.uploader)} · ${v.durationText} · ${bv}`,'series/powertrain/'+stage.id,'返回动力与冷却')}
    <div class="series-jump-banner">${watchStageLink(stage)}</div>
    ${watchMiniDiagram(bv)}
    <div class="watch-actions"><a class="primary" href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">前往 B 站观看 ↗</a></div></div>`;
}
function renderPreloadLesson() {
const v = preloadVideo;
return `<div class="wrap page-wrap watch-page">
    ${pageHeader('系列补充课','OPTIMUM G / 04',v.title,`UP ${v.uploader} · ${v.durationText} · ${v.bv}`,'series/braking/5','返回差速器阶段')}
    <div class="series-jump-banner"><span>观察预载变化对弯中轮速差和出弯牵引力的影响。</span>
      <a href="#series/braking/5">进入阶段 05 →</a></div>
    ${watchMiniDiagram(v.bv)}
    <div class="watch-actions"><a class="primary" href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">前往 B 站观看 ↗</a>
      <a href="#chapter/7/7.3.3">原书 7.3.3 · 摩擦片式限滑差速器</a></div></div>`;
}
function watchStageLink(stage) {
const wf = seriesWorkflows[stage.slug];
return `<span>已整合进《${wf.title} · ${wf.stages.length} 阶段交互动画专题》 · 当前对应阶段 ${stage.code} · ${stage.title}</span>
    <a href="#series/${stage.slug}/${stage.id}">进入阶段 ${stage.code} →</a>`;
}
function watchMiniDiagram(bv) {
const stages = stagesByVideo[bv];
if (!stages) return '';
const first = stages[0];
return `<section class="watch-mini-diagram" data-bv="${bv}" data-slug="${first.slug}">
    ${stages.length > 1 ? `<div class="stage-submodes mini-switch" role="group" aria-label="切换专题图解">
      ${stages.map(s=>`<button data-mini-series="${s.slug}" aria-pressed="${s===first}">${seriesWorkflows[s.slug].shortName}</button>`).join('')}
    </div>` : ''}
    <div class="mini-stage">${miniStage(first)}</div>
    <p class="ex-note"><strong>编绘说明　</strong>图解依据公开标题、合集结构、FSCC / FS Rules 与原书提炼，未逐帧听写原视频音频。尺寸与验收要求以当季官方规则为准。</p>
  </section>`;
}
function miniStage(s) {
const wf = seriesWorkflows[s.slug];
const calc = s.calcIds?.[0];
const [key,label] = s.bookRefs[0];
const ref = calc === 'tools' ? '<a href="#tools">工具 · 轮胎曲线</a>' :
calc != null ? `<a href="#calc/${calc}">计算器 · ${tools[calc][1]}</a>` :
`<a href="#chapter/${key}">原书 ${key.split('/')[1]} · ${label}</a>`;
return `<h2 aria-live="polite">10 秒看懂核心机理 <small>· 对应${wf.shortName}阶段 ${s.code}「${s.title}」</small></h2>
    <div class="mini-art">${stageDiagram(wf,s.id-1,0,'mini-mode')}</div>
    <div class="mini-summary">
      ${[['red','红线'],['blue','逻辑'],['green','类比']].map(([key,name])=>
        `<p><b>${name}</b>${key === 'green' ? s.cards[key] : s.cards[key].replace(/。.*$/, '。')}</p>`).join('')}
      <div class="mini-links"><a href="#series/${s.slug}/${s.id}">打开完整全流程专题 →</a>${ref}</div>
    </div>`;
}
function mountMiniDiagrams(signal, reduced) {
const root = $('.watch-mini-diagram');
if (root.matches('.mach-preview') && !root.querySelector('.overview')) toggleSheet(root.querySelector('.sheet-toggle'));
if (reduced) root.getAnimations({subtree:true}).forEach(a=>a.cancel());
root.addEventListener('click', e=>{
const b = e.target.closest('button');
if (!b) return;
if (b.matches('.sheet-toggle')) return toggleSheet(b);
const {miniSeries,miniMode} = b.dataset;
if (miniSeries) {
const s = stagesByVideo[root.dataset.bv].find(stage=>stage.slug === miniSeries);
root.dataset.slug = s.slug;
root.querySelectorAll('[data-mini-series]').forEach(el=>el.setAttribute('aria-pressed', el===b));
$('.series-jump-banner').innerHTML = watchStageLink(s);
replaceDiagram(root.querySelector('.mini-stage'), miniStage(s), false, reduced);
} else if (miniMode != null) {
const art = root.querySelector('.mini-art');
const index = Number(art.querySelector('.workflow-svg').dataset.workflowStage) - 1;
replaceDiagram(art, stageDiagram(seriesWorkflows[root.dataset.slug],index,+miniMode,'mini-mode'), true, reduced);
art.querySelector('[aria-pressed=true][data-mini-mode]').focus({preventScroll:true});
}
}, {signal});
}
function renderWatch(i) {
const v = videoById.get(i);
const stage = videoToSeriesStage[v.bv];
const reading = articles.filter(a => a.linkedChapter === v.chapter);
const related = relatedVideos(v);
const [id, section, page] = refSection(v.sectionId);
return `<div class="wrap page-wrap watch-page">
    ${pageHeader('视频·详情', `BILIBILI　/　${v.bv}　/　${chapterMeta[v.chapter-1].stamp}`,
      escapeText(v.title), `${chapterName(v.chapter)} · 卷内第 ${v.chapterRank} 名 · 发布于 ${v.pubDate}`,
      'videos', '视频课堂', starBtn('watch/' + i))}
    ${stage ? `<div class="series-jump-banner">${watchStageLink(stage)}</div>` : ''}
    ${videoExplainers[v.bv] ? renderExplainer(v) : watchMiniDiagram(v.bv)}
    <div class="reader-layout">
      <article>
        <div class="side-card watch-card">
          ${videoSummary(v)}
          ${videoStats(v)}
          <div class="vc-tags">${[...new Set([v.level,chapterName(v.chapter),...v.tags])].map(t => `<span class="badge">${t}</span>`).join('')}</div>
          ${videoNote(v)}
          <div class="score-bars">
            ${scoreAxes.map(([key, label, max]) => {
              const n = v.scoreBreakdown[key];
              return `<div><span>${label}</span><span class="track"><i style="width:${100*n/max}%"></i></span><b>${n} / ${max}</b></div>`;
            }).join('')}
          </div>
          <p class="source-cite">${v.verifiedDate} 核验 · ${v.likes.toLocaleString('zh-CN')} 点赞 · ${v.coins.toLocaleString('zh-CN')} 投币</p>
          <details class="score-guide"><summary>评分依据与核验范围</summary>
            <p>前三项由编辑根据标题、简介、分集和时长评估，未逐条完整观影。社区分包括收藏率 8 分、点赞率 4 分、播放规模 3 分。</p>
            <p>为减小样本量的影响，评分时两项比率均以播放量加 500 为分母，分别在 6% 和 4% 封顶。播放规模按 log₁₀(1 + 播放量) / 5 折算，最高 3 分。三项相加后取整。卡片展示原始收藏率。</p>
          </details>
          <div class="watch-actions"><a class="primary" href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">${icon('play',16)} 前往 B 站观看 ${icon('arrow-up-right',15)}</a>
          ${v.watchFrom ? `<span class="start-at">简介标注起点 ${v.watchFrom}</span>` : ''}</div>
        </div>
      </article>
      <aside>
        <div class="side-card">
          <h3>原书配套小节</h3>
          <a href="#chapter/${v.chapter}/${id}">${id}　${section} →</a>
          <div class="watch-pdf">${pdfLink(page)}</div>
        </div>
        ${reading.length ? `<div class="side-card watch-reading"><h3>同卷精读文章</h3>
          <div class="row-list">${reading.map(a => listRow('article/' + articles.indexOf(a), a.title, `${a.level} · ${a.readMin} 分钟`, 'file-text')).join('')}</div>
        </div>` : ''}
        <div class="side-card"><h3>${chapterName(v.chapter)} · 相关视频</h3>
          <div class="row-list">${related.map(({x,reasons}) => listRow('watch/' + x.id, escapeText(x.title), `<span class="match-reason">${reasons.join(' / ')}</span>`, 'circle-play')).join('')}</div>
        </div>
      </aside>
    </div>
  </div>`;
}
function renderResources() {
const shown = curatedSites.filter(s => activeSiteCat === '全部' || s.cat === activeSiteCat);
const catCounts = Object.fromEntries(siteCategories.map(c => [c, curatedSites.filter(s => s.cat === c).length]));
return `<div class="wrap page-wrap resources-page">
    <div class="dark-banner module-banner-bg resources-banner" style="--photo:var(--img-cover-resources)">
      <div>
        <a class="crumb" href="#home">${icon('arrow-left', 14)} 返回首页</a>
        <div class="banner-pills">
          <span class="bpill accent">全球资料库</span>
          <span class="bpill">${curatedSites.length} 个核验网站</span>
          <span class="bpill">${siteCategories.length} 大工程分类</span>
          <span class="bpill">免费与开源优先</span>
        </div>
        <h1>全球方程式与工程网站库</h1>
        <p>筛选并逐一实测 HTTP 200 可达的权威赛事规则、翼型材料百科、开源仿真仓库、学生免费软件栈与测试安全资料。</p>
      </div>
    </div>

    <div class="mach-options site-cats" role="group" aria-label="网站分类筛选">
      ${['全部', ...siteCategories].map(c => {
        const cnt = c === '全部' ? curatedSites.length : catCounts[c];
        return `<button data-site-cat="${c}" aria-pressed="${activeSiteCat === c}">${c} <b>${cnt}</b></button>`;
      }).join('')}
    </div>

    <div class="site-grid">
      ${shown.map(s => `
        <article class="site-card" id="${s.id}">
          <div class="site-card-top">
            <span class="badge accent">${s.cat}</span>
            <span class="badge dashed">${s.cost}</span>
          </div>
          <h3>${s.name}</h3>
          <div class="site-domain">${s.domain} · 适合：${s.bestFor}</div>
          <p>${s.summary}</p>
          <div class="site-tip"><strong>怎么用：</strong>${s.howToUse}</div>
          <div class="site-foot">
            <a class="primary" href="${s.url}" target="_blank" rel="noopener noreferrer">访问网站 ${icon('arrow-up-right', 14)}</a>
            <span class="site-date">核验 ${s.verifiedDate}</span>
            ${starBtn('resources/' + s.id)}
          </div>
        </article>`).join('')}
    </div>

    <div class="reader-layout resources-bottom">
      <article>
        <h2 class="sub-h2">核心规则与原书索引</h2>
        <div class="row-list">
          ${sources.map(([t, d, url], i) => `
            <div class="row" id="source${i}">
              <a href="${url}" target="_blank" rel="noopener noreferrer">
                <span class="mark">${icon(i < 2 ? 'flag' : 'file-text', 18)}</span>
                <span><strong>${t}</strong><small>${d}</small></span>
                ${icon('arrow-up-right', 16)}
              </a>
              ${starBtn('resources/' + i)}
            </div>`).join('')}
        </div>
        <div class="note">
          本站基于桌面《大学生方程式赛车设计》原书结构与公开权威资料重构升级（核验日期：2026-12-26）。部分赛车及工程插图由 AI 生成，仅供学习认知，不可用于加工。图标采用 Lucide（ISC 许可）。所有收藏、检查记录、主题偏好与告示已读状态均保存在当前浏览器本地存储中。
        </div>
        <h2 class="sub-h2">封面图片与素材来源（共 ${mediaCredits.length} 项）</h2>
        <ul class="media-credits">${mediaCredits.map(m => `<li><code>${m.filename}</code>　${m.sourceType === 'scraped_real'
          ? `<a href="${m.sourceUrl}" target="_blank" rel="noopener noreferrer">${m.credit} ↗</a>`
          : m.credit + '，仅用于认知导览，不可直接用于加工。'}</li>`).join('')}</ul>
      </article>
      <aside>
        <div class="side-card">
          <h3>本地原书关联</h3>
          <p style="font-size:14px;font-weight:600;margin-bottom:6px">《大学生方程式赛车设计》</p>
          <p style="font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:14px">王建、林海英、梁颖华、周文立 编著 · 北京理工大学出版社（367 页扫描版）。<br>关联后点击任意原书页码即可在新标签页自动定位到对应扫描页。</p>
          <button class="primary" data-act="bind" style="width:100%;justify-content:center">${icon('folder-open', 16)} ${book ? '更换本地原书 PDF' : '关联本地原书 PDF'}</button>
        </div>
      </aside>
    </div>
  </div>`;
}
function renderSaved() {
const entries = [...saved].reverse().map(key => searchIndex.find(r => r[0] === key)).filter(Boolean);
return `<div class="wrap page-wrap">
    ${pageHeader('我的·收藏', 'BOOKMARKS', '我的收藏', `共收藏 ${entries.length} 项内容，保存在本机当前浏览器中。`, 'home', '首页')}
    ${entries.length
      ? `<div class="row-list">${entries.map(searchResultRow).join('')}</div>`
      : `<div class="empty">${icon('bookmark', 34)}<p>点击任意文章、原书小节、计算器或视频旁的书签即可收藏到此处。</p><a class="primary" href="#articles" style="margin-top:16px">浏览新手精读文章库 ${icon('arrow-right', 15)}</a></div>`
    }
  </div>`;
}
function searchResultRow([key, title, type, desc]) {
return `<div class="result"><a href="#${key}"><em>${type}</em><span><strong>${title}</strong><small>${desc}</small></span>${icon('arrow-right', 15)}</a>${starBtn(key)}</div>`;
}
function openSearch(q = '') {
setMenu(false);
const finder = $('#finder');
finder.innerHTML = `<div class="searchbox">${icon('search', 19)}<input aria-label="搜索全站" placeholder="搜章节、公式、视频、UP 主或 BV 号" maxlength="80"><button class="icon-btn" data-act="close" aria-label="关闭搜索">${icon('x', 18)}</button></div><div class="matches"></div>`;
finder.showModal();
const input = finder.querySelector('input');
input.value = q;
input.focus();
const runMatch = val => {
const norm = s => s.toLowerCase().replace(/\s/g, '');
const term = norm(val).replace('刹车', '制动').replace('悬挂', '悬架').replace('空动', '空气动力学').replace('重心', '质心');
const found = term
? searchIndex.filter(r => norm(r.slice(1).join(' ')).includes(term))
.sort((a, b) => Number(norm(b[1]).includes(term)) - Number(norm(a[1]).includes(term)))
: searchIndex.filter(r => r[2] === '精读文章').slice(0, 10);
finder.querySelector('.matches').innerHTML =
`<div class="total">${term ? '匹配到 ' + found.length + ' 项资料' : '推荐浏览（精读文章）'}</div>` +
(found.length ? found.map(searchResultRow).join('') : '<p class="empty">没有找到匹配项，试试“载荷敏感性”“车架刚度”“偏频”或“2.3.3”。</p>');
};
input.oninput = () => runMatch(input.value);
input.onkeydown = e => {
if (e.key === 'Enter') finder.querySelector('.matches a')?.click();
if (e.key === 'ArrowDown') { e.preventDefault(); finder.querySelector('.matches a')?.focus(); }
};
runMatch(q);
}
function renderNoticeModalContent() {
const tabMeta = [
['rules', `规则红线 (${notices.rules.length})`],
['timeline', `备赛节点 (${notices.timeline.length})`],
['perks', `免费资源 (${notices.perks.length})`]
];
const list = notices[activeNoticeTab] || notices.rules;
if (!list.some(x => x.id === activeNoticeId)) activeNoticeId = list[0].id;
const cur = list.find(x => x.id === activeNoticeId) || list[0];
$('#noticeModal').innerHTML = `
    <div class="nm-head">
      <div class="nm-tabs" role="tablist">
        ${tabMeta.map(([k, lbl]) => `<button role="tab" data-nm-tab="${k}" aria-selected="${activeNoticeTab === k}">${lbl}</button>`).join('')}
      </div>
      <button class="icon-btn" data-act="close" aria-label="关闭告示">${icon('x', 18)}</button>
    </div>
    <div class="nm-body">
      <div class="nm-list">
        ${list.map(item => `
          <button class="nm-item" data-nm-item="${item.id}" aria-selected="${item.id === cur.id}">
            <div class="nm-item-top">
              <span class="badge ${item.urgency === '高危' ? 'accent' : 'dashed'}">${item.urgency}</span>
              <span>${item.meta.split('·')[0].trim()}</span>
            </div>
            <strong>${item.title}</strong>
          </button>`).join('')}
      </div>
      <div class="nm-detail">
        <div class="ac-meta"><span class="badge accent">${cur.tag}</span><span>${cur.meta}</span></div>
        <h3>${cur.title}</h3>
        <p style="font-size:14px;color:var(--muted);line-height:1.7">${cur.summary}</p>
        <div class="nm-points">
          ${cur.points.map(([h, b]) => `<div class="nm-pt"><b>${h}</b><span>${b}</span></div>`).join('')}
        </div>
        <div style="margin-top:8px">
          <a class="primary" href="${cur.link}" data-act="close-go">${cur.linkText}</a>
        </div>
      </div>
    </div>
    <div class="nm-foot">
      <span style="font-size:12px;color:var(--muted)">核验日期：2026-12-26 · 具体条款请核对当季官方规则书</span>
      <div style="display:flex;gap:8px">
        <button class="ghost-btn" data-act="close">稍后再看</button>
        <button class="primary" data-act="notice-ack">知道了</button>
      </div>
    </div>`;
}
function openNoticeModal() {
setMenu(false);
renderNoticeModalContent();
$('#noticeModal').showModal();
}
const motion = (() => {
const root = document.documentElement;
const system = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(hover:hover) and (pointer:fine)');
let choice = storeGet('motion', 'full');
let controller;
const reduced = () => root.dataset.motion === 'reduced';
function sync() {
root.dataset.motion = system.matches || choice === 'reduced' ? 'reduced' : 'full';
$$('[data-set-motion]').forEach(b => {
b.setAttribute('aria-pressed', b.dataset.setMotion === root.dataset.motion);
b.disabled = system.matches && b.dataset.setMotion === 'full';
b.title = b.disabled ? '系统已启用减少动态效果' : '';
});
if (controller) mount(false);
}
system.addEventListener('change', sync);
$$('[data-set-motion]').forEach(b => b.addEventListener('click', () => {
choice = b.dataset.setMotion;
storeSet('motion', choice);
sync();
}));
sync();
function mount(route = true) {
controller?.abort();
controller = new AbortController();
const {signal} = controller;
if ($(".explainer")) mountExplainer(signal, reduced());
if ($('.watch-mini-diagram')) mountMiniDiagrams(signal, reduced());
if ($('.series-studio')) mountSeriesStudio(signal, reduced());
if ($('.instrument-lab')) mountInstrumentsLab(signal, reduced());
if ($('#importInput')) mountImporter(signal);
const hero = $('.studio-hero');
if (hero) {
attachBulletins(signal);
bindHotspots(signal);
windTunnel(hero, signal);
if (route && !reduced()) countUp(signal);
}
const main = $('main');
main.classList.remove('route-in');
if (reduced()) {
$$('.reveal').forEach(el => el.classList.add('is-visible'));
return;
}
if (route) {
void main.offsetWidth;
main.classList.add('route-in');
}
reveal(signal);
if (fine.matches) $$('.pillar,.podium-card').forEach(el => tilt(el, signal));
}
function reveal(signal) {
const cards = $$('.sec-head,.bulletin-stage,.anatomy-card,.route-card,.article-card,.video-card,.topic-card,.grid-2 > .panel-row');
if (!cards.length) return;
const observer = new IntersectionObserver(entries => {
const groups = new Map();
for (const {target, isIntersecting} of entries) {
if (!isIntersecting || signal.aborted) continue;
observer.unobserve(target);
const group = target.parentElement;
const order = groups.get(group) || 0;
groups.set(group, order+1);
target.style.setProperty('--delay', Math.min(order,6)*55+'ms');
target.classList.add('is-visible','entering');
setTimeout(() => target.classList.remove('entering'), 800);
}
});
for (const el of cards) {
el.classList.add('reveal');
const box = el.getBoundingClientRect();
if (box.top < innerHeight && box.bottom > 0) el.classList.add('is-visible');
else observer.observe(el);
}
signal.addEventListener('abort', () => {
observer.disconnect();
cards.forEach(el => el.classList.remove('entering'));
});
}
function tilt(el, signal) {
const reset = () => el.classList.remove('is-tilted');
el.addEventListener('pointermove', e => {
if (e.pointerType !== 'mouse') return;
const r = el.getBoundingClientRect();
const ratio = n => Math.max(0, Math.min(1, n));
const x = ratio((e.clientX-r.left)/r.width), y = ratio((e.clientY-r.top)/r.height);
el.style.setProperty('--mx', x*100+'%');
el.style.setProperty('--my', y*100+'%');
el.style.setProperty('--rx', (0.5-y)*5+'deg');
el.style.setProperty('--ry', (x-0.5)*5+'deg');
el.classList.add('is-tilted');
}, {signal});
el.addEventListener('pointerleave', reset, {signal});
signal.addEventListener('abort', reset);
}
function countUp(signal) {
const numbers = $$('.studio-stats [data-count]');
const start = performance.now();
let frame;
function update(now) {
const t = Math.min(1, Math.max(0, (now-start)/750));
for (const el of numbers) {
const n = t === 1 ? el.dataset.count : String(Math.floor(el.dataset.count * (1-2**(-10*t))));
if (el.textContent !== n) el.textContent = n;
}
if (t < 1) frame = requestAnimationFrame(update);
}
frame = requestAnimationFrame(update);
signal.addEventListener('abort', () => {
cancelAnimationFrame(frame);
numbers.forEach(el => el.textContent = el.dataset.count);
});
}
function bindHotspots(signal) {
const dots = $$('.stage .tag'), rows = $$('.hotspot-list a');
const links = [[0],[1],[2,3],[4],[4]];
const set = (active, fromDot) => {
dots.forEach((dot,i) => dot.classList.toggle('is-linked', fromDot ? i === active : links[i].includes(active)));
rows.forEach((row,i) => row.classList.toggle('is-linked', fromDot ? links[active].includes(i) : i === active));
};
for (const group of [dots, rows]) group.forEach((el,i) => {
for (const type of ['pointerenter','focus']) el.addEventListener(type, () => set(i, group === dots), {signal});
for (const type of ['pointerleave','blur']) el.addEventListener(type, () => set(-1, false), {signal});
});
}
function windTunnel(hero, signal) {
const canvas = $('#windTunnelCanvas'), ctx = canvas.getContext('2d');
if (!ctx) return;
const bg = $('.studio-bg');
let width, height, dpr, frame, last, time = 0, visible = true;
let px = 0, py = 0, tx = 0, ty = 0, near = 0, inside = false;
const still = reduced();
const bell = x => Math.exp(-x*x);
function draw() {
ctx.clearRect(0,0,width,height);
const cool = root.dataset.accent === 'indigo';
const h = Math.min(height, 830);
const mx = width*(px+1)/2, my = height*(py+1)/2;
const dye = ctx.createLinearGradient(0,0,width,0);
dye.addColorStop(0,cool ? '#7bc4ff' : '#ff8a65');
dye.addColorStop(1,cool ? '#a6d8ff' : '#e8c48d');
for (let layer=-2; layer<16; layer++) {
const brush = layer < 0;
const i = brush ? (layer === -2 ? 5.5 : 11.5) : layer;
const accent = i === 4 || i === 9 || i === 13;
const y0 = h*(.115 + i*.046);
const lift = h*(.025 + .17*bell((i-8)/5));
const yAt = x => {
const u = x/width;
const profile = .32*bell((u-.43)/.15) + bell((u-.74)/.21);
const wave = Math.sin(u*10 - time*1.2 + i*.42)*3 + Math.sin(u*18-time*1.8+i)*1.4;
const y = y0 - lift*profile + (brush ? 3*Math.sin(u*7-time*.7+i) : wave);
const dy = (y-my)/60;
return y + near*25*dy*bell(dy)*bell((x-mx)/125);
};
if (brush) {
ctx.fillStyle = dye;
ctx.globalAlpha = .11;
ctx.beginPath();
const edge = [];
for (let x=0; x<width+12; x+=12) {
const u = x/width, y = yAt(x);
const r = 1.25-.35*u+2.5*bell((u-.5-.16*Math.sin(time*.6+i))/.21);
ctx.lineTo(x,y-r);
edge.push(y+r);
}
for (let j=edge.length-1; j>=0; j--) ctx.lineTo(j*12,edge[j]);
ctx.fill();
continue;
}
ctx.strokeStyle = accent ? (cool ? '#70bbff' : i === 9 ? '#ff684b' : '#ffc478') : '#f0f5ff';
ctx.lineWidth = accent ? 1.25 : .85;
ctx.globalAlpha = accent ? .39 : .12 + (i%3)*.034;
ctx.beginPath();
for (let x=0; x<width+8; x+=8) ctx.lineTo(x,yAt(x));
ctx.stroke();
for (let k=0; k<2; k++) {
const x = ((time*(.11+i%5*.018) + i*.381 + k*.496)%1)*(width+100);
const len = k ? 14 : 55;
for (let j=0; j<5; j++) {
const a = x-len+j*len/5, b = a+len/5;
ctx.globalAlpha = (j+1)*(accent ? .11 : .075);
ctx.beginPath();
ctx.moveTo(a,yAt(a));
ctx.lineTo(b,yAt(b));
ctx.stroke();
}
}
}
}
function tick(now) {
const dt = Math.min((now-last)/1000, .05);
last = now;
time += dt;
const ease = 1 - Math.exp(-7*dt);
px += (tx-px)*ease;
py += (ty-py)*ease;
near += (Number(inside)-near)*ease;
bg.style.translate = `${-px*10}px ${-py*10}px`;
draw();
frame = requestAnimationFrame(tick);
}
function resume() {
cancelAnimationFrame(frame);
const run = !still && visible && !document.hidden;
hero.classList.toggle('is-paused', !run);
if (run) {
last = performance.now();
frame = requestAnimationFrame(tick);
}
}
function resize() {
const scale = Math.min(2, devicePixelRatio || 1);
if (signal.aborted || !canvas.clientWidth || !canvas.clientHeight) return;
if (width === canvas.clientWidth && height === canvas.clientHeight && dpr === scale) return;
width = canvas.clientWidth;
height = canvas.clientHeight;
dpr = scale;
canvas.width = Math.round(width*dpr);
canvas.height = Math.round(height*dpr);
ctx.setTransform(dpr,0,0,dpr,0,0);
draw();
}
resize();
const size = new ResizeObserver(resize);
size.observe(hero);
window.addEventListener('resize', resize, {signal});
const viewport = new IntersectionObserver(([entry]) => {
if (signal.aborted) return;
visible = entry.isIntersecting;
resume();
});
viewport.observe(hero);
const color = new MutationObserver(draw);
color.observe(root,{attributes:true,attributeFilter:['data-accent']});
document.addEventListener('visibilitychange', resume, {signal});
if (!still && fine.matches) {
hero.addEventListener('pointermove', e => {
if (e.pointerType !== 'mouse') return;
const rect = hero.getBoundingClientRect();
tx = 2*(e.clientX-rect.left)/width-1;
ty = 2*(e.clientY-rect.top)/height-1;
inside = true;
}, {signal});
hero.addEventListener('pointerleave', () => { inside = false; tx = ty = 0; }, {signal});
}
resume();
signal.addEventListener('abort', () => {
cancelAnimationFrame(frame);
size.disconnect();
viewport.disconnect();
color.disconnect();
bg.style.removeProperty('translate');
});
}
return {mount, reduced};
})();
function initChrome() {
$('nav').innerHTML = Object.entries(navMap).map(([k, lbl]) => `<a href="#${k}">${lbl}</a>`).join('');
$('[data-act="search"]').innerHTML = icon('search', 18);
$('.notice-btn').innerHTML = `${icon('bell', 15)}<span>告示</span>${noticeSeen ? '' : '<i class="dot-unread" aria-hidden="true"></i>'}`;
$('.save-link').innerHTML = `${icon('bookmark', 15)}<span>收藏</span>`;
setMenu(false);
setTheme(storeGet('theme', 'light'));
setAccent(storeGet('accent', 'cinnabar'));
bindLocalPdfInput();
const seenInst = new Set(searchIndex.filter(x => x[0].startsWith('instruments/')).map(x => x[0]));
searchIndex[0][3] = `${instruments.length} 大仪器 · 10:1 量具选型`;
for (const t of instruments) if (!seenInst.has('instruments/' + t.id))
searchIndex.push(['instruments/' + t.id, t.name, t.kind === 'machine' ? '车间加工' : '量具动画', t.task, t.keywords, t.id.replaceAll('-', ' ')]);
}
function render() {
setMenu(false);
$('#finder')?.close();
$('#reader')?.close();
$('#noticeModal')?.close();
const [key, num, id] = location.hash.slice(1).split('/');
const i = Number(num);
const valid = Number.isInteger(i) && i >= 0;
const main = $('main');
let tab = key || 'home';
let focusSel = '';
if (key === 'machining') {
const guide = machiningGuides.find(g => g.id === num);
main.innerHTML = guide ? machiningDetail(guide) : renderMachining(num);
if (/^table[0-2]$/.test(num)) focusSel = '#mach-tables';
} else if (key === 'instruments') {
main.innerHTML = renderInstrumentsPage(num);
tab = 'machining';
} else if (key === 'articles') {
main.innerHTML = renderArticles();
tab = 'articles';
} else if (key === 'article' && valid && articles[i]) {
main.innerHTML = renderArticleDetail(i);
mountArticleVisual(i);
tab = 'articles';
} else if (key === 'library') {
main.innerHTML = renderLibrary();
mountScrutineering();
if (num === 'scrut') focusSel = '.scrut-gates';
tab = 'library';
} else if (key === 'chapter' && valid && guides[i - 1]) {
const sel = id && parseInt(id) === i && refSection(id) ? id : '';
main.innerHTML = renderChapter(i, sel);
attachChapterReview(i);
tab = 'library';
} else if (key === 'tools') {
main.innerHTML = renderTools();
attachCharts();
tab = 'tools';
} else if (key === 'calc' && valid && tools[i]) {
currentCalc = i;
main.innerHTML = renderCalculator(i);
attachCalcEvents();
tab = 'tools';
} else if (key === 'videos') {
main.innerHTML = renderVideos();
tab = 'videos';
} else if (key === 'import') {
main.innerHTML = renderImporter();
tab = 'videos';
} else if (key === 'onboarding') {
main.innerHTML = renderOnboarding();
mountOnboarding();
if (valid && onboardingDays[i-1]) focusSel = '.rookie-day:nth-of-type(' + i + ')';
} else if (key === 'quiz') {
main.innerHTML = renderQuiz();
mountQuiz();
} else if (key === 'series' && (!num || Object.hasOwn(seriesWorkflows, num))) {
main.innerHTML = num ? renderSeriesPage(num, id == null ? undefined : Number(id)) : renderSeriesHub();
if (!num) mountSeriesHub();
tab = 'videos';
} else if (key === 'watch' && num === preloadVideo.bv) {
main.innerHTML = renderPreloadLesson();
tab = 'videos';
} else if (key === 'watch' && videoToSeriesStage[num]?.slug === 'powertrain') {
main.innerHTML = renderPowertrainLesson(num);
tab = 'videos';
} else if (key === 'watch' && valid && videoById.has(i)) {
main.innerHTML = renderWatch(i);
tab = 'videos';
} else if (key === 'resources') {
main.innerHTML = renderResources();
if (valid && sources[i]) focusSel = '#source' + i;
else if (num && curatedSites.some(s => s.id === num)) focusSel = '#' + num;
tab = 'resources';
} else if (key === 'saved') {
main.innerHTML = renderSaved();
tab = 'saved';
} else {
main.innerHTML = renderHome();
tab = 'home';
}
$$('nav a, .save-link').forEach(a => {
if (a.hash === '#' + tab) a.setAttribute('aria-current', 'page');
else a.removeAttribute('aria-current');
});
const h1 = $('h1');
document.title = (tab === 'home' ? '大学生方程式赛车设计' : (h1 ? h1.innerText : '方程式工坊')) + ' · 方程式工坊';
window.scrollTo({top:0, behavior:'instant'});
if (key === 'article') {
$('.article-toc')?.addEventListener('toggle', updateReadingProgress);
updateReadingProgress();
}
if (focusSel && $(focusSel)) {
$(focusSel).classList.add('highlight');
$(focusSel).scrollIntoView({ block: 'center' });
}
motion.mount();
}
document.addEventListener('click', e => {
const a = e.target.closest('a');
if (a?.dataset.act === 'close-go') {
a.closest('dialog')?.close();
return;
}
if (a?.getAttribute('href') === '#main') {
e.preventDefault();
$('main').focus();
return;
}
if (a && a.getAttribute('href')?.startsWith('#')) {
setMenu(false);
$('#finder')?.close();
if (a.hash === location.hash && a.hash !== '#home') render();
return;
}
const b = e.target.closest('button');
if (!b) {
if (e.target.tagName === 'DIALOG') e.target.close();
return;
}
if (b.dataset.jump) {
const target = document.getElementById(b.dataset.jump);
if (!target) return;
const behavior = motion.reduced() ? 'instant' : 'smooth';
const references = target.closest('.references');
if (references) {
target.focus({preventScroll:true});
references.scrollIntoView({behavior, block:matchMedia('(min-width:1121px)').matches ? 'nearest' : 'center'});
} else target.scrollIntoView({behavior, block:'start'});
return;
}
if (b.dataset.siteCat) {
activeSiteCat = b.dataset.siteCat;
$('main').innerHTML = renderResources();
motion.mount(false);
$(`[data-site-cat="${activeSiteCat}"]`)?.focus({preventScroll:true});
return;
}
if (b.dataset.artCat || b.dataset.artSort) {
if (b.dataset.artSort) articleSort = b.dataset.artSort;
else activeArticleCat = b.dataset.artCat;
$('main').innerHTML = renderArticles();
motion.mount(false);
$(b.dataset.artSort ? `[data-art-sort="${articleSort}"]` : `[data-art-cat="${activeArticleCat}"]`).focus({preventScroll:true});
return;
}
if (b.dataset.act === 'clear-query') {
const input = $('#videoQuery');
input.value = '';
input.dispatchEvent(new Event('input', {bubbles:true}));
input.focus({preventScroll:true});
return;
}
if (b.dataset.filter || b.dataset.act === 'clear-video') {
if (b.dataset.filter) videoFilter[b.dataset.filter] = b.value;
else Object.assign(videoFilter, {system:'全部', level:'全部', tier:'全部'});
const left = $('.filter-system').scrollLeft;
if (!b.dataset.filter) $('#videoQuery').value = '';
$('#videoBoard').innerHTML = videoBoard($('#videoQuery').value);
motion.mount(false);
const rail = $('.filter-system');
if (b.dataset.filter) rail.scrollTo({left, behavior:'instant'});
const selected = b.dataset.filter || 'view';
$(`[data-filter="${selected}"][aria-pressed="true"]`).focus({preventScroll:true});
if (selected === 'system') rail.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest', inline:'nearest'});
return;
}
if (b.dataset.nmTab !== undefined) {
activeNoticeTab = b.dataset.nmTab;
renderNoticeModalContent();
return;
}
if (b.dataset.nmItem !== undefined) {
activeNoticeId = b.dataset.nmItem;
renderNoticeModalContent();
return;
}
if (b.dataset.setTheme) {
setTheme(b.dataset.setTheme);
toast(b.dataset.setTheme === 'dark' ? '已切换为碳纤夜墨' : '已切换为图纸暖纸');
return;
}
if (b.dataset.setAccent) {
setAccent(b.dataset.setAccent);
toast(b.dataset.setAccent === 'indigo' ? '已切换点缀色：风洞靛青' : '已切换点缀色：赛红朱砂');
return;
}
if (b.dataset.save) {
const key = b.dataset.save;
saved.has(key) ? saved.delete(key) : saved.add(key);
storeSet('saved', [...saved]);
toast(saved.has(key) ? '已加入我的收藏' : '已取消收藏');
$$('[data-save]').filter(el => el.dataset.save === key).forEach(el => { el.outerHTML = starBtn(key); });
if (location.hash === '#saved') $('main').innerHTML = renderSaved();
return;
}
const act = b.dataset.act;
if (act === 'search') openSearch();
else if (act === 'notice') openNoticeModal();
else if (act === 'notice-ack') {
storeSet('noticeSeen', true);
$('.dot-unread')?.remove();
b.closest('dialog')?.close();
toast('告示已标记为已读');
} else if (act === 'theme') {
setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
} else if (act === 'menu') {
setMenu(!$('header').classList.contains('open'));
} else if (act === 'tags') {
const stage = $('#anatomyStage');
if (stage) b.setAttribute('aria-pressed', String(!stage.classList.toggle('plain')));
} else if (act === 'zoom') {
const reader = $('#reader');
reader.innerHTML = `<img src="car.webp" alt="赛车概念透视图"><button class="icon-btn" data-act="close" aria-label="关闭大图">${icon('x', 18)}</button>`;
reader.showModal();
} else if (act === 'close') {
b.closest('dialog')?.close();
} else if (act === 'top') {
window.scrollTo({ top: 0, behavior: motion.reduced() ? 'instant' : 'smooth' });
} else if (act === 'download') {
downloadCsv();
} else if (act === 'copy-md') {
const art = articles[Number(b.dataset.art)];
if (art) {
copyTextSafe(articleToMarkdown(art)).then(ok => toast(ok ? '已复制本页 Markdown 到剪贴板' : '复制失败，请手动选中复制'));
}
} else if (act === 'bind') {
const inp = $('#pdfFile');
inp.dataset.page = b.dataset.page || '';
inp.click();
}
});
window.addEventListener('keydown', e => {
if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
e.preventDefault();
if (!$('dialog[open]')) openSearch();
}
if (e.key === 'Escape') setMenu(false);
});
window.addEventListener('hashchange', render);
document.addEventListener('input', e => {
if (e.target.id === 'videoQuery') {
$('#videoBoard').innerHTML = videoBoard(e.target.value);
motion.mount(false);
}
});
window.addEventListener('scroll', updateReadingProgress, {passive:true});
window.addEventListener('resize', updateReadingProgress);
initChrome();
render();
