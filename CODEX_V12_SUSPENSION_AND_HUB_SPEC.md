# Formula Lab v12 — 轮胎与双叉臂悬架全流程专题（14 视频 × 6 阶段交互动画）+ `#series` 多专题总览页（Codex 实施规范）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 参考 Skill：`skills/fsae-video-series-studio/SKILL.md` 及 `references/schema-and-svg-guide.md`。
> 目标：在不重复、不破坏既有功能的前提下，上线第 3 个全流程动画专题 **`#series/suspension`（14 条已核验视频 × 6 阶段交互式 SVG 图解）**，新增统一专题总览路由 **`#series`**，并在 `.stage-refs` 增加**直达工程计算器**联动（`calcIds`）。

---

## 一、硬性约束与禁区（必须严格遵守）

1. **禁止修改以下受保护文件（SHA-256 写入 `qa/verify.py`）**：
   - `backup_gpt_v1/`
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **顶部 `<header><nav>` 精确保持 `6` 项**；`assets/` WebP 精确保持 **`34`** 张；离线单文件 `方程式工坊.html < 4.4 MB`；浏览器**零外部 HTTP/HTTPS 请求**。
3. **保留全部 v1–v11 不变量**：四主题 AA+ 对比度、八档视口零横向溢出（`320–1440px`）、`390px` `#videos` 首卡 `top < 780`、`60.0 fps` 风洞、`data-motion="reduced"` 冻结所有动画并停用自动演示、`#watch/50` 6 步试点图解、`#series/chassis`（28 条 / 8 阶段）与 `#series/aero`（11 条 / 6 阶段）及 `#import` 全部完好。
4. **诚实声明**：所有 BV、标题、UP 主与时长均已实时通过 B 站 API 核验，严禁改写或编造；图解未逐帧听写原视频音频，仅供教学与概念评审参考。

---

## 二、数据结构：`seriesWorkflows.suspension`（`content/videos/explainers.js`）

新增 `seriesWorkflows.suspension`（`slug: 'suspension'`, `diagram: 'suspension'`, `title: '轮胎与双叉臂悬架设计全流程'`, `subtitle`, `notice`），精确收录以下 **14 条已核验视频**（均从条目自动派生 `videoBvs` 与 `videoToSeriesStage`；注意若 `BV` 同时存在于 `videos.js`，站内详情链接自动生效）：

### Group 1：`开赛车的工程师`（UP：`飙狂男`）
1. `BV132AgzkEkj`（`32:08`, `durationSec: 1928`, `stage: 1`, `role: '轮胎工作原理'`, `uploader: '飙狂男'`）— `【干货】轮胎工作原理无死角教学【开赛车的工程师】第一集`
2. `BV1J6XDBkEcQ`（`38:19`, `durationSec: 2299`, `stage: 1`, `role: '车辆动态原理'`, `uploader: '飙狂男'`）— `【干货】车辆动态与动力学原理【开赛车的工程师】第二集`
3. `BV1VqKw67ERR`（`33:48`, `durationSec: 2028`, `stage: 2`, `role: '刚性载荷转移'`, `uploader: '飙狂男'`）— `【干货】载荷转移（刚性）【开赛车的工程师】第三集`
4. `BV1rftm6LEQu`（`37:44`, `durationSec: 2264`, `stage: 6`, `role: '高性能驾驶剖析'`, `uploader: '飙狂男'`）— `【干货】用工程学剖析高性能驾驶【开赛车的工程师】第四集`

### Group 2：`OptimumG 悬架与轮胎研讨会`（UP：`葉湘倫的秘密`）
5. `BV1yd4y1Z7xD`（`02:01:50`, `durationSec: 7310`, `stage: 1`, `role: 'Pat Clarke 轮胎'`, `uploader: '葉湘倫的秘密'`）— `让轮胎保持快乐!（大学生方程式秋季校园2020线上会议）帕特 克拉克`
6. `BV1mV4y1o72n`（`20:27`, `durationSec: 1227`, `stage: 3`, `role: '几何运动学第1集'`, `uploader: '葉湘倫的秘密'`）— `几何运动学设计方法-悬架设计系列OptimumG 第一集`
7. `BV1TM4y1a74N`（`25:59`, `durationSec: 1559`, `stage: 4`, `role: '立柱主销点第2集'`, `uploader: '葉湘倫的秘密'`）— `和我一起设计!立柱主销点_悬架设计系列 第二集`
8. `BV12k4y1p7ag`（`02:01:12`, `durationSec: 7272`, `stage: 5`, `role: '减振阻尼器研讨会'`, `uploader: '葉湘倫的秘密'`）— `减振阻尼器研讨会 日本大学生方程式课程频道`
9. `BV1BP411m7a7`（`33:39`, `durationSec: 2019`, `stage: 6`, `role: '性能工程第5集'`, `uploader: '葉湘倫的秘密'`）— `应用于大学生方程式的性能工程 |性能工程系列 - 第五集`
10. `BV1dM4y1n7dC`（`01:32:13`, `durationSec: 5533`, `stage: 6`, `role: '测试与调校'`, `uploader: '葉湘倫的秘密'`）— `FSAE车辆测试和调校-Claude Rouelle克劳德·鲁埃尔OptimumG- 俄罗斯大学生方程式网络研讨会`
11. `BV1Xg4y1K7x5`（`01:24:18`, `durationSec: 5058`, `stage: 6`, `role: '车手与底盘汇报'`, `uploader: '葉湘倫的秘密'`）— `驾驶员和底盘汇报 - Claude Rouelle克劳德·鲁埃尔OptimumG-俄罗斯大学生方程式网络研讨会 双语字幕`

