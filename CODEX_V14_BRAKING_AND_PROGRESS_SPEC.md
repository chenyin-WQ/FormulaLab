# Formula Lab v14 — 制动与轮边传动全流程专题（9 视频 × 6 阶段交互动画）+ `#series` 持久化学习进度看板（Codex 实施规范）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 参考 Skill：`skills/fsae-video-series-studio/SKILL.md` 及 `references/schema-and-svg-guide.md`。
> 目标：在不重复、不破坏既有功能的前提下，上线第 5 个全流程动画专题 **`#series/braking`（9 条已核验真实视频 × 6 阶段交互 SVG 图解，含阶段 02 平衡杆双回路制动分配三模式实时交互）**，并为全部 5 个专题新增**持久化学习进度看板（`localStorage['fl_series_progress']`）**，在 `#series` 总览页实时显示各专题已阅阶段与自查完成率及「继续学习第 XX 阶段」直达按钮。

---

## 一、硬性约束与禁区（必须严格遵守）

1. **禁止修改以下受保护文件（SHA-256 写入 `qa/verify.py`）**：
   - `backup_gpt_v1/`
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **顶部 `<header><nav>` 精确保持 `6` 项**；`assets/` WebP 精确保持 **`34`** 张；离线单文件 `方程式工坊.html < 4.4 MB`；浏览器**零外部 HTTP/HTTPS 请求**。
3. **保留全部 v1–v13 不变量**：四主题 AA+ 对比度、八档视口零横向溢出（`320–1440px`）、`390px` `#videos` 首卡 `top < 780`、`60.0 fps` 风洞、`data-motion="reduced"` 冻结全部动画并停用自动演示、`#watch/50` 6 步图解、前 4 个专题（车架 28 / 空动 11 / 悬架 14 / 电车 15）与 `#import` 全部完好。
4. **诚实声明**：所有 BV、UP 主与秒数均已核验（如遇现题差异可在实施前轻核，严禁编造 BV）；图解未逐帧听写原视频音频，仅供教学与概念评审参考。

---

## 二、数据结构：`seriesWorkflows.braking`（`content/videos/explainers.js`）

新增 `seriesWorkflows.braking`（`slug: 'braking'`, `diagram: 'braking'`, `title: '制动系统与轮边传动全流程'`, `subtitle`, `notice`），精确收录以下 **9 条已核验视频**（均在 `videos.js` 中存在，自动显示站内 `#watch/:id` 链接！）：

### Group 1：`制动系统设计与安全校核`
1. `BV14g3g6iEeu`（`02:37`, `durationSec: 157`, `stage: 1`, `role: '制动系统科普'`, `uploader: '中北大学行知车队'`）— `赛车知识科普 | FSAE赛车制动系统讲解`
2. `BV19BuC6BEHE`（`13:38`, `durationSec: 818`, `stage: 2`, `role: '制动计算表格'`, `uploader: '爱凡TV'`）— `FSC | 制动计算表格及说明`
3. `BV1wrFuzjE9P`（`15:02`, `durationSec: 902`, `stage: 3`, `role: '制动底板 ANSYS'`, `uploader: '苏格mf'`）— `FSEC制动底板总成ansys分析`
4. `BV1EjSszGEjG`（`43:55`, `durationSec: 2635`, `stage: 6`, `role: '紧急制动与车检'`, `uploader: '百渡sama'`）— `【FSG Academy 2026｜07-01】无人驾驶与电气车检：紧急制动、BSPD 和轮边电机互锁【中英双语】`

