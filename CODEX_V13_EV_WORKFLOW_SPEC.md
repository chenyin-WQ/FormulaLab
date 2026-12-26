# Formula Lab v13 — 电车三电、安全回路与电气车检全流程专题（15 视频 × 6 阶段交互动画）（Codex 实施规范）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 参考 Skill：`skills/fsae-video-series-studio/SKILL.md` 及 `references/schema-and-svg-guide.md`。
> 目标：在不重复、不破坏既有功能的前提下，上线第 4 个全流程动画专题 **`#series/ev`（15 条已核验真实视频 × 6 阶段交互式 SVG 图解，核心亮点：阶段 02 串联安全回路 SDC 三模式故障断电交互动画）**，自动汇入 `#series` 总览页与 `#import` 分类规则。

---

## 一、硬性约束与禁区（必须严格遵守）

1. **禁止修改以下受保护文件（SHA-256 写入 `qa/verify.py`）**：
   - `backup_gpt_v1/`
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **顶部 `<header><nav>` 精确保持 `6` 项**；`assets/` WebP 精确保持 **`34`** 张；离线单文件 `方程式工坊.html < 4.4 MB`；浏览器**零外部 HTTP/HTTPS 请求**。
3. **保留全部 v1–v12 不变量**：四主题 AA+ 对比度、八档视口零横向溢出（`320–1440px`）、`390px` `#videos` 首卡 `top < 780`、`60.0 fps` 风洞、`data-motion="reduced"` 冻结全部动画并停用自动演示、`#watch/50` 6 步图解、`#series/chassis`（28 条）、`#series/aero`（11 条）、`#series/suspension`（14 条）与 `#import` 全部完好。
4. **诚实声明**：所有 BV、UP 主与秒数均已实时核验，严禁编造；图解未逐帧听写原视频音频，仅供教学与概念评审参考；高压安全与电气车检严格以当季官方规则书为准。

---

## 二、数据结构：`seriesWorkflows.ev`（`content/videos/explainers.js`）

新增 `seriesWorkflows.ev`（`slug: 'ev'`, `diagram: 'ev'`, `title: '电车三电、安全回路与电气车检全流程'`, `subtitle`, `notice`），精确收录以下 **15 条已核验视频**（从 `stage` 自动派生 `videoBvs` 与 `videoToSeriesStage`；`BV` 若在 `videos.js` 内则自动显示站内详情链接）：

### Group 1：`Fury 电气组 2024 全体培训`（UP：`Bobb1y灬`）
1. `BV16e411H7GR`（`26:47`, `durationSec: 1607`, `stage: 1`, `role: '第 0 课 · 招新题'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第0课-招新题讲解`
2. `BV1fK411Y74t`（`05:30`, `durationSec: 330`, `stage: 1`, `role: '第 0 课 · 招新续'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第0课-招新题讲解续`
3. `BV1Cw411J7YB`（`25:14`, `durationSec: 1514`, `stage: 1`, `role: '第 1 课 · 课程大纲'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第1课-课程大纲及注意事项`
4. `BV1Fk4y1S7j5`（`31:42`, `durationSec: 1902`, `stage: 1`, `role: '第 5 讲 · TSAL/HVD/放电'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第5讲-高压指示器、DC/DC、HVD和放电回路`
5. `BV1aj421Q73B`（`28:29`, `durationSec: 1709`, `stage: 2`, `role: '第 8 课 · 安全回路与 VCU'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第8课-安全回路开关及VCU概述`
6. `BV1se411Y7U8`（`34:42`, `durationSec: 2082`, `stage: 2`, `role: '第 4 讲 · IMD 与电压变送'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第4讲-IMD和电压变送器`
7. `BV13V41197Xi`（`25:55`, `durationSec: 1555`, `stage: 3`, `role: '第 3 课 · 预充电与 AIR'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第3课-预充电和AIR`
8. `BV1Fi4y1W7F7`（`38:18`, `durationSec: 2298`, `stage: 4`, `role: '第 2 课 · 电池介绍'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第2课-电池介绍`
9. `BV18A4m1L7h7`（`01:01:25`, `durationSec: 3685`, `stage: 4`, `role: '第 7 讲 · BMS'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第7讲-BMS`
10. `BV1RA4m1L7S6`（`38:31`, `durationSec: 2311`, `stage: 5`, `role: '第 6 讲 · BSPD'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第6讲-BSPD`
11. `BV1Mm411Q7HU`（`01:15:45`, `durationSec: 4545`, `stage: 5`, `role: '第 9 课 · 华海 VCU 编程'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第9课-华海VCU编程实操`
12. `BV1RJ4m1e7Fi`（`53:23`, `durationSec: 3203`, `stage: 6`, `role: '第 10 课 · DBC 解析'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第10课-DBC的解析`
13. `BV1jz421Q7jN`（`48:41`, `durationSec: 2921`, `stage: 6`, `role: '第 11 课 · 嵌入式 V 型开发'`, `uploader: 'Bobb1y灬'`）— `Fury电气组2024全体培训第11课-汽车嵌入式V字形开发流程介绍`