### Group 3：`车队实操与仿真建模`
12. `BV1n7411A7Z6`（`02:33:35`, `durationSec: 9215`, `stage: 1`, `role: '轮胎模型拟合'`, `uploader: 'VI-grade中国'`）— `VI-grade_FSAE_轮胎数据分析和轮胎模型拟合`
13. `BV1t7411e7Jr`（`39:07`, `durationSec: 2347`, `stage: 3`, `role: 'FSAE 悬架培训'`, `uploader: '张杨北路落日废车'`）— `FSAE悬架设计培训（1）`
14. `BV1GG4y1a7u8`（`01:13:14`, `durationSec: 4394`, `stage: 6`, `role: 'ADAMS Car 建模'`, `uploader: '小可爱的橙子_'`）— `ADAMS Car快速入门教程（第三讲下：悬架模型建模实例）`

### 6 个悬架与轮胎阶段（先核对 `toc.js` / `articles.js` / `calculators/core/tools.js` 合法索引）
1. `01` `轮胎摩擦圆与载荷敏感性`（`轮胎基础`，`calcIds` 可联 `#tools` 轮胎曲线）
2. `02` `质心、侧倾中心与载荷转移`（`整车动态`，`calcIds` 联载荷转移计算器）
3. `03` `双叉臂瞬心 IC 与外倾增益`（`几何运动学`，**含 `subModes` 3 项交互工况**：`静平衡基准` / `外轮压缩上跳` / `过弯车身侧倾`）
4. `04` `阿克曼转向与主销定位参数`（`转向立柱`）
5. `05` `推杆/拉杆摇臂与杠杆比`（`弹性阻尼`，`calcIds` 联悬架偏频计算器）
6. `06` `ADAMS 仿真与赛道胎温调校闭环`（`验证闭环`）

- 为 `chassis`、`aero`、`suspension` 的合适阶段也支持可选 `calcIds` 字段（在 `.stage-refs` 中渲染直达 `#calc/<id>` 或 `#tools` 按钮）。
- 配 6 项悬架交付自查（`PRE-CHECK PASS ✓`）。

---

## 三、悬架与轮胎 6 阶段独立交互动画 SVG（`frontend/components/explainer.js`）

新增 `renderSuspensionWorkflowSvg(index, subMode = 0)` 并注册进 `workflowDiagramRenderers.suspension`，使用 `viewBox="0 0 920 440"`、描边防遮挡中文标签、三色语义、零文字重叠：

1. **Stage 01 · 轮胎摩擦圆与载荷敏感性**：左侧摩擦圆（纵向/侧向合力矢量随滑移动画摆动，红虚线边界）+ 右侧载荷敏感性示意曲线（$F_z$ 增大，峰值摩擦系数 $\mu$ 略降）说明“为何要抑制载荷转移”。
2. **Stage 02 · 质心、侧倾中心与载荷转移**：前视车身简化截面、质心 `CoG` 与侧倾中心 `RC`、力臂标注 `h_CG − h_RC`、动态横向惯性力箭头 + 底部左右轮垂向载荷转移柱状条（外轮增大、内轮减小）。
3. **Stage 03 · 双叉臂瞬心 IC 与外倾增益（交互 3 模式 `subMode = 0|1|2`）**：前视不等长双叉臂（上下 A 臂、立柱、车轮、虚拟延展线交于瞬心 `IC`）——切换模式时**几何位置、轮胎外倾角标注与 IC 点坐标实时变化**！
4. **Stage 04 · 阿克曼转向与主销定位参数**：左俯视阿克曼梯形几何（内外轮转角差交于后轴延长线）+ 右侧视主销后倾角与机械拖距（产生回正力矩箭头）。
5. **Stage 05 · 推杆/拉杆摇臂与杠杆比**：推杆 → 三角摇臂（Bellcrank）→ 螺旋弹簧减振器联动示意 + 动态压缩位移脉冲 + 醒目公式卡 `K_w = K_s × MR²` 与目标偏频范围条（`偏硬 / 常用 / 偏软` 概念区间）。
6. **Stage 06 · ADAMS 仿真与赛道胎温调校闭环**：`K&C 运动学复核 → 胎面内/中/外三点温度诊断条 → 阻尼与胎压微调`，底部动态回流弧线指回 **`01 · 轮胎目标与外倾复核`**。