### Group 2：`轮边总成、轮毂与差速器`
5. `BV1VH4y1P72u`（`01:06:11`, `durationSec: 3971`, `stage: 4`, `role: '轮边二维装配'`, `uploader: '-CC冲冲冲-'`）— `【小车队入门·CATIA基操】FASE赛车轮边总成二维装配图绘制`
6. `BV1jFAeeXEj6`（`03:07`, `durationSec: 187`, `stage: 4`, `role: '德累斯顿轮毂制造'`, `uploader: 'Yang5121'`）— `德累斯顿工业大学轮边减速器轮毂如何设计制造？| The Life of a Wheelhub 【FSAE】`
7. `BV1dJ411k7o8`（`03:14`, `durationSec: 194`, `stage: 4`, `role: 'NTNU 电动轮边'`, `uploader: 'Baja-骐骥车队'`）— `【中字】 NTNU车队 电动方程式 轮边设计`
8. `BV1fJ411y7dN`（`09:31`, `durationSec: 571`, `stage: 5`, `role: '差速器原理经典'`, `uploader: 'F哥搬砖公司'`）— `【中字 | 经典】汽车差速器原理 | 雪佛兰出品 | Around The Corner（1937）| 汽车原理系列`
9. `BV1Fs421M7ja`（`11:47`, `durationSec: 707`, `stage: 5`, `role: 'OptimumG 差速器预载'`, `uploader: '葉湘倫的秘密'`）— `理解机械差速器的预载设定_Optimum G性能工程系列 第四集`

> 注意：`BV1EjSszGEjG` 已在 `ev` 中出现，因此派生的 `videoToSeriesStage` 可保留其首个所属专题或升级为数组/主归属不破坏旧断言（确保 `#watch/43` 的跳转横幅清晰不重复报错）。

### 6 个制动与轮边传动阶段（先核对 `toc.js` 第 `5`/`7` 章、`articles.js`、`tools.js` 合法索引）
1. `01` `制动载荷前移与四轮抱死红线`（`目标与法规`）
2. `02` `平衡杆与双回路液压分配`（`液压分配`，**含 `subModes` 3 项交互工况**：`前偏置 · 安全锁死` / `理想分配参考` / `后偏置 · 甩尾风险`，`calcIds` 联制动计算器）
3. `03` `制动盘热容、卡钳活塞与底板刚度`（`热与结构`，`calcIds` 联制动热容/踏板相关计算器）
4. `04` `轮边总成载荷与轴承装配`（`轮边结构`）
5. `05` `机械差速器（LSD）预载与扭矩分配`（`传动差速`）
6. `06` `急刹四轮抱死车检与脚感闭环`（`验证闭环`）

- 配 6 项制动与轮边交付自查（`PRE-CHECK PASS ✓`）。

---

## 三、制动与轮边传动 6 阶段独立交互动画 SVG（`frontend/components/explainer.js`）

新增 `renderBrakingDriveSvg(index, subMode = 0)` 并注册到 `workflowDiagramRenderers.braking`，使用 `viewBox="0 0 920 440"`、描边防遮挡中文标签、三色语义、零文字重叠：

1. **Stage 01 · 制动载荷前移与四轮抱死红线**：左整车急刹载荷前移箭头（前轴竖向载荷增大、后轴减小）+ 右前后制动力分配 I 曲线与实际分配线对比（标出“前轮先抱死稳定区”与“后轮先抱死甩尾区”）。
2. **Stage 02 · 平衡杆与双回路液压分配（交互 3 模式 `subMode = 0|1|2`）**：踏板力 `F_p` → 平衡杆支点左右移动 → 前/后主缸独立双回路油压条（`P_f` / `P_r`）动态变化 + 底部抱死顺序状态提示卡（`前轴先抱死 · 方向可控` / `四轮接近同步临界` / `后轴先抱死 · 易甩尾失稳`）。
3. **Stage 03 · 制动盘热容、卡钳活塞与底板刚度**：制动盘/对置卡钳夹紧力箭头 + 热扩散波纹示意 + 底板/踏板盒反力锚点（提醒避免踏板刚度不足产生“发软/绵感”）。
4. **Stage 04 · 轮边总成载荷与轴承装配**：立柱（Upright）— 双列/背靠背角接触球轴承 — 轮毂（Hub）— 半轴/制动盘剖视示意，动态标注径向载荷 `F_r`、轴向过弯力 `F_a` 与偏置力矩。
5. **Stage 05 · 机械差速器（LSD）预载与扭矩分配**：左右车轮转弯差速弧线 + 中央摩擦片预载组件示意，对比低预载（出弯滑转）与高预载（直线/入弯锁止趋势）。
6. **Stage 06 · 急刹四轮抱死车检与脚感闭环**：直线急刹测试跑道示意（四轮同时或前先锁死判据）+ 踏板自由行程/脚感复核，底部动态弧形回流箭头指回 **`01 · 制动分配与目标复核`**。