### Group 2：`国际车检与遥测实操`
14. `BV1EjSszGEjG`（`43:55`, `durationSec: 2635`, `stage: 2`, `role: 'FSG 2026 电气车检'`, `uploader: '百渡sama'`）— `【FSG Academy 2026｜07-01】无人驾驶与电气车检：紧急制动、BSPD 和轮边电机互锁【中英双语】`
15. `BV1Cj411f7wk`（`01:27`, `durationSec: 87`, `stage: 6`, `role: '车载遥测数采'`, `uploader: 'EMx月玄'`）— `EESC-USP Formula SAE  大学生方程式 车载与遥测数据`

### 6 个电车电气阶段（先核对 `toc.js` 第 `8` 章、`articles.js`、`tools.js` 合法索引）
1. `01` `高低压隔离与 TSAL 警示灯`（`高压架构`）
2. `02` `串联安全回路（Shutdown Circuit）`（`安全保护`，**含 `subModes` 3 项交互工况**：`全回路闭合 · AIR 吸合` / `急停 BOTS/E-Stop 断开` / `IMD/BMS/BSPD 锁存断开`）
3. `03` `预充电与 AIR 吸合时序`（`上电控制`）
4. `04` `电池箱、BMS 采样与绝缘监测`（`动力电池`）
5. `05` `APPS 双路踏板、BSPD 与 VCU 扭矩`（`驱动控制`）
6. `06` `CAN/DBC 遥测、淋雨测试与 V 型开发闭环`（`验证闭环`）

- 配 6 项电车电气车检自查（`PRE-CHECK PASS ✓`）。

---

## 三、电车三电与安全回路 6 阶段独立交互动画 SVG（`frontend/components/explainer.js`）

新增 `renderEvWorkflowSvg(index, subMode = 0)` 并注册到 `workflowDiagramRenderers.ev`，使用 `viewBox="0 0 920 440"`、描边防遮挡中文标签、三色语义一致（注意：避免与高压橙色混淆，用 `--red` 标高压危险/断开故障，`--blue` 标低压控制/采样逻辑，`--green` 标安全导通/合格状态）、零文字重叠：

1. **Stage 01 · 高低压隔离与 TSAL 警示灯**：左高压域（TS 电池箱 / 逆变器 / 电机 / HVD 橙红框）+ 隔离防火墙 + 右低压域（LV 电池 / GLVMS / VCU 蓝框），顶部 **TSAL 绿常亮 vs 红闪烁** 逻辑判别卡与主动/被动放电回路标识。
2. **Stage 02 · 串联安全回路（交互 3 模式 `subMode = 0|1|2`）**：横向串联开关链（`GLVMS → 急停 E-Stop/BOTS → 互锁 → 惯性开关 → IMD/BMS/BSPD 锁存继电器 → AIR 线圈`）——
   - `0` 全闭合：绿色电流脉冲贯通整链，`AIR 吸合 · 高压就绪`；
   - `1` 急停断开：`E-Stop / BOTS` 张开并亮红色故障环，下游变灰虚线，`AIR 释放 · 高压切断`；
   - `2` 锁存故障断开：`IMD/BMS/BSPD` 锁存断开并亮红色警示，`需人工排查复位，禁止自动重合`。
