# QA 验收与审美复核记录（Badcases）

## v139 · 《2026 机械类全条款学习中心》（`mech-rules.html`）（2026-12-30）

- 新增确定性 PDF 提取器 `scripts/extract_mech_rules.py` → `content/knowledge/mech-rules.json`（raw `306,947` B / deflate `79,519` B），无损覆盖 `2026赛事规则_答题版.pdf`（p.22–104，含 p.7–8 修订记录）全部 **28 章 / 757 条正文叶条款（`MISSING=0`）**，保留 `M7.1.1–M7.1.15` 内嵌引用 `T4` 原文、PDF p.42 重号 `T4.23.1–3(p.42)`、补全 `T12.10.4`（修补了正文交叉引用行以 `提到` 开头导致吞条目的边界），并附官方表 2.1–2.4 与 `T4.4.3`。
- 新增独立离线 `mech-rules.html`（`143,886` B，`frontend/mech-rules/{mech-rules.html,ui.js}`），支持 4 部筛选、28 章导航、搜索、8 筛选芯片、3 学习模式（精学清单 / 红线速查表+表 2.1–2.4 / 遮罩抽背+随机抽背）、进度持久化、A4 打印与 `MECH-RULES-AUDIT-2026.json` 导出；`#exam` 全部 5 个机械章 `TS/TL/TT/M/CV` 横幅直达；`labs.html` 增至 **82 入口**（同步 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（暖纸 1440、夜墨 1440 `T4` 红线速查表+表 2.1–2.4、移动端 390px）目检通过、零重叠零溢出；`mech_rules139`、`labs88`、`materials_tl102` 及全量 `py qa/run_all.py --jobs 4` **97/97 PASS（wall `226.4s`，sum `883.2s`，`3.9x`）**；主离线包 **`4,491,651` B**（`+224 B`）。

## v138 · 《避震阻尼与阀系 5 幕暗场 CAD 影院》（`damper-anim.html`）（2026-12-30）

