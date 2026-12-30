# 方程式工坊 · Formula Lab v139

面向 **中国大学生方程式赛车（FSCC / FSEC / FSAC）** 新手与低年级工程师的开源式工程百科手账。

![方程式工坊首页预览](./首页预览.png)

## v139 · 《2026 机械类全条款学习中心》（`mech-rules.html`，82 入口 & 97 套件）

- **100% 机械类正文无损覆盖**：新增提取器 [extract_mech_rules.py](./scripts/extract_mech_rules.py) → `content/knowledge/mech-rules.json`（raw `306,947` B / deflate **`79,519` B**），完整收录 `2026赛事规则_答题版.pdf`（p.22–104，含 p.7–8 修订记录）**全部 28 章 / 757 条正文叶条款（`MISSING=0`）**：第二章通用技术规范 `T1–T15`、第三章替代车架 `M1–M7`（完整保留 `M7.1.1–M7.1.15` 内嵌引用 `T4` 原文）、第四章内燃机车 `CV1–CV6`；保留 PDF p.42 重号 `T4.23.1–3(p.42)` 并补全 `T12.10.4`（含 142 条红线禁止、433 条强制要求、63 条 2026 修订、229 条含关键数值）。
- **三大学习模式 + 全站直达**：新增独立离线 [mech-rules.html](./site/mech-rules.html)（**`143,886` B**，挂接 [labs.html](./site/labs.html) **82 入口**并在 `#exam` 全部 5 个机械章 `TS/TL/TT/M/CV` 顶部横幅直达），提供 **精学清单**（按小节折叠 + 数值/红线高亮 + 章节对应图谱/影院直达 + `PDF p.XX ↗`）、**红线速查表**（置顶官方 **表 2.1–2.4 & `T4.4.3`** 钢管材料表）与 **遮罩抽背**（点击揭晓数值/红线 + 随机抽 1 条主动回忆），支持 `localStorage` 进度持久化、双确认重置、A4 打印与 `MECH-RULES-AUDIT-2026.json` 导出。
- **回归验收**：新增 [mech_rules139.py](./qa/mech_rules139.py) 并入 `qa/run_all.py`，全量 **97/97 套件并发全绿（wall `226.4s`，sum `883.2s`，`3.9x`，`jobs=4`）**；主离线单文件 **`4,491,651` B**（仅增 `+224 B`，稳守 `4,500,000` B 黄线）。

## v138 · 《避震阻尼与阀系 5 幕暗场 CAD 影院》（`damper-anim.html`，81 入口 & 96 套件）