3. **Stage 03 · 预充电与 AIR 吸合时序**：上方简化原理图（`AIR-` → `预充继电器 + 限流电阻` → `逆变器母线电容` → `AIR+`）+ 下方带动态描边的 RC 充电电压曲线（达标 `≥90%` 后 `AIR+` 闭合、`Precharge` 断开的时序条）。
4. **Stage 04 · 电池箱、BMS 采样与绝缘监测**：串联模组电芯堆 + BMS 从板电压/温度采样线 + 主板均衡控制 + `IMD` 绝缘监测电阻对地检测示意。
5. **Stage 05 · APPS 双路踏板、BSPD 与 VCU 扭矩**：双路踏板传感器差分校验框（偏差 `>10%` 且持续超限时切零扭矩）+ `BSPD` 硬件独立判断框（急刹 + 大功率同时触发断安全回路）→ `VCU 扭矩限制` 输出流向箭头。
6. **Stage 06 · CAN/DBC 遥测、淋雨测试与 V 型开发闭环**：`CAN 总线帧 → DBC 解码遥测 → 淋雨绝缘复测`，底部动态弧形回流箭头指回 **`01 · 高低压架构与规则复核`**。

---

## 四、全站联动与规则同步

1. **`#series` 总览页与切换栏**：`seriesWorkflows.ev` 自动出现在 `#series`（此时共 **4 个专题**：车架 28 / 空动 11 / 悬架 14 / 电车 15），在 `videos.js` 的 `.videos-hub-bar` 简短更新计数（保持 `390px` 首卡 `top < 780`！）。
2. **`frontend/components/ui.js` `searchIndex`**：索引 `series/ev` 及 6 阶段关键词（`电车三电`、`安全回路`、`SDC`、`TSAL`、`预充电`、`AIR`、`BMS`、`IMD`、`BSPD`、`APPS`、`VCU`、`DBC`、`Fury`、`淋雨测试`）。
3. **`content/videos/import-rules.json`**：新增 `ev` 规则（阶段 `1–6`，覆盖 `TSAL/HVD/高压隔离`、`安全回路/IMD/急停/互锁`、`预充电/AIR`、`电池箱/BMS`、`APPS/BSPD/VCU`、`DBC/CAN/V型开发/遥测`），保证 `scripts/import_video.py` 与前端 `#import` 完全一致。
4. **`frontend/pages/home.js`**：在路线 03（`空动 / 电控 / 答辩`）中补充 `#series/ev` 入口（不改动 `.home-picks .video-card`）。

---

## 五、构建、QA 校验与截图验收

1. 运行 `python scripts/build.py`。
2. 更新 `qa/verify.py`（`OUT = ROOT / "work/v13_preview"`）：
   - `qaRoutes` 加入 `'series/ev'`、`'series/ev/1'`..`'6'`；
   - 更新 `#series` 卡片数量断言为 `4`；
   - 新增 `check_v13_ev(page, go, snap)`：
     - 打开 `#series/ev`，断言 6 阶段、15 条视频、2 个合集分组；
     - 切到 Stage 02 依次切换 `[data-loadcase="0|1|2"]`，断言 `data-submode` 与标题实时更新，截取 `series_ev_stage2_sdc.png`；
     - 切到 Stage 03 截取 `series_ev_stage3_precharge.png`；
     - 勾选 6 项自查显示 `6 / 6` 和 `PRE-CHECK PASS`，取消勾选；
     - `Ctrl+K` 搜索 `"安全回路"`、`"预充电"`、`"BSPD"` 命中 `#series/ev...`；
     - 校验 `scripts/import_video.py --dry-run --json` 对电车文案与前端 `classifyVideo()` 完全一致；
     - `390×844` 移动端验证 `#series/ev` 与 `#videos`（首卡 `top < 780`）零横向溢出，截取 `mobile_ev.png`。
3. 运行 `python qa/verify.py` 必须 **exit 0**，在 `qa/badcases.md` 追加 v13 验收摘要。