---

## 四、新增 `#series` 多专题总览页 + 全站互链

1. **`frontend/pages/series.js`**：
   - 新增 `renderSeriesHub()`（路由 `#series`，当 `key === 'series' && !num` 时渲染）：清晰卡片网格展示全部 3 个专题工作室（`chassis` 车架 28 / `aero` 空动 11 / `suspension` 悬架 14），每卡显示视频条数、总时长、阶段数、交互亮点标签（如 `3 极限工况`、`3 CoP 平衡`、`3 瞬心姿态`）、前 4 阶段胶囊及直达按钮；顶部配 `#import` 快速导入分析入口。
   - `.series-switch` 自动遍历 `Object.values(seriesWorkflows)` 动态渲染（以后再加 EV / 制动专题无需改切换栏逻辑！），并保留 `全部专题` 返回 `#series` 入口与 `＋ 导入视频` 入口。
   - `.stage-refs` 支持渲染可选 `calcIds`（指向 `#calc/i` 或 `#tools`）。
2. **`frontend/app.js`、`frontend/pages/videos.js`、`frontend/pages/home.js`、`frontend/components/ui.js`**：
   - `app.js`：`key === 'series'` 且无 `num` 时渲染 `renderSeriesHub()`，`tab = 'videos'`。
   - `videos.js`：`.videos-hub-bar` 更新为指向 `#series`（`专题合集 · 车架(28) / 空动(11) / 悬架(14)`），并保持 `390px` 首卡 `top < 780`！
   - `home.js`：在路线 02（机械与底盘组）补充 `#series/suspension` 或 `#series` 入口，不动 `.home-picks .video-card`。
   - `ui.js` `searchIndex`：索引 `series` 总览页、`series/suspension` 与全部 6 阶段关键词（`悬架`、`轮胎`、`双叉臂`、`瞬心`、`外倾`、`阿克曼`、`杠杆比`、`OptimumG`、`开赛车的工程师`、`ADAMS`、`Pat Clarke`）。
3. **`content/videos/import-rules.json`**：
   - 为 `suspension` 增加精准匹配规则（阶段 `1–6`，覆盖 `轮胎/摩擦圆`、`载荷转移/侧倾中心`、`双叉臂/运动学/瞬心`、`阿克曼/立柱/主销`、`摇臂/杠杆比/阻尼/偏频`、`ADAMS/调校/驾驶`），确保 `scripts/import_video.py` 与前端 `#import` 同步一致！

---

## 五、构建、QA 校验与截图验收

1. 运行 `python scripts/build.py`。
2. 更新 `qa/verify.py`（`OUT = ROOT / "work/v12_preview"`）：
   - 在 `qaRoutes` 加入 `'series'`、`'series/suspension'`、`'series/suspension/1'`..`'6'`；
   - 新增 `check_v12_suspension(page, go, snap)`：
     - 打开 `#series`，断言显示 3 个专题卡片（28 / 11 / 14 条视频），截取 `series_hub.png`；
     - 进入 `#series/suspension`，断言 6 阶段、14 条视频、3 个合集分组；
     - 切到 Stage 03 依次切换 `[data-loadcase="0|1|2"]`，断言 `data-submode` 与标题实时变化，截取 `series_susp_stage3_ic.png`；
     - 切到 Stage 05 断言存在直达计算器链接 `#calc/...`，截取 `series_susp_stage5_mr.png`；
     - 勾选 6 项自查显示 `6 / 6` 和 `PRE-CHECK PASS`，然后取消勾选；
     - `Ctrl+K` 搜索 `"双叉臂"`、`"杠杆比"`、`"OptimumG"` 命中 `#series/suspension...`；
     - 校验 `scripts/import_video.py --dry-run --json` 对悬架/轮胎文案与前端 `classifyVideo()` 完全一致；
     - 切换 `390×844` 验证 `#series`、`#series/suspension`、`#videos`（首卡 `top < 780`）零横向溢出，截取 `mobile_susp.png`。
3. 运行 `python qa/verify.py` 必须 **exit 0**，并在 `qa/badcases.md` 追加 v12 验收摘要。
