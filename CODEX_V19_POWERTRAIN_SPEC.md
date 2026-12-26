# Formula Lab v19 — 动力布置与冷却散热全流程专题（6 阶段动画 SVG + 实时核验视频 + 3 工况热负荷交互）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md` 与 `skills/fsae-video-series-studio/SKILL.md`。
> 唯一主线：上线 **`#series/powertrain`（6 阶段交互 SVG 动画 + 阶段 03 三工况热负荷切换：原地怠速 / 低速绕桩 / 高速全油门）**，整合站内已核验的 4 条动力与冷却视频，并在不改动 `videos.js` 的前提下视公开 API 核验补充 2–4 条真实散热/发动机/链传动教学视频（零编造）。

## 已确认 4 条核心视频（全部 HTTP 200 / code 0 核验）
1. `BV1PFaozaEfr`（`-CC冲冲冲-`, `01:26:44`, `5204s`, Stage 1 · 发动机定位安装）— `【小车队入门·从零开始手搓FSAE赛车】发动机定位安装专题`
2. `BV1atz4B4E8q`（`F_A_B_G`, `27:02`, `1622s`, Stage 2 · 冷却系统结构与原理）— `散热核心——汽车冷却系统基本结构与原理`
3. `BV1ua4y1U73i`（`_空手套白狼`, `01:54:23`, `6863s`, Stage 3 · Star-CCM+ MRF 与水箱散热）— `FSAE 空套Starccm教程（MRF、水箱散热、前处理）`
4. `BV1Tq4y1h7JJ`（`AA汽修-物流王师傅`, `20:54`, `1254s`, Stage 4 · 冷却散热边界条件）— `大学生方程式赛车冷却散热分析3边界条件设置`

> 实施时可检索核验 2–4 条真实 B 站视频补充 Stage 5（排气/进气限流阀 `20mm`）/ Stage 6（耐久热平衡与传动链检查），每条须经详情 API 实测可达，否则仅保留核验通过的条目。

## 6 阶段动画 SVG（`renderPowertrainWorkflowSvg`）
1. `01 动力总成定位与悬置布局`（发动机/电机中心与后车架安装硬点）
2. `02 冷却循环回路与节温器路径`（水箱 / 水泵 / 缸体 / 副水箱闭环流向）
3. `03 三工况热负荷与风道流量`（**交互 3 模式**：`原地怠速（风扇主导）` / `低速绕桩（高热低风速）` / `高速全油门（迎风压差主导）`）
4. `04 散热器 CFD 多孔介质边界设置`（进风口 → 导风罩 → 散热芯 → 出风负压区）
5. `05 进气限流阀（20mm）与排气布局`（限流喉道节流 + 排气等长与防烫隔热）
6. `06 耐久热平衡与链条传动点检闭环`（水温曲线安全阈 + 链条张紧度 → 回流阶段 01）

## 联动与 QA
- 更新 `import-rules.json`、`#series` 总览与耦合图、`searchIndex`、`#watch/:id` 微图解、`README.md`、`qa/badcases.md`。
- `qa/verify.py`（`OUT = ROOT / "work/v19_preview"`）：加入 `'series/powertrain'` 及 `'1'..'6'`，断言三工况切换、搜索、`390px` 零溢出；截图 `series_powertrain_stage3_cooling.png`、`mobile_powertrain.png`。