- 新增独立离线 `damper-anim.html`（`frontend/damper-anim/{damper-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕临界阻尼比/低速针阀 `Jacking-down`/高速阀片组与加速度脉冲/氮气预压与空化/32 档速度直方图诊断（含移动端防回流锁，`studio.js` 经定向补全并通过 177 组模拟渲染）；`labs.html` 增至 **81 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`M01`–`M05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py --jobs 4` **96/96 PASS（wall `223.7s`，sum `877.9s`，`3.9x`）**；主离线包保持 **`4,491,427` B**。

## v137 · 《空动包络与地效验证 12 图版图谱》（`aero-atlas.html`，80 入口 & 95 套件双里程碑）（2026-12-30）

- 新增独立离线 `aero-atlas.html`（`frontend/aero-atlas/{aero-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），涵盖 3 章 × 12 幅双基准空动验证蓝图 SVG（含 `AERO-AUDIT-2026.json` 导出与 `getScreenCTM()` 变换坐标零重叠检测，仅耗 `56.6K` tokens）；`labs.html` 突破 **80 入口里程碑**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`A01` 多段翼暖纸、`A05` 文丘里与扩压器夜墨、`390px` 移动端横向精读视图）目检通过、零重叠零溢出；全量 `py qa/run_all.py --jobs 4` 突破 **95/95 PASS 双里程碑（wall `498.7s`，sum `1973.8s`，`4.0x`）**；主离线包保持 **`4,491,427` B**。

## v136 · 《点质量圈速与 1000 点敏感度模拟器》（`lap-sim.html`）（2026-12-30）

- 新增独立离线 `lap-sim.html`（`frontend/lap-sim/{lap-sim.html,data.js,ui.js}`，`0 B` 主包增量），涵盖 5 参数实时圈速求解、3 套预设、基线锁定、瀑布图与龙卷风敏感度 SVG、A4 打印与 `LAP-SENSITIVITY-2026.json` 导出；`labs.html` 增至 **79 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 并发回归稳定性加固：将 `qa/layout39.py`（`3000→10000` / `2500→5000 ms`）、`qa/wheel40.py`（`3500→10000 ms`）、`qa/handoff41.py`（`3500→10000 ms`）的冷启动超时放宽，零弱化断言；6 并发下 `verify_1` 首屏 `rAF` 受 CPU 抢占曾波动至 `59.3 fps`，以 `--jobs 4` 运行即稳定 `60.0 fps`。
- 3 张截图（浅色 1440、暗色 1440、移动端 390px）目检通过、零重叠零溢出；全量 `py qa/run_all.py --jobs 4` **94/94 PASS（wall `433.1s`，sum `1719.6s`，`4.0x`）**；主离线包保持 **`4,491,427` B**。

## v135 · 《设计决赛与工程答辩 12 图版图谱》（`design-atlas.html`）（2026-12-30）

- 新增独立离线 `design-atlas.html`（`frontend/design-atlas/{design-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），涵盖 3 章 × 12 幅双基准工程答辩蓝图 SVG（含 `DESIGN-DEFENSE-AUDIT.json` 导出与 `getScreenCTM()` 真实坐标重叠校验）；`labs.html` 增至 **78 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`D01` V 模型暖纸、`D03` 敏感度龙卷风夜墨、`390px` 移动端横向精读视图）目检通过；全量 `py qa/run_all.py` **93/93 PASS（wall `174.1s`）**；主离线包保持 **`4,491,427` B**。

## v134 · 《电控标定与 APPS 冗余 · 5 幕暗场 CAD 影院》（`ecu-anim.html`）（2026-12-30）

- 新增独立离线 `ecu-anim.html`（`frontend/ecu-anim/{ecu-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕 VE/AFR 爆震边界/APPS 双路 `10% / 100 ms`/20 mm 限流阀壅塞/TC PID 振荡/再生制动扭矩融合（含移动端防回流锁，541,142 组模型自检）；`labs.html` 增至 **77 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`C01`–`C05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` **92/92 PASS（wall `174.0s`）**；主离线包保持 **`4,491,427` B**。

## v133 · 《EV · 高压安全与预充 12 图版图谱》（`power-atlas.html`）（2026-12-30）

- 新增独立离线 `power-atlas.html`（`frontend/power-atlas/{power-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），涵盖 3 章 × 12 幅双基准电气安全蓝图 SVG（含 `HV-SAFETY-AUDIT.json` 导出与 `getScreenCTM()` 真实坐标重叠校验）；`labs.html` 增至 **76 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`P01` 暖纸、`P05` SDC 安全回路夜墨、`390px` 移动端横向精读视图）目检通过；全量 `py qa/run_all.py` **91/91 PASS（wall `172.7s`）**；主离线包保持 **`4,491,427` B**。

## v132 · 《轮胎力学与魔术公式 · 5 幕暗场 CAD 影院》（`tire-anim.html`，75 入口 & 90 套件双里程碑）（2026-12-30）

- 新增独立离线 `tire-anim.html`（`frontend/tire-anim/{tire-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕 Pacejka 侧偏峰值/载荷敏感度抓地损失/摩擦椭圆限幅/气动拖距归零/热循环起泡诊断（含移动端防回流锁，60,822 组数值自检）；`labs.html` 突破 **75 入口里程碑**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`T01`–`T05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` 突破 **90/90 PASS 双里程碑（wall `183.3s`）**；主离线包保持 **`4,491,427` B**。

## v131 · 《Cost Report · 成本与答辩 12 图版图谱》（`cost-atlas.html`）（2026-12-30）

- 新增独立离线 `cost-atlas.html`（`frontend/cost-atlas/{cost-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），涵盖 3 章 × 12 幅双基准蓝图 SVG（含 `COST-AUDIT-2026.json` 导出与 `getScreenCTM()` 真实坐标重叠校验，仅耗 `57.2K` tokens）；`labs.html` 增至 **74 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`C01` 暖纸、`C05` 盈亏平衡夜墨、`390px` 移动端横向精读视图）目检通过；全量 `py qa/run_all.py` **89/89 PASS（wall `188.6s`）**；主离线包保持 **`4,491,427` B**。

## v130 · 《4130 焊缝与夹具 · 5 幕暗场 CAD 影院》（`weld-anim.html`）（2026-12-30）

- 新增独立离线 `weld-anim.html`（`frontend/weld-anim/{weld-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕鱼口配合/TIG 热影响区/工装孔板焊序变形/焊缝咬边喉厚剖面/渗透探伤 4 步与 UV-A 对照（含移动端防回流锁，55 组边界自检）；`labs.html` 增至 **73 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`W01`–`W05` 1440px 与 `390px` 移动端）目检极佳、金属质感与剖面堪称标杆；全量 `py qa/run_all.py` **88/88 PASS（wall `192.4s`）**；主离线包保持 **`4,491,427` B**。

## v129 · 《无人驾驶 FSAC · 5 幕暗场 CAD 影院》（`fsac-anim.html`）（2026-12-30）

- 新增独立离线 `fsac-anim.html`（`frontend/fsac-anim/{fsac-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕锥桶感知融合/Delaunay 纯跟踪/EBS 双回路气压制动/RES 与 ASSI 状态机/75 m 直线与八字绕环规划（含移动端防回流锁，86,986 组 EBS 参数自检）；修正 `qa/fsac_anim129.py` 1 处 `逐步回放` 动作按钮断言；`labs.html` 增至 **72 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`A01`–`A05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` **87/87 PASS（wall `182.6s`）**；主离线包保持 **`4,491,427` B**。

## v128 · 《五站车检自查清单》（`scrut-checklist.html`）（2026-12-30）

- 新增独立离线 `scrut-checklist.html`（`frontend/scrut-checklist/{scrut-checklist.html,data.js,ui.js}`，`0 B` 主包增量），涵盖 5 站 × **42 项检查条目**、四态持久化、就绪率统计、筛选搜索、A4 打印与 `SCRUT-AUDIT-2026.json` 导出（四主题最低对比度 `5.61:1`）；`labs.html` 增至 **71 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（暖纸 42 项总览、夜墨电车高压筛选、`390px` 移动端实测状态）目检清晰、零重叠零溢出；全量 `py qa/run_all.py` **86/86 PASS（wall `184.6s`）**；主离线包保持 **`4,491,427` B**。

## v127 · 《制动液压与 BSPD · 5 幕暗场 CAD 影院》（`brake-anim.html`，70 入口里程碑）（2026-12-30）

- 新增独立离线 `brake-anim.html`（`frontend/brake-anim/{brake-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕踏板比双主缸/平衡棒偏置与后轮先锁/4 活塞卡钳夹紧力/BSPD `5 kW / 0.5 s` 锁存跳闸/四轮抱死与湿地停车距离（含移动端防回流锁）；`labs.html` 突破 **70 入口里程碑**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`B01`–`B05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` **85/85 PASS（wall `188.0s`）**；主离线包保持 **`4,491,427` B**。

## v126 · 《FSAE 中英工程术语词典》（`glossary.html`）（2026-12-30）

- 新增独立离线 `glossary.html`（`frontend/glossary/{glossary.html,data.js,ui.js}`，`0 B` 主包增量），收录 6 大类 × **95 条唯一中英术语缩写**，支持双语检索、`A–Z` 字母索引、`遮罩自测`、A4 打印与 `FSAE-GLOSSARY-2026.json` 导出（四主题最低对比度 `5.61:1`）；`labs.html` 增至 **69 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（暖纸 95 条总览、夜墨三电与无人筛选、`390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` **84/84 PASS（wall `190.4s`）**；主离线包保持 **`4,491,427` B**。

## v125 · 《人机工程、视野与 5 秒逃生 · 5 幕暗场 CAD 影院》（`ergo-anim.html`）（2026-12-30）

- 新增独立离线 `ergo-anim.html`（`frontend/ergo-anim/{ergo-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕 95 百分位头盔净空/踏板 `R ≥ 915 mm`/视野盲区/5 秒逃生时序/防火墙 `100 mm` 与肩带锚点角交互演示（含移动端防回流锁，修正 `qa/ergo_anim125.py` 中 1 处 `R = 925 mm` 匹配正则）；`labs.html` 增至 **68 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`E01`–`E05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` **83/83 PASS（wall `176.7s`）**；主离线包保持 **`4,491,427` B**。

## v124 · 《试车遥测与维修区运维 12 图版图谱》（`testing-atlas.html`）（2026-12-30）

- 新增独立离线 `testing-atlas.html`（`frontend/testing-atlas/{testing-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），涵盖 3 章 × 12 幅双基准蓝图 SVG（含复核状态、`TRACK-TEST-AUDIT.json` 导出及 `getScreenCTM()` 真实坐标重叠校验）；`labs.html` 增至 **67 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`T01` 暖纸、`T05` GG 图夜墨、`390px` 移动端横向精读视图）目检通过；全量 `py qa/run_all.py` **82/82 PASS（wall `175.8s`）**；主离线包保持 **`4,491,427` B**。

## v123 · 《传动与扭矩分配 · 5 幕暗场 CAD 影院》（`drivetrain-anim.html`）（2026-12-30）

- 新增独立离线 `drivetrain-anim.html`（`frontend/drivetrain-anim/{drivetrain-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕 LSD 差速器/终传比 75 m 换挡/链条甩动包络/空心半轴扭转/电车扭矩矢量分配交互演示（含移动端防回流锁，5,967 组加速工况自检）；`labs.html` 增至 **66 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`D01`–`D05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` **81/81 PASS（wall `174.8s`）**；主离线包保持 **`4,491,427` B**。

## v122 · 《悬架几何与运动学 · 5 幕暗场 CAD 影院》（`suspension-anim.html`，80 套件里程碑）（2026-12-30）

- 新增独立离线 `suspension-anim.html`（`frontend/suspension-anim/{suspension-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕外倾角/前束角/主销后倾与拖距/摇臂推杆运动比 `MR²`/跳动转向交互演示（含移动端防回流锁，177,694 组计算自检）；`labs.html` 增至 **65 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`S01`–`S05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` 突破 **80/80 PASS 里程碑（wall `156.7s`）**；主离线包保持 **`4,491,427` B**。

## v121 · 《结构失效、疲劳寿命与焊接缺陷图谱》（`fatigue-atlas.html`）（2026-12-30）

- 新增独立离线 `fatigue-atlas.html`（`frontend/fatigue-atlas/{fatigue-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），涵盖 4 类 × 12 幅双基准工程蓝图 SVG（含失效虚线、实测核对、四主题最低对比度 `5.61:1` 与自查 JSON 导出）；`labs.html` 增至 **64 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`FAT-01` 暖纸、`LUG-01` 夜墨、`390px` 移动端）目检清晰、零重叠零溢出；全量 `py qa/run_all.py` **79/79 PASS（wall `156.4s`）**；主离线包保持 **`4,491,427` B**。

## v120 · 《整车热管理 · 5 幕暗场 CAD 影院》（`thermal-anim.html`）（2026-12-30）

- 新增独立离线 `thermal-anim.html`（`frontend/thermal-anim/{thermal-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕水箱风道压差/制动盘热衰退/电池 22 km 温升/三点胎温诊断/1.1 bar 加压水箱盖交互演示（含移动端防回流锁，最低对比度 `6.90:1`）；`labs.html` 增至 **63 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`H01`–`H05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；全量 `py qa/run_all.py` **78/78 PASS（wall `154.7s`）**；主离线包保持 **`4,491,427` B**。

## v119 · 《FSAE 核心工程公式与 15 秒速算手册》（`formula-sheet.html`）（2026-12-30）

- 新增独立离线 `formula-sheet.html`（`frontend/formula-sheet/{formula-sheet.html,data.js,ui.js}`，`0 B` 主包增量），涵盖 5 大工程领域 × 20 条核心公式、实时单位安全速算器、搜索筛选、A4 打印与 `FSAE-FORMULAS-2026.json` 导出；`labs.html` 增至 **62 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（桌面端暖纸 20 条全览、夜墨车辆动力学筛选、`390px` 移动端）逐张目检通过、对比度清晰、零溢出；全量 `py qa/run_all.py` **77/77 PASS（wall `154.7s`）**；主离线包保持 **`4,491,427` B**。

## v118 · 《碳纤维复材与真空袋工艺 · 5 幕暗场 CAD 影院》（`composites-anim.html`）（2026-12-30）

- 新增独立离线 `composites-anim.html`（`frontend/composites-anim/{composites-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕复材铺层/夹层弯曲/真空袋 8 层堆叠/VARI 灌注/预埋件拉脱交互演示（含移动端防回流锁）；`labs.html` 增至 **61 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`C01`–`C05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v117 · 《线束与 CAN 总线 · 5 幕暗场 CAD 影院》（`wiring-anim.html`，60 入口里程碑）（2026-12-30）

- 新增独立离线 `wiring-anim.html`（`frontend/wiring-anim/{wiring-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕线束压降/CAN 终端/屏蔽环路/熔丝 `I²t`/采样混叠交互演示（含移动端防回流锁与 3 组规则原文高亮）；`labs.html` 突破 **60 入口里程碑**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`W01`–`W05` 1440px 与 `390px` 移动端）目检惊艳、零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v116 · 《六大部门新队员通关学习路径》（`role-tracks.html`）（2026-12-30）

- 新增独立离线 `role-tracks.html`（`frontend/role-tracks/{role-tracks.html,data.js,ui.js}`，`0 B` 主包增量），涵盖 6 大部门 × 47 个学习站点与 `30 分钟速通 / 完整进阶` 双模式；同步将缺失的 `roll.html` 修正为 `suspension.html#roll`，并通过全站链接存在性校验；`labs.html` 增至 **59 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（车架速通浅色、三电进阶深色、`390px` 移动端）目检清晰零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v115 · 《FSCC vs FSEC vs FSAC · 2026 规则差异对照》（`class-diff.html`）（2026-12-30）

- 新增独立离线 `class-diff.html`（`frontend/class-diff/{class-diff.html,data.js,ui.js}`，`0 B` 主包增量），三栏矩阵对照 5 维度 × 24 项关键规则（20 差异 + 4 共用），含 `仅看差异`、18 组原文逐字高亮（对比度 `7.89:1 / 9.23:1`）与 `CLASS-DIFF-2026.json` 导出；`labs.html` 增至 **58 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（全量暖纸、安全回路夜墨、`390px` 移动端）目检清晰零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v114 · 《静态三赛与赛季策略 · 5 幕暗场 CAD 影院》（`static-anim.html`）（2026-12-30）

- 新增独立离线 `static-anim.html`（`frontend/static-anim/{static-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕静态三赛/车检放行/赛季 1,000 分资源分配交互演示（含移动端防回流锁与 6 组原文高亮）；`labs.html` 增至 **57 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`T01`–`T05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v113 · 《机加工与 GD&T · 车间 12 图谱》（`machining-atlas.html`）（2026-12-30）

- 新增独立离线 `machining-atlas.html`（`frontend/machining-atlas/{machining-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），12 幅双基准 SVG 图版覆盖配合/焊接/DFM/紧固/三坐标/粗糙度，含 14 项实测判定与 `MACHINING-GDT-AUDIT.json` 导出；`labs.html` 增至 **56 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`FIT-01` 暖纸、`CMM-01` 夜墨、`390px` 移动端）目检清晰零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v112 · 《空动与规则包络 · 5 幕暗场 CAD 影院》（`aero-anim.html`）（2026-12-30）

- 新增独立离线 `aero-anim.html`（`frontend/aero-anim/{aero-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕空动规律与 `T9.3.1 / T2.1.2` 包络交互演示（含移动端 `#stage/#model/#view` 防回流锁及 4 组原文高亮）；`labs.html` 增至 **55 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 6 张截图（`A01`–`A05` 1440px 与 `390px` 移动端）目检惊艳、零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v111 · 《替代车架与单体壳夹层等效 · SES 交互图谱》（`ses-atlas.html`）（2026-12-30）

- 新增独立离线 `ses-atlas.html`（`frontend/ses-atlas/{ses-atlas.html,data.js,render.js,ui.js}`，`0 B` 主包增量），8 幅双基准 SVG 图版覆盖单体壳/替代车架/夹层物理试验核心规则，含正误量法叠层、6 组原文高亮与 `SES-RULES-AUDIT.json` 导出；`labs.html` 增至 **54 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（`T4.31.1` 暖纸、`M6.1.1` 夜墨、`390px` 移动端）目检清晰零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v110 · 《车辆动力学 · 5 幕暗场 CAD 影院》（`vd-anim.html`）（2026-12-30）

- 新增独立离线 `vd-anim.html`（`frontend/vd-anim/{vd-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕车辆动力学核心定律交互演示（摩擦圆 / 载荷转移 / 侧倾中心 / 阿克曼 / 制动分配 I 曲线），内嵌移动端 `#stage/#model/#view` 高度防回流锁；`labs.html` 增至 **53 入口**（同步更新 `qa/labs88.py` 第 93/121 行与共享词检索断言）。
- 6 张截图（`V01`–`V05` 1440px 与 `390px` 移动端）目检极佳、零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v109 · 《2026 油/电/无人动态计分与耐久效率交互沙盘》（`scoring-sim.html`）（2026-12-30）

- 新增独立离线 `scoring-sim.html`（`frontend/scoring-sim/{scoring-sim.html,data.js,ui.js}`，`0 B` 主包增量），支持 `FSCC / FSEC / FSAC` 三组计分模型、DOO 撞桶罚时、`D6.7.2` 切换、千分堆叠预算条、SVG 得分-时间曲线、耐久效率/回收计算器与 JSON 导出；`labs.html` 增至 **52 入口**（同步更新 `qa/labs88.py` 第 93/121 行）。
- 3 张截图（电车暖纸、无人车夜墨、390px 移动端）目检清晰零重叠零溢出；主离线包保持 **`4,491,427` B**。

## v108 · 《燃油动力、进气限流、噪声与双回路制动影院》（`cv-anim.html`）（2026-12-30）

- 新增独立离线 `cv-anim.html`（`frontend/cv-anim/{cv-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕燃油/噪声/加油颈/双回路制动/BSPD 实时交互模拟；`labs.html` 增至 51 入口。
- 6 张截图目检清晰零重叠零溢出；主离线包保持 **`4,491,427` B**。
- 修复 `ev-anim.html` 与 `cv-anim.html` 在 `@media(max-width:640px)` 下 `full_page=True` 截图触发的 `ResizeObserver`/`100vh` 画布高度正反馈抖动（全局 `#model` 补 `min-height:0`，窄屏锁定 `#stage{flex:0 0 auto}`、`#model{flex:0 0 clamp(275px,76vw,380px);height:clamp(275px,76vw,380px)}` 与 `#view{min-height:0}`），`ev_anim106` ×3 与 `cv_anim108` ×2 连续复跑全绿。

## v107 · 《30 秒规则红线速查与按车型通关清单》（`cheat-sheet.html`，50 入口里程碑）（2026-12-30）

- Window 2 自动唤醒后零浪费恢复暂存的 `v107`，补齐 `frontend/cheat-sheet/ui.js`（仅 `31K` tokens），上线 36 条精选红线速查卡（按油/电/无人过滤、四维度切签、遮罩背诵、打印 A4 自动展开、进度持久化、原文高亮与 JSON 导出，`0 B` 主包增量）。
- `labs.html` 增至 **50 入口**（同步更新 `qa/labs88.py` 第 93/121 行）；3 张截图目检清晰零溢出；主离线包保持 **`4,491,427` B**。

## v106 · 《电车高压与无人安全回路动态演示影院》（`ev-anim.html`）（2026-12-29）

- 新增独立离线 `ev-anim.html`（`frontend/ev-anim/{ev-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），涵盖 5 幕高压与无人安全实时模拟（预充 `≥95%` AIR 门控、TSAL 5 s 放电曲线、SDC 串联高侧锁存复位、ASSI 三灯状态机与高度校验、EBS `≤200 ms` 制动与 `15%` 坡度驻车）。
- 同步更新 `qa/labs88.py` 第 121 行导出总数断言 `48 → 49`；6 张核心截图目检清晰零溢出；主离线包保持 **`4,491,427` B**。

## v105 · 第 04 章 `TT` 17 图版全尺寸交互图谱（`tt-atlas.html`）（2026-12-29）

- 新增独立离线 `tt-atlas.html`（`frontend/tt-atlas/{tt-atlas.html,data.js,render.js,ui.js}`），17 幅双基准交互图版全覆盖 16 条 `TT` 规则，含正误量法切换、实测判定、原文高亮与 JSON 导出；`#exam/TT` 新增双入口横幅（仅 `+72` B），`labs.html` 增至 48 入口。
- 修复 `qa/tt_atlas105.py` 中对 `<g class="fault">` 内子 `<path>` 的隐藏判定（改查 `el.closest('.fault')`）；4 张截图目检清晰零溢出；主离线包 **`4,491,427` B**。

## v104 · 《高危车检动态演示影院》（`scrut-anim.html`）（2026-12-29）

- 新增独立离线 `scrut-anim.html`（`frontend/scrut-anim/{scrut-anim.html,scenes.js,studio.js,ui.js}`，`0 B` 主包增量），延续 `BV1MuUPzYEHx` 暗场 CAD 影棚视觉语言，覆盖 5 幕高危动态车检交互模拟（`T3.6.1` 60° 侧翻、`T3.4.1` 后部橙管举升、`T5.3.1` 防火墙 100 mm 视线阻断、`T4.12.4` 方向盘包络、`T4.27.2` 侧防撞 77 kg 下沉）。
- 7 张核心截图目检清晰、零重叠零溢出；主离线包保持 **`4,491,355` B**，`labs.html` 增至 47 入口。

## v103 · 《车架设计顺序 · 10 幕三维交互影院》（`frame-order.html`）（2026-12-29）

- 新增独立离线 `frame-order.html`（`frontend/frame-order/{frame-order.html,scenes.js,studio.js,ui.js}`），基于真实 59 根空间桁架中心线 1:1 复刻 `BV1MuUPzYEHx` 暗场 CAD 影棚视觉语言，支持自由旋转缩放、实时滑块（`M03` 踏板净距 / `M04` 前环 POV 视线遮挡 / `M05` 主环 `≥50 mm` 净空 / `M08` 半腰 vs 角点三角 / `M09` 逐批长管 + 四类管材截面）、`M07` 左右分屏节点对比与 2026 规则原文高亮抽屉。
- 7 张核心截图（`M01/M04/M05/M07/M09/M10/390px`）目检惊艳清晰、零重叠零溢出；主离线包 **`4,491,355` B**（仅增 `+112` B），`labs.html` 增至 46 入口。

## v102 · 尺寸约束 vs 材料要求分模块拆解、`materials.html` 与 `T3.4.1 / T3.6.1` 精解图（2026-12-29）

- `#exam` 在 `TS / TL / TT` 等混合章节完成尺寸约束 / 材料要求 / 检验流程模块切签与双入口横幅，并上线独立离线 `materials.html`（5 模块 / 18 卡 / `D×t` 圆管实时验算器 / 原文高亮 / JSON 导出，`0 B` 主包增量，`labs.html` 增至 45 入口）。
- `T3.4.1` 升级为双图精解（后视端面放大 + 三态高度基准），`T3.6.1` 补齐重心 CG 垂线与错误侧翻越界虚线；修正 `qa/exam52.py` `check_svg` 跳过 `display:none` 的隐藏故障标注、`qa/materials_tl102.py` 对零宽竖直 `path.fault` 改查计算样式、`qa/vehicle_atlas99.py` 期望图数 `8 → 9`。
- 7 张核心截图目检清晰零溢出；`方程式工坊.html = 4,491,243` B，`exam-diagrams.js = 25,142` B，`exam-vehicle-diagrams.js = 4,715` B。

## v101 · UX 增强包（红线高亮 / 671 条款全文检索 / 刷题原文 / 图谱直达）与三路分片提速（2026-12-29）

- `#exam`、`atlas.html`、`vehicle-atlas.html` 全部原文面板接入红线关键词与数值自动高亮（最低计算对比度 `5.57:1`），`#exam/search` 支持检索全部 671 条 PDF 原文并返回命中摘录；`#exam/quiz` 与 `#exam/rush` 复盘卡支持懒加载内联原文；双图谱新增「精读卡片 ↗」。
- `qa/verify.py` 完成 `--shard 1/3 | 2/3 | 3/3` 三路并行拆分（381 行原检查逻辑零删减），新增 `qa/ux_pack101.py`；`py qa/run_all.py` **59/59 套件并发全绿（wall `157.8s`，sum `906.6s`，`5.7×`，`jobs=6`）**，较 `v100` 的 `229.5s` 提速 **31.2%**。6 张截图目检清晰零溢出；`方程式工坊.html = 4,487,748` B。

## v96–v100 · 原文折叠、检测板动画、斜撑/防火墙精修与整车 `TL` 图谱（2026-12-29）

- `v96`（`91a0a0d`）：提取 111 卡片 / 671 条规则原文至 `exam-raw.json` + 纯 JS RFC 1951 同步压缩，`4,475,907` B，52/52 PASS。
- `v97`（`cd6fdcf`）：新增独立 `template.html` 双视口检测板动画工作台（3 模式 / 10 场景），53/53 PASS。
- `v98`（`b070d73`）：精校 `T4.12.4` / `T4.13.4` / `T4.13.3` 连接点并默认折叠全部 25 张已图解卡片，54/54 PASS。
- `v99`（`2857c47`）：新增 `vehicle-atlas.html`（17 图版 / 11 TL 规则）与 `exam-vehicle-diagrams.js`（8 图），55/55 PASS。
- `v100`（`c3e53d1`）：修正 `T5.3.1 / T5.5.1` 防火墙 100 mm 观察区比例为真实 `1/3` 头盔高（`33.33%` / `33.09%`），56/56 PASS。

## v95 · `#series/chassis` Stage 2 头枕三角支撑结构修复 + `atlas.html` 目录挂接（2026-12-29）

- 移除 `frontend/components/explainer.js` Stage 2 旧悬空红蝶结支架，补齐主环立管、主环后斜撑、后舱上纵梁/立柱、`40 mm` 软垫 + 红背板，4 枚绿色节点圆点将闭合三角支撑焊死在主环与斜撑上，座椅靠背与肩带锚点角度带全部真实落位；高分辨率暖纸特写/全图/夜墨三张截图目检零重叠零悬空。
- `atlas.html` 并入 `labs.html`（**42 入口 / 39 可追踪 / 3 导航**），`scripts/build.py` 扩展 CSS 无损 `0.x → .x` 与标签间换行压缩，`方程式工坊.html` 稳守 **`4,499,958` B**（`< 4.50 MB` 黄线）；`py qa/run_all.py` **51/51 套件并发全绿（wall `216.6s`，sum `849.7s`，`3.9×`，`jobs=6`）**。

## v93–v94 · 车架规则双基准点精校与 35 幅全尺寸图谱 `atlas.html`（2026-12-29）

- **v93**：精校 `frontend/components/exam-diagrams.js`（`23,144 → 24,910` B）全部 19 条 / 26 幅图，新增 112 个精确双红点基准与统一朝右侧视；高分辨率目检 `T4.20.1`（图 1 暖纸/夜墨、图 2 三处等比例 `≥25 mm`）、`T4.12.4`、`T4.10.5`、`T4.11.1`、`T4.22.1`、`T4.27.2` 全部准确无混淆、零重叠。
- **v94**：新增独立 `atlas.html`（`frontend/atlas/{atlas.html,data.js,render.js,ui.js}` + `qa/atlas94.py`），共 **35 幅图版**全覆盖 21 条 TS 规则，含一键正误量法对比与实测即时判定；`scripts/build.py` 扩展块级/SVG 标签间换行无损压缩，主离线单文件压回 **`4,499,698` B**（`< 4.50 MB` 黄线）。
- `py qa/run_all.py` **51/51 套件并发全绿（wall `225.8s`，sum `861.4s`，`3.8×`，`jobs=6`）**。

## v90–v92 · 测功标定、电制动回收与设计答辩 150 分演练（2026-12-29）

- 3 路并行 Codex（共 `99.9K` tokens）一次过 QA 新增 3 大专项工坊：`dynoecu.html`（`v90`）、`regen.html`（`v91`）、`judge.html`（`v92`），全部内置双预设 5/5 开箱全绿、4 类故障红线、双人签核回写 `fl_lab_relay_v1` 与 JSON/CSV 导出。
- 同步将 3 项工坊登记至 `labs.html`（**41 入口 / 39 可追踪 / 2 导航**），主离线单文件零字节膨胀保持 **`4,498,501` B**。
- `py qa/run_all.py` **50/50 套件并发全绿（wall `211.6s`，sum `814.9s`，`3.9×`，`jobs=6`）**；7 张核心截图（含双轴外特性、爆震红线、I 曲线防抱死、六维雷达图、四级证据链与夜墨签核）目检清晰零重叠。

## v87–v89 · `#series/chassis` 三维扭转、全景目录 `labs.html` 与焊装工坊 `weldjig.html`（2026-12-29）

- **v87**：`frontend/components/explainer.js` 删除旧 12 点 `space()`（净删 25 行），第 `3 / 6 / 7（过弯）` 阶段接入 `renderChassisIsoSeries()` 真实 59 根杆件三维空间桁架与纵轴扭转，零 `skewY`。
- **v88**：新增 `labs.html`（`frontend/labs/{labs.html,catalog.js,ui.js}` + `qa/labs88.py`），汇总全站 38 个入口（36 可追踪 + 2 导航），修正 `qa/labs88.py` 静态/离线链接差异与 `executable_path=CHROME`。
- **v89**：新增 `weldjig.html`（`frontend/weldjig/*` + `qa/weldjig89.py`），修复 `view.js` 第 36 行 Stage 2 `s.heat → r.heat` 笔误及 QA `executable_path=CHROME` / 链接对比后一次全绿。
- `py qa/run_all.py` **47/47 套件并发全绿（wall `209.5s`，sum `790.6s`，`3.8×`，`jobs=6`）**；8 张核心截图目检清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 **`4,498,501` B**（`< 4.50 MB` 黄线）。

## v80–v86 · 59 根杆件三维空间桁架 `T4.1.1`、可复用底座与 7 大专项工坊（2026-12-29）

- 新增 `frontend/components/chassis-iso.js`（`4,544` B）并接入 `#exam/TS` `T4.1.1`（复用全局 `framePoints`/`frameLines`，零硬编码浅色 `#fbfaf6`/`#223e42`、零 `skewY`，钢蓝 `--blue` 四主题 AA+，修复 `examDimensionZoom` 无 `<marker>` 空指针保护）；另沉淀 `frontend/lab-shell.js`（`5,528` B）与 `qa/lab_qa_base.py`（`5,644` B）。
- 并发批量构建并接入 7 大独立专项工坊（`cooling.html` / `harness.html` / `setup.html` / `gearbox.html` / `damper.html` / `costbom.html` / `safety.html`），并入 `qa/run_all.py`（同时修复取消任务时的 `CancelledError` 处理）；`scripts/build.py` 无损压缩块级/SVG 标签间换行，使主离线单文件稳守 **`4,499,559` B**（`< 4.50 MB` 黄线）。
- `py qa/run_all.py` **45/45 套件并发全绿（wall `211.1s`，sum `784.7s`，`3.7×`，`jobs=6`）**；9 张核心截图（`T4.1.1` 暖纸/夜墨 + `v80`–`v86` 全部 7 个新工坊首屏）人工目检清晰零重叠、四主题 AA+、`390px` 零溢出。

## v79 · 整车称重、质心高度、60° 侧翻与四轮角重配平工作台（2026-12-29）

- 新增独立专项工作台 `weight.html`（`frontend/weight/{weight.html,presets.js,model.js,view.js,ui.js}`），内置 FSCC `220 kg` / FSEC `265 kg` 双预设 × 5 关交互与 SVG 图解（分系统质量预算堆叠条、前后轴荷与静态质心侧视坐标、60° 侧翻几何初筛、四轮地磅角重与对角比、双人签核板），支持 JSON/CSV 与 `fl_lab_relay_v1.weight`。
- `py qa/run_all.py` **38/38 套件全绿（`521.9s`）**；全部 7 张 `v79_*.png` 人工目检清晰无重叠、四主题 AA+ 自适应优异、`390px` 零溢出。离线单文件 **`4,499,393` B**（稳守 `4.50 MB` 黄线以下）。

## v78 · FSCC `20 mm` 限流阀进气与喷油标定工作台（2026-12-29）

- 新增独立专项工作台 `intake.html`（`frontend/intake/{intake.html,presets.js,model.js,view.js,ui.js}`），内置单缸 450 cc / 直四 600 cc 双预设 × 5 关交互与 SVG 图解（文丘里限流阀剖面、Helmholtz 谐振腔、喷油占空比与 Lambda 带、22 km 耐久油耗红线、双人签核板），修正汽油密度 `0.745 kg/L` 单位换算，支持 JSON/CSV 与 `fl_lab_relay_v1.intake`。
- `py qa/run_all.py` **37/37 套件全绿（`511.0s`）**；全部 7 张 `v78_*.png` 人工目检清晰无重叠、夜墨主题自适应优异、`390px` 零溢出。离线单文件 **`4,498,941` B**（稳守 `4.50 MB` 黄线以下）。

## v77 · `#exam` 规则可读性重构与 `#exam/rush` 分组别抢车号（2026-12-29）

- 重构 `frontend/pages/exam.js` 与 `frontend/styles/exam.css`（圆角规则卡片、条款编号徽章、四色语义标签、TS 折叠图谱索引）；重构 `frontend/components/exam-rush.js`（三组别动态题池与专属号段、持久化 `exam52.cls`、三组最快成绩栏、四档榜单筛选、`组别` 色彩徽章、考场组别徽章与组内排名）。
- `py qa/run_all.py` **36/36 套件全绿（`526.6s`）**；全部 7 张 `v77_*.png` 人工目检清晰无重叠、夜墨主题自适应优异、`390px` 零溢出。离线单文件 **`4,498,464` B**（净增 `+2,160` B，稳守 `4.50 MB` 黄线以下）。

## v76 · 车架变形修复与 `#exam` TS 规则尺寸图谱（2026-12-29）

- 重构 `frontend/components/explainer.js` 中 `#series/chassis` 第 `1 / 3 / 6 / 7 / 8` 阶段（移除 `skewY(-4)` 与非均匀缩放，替换为等比例三维轴测桁架骨架、水平平行侧防撞箱体，并微调 Stage 6 `θ` 角弧线至底管下方净空处）。
- 用紧凑参数化 SVG 引擎重写 `frontend/components/exam-diagrams.js`（**`22,787` B**，覆盖全部 19 条规则 / 26 幅图 / 219 处标注），彻底清除硬编码浅色 `#fbfaf6` / `#223e42` 并修复 `T4.1.1` 与 `T4.12.4` 变形压线；外部 `322 KB` PDF 原图版已完整留档于 `work/external_exam_pdfcrops_backup/`。
- `py qa/run_all.py` **35/35 套件全绿（`490.0s`）**；全部 8 张 `v76_*.png` 与 7 张补充抽检图（`T4.10.5` / `T4.20.1` / `T4.22.1` / `T4.27.2` / `T5.1.1` / `T6.1.2` / `series_s6_polished`）人工目检清晰无重叠、夜墨主题自适应优异。离线单文件 **`4,496,304` B**（距 `4.50 MB` 黄线余量 `3.7 KB`）。

## v75 · FSEC 电池包热平衡与 60 °C 耐久红线工作台（2026-12-29）

- 新增独立专项工作台 `thermal.html`（`frontend/thermal/{thermal.html,presets.js,model.js,view.js,ui.js}`），内置风冷 18650（`96S8P`）/ 液冷铝冷板（`120S4P`）两套预设 × 5 关交互与 SVG 图解（焦耳热负荷条、冷却循环拓扑与 ΔT、22 km 耐久温升与 60 °C 红线曲线、1.25× 散热裕量柱图、热管理签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.thermal`。
- 首轮回归曾受并发 `#exam` 编辑将 `方程式工坊.html` 推至 `4,561,381` B 影响；先将并发编辑安全备份至 `work/exam_atlas_backup/` 并单独隔离提交 `v75` 后，重建复跑 `py qa/run_all.py` **34/34 套件全绿（`551.1s`）**；逐张目检 7 张 `v75_*.png` 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,470,947` 字节（距 `4.50 MB` 黄线余量 `29.1 KB`）。

## v74 · 整车工程 24 项全景矩阵仪表盘（2026-12-29）

- 新增独立总控页 `mastery.html`（`frontend/mastery/{mastery.html,catalog.js,ui.js}`），按四大维度（`4×6 = 24`）只读聚合 `fl_lab_relay_v1` 并绘制 SVG 总进度环 + 四维柱状条，纯 DOM `textContent` 防 XSS，支持导出 `FORMULA-LAB-MASTER-BUNDLE.json`。
- 首轮 `mastery74` 因 Playwright 对 SVG `<text class="percent">` 调用 `inner_text()` 报非 HTMLElement；改为 `text_content()` 后重跑 `mastery74 / exam52 / hub56 / study59 / spechub67` 全部通过（33/33 套件全绿）；目检 3 张 `v74_*.png` 清晰无重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,470,434` 字节（距 `4.50 MB` 黄线余量 `29.6 KB`）。

## v73 · P 房运维、180 s 耐久换手与干换雨胎指挥台（2026-12-29）

- 新增独立专项工作台 `pitops.html`（`frontend/pitops/{pitops.html,presets.js,model.js,view.js,ui.js}`），内置耐久标准换手/突发降雨换胎两套预设 × 5 关交互与 SVG 图解（6 段 180 s 甘特图、带花纹雨胎俯视整车示意、Tier A/B/C 备件条、2×3 发车区安全签核胶囊、P 房放行板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.pitops`。
- `py qa/run_all.py` **32/32 套件一次全绿（`522.6s`）**；逐张目检 7 张 `v73_*.png` 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,470,108` 字节（距 `4.50 MB` 黄线余量 `29.9 KB`）。

## v72 · 车架扭转刚度、4130 焊缝 HAZ 疲劳与模态解耦工作台（2026-12-29）

- 新增独立专项工作台 `stiffness.html`（`frontend/stiffness/{stiffness.html,presets.js,model.js,view.js,ui.js}`），内置 4130 钢管桁架/混合单体壳两套预设 × 5 关交互与 SVG 图解（kt/kroll 有效侧倾刚度曲线、Modified Goodman 疲劳图、模态频率分离箭头、比扭刚/三角化/质量预算条、签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.stiffness`。
- `py qa/run_all.py` **31/31 套件一次全绿（`485.7s`）**；逐张目检 7 张 `v72_*.png` 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,469,659` 字节（距 `4.50 MB` 黄线余量 `30.3 KB`）。

## v71 · 驱动传动半轴扭转、临界转速、LSD 与链防护工作台（2026-12-29）

- 新增独立专项工作台 `drivetrain.html`（`frontend/drivetrain/{drivetrain.html,presets.js,model.js,view.js,ui.js}`），内置 600 cc 链传动/电车单级减速两套预设 × 5 关交互与 SVG 图解（应力渐变空心/实心半轴截面、一阶涡动包络与扭角尺、LSD 扭矩分配与坡角示意、链轮与全周防护弧、签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.drivetrain`。
- `py qa/run_all.py` **30/30 套件一次全绿（`474.9s`）**；逐张目检 7 张 `v71_*.png` 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,469,164` 字节（距 `4.50 MB` 黄线余量 `30.8 KB`）。

## v70 · 赛道遥测与数采分析工作台（2026-12-29）

- 新增独立专项工作台 `telemetry.html`（`frontend/telemetry/{telemetry.html,presets.js,model.js,view.js,ui.js}`），内置 AutoX/Endurance 两套预设 × 5 关交互与 SVG 图解（分段累计 Δt 折线、油刹滑行堆叠与重叠条、K_us 不足转向平衡尺、7 档对称减震速度直方图、签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.telemetry`。
- 首轮 `telemetry70` 检出 `S3 +1.20 s` 右界超限 `1.5 px`；本地收紧 X 轴步距并顺手修复 `view.js` 中 `badge()` 与签核胶囊的 `rect(fill, rx)` 参数顺序颠倒后，重建复跑 `telemetry70 / exam52 / hub56 / study59 / spechub67` 全部通过（29/29 套件全绿）；逐张目检 7 张 `v70_*.png` 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,468,696` 字节（距 `4.50 MB` 黄线余量 `31.3 KB`）。

## v69 · 轮胎载荷敏感性、侧偏角、摩擦圆与胎压窗口工作台（2026-12-29）

- 新增独立专项工作台 `tire.html`（`frontend/tire/{tire.html,presets.js,model.js,view.js,ui.js}`），内置干地光头胎/湿地雨胎两套预设 × 5 关交互与 SVG 图解（μ(Fz) 载荷敏感曲线、简化 Pacejka Fy(α)、Fx–Fy 联合摩擦圆、冷热胎压窗与外倾示意、签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.tire`。
- 首轮 `py qa/run_all.py` 28/28 套件全绿（`444.5s`）；复核时将干胎预设默认 `fxReqN` 由 `620` 微调为 `580` N（联合利用率由 `100.5%` 改为 `97.8%`），使默认 5 关开箱全绿，重建并重跑 `qa/tire69.py` PASS；逐张目检 7 张 `v69_*.png`（含更新后的 `s2_circle` / `s4_dark_blue`）清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,468,223` 字节（距 `4.50 MB` 黄线余量 `31.8 KB`）。

## v68 · 人机座舱、95% 模板、六点安全带与头枕工作台（2026-12-29）

- 新增独立专项工作台 `ergo.html`（`frontend/ergo/{ergo.html,presets.js,model.js,view.js,ui.js}`），内置直立钢管/斜躺单体壳两套预设 × 5 关交互与 SVG 图解（95% 三圆模板侧视、六点安全带侧/后视角度扇区、头枕剖面与四项阈值尺、下视角与方向盘可达性、签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.ergo`；原有 12/7 契约零改动。
- `py qa/run_all.py` 27/27 套件一次全绿（`432.0s`）；逐张目检 `work/v68_check/v68_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,467,299` 字节（距 `4.50 MB` 黄线余量 `32.7 KB`）。

## v67 · 七大专项工程工作台统一进度汇总（2026-12-29）

- 新增 `.spechub67`（`frontend/pages/study.js`、`frontend/styles/study.css`）与 `#specHub67`（`frontend/review/review.html`、`frontend/review/review.js`），实时汇总 `composites / electronics / scrut / workshop / autonomous / steering / iad` 七项本机签核状态并支持导出 `SPECIALIZED-PRECHECK-BUNDLE.json`；保留 `.labhub59`（12 卡）与 `#extHub56`（7 卡）契约零改动。
- `py qa/run_all.py` 26/26 套件一次全绿（`396.4s`，含 XSS 注入校验 `spechub67`）；目检 `work/v67_check/v67_*.png` 全部 3 张截图清晰无溢出。离线单文件 `4,466,468` 字节（距 `4.50 MB` 黄线余量 `33.5 KB`）。

## v66 · 缓冲吸能（IAD）与防侵板（AIP）校核工作台（2026-12-29）

- 新增独立专项工作台 `iad.html`（`frontend/iad/{iad.html,presets.js,model.js,view.js,ui.js}`），内置标准铝蜂窝/自制复材两套预设 × 5 关交互与 SVG 图解（侧/正视包络与动能条、理想化减速度脉冲曲线、AIP 板厚剖面、8×M8 螺栓分布与塑变净距尺、IAD/AIP 签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.iad`；主 12 项 `.lab-bar` 零改动。
- `py qa/run_all.py` 25/25 套件一次全绿（`397.8s`）；逐张目检 `work/v66_check/v66_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,463,978` 字节（距 `4.50 MB` 黄线余量 `36.0 KB`）。

## v65 · 阿克曼转向几何、主销偏移距与跳动转向工作台（2026-12-29）

- 新增独立专项工作台 `steering.html`（`frontend/steering/{steering.html,presets.js,model.js,view.js,ui.js}`），内置 AutoX/Endurance 两套预设 × 5 关交互与 SVG 图解（阿克曼俯视转向中心、正视内倾+侧视后倾双剖面、自由行程与手力阈值条、±25 mm 跳动转向容差带、四轮定位签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.steering`；主 12 项 `.lab-bar` 零改动。
- `py qa/run_all.py` 24/24 套件一次全绿（`373.3s`）；逐张目检 `work/v65_check/v65_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,463,439` 字节（距 `4.50 MB` 黄线余量 `36.6 KB`）。

## v64 · 无人驾驶感知视场、EBS、循迹计分与 ASSI 工作台（2026-12-29）

- 新增独立专项工作台 `autonomous.html`（`frontend/autonomous/{autonomous.html,presets.js,model.js,view.js,ui.js}`），内置高速循迹/EBS 认证两套预设 × 5 关交互与 SVG 图解（双传感器扇区俯视与停车距弧线、反应/制动叠条与双阈值尺、D9.4 循迹得分曲线、ASSI 三灯与五态状态机、FSAC 任务签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.autonomous`；主 12 项 `.lab-bar` 零改动。
- `py qa/run_all.py` 23/23 套件一次全绿（`363.8s`）；逐张目检 `work/v64_check/v64_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,462,863` 字节（距 `4.50 MB` 黄线余量 `37.1 KB`）。

## v63 · 紧固件预紧、公差叠加、焊缝与轴承寿命工作台（2026-12-29）

- 新增独立专项工作台 `workshop.html`（`frontend/workshop/{workshop.html,presets.js,model.js,view.js,ui.js}`），内置钢吊耳/铝立柱两套预设 × 5 关交互与 SVG 图解（预紧力保证载荷窗、螺纹旋合剖面、WC/RSS 四件公差带、角焊缝喉厚与轴承 L10h 对数刻度、装配签核板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.workshop`；主 12 项 `.lab-bar` 零改动。
- `py qa/run_all.py` 22/22 套件一次全绿（`353.7s`）；逐张目检 `work/v63_check/v63_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,461,874` 字节（距 `4.50 MB` 黄线余量 `38.1 KB`）。

## v62 · 赛场车检六关记录与放行贴纸工作台（2026-12-29）

- 新增独立专项工作台 `scrut.html`（`frontend/scrut/{scrut.html,presets.js,model.js,view.js,ui.js}`），内置 CV / EV / AV 三套预设 × 5 关交互与 SVG 图解（逃生/称重水平标尺、动态 45°/60° 倾斜角与质心铅垂线、组别专项阈值、四轮抱死俯视示意图、6 枚车检放行贴纸板）、4 类故障反例、双人签核与 `fl_lab_relay_v1.scrut`；主 12 项 `.lab-bar` 零改动。
- `py qa/run_all.py` 21/21 套件一次全绿（`345.2s`）；逐张目检 `work/v62_check/v62_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,461,117` 字节（距 `4.50 MB` 黄线余量 `38.9 KB`）。

## v61 · 低压线束压降、CAN 总线与数采防混叠工作台（2026-12-28）

- 新增独立专项工作台 `electronics.html`（`frontend/electronics/{electronics.html,presets.js,model.js,view.js,ui.js}`），内置 12 V / 24 V 两套预设 × 5 关交互与 SVG 图解（含双绞线 CAN 终端电阻拓扑、压降载流标尺、防混叠频率条、电流堆叠续航）、4 类故障反例、双人签核与 `fl_lab_relay_v1.electronics`；主 12 项 `.lab-bar` 零改动。
- `py qa/run_all.py` 20/20 套件一次全绿（`335.1s`）；逐张目检 `work/v61_check/v61_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,460,451` 字节（距 `4.50 MB` 黄线余量 `39.5 KB`）。

## v60 · 复材夹层 SES 三点弯与真空袋工艺工作台（2026-12-28）

- 新增独立专项工作台 `composites.html`（`frontend/composites/{composites.html,presets.js,model.js,view.js,ui.js}`），内置单体壳/空动翼两套预设 × 5 关交互与 SVG 图解（含铝蜂窝截面、铺层方向与翘曲箭头、三点弯剪切与真空压差仪表）、4 类故障反例、双人签核与 `fl_lab_relay_v1.composites`；主 12 项 `.lab-bar` 零改动。
- `py qa/run_all.py` 19/19 套件一次全绿（`325.5s`）；逐张目检 `work/v60_check/v60_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,459,874` 字节（距 `4.50 MB` 黄线余量 `40.1 KB`）。

## v59 · `#study` 十二大工程实验室实时进度总览卡（2026-12-28）

- 在 `#study` 概览页新增 `.labhub59` 实时 12 卡进度总览（监听 `storage`、纯 `escapeText` 转义、不改动 `.learn42 a == 15` 与 `nodes42`）。
- `py qa/run_all.py` 18/18 套件一次全绿（`315.4s`，含 XSS 与四主题八档宽度校验 `study59`）；目检 `work/v59_check/v59_*.png` 全部 3 张截图清晰无溢出。离线单文件 `4,459,207` 字节（距 `4.50 MB` 黄线余量 `40.8 KB`）。

## v58 · 静态三赛 325 分与 1000 分整赛季策略工作台（2026-12-28）

- 新增第 12 独立子实验室 `static.html`（`frontend/static/{static.html,presets.js,model.js,view.js,ui.js}`），内置新队/强队两套预设 × 5 关交互与 SVG 图解、4 类故障反例（验证不足、迟交 8 天 DQ、低价亏损、动态失分）、跨实验室导入 `testing.dynamicTotal`、6 文档清单与双人签核（`fl_lab_relay_v1.static`）。全站 `.lab-bar` 升至 12 项，`review.html` 汇总面板与 `qa/hub56.py` 升至 7 项，`exam.js` `S1.1` 与 `Ctrl+K` 接入直链。
- `py qa/run_all.py` 17/17 套件一次全绿（`313.6s`）；逐张目检 `work/v58_check/v58_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,456,531` 字节（距 `4.50 MB` 黄线余量 `43.5 KB`）。

## v57 · 赛道测试、G-G 附着圆与动态赛官方计分工作台（2026-12-28）

- 新增第 11 独立子实验室 `testing.html`（`frontend/testing/{testing.html,presets.js,model.js,view.js,ui.js}`），内置油电/无人两套预设 × 5 关交互与 SVG 图解、4 类故障反例（连续倒桶、超附着圆、换手/油耗超限、胎温异常）、双人签核与 `fl_lab_relay_v1.testing`（含 `dynamicTotal`）。全站 `.lab-bar` 升至 11 项，`review.html` 汇总面板与 `qa/hub56.py` 同步升至 6 项，`exam.js` `D6.4.1 / D8.18.1` 与 `Ctrl+K` 接入直链。
- `py qa/run_all.py` 16/16 套件一次全绿（`304.6s`）；逐张目检 `work/v57_check/v57_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,455,864` 字节（距 `4.50 MB` 黄线余量 `44.1 KB`）。

## v56 · 十大工程实验室本机签核汇总面板（2026-12-28）

- 在 `review.html` 新增只读 `#extHub56` 汇总面板（`partflow / evpack / aero / brake / powertrain`），纯 DOM `textContent` 转义渲染、监听 `storage` 实时刷新、支持导出 `VEHICLE-PRECHECK-BUNDLE.json`，不改动原有 7 类合同。
- `py qa/run_all.py` 15/15 套件一次全绿（`293.0s`，含 `review47` 与 XSS 注入测试 `hub56`）；目检 `work/v56_check/v56_*.png` 全部 3 张截图清晰无溢出。离线单文件 `4,455,291` 字节（增量 `+0 B`）。

## v55 · 动力传动齿比、75 m 加速与冷却热平衡工作台（2026-12-28）

- 新增第 10 独立子实验室 `powertrain.html`（`frontend/powertrain/{powertrain.html,presets.js,model.js,view.js,ui.js}`），内置 CV 600 cc / EV 单级减速两套预设 × 5 关交互与 SVG 图解、4 类故障反例（终传比过大、低附着、散热不足、限流阀/噪声/热超限）、双人签核与 `fl_lab_relay_v1.powertrain`；全站 `.lab-bar` 升至 10 项，`exam.js` `CV1.1.1 / CV2.1.1` 与 `Ctrl+K` 接入直链。
- `py qa/run_all.py` 14/14 套件一次全绿（`292.2s`）；逐张目检 `work/v55_check/v55_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,455,291` 字节（距 `4.50 MB` 黄线余量 `44.7 KB`）。

## v54 · 制动双回路液压、I-曲线与抱死车检工作台（2026-12-28）

- 新增第 9 独立子实验室 `brake.html`（`frontend/brake/{brake.html,presets.js,model.js,view.js,ui.js}`），内置油车/电车两套预设 × 5 关交互与 SVG 图解、4 类故障反例（偏置过小后轮先锁、主缸超压、低摩擦不抱死、薄盘热衰退）、BSPD 500 ms + 四轮抱死复核与 `fl_lab_relay_v1.brake`；全站 `.lab-bar` 升至 9 项，`exam.js` `T7.1.1` 与 `Ctrl+K` 接入直链。
- `py qa/run_all.py` 13/13 套件一次全绿（`285.6s`）；逐张目检 `work/v54_check/v54_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,454,422` 字节（仅增 `+454 B`）。

## v53 · 空气动力学套件与 T9.3.1 规则包络工作台（2026-12-28）

- 新增第 8 独立子实验室 `aero.html`（`frontend/aero/{aero.html,presets.js,model.js,view.js,ui.js}`），内置两套预设 × 5 关交互与 SVG 图解、4 类故障反例（包络超限、18° 失速、CoP 前移、低速增重）、双人签核与 `fl_lab_relay_v1.aero`；全站 `.lab-bar` 升至 8 项，`exam.js` `T9.3.1` 与 `Ctrl+K` 接入直链。
- `py qa/run_all.py` 12/12 套件一次全绿（`276.2s`）；逐张目检 `work/v53_check/v53_*.png` 全部 7 张截图，SVG 清晰零重叠、四主题 AA+、`390px` 零溢出。离线单文件 `4,453,968` 字节（仅增 `+484 B`）。

## v52 · `#exam` 规则精讲升级与 FSC「模拟抢车号」（2026-12-28）

- 新增 `frontend/components/exam-diagrams.js`（6 张规则 SVG 图解：`T4.10.5 / T5.1.1 / T9.3.1 / EV5.3.1 / EV4.6.1 / D6.4.1`）与 `frontend/components/exam-rush.js`（`#exam/rush` 模拟抢车号考场），升级 `exam.js` / `exam.css`（车型筛选、遮罩背诵、`EV5.3.1 / EV6.1.1` 直链 `evpack.html`）。未改动 `exam-data.js` 与任何 SHA-256 保护文件。
- 首轮 `qa/run_all.py` 前 10 套件全绿，`exam52.py` 检出车号牌 SVG 中 `E07` 大字与上下行文字间距过近；本地将车号牌扩至 `viewBox="0 0 420 200"` 并拉大行距后，`build + exam52` 立即通过（`exam52 OK 4453484`）。
- 逐张目检 `work/v52_check/v52_*.png` 全部 6 张截图，SVG 图解零重叠、遮罩交互清晰、错误提示未透露具体错题、夜墨靛青车号牌与 `390px` 移动端排版均清晰无溢出。离线单文件 `4,453,484` 字节（距 `4.50 MB` 黄线余量 `46.5 KB`）。

## v51 · FSEC 电车三电与高压安全回路实战工作台（2026-12-28）

- 新增独立子实验室 `evpack.html`（`frontend/evpack/{evpack.html,presets.js,model.js,view.js,ui.js}`），内置 `pack400`（96S8P）与 `pack500`（120S4P）两套预设、5 关交互与 SVG 图解、3 类故障反例（4 分段超限、熔断大于载流、放电超 5 s）、9 节点 SDC 与 AIR 粘连/IMD 故障/锁存复核、22 km 能耗估算及双人签核导出（`fl_lab_relay_v1.evpack`）。
- 七大子实验室统一 7 项 `.lab-bar`，`suspension / review / partflow / evpack` 接入 `Ctrl+K` `searchIndex`（未改 `nodes42` 与 `.learn42 a == 15`）。
- `py qa/run_all.py` 10/10 套件一次全绿（`254.1s`）；`evpack51.py` 覆盖两预设 × 5 关、SVG 零重叠/零越界、四主题 AA+ 对比度、八档宽度零溢出；逐张目检 `work/v51_check/v51_*.png` 全部 7 张。离线单文件 `4,436,193` 字节（仅增 `+953 B`）。

## v35 · 三台机床与 15 台设备回归

- 旧验收脚本仍按 12 台设备核对入口，且会把新增机床当作量具测试。更新设备顺序和数量，按设备类型选择量具控件测试。首页 S 级视频数仍为 12。离线体积上限与构建脚本统一为 4,250,000 字节，实测 4,174,358 字节。
- 折弯机、磨床、带锯床分别有 175、171、206 个网格，故障态分别变化 42、170、31 个采样像素。逐张复核等轴视图、动作、故障、2D 蓝图和 390px 手机视图，未见文字重叠或裁切。
- 全量回归通过。373 条路由在 320–1440px 八档宽度均无横向溢出，四主题对比度、保护文件哈希、静态站和离线版检查通过。首页动画采样 60.0 fps。

## v34 · 车架课程和构建压缩（2026-12-27）

- 首轮检查发现车架合集被阶段排序打乱。保留合集原序，仅在阶段视图排序。复测了新增三组合集的完整 BV 顺序、莞翎 01–08 集以及本地导入后的 42 → 43 → 42 条变化。目检 1440px 和 390px 下的第 04 集、ANSYS 和单体壳条目，长标题正常换行。
- 压缩前后 244 个顶层 JS 语句的语法树逐项相同。另测行内注释、网址、正则、嵌套模板、模板内空行与未闭合模板。离线 HTML 为 4,133,406 字节，距 4,250,000 字节上限还有 116,594 字节。
- 全量 QA 退出 0。370 条路由、8 档宽度零溢出、四主题最低对比度 4.75:1、风洞 60.0 fps、12 台设备、34 张 WebP、6 项导航、零外网请求，受保护文件及备份树 SHA-256 全部通过。详见[视频审计](./video_quality_audit.md)。

## v33 · 立式台钻与 TIG 焊接工位（2026-12-27）

- 台钻的钻夹头投影点曾命中护罩边框，现改指向刀具。逐个切换到其他部件，再点击原锚点，确认 14 个实体和对应 SVG 标注均可选中。另测每台 201 个半百分点，已切除的材料和已生成的焊纹随进度单调增加，慢放、故障播放、拖拽接管镜头和 100% 停止通过。
- 局部放大窗曾跳过半透明模型，枪柄也会挡住熔池。现按马鞍口切线调整焊枪姿态，近景随焊口旋转，单独绘制保护气和弧光，近景隐藏枪柄。复核 86% 熄弧、95.5% 仍保气、100% 停气，并逐张目检 7 张 `v33_*.png`。
- 故障切换时，台钻与 TIG 的 WebGL 缓冲分别变化 49,273 和 4,640 个像素。一次 TIG 复位有 9 个像素发生色阶舍入，全帧 RGBA 总差为 12。v33 同时限制单像素四通道合计差值 ≤ 4 和全帧差值 ≤ 64，最终两机复位总差均为 0。v32 原有阈值保留。
- `python scripts/build.py` 和 `python qa/verify.py` 均退出 0。370 条路由、8 档视口零溢出，四主题新设备文字最低对比度 4.75∶1，风洞 60.0 fps。离线 HTML 4,198,236 字节，34 张 WebP，6 项导航。离线浏览器零外网请求，受保护文件 SHA-256 不变，ZIP 与静态站逐文件一致。

## v32 · 共享机床工坊与上丝顺序（2026-12-27）

- DK7735 改成第 3 章穿轮、第 4 章排丝。固定相机比较 30% 与 44%、52% 与 68%，分别有 2,288 和 18,333 个像素明显变化，蓝色像素分别增加 823 和 1,712。沿用四轮共面、竖轴张紧轮接触、按键灯色及拔柄方向检查。
- 初版刀架挡住车刀，桌面局部放大视图现隐藏刀架外壳，保留刀杆、刀片与轴肩。铣床 66% 进入换刀时，标注曾指向尚未装入的铣刀，已改为跟踪当前在位刀具。逐章检查边界前 0.5% 与边界帧，并目检 7 张 `v32_*.png`。
- 故障复位后少量像素有微小色差。改为直接比较 WebGL 颜色缓冲，最多允许 8 个像素不同且 RGBA 绝对差总和不超过 64。本次全量实测铣床为 5 个像素、总差 6，车床均为 0。减弱动态下同一静帧重复采样仍要求哈希相等。另测两机慢放、拖拽接管、跨章和 100% 停止，播放期间无几何缓冲重新上传。
- `python scripts/build.py` 和 `python qa/verify.py` 均退出 0。368 路由，8 档宽度零溢出，四主题机床文字最低对比度 4.75∶1，风洞 60.0 fps。离线 HTML 4,163,652 字节，34 张 WebP，6 项导航。浏览器零外网请求，受保护文件 SHA-256 不变，ZIP 与静态站逐文件一致。

## v30 · DK7735 储丝筒朝向与连续上丝（2026-12-27）

- v29 将储丝筒画成与悬臂平行。本轮改为 Z 轴筒与 X 轴臂正交。验收从螺旋网格局部轴和拖板变换核对方向，从 V 槽截面核对四颗导轮共面。2D 正视图以 ⊙ 标示朝向读者的 Z 轴，起割前隐藏摇把。
- 初版 63% 引导珠超前且被工件遮挡。调整采样和回丝时序，加投影光圈。固定镜头对比 32% 与 48%、56% 与 70%，分别有 15,061 和 1,159 个像素明显变化，蓝色像素分别增加 1,175 和 366。目检 `work/v30_preview/v30_*.png` 全部 11 张。
- 常速实播 40 秒，依次进入 6 章。另测深色靛青 390px 触屏静态站，13 次进度跳转未调用 `bufferData`，减弱动态下静置 600 ms 无额外绘制。拖动模型后镜头停止跟随，时间轴继续播放。
- `python scripts/build.py` 与 `python qa/verify.py` 均退出 0。366 条路由、8 档宽度零横向溢出，四套主题文字对比度通过 4.5∶1，风洞 60.0 fps。导航 6 项，WebP 34 张，离线 HTML 4,123,984 字节。无浏览器外网请求、页面异常或控制台错误，受保护文件 SHA-256 不变，静态 ZIP 与 site 逐文件一致。

## v29 · WebGL2 机械与量具装配体（2026-12-27）

- 初版相机归一化只缩放了 X、Y 轴，深度裁剪让模型大片消失。改为三轴统一缩放，并纠正制动盘孔位的旋转轴。目检 8 台设备、起割工况及 `work/v29_preview/v29_3d_*.png` 全部 8 张验收图。
- 对 WebGL2 缓冲直接读像素，检查覆盖率、颜色数、亮度标准差和帧变化。实测拖拽、滚轮、按钮缩放、三视角、爆炸拆解、7 个部件和 6 个步骤。增强起割火花后，橙黄及蓝色像素均较校直步骤增加。切回图纸和离开路由后旧上下文已释放，模拟无 WebGL2 仍能打开图纸。
- 切换到 390px 时曾采到旧画布宽度。现等待画布尺寸与 CSS 尺寸及像素比匹配。步骤切换曾读到已移除标注的空颜色，改在渲染后同步取节点和样式。v27、v28 原有图纸断言均在确认默认 3D 后切回 2D 执行。
- 补测静态站深色靛青触控视口，320px 与 390px 下逐台切换视角、拆解及工况，3 倍屏画布像素比限制为 2。四主题的 3D 切换按钮、工具条和标注最低对比度 4.75∶1。减弱动态下起割静置 600 ms，未发生额外绘制。
- `python scripts/build.py` 和 `python qa/verify.py` 均退出 0。366 条路由在 320、360、390、768、980、981、1024、1440px 均无横向溢出。首页风洞 60.0 fps，顶部导航 6 项，WebP 34 张，离线 HTML 4,109,789 字节。浏览器无外网请求、页面异常或控制台错误，受保护文件与备份目录 SHA-256 不变，ZIP 与静态站逐文件一致。

## v26 · 八专题投影与 15 篇机加工艺指南（2026-12-27）

- 8 个专题逐个验证方向键、投影窗内切换阶段、Esc 和按钮退出、焦点恢复与进度同步。另测首尾循环、数字键、空格、表单及搜索框避让、切换减弱动态时停止播放。在静态站实测自动播放由第 2 阶段进入第 3 阶段，选 H7/p6 后暂停并保留工况。
- 初版 1440×900 投影的配合图宽约 1048px。将工况和说明并排后，图宽约 1206px，三色讲解仍在同屏。320px 下电车安全回路的长按钮文字曾越界，改为自然换行。另测八档视口及 1366×768、1920×1080，每档遍历 66 个阶段与工况组合，未发现投影窗、图纸或按钮横向溢出。
- 15 篇指南按现有 `machiningRefs` 的首个匹配阶段预览。m-02、m-05 保留第 5 阶段的附加入口。m-06、m-07 在 1440px 和 390px 下逐档核对 H7/g6、H7/k6、H7/p6 的间隙读数。旧跳转测试会提前命中指南里的同阶段 SVG，现等待工作室内的 SVG。
- 目检 `work/v26_preview/` 中的 `series_present_mode.png`、`machining_detail_svg.png`、`mobile_mach_svg.png` 和 `mobile_present.png`。手机默认展示全图，可放大横向查看。四主题对比度检查覆盖投影控件和指南图解，减弱动态时无活动动画。
- `python scripts/build.py` 与 `python qa/verify.py` 均退出 0。357 条路由在 320、360、390、768、980、981、1024、1440px 无横向溢出。风洞采样 60.0 fps，导航 6 项，WebP 34 张，离线 HTML 4,002,112 字节。浏览器无外网请求、页面异常或控制台错误。备份目录与三份受保护内容 SHA-256 不变，静态 ZIP 与 site 逐文件一致。

## v25 · 全部 13 篇精读交互图解（2026-12-27）

- 基线只有 5 张图，旧测试还断言 `#article/1` 无图。改为逐篇检查 1440 和 390px 下的切换、滑块、四个快捷入口、图纸缩放、文字边界、异常值和减弱动态。车架、制动和答辩复用专题图，追踪图中载荷路径、支点位置或阶段的变化。
- 初稿钢管截面误把直径当半径，圆环遮住标题。修正后检查外径 20、30、40 mm 下两个截面等面积、半径不超出图内预留空间。另验证 36 与 72 km/h 对应 30 与 120 N，甲的参考面积为 1.125 m² 时两车阻力相等，压差为零时风速为零。
- 目检 `work/v25_preview/` 的 `article_visual_all_sample1.png`、`article_visual_all_sample2.png` 和 `mobile_article_v25.png`。另在 390px 下逐档遍历四主题，每个主题 249 个状态，未发现文字交叠、横向溢出或减弱动态下的活动动画，所测文字最低对比度 4.75∶1。
- `python scripts/build.py` 和 `python qa/verify.py` 均退出 0。357 条路由在 320、360、390、768、980、981、1024、1440px 无横向溢出。风洞 90 个帧间隔采样 60.0 fps，导航 6 项，WebP 34 张，离线 HTML 3,996,438 字节。无浏览器外网请求、页面异常或控制台错误。备份目录与三份受保护内容的 SHA-256 校验通过，静态 ZIP 与 site 逐文件一致。

## v24 · 首页备赛控制台与四主题图解（2026-12-27）

- 用两个标签页实测四项进度同步，从空记录到部分完成、全部完成和损坏记录。逐项点击验证专题阶段、首个未自查关卡、首个未打卡日和首道未答题。旧版没有跨专题时间戳，复访已有专题后按最新保存顺序续学。
- 复核 `work/v24_preview/` 下的浅色、深色靛青与 390px 首页，以及整车耦合图。专题截图初版居中滚动导致页标题被固定导航遮挡，改为从页首截图。四主题检查控制台文字、8 个计算器、5 篇精读、耦合图与车检六关标签，对比度均达到 4.5∶1。
- 构建与全量 QA 均退出 0。357 条路由、320–1440px 八档视口无横向溢出，风洞 90 帧间隔采样 60.0 fps，减弱动效通过。导航 6 项、精选视频顺序与数量不变、34 张 WebP，离线 HTML 3,988,928 字节。浏览器无外网请求，备份与三份内容文件共 19 个文件 SHA-256 不变。

## v23 · 静态设计答辩「裁判快问快答」（2026-12-27）

- 390px 初稿标题分隔点落在行首，答错后图标把首项末字挤到了下一行。已在窄屏隐藏分隔点、精简选项并平衡换行。复核了 `work/v23_preview/quiz_desktop.png` 与 `mobile_quiz.png`。
- 验证四处入口、系统筛选、三色反馈、损坏记录、刷新恢复、重复答错去重、连续订正和页内二次确认重置。另在静态站逐题点击 20 个学习链接并返回，模拟存储写入和清除失败，检查八档宽度下所有题目的答错状态。
- 构建与全量 QA 均退出 0。357 条路由在八档视口无横向溢出，自测页四主题抽测最低对比度 4.75∶1。减弱模式无活动动画，风洞采样 60.0 fps。顶部导航 6 项，WebP 34 张，离线 HTML 3,984,092 字节。浏览器无外网请求，受保护文件和备份 SHA-256 一致。

## v22 · 新队员 7 天入队路线图（2026-12-27）

- 首轮截图发现全站按钮样式让确认清空按钮提前显示。已限定路线图内隐藏按钮的样式，增加默认隐藏、展开、取消和确认重置回归。390px 标题保留“零基础”完整换行，桌面和手机截图均已复核。
- 逐日核对 21 个动作及打卡存储，验证损坏记录、刷新恢复、撤销、双关键词搜索和四主题文字对比度。另测存储写入失败提示、全勾选并展开两个目录时的八档宽度。356 条路由回归通过，风洞采样 60.0 fps，离线包 3,958,020 字节，34 张 WebP，受保护文件哈希不变。

## v20 · 车检六关通关动画模拟（2026-12-27）

- 首轮目检发现首页车检卡片的 `.scrut-body` 给手机蓝图多加了 32px 横向内边距。改用独立布局类后，390px 下图纸可用宽度从 306px 增至 338px。刹车图按轴距错开前后拖印起点，同步抱死时两组等长。
- 原有 Pit-Wall 仍有 10 盏灯。六关切换、工况变更、勾选、印章、刷新恢复、取消与重置均通过，损坏记录、重复及越界编号不会误点亮。额外验证乱序通关和存储写入失败提示。45° 至 60° 动画采样中重力线保持竖直，减弱动态时六图无运行中的动画。
- 构建与 Chrome 离线回归通过。355 条路由，320、360、390、768、980、981、1024、1440px 均无横向溢出。四主题对比度通过，风洞采样 60.0 fps，顶部导航 6 项，离线 HTML 3,936,959 字节，34 张 WebP，零外网请求。保护文件 SHA-256 和静态包一致性校验通过。
- 已目检 `work/v20_preview/library_scrutineering_sim.png` 和 `work/v20_preview/mobile_scrutineering_sim.png`，另复核深色主题各工况与通关印章。

## v19 · 动力与冷却（2026-12-27）

- 通过 B 站详情 API 逐条复查 BV、aid、标题、UP 主和时长，六条均成功返回且业务码为 0。按阶段依次为 `BV1PFaozaEfr`、`BV1atz4B4E8q`、`BV1ua4y1U73i`、`BV1Tq4y1h7JJ`、`BV17A41167Yo`、`BV11K411H7tq`，共 15,150 秒。CLI 和浏览器均归入 powertrain 01–06。MRF 水箱散热课优先匹配散热关键词，避免因标题含“空套”误入空动。
- 总榜中只有 02–04 三条。其余课程用 BV 路由，修复旧回归把 BV 转成数字导致的空记录访问。六个详情页均有对应阶段微图解，验证往返、三工况切换、分组、搜索与 06 回到 01。
- 目检后移开输出轴、风扇和穿芯气流标签，调整耦合图节点间距。检查六阶段正常动画与减弱动态静态图。桌面与 390px 截图保存在 `work/v19_preview/series_powertrain_stage3_cooling.png`、`work/v19_preview/mobile_powertrain.png`。
- 构建及 Chrome 离线回归通过。355 条路由，320、360、390、768、980、981、1024、1440px 均无横向溢出。四主题对比度通过，风洞采样 60.0 fps，离线 HTML 3,913,965 字节，34 张 WebP，未触发外网请求，保护文件 SHA-256 与静态包一致性检查通过。

核验时间：2026-12-26

1. **单文件打包体积过大（已修复）**：初版内联构建时将 `lessons.webp` / `parts.webp` base64 字符串在多个页面组件里重复写入，导致 `方程式工坊.html` 达 4773.6 KB；改为 CSS 变量 `--img-*` + 单一 JS 常量 `__CAR_URI` 注入后降至 **1567.8 KB**（下降 67%）。
2. **深色模式赛车实拍图反色成“X光负片”（已根治）**：彻底移除 GPT v1 中对 `.car` 的 `filter: invert(1)`，改用档案亮纸独立图版托底，暗色模式下保持红白真实涂装。
3. **竖排卷标在 4–5 字时自动折成双列（已修复）**：移除 `.vstamp` 的 `max-height: 76px` 并加 `white-space: nowrap`，修复 `先选路线`、`工程·算筹`、`算筹·02` 折行问题。
4. **暗底 Hero 右侧黄色车身导致玻璃卡对比度偏弱（已修复）**：加深背景遮罩与 `.pillar` 暗色玻璃衬底（`rgba(18,20,26,0.72)`），提升白字可读性。
5. **精读列表时钟图标与文字错行（已修复）**：为 `.ac-meta > span` 添加 `display: inline-flex; align-items: center; gap: 4px; white-space: nowrap;`。
6. **整车透视热点位置与视频标签墙密度优化（已修复）**：微调 `前翼与空动` / `尾翼与扩散` 锚点位置与折线；视频页顶部筛选栏精简为 10 个高频主标签，卡片内仍保留完整细标签。
7. **轮胎 SVG 曲线“内轮”标签轻微贴线（已修复）**：调整标签 `text-anchor` 与纵坐标偏移。

## 2026-12-26 · 视频阶梯榜与精读扩容

- 十卷 30 个关键词返回 1,219 行，去重 1,115 条，与原池合并后 1,119 条。公开搜索 API 首次成功后出现 HTTP 412，停止调用该搜索接口，余下请求使用公开免登录结果页。未解验证码。1,069 条未进入详情核验，不能据此判为失效。
- 50 条详情均返回 HTTP 200、code 0，41 条简介非空且非占位。排除 9 条空白或占位、8 条过短或教学依据较弱等候选。入榜 33 条，含旧池 7 条和新增 26 条。S / A / B 为 11 / 14 / 8。十卷各 3 / 4 / 2 / 3 / 4 / 3 / 4 / 4 / 3 / 3 条。视频点评基于元数据，未逐条完整观影。仅两条按简介填写起点。
- 旧池 12 条全部复核。撤下 BV19HGczgEMX 与 BV1Qs411p7Am（41 秒、43 秒），以夹具和装配图课程补足。BV1Af4y1c7Bp 简介为空，换入 BV144411D7SX。BV1y64y1u7X1 为短展示，优先选用新人培训。BV1hUU6BQEy9 缺少成绩与工况说明，换入广工和武汉理工车载。原编号不复用，保留条目收藏不会串号。完整细目见 ../scripts/video-curator/curation_report.md。
- 原 10 篇保留。DesignJudges 补充链接连接时 TLS 提前结束，未作为新材料。新增 NASA Glenn 的升力、阻力和皮托管测速三篇中文精读，已读取完整正文。HTTP 状态、标题、时间和正文摘要值见 article_sources.json。练习算例单独标明假设。
- 视觉复核修复了详情页 BV 被 CSS 转成大写、重复的空气动力学标签、PDF 箭头落单、手机收藏按钮独占一行和首页副标题孤字。移动端统计改为两列，缩短搜索提示，调整夜墨主题徽章与分值对比度。
- Chrome 断网验收通过。检查 263 条路由，未见 undefined、[object Object]、pageerror 或 console.error。390、768、1024、1440 px 横向溢出均为 0。核对明暗与靛青截图、赛车图、四维得分、搜索与三项筛选、文章三种排序、滑块与标尺、有效和越界输入、CSV、剪贴板回读、桌面 PDF 新窗口 #page=83 以及静态站错误文件拒绝和本地 PDF 绑定。未核对 PDF 查看器内部实际滚动位置。
- 单文件 1,650,274 字节，WebP 内联共 4 份。静态 ZIP 1,125,170 字节，文件列表和内容与 site/ 逐一相符。预览位于 ../work/v2_preview/。

## 2026-12-26 · v3 审美精修与离线验收

1. 将实心底色与文字强调色分开。按浅色朱砂、暗色朱砂、浅色靛青、暗色靛青的顺序，四类实心控件的白字对比度依次为 5.55、4.75、8.32、5.17，抽测分数、名次、清除筛选的最低对比度为 5.60。
2. 视频工具栏合并视图、门槛、梯队和统计。系统条数跟随门槛和梯队更新。手机与平板使用单行横滑轨，切换筛选保留横向位置，清除后回到起点。390 × 844 下首卡顶部由约 732 px 提前至 524 px，底部在 767 px。
3. 未筛选总榜展示状元、榜眼、探花。逐条核对 33 个 BV 号的顺序和唯一性，下方 S 级从第 4 名开始。筛选或分组后撤下领奖台，单选 S 级可看到全部 11 条。
4. 首页中央增加径向暗层，搜索框使用深色磨砂底，朱砂印章补齐内框。赛车、车库和课堂照片在四套配色下均未反相。
5. 视频课堂独占照片拼贴。前四卷使用线稿蓝图，修正了线稿后方的黑色方底。后六卷展示原书节数、自检进度与首推视频。第 6、7 卷无同卷精读，快捷入口改为本卷目录。实测自检勾选和取消同步更新。
6. 合并导读，加入折叠目录、2 px 阅读进度条、桌面吸附侧栏、上标与警告图标。第 10 篇的第二条来源移至出处卡展示。复核目录跳转、进度中间值与终点，以及两种引用的焦点。手机点击引用后整张出处卡进入视口。
7. 视频详情调整总分、核验徽章和四维刻度。逐条比对 33 个页面的同卷精读链接和配套 PDF 页码。
8. 首页在整车透视和十卷全览之间复用总榜前三名。第 5–10 卷增加数字水印，修复部分数字下缘被裁切的问题。
9. 统一卡片与筛选缓动，调整滚动条和手机 STEP 01 卡片。除减少动效模式的自动化测试，另在默认动效下复测横滑、筛选、视频到精读再到出处的点击路径。

运行 `python scripts/build.py` 和 `python qa/verify.py` 通过。Chrome 断网检查 263 条路由，无页面异常、控制台错误或 HTTP(S) 请求。390、768、1024、1440 px 均无整页横向溢出。计算器输入边界、CSV、两张 SVG、搜索、剪贴板和静态站 PDF 绑定通过。核对全部 186 节的页码链接，并实际打开桌面 PDF 新窗口至 `#page=83`，未读取查看器内部滚动位置。外部原文和 B 站播放仍需联网。

未抓取或改写内容。备份、内容、计算器、素材共 29 个文件与施工前 SHA-256 一致。视频 33 条，S/A/B 为 11/14/8，十卷为 3/4/2/3/4/3/4/4/3/3，精读 13 篇。单文件 1,665,372 字节，内联 WebP 4 份。ZIP 1,129,075 字节，与 site/ 逐文件一致。32 张验收截图位于 [work/v3_preview](../work/v3_preview/)。


## 2026-12-26 · v4 风洞、动效与官方赛讯

运行 `python scripts/build.py` 和 `python qa/verify.py` 均通过。使用现有 Python 运行时、Playwright 与本机无头 Chrome。浏览器验收全程断网，外部公告和 B 站播放需联网。

- 单文件 1,693,569 字节，四张 WebP 各内联一次。ZIP 1,137,381 字节，解包内容与 `site/` 的 7 个文件逐字节一致。既有内容、计算器、素材和 `backup_gpt_v1/` 共 29 个文件的路径与内容合并 SHA-256 在施工前后均为 `9ba0872686ce43172c209d803cc96844d7bee0e8d8d3616dff7c4b64c388fdd6`。
- 33 条视频，S/A/B 为 11/14/8，十卷分布 3/4/2/3/4/3/4/4/3/3。13 篇文章、186 节目录、8 个计算器、两张交互 SVG、前三名领奖台及筛选回归通过。核对 186 节的 PDF 链接并在新窗口打开桌面 PDF 至 `#page=83`，未读取查看器内部滚动位置。
- 263 条路由及分组视图在 390、768、1024、1440 px 整页横向溢出均为 0。无 pageerror、console.error 或 HTTP(S) 请求。浅朱、浅靛、暗朱、暗靛的实心白字最低对比度分别为 5.55、8.32、4.75、5.17，所测高亮字最低为 5.60、7.38、7.24、7.76。赛车、车库、课堂图与轮播背景均未反相。
- 16 条流线有有效像素，靛青切换会重绘。DPR 3 模拟下 390 px 画布宽 780 像素。验证视口外暂停、模拟 visibilitychange 暂停与恢复、减弱模式静帧、鼠标视差与计数终值。1440 px 下采样 90 个 requestAnimationFrame 间隔，约 60.0 fps，仅代表本机回调频率，未测实体手机或 GPU 实际呈现帧率。
- 验证 5 页赛讯 01 → 02 → 04 → 03、首尾循环、指示点、悬停与焦点暂停、恢复自动翻页、键盘、Chrome 触控模拟左右滑动和两个告示入口。核对系统减弱偏好、两档开关与刷新持久化。测过卡片倾斜、六组双向部件关联和快速切页滚底。显影从可见状态起步，动画结束后移除临时样式。
- 已审阅要求的 8 张图，调整首张赛讯车头取景与回顾摘要断行。补测 320、360 px 首页并修正窄屏导航和统计换行。980 px 上下堆叠，981 px 双栏。共 [36 张验收截图](../work/v4_preview/)，手机首页 390 × 844，轮播另用 390 × 1170 展示完整索引。根目录首页预览与 home_light.png 哈希相同。

### 官方赛讯核验依据

1. [吉林大学 2026 年战报](https://news.jlu.edu.cn/info/1211/62262.htm)载明成都站 939.2 分、六个单项第一、第八冠与七连冠。
2. [深技大校方战报](https://sztu.edu.cn/info/1003/4566.htm)记录合肥夺冠和三项动态第一。英文名采用 [FSG 车队档案](https://www.formulastudent.de/teams/fse/details/tid/1425)的 AURORA Racing，修正原稿 GX Racing。
3. [德国赛赛后公告](https://www.formulastudent.de/pr/news/details/article/fsg-2026)与 [2025 总成绩](https://www.formulastudent.de/fsg/results/2025)支持 33 号车卫冕、亚季军和无人驾驶杯名次。
4. [FS Rules 2026 v1.1](https://www.formulastudent.de/fileadmin/user_upload/all/2026/rules/FS-Rules_2026_v1.1.pdf)与[中国赛文件中心](https://www.formulastudent.cn/documents)分开查阅。冻结设计前以参赛组别当季正式规则和勘误为准。
5. [吉林大学 2025 年战报](https://news.jlu.edu.cn/info/1211/59951.htm)确认郑州站 927.61 分、累计七冠。[同济车队战报](https://www.dianracing.com/zh/news/news-2025-11-25-e4b051a7/)确认 11 月合肥站电动组亚军、直线加速第一，未将其他项目写成第一。

## 官方赛讯轮播实拍照片核验（2026-12-26）
- `bulletin-1.webp`（600×461，38.6 KB）：吉林大学吉速车队冠军奖杯墙，取自 https://news.jlu.edu.cn/info/1211/62262.htm （中国吉林网）
- `bulletin-2.webp`（1160×773，88.8 KB）：深圳技术大学极光车队高举 E27 夺冠庆祝，取自 https://sztu.edu.cn/info/1003/4566.htm
- `bulletin-3.webp`（1067×600，106.4 KB）：FSG 2026 总冠军 ETH Zürich（AMZ #33）颁奖台，取自 https://www.formulastudent.de/pr/news/details/article/fsg-2026
- `bulletin-4.webp`（1067×600，52.0 KB）：FSG Academy 2026 官方技术研讨现场，取自 https://www.formulastudent.de/pr/news/details/article/fsg-academy-2026-recordings-and-slides
- `bulletin-5.webp`（600×401，40.1 KB）：2025 FSCC 吉林大学吉速车队总冠军颁奖庆祝，取自 https://news.jlu.edu.cn/info/1211/59951.htm
- 打包结果：`方程式工坊.html` 2,088.8 KB（9 份单实例 WebP 内联），`方程式工坊-静态网站.zip` 1,437.4 KB；`qa/verify.py` 全项通过（263 路由零报错、4 档宽度零溢出、60.0 fps）。

## v5 修复与优化记录

- 赛讯照片原先在底部 30% 处截止，移动端另设固定图高，叠加深黑模糊说明栏后形成半截纯黑底块。现以 cover 铺满整张幻灯片，移除白色网格、边线、模糊和说明栏底色，仅保留一层连续摄影渐变。课堂原图自带英文字幕，单独加深其下部渐变并增强字影。
- 五张实拍均已在桌面与手机核对。仅调整 E27 的 pos，350px 及以下将该张的公告和图源上移，避免标题覆盖轮胎。官方文字、日期、成绩和来源保持原样。
- 首页、视频与卷册横幅复用车房原图。加入随强调色切换的 3px 路肩线、十卷备赛灯与 TECH PASS、SAE J670 图例及 FS SPEC、车房共鸣三栏。验收逐项勾选卷贰，确认 3 / 30、1 / 10 卷与首页同步，随后取消全部勾选。
- 构建单文件 2,145,323 bytes，9 份内联 WebP，静态 ZIP 1,473,892 bytes。离线 Chrome 运行 python qa/verify.py 退出码 0。33 条视频、13 篇精读及目录散列通过，263 条路由在 390、768、1024、1440px 下无横向溢出，另测 320、360、980、981px 轮播边界。四套配色最低对比度 4.75:1，风洞采样 60.0 fps，无控制台或页面错误。截图见 work/v5_preview/，根目录首页预览已同步。

## v7 · 全球核验网站库与车检/路线实拍图升级（2026-12-26）
- 联网核验 27 个国内外方程式赛车与工程权威网站，收录 **25 个 HTTP 200 可达站点**（审计记录见 `scripts/resource-curator/sites_audit.json`），按 5 大工程分类接入 `#resources` 交互筛选网格、`Ctrl+K` 全局检索与本地收藏。剔除 SSL 中断的 `openvsp.org` 与 403 的 `mathworks.com`。
- 抓取并目视筛选 **8 张全新 16:9 真实方程式实拍图**（总计 404.7 KB WebP）：3 张新手路线封面（Elon、ULL、Formula Student Netherlands 设计答辩裁判现场）、1 张资料中心 ETH Zürich AMZ Racing 横幅、4 张「车检·实景」卡片（IMechE FSUK 静态车检、HERE 驾驶舱待检、URJC 制动抱死冒烟、ETH Zürich AMZ 绕桩过弯）。泛词误匹配的医学倾斜床图已剔除并改写准确标题。
- 资产总数升级为 **34 张单实例内联 WebP**（`方程式工坊.html` 3,573.2 KB，`< 4.4 MB`；静态包 `方程式工坊-静态网站.zip` 2,526.1 KB）。
- `qa/verify.py` 退出码 0：286 条路由零错误、390/768/1024/1440px 零横向溢出、四套配色最低对比度 4.75:1、风洞采样 60.0 fps，新增 `check_resources_v7` 全量通过。截图见 `work/v7_preview/`。

## v8 水墨气韵升级记录

- 暖纸与夜墨分别叠加宣纸纤维和矿彩晕染。三层 SVG 山岚留出中央阅读区，正文卡片保留实底。风洞在原有 16 条流线下绘制两条变宽墨带，减少动效时雾带与风洞静止。
- 初检发现原有 2px 实线压住渐隐笔锋，改为透明占位。十卷截图改按标题定位，避免吸顶导航遮挡。新增底景层级、点击穿透、雾带停动、落款宽度及箭头对齐检查。
- 离线 HTML 从 3,658,981 增至 3,663,464 字节（+4,483）。34 张 WebP 各内联一次，与源资产逐字节一致。构建前后 19 个受保护文件 SHA-256 一致。
- Chrome 离线运行 `python qa/verify.py` 退出码 0。286 条路由在 320、360、390、768、980、981、1024、1440px 均无横向溢出，无控制台或页面错误。四套配色抽测最低 4.75:1，1440px 下 90 个 rAF 间隔采样 60.0 fps。截图见 `work/v8_preview/`。

## v8.1 · 首页主视觉切换经典风洞烟雾流线动效封面（2026-12-26）
- 应用户需求抓取 9 张高清风洞烟雾测试候选图并目视筛选，选用暗调黑车层流烟雾图 `wt_3`（`images.squarespace-cdn.com`，1500×787 裁剪优化为 `1600×900` `assets/garage.webp`），替代原有黄色赛车静态车房底图，与水墨烟岚氛围及 Canvas 飞白流线浑然一体。
- 调高 `.studio-bg` 可见度（`.68`）并细化居中文字防眩光 scrim，保证白色标题、统计行与搜索框在明亮烟雾带上依然锐利易读；升级 `@keyframes garage-drift` 为平滑气流推拉与微弱亮度呼吸动效（`data-motion="reduced"` 时严格静止）。

## v8.2 · 首页主视觉更换为用户选定的 #10 黑银夜赛原图（无压暗）（2026-12-26）
- 按用户指定选用无编号原图 `work/hero_picks/raw/raw_28.jpg`（`wallpaperfeed.com`，`2000×1332` Mercedes-AMG F1 黑银夜赛压路肩），裁剪优化为 `1600×900` 替换 `assets/garage.webp`。
- 按「不要压暗」要求：`.studio-bg` 设为 `opacity: 1`、完全移除 `.studio-hero::after` 暗色遮罩与 `@keyframes garage-drift` 的亮度滤镜；仅给 `.studio-title`、`.studio-sub` 与 `.studio-stats` 增强文字投影以保障亮部清晰可读。

## v8.3 · 首页主视觉恢复最初黄色 27 号车房封面（2026-12-26）
- 按用户偏好从 `backup_gpt_v1/site/garage.webp`（245,186 bytes）原样恢复 `assets/garage.webp`，并还原 v8 的 `.studio-bg`、`.studio-hero::after`、文字投影与 `garage-drift` 参数；其余全部 v2–v8 升级（新中式水墨、33 视频、13 精读、15 机加工指南、25 核验网站、34 张专属封面）完整保留。

## v9 · 收录 5 条用户 B 站视频 + 强化检索 + 首个互动动画图解试点（2026-12-26）
- 收录 5 条用户指定且经 B 站公开 `view` API 核验可达的视频（`BV1hwzZByEHf`、`BV1Pt411h7zv`、`BV1144y1W7i7`、`BV1NuyTzxEXe`、`BV12V411H7eL`），总榜扩充至 **38 条**（`S/A/B = 12/17/9`，十卷分布 `[3,9,2,3,4,3,4,4,3,3]`），同步 `BV1om6bB5Ea9` 实时播放/点赞/收藏快照。
- `#videos` 新增页内实时搜索（BV / `av` / UP 主 / 标签 / 同义词）及图解试点一键入口；`#watch/:id` 升级加权相关视频推荐（附匹配理由）与莞翎车队同系列连载导航（`【01】`–`【08】`）。
- 打造首个可复用互动动画工程图解试点（`BV1hwzZByEHf`）：6 步 SVG 动画车架图解 + 红/蓝/绿三色双轨精讲 + 6 步全流程路线图 + 5 项 1 分钟车检自查（`PRE-CHECK PASS ✓`），新增 `frontend/styles/explainer.css`、`content/videos/explainers.js`、`frontend/components/explainer.js`。
- 离线 HTML `3,607.9 KB`（34 张 WebP 单实例内联），291 条路由零报错、八档屏宽零溢出、四套配色最低 4.75:1、`60.0 fps`。截图见 `work/v9_preview/`。

## v10 · 车架设计全流程专题（2026-12-26）
- `#series/chassis` 汇集 11 条视频（8 小时 18 分 54 秒），6 条可直达站内详情。8 阶段 SVG、3 种载荷、6 项自查、搜索互链、自动演示与减少动态模式通过，保留 `#watch/50` 原图解。
- `python scripts/build.py`、`python qa/verify.py` 均退出 0。300 条路由、八档宽度零溢出，四主题对比度通过，390px 视频首卡距顶部 640px。无控制台错误及外部 HTTP(S) 请求，备份及三份内容 SHA-256 一致。
- 离线 HTML 3,729,685 字节，34 张 WebP，静态 ZIP 与 site 文件一致。截图见 `work/v10_preview/`。视频按提供清单收录，未逐帧听写，图示不作当季车检依据。

## v11 · 车架与空动专题、离线导入（2026-12-26）

- 车架 28 条 / 8 阶段，空动 11 条 / 6 阶段。修复跨库重复索引、无“第”字的集数排序和翼缝流线位置。三种 CoP 工况、双目录、自查、搜索、离线保存与删除、JSON 下载及原 `#watch/50` 六步均通过。图解未逐帧听写原视频音频。
- `python scripts/build.py`、`python qa/verify.py` 均退出 0。308 条路由、八档宽度零溢出、四主题 AA 校验通过，390px 视频首卡顶部 638px，首页风洞采样 60.0 fps。无浏览器外部 HTTP(S) 请求，六项导航、备份与三份内容 SHA-256 不变。
- 离线 HTML 3,781,476 字节，34 张 WebP，静态 ZIP 与 site 逐文件一致。截图见 `work/v11_preview/`。CLI 帮助、离线分类一致性、真实短链与官方合集解析通过。内置内容按指定清单收录，CLI 返回完整官方集目。

## v12 · 轮胎与双叉臂悬架、专题总览（2026-12-26）

- `#series` 展示车架 28 条、空动 11 条、悬架 14 条。悬架总时长 15:07:33，3 组、6 阶段、3 种瞬心姿态、6 项自查，5 条已有站内详情。修复车架切换栏短名称缺失。计算器、搜索和 CLI 与前端六阶段分类一致性通过。
- 逐条请求 B 站 API，14 条 BV、UP 主、秒数一致。BV1rftm6LEQu、BV1BP411m7a7、BV1dM4y1n7dC、BV1Xg4y1K7x5 的标题有差异，保留清单原文并附 B 站现题。图解未逐帧听写原视频音频，仅供教学与概念评审参考。
- `python scripts/build.py` 和 `python qa/verify.py` 均退出 0。316 条路由、八档视口零溢出，390px 视频首卡顶部 638px，风洞采样 60.0 fps。四主题 AA、减少动态、原有车架与空动专题、#watch/50、离线导入回归通过。浏览器无外部 HTTP(S) 请求及控制台错误。
- 6 项顶部导航，34 张 WebP，离线 HTML 3,804,922 字节。备份及三份受保护数据 SHA-256 未变，静态 ZIP 与 site 逐文件一致。截图见 `work/v12_preview/` 下的 series_hub.png、series_susp_stage3_ic.png、series_susp_stage5_mr.png、mobile_susp.png。

## v13 · 电车三电、安全回路与电气车检（2026-12-26）

- 第四个专题 `#series/ev` 收录 15 条视频，共 08:59:44。Fury 13 条按合集课号排序，国际车检与遥测 2 条，5 条有站内详情。逐条请求 B 站接口核实 BV、UP 主和秒数。Fury 第 4、5、6、7 节合集用“讲”，单条现题用“课”，页面并列显示。图解未逐帧听写原视频音频，仅供教学与概念评审。高压安全与电气车检严格以当季官方规则书为准。
- 6 阶段、3 种 SDC 工况、6 项自查与取消、14 个搜索词、CLI 与前端六阶段分类均通过。急停与锁存工况已消除重复绘制的虚线。常规动画下核对预充、AIR+ 闭合、预充断开的先后顺序，减少动态时直接显示终态并禁用自动演示。八档视口共 64 组 SVG 文字边界检查无碰撞。
- `python scripts/build.py` 与 `python qa/verify.py` 退出 0。323 条路由在八档视口均无横向溢出。390px 视频首卡顶部 638px，风洞采样 60.0 fps。四主题 AA、原有三个专题、`#watch/50` 和离线导入回归通过，浏览器无外部 HTTP(S) 请求或控制台错误。
- 顶部导航 6 项，WebP 34 张，离线 HTML 3,824,263 字节。备份与三份受保护数据 SHA-256 未变，静态 ZIP 与 site 逐文件一致。验收截图见 `work/v13_preview/` 下的 `series_ev_stage2_sdc.png`、`series_ev_stage3_precharge.png` 和 `mobile_ev.png`。

## v14 · 制动与轮边传动专题 + 5 大专题学习进度看板（2026-12-26）

- 第五个专题 `#series/braking` 收录 9 条已核验视频（总时长 02:49:02），6 阶段独立交互 SVG（含阶段 02 平衡杆双回路制动偏置 3 模式实时交互）与 6 项交付自查；`#series` 总览升级为 **5 大专题 · 77 条条目（去重 76 条）**，实现 `localStorage['fl_series_progress']` 已阅阶段/自查勾选持久化恢复与页内重置。
- Codex CLI 在 v14 收尾处触达额度上限（重置时间 2026-12-27 01:22），随后由本地独立执行 `python scripts/build.py` 与 `python qa/verify.py` 全部退出 0：331 条路由、八档视口零横向溢出、390px 视频首卡顶部 638px、风洞 60.0 fps、四主题 AA 对比度通过、浏览器零外网请求、顶部 6 导航与 34 张 WebP、三份受保护数据 SHA-256 不变。
- 离线 HTML `3,754.0 KB`，静态 ZIP `2,586.3 KB`。截图见 `work/v14_preview/` 下的 `series_braking_stage2_bias.png`、`series_hub_all5.png`、`mobile_braking.png`。

## v15 · 整车系统耦合图与视频详情微图解（2026-12-27）

- `#series` 的 5 个系统、7 条耦合关系通过鼠标、键盘、相邻节点高亮、三条约束与专题链接检查。车架和电车分别标出防护包络、质心与扭转刚度。窄屏默认显示全图，放大定位到选中节点。修复 320px 下节点名称与视频数量的文字边界相交后，八档视口复测通过。
- 23 个总榜详情页和 `#watch/BV1Fs421M7ja` 补充课复用专题图纸。另逐一比对 25 个专题预览的 33 种工况与默认状态，SVG 与完整专题一致。`#watch/1`、`#watch/41` 的三档工况、`#watch/43` 电车 02 与制动 06 双向切换、减少动态时冻结动画及 `#watch/50` 原六步图解均通过。
- `python scripts/build.py` 与 `python qa/verify.py` 均退出 0。331 条路由在 320、360、390、768、980、981、1024、1440px 无横向溢出。390px 视频首卡顶部 638px，风洞 90 帧间隔采样 60.0 fps。四主题文字对比度均通过 4.5∶1 门槛，浏览器无外部 HTTP(S) 请求或控制台错误。
- 导航 6 项，WebP 34 张，离线 HTML 3,856,330 字节。备份目录与三份受保护数据 SHA-256 未变，静态 ZIP 与 `site/` 逐文件一致。已目检 `work/v15_preview/` 下的 `series_coupling_map.png`、`mobile_coupling_map.png`、`watch_mini_aero.png`、`watch_mini_ev.png` 和 `mobile_watch_mini.png`。

## v16 · 机加工艺与赛车零件制造（2026-12-27）

- B 站搜索接口返回 HTTP 412，改用公开搜索发现候选，再请求 `x/web-interface/view?bvid=…`。从 17 条候选中选入 12 条，逐一核对 HTTP 200、code 0、BV、标题、UP 主、秒数与格式化时长。依据标题、分集内容、收藏与赛车制造任务的相关度筛选，未逐帧听写。DFM 课程入口定位至 P25，计时采用 API 全集值。
- 六阶段往返 15 篇指南，m-02、m-05 均可返回两个关联阶段。第 05 阶段另链 `#watch/7` 与 `#series/chassis/4`。三档 Ø25 mm 配合的孔减轴极值依次为 +7 至 +41、−15 至 +19、−35 至 −1 μm。核验图形平移、结论、六项自查、导入分类与 Ctrl+K 三组查询。
- 390px 下轴带文字曾相交，调整行距后通过 SVG 边界检查。定位点避开进刀标签，三档工况补齐说明，并检查每次切换后均无 undefined。目检 `work/v16_preview/` 中的 `series_mach_stage2_dfm.png`、`series_mach_stage3_fit.png` 与 `mobile_mach_series.png`。另检查六阶段在正常模式下有动画，减少动态时冻结。
- 构建与全站验收通过。338 条路由在 320、360、390、768、980、981、1024、1440px 均无横向溢出。390px 视频首卡顶部 660px，风洞采样 60.0 fps。四主题对比度抽检均达到 4.5∶1，离线浏览无外部 HTTP(S) 请求及控制台错误。导航 6 项，WebP 34 张，离线 HTML 3,872,058 字节。保护文件与备份 SHA-256 校验通过，静态 ZIP 与 site 逐文件一致。

## v17 · 动态赛项、测试数采与设计答辩（2026-12-27）

- 通过导入脚本联网复核 11 条视频，BV、UP 主和时长与清单一致，共 29,830 秒。第 7 条公开标题多了“双语字幕”，第 8 条多了 FSAE 前缀且连接符间距不同，第 10 条的赛季和车号顺序不同。按清单显示标题，接口原题保存在 apiTitle。两条 OptimumG 研讨会沿用悬架第 06 阶段的默认入口，同时收进测试第 01 阶段。图解未逐帧听写。
- 首次回归发现按阶段排序打乱原合集顺序。修正后按 4、2、5 条分组，并逐条比对 BV 顺序。另将车架跳转的等待条件限定在专题正文，避免误匹配上一页的微图解。导入脚本六阶段样例、站内搜索、6 项自查、末阶段回跳和 4 个总榜详情页通过。
- 目检六阶段、三条赛道和耦合图。阶段 02 三种模式在八档宽度下共 24 组边界检查通过。正常模式六阶段有动画，减少动态时静止。截图在 `work/v17_preview/` 下的 `series_testing_stage2_events.png`、`series_testing_stage5_design.png` 和 `mobile_testing.png`。
- 构建与全站验收退出码均为 0。345 条路由在 320、360、390、768、980、981、1024、1440px 无横向溢出。四主题对比度抽检达到 4.5∶1，390px 视频首卡顶部约 660px，风洞采样 60.0 fps。导航 6 项，WebP 34 张，离线 HTML 3,887,712 字节，浏览器无外网请求及控制台错误。备份和受保护文件 SHA-256 一致，ZIP 与静态站逐文件一致。

## v18 · 工程计算器实时蓝图（2026-12-27）

- 制动工况超限时，计算函数会抛出后轴卸载错误。初版图示仍读取转移量，导致警示无法显示。已提前切换到后轮抬起和红色警示，保留原报错并禁用 CSV。清空必填项时不显示旧工况，恢复示例后图示和读数同步复原。
- 320px 抽测发现，前轴占比为 0.0001% 时，科学计数法标签与后轴占比相交。对微小非零占比改用「<0.1%」，并加入回归用例。修复后额外抽测 1,120 组输入，未发现文字相交或横向溢出。
- 在 1440px 和 390px 下检查 8 张图的文字边界、30 个滑块的几何变化与焦点、数字输入、异常状态和复位。逐一点击 8 个专题入口核对阶段。另用鼠标拖动全部滑块，确认松手前图形已更新。减弱模式下没有自动动画。第 9 个制动盘温升计算器保持原状。
- 逐张目检桌面、手机及深色工况图。验收截图保存在 `work/v18_preview/` 的 `calc0_visual.png`、`calc2_visual.png`、`calc6_visual.png`、`calc_mobile.png`。
- `python scripts/build.py` 与 `python qa/verify.py` 均退出 0。345 条路由在 320、360、390、768、980、981、1024、1440px 无横向溢出。四主题图中文字对比度均达到 4.5∶1，风洞采样 60.0 fps。顶部导航 6 项，WebP 34 张，离线 HTML 3,899,496 字节。浏览器无外网请求及控制台错误。备份、受保护内容和计算器核心文件的 SHA-256 一致，静态 ZIP 与 site 逐文件一致。

## v21 · 5 篇精读文章核心原理交互 SVG 图解卡（2026-12-27）

- 为 `article/0`（整车设计优先级金字塔）、`article/2`（双胎载荷转移抓地力损失曲线）、`article/3`（复用双叉臂瞬心 IC 三姿态）、`article/7`（尾翼下压力 vs `12 kg` 自重回本临界速度 `32.2 km/h` 滑块图）、`article/8`（胎面内/中/外三点温度 4 模式交互诊断切换）嵌入零外网蓝图 SVG 图解与专题/计算器直达按钮。
- Codex CLI 在 v21 最后一步 QA 时触达第 1 轮 5h 额度上限（下次重置 `06:26 AM`）；本地独立跑通 `python qa/verify.py` 退出 0：355 条路由、八档视口零横向溢出、四主题 AA 对比度通过、`60.0 fps` 风洞、浏览器零外网请求、顶部 6 导航与 34 张 WebP、三份受保护数据 SHA-256 不变、离线 HTML `3,857.5 KB`。截图见 `work/v21_preview/`。

## v27 · 机加工测量仪器与量具动画实验室 `#instruments` + 高星 Skill 融合（2026-12-27）

- 实时通过 GitHub CLI 检索核验并提炼 4 个高星上游仓库的 5 份 `SKILL.md`：`tt-a1i/archify`（114,412★）、`cathrynlavery/diagram-design`（84,199★）、`emilkowalski/skills`（68,436★）、`K-Dense-AI/scientific-agent-skills`（61,826★），沉淀新 Skill **`fsae-metrology-instrument-animator`**（已同步至 `skills/`、`.agents/skills/` 与全局目录）。
- 新增独立互动栏目 **`#instruments`**（7 大真数学驱动 SVG 动画仪器：游标卡尺 / 外径千分尺 / 百分表 / 内径百分表 / 高度尺 / 通止规 / 三坐标 CMM）+ **`10:1` 量具选型决策器（6 大 FSAE 公差场景）**，与 `#machining`（`m-06/m-07/m-14`）、`#series/machining`（Stage 03/06）及 `Ctrl+K` 搜索全面互链。
- Codex 在完成编码与动画实测后触达额度上限（重置 `11:30 AM`）；本地独立运行 `python scripts/build.py` 与 `python qa/verify.py` 全部退出 0：**365 条路由**、八档视口零横向溢出、四主题 AA 对比度通过、`60.0 fps` 风洞、浏览器零外网请求、顶部 6 项导航与 34 张 WebP、三份受保护数据 SHA-256 不变、离线 HTML `3,944.3 KB`。截图见 `work/v27_preview/`。

## v96 · `#exam` 与 `atlas.html` 内联「查看规则原文」折叠展开（2026-12-29）
- 新增 `scripts/extract_exam_raw.py` → `content/knowledge/exam-raw.json`（201,684 B，111 张卡片 / 671 条真实规则原文，零伪造）。
- 新增纯 JS 同步 `inflateRaw` 解码器 `frontend/patches/inflate.js`，离线单文件 `方程式工坊.html` 塞入全量原文后反降至 **4,475,907 B**（低于 4,500,000 B 黄线 24,093 B），零 `fetch`/`eval`。
- `#exam` 全部 111 张卡片新增展开/收起按钮与 26 个图注快捷跳转；`atlas.html` 全部 35 幅图版 / 21 条 TS 规则新增安全 DOM 原文面板与切图实时同步。`exam-diagrams.js` 为 **25,002 B**（≤ 26,000 B）。
- 验收首轮捕获两处 1 行细节并已修复：① `frontend/atlas/ui.js` 的 `pdfHref()` 改为判 `!== 'index.html'`，保持 `root_bytes.replace('方程式工坊.html','index.html') == site_bytes`；② `qa/raw_toggle96.py` 切主题后等待 `CSSTransition` 结束再测 AA 对比度（对齐 `exam52.py`）。
- 全量 `py qa/run_all.py`：**52/52 PASS（wall `227.0s`，sum `866.0s`，`3.8×`，`jobs=6`）**。6 张实拍截图已逐张人工目检通过。

## v97（方向 A）· 座舱检测板动态车检动画工作台 `template.html`（2026-12-29）
- 新增独立离线工作台 `frontend/template/`（`template.html` / `scenarios.js` / `render.js` / `ui.js`），覆盖 `T5.1.1`（图 2.13 开口板）、`T5.2.1–3`（图 2.14 内部板及无人车 `200 mm / −50 mm` 特例）与 `T5.8.1`（5 秒逃生与拆件对比）共 **3 模式 / 10 场景**。
- Node 预检 4,106 关键帧零重叠，四主题最低对比度 `5.61:1`；主离线包 `方程式工坊.html` 仅增 `42 B` 至 **4,475,949 B**，`exam-diagrams.js` 保持 **25,002 B**。
- 全站打通：`#exam/TS/T5.1.1`、`atlas.html`（动态 `#anim-link`）、`labs.html`（43 入口 / 39 可追踪）。
- 验收修复两处 QA 选择器定位：`qa/template97.py` 改为同时校验 `#phase-badge` 与 `#sheet` 文本，以及桌面端 `atlas.html` 通过 `#index button[data-id=...]` 切换图版（而非隐藏的移动端 `#jump`）。
- 全量 `py qa/run_all.py`：**53/53 PASS（wall `228.7s`，sum `882.0s`，`3.9×`，`jobs=6`）**。6 张实拍截图已逐张人工目检通过。

## v98 · 主/前环斜撑连接点精校 + `#exam` 已用图解释卡片默认折叠（2026-12-29）
- `frontend/components/exam-diagrams.js`（**25,029 B** ≤ 26,000 B）：精校 `T4.12.4` 主/前环顶面红点（`y=62`/`117`）与斜撑焊点（`y=134`/`144`），`前环上段≤20°` 引线改为内侧走线不穿管。
- `frontend/atlas/render.js`：精校 `T4.13.4`（考虑 `stroke-linecap: round` 半径，真实外表面顶线 `y=75`/`137` 与允许带）和 `T4.13.3`（焊点下移至 `y=138`），全部 35 图版精确 2 枚红点。
- `frontend/pages/exam.js` / `exam.css`：`#exam` 全部 25 张已用图解释卡片加 `已用图解释` 徽章并默认折叠，提供单卡与「全部展开 / 全部折叠」控制，支持深链/目录/搜索/测验回跳/遮罩模式自动展开。
- 新增 `qa/collapse_conn98.py` 并更新 `chassis_diagrams76` / `exam_rush77` / `exam52` / `raw_toggle96`（仅增加展开动作，零弱化断言）。全量 `py qa/run_all.py`：**54/54 PASS（wall `226.9s`，sum `881.7s`，`3.9×`，`jobs=6`）**。主离线包 `方程式工坊.html` 为 **4,479,292 B**。
- 注：用户附带的第一张截图含 `主环顶外表面 / 前环向前直斜撑 / 放大查看` 文案，不属于当前仓库源文件；已在本仓库现存全部 3 处同类斜撑连接图完成精校，并提醒用户刷新打开最新版或提供旧稿路径。

## v99 · 整车与轮胎（`TL` 全部 11 条规则）17 图版交互图谱与 8 幅内嵌图解（2026-12-29）
- 新增独立离线图谱 `frontend/vehicle-atlas/`（`vehicle-atlas.html` / `data.js` / `render.js` / `ui.js`），**17 幅双基准图版 / 11 条 TL 规则全覆盖**，每图精确 2 枚红点与错误量法虚线，127 个文字标签零重叠，四主题最低对比度 `5.61:1`。
- 新增紧凑矢量组件 `frontend/components/exam-vehicle-diagrams.js`（仅 **3,799 B**），复用 `examDimensionSvg` 嵌入 `#exam/TL` 8 幅尺寸图解；全部 11 张 `TL` 卡片标明 `已用图解释` 并默认折叠；`exam-diagrams.js` 保持 **25,029 B**。
- 全站挂接：`atlas.html` 快捷栏、`labs.html`（**44 入口 / 39 可追踪**）、`scripts/build.py`（自动打包 root/site/ZIP）。
- 新增 `qa/vehicle_atlas99.py` 并更新 `qa/labs88.py`；首轮即全绿！全量 `py qa/run_all.py`：**55/55 PASS（wall `224.9s`，sum `889.3s`，`4.0×`，`jobs=6`）**。主离线包 `方程式工坊.html` 为 **4,484,997 B**（余量 15,003 B）。6 张实拍截图已逐张人工目检通过。

## v100 · `T5.3.1 / T5.5.1` 防火墙「头盔底部以上 100 mm」观察区比例精确修正（2026-12-29）
- 对照 `T5.5.1`（PDF p.55）与 `Φ300 mm` 头盔尺寸，`100 mm` 观察区由误画的 100% / 73.5% 修正为真实 **1/3 盔高**：`exam-diagrams.js`（**25,142 B**）`32 / 96 px = 33.33%`（移除误标 `≥`、补画阻断直视线与 `油/水/润滑系` 示意）；`atlas/render.js` `45 / 136 px = 33.09%`（保留 2 枚基准红点）。
- 新增几何比例断言套件 `qa/firewall100.py`（断言 `100 mm / helmet D ∈ [0.28, 0.40]`），首轮全绿！全量 `py qa/run_all.py`：**56/56 PASS（wall `229.5s`，sum `905.6s`，`3.9×`，`jobs=6`）**。主离线包 `方程式工坊.html` 为 **4,485,106 B**。3 张实拍截图已逐张人工目检通过。