---

## 四、持久化学习进度看板（`localStorage['fl_series_progress']`）

在 `frontend/pages/series.js` 实现轻量的纯前端进度存储（无外网请求，异常安全读写）：
- 结构：`{ [slug]: { lastStage: 1..N, visited: [1, 2, ...], checks: [0, 2, ...] } }`。
- 进入或切换某专题阶段时自动记录 `lastStage` 与 `visited`（对应步进条自动点亮已阅绿点）。
- 勾选/取消交付自查项时同步保存 `checks`，刷新页面或重新打开 `#series/:slug` 自动恢复勾选状态与 `<progress>`！
- 在 **`#series` 总览页**（此时共 **5 个专题**：车架 28 / 空动 11 / 悬架 14 / 电车 15 / 制动与轮边 9）：
  - 每张专题卡片增加紧凑**双指标进度条**（已阅阶段 `X / N`、自查完成 `Y / 6`）与动态文案按钮（无进度时显示 `开始学习 →`，有进度时显示 `继续第 XX 阶段 →`，全完成时显示 `✓ 已完成复习`）；
  - 顶部新增紧凑全局汇总条（总计 **5 大专题 · 77 条视频条目**，注意若有跨专题共享视频，准确标注“去重后 X 条”！）和「重置学习进度」确认按钮。

---

## 五、全站联动与规则同步

1. **`content/videos/import-rules.json`**：新增 `braking` 规则（阶段 `1–6`，覆盖 `制动科普/分配`、`平衡杆/双回路/主缸`、`卡钳/制动盘/热容/底板`、`轮边/轮毂/轴承/立柱`、`差速器/LSD/预载/传动`、`四轮抱死/车检`），保证 CLI 与前端 `#import` 完全一致。
2. **`frontend/components/ui.js` `searchIndex`**：索引 `series/braking` 及 6 阶段关键词（`制动分配`、`平衡杆`、`双回路`、`制动底板`、`轮边总成`、`轮毂`、`角接触轴承`、`差速器`、`LSD`、`预载`、`四轮抱死`）。
3. **`frontend/pages/videos.js` & `home.js`**：简洁更新 `.videos-hub-bar` 为 5 专题计数（严格保持 `390px` 首卡 `top < 780`！）。

---

## 六、构建、QA 校验与截图验收

1. 运行 `python scripts/build.py`。
2. 更新 `qa/verify.py`（`OUT = ROOT / "work/v14_preview"`）：
   - `qaRoutes` 加入 `'series/braking'`、`'series/braking/1'`..`'6'`；
   - 更新 `#series` 卡片数量断言为 `5`；
   - 新增 `check_v14_braking_and_progress(page, go, snap)`：
     - 打开 `#series/braking`，断言 6 阶段、9 条视频、2 个合集分组；
     - 切到 Stage 02 依次切换 `[data-loadcase="0|1|2"]`，断言 `data-submode` 与标题实时更新，截取 `series_braking_stage2_bias.png`；
     - 勾选 2 项交付自查并切到 Stage 04，刷新页面（`page.reload()`）断言进度与勾选状态持久恢复！
     - 回到 `#series`，断言进度条与「继续第 04 阶段」显示正确，截取 `series_hub_all5.png`；
     - 点击「重置学习进度」（通过 `dialog` 或页内二次确认按钮，注意避免阻塞原生 `confirm()`），断言进度归零恢复干净；
     - `Ctrl+K` 搜索 `"平衡杆"`、`"轮边总成"`、`"差速器"` 命中 `#series/braking...`；
     - 校验 `scripts/import_video.py --dry-run --json` 对制动/差速器文案与前端一致；
     - `390×844` 移动端验证 `#series`、`#series/braking`、`#videos`（首卡 `top < 780`）零横向溢出，截取 `mobile_braking.png`。
3. 运行 `python qa/verify.py` 必须 **exit 0**，在 `qa/badcases.md` 追加 v14 验收摘要。