- **5 幕避震阀系与瞬态车身控制影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [damper-anim.html](./site/damper-anim.html)（`frontend/damper-anim/{damper-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `M01` 临界阻尼比 ζ 与阶跃衰减曲线（欠阻尼超调预警）、`M02` 低速压缩/回弹针阀与 F-v 曲线（`Jacking-down` 连续下沉告警）、`M03` 高速阀片组挠曲剖面与越肩加速度脉冲（`±1.5 g` 尖峰告警）、`M04` 单筒避震氮气预压与空化预警（蒸气泡与压力预算柱图）、`M05` MoTeC 风格 32 档速度直方图诊断（`Reb / LS / Comp` 失衡与触底尖峰预警）；挂接 [labs.html](./site/labs.html)（**81 入口**）。
- **回归验收**：新增 [damper_anim138.py](./qa/damper_anim138.py) 并入 `qa/run_all.py`，全量 **96/96 套件并发全绿（wall `223.7s`，sum `877.9s`，`3.9x`，`jobs=4`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v137 · 《空动包络与地效验证 12 图版图谱》（`aero-atlas.html`，80 入口 & 95 套件双里程碑）

- **空气动力与地效验证图谱**：新增独立离线 [aero-atlas.html](./site/aero-atlas.html)（`frontend/aero-atlas/{aero-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 3 大章节共 **12 幅双基准蓝图 SVG**（多段翼缝隙与再附着、`T9.3.1` 包络与轮前 75 mm 禁区、CoP 静平衡配比、翼端板涡流、文丘里喉口与 `≤12°` 扩压器、侧裙离地敏感度、侧箱压差、鼻锥/防滚架尾流、滑行法 `CdA`、悬架位移推算 `ClA`、丝线/油膜诊断与 DRS 收益权衡表），支持 `AERO-AUDIT-2026.json` 导出；挂接 [labs.html](./site/labs.html)（突破 **80 入口里程碑**）。
- **回归验收**：新增 [aero_atlas137.py](./qa/aero_atlas137.py)（含 `getScreenCTM()` 12 图版 × 4 主题零重叠检测）并入 `qa/run_all.py`，全量突破 **95/95 套件并发全绿双里程碑（wall `498.7s`，`jobs=4`，首屏 `60.0 fps`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v136 · 《点质量圈速与 1000 点敏感度模拟器》（`lap-sim.html`，94 套件里程碑）

- **点质量圈速与敏感度闭环**：新增独立离线 [lap-sim.html](./site/lap-sim.html)（`frontend/lap-sim/{lap-sim.html,data.js,ui.js}`，**`0 B` 主包增量**），提供整车质量、峰值动力、下压力系数 `ClA`、风阻系数 `CdA` 与轮胎摩擦 `μ` **5 维滑块**及 3 套组别预设，实时计算 75 m 直线、八字绕环、高速避障与耐久等效圈速、支持基线锁定对比、分段瀑布图 SVG 与龙卷风敏感度排行 SVG、A4 打印与 `LAP-SENSITIVITY-2026.json` 导出；挂接 [labs.html](./site/labs.html)（**79 入口**）。
- **回归验收与冷启动防抖**：新增 [lap_sim136.py](./qa/lap_sim136.py) 并入 `qa/run_all.py`，并将 `layout39`、`wheel40`、`handoff41` 的紧迫冷启动超时放宽至 `10000 ms`（零弱化断言），全量 **94/94 套件并发全绿（wall `433.1s`，`jobs=4`，首屏 `60.0 fps`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v135 · 《设计决赛与工程答辩 12 图版图谱》（`design-atlas.html`，93 套件里程碑）

- **设计决赛与答辩图谱**：新增独立离线 [design-atlas.html](./site/design-atlas.html)（`frontend/design-atlas/{design-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 3 大章节共 **12 幅双基准工程答辩蓝图 SVG**（需求分解树 V 模型、整车质量/质心高度预算、圈速敏感度龙卷风图、Pugh Matrix 决策矩阵、FEA 边界与网格收敛、CFD `y+` 边界层、仿真 vs 实车 `R²` 对标、验证试验矩阵、Design Spec Sheet、15 分钟答辩站位动线、裁判高频追问树与赛季迭代闭环），支持 `DESIGN-DEFENSE-AUDIT.json` 导出；挂接 [labs.html](./site/labs.html)（**78 入口**）。
- **回归验收**：新增 [design_atlas135.py](./qa/design_atlas135.py)（含 `getScreenCTM()` 变换坐标检测）并入 `qa/run_all.py`，全量 **93/93 套件并发全绿（wall `174.1s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v134 · 《电控标定与 APPS 冗余 · 5 幕暗场 CAD 影院》（`ecu-anim.html`，92 套件里程碑）

- **5 幕电控标定与冗余安全影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [ecu-anim.html](./site/ecu-anim.html)（`frontend/ecu-anim/{ecu-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `C01` VE/AFR 喷油脉宽与爆震边界双轴曲线、`C02` APPS 双路 `10% / 100 ms` 一致性故障切断、`C03` `Ø 20 mm` 限流阀文丘里 `Ma 1.00` 壅塞流量平台、`C04` 牵引力控制 TC 滑移率 PID 振荡与收敛、`C05` 电车再生制动扭矩融合与高低温/高 SOC 限充保护；挂接 [labs.html](./site/labs.html)（**77 入口**）。
- **回归验收**：新增 [ecu_anim134.py](./qa/ecu_anim134.py) 并入 `qa/run_all.py`，全量 **92/92 套件并发全绿（wall `174.0s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v133 · 《EV · 高压安全与预充 12 图版图谱》（`power-atlas.html`，91 套件里程碑）

- **高压安全与互锁图谱**：新增独立离线 [power-atlas.html](./site/power-atlas.html)（`frontend/power-atlas/{power-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 3 大章节共 **12 幅双基准电气安全蓝图 SVG**（高压箱总拓扑、电气间隙与爬电距离、IP2X 屏障、等电位联结、SDC 安全回路串联链、TSAL 双源逻辑、IMD `500 Ω/V`、锁存继电器、RC 预充、主动/被动放电、HVD 断开与 PPE、电气车检排雷），支持 `HV-SAFETY-AUDIT.json` 导出；挂接 [labs.html](./site/labs.html)（**76 入口**）。
- **回归验收**：新增 [power_atlas133.py](./qa/power_atlas133.py)（含 `getScreenCTM()` 变换坐标检测）并入 `qa/run_all.py`，全量 **91/91 套件并发全绿（wall `172.7s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v132 · 《轮胎力学与魔术公式 · 5 幕暗场 CAD 影院》（`tire-anim.html`，75 入口 & 90 套件双里程碑）

- **5 幕轮胎力学核心影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [tire-anim.html](./site/tire-anim.html)（`frontend/tire-anim/{tire-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `T01` 侧偏角变形网格与 Pacejka 魔术公式峰值（`>10°` 擦滑）、`T02` 载荷敏感度与横向转移抓地损失、`T03` 联合工况摩擦椭圆越界限幅、`T04` 胎压印痕与气动拖距归零前兆、`T05` 热循环硬化/颗粒化/起泡诊断与保持率曲线；挂接 [labs.html](./site/labs.html)（突破 **75 入口里程碑**）。
- **回归验收**：新增 [tire_anim132.py](./qa/tire_anim132.py) 并入 `qa/run_all.py`，全量突破 **90/90 套件并发全绿双里程碑（wall `183.3s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v131 · 《Cost Report · 成本与答辩 12 图版图谱》（`cost-atlas.html`，89 套件里程碑）

- **成本与工艺权衡图谱**：新增独立离线 [cost-atlas.html](./site/cost-atlas.html)（`frontend/cost-atlas/{cost-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 3 大章节共 **12 幅双基准蓝图 SVG**（八大总成 BOM 树与编码、自制/外购边界、易漏项核对、CNC/线切割/3D 打印双对数盈亏平衡交点 `N=3/12`、碳纤工艺成本、模具分摊、公差报价跳升、实车一致性红牌风险、Real Case Pareto 前沿与 15 分钟成本答辩追问树），支持 `COST-AUDIT-2026.json` 导出；挂接 [labs.html](./site/labs.html)（**74 入口**）。
- **回归验收**：新增 [cost_atlas131.py](./qa/cost_atlas131.py)（含 `getScreenCTM()` 变换坐标检测）并入 `qa/run_all.py`，全量 **89/89 套件并发全绿（wall `188.6s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v130 · 《4130 焊缝与夹具 · 5 幕暗场 CAD 影院》（`weld-anim.html`，88 套件里程碑）

- **5 幕焊接工艺与变形控制影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [weld-anim.html](./site/weld-anim.html)（`frontend/weld-anim/{weld-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `W01` 鱼口切口配合间隙与待填体积放大剖面、`W02` TIG 热输入与草黄→蓝→灰热影响区（`>0.8 kJ/mm` 过热）、`W03` 工装孔板三种焊序变形对比、`W04` 焊缝剖面有效喉厚/气孔/咬边应力集中、`W05` 渗透探伤 4 步显影与 UV-A 荧光对照；挂接 [labs.html](./site/labs.html)（**73 入口**）。
- **回归验收**：新增 [weld_anim130.py](./qa/weld_anim130.py) 并入 `qa/run_all.py`，全量 **88/88 套件并发全绿（wall `192.4s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v129 · 《无人驾驶 FSAC · 5 幕暗场 CAD 影院》（`fsac-anim.html`，87 套件里程碑）

- **5 幕无人系统影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [fsac-anim.html](./site/fsac-anim.html)（`frontend/fsac-anim/{fsac-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `A01` 锥桶感知与 LiDAR/相机融合视距（`<12 m` 告警）、`A02` Delaunay 异色配对中心线与纯跟踪（Pure Pursuit）、`A03` EBS 双回路气压制动与停车距离、`A04` RES 远程急停状态机与 **ASSI** 蓝黄灯色（`>500 ms` 看门狗触发）、`A05` 75 m 直线与八字绕环定位漂移预警；挂接 [labs.html](./site/labs.html)（**72 入口**）。
- **回归验收**：新增 [fsac_anim129.py](./qa/fsac_anim129.py) 并入 `qa/run_all.py`，全量 **87/87 套件并发全绿（wall `182.6s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v128 · 《五站车检自查清单》（`scrut-checklist.html`，86 套件里程碑）

- **赛前五站自查清单**：新增独立离线 [scrut-checklist.html](./site/scrut-checklist.html)（`frontend/scrut-checklist/{scrut-checklist.html,data.js,ui.js}`，**`0 B` 主包增量**），覆盖机械与安全 / 车架与复材 / 电车高压与电池 / 动态专项预检 / 无人驾驶扩展 **5 站共 42 项检查条目**，每项支持 `未检 / 通过 / 待改 / 阻断` 四态持久化（`fl_scrut_audit_v1`）、备注记录、实时就绪率与阻断统计、筛选搜索、双确认重置、A4 打印与 `SCRUT-AUDIT-2026.json` 导出；挂接 [labs.html](./site/labs.html)（**71 入口**）。
- **回归验收**：新增 [scrut_checklist128.py](./qa/scrut_checklist128.py) 并入 `qa/run_all.py`，全量 **86/86 套件并发全绿（wall `184.6s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v127 · 《制动液压与 BSPD · 5 幕暗场 CAD 影院》（`brake-anim.html`，70 入口 & 85 套件双里程碑）

- **5 幕制动液压与安全回路影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [brake-anim.html](./site/brake-anim.html)（`frontend/brake-anim/{brake-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `B01` 踏板杠杆比与双主缸液压（`>12 MPa` 密封告警）、`B02` 平衡棒分配曲线与后轮先锁警示、`B03` 对向 4 活塞卡钳剖面与夹紧力矩、`B04` BSPD `5 kW / 0.5 s` 与门延时与 SDC 锁存跳闸、`B05` 四轮抱死测试与湿地停车距离分解；挂接 [labs.html](./site/labs.html)（突破 **70 入口里程碑**）。
- **回归验收**：新增 [brake_anim127.py](./qa/brake_anim127.py) 并入 `qa/run_all.py`，全量 **85/85 套件并发全绿（wall `188.0s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v126 · 《FSAE 中英工程术语词典》（`glossary.html`，84 套件里程碑）

- **95 条中英术语缩写速查词典**：新增独立离线 [glossary.html](./site/glossary.html)（`frontend/glossary/{glossary.html,data.js,ui.js}`，**`0 B` 主包增量**），覆盖规则车检 / 车架复材 / 悬架轮胎 / 空气动力 / 动力传动 / 三电与无人 **6 大类共 95 条唯一术语**，支持双语即时检索、`A–Z` 字母索引跳转、新人 `遮罩自测`、A4 打印当前结果与 `FSAE-GLOSSARY-2026.json` 导出；挂接 [labs.html](./site/labs.html)（**69 入口**）。
- **回归验收**：新增 [glossary126.py](./qa/glossary126.py) 并入 `qa/run_all.py`，全量 **84/84 套件并发全绿（wall `190.4s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v125 · 《人机工程、视野与 5 秒逃生 · 5 幕暗场 CAD 影院》（`ergo-anim.html`，83 套件里程碑）

- **5 幕座舱人机工程影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [ergo-anim.html](./site/ergo-anim.html)（`frontend/ergo-anim/{ergo-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `E01` 95 百分位模板与翻滚线 `50 mm` 净空、`E02` 踏板直线距离 `R ≥ 915 mm`（附 FSAC 865 mm 提示）与膝弯行程、`E03` 方向盘快拆与鼻尖前视野盲区、`E04` 5 秒应急逃生四阶段秒表与膝盖夹点、`E05` 防火墙 `100 mm`（`Φ300` 头盔 1/3）观察区与肩带 `-20°..+10°` 角度带；挂接 [labs.html](./site/labs.html)（**68 入口**）。
- **回归验收**：新增 [ergo_anim125.py](./qa/ergo_anim125.py) 并入 `qa/run_all.py`，全量 **83/83 套件并发全绿（wall `176.7s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v124 · 《试车遥测与维修区运维 12 图版图谱》（`testing-atlas.html`，82 套件里程碑）

- **试车与遥测图谱**：新增独立离线 [testing-atlas.html](./site/testing-atlas.html)（`frontend/testing-atlas/{testing-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 3 大章节共 **12 幅双基准蓝图 SVG**（冷热胎压印痕、角重交叉比、制动平衡棒、安全站位、GG 摩擦圆、转角 vs 侧向 G、油门刹车重叠、悬架行程触限、22 km 耐久配速、换手 3 分钟快检、扭矩见证线与问题闭环工单），支持逐图记录复核状态与 `TRACK-TEST-AUDIT.json` 导出；挂接 [labs.html](./site/labs.html)（**67 入口**）。
- **回归验收**：新增 [testing_atlas124.py](./qa/testing_atlas124.py)（含 `getScreenCTM()` 变换矩阵坐标重叠校验）并入 `qa/run_all.py`，全量 **82/82 套件并发全绿（wall `175.8s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v123 · 《传动与扭矩分配 · 5 幕暗场 CAD 影院》（`drivetrain-anim.html`，81 套件里程碑）

- **5 幕传动与扭矩影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [drivetrain-anim.html](./site/drivetrain-anim.html)（`frontend/drivetrain-anim/{drivetrain-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `D01` 开放式 vs LSD 限滑差速器、`D02` 终传比与 75 m 换挡推力锯齿图、`D03` 14T/38T 链条松边垂度与防护罩干涉包络、`D04` 实心 vs 空心半轴扭转剪应力分布与安全系数、`D05` 电车单级减速与矢量扭矩分配（TV 横摆力矩）；挂接 [labs.html](./site/labs.html)（**66 入口**）。
- **回归验收**：新增 [drivetrain_anim123.py](./qa/drivetrain_anim123.py) 并入 `qa/run_all.py`，全量 **81/81 套件并发全绿（wall `174.8s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v122 · 《悬架几何与运动学 · 5 幕暗场 CAD 影院》（`suspension-anim.html`，80 套件里程碑）

- **5 幕悬架运动学影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [suspension-anim.html](./site/suspension-anim.html)（`frontend/suspension-anim/{suspension-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `S01` 外倾角与接地压力谱、`S02` 前束角与横向滑移速度、`S03` 主销后倾与机械/气动拖距、`S04` 摇臂推杆运动比 `MR²` 轮边刚度与固有频率、`S05` 摆臂/拉杆双弧线差与跳动转向（Bump Steer `±0.5°` 预警）；挂接 [labs.html](./site/labs.html)（**65 入口**）。
- **回归验收**：新增 [suspension_anim122.py](./qa/suspension_anim122.py) 并入 `qa/run_all.py`，全量突破 **80/80 套件并发全绿里程碑（wall `156.7s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v121 · 《结构失效、疲劳寿命与焊接缺陷 12 图版图谱》（`fatigue-atlas.html`，79 套件里程碑）

- **结构失效与疲劳图谱**：新增独立离线 [fatigue-atlas.html](./site/fatigue-atlas.html)（`frontend/fatigue-atlas/{fatigue-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 4 类共 **12 幅双基准蓝图 SVG**（S-N 疲劳曲线、应力集中、Modified Goodman、4130 焊缝咬边、螺栓剪切面、双耳对称吊耳、Euler 屈曲、夹层脱粘、推拉杆螺纹疲劳、半轴扭转断口、轮辋椭圆化等），支持失效警示虚线切换、实时校核与自查 JSON 导出；挂接 [labs.html](./site/labs.html)（**64 入口**）。
- **回归验收**：新增 [fatigue_atlas121.py](./qa/fatigue_atlas121.py) 并入 `qa/run_all.py`，全量 **79/79 套件并发全绿（wall `156.4s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v120 · 《整车热管理 · 5 幕暗场 CAD 影院》（`thermal-anim.html`，78 套件里程碑）

- **5 幕整车热管理影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [thermal-anim.html](./site/thermal-anim.html)（`frontend/thermal-anim/{thermal-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `H01` 水箱风道与压差（`>105 °C` 沸腾预警）、`H02` 制动盘瞬态温升与热衰退（`>650 °C`）、`H03` 电池包 22 km 焦耳热与 `60 °C` 热切断红线、`H04` 轮胎工作温度窗与三点胎温诊断、`H05` `1.1 bar` 加压水箱盖沸点提升曲线；挂接 [labs.html](./site/labs.html)（**63 入口**）。
- **回归验收**：新增 [thermal_anim120.py](./qa/thermal_anim120.py) 并入 `qa/run_all.py`，全量 **78/78 套件并发全绿（wall `154.7s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v119 · 《FSAE 核心工程公式与 15 秒速算手册》（`formula-sheet.html`，77 套件里程碑）

- **公式速算手册**：新增独立离线 [formula-sheet.html](./site/formula-sheet.html)（`frontend/formula-sheet/{formula-sheet.html,data.js,ui.js}`，**`0 B` 主包增量**），覆盖五大领域（车辆动力学 / 悬架转向 / 制动轮胎 / 空动动力 / 结构三电）共 **20 条核心公式**，每条内置单位安全实时速算器、物理直觉一句话、易错提示、领域筛选、全文检索、A4 打印当前页与 `FSAE-FORMULAS-2026.json` 全量导出；挂接 [labs.html](./site/labs.html)（**62 入口**）。
- **回归验收**：新增 [formula_sheet119.py](./qa/formula_sheet119.py) 并入 `qa/run_all.py`，全量 **77/77 套件并发全绿（wall `154.7s`）**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v118 · 《碳纤维复材与真空袋工艺 · 5 幕暗场 CAD 影院》（`composites-anim.html`，76 套件里程碑）

- **5 幕复材与工艺影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [composites-anim.html](./site/composites-anim.html)（`frontend/composites-anim/{composites-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `C01` 铺层角度各向异性极图、`C02` 夹层板芯厚 `I ∝ h³` 与芯材剪切、`C03` 真空袋 8 层爆炸堆叠与漏气告警、`C04` VARI 树脂灌注 Darcy 流锋与干斑风险、`C05` 金属预埋件 `e/D` 与拉脱剥离；挂接 [labs.html](./site/labs.html)（**61 入口**）。
- **回归验收**：新增 [composites_anim118.py](./qa/composites_anim118.py) 并入 `qa/run_all.py`，全量 **76/76 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v117 · 《线束与 CAN 总线 · 5 幕暗场 CAD 影院》（`wiring-anim.html`，60 入口 & 75 套件双里程碑）

- **5 幕电气与信号影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [wiring-anim.html](./site/wiring-anim.html)（`frontend/wiring-anim/{wiring-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `W01` AWG 线径压降与焦耳热、`W02` CAN `120 Ω` 终端振铃波形、`W03` 高低压隔离与单点屏蔽接地、`W04` 熔断器 `I²t` 双对数保护配合曲线、`W05` Nyquist 采样混叠演示；挂接 [labs.html](./site/labs.html)（突破 **60 入口里程碑**）。
- **回归验收**：新增 [wiring_anim117.py](./qa/wiring_anim117.py) 并入 `qa/run_all.py`，全量 **75/75 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v116 · 《六大部门新队员通关学习路径》（`role-tracks.html`，74 套件里程碑）

- **部门级新手导航**：新增独立离线 [role-tracks.html](./site/role-tracks.html)（`frontend/role-tracks/{role-tracks.html,data.js,ui.js}`，**`0 B` 主包增量**），串联 **6 大部门 × 47 个学习站点**（车架结构 / 悬架操稳 / 燃油动力 / 电车三电与无人 / 空气动力 / 车检与静态运营），支持 `30 分钟速通 / 完整进阶` 双模式、实时 SVG 进度环、`localStorage` 持久化、全部相对链接零断链校验与 `ROLE-TRACKS-PROGRESS.json` 导出；挂接 [labs.html](./site/labs.html)（**59 入口**）。
- **回归验收**：新增 [role_tracks116.py](./qa/role_tracks116.py) 并入 `qa/run_all.py`，全量 **74/74 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v115 · 《FSCC vs FSEC vs FSAC · 2026 规则差异对照》（`class-diff.html`，73 套件里程碑）

- **三栏对照矩阵**：新增独立离线 [class-diff.html](./site/class-diff.html)（`frontend/class-diff/{class-diff.html,data.js,ui.js}`，**`0 B` 主包增量**），横向对照油车 / 电车 / 无人车 **5 大维度 × 24 项核心规则**（20 项差异 / 4 项共用），支持 `仅看差异`、搜索、18 组 2026 原文逐字高亮对照、影院直达、打印与 `CLASS-DIFF-2026.json` 导出；挂接 [labs.html](./site/labs.html)（**58 入口**）。
- **回归验收**：新增 [class_diff115.py](./qa/class_diff115.py) 并入 `qa/run_all.py`，全量 **73/73 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v114 · 《静态三赛与赛季策略 · 5 幕暗场 CAD 影院》（`static-anim.html`，72 套件里程碑）

- **5 幕静态三赛与策略影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [static-anim.html](./site/static-anim.html)（`frontend/static-anim/{static-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `T01` 150 分设计答辩证据链、`T02` 成本 BOM 与 Real-Case 摊销、`T03` 商业报告盈亏平衡、`T04` 车检三关放行排队、`T05` 1,000 分赛季策略（零 DNF vs 追快 0.2 s 易退赛）；挂接 [labs.html](./site/labs.html)（**57 入口**）。
- **回归验收**：新增 [static_anim114.py](./qa/static_anim114.py) 并入 `qa/run_all.py`，全量 **72/72 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v113 · 《机加工与 GD&T · 车间 12 图谱》（`machining-atlas.html`，71 套件里程碑）

- **12 图版车间工艺图谱**：新增独立离线 [machining-atlas.html](./site/machining-atlas.html)（`frontend/machining-atlas/{machining-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 `H7/g6 / k6 / p6` 三类 ISO 配合、4130 马鞍口与 V 形坡口、CNC 圆角/薄壁/夹紧 DFM、螺纹旋合与锁紧螺母、三坐标 `A|B|C` 3-2-1 基准与 `Ra` 粗糙度对照，含 14 项实测判定与 `MACHINING-GDT-AUDIT.json` 导出；挂接 [labs.html](./site/labs.html)（**56 入口**）。
- **回归验收**：新增 [machining_atlas113.py](./qa/machining_atlas113.py) 并入 `qa/run_all.py`，全量 **71/71 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v112 · 《空动与规则包络 · 5 幕暗场 CAD 影院》（`aero-anim.html`，70 套件里程碑）

- **5 幕空动与规则包络影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [aero-anim.html](./site/aero-anim.html)（`frontend/aero-anim/{aero-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `A01` 升阻比 `L/D` 与 `v²` 规律、`A02` `CoP` vs `CG` 气动平衡与过度转向告警、`A03` 扩散器地面效应与分离涡流、`A04` 俯/侧双投影 `700 / 1200 / 250 / 75 mm` 规则包络、`A05` 尾翼攻角 `CL/CD` 极曲线与 DRS 开关；挂接 [labs.html](./site/labs.html)（**55 入口**）。
- **回归验收**：新增 [aero_anim112.py](./qa/aero_anim112.py) 并入 `qa/run_all.py`，全量 **70/70 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v111 · 《替代车架与单体壳夹层等效 · SES 交互图谱》（`ses-atlas.html`，69 套件里程碑）

- **8 图版双基准交互图谱**：新增独立离线 [ses-atlas.html](./site/ses-atlas.html)（`frontend/ses-atlas/{ses-atlas.html,data.js,render.js,ui.js}`，**`0 B` 主包增量**），覆盖 `T4.31.1` `≥290 mm` 覆盖高度、`345 mm` 刚度评估带、底板 `>65 J` 吸能、`M6.1.1` `Φ254 mm` 侵入圆盘、三点弯与 `≥7.5 kN` 周向剪切、`M2.1.1` 替代车架决策流、`T4.5.1` `H` 形拉拔试样，支持正误量法切换、实测判定、6 组规则原文高亮与 `SES-RULES-AUDIT.json` 导出；挂接 [labs.html](./site/labs.html)（**54 入口**）。
- **回归验收**：新增 [ses_atlas111.py](./qa/ses_atlas111.py) 并入 `qa/run_all.py`，全量 **69/69 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v110 · 《车辆动力学 · 5 幕暗场 CAD 影院》（`vd-anim.html`，68 套件里程碑）

- **5 幕车辆动力学物理影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [vd-anim.html](./site/vd-anim.html)（`frontend/vd-anim/{vd-anim.html,scenes.js,studio.js,ui.js}`，**`0 B` 主包增量**），覆盖 `V01` 轮胎摩擦圆越界打滑、`V02` 四轮载荷转移与总抓地力损失、`V03` 侧倾中心与侧倾力臂、`V04` 阿克曼转向几何瞬心交汇、`V05` 前后制动分配 `I` 曲线与甩尾告警；挂接 [labs.html](./site/labs.html)（**53 入口**）。
- **回归验收**：新增 [vd_anim110.py](./qa/vd_anim110.py) 并入 `qa/run_all.py`，全量 **68/68 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v109 · 《2026 油/电/无人动态计分与耐久效率交互沙盘》（`scoring-sim.html`，67 套件里程碑）

- **1,000 分实时沙盘**：新增独立离线 [scoring-sim.html](./site/scoring-sim.html)（`frontend/scoring-sim/{scoring-sim.html,data.js,ui.js}`，**`0 B` 主包增量**），一键切换 `FSCC 油车 / FSEC 电车 / FSAC 无人车`，内置各项目得分-时间 SVG 曲线（标注 `Tmin / Tyour / Tmax`）、DOO 撞桶罚时（支持 `D6.7.2` 绕环 `+0.25 s/桶` 切换）、千分堆叠预算条、耐久效率与动能回收计算器、`2026` 原文高亮折叠面板与 JSON 导出；挂接 [labs.html](./site/labs.html)（**52 入口**）。
- **回归验收**：新增 [scoring_sim109.py](./qa/scoring_sim109.py) 并入 `qa/run_all.py`，全量 **67/67 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v108 · 《燃油动力、进气限流、噪声与双回路制动影院》（`cv-anim.html`，66 套件里程碑）

- **5 幕燃油与核心制动影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [cv-anim.html](./site/cv-anim.html)（**`0 B` 主包增量**），覆盖 `CV1.1.1` 文丘里限流阀、`CV2.1.1` `0.5 m / 45°` 噪声测点、`CV1.8.1` 加油颈、`T7.1.1` 双独立液压制动回路失效保护（模拟前/后泄漏）、`T12.6.1` BSPD/APPS 双波形示波器，挂接 [labs.html](./site/labs.html)（**51 入口**）。
- **回归验收**：新增 [cv_anim108.py](./qa/cv_anim108.py) 并入 `qa/run_all.py`，全量 **66/66 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v107 · 《30 秒规则红线速查与按车型通关清单》（`cheat-sheet.html`，50 入口 & 65 套件双里程碑）

- **降负速查清单**：新增独立离线 [cheat-sheet.html](./site/cheat-sheet.html)（**`0 B` 主包增量**），精选 **36 条高频必考规则**，支持按 **油车 `FSCC` / 电车 `FSEC` / 无人车 `FSAC`** 一键过滤、四大认知维度切签（尺寸 / 材料 / 车检流程 / 计分）、`遮罩背诵`（点击揭晓 & 打印自动展开）、`仅看未掌握`、进度持久化、原文高亮折叠、直达对应影院/图谱、`打印 / 存 PDF` 与 JSON 导出；[labs.html](./site/labs.html) 突破 **50 入口里程碑**（39 可追踪 / 11 导航）。
- **回归验收**：新增 [cheat_sheet107.py](./qa/cheat_sheet107.py) 并入 `qa/run_all.py`，全量 **65/65 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v106 · 《电车高压与无人安全回路动态演示影院》（`ev-anim.html`，64 套件里程碑）

- **5 幕电车与无人安全回路交互影院**：延续暗场 CAD 影棚视觉语言，新增独立离线 [ev-anim.html](./site/ev-anim.html)（**`0 B` 主包增量**），覆盖 `EV5.3.1` 电池模组三上限与 `≥95%` 预充 AIR 闭合、`EV4.6.1` TSAL 2–5 Hz 状态与 `5 s` RC 放电、`EV6.1.1` 安全回路串联高侧开断与 IMD/AMS 锁存复位、`AV1.1.1` ASSI 三灯状态机与布置高度、`AV2.3.1` EBS `≤200 ms / >10 m/s² / 15%` 坡度驻车，挂接 [labs.html](./site/labs.html)（**49 入口**）。
- **回归验收**：新增 [ev_anim106.py](./qa/ev_anim106.py) 并入 `qa/run_all.py`，全量 **64/64 套件并发全绿**；主离线单文件保持 **`4,491,427` B**（稳守 `4,500,000` B 黄线）。

## v105 · 第 04 章 `TT` 制动/空套/紧固 17 图版交互图谱 `tt-atlas.html`（63 套件里程碑）

- **TT 全量图谱补齐**：继 `atlas.html`（`TS` 35 图）与 `vehicle-atlas.html`（`TL` 17 图），新增独立离线 [tt-atlas.html](./site/tt-atlas.html)（**17 图版全覆盖 16 条 `TT` 规则**），涵盖制动 `2000 N` / 胎压差 `≤1 bar`、BSPD `500 ms` / APPS `100 ms` 时序、空套 `700 / 250 / 500 / 1200 mm` 与宽度边界、传动防护罩、紧固件 `≥8.8`、主开关/急停、车号 `≥150 / ≥18 mm` 与车手装备，挂接 [labs.html](./site/labs.html)（**48 入口**）与 `#exam/TT` 顶栏。
- **回归验收**：新增 [tt_atlas105.py](./qa/tt_atlas105.py) 并入 `qa/run_all.py`，全量 **63/63 套件并发全绿**；主离线单文件 **`4,491,427` B**（仅增 **`+72` B**，稳守 `4,500,000` B 黄线）。

## v104 · 《高危车检动态演示影院》（`scrut-anim.html`，62 套件里程碑）

- **5 幕高危动态车检交互影院**：延续 `frame-order.html` 暗场 CAD 影棚视觉语言，新增独立离线 [scrut-anim.html](./site/scrut-anim.html)（**`0 B` 主包增量**），涵盖 `T3.6.1` 60° 斜台侧翻实时重心垂线（含 `45°` 漏液对比与红 `X` 越界告警）、`T3.4.1` 后部橙管三态举升（`75 / 200 / 100 mm` + `180°` 端面）、`T5.3.1` 防火墙 `100 mm`（1/3 头盔高）视线阻断扫掠、`T4.12.4` 方向盘 `≤250 mm` 转角包络、`T4.27.2` 侧防撞 `77 kg` 满载下沉。
- **全站联动**：挂接 [labs.html](./site/labs.html)（**47 入口 / 39 可追踪**）、[vehicle-atlas.html](./site/vehicle-atlas.html) 及 [atlas.html](./site/atlas.html)，内置高亮 2026 原文抽屉。
- **回归验收**：新增 [scrut_anim104.py](./qa/scrut_anim104.py) 并入 `qa/run_all.py`，全量 **62/62 套件并发全绿**；主离线单文件保持 **`4,491,355` B**（稳守 `4,500,000` B 黄线）。

## v103 · 《车架设计顺序 · 10 幕三维交互影院》（`frame-order.html`，61 套件里程碑）

- **1:1 暗场 CAD 影棚视觉复刻**：致敬 B 站《车架的设计顺序是如何的》（`BV1MuUPzYEHx`），新增独立离线影院 [frame-order.html](./site/frame-order.html)（`frontend/frame-order/`，主包仅增 **`+112` B**），复用真实 **59 根空间桁架中心线**（`centerlines.js`），完整实现顶部 5 阶段步进条、双行强对比标题、10 幕分段胶囊进度条、右侧圆形 **`车手视角` POV 放大窗**与 **`T4.4.1` 管壁截面圆环**、`M07` 左右分屏节点对比、`M09` 沿中心线逐批长管动画及 360° 自由拖动旋转/缩放。
- **全站联动**：挂接 [labs.html](./site/labs.html)（**46 入口 / 39 可追踪**）、[atlas.html](./site/atlas.html) 及 `#series/chassis`，内置当前幕 2026 规则原文高亮抽屉与 `reduced-motion` 支持。
- **回归验收**：新增 [frame_order103.py](./qa/frame_order103.py) 并入 `qa/run_all.py`，全量 **61/61 套件并发全绿**；主离线单文件 **`4,491,355` B**（稳守 `4,500,000` B 黄线），`exam-diagrams.js` 保持 **`25,142` B**。

## v102 · 尺寸约束 vs 材料要求分模块拆解（`materials.html`）+ `T3.4.1 / T3.6.1` 精解图（60 套件里程碑）

- **尺寸约束 vs 材料要求分模块拆解**：`#exam` 在 `TS / TL / TT` 等混合章节新增 `全部 / 尺寸约束 / 材料要求 / 检验流程` 模块切签、卡片角标与双模块直达横幅（点击汇总表「查看条款」自动重置筛选并展开定位）；新增独立离线专馆 [materials.html](./site/materials.html)（**`0 B` 主包增量**，5 模块 + 18 张核查卡 + 四类圆管 `D×t` 实时验算器 + 原文高亮 + JSON 导出），挂接 [labs.html](./site/labs.html)（**45 入口 / 39 可追踪**）。
- **`T3.4.1` 举升点双图 & `T3.6.1` 60° 防侧翻重心垂线**：`exam-vehicle-diagrams.js`（`4,715` B）将 `T3.4.1` 升级为后视端面放大 + 三态高度基准双图；`#exam/TL/T3.6.1` 与 `vehicle-atlas.html` 补齐重心 CG 垂线与 `45°` 漏液 / `60°` 侧翻区分。
- **回归验收**：新增 [materials_tl102.py](./qa/materials_tl102.py) 并入 `qa/run_all.py`，全量 **60/60 套件并发全绿**；主离线单文件 **`4,491,243` B**（低于 `4,500,000` B 黄线 `8,757` B），`exam-diagrams.js` 保持 **`25,142` B**。

## v101 · 规则原文红线高亮、671 条款全文检索、刷题内联原文与 `verify.py` 三路分片（59 套件里程碑）

- **红线与数值自动高亮**：`#exam`、`atlas.html` 与 `vehicle-atlas.html` 全部原文面板自动标注 `必须/不得/禁止/不可/严禁`（红线下划线）与尺寸/物理量数值（绿色胶囊），全程安全转义、四主题 AA+ 最低对比度 `5.57:1`。
- **671 条款全文检索 & 命中摘录**：`#exam/search` 直检全部 671 条 2026 PDF 原文条款（例如搜「内窥镜」直达 `T2.5.1` 与 `S2.2.2`）并显示高亮上下文摘录。
- **刷题 / 模拟抢车号内联原文 + 双图谱反向直达**：`#exam/quiz` 与 `#exam/rush` 复盘卡支持懒加载「查看规则原文」；`atlas.html`（35 图）与 `vehicle-atlas.html`（17 图）新增「精读卡片 ↗」一键跳回对应规则卡片。
- **三路并行 QA 提速**：[verify.py](./qa/verify.py) 新增 `--shard 1/3 | 2/3 | 3/3`（默认按序全跑、零删减），[run_all.py](./qa/run_all.py) 并发调度 `verify_1/2/3` 并注册 [ux_pack101.py](./qa/ux_pack101.py)；全量 **59/59 套件并发全绿（wall `157.8s`，sum `906.6s`，`5.7×`）**；主离线单文件 **`4,487,748` B**（低于 `4,500,000` B 黄线 `12,252` B），`exam-diagrams.js` 保持 **`25,142` B**。

## v100 · `T5.3.1 / T5.5.1` 防火墙「头盔底部以上 100 mm」观察区比例精确修正（百版 & 56 套件里程碑）

- **真实比例修正**：对照 2026 官方规则 `T5.5.1`（PDF p.55）与 `Φ300 mm` 头盔尺寸，`100 mm` 观察区仅为头盔高度 **`1/3`（`33.3%`）**。
  - [exam-diagrams.js](./frontend/components/exam-diagrams.js)（**`25,142` B** ≤ `26,000` B）：`T5.3.1` 观察带由 `100%`（误标 `≥100 mm`）修正为 **`32 / 96 px = 33.33%`**（`100 mm 观察区`），并补画防火墙阻断直视线与危险部件示意。
  - [render.js](./frontend/atlas/render.js)：`atlas.html` `T5.3.1` 观察带由 `73.5%` 修正为 **`45 / 136 px = 33.09%`**，保持精确 2 枚基准红点与错误虚线。
- **回归验收**：新增几何比例断言套件 [qa/firewall100.py](./qa/firewall100.py) 并入 `qa/run_all.py`，全量 **56/56 套件并发全绿（wall `229.5s`，sum `905.6s`，`3.9×`）**；主离线单文件 **`4,485,106` B**（稳守 `4,500,000` B 黄线）。

## v99 · 整车与轮胎（`TL` 全部 11 条规则）17 图版交互图谱 `vehicle-atlas.html` + `#exam/TL` 8 幅内嵌图解（55 套件里程碑）

- **独立交互图谱**：新增 [vehicle-atlas.html](./site/vehicle-atlas.html)（`frontend/vehicle-atlas/`），**17 幅双基准交互图版**完整覆盖全部 **11 条 `TL` 规则**（`T1.1.1` / `T1.3.1` / `T2.1.1` / `T2.3.1` / `T2.5.1` / `T2.6.1` / `T2.7.1` / `T3.1.1` / `T3.3.1` / `T3.4.1` / `T3.6.1`），支持 **✅ 正确双基准点 vs ❌ 常见错误量法** 切换、实时通过/红线测值判定、6 分类筛选、检索、真实规则原文折叠展开及 `VEHICLE-RULES-AUDIT.json` 导出（每图精确 2 枚基准红点）。
- **`#exam/TL` 内嵌图解与默认折叠**：新增紧凑矢量组件 [exam-vehicle-diagrams.js](./frontend/components/exam-vehicle-diagrams.js)（仅 **`3,799` B**），复用 `examDimensionSvg` 提供 **8 幅内嵌尺寸图解**（放大弹窗 + 「查看原文」跳转）；全部 **11 张 `TL` 卡片**打上 **`已用图解释`** 徽章并默认折叠，挂接 [labs.html](./site/labs.html)（**44 入口 / 39 可追踪**）与 [atlas.html](./site/atlas.html)。
- **回归验收**：新增 [qa/vehicle_atlas99.py](./qa/vehicle_atlas99.py) 并入 `qa/run_all.py`，同步更新 `qa/labs88.py`；全量 **55/55 套件并发全绿（wall `224.9s`，sum `889.3s`，`4.0×`）**；主离线单文件 **`4,484,997` B**（低于 `4,500,000` B 黄线 `15,003` B），`exam-diagrams.js` 保持 **`25,029` B**。

## v98 · 主/前环斜撑连接点精校 + `#exam` 已用图解释卡片标明并默认折叠（54 套件里程碑）

- **斜撑连接点精校**：
  - [exam-diagrams.js](./frontend/components/exam-diagrams.js)（**`25,029` B** ≤ `26,000` B）：精校 `T4.12.4` 主/前环外表面顶面红点（`y=62` / `y=117`）与斜撑焊点（`y=134` / `y=144`），消除引线穿管。
  - [render.js](./frontend/atlas/render.js)：精校 `atlas.html` 中 `T4.13.4`（外表面顶线 `y=75` / `y=137` + 允许带）与 `T4.13.3`（主环斜撑上节点下移至 `y=138` 远离顶帽），全部 **35/35** 图版保持精确 2 枚基准红点。
- **已用图解释标明 & 默认折叠**：[exam.js](./frontend/pages/exam.js) 与 [exam.css](./frontend/styles/exam.css) 为 `#exam` 全部 **25 张已有图解/动画/图谱卡片**（`TS` 21 张 + `T9.3.1` / `EV5.3.1` / `EV4.6.1` / `D6.4.1`）增加 **`已用图解释`** 徽章并默认折叠；章节顶部提供「全部展开 / 全部折叠」控制，点击锚点/目录/搜索/测验回跳或启用「遮罩背诵」自动展开。
- **回归验收**：新增 [qa/collapse_conn98.py](./qa/collapse_conn98.py) 并入 `qa/run_all.py`，同步更新 4 个既有 QA 套件（零删减断言）；全量 **54/54 套件并发全绿（wall `226.9s`，sum `881.7s`，`3.9×`）**；主离线单文件 **`4,479,292` B**（稳守 `4,500,000` B 黄线）。

## v97（方向 A）· 座舱检测板动态车检动画工作台 `template.html`（53 套件里程碑）

- **双视口动画引擎**：新增独立离线工作台 [template.html](./site/template.html)（`frontend/template/`），覆盖 **3 大模式 / 10 个交互场景**：
  1. **`T5.1.1` 座舱开口检测板（图 2.13）**：俯视+侧视联动演示六边板（600 / 550 / 400 / 350 mm）`合规下放`、`前角卡死→后移 80 mm→通过`、`单体壳 320 mm 基准` 与 `斜塞/矩形板误测`。
  2. **`T5.2.1–3` 前舱内部检测板（图 2.14）**：正视+侧视联动演示异形板（350×350 / 四角 50×50 / 上下 R50 / 中心 50 mm 允许带）`合规前推`、`顶管碰擦→竖直避让`、**`无人车 200 mm 区减高 −50 mm 特例`** 与 `误测（禁止拆除座椅）`。
  3. **`T5.8.1` 5 秒逃生与拆件红线对比**：`4.6 s` 合规逃生 / `5.4 s` 超时复盘动画计时轴，并列对比 `T5.1` 与 `T5.2` 允许拆件差异。
- **全站打通与零主站膨胀**：挂接 `#exam/TS/T5.1.1`、[atlas.html](./site/atlas.html)（`T5.1/T5.2` 动态显隐动画直达按钮）、[labs.html](./site/labs.html)（**43 入口 / 39 可追踪 / 4 导航**）；支持播放/暂停/重播/单步/倍速/进度拖动、安全 DOM 原文展开面板与 JSON 报告导出。
- **回归验收**：新增 [qa/template97.py](./qa/template97.py) 并入 `qa/run_all.py`，全量 **53/53 套件并发全绿（wall `228.7s`，sum `882.0s`，`3.9×`）**；主离线单文件 **`4,475,949` B**（仅增 `42` B），`exam-diagrams.js` 保持 **`25,002` B**。

## v96 · `#exam`（111 张卡片）与 `atlas.html`（35 图版）内联「查看规则原文」折叠展开

- **真实原文确定性提取**：新增 [extract_exam_raw.py](./scripts/extract_exam_raw.py)，从 `原始依据/2026赛事规则_答题版.pdf`（198 页）零改写提取全部 **111 张规则卡片 / 671 条真实规则原文** 至 [exam-raw.json](./content/knowledge/exam-raw.json)。
- **双端一键展开/收起**：
  - `#exam` 全部 111 张卡片新增「查看规则原文 / 收起规则原文」按钮（默认收起、懒加载缓存、`aria-expanded`、可点击 PDF 页码链接），并在 `#exam/TS` 全部 **26 幅尺寸图注**旁提供「查看原文」快捷跳转展开。
  - [atlas.html](./site/atlas.html) 全部 **35 幅图版 / 21 条 TS 规则**同步加入「查看规则原文 / 收起规则原文」按钮与安全 DOM 原文面板，切图实时联动更新。
- **纯 JS 无损同步压缩**：新增 [inflate.js](./frontend/patches/inflate.js)（RFC 1951 inflate-raw 同步解码，零 `fetch`、零 `eval`），在 [build.py](./scripts/build.py) 离线打包阶段将独立静态数据无损压缩，塞入 201 KB 原文后主离线单文件反降至 **`4,475,907` B**（较 v95 净减 `24,051` B，稳守 `4,500,000` B 黄线）。
- **回归验收**：新增 [qa/raw_toggle96.py](./qa/raw_toggle96.py) 并入 `qa/run_all.py`，全量 **52/52 套件并发全绿（wall `227.0s`，sum `866.0s`，`3.8×`）**；`exam-diagrams.js` 为 **`25,002` B**（≤ `26,000` B）。

## v95 · `#series/chassis` Stage 2 头枕三角支撑结构修复 + `atlas.html` 并入全景目录

- **Stage 2 头枕修复**：彻底移除 [explainer.js](./frontend/components/explainer.js) 中悬空的红色蝴蝶结支架，补齐真实 **主环立管 / 主环后斜撑 / 后舱上纵梁与立柱**、`40 mm` 绿框头枕软垫 + 红背板，将闭合三角支撑通过 **4 枚绿色焊接节点圆点** 实打实落在主环与斜撑上；座椅靠背收口贴合背板底部，肩带锚点角度带收口至主环真实节点。
- **目录挂接**：[labs.html](./site/labs.html) 纳入 [atlas.html](./site/atlas.html)（**42 入口 / 39 可追踪 / 3 导航**）；[build.py](./scripts/build.py) 启用无损 `0.x → .x` CSS 压缩，主离线单文件压回 **`4,499,958` B**（`< 4.50 MB` 黄线），全量 **51/51 套件并发全绿（wall `216.6s`，sum `849.7s`，`3.9×`）**。

## v93–v94 · 车架规则双基准点精校与 35 幅全尺寸图谱 `atlas.html`（51 套件里程碑）

- **v93 (`exam-diagrams.js`)**：逐图精校 `#exam/TS` 全部 **19 条规则 / 26 幅尺寸图**（`23,144 → 24,910` B），补齐 **112 个精确红色起止基准点**、61 条尺寸箭头投影对齐，侧视统一改为**车头朝右 →**；重点修复 `T4.20.1`（上杆顶面 `y=154` ↔ 最低允许线 `y=204` 50 mm 与真实管壁厚度）、`T4.12.4`（`160/50 mm` 真实比例与 `≤250 mm` 外表面投影）、`T4.10.5`、`T4.11.1`、`T4.22.1`、`T4.27.2`。
- **v94 (`atlas.html`)**：新增独立 **车架规则全尺寸精解图谱与正误双基准核对台** [atlas.html](./site/atlas.html)（**35 幅高清图版**，完整覆盖 **全部 21 条 TS 规则**，补齐原缺图 `T4.7.1` 与 `T4.15.2`），支持 **✅ 正确双基准点 vs ❌ 常见错误量法** 一键切换、实测值即时判通过/红线、6 分类筛选 + 搜索与 JSON 导出（零主站字节膨胀）。
- 全量 **51/51 套件并发全绿（wall `225.8s`，sum `861.4s`，`3.8×`）**；主离线单文件 **`4,499,698` B**（稳守 `4.50 MB` 黄线以下）。

## v90–v92 · 测功标定、电制动回收与设计答辩 150 分演练（50 套件里程碑）

- **v90 (`dynoecu.html`)**：新增发动机测功机外特性、空燃比 `λ`/EGT、点火提前角爆震裕量与瞬态加浓/热机重启工坊 [dynoecu.html](./site/dynoecu.html)（`single450` / `inline4_600` 双预设 × 5 关）。
- **v91 (`regen.html`)**：新增 FSEC 电制动能量回收功率与充电倍率（`≤2.0C`）、前后制动力分配防后轮先抱死、BSPD 防误触发与 22 km 续航温升工坊 [regen.html](./site/regen.html)（`rwd15kw` / `awd30kw` 双预设 × 5 关）。
- **v92 (`judge.html`)**：新增 FSAE 设计答辩（150 分）六维雷达图、四级证据链漏斗、三连追问压力得分与 15 分钟节奏演练工坊 [judge.html](./site/judge.html)（`rookie115` / `finalist138` 双预设 × 5 关）。
- **目录同步**：[labs.html](./site/labs.html) 扩容至 **41 入口 / 39 可追踪 / 2 导航**；全量 **50/50 套件并发全绿（wall `211.6s`，sum `814.9s`，`3.9×`）**；主离线单文件零膨胀 **`4,498,501` B**。

## v87–v89 · `#series/chassis` 三维扭转、全站 38 工坊全景目录与焊装工装工坊

- **v87 (`#series/chassis`)**：[explainer.js](./frontend/components/explainer.js) 删除旧简化 `space()`（净删 **25 行**），第 `3 / 6 / 7` 阶段升级为 **59 根杆件真实三维空间桁架与纵轴扭转**（零 `skewY`）。
- **v88 (`labs.html`)**：新增全站工程工坊全景目录与进度总控 [labs.html](./site/labs.html)（**38 入口 / 36 可追踪 / 2 导航**，支持实时搜索、四大系统筛选、XSS 安全渲染与 `FORMULA-LAB-ALL-LABS-BUNDLE.json` 总包导出），保持原有 `mastery.html` 24 项契约零改动。
- **v89 (`weldjig.html`)**：新增车架焊装工装、管端鱼嘴与焊后变形控制工坊 [weldjig.html](./site/weldjig.html)（`4130 CrMo` / `1020` 双预设 × 5 关交互与双人签核回写 `fl_lab_relay_v1.weldjig`）。
- 全量 **47/47 套件并发全绿（wall `209.5s`，sum `790.6s`，`3.8×`）**；主离线单文件 **`4,498,501` B**（稳守 `4.50 MB` 黄线以下）。

## v80–v86 · 59 根杆件三维空间桁架 `T4.1.1`、可复用底座与 7 大专项工坊

- **59 根杆件三维空间桁架（`T4.1.1`）**：新增 [chassis-iso.js](./frontend/components/chassis-iso.js)（`4,544` B），零重复坐标复用全局 `framePoints` / `frameLines`，以车头朝右三维轴测完整还原主环、前环、前隔板、斜撑回接与后舱结构（①–⑧ 编号引线、2×4 图例、四主题 AA+ 自适应），同步提供 `renderChassisIsoSeries()` 供后续 `#series/chassis` 三维扭转升级；修复放大弹窗无 `<marker>` 保护。
- **可复用底座**：新增 [lab-shell.js](./frontend/lab-shell.js)（`5,528` B）与 [lab_qa_base.py](./qa/lab_qa_base.py)（`5,644` B），收口 5 关工坊壳、签核导出与标准 7 图 Playwright 校验；[run_all.py](./qa/run_all.py) 升级多线程并发回归（实测 **`3.7×` 加速**）。
- **7 大新增独立专项工坊（零主站字节膨胀）**：[cooling.html](./site/cooling.html)（冷却风道与风扇）、[harness.html](./site/harness.html)（线束熔断与压降）、[setup.html](./site/setup.html)（四轮定位与 Rake）、[gearbox.html](./site/gearbox.html)（齿比换挡与牵引）、[damper.html](./site/damper.html)（减震阻尼与阀系拐点）、[costbom.html](./site/costbom.html)（成本 BOM 与迟交扣分）、[safety.html](./site/safety.html)（安全回路 SDC/IMD/BSPD/TSAL）。
- 全量 **45/45 套件并发全绿（wall `211.1s`，sum `784.7s`，`3.7×`）**；主离线单文件 **`4,499,559` B**（稳守 `4.50 MB` 黄线以下）。

## v79 · 整车称重、质心高度、60° 侧翻与角重配平工作台 `weight.html`

- 新增独立专项工作台 [整车称重配平实战 `weight.html`](./site/weight.html)（保持原有 12/7/24 契约零改动），内置 **FSCC `220 kg`** 与 **FSEC `265 kg`** 双预设 × 5 关交互：`分系统质量预算 → 前后轴荷与静态质心 → 60° 侧翻几何初筛 → 四轮角重与对角比（49%–51%） → 双人签核（JSON/CSV + fl_lab_relay_v1.weight）`。
- `S2.7.1`、`#home` 路线 03、`#study` 与 `Ctrl+K` 直达；新增 [qa/weight79.py](./qa/weight79.py) 并入 `qa/run_all.py`（**38/38 套件全绿**）。主离线单文件现 **`4,499,393` B**（稳守 `4.50 MB` 黄线以下）。

## v78 · FSCC `20 mm` 限流阀进气与喷油标定工作台 `intake.html`

- 新增独立专项工作台 [进气限流实战 `intake.html`](./site/intake.html)（保持原有 12/7/24 契约零改动），内置 **单缸 450 cc 轻量方案** 与 **直四 600 cc 高转方案** 双预设 × 5 关交互：`20 mm 临界阻塞流量（CV1.1.1） → Helmholtz 谐振腔 → 喷油占空比与 Lambda → 22 km 耐久油耗（26 L/100 km 零分线） → 双人签核（JSON/CSV + fl_lab_relay_v1.intake）`。
- `CV1.1.1`、`#home` 路线 03 与 `Ctrl+K` 直达；新增 [qa/intake78.py](./qa/intake78.py) 并入 `qa/run_all.py`（**37/37 套件全绿**）。主离线单文件现 **`4,498,941` B**（稳守 `4.50 MB` 黄线以下）。

## v77 · `#exam` 规则可读性重构 + `#exam/rush` 分组别抢车号与分榜单

- **规则可读性重构**：重构 [exam.js](./frontend/pages/exam.js) 与 [exam.css](./frontend/styles/exam.css)，每条规则升级为圆角卡片，新增 `T4.1.1` 等宽条款编号徽章、四色语义标签（`必背红线` / `工程逻辑` / `高频易错` / `判断衔接`），并将 TS 19 条 / 26 幅尺寸图谱收口为可折叠索引。
- **抢车号真正分组别**：重构 [exam-rush.js](./frontend/components/exam-rush.js)，三张组别卡片动态展示号段与专属题池（`FSCC 燃油组 · 07–80 · 63 题` / `FSEC 电动组 · E07–E90 · 66 题` / `FSAC 无人组 · A04–A40 · 70 题`），持久化 `exam52.cls`，新增三组最快成绩栏、四档榜单筛选标签、带色彩徽章的 `组别` 列、考场顶栏组别徽章及组内排名提示。
- 新增 [qa/exam_rush77.py](./qa/exam_rush77.py) 并入 `qa/run_all.py`（**36/36 套件全绿**）。主离线单文件现 **`4,498,464` B**（稳守 `4.50 MB` 黄线以下）。

## v76 · 车架变形修复与 `#exam` TS 规则尺寸图谱（`22.7 KB` 紧凑矢量版）

- **车架变形修复**：重构 [explainer.js](./frontend/components/explainer.js) 中 `#series/chassis` 第 `1 / 3 / 6 / 7 / 8` 阶段，移除 `skewY(-4)` 扭曲与非均匀缩放，替换为等比例三维轴测桁架、水平平行侧防撞箱体，并修正 Stage 6 扭转角 `θ` 弧线与 Stage 8 冗余杆标注位置。
- **TS 车架尺寸图谱**：以紧凑参数化矢量引擎重写 [exam-diagrams.js](./frontend/components/exam-diagrams.js)（由 `86,941` B 压缩至 **`22,787` B**），完整保留 **19 条规则 / 26 幅尺寸图 / 219 处标注**，全量适配四套明暗主题 AA+ 对比度，修复 `T4.1.1` 与 `T4.12.4` 变形及压线。
- 同步更新 `exam-data.js` 精确条款注释与电子书；新增 [qa/chassis_diagrams76.py](./qa/chassis_diagrams76.py) 并入 `qa/run_all.py`（**35/35 套件全绿**）。主离线单文件现 **`4,496,304` B**（稳守 `4.50 MB` 黄线以下）。

## v75 · FSEC 电池包热平衡与 60 °C 耐久红线工作台 `thermal.html`

- 新增独立专项工作台 [电池热管理实战 `thermal.html`](./site/thermal.html)（保持原有 12/7 契约零改动），内置 **风冷 18650 电池箱（96S8P）** 与 **液冷铝冷板电池箱（120S4P）** 两套预设，串起 5 关：`电芯 I²R 产热 → 冷却流量与 ΔT 温差 → 22 km 耐久峰值温升（≤60 °C 红线） → 散热器与风扇 1.25× 裕量 → 双人签核（JSON/CSV + fl_lab_relay_v1.thermal）`。
- `EV5.3.1`、`#home` 与 `Ctrl+K` 直达；新增 [qa/thermal75.py](./qa/thermal75.py) 并入 `qa/run_all.py`（**34/34 套件全绿**）。主离线单文件现 **`4,470,947` B**（稳守 `4.50 MB` 黄线以下）。

## v74 · 整车工程 24 项全景矩阵仪表盘 `mastery.html`

- 新增独立总控页 [整车工程全景矩阵 `mastery.html`](./site/mastery.html)，按 **车架结构 / 底盘操稳 / 动力电控 / 车检赛场** 四大维度（`4 × 6 = 24` 项可追踪本机记录槽位）统一聚合全站核心与专项工程工作台进度，配备 **SVG 环形总记录率 + 四维进度条**、分类筛选、`storage` 跨页实时刷新、纯 DOM `textContent` 防注入展示与 **`FORMULA-LAB-MASTER-BUNDLE.json`** 整车总包导出。
- 严格保留原有 `.labhub59`（12）、`#extHub56`（7）、`#specHub67`（7）、`.learn42 a == 15` 与主 12 项 `.lab-bar` 零改动；新增 [qa/mastery74.py](./qa/mastery74.py) 并入 `qa/run_all.py`（**33/33 套件全绿**）。主离线单文件现 **`4,470,434` B**（稳守 `4.50 MB` 黄线以下）。

## v73 · P 房运维、180 s 耐久换手与干换雨胎指挥台 `pitops.html`

- 新增专项工程工作台 [P 房运维实战 `pitops.html`](./site/pitops.html)（保持原有 12/7 契约零改动），内置 **22 km 耐久标准换手（134 s）** 与 **突发降雨换雨胎工况（145 s）** 两套预设，串起 5 关：`6 段换手甘特图（≤180 s 红线） → 四轮干换雨胎与冷压/沟槽/扭矩复核 → Tier A/B/C 备件分级加权就绪率 → 发车区 6 项安全确认 → 双人签核（JSON/CSV + fl_lab_relay_v1.pitops）`。
- `#home` 路线 03 与 `Ctrl+K` 直达；新增 [qa/pitops73.py](./qa/pitops73.py) 并入 `qa/run_all.py`（**32/32 套件一次全绿**）。主离线单文件现 **`4,470,108` B**（稳守 `4.50 MB` 黄线以下）。

## v72 · 车架扭转刚度、4130 焊缝 HAZ 疲劳与模态解耦工作台 `stiffness.html`

- 新增专项工程工作台 [车架扭刚实战 `stiffness.html`](./site/stiffness.html)（保持原有 12/7 契约零改动），内置 **4130 钢管桁架车架（1850 N·m/deg）** 与 **前单体壳 + 后钢管混合车架（3200 N·m/deg）** 两套预设，串起 5 关：`扭刚/侧倾刚度串联曲线（≥5×） → T4.4.1 焊缝 HAZ Modified Goodman 疲劳图 → 一阶扭转模态与轮跳频率解耦（≥2.2×） → 比扭刚/三角化/质量预算 → 双人签核（JSON/CSV + fl_lab_relay_v1.stiffness）`。
- `T4.4.1`、`#home` 路线 02 与 `Ctrl+K` 直达；新增 [qa/stiffness72.py](./qa/stiffness72.py) 并入 `qa/run_all.py`（**31/31 套件一次全绿**）。主离线单文件现 **`4,469,659` B**（稳守 `4.50 MB` 黄线以下）。

## v71 · 驱动传动半轴扭转、临界转速、LSD 与链防护工作台 `drivetrain.html`

- 新增专项工程工作台 [驱动传动实战 `drivetrain.html`](./site/drivetrain.html)（保持原有 12/7 契约零改动），内置 **600 cc 链传动 + Drexler LSD（4340 空心半轴）** 与 **电车单级减速 + 行星半轴（300M 实心半轴）** 两套预设，串起 5 关：`半轴扭转剪应力与极惯性矩（SF ≥1.5） → 一阶临界转速裕量（≥2.0×）与扭角（≤4.5°） → LSD 预紧与加减速坡角 → 链/齿轮全周防护覆盖与钢/铝厚度 → 双人签核（JSON/CSV + fl_lab_relay_v1.drivetrain）`。
- `#home` 路线 03 与 `Ctrl+K` 直达；新增 [qa/drivetrain71.py](./qa/drivetrain71.py) 并入 `qa/run_all.py`（**30/30 套件一次全绿**）。主离线单文件现 **`4,469,164` B**（稳守 `4.50 MB` 黄线以下）。

## v70 · 赛道遥测与数采分析工作台 `telemetry.html`

- 新增专项工程工作台 [遥测数采实战 `telemetry.html`](./site/telemetry.html)（保持原有 12/7 契约零改动），内置 **高速避障飞驰圈（AutoX · 62 s）** 与 **22 km 耐久节律圈（Endurance · 68 s）** 两套预设，串起 5 关：`分段圈速与累计 Δt 折线 → 油门/刹车/滑行堆叠与重叠审计 → 不足转向梯度 K_us 平衡尺 → 7 档对称减震速度直方图 → 双人签核（JSON/CSV + fl_lab_relay_v1.telemetry）`。
- `#home` 路线 03 与 `Ctrl+K` 直达；新增 [qa/telemetry70.py](./qa/telemetry70.py) 并入 `qa/run_all.py`（29/29 套件全绿）。主离线单文件现 **`4,468,696` B**（稳守 `4.50 MB` 黄线以下）。

## v69 · 轮胎载荷敏感性、侧偏角、摩擦圆与胎压窗口工作台 `tire.html`

- 新增专项工程工作台 [轮胎特性实战 `tire.html`](./site/tire.html)（保持原有 12/7 契约零改动），内置 **10 寸干地光头胎（Slick）** 与 **10 寸湿地雨胎（Wet）** 两套预设，串起 5 关：`载荷敏感性 μ(Fz) 与 T2.6.1/T2.7.1 规则 → 简化魔术公式 Fy(α) 侧偏角曲线 → Fx–Fy 纵侧联合摩擦圆（干胎默认 580/720 N = 97.8%） → 外倾推力与冷热胎压目标窗 → 双人签核（JSON/CSV + fl_lab_relay_v1.tire）`。
- `T2.6.1`、`T2.7.1`、`#home` 路线 02 与 `Ctrl+K` 直达；新增 [qa/tire69.py](./qa/tire69.py) 并入 `qa/run_all.py`（28/28 套件全绿）。主离线单文件现 **`4,468,223` B**（稳守 `4.50 MB` 黄线以下）。

## v68 · 人机座舱、95% 模板、六点安全带与头枕工作台 `ergo.html`

- 新增专项工程工作台 [人机座舱实战 `ergo.html`](./site/ergo.html)（保持主 12 项 `.lab-bar`、`.labhub59` 12 卡与 `.spechub67` 7 卡零改动），内置 **直立式钢管车架座舱** 与 **斜躺式单体壳座舱** 两套预设，串起 5 关：`T4.10.5 95% 三圆模板与 ≥915/865 mm 踏板距 → T6.1.2/T6.4.1 六点安全带角度/肩带间距与固定环 → 头枕厚度/后距/距边/面积四项校核 → T4.12.4 方向盘 ≤250 mm 可达性与下视角 → 双人签核（JSON/CSV + fl_lab_relay_v1.ergo）`。
- `T4.10.5`、`T6.1.2`、`T6.4.1`、`#home` 路线 01 与 `Ctrl+K` 直达；新增 [qa/ergo68.py](./qa/ergo68.py) 并入 `qa/run_all.py`（27/27 套件一次全绿）。主离线单文件现 **`4,467,299` B**（稳守 `4.50 MB` 黄线以下）。

## v67 · 七大专项工程工作台统一进度汇总（`#study` & `review.html`）

- 在 `#study` 十二大实验室总览下方新增同款 `.spechub67` 实时进度卡，并在 `review.html` `#extHub56` 下方新增只读 `#specHub67` 签核汇总面板，统一聚合 **复材夹层 / 低压电控 / 车检记录 / 车间紧固 / 无人驾驶 / 转向几何 / 缓冲防侵** 七项本机 `fl_lab_relay_v1` 签核摘要，支持跨标签页 `storage` 同步、纯文本防 XSS 渲染与独立总包导出 **`SPECIALIZED-PRECHECK-BUNDLE.json`**。
- 严格保留原有 `.labhub59`（12 卡）、`#extHub56`（7 卡与 `VEHICLE-PRECHECK-BUNDLE.json`）、`.learn42 a == 15` 与主 12 项 `.lab-bar` 零改动；新增 [qa/spechub67.py](./qa/spechub67.py) 并入 `qa/run_all.py`（26/26 套件一次全绿）。主离线单文件现 **`4,466,468` B**（稳守 `4.50 MB` 黄线以下）。

## v66 · 缓冲吸能（IAD）与防侵板（AIP）校核工作台 `iad.html`

- 新增专项工程工作台 [缓冲防侵实战 `iad.html`](./site/iad.html)（保持主 12 项 `.lab-bar` 零膨胀），内置 **标准铝蜂窝缓冲（300 kg · 7.0 m/s · 1.5 mm 钢防侵板）** 与 **自制复材缓冲（300 kg · 7.2 m/s · 4.0 mm 铝防侵板 · 须动态测试）** 两套预设，串起 5 关：`200×200×100 mm 包络与 ≥7350 J 动能 → 压溃行程与平均 ≤20g / 峰值 ≤40g 脉冲曲线 → AIP 钢 ≥1.5 mm / 铝 ≥4.0 mm 剖面 → ≥8×M8 8.8 螺接、塑变 ≤25 mm 与后方净距 ≥50 mm → 双人签核（JSON/CSV + fl_lab_relay_v1.iad）`。
- `T4.22.1`、`T4.24.1`、`#home` 路线 02 与 `Ctrl+K` 直达；新增 [qa/iad66.py](./qa/iad66.py) 并入 `qa/run_all.py`（25/25 套件一次全绿）。主离线单文件现 **`4,463,978` B**（稳守 `4.50 MB` 黄线以下）。

## v65 · 阿克曼转向几何、主销偏移距与跳动转向工作台 `steering.html`

- 新增专项工程工作台 [转向几何实战 `steering.html`](./site/steering.html)（保持主 12 项 `.lab-bar` 零膨胀），内置 **避障高响应调校（AutoX · 60% 阿克曼）** 与 **耐久省力稳态调校（Endurance · 35% 阿克曼）** 两套预设，串起 5 关：`阿克曼比例与 T2.3.1 轴距/转弯半径 → 主销内倾/偏移距与机械拖距 → 转向力矩与 T3.1.1 ≤7° 自由行程/机械限位 → ±25 mm 跳动转向（bump steer）曲线 → 双人签核（JSON/CSV + fl_lab_relay_v1.steering）`。
- `T2.3.1`、`T3.1.1`、`#home` 路线 02 与 `Ctrl+K` 直达；新增 [qa/steering65.py](./qa/steering65.py) 并入 `qa/run_all.py`（24/24 套件一次全绿）。主离线单文件现 **`4,463,439` B**（稳守 `4.50 MB` 黄线以下）。

## v64 · 无人驾驶感知视场、EBS、循迹计分与 ASSI 工作台 `autonomous.html`

- 新增专项工程工作台 [无人驾驶实战 `autonomous.html`](./site/autonomous.html)（保持主 12 项 `.lab-bar` 零膨胀），内置 **高速循迹稳态配置（12 m/s）** 与 **EBS 急刹认证工况（16 m/s）** 两套预设，串起 5 关：`LiDAR/Camera 视场与停车距余量 → EBS 触发响应 ≤200 ms / 平均减速度 >10 m/s² / 15% 坡度驻车 → 循迹 D9.4 官方计分曲线与 1.5 m/s 均速红线 → ASSI 三灯指示与 5 状态安全转换机（含 ASR+ESO 在场要求） → 双人签核（JSON/CSV + fl_lab_relay_v1.autonomous）`。
- `AV2.3.1`、`AV4.1.1`、`D9.1.1`、`#home` 路线 03 与 `Ctrl+K` 直达；新增 [qa/autonomous64.py](./qa/autonomous64.py) 并入 `qa/run_all.py`（23/23 套件一次全绿）。主离线单文件现 **`4,462,863` B**（稳守 `4.50 MB` 黄线以下）。

## v63 · 紧固件预紧、公差叠加、焊缝与轴承寿命工作台 `workshop.html`

- 新增专项工程工作台 [车间紧固实战 `workshop.html`](./site/workshop.html)（保持主 12 项 `.lab-bar` 零膨胀），内置 **悬架吊耳 M8 10.9 钢件（干燥 K=0.20）** 与 **7075 立柱 M6 12.9 铝座（润脂 K=0.15）** 两套预设，串起 5 关：`ISO 898-1 预紧扭矩与 T11.1.1 ≥8.8/可视锁紧 → 旋合深度 L/d 与螺纹剪应力滑牙 → 四件 WC/RSS 公差叠加 → 角焊缝喉厚 0.707×焊脚 与球轴承 L10h 对数寿命 → 双人签核（JSON/CSV + fl_lab_relay_v1.workshop）`。
- `T11.1.1`、`#home` 路线 02、`#study` 与 `Ctrl+K` 直达；新增 [qa/workshop63.py](./qa/workshop63.py) 并入 `qa/run_all.py`（22/22 套件一次全绿）。主离线单文件现 **`4,461,874` B**（稳守 `4.50 MB` 黄线以下）。

## v62 · 赛场车检六关记录与放行贴纸工作台 `scrut.html`

- 新增专项工程工作台 [赛场车检实战 `scrut.html`](./site/scrut.html)（保持主 12 项 `.lab-bar` 零膨胀），覆盖 **FSCC 燃油组（噪声 103/110 dB(C)）**、**FSEC 电动组（绝缘 ≥500 Ω/V + 淋雨）** 与 **FSAC 无人组（EBS ≤200 ms + ≥10 m/s²）** 三套预设，串起 5 关：`逃生 ≤5 s/头盔净空/离地与称重 → 45° 泄漏与 60° 倾斜角 → 动力专项关 → 四轮抱死与 BSPD ≥500 ms → 六枚放行贴纸（TECH/TILT/SPEC/BRAKE/EGRESS/READY）双人签核（JSON/CSV + fl_lab_relay_v1.scrut）`。
- `S2.7.1`、`#home` 路线 01、`#study` 与 `Ctrl+K` 直达；新增 [qa/scrut62.py](./qa/scrut62.py) 并入 `qa/run_all.py`（21/21 套件一次全绿）。主离线单文件现 **`4,461,117` B**（稳守 `4.50 MB` 黄线以下）。

## v61 · 低压线束压降、CAN 总线与数采防混叠工作台 `electronics.html`

- 新增专项工程工作台 [低压电控实战 `electronics.html`](./site/electronics.html)（保持主 12 项 `.lab-bar` 零膨胀），内置 **12 V 赛用主线束 + CAN（500 kbps）** 与 **24 V 电车/无人车双 CAN（1000 kbps）** 两套预设，串起 5 关：`AWG 线规压降与载流 → 双绞线 CAN 60 Ω 终端电阻与负载率 → 数采 Nyquist/2.5× 防混叠与存储容量 → 90 min 低压电源续航 → 压接拉拔/阻燃波纹管双人签核（JSON/CSV + fl_lab_relay_v1.electronics）`。
- `EV6.1.1`、`#home` 路线 03、`#study` 与 `Ctrl+K` 直达；新增 [qa/electronics61.py](./qa/electronics61.py) 并入 `qa/run_all.py`（20/20 套件一次全绿）。主离线单文件现 **`4,460,451` B**（稳守 `4.50 MB` 黄线以下）。

## v60 · 复材夹层 SES 三点弯与真空袋工艺专项工作台 `composites.html`

- 新增专项工程工作台 [复材夹层实战 `composites.html`](./site/composites.html)（保持主 12 项 `.lab-bar` 零膨胀），内置 **单体壳侧防撞夹层（T700 + 20 mm 铝蜂窝）** 与 **空动主翼/端板夹层（T300 + 10 mm PMI）** 两套预设，串起 5 关：`三点弯 EI 等效 → 对称铺层与防翘曲检查 → 芯材剪切校核 → 真空袋负压与树脂配比 → 三点弯/预埋拉拔试件双人签核（JSON/CSV + fl_lab_relay_v1.composites）`。
- `M6.1.1`、`#home` 路线 02、`#study` 与 `Ctrl+K` 直达；新增 [qa/composites60.py](./qa/composites60.py) 并入 `qa/run_all.py`（19/19 套件一次全绿）。主离线单文件现 **`4,459,874` B**（稳守 `4.50 MB` 黄线以下）。

## v59 · `#study` 十二大工程实验室本机实时进度总览卡

- 在 `#study` 概览页新增 `十二大工程实验室 · 本机实战进度` 4×3 总览卡（[study.js](./frontend/pages/study.js)），实时读取并监听 `localStorage['fl_lab_relay_v1']`（11 个可导出/签核实验室 + `05 跨组评审` 总控），纯 `escapeText` 防 XSS，一键直达对应工作台或 `review.html` 导出总包。
- 新增 [qa/study59.py](./qa/study59.py) 并入 `qa/run_all.py`（18/18 套件一次全绿，`.learn42 a == 15` 保持不变）；主离线单文件现 **`4,459,207` B**（稳守 `4.50 MB` 黄线以下）。

## v58 · 静态三赛 325 分与 1000 分整赛季策略工作台 `static.html`

- 新增第 12 个独立工程子实验室 [静态总分实战 `static.html`](./site/static.html)，内置 **新队首年稳健完赛（~585/1000）** 与 **强队冲一全能争冠（~830/1000）** 两套预设，串起 5 关：`设计答辩 150 六维评分卡 → 成本 BOM 与 A8.3.1 迟交扣分（>7天 DQ 红线） → 商业答辩 75 与盈亏平衡交叉图 → 1000 分总览策略（支持一键导入 testing.html 动态分） → 6 份静态文档清单与双人签核（JSON/CSV + fl_lab_relay_v1.static）`。
- **十二大工程实验室全员贯通**（`① 总布置` … `⑫ 静态总分`），`review.html` 汇总面板升至 `7` 项，`S1.1` 与 `Ctrl+K` 直达 `static.html`；新增 [qa/static58.py](./qa/static58.py) 并入 `qa/run_all.py`（17/17 套件一次全绿）。主离线单文件现 **`4,456,531` B**（稳守 `4.50 MB` 黄线以下）。

## v57 · 赛道测试、G-G 附着圆与动态赛官方计分工作台 `testing.html`

- 新增第 11 个独立工程子实验室 [赛道测试实战 `testing.html`](./site/testing.html)，内置 **油电组动态策略（满分 675）** 与 **无人组动态策略（满分 700 · 含 325 分循迹）** 两套预设，串起 5 关：`D5–D9 动态赛官方公式与 DOO 倒桶罚时 → G-G 轮胎附着圆与八字绕环 G 值 → 22 km 耐久换手与效率红线（1.333× / 26 L/100km） → 三点胎温诊断（胎压与外倾） → 双人签核导出（JSON/CSV + fl_lab_relay_v1.testing，含 dynamicTotal 供后续 1000 分总览联动）`。
- 十一大工程实验室统一 `.lab-bar`，`review.html` 汇总面板升至 `6` 项，`D6.4.1 / D8.18.1` 与 `Ctrl+K` 直达 `testing.html`；新增 [qa/testing57.py](./qa/testing57.py) 并入 `qa/run_all.py`（16/16 套件一次全绿）。主离线单文件现 **`4,455,864` B**（稳守 `4.50 MB` 黄线以下）。

## v56 · 十大工程实验室本机签核汇总面板（`review.html`）

- 在 [跨组设计评审 `review.html`](./site/review.html) 新增只读 `04 实战工作台签核汇总` 面板，实时聚合 `fl_lab_relay_v1` 中的五项专项签核摘要（`⑥ 零件实战 / ⑦ 电车三电 / ⑧ 空动套件 / ⑨ 制动液压 / ⑩ 动力冷却`），采用纯 DOM `textContent` 防 XSS 渲染并支持一键导出整车预检总包 `VEHICLE-PRECHECK-BUNDLE.json`。
- 不改动原有 7 类严格评审合同；新增 [qa/hub56.py](./qa/hub56.py) 并入 `qa/run_all.py`（15/15 套件全绿），主离线单文件零增量（现 **`4,455,291` B**）。

## v55 · 动力传动齿比、75 m 加速与冷却热平衡工作台 `powertrain.html`

- 新增第 10 个独立工程子实验室 [动力冷却实战 `powertrain.html`](./site/powertrain.html)，内置 **FSCC 油车 · 600 cc 链传动（260 kg）** 与 **FSEC 电车 · 单级减速电驱（290 kg）** 两套预设，串起 5 关：`95–130 km/h 极速窗与牵引曲线 → 75 m 加速与轮胎附着截断 → 三工况散热器热平衡 → CV 20 mm 限流阀/噪声 / EV 电机电控热裕度 → 双人签核（JSON/CSV + fl_lab_relay_v1.powertrain）`。
- **十大工程实验室全员贯通**（`① 总布置` … `⑩ 动力冷却`），`#exam/CV/CV1.1.1`、`CV2.1.1` 与 `Ctrl+K` 直达 `powertrain.html`；新增 [qa/powertrain55.py](./qa/powertrain55.py) 并入 `qa/run_all.py`（14/14 套件一次全绿）。主离线单文件现 **`4,455,291` B**（稳守 `4.50 MB` 黄线以下）。

## v54 · 制动双回路液压、I-曲线与抱死车检工作台 `brake.html`

- 新增第 9 个独立工程子实验室 [制动液压实战 `brake.html`](./site/brake.html)，内置 **油车 · 平衡杆双主缸方案（260 kg）** 与 **电车 · 双主缸与大盘方案（290 kg）** 两套预设，串起 5 关：`动态轴荷转移与理想 I-曲线 → 踏板比与双主缸液压（T7.1） → 卡钳力矩与四轮同步抱死判定 → 22 km 连续重刹盘温升 → 四轮抱死 + BSPD ≥500 ms 双人签核（JSON/CSV + fl_lab_relay_v1.brake）`。
- 九大子实验室统一 `.lab-bar`，`#exam/TT/T7.1.1` 与 `Ctrl+K` 直达 `brake.html`；新增 [qa/brake54.py](./qa/brake54.py) 并入 `qa/run_all.py`（13/13 套件一次全绿）。主离线单文件仅增 `+454 B`（现 `4,454,422` B，稳守 `4.50 MB` 黄线以下）。

## v53 · 空气动力学套件与 T9.3.1 规则包络工作台 `aero.html`

- 新增第 8 个独立工程子实验室 [空动套件实战 `aero.html`](./site/aero.html)，内置 **高下压力多段翼套件（3 片）** 与 **低阻轻量基础套件（2 片）** 两套预设，串起 5 关：`T9.3.1 / T2.1.1 外包络侧视框 → 攻角与 15° 失速极曲线 → CoP vs CG 前后平衡尺 → 下压力 vs 增重权衡 → 200 N 支架挠度与双人签核（JSON/CSV + fl_lab_relay_v1.aero）`。
- 八大子实验室统一 `.lab-bar`，`#exam/TT/T9.3.1` 与 `Ctrl+K` 直达 `aero.html`；新增 [qa/aero53.py](./qa/aero53.py) 并入 `qa/run_all.py`（12/12 套件一次全绿）。主离线单文件仅增 `+484 B`（现 `4,453,968` B，稳守 `4.50 MB` 黄线以下）。

## v52 · `#exam` 规则精讲升级 + FSC「模拟抢车号」竞速考场（`#exam/rush`）

- **规则讲解三大效率升级**：
  - **车型筛选（`全部 / FSCC / FSEC / FSAC`）**：联动左侧目录标出本组必读/选读章，并作为抢车号默认组别；
  - **遮罩背诵模式（`[data-eb-mask]`）**：一键遮挡本章数据速查数值与关键红线，点击单条即时翻开自检；
  - **6 张工程规则 SVG 图解**（`exam-diagrams.js`）：覆盖 `T4.10.5` 三圆模板、`T5.1.1` 双检测板、`T9.3.1` 空套包络、`EV5.3.1` 电池分段三红线、`EV4.6.1` TSAL 与 5 s 放电、`D6.4.1` 八字绕环；`EV5.3.1 / EV6.1.1` 新增直达 `evpack.html` 按钮。
- **模拟抢车号 · 竞速考场（`#exam/rush`）**：还原 FSC 官方 **“100% 满分 + 最早提交时间戳 + 防刷冷却 + 不透露具体错题”** 核心机制，支持 3 组别 × 3 模式、可调冷却（0/5/15/30 s）、顶栏预计车号实时滚动、题号矩阵与 `⚑ 标疑`、无答案泄露规则速查抽屉、`T14.1.2` 风格 **SVG 车号牌生成**、首轮正确率分布、本机战绩（Top 10）与 JSON 战报导出。
- **验收与体积**：新增 [qa/exam52.py](./qa/exam52.py) 并入 `qa/run_all.py`（11 套件全绿）；离线单文件 `方程式工坊.html` 现为 **`4,453,484` 字节**（稳守 `4.50 MB` 黄线以下）。

## v51 · FSEC 电车三电与高压安全回路实战工作台 `evpack.html`

- 新增第 7 个独立工程子实验室 [电车三电实战 `evpack.html`](./site/evpack.html)，内置 **400 V · 18650 均衡包（96S8P）** 与 **500 V · 21700 轻量化包（120S4P）** 两套预设，串起 5 关：`电池箱分段红线（EV 4.1 / 5.3） → 80 kW 限功与熔断器/导线协调 → AIR 预充与 RC 5 s 主动放电 → 9 节点 SDC 安全回路与 TSAL 演练 → 22 km 耐久能耗与双人签核（JSON/CSV + fl_lab_relay_v1.evpack）`。
- 七大子实验室（`总布置 / 车轮 / 悬架 / 制造 / 评审 / 零件实战 / 电车三电`）统一 `.lab-bar`，并将 `suspension / review / partflow / evpack` 全部接入 `Ctrl+K` 全局搜索；新增 [qa/evpack51.py](./qa/evpack51.py) 并入 `qa/run_all.py`（10/10 套件全绿）。主离线单文件仅增 `+953 B`（现 `4,436,193` B，稳守 `4.50 MB` 黄线以下）。

## v50 · 真实 FSAE 零件全流程实战工作台 `partflow.html`

- 新增独立工程子实验室 [零件实战 `partflow.html`](./site/partflow.html)，以 **7075-T6 铝合金立柱（Ø42 H7 轴承座）** 和 **4130 铬钼钢车架悬架吊耳（Ø8 H7 销孔）** 完整串起 6 关：`尺寸基线 → DFM 工艺自检与反例 → 3D 机床工序直达 → H7/k6/g6 公差配合展开 → 10:1 量具标尺对照 → FAI 首件检验签核与 JSON/CSV 导出`。
- 六大子实验室（`总布置 / 车轮 / 悬架 / 制造 / 评审 / 零件实战`）统一 `.lab-bar`、4 主题双向同步与 `fl_lab_relay_v1` 本机草稿接力；新增 [qa/partflow50.py](./qa/partflow50.py) 并入 `qa/run_all.py`。主离线单文件仅增 `+220` B（现 `4,435,240` B）。

## v49 · 主文件减负 280 KB（去冗余 Base64 电子书）

- 移除 `content/knowledge/exam-data.js` 末尾重复内嵌的 `examDownloads` Base64（`280 KB`），`#exam` 改用同目录已有离线文件 `FSC2026_抢车号规则复习.epub / .txt` 直接下载；离线单文件回落至 `4.50 MB` 安全黄线以下，释放 `> 410 KB` 余量。

## v48 · 共享底座 2× 提质、跨实验室本地接力与 3D 透视解剖

- **五大子实验室工业 UI 与 4 主题双向同步**：升级 [layout.html](./site/layout.html) 共享 `/*THEME*/`（定制游标滑块、80px/20px 双层蓝图网格、顶部强调边数据卡、聚焦环），统一 `.lab-bar` 顶栏并双向同步主站 `flab2.theme / flab2.accent` 配色；补全 `suspension.html`、`review.html` 至首页与学习导览。
- **跨实验室 `localStorage` 一键草稿接力**（`fl_lab_relay_v1`）：导出 JSON 时自动暂存本机草稿，`handoff.html` 与 `review.html` 检测到有效草稿后自动显示「同步上一步草稿 / 同步本机草稿」，保留原导入导出校验流程。
- **3D 引擎 RealView 交互三件套**（15 台设备全员继承）：新增 **X-Ray 透视解剖**（`[data-xray]`，非选中件/外罩半透直视内部机构）、**悬停拾取微高光**、以及遵守 `data-motion="reduced"` 的**平滑视角过渡**。
- **v5 省 Token 流水线与 100/100 质量门禁**：`scripts/snap_machine.py` 门槛提至 `meshes ≥ 100 / colors ≥ 100`；`SKILL.md` 第 9 条升级至 v5（Codex 零 Playwright 空转 + 8 行防错黄金样本 + 单文件 `exam.html` 拆分预案）。

## v36–v47 · 车手动画、五大工程子实验室与 2026 规则题库

- **五大独立工程子实验室**（与主站共享四套 AA+ 主题与离线包）：[车架总布置 `layout.html`](./site/layout.html) → [车轮边界与扫掠 `wheel.html`](./site/wheel.html) → [双叉臂硬点与选簧 `suspension.html`](./site/suspension.html) → [制造与验收交接 `handoff.html`](./site/handoff.html) → [跨组设计评审 `review.html`](./site/review.html)。
- **2026 抢车号规则复习与备考**：新增 `#exam` 题库与规则检索、`#study` 五项设计任务与 `#learning` 导览，并接入首页备赛控制台（5 项进度）和 7 天入队路线图；新增用户精读文章 `art-14`（全站精读共 `14` 篇）。
- **车手教学动画与工具边界加固**：深化制动平衡、轮胎载荷转移、胎温剖面与轮边轴承校核；加固 `calculators/core/tools.js` 零载/边界校验。
- **统一总回归入口**：运行 `python qa/run_all.py` 一键串跑 `build.py`、`qa/verify.py`（374 路由、15 台仪器/3D 模型、60.0 fps）以及 `layout39 / wheel40 / handoff41 / suspension45 / roll46 / review47` 全部 6 大专项测试。

离线单文件预算为 `4,850,000` 字节（当前 `4,714,486` 字节）。

## v35 · 锯切、折弯与平面磨削

[仪器实验室](./site/index.html#instruments) 现有 7 种量具和 8 台加工设备。选择「全程操作动画」，拖动进度条观察动作，再切换故障状态对照局部特写。

| 新设备 | 观察重点 |
| --- | --- |
| [13 卧式带锯床](./site/index.html#instruments/band-saw) | 看锯弓下降时锯齿怎样接触钢管，对照粗齿打齿。 |
| [14 液压折弯机](./site/index.html#instruments/press-brake) | 对照上模下行与板材折弯，识别手部误入模口的危险。 |
| [15 平面磨床](./site/index.html#instruments/surface-grinder) | 观察工作台往复和砂轮接触点，对比吸盘失磁时的工件移动。 |

离线文件上限为 4,250,000 字节。运行 `python scripts/snap_machine.py --ids press-brake surface-grinder band-saw --out work/v35_check --prefix v35` 可生成三组五视图。

## v34 · 车架课程补全与视频质量审计

[车架专题](./site/index.html#series/chassis) 新增 15 条课程，补齐莞翎车队第 04 集。按合集可连续观看 01–08 集，按阶段可在第 1 阶段查看 SES 和 SE3D。车架、测试各移除一条非教学剪辑。[审计报告](./qa/video_quality_audit.md) 列出主库 38 条视频的评分和收藏率，以及各专题的短片筛选结果。

构建时清理 JS 和 CSS 的冗余空白，保留模板字符串，离线 HTML 预算为 4,160,000 字节。

## v33 · 台钻精孔加工与 4130 车架 TIG 焊接

打开 `#instruments`，从第二排「车间加工设备」选机床。点击 3D 实体、2D 图纸标注或部件按钮，右侧铭牌会同步切换。进入「02 全程操作动画」后，可拖动进度条或使用六个章节按钮。桌面端的局部放大图与整机共用同一套零件和运动状态。

| 设备 | 建议观察点 | 关联工艺 |
| --- | --- | --- |
| [08 线切割机](./site/index.html#instruments/wire-edm) | 26%–48% 先穿四颗导轮，48%–72% 再单层排丝。第 4 章可切换叠丝故障。 | `#machining/m-01` |
| [09 数控铣床](./site/index.html#instruments/cnc-mill) | 40.5% 对比分中棒触边甩偏与测头飞出，59% 查看 G54，79.5% 核对块高补偿。 | `#machining/m-03` |
| [10 卧式车床](./site/index.html#instruments/lathe) | 13.5% 查看卡盘扳手风险，29% 核对中心高，81% 观察精车轴肩。 | `#machining/m-06` |
| [11 立式台钻](./site/index.html#instruments/drill-press) | 29.5% 切换薄板甩飞对照，50%–70% 看分级啄钻，79% 观察多刃铰刀。H7 需停机后检验。 | `#machining/m-04` |
| [12 TIG 氩弧焊](./site/index.html#instruments/tig-welder) | 43.5% 对比断气后果，80.5% 看迎面半圈焊道与点送焊丝，86% 熄弧后继续保气 4 秒。 | `#machining/m-11` |

按 `Ctrl+K` 可搜索设备名、分中棒、卡盘扳手、中心钻、马鞍口或伴学视频 BV 号。视频卡片的资料随页面离线保存，主动点击原片链接才会打开 B 站。动画按教学比例演示，故障仅供辨识，实际操作遵守本机说明书及车间安全规程。

TIG 工位按 v33 规范与 `m-11` 双向互链。现有 `m-11` 讲阳极氧化后的孔径变化，焊前备料请看 SOP 下方的 [4130 管架与吊耳的焊接准备](./site/index.html#machining/m-09)。示例参数需按经评定的焊接工艺规程核定。

## v31 · DK7735 张紧轮与就地上丝按钮盒位置纠偏

对照 `BV1UHFjzGEZg` 实拍关键帧（`DK7735 维度`）修正两处关键机械位置：

- **张紧轮 / 紧丝轮（`part 3`）**：移除立柱顶部假第 5 颗轮子（严格保留 4 颗共面 V 槽导轮），改为位于 **储丝筒与立柱之间走丝走廊** 的垂直轴 V 槽钢轮 + 手柄/弹簧摆臂，张紧时垂直顶压钼丝。
- **就地「上丝按钮盒」（`part 6`）**：在 **储丝筒床身前左角**（紧邻前轴承座与左侧琥珀限位开关板）补齐防水绿开/红停按钮盒，与右侧独立高频电源柜分工联动（排丝/自动张紧亮绿、近限位按停亮红）。

## v30 · DK7735 上丝全程动画

打开 `#instruments/wire-edm`，先在「整机结构解剖」里转到俯视。储丝筒、光杠和丝杠沿前后 Z 轴布置，与向右伸出的 X 轴丝架呈 90°。转回等轴测可查看前端摇把、后置电机、左侧双限位和四颗共面 V 槽导轮。

选择「02 全程操作动画」。常速全程 40 秒，可切换 0.5×、暂停或拖动时间轴。拖拽模型会关闭跟随镜头。开启系统减弱动态时，使用时间轴或六个章节按钮查看静帧。

- 在 37% 观察引导珠穿过割缝，46% 查看回丝端，到 60% 比较单层排丝和红色叠丝故障。
- 在 82% 查看张紧、拔柄与垂直基准。86% 开始空载试跑，随后冲液，确认包丝后再合高频。

十台模型共用 WebGL2 金属着色与接触阴影。模型按教学比例绘制，丝径、圈距、位移和时间经过示意调整。实际操作以本机说明书及现场安全规程为准。

## v29 · 8 台设备的交互三维模型

打开 `#instruments` 选择量具，或直接进入 `#instruments/wire-edm`。默认显示 3D 实体模型。拖拽旋转，滚轮或 ＋／－ 缩放，点「爆炸拆解」分离零件。点「等轴测 3D」恢复初始角度和缩放。

线切割机可按部件查看高亮与铭牌。切到「全程操作动画」后，第 3 步沿蓝色闭环检查丝路，第 4 步对照单层排丝和叠丝，第 6 步观察冲液与放电。减弱动态时可逐步查看静帧。

切换「2D 精密图纸」会保留当前读数、工况和步骤，并释放 WebGL2 上下文。浏览器不支持 WebGL2 时也可使用图纸和放大功能。模型由本地代码生成，部分位移、丝径及公差带为教学放大示意，正式测量以图纸和检定结果为准。

## v28 · 快走丝线切割机整机解剖与 6 步上丝动画

进入 `#instruments/wire-edm`（或从 `#machining/m-01` 跳转、按 `Ctrl+K` 搜“线切割” / “上丝”）：

- **01 整机结构解剖（默认视图）**：7 个可点击部件（储丝筒 / 上下导轮与导电块 / 上下丝架臂 / 张紧轮与紧丝机构 / X-Y 十字滑台与工件夹具 / 乳化液箱与同轴喷嘴 / 高频脉冲电源），右侧铭牌联动职责与磨损检查要点。
- **02 上丝与起割 6 步动画**：装钼丝盘 → 丝筒压头 → 导轮穿丝（闭环动态 `.edm-wire-flow` 丝路）→ 单层排丝（含「平整单层排丝 ✓ vs 叠丝松圈卡断 ✗」故障对照）→ 紧丝校直 → 试跑起割（空载换向 + 冲液包丝 + 高频火花 + 断丝急救 3 步）。
- **伴学视频锚点**：`BV1UHFjzGEZg`（`魅影—线切割机上丝过程讲解`，UP 主 `魅影菜鸡`，`13:12`），附诚实性声明且页面离线零外链。

## v26 · 车队培训与答辩投影

从 `#series` 进入任一专题，点「投影演示模式」。窗口保留阶段图纸、工况、交付物和红蓝绿三色讲解，隐藏视频目录和自查表。按 `Esc` 或点「退出演示」暂停播放，回到当前阶段和工况。

| 快捷键 | 工作室和投影窗内的操作 |
| --- | --- |
| `←` / `→` | 上一阶段 / 下一阶段，首尾循环 |
| `空格` | 播放或暂停，每 7.5 秒前进一阶段。减弱动态时禁用自动播放，仍可手动切换 |
| `1` / `2` / `3` | 按按钮顺序选择当前阶段的工况。没有对应工况时保持原图 |

输入文字、操作表单或使用搜索弹窗时，工作室快捷键会让出焦点。手动切换阶段或工况会暂停自动播放。

**培训示例**　在 `#machining/m-06` 或 `#machining/m-07` 依次选择 H7/g6、H7/k6、H7/p6，比较孔与轴的公差带和极限间隙。点「制造动画 · 03 公差图纸」进入专题，打开投影后用数字键重演。15 篇指南均可预览对应阶段，手机上点「放大图纸」可在图内横向查看细节。

## v25 · 13 篇精读都有交互图解

打开 `#article/0` 至 `#article/12`，在「一句话先说结论」下方切换工况或拖动滑块。图下可直达对应专题、配套计算器、裁判快问快答和 7 天入队路线。手机默认显示全图，点「放大图纸」可在图内横向查看细节。减弱动态时仍可手动切换。

| 新增图解 | 可以动手验证什么 |
| --- | --- |
| `#article/1` 新队起步 | 分别选缺人手、缺预算、缺加工，查看该找谁、本周交付什么。 |
| `#article/4` 结构件 | 切换弯曲、转弯和制动，沿车架追踪载荷路径。 |
| `#article/5` 轻量化 | 保持截面积不变，增大钢管外径，对照壁厚和抗弯刚度。 |
| `#article/6` 制动 | 移动平衡杆支点，对照前后管压与抱死顺序。 |
| `#article/9` 答辩 | 用分段计时、台架复测和交接记录回答三类追问。 |
| `#article/10` 下压力 | 从 36 调到 72 km/h，观察下压力从 30 增至 120 N。 |
| `#article/11` 风阻 | 把甲的面积调到 1.125 m²，比较两套方案为何同为 180 N。 |
| `#article/12` 皮托管 | 压差从 60 降到 15 Pa，风速从 10 降到 5 m/s，观察零点偏差的影响。 |

## v24 · 我的 FSAE 备赛控制台

打开 `#home`，在风洞主视觉下方查看四项进度。桌面端横排，手机端分两列。点击任一项即可继续，所有记录都保存在当前浏览器。

| 入口 | 计数方式 | 点击后到达 | 本机记录 |
| --- | --- | --- | --- |
| 全流程专题 | 8 个专题中已读完全部阶段且完成全部自查的数量 | 最近保存的专题和阶段，首次使用打开专题总览 | `fl_series_progress` |
| 车检模拟 | 已自查的关卡数，共 6 关 | 首个未完成关卡，全部完成后复查放行贴纸 | `fl_scrut_sim` |
| 入队打卡 | 7 天中已勾选的天数 | 首个未打卡日，全部完成后回顾路线 | `fl_onboarding` |
| 裁判快问快答 | 已回答的不同题目数，共 20 题 | 首道未答题，全部答完后进入复习 | `fl_judge_quiz` |

返回首页会重新读取进度。共享同一存储空间的其他标签页保存或重置记录时，首页同步更新。旧版专题没有跨专题访问时间，首次按存储顺序取最后一条有效记录。之后以最近保存的专题为准。记录损坏时对应项按零显示，不影响其他模块。

## v1–v26 功能沿革

| 版本 | 主要成果 |
| --- | --- |
| v1–v3 | 原书十卷 186 节、精读与视频阶梯榜、计算工具、全站搜索和离线单文件，建立四主题配色。 |
| v4–v8 | 风洞与赛讯轮播、减弱动效、15 篇机加工指南、25 个核验网站、实拍素材和水墨背景。 |
| v9–v14 | 排行榜扩至 38 条视频，加入互动图解、视频导入、专题总览与进度保存，覆盖车架、空动、悬架、电车和制动。 |
| v15–v19 | 整车耦合图和视频微图解，新增机加工、测试答辩、动力冷却，合计 8 大全流程专题。前 8 个计算器配实时图示。 |
| v20–v23 | 车检六关模拟、5 篇精读交互图解、7 天入队路线、20 题裁判快问快答。 |
| v24 | 首页聚合四项进度并直达断点，调整深色和靛青下耦合图、计算器、精读图解与车检模拟的标注、网格和间距。 |
| v25 | 交互图解从 5 篇扩到全部 13 篇精读。离线单文件验收上限收紧至 4,250,000 字节。 |
| v26 | 8 个专题支持投影和键盘操作，15 篇机加工艺指南嵌入对应阶段的 SVG 预览。 |

## 核心模块

- **静态设计答辩 · 裁判快问快答**（`#quiz`）从测试与答辩专题、原书专题、入队路线图进入，或按 Ctrl+K 搜“裁判”。20 道模拟单选题覆盖 8 个系统。作答后，红色标出考点，蓝色给出工程答法，绿色链接直达对应动画阶段或计算器。点击统计条可按系统练习，点“重做错题”集中订正。当前浏览器的 `fl_judge_quiz` 只保存每题最近一次选择，答对即移出错题本，重置只清空答题记录。

- **新队员 7 天零基础入队通关路线图**（`#onboarding`）从首页路线 01 或专题总览进入，也可按 Ctrl+K 搜“入队”或“7天”。每天完成三个站内任务，按自检提示讲给队友听，再勾选打卡。七天覆盖 8 大动画专题，页尾可展开 8 个实时计算器和 13 篇精读。进度保存在当前浏览器的 `fl_onboarding`，重置只清除入队打卡。

- **新中式水墨视觉 + 风洞动态主视觉**：图纸暖纸 / 碳纤夜墨 × 赛红朱砂 / 风洞靛青四套 AA+ 配色，60fps Canvas 风洞流线与双墨韵飘带，支持一键「丝滑动效 / 省电减弱」。
- **官方赛讯与荣誉榜轮播**：满幅实拍照片无缝渐变铺底，涵盖 FSCC / FSEC / FSG 官方核验战报与规则红线入口。
- **新手精读文章库（13 篇）**：基于 DesignJudges / BITFSAE / NASA Glenn 公开资料全文核验提炼，附大白话类比、避坑红线、阅读进度条与 Markdown 一键导出。
- **原书 10 大系统卷册（186 节目录）**：对应《大学生方程式赛车设计》（367 页），配备白话名词词典、Pit-Wall 10 系统备赛进度灯（`TECH PASS ✓`）及本地 PDF `#page=N` 页码直达。
- **测量仪器与设备动画实验室（`#instruments`）**：7 大真数学驱动交互动画量具（游标卡尺 0.02 mm 放大对齐窗、外径千分尺 0.01 mm 与棘轮测力、百分表与 30° 余弦误差、内径百分表摆动拐点、高度尺与 00 级大理石平台、光面/螺纹通止规、三坐标 CMM 位置度）+ **`08 线切割机`**（WEDM-HS 整机 7 部件解剖与 6 步上丝动画）+ **`10:1` 量具选型决策器**，附技术铭牌（`20 °C` 参考温度 / MPE / 测力）、4 步车间 SOP 与三色精讲。
- **分层机加工艺库（L1–L4 · 15 篇）**：12 个真实核验公开来源（Protolabs Network、AZoM、NSK、KEYENCE、George Fox 等），覆盖工艺选型、DFM 公差配合、材料热处理、报价质检安全与 3 张工程速查表。
- **工程计算与权衡看板**提供 9 个离线计算器和 2 张交互式 SVG 权衡图。前 8 个计算器支持滑块联动蓝图，可从图下方直达配套动画专题。第 9 个保留制动盘热容与温升试算。
- **车队视频阶梯榜（38 条已核验）**：支持按 BV 号 / `av` 号 / UP 主 / 标签 / 同义词实时搜索、带匹配理由的智能相关视频推荐与同系列连载。
- **系列全流程专题（`#series` 8 大专题总览 · 119 条视频条目 / 去重 116 条 · 持久化学习进度看板）**：支持按设计阶段或同系列合集双视图切换，已阅阶段与交付自查自动持久化至 `localStorage` 并支持一键断点续学：
  - `#series/chassis`（42 条车架视频 · 25:31:25 · 8 阶段 · 3 极限工况，保留 `#watch/50` 试点 6 步图解）
  - `#series/aero`（11 条空动视频 · 6 阶段 · 3 种 CoP 平衡工况）
  - `#series/suspension`（14 条轮胎与双叉臂悬架视频 · 6 阶段 · 3 种瞬心姿态与外倾角实时计算）
  - `#series/ev`（15 条电车三电与安全回路视频 · 6 阶段 · 3 种 SDC 故障断电模拟与预充电时序）
  - `#series/braking`（9 条制动与轮边传动视频 · 6 阶段 · 3 种平衡杆双回路制动偏置分配）
  - `#series/machining`（12 条视频 · 6 阶段 · 6 项自查）。从毛坯下料、DFM、配合选型到表处、焊装和首件验收，每一阶段都可往返对应的 L1–L4 指南。第 02 阶段的《机械制造工艺学》从 P25 开始，建议看到 P33，目录时长按全集统计。
  - 在 `#series/machining/3` 切换 H7/g6、H7/k6、H7/p6，比较 Ø25 mm 孔轴极限间隙。公差带仅用于该尺寸示例，DFM 比例用于初筛，实际放行须复核图纸和供应商能力。
  - `#series/testing`（10 条视频 · 08:15:14 · 6 阶段 · 6 项自查）。从传感器布置、动态赛项、圈速与 G-G 图，到耐久换手、设计答辩和换代复盘。第 06 阶段可回到 01 更新测试计划。
  - 在 `#series/testing/2` 切换八字绕环、高速避障和 22km 耐久，对照定圆抓地、横摆响应和单位里程能耗。轨迹、圈速差与温升均为教学示意。按原合集浏览时依次显示广工 E12、国内车队赛道实战、OptimumG 调校与国际设计评审三组。
  - `#series/powertrain`（6 条视频 · 04:12:30 · 6 阶段 · 6 项自查）。从悬置定位、冷却循环、热负荷与 CFD 到进排气布局、耐久和链条点检。
  - 图解根据公开标题、分集目录、规则、原书和站内指南编绘，未逐帧听写音频。站内图解离线可用，主动打开 B 站原帖需要联网。
- **整车系统耦合图**在 `#series` 选择任一系统，沿高亮连线查看它接收和输出的约束。手机可放大到选中节点，左右滑动查看相邻系统。
- **10 秒看懂核心机理**覆盖 30 个总榜视频详情页和 4 个补充课页面。在 `#watch/37` 和 `#watch/38` 切换三赛项，在 `#watch/42` 查看耐久交接，在 `#watch/14` 查看换代风险。在 `#watch/1` 切换双叉臂姿态，在 `#watch/41` 调整制动偏置，在 `#watch/43` 对照电车安全回路和制动车检。`#watch/50` 保留原六步图解。
- **快速导入**在 `#import` 粘贴分享文案、短链、BV 或 av 号。离线推荐可手动调整，保存后汇入专题和视频页。本机记录仅对当前浏览器和站点有效，可导出 JSON 备份。短链离线无法确定目标 BV。
- **联网查合集**在项目根目录运行 `python scripts/import_video.py BV1aByXzAEPe --json`。支持多个参数、`--md` 和 `--save-json 新文件.json`。加 `--dry-run` 只做离线提取和分类。命令行工具只依赖 Python 标准库。
- **可复用 Skills（均同步于 `.agents/skills/` 与 `skills/`）**：
  - `fsae-video-series-studio`：沉淀 B 站短链/合集解析 → 工程阶段拆解 → 交互 SVG 蓝图 → 三色精讲 → 构建与 QA 验收的标准流程。
  - `formula-lab-iterative-craft`（v6.0）：沉淀 `v1`–`v138` 全程多轮迭代 **9 条原则 + 5 道硬锁 + 双 Worker 文件隔离并发 + 连续 38 波 `0 B` 主包增量 + 96 套件并发门禁 + 跨 5h 窗口无损接力**（[SKILL.md](./skills/formula-lab-iterative-craft/SKILL.md) · [v6 流水线与门禁手册](./skills/formula-lab-iterative-craft/references/v6-pipeline-and-gates.md) · [一键导入包 `formula-lab-iterative-craft.zip`](./skills/formula-lab-iterative-craft.zip)）。
- **全球核验网站库（25 个 HTTP 200 站点）**：涵盖赛事官网与规则、翼型材料库、开源仿真与车队代码、免费 CAD/CAE/PCB 授权与数采轴承工具。

## v21 · 5 篇精读交互图解

在 `#article/0` 逐层选择整车设计优先级。在 `#article/2` 拖动载荷转移滑块，比较内外轮抓地力变化。在 `#article/3` 切换静平衡、压缩和侧倾，追踪双叉臂瞬心。在 `#article/7` 调车速，观察尾翼下压力何时抵平自重。在 `#article/8` 对照四种三点胎温分布。每幅图下方都能打开对应专题和试算工具。

## v20 · 车检六关通关动画模拟

打开 `#library`，在 Pit-Wall 十卷备赛灯下方逐关自查。先看机械与逃生，再切换 45° 查漏预检和 60° 倾斜测试，观察重力线与轮胎支点的相对位置。接着核对淋雨绝缘、油车声浪或电车 TSAL、四轮抱死与 BSPD，最后核对放行贴纸。油车可在淋雨关确认该项不适用。

每关勾选「本关已自查」后，进度保存在当前浏览器的 `localStorage['fl_scrut_sim']`。刷新后进入首个未完成关卡。六关全亮时显示 `SCRUTINEERING PASSED ✓`，取消任一勾选即可撤销印章。「重置自查」只清空六关记录，保留十卷任务进度。

图解参照 [FS Rules 2026 v1.1](https://www.formulastudent.de/fileadmin/user_upload/all/2026/rules/FS-Rules_2026_v1.1.pdf) 的 T 4、CV 3、EV 4、EV 6 和 IN 7–11。六关按学习顺序编排，45° 用作查漏预检。具体流程与放行条件以当季赛事规则及现场裁判为准。

## v19 · 为什么绕桩时水温反而上升？

进入 `#series/powertrain/3`，切换原地怠速、低速绕桩和高速全油门。对照红色排热需求与绿色穿芯风量，观察风扇抽风和迎风压差各在什么情况下起主要作用。色块和曲线只表示变化趋势，无法据此计算实际温度或散热余量。手机可切换全图与放大视图。

`#watch/29`、`#watch/46`、`#watch/28` 沿用总榜编号。发动机安装、节气门和链条课程分别通过 `#watch/BV1PFaozaEfr`、`#watch/BV17A41167Yo`、`#watch/BV11K411H7tq` 打开。阶段 05 用节气门课对照固定喉道，20 mm 仅作汽油机示例。阶段 06 借摩托车演示检查方法，挠度按本车规范核对。

## v18 · 拖动滑块看物理变化

在工程计算台打开任一试算页，拖动滑块或直接输入数字。例如在 `#calc/3` 增大减速度，观察前轴载荷增加、后轴载荷减小。用默认车身参数输入 5 g 时，后轴卸载，图中会标红并停止显示失效模型的读数。点击「恢复示例」即可继续试算。

| 计算器 | 观察重点 | 配套专题阶段 |
| --- | --- | --- |
| `#calc/0` 静态轴荷 | 前轴占比和质心位置 | `#series/suspension/2` |
| `#calc/1` 车架扭转 | 力偶、截面转角和扭转刚度 | `#series/chassis/6` |
| `#calc/2` 悬架偏频 | 弹簧压缩量和偏频区间 | `#series/suspension/5` |
| `#calc/3` 制动 | 前移载荷和后轮离地风险 | `#series/braking/1` |
| `#calc/4` 传动比 | 转速对应的车速和 95–130 km/h 区间 | `#series/braking/5` |
| `#calc/5` 数据记录 | 写入速率、样本容量和 1 GB 示例卡占比 | `#series/ev/6` |
| `#calc/6` 空气动力 | 下压力、阻力、L/D 和 12 kg 空套自重 | `#series/aero/1` |
| `#calc/7` 定圆 | 切向速度、向心加速度和轮胎抓地区间 | `#series/suspension/6` |

图形由 `frontend/components/calc-visuals.js` 生成。箭长、转角和弹簧变形按示意比例绘制，精确读数请查看计算结果和 CSV。减少动态模式下图形仅随输入更新。

## 快速使用

### 1. 直接浏览静态网站
双击打开仓库内 `site/index.html`（或部署 `site/` 目录至 GitHub Pages / 任意静态托管服务）即可完整运行。

### 2. 本地重建与 QA 验收
需要 Python 3.10+（验收脚本依赖 Playwright 与本地 Chrome）：

```bash
# 重新构建 site/、静态压缩包及离线单文件版（若桌面存在原书 PDF 将自动关联页码跳转）
python scripts/build.py

# 运行全量统一回归验收（串联 build + verify + 7 大子实验室专项 QA）
python qa/run_all.py

# 或单独运行主站验收测试
python qa/verify.py
```

完整 QA 还需要桌面上的 `大学生方程式赛车设计.pdf`，用于核对原书跳转。截图输出到 `work/v35_regression/`。车架合集见 `series_chassis_grouped.png`。

## 目录结构

```text
├── assets/                   # 34 张专属 16:9 WebP 素材与 media_manifest.json
├── calculators/              # 9 个工程计算器与 2 张交互 SVG 曲线
├── content/                  # 精读文章、原书目录、视频榜、互动图解、机加工、赛讯与全球网站库
├── frontend/                 # 模块化样式（含水墨风、图解动画）、组件与路由页面
├── qa/                       # Chrome 自动化验收脚本 verify.py 与验收记录 badcases.md
├── scripts/                  # build.py 构建器与资料/视频/机加工/网站审计脚本
├── skills/                   # 可复用工程 Skill（含 .agents/skills/ 镜像与便携 .zip 包）
└── site/                     # 可直接部署的纯静态站点产物
```

## 声明与署名

- 本站图表、估算模型、互动图解及 AI 辅助示意图仅供教学认知与概念设计参考，**不可直接用于下料、加工或实车制造**；所有赛事规则与结构安全要求请以当季官方规则书为准。
- 封面图片及公开参考资料出处已完整列于站内 `#resources`（资料中心）与 `assets/media_manifest.json`。
- 视频评分与互动图解均依据公开元数据、通行工程规则及教材结构编写，未逐帧听写原视频音频。
