# Formula Lab v15 — 整车 5 大系统耦合联动图 + `#watch/:id` 内嵌「10 秒看懂核心机理」微图解卡（Codex 高强度实施规范）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md` 与 `skills/fsae-video-series-studio/SKILL.md`。
> 唯一主线：把已有 5 个全流程动画专题（车架 28 / 空动 11 / 悬架 14 / 电车 15 / 制动与轮边 9）从“孤岛”串成**整车系统耦合网**，并把已有的 SVG 图解资产复用到**视频详情页 `#watch/:id`**，实现“点开一条视频，10 秒先看懂它的核心物理机理”。

---

## 一、硬性约束与禁区

1. **禁止修改 SHA-256 保护资产**：`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`。
2. **核心指标不变**：顶部 `<header><nav>` 精确 `6` 项；`assets/` WebP 精确 `34` 张；`方程式工坊.html < 4.4 MB`；浏览器零外网 HTTP/HTTPS 请求；八档视口（`320–1440px`）零横向溢出；四主题 AA+ 对比度；`390px` `#videos` 首卡 `top < 780`；风洞 `60.0 fps`；`data-motion="reduced"` 冻结所有动画。
3. **零重复造轮子**：微图解卡**直接复用** `workflowDiagramRenderers[wf.diagram]`（零复制 SVG 代码），保持与 `#series/:slug` 视觉 100% 一致；完整保留 `#watch/50`（`BV1hwzZByEHf`）原 6 步 `.explainer`。
4. **诚实声明**：沿用统一编绘说明（依据公开标题、合集结构、FSCC/FS Rules 与原书提炼，未逐帧听写原视频音频）。

---

## 二、模块 A：`#series` 整车 5 大系统耦合联动交互图（`frontend/pages/series.js` + `frontend/components/explainer.js`）

在 `#series` 总览页（专题卡片网格上方或下方，紧凑清晰不挤占首屏）：
1. **新增交互 SVG 联动图 `renderSystemsCouplingMap(activeSlug = 'chassis')`**（`viewBox="0 0 920 340"`，描边防遮挡中文标签、零重叠、四主题适配）：
   - 5 个可点击系统节点按钮（`role="button"`, `tabindex="0"`, `data-couple-node="chassis|aero|suspension|ev|braking"`）：
     - `车架结构`（28 视频）
     - `悬架与轮胎`（14 视频）
     - `空气动力学`（11 视频）
     - `电车三电`（15 视频）
     - `制动与轮边`（9 视频）
   - 真实工程耦合连线（点击任一节点时，高亮与它直接耦合的连线与对端节点，淡化无关连线）：
     - `chassis ↔ suspension`：悬架硬点坐标与轮边刚度边界
     - `chassis ↔ aero`：前/尾翼支架安装节点与载荷传递
     - `chassis ↔ ev`：电池箱防护结构与高低压防火墙包络
     - `aero ↔ suspension`：下压力增加垂向载荷，牵引弹簧刚度与离地间隙
     - `suspension ↔ braking`：抗点头/反抬升几何与制动载荷前移分配
     - `braking ↔ ev`：制动压力/行程信号直连 BSPD 与能量回收安全互锁
     - `ev ↔ chassis`：电池箱质心位置与整车扭转刚度布局
2. **耦合说明面板（`.coupling-panel`）**：
   - 点击任意节点后，实时刷新：该系统**向上下游输出什么约束 / 接收什么约束**（3 条简短要点，红/蓝/绿语义条），并附一键直达按钮 **`进入〈系统名〉动画工作室 →`**（`#series/<slug>`）。
   - 移动端 `390px` 兼容横向滚动或清晰全图切换，确保整页零溢出。
3. **动态扩展友好**：节点布局与连线数据集中定义在 `content/videos/explainers.js` 的 `systemCouplings` 常量中，方便后续新增 `#series/machining`、`#series/testing` 等专题时无缝扩容。

---

## 三、模块 B：`#watch/:id` 视频详情页内嵌「10 秒看懂核心机理」微图解卡（`frontend/pages/videos.js` + `frontend/pages/series.js`）

针对 **`videoToSeriesStage` 已映射的所有站内视频**（**排除**已拥有完整 6 步 `.explainer` 的 `BV1hwzZByEHf`）：
1. 在 `.series-jump-banner` 正下方渲染紧凑优雅的 **`.watch-mini-diagram`** 卡片：
   - 标题：`10 秒看懂核心机理 · 对应〈专题名〉阶段 XX〈阶段名〉`
   - 若对应视频属于多专题（如 `BV1EjSszGEjG` 同时在 `ev` 与 `braking`），提供极简切换胶囊让用户切换预览对应专题图解。
   - **直接复用** `workflowDiagramRenderers[wf.diagram](stageIdx, subMode)` 渲染工程蓝图 SVG（支持 `查看全图 / 左右滑动` 移动端友好控制）。
   - 若该阶段存在 `subModes`（例如车架阶段 07 极限工况、空动阶段 05 CoP 平衡、悬架阶段 03 瞬心姿态、电车阶段 02 SDC 断电、制动阶段 02 平衡杆偏置），**直接内嵌可交互切换按钮** `[data-mini-mode="0|1|2"]`，在详情页里就能立刻体验交互变化！
   - 下方展示极简三色一行式摘要（`🔴 红线` / `🔵 逻辑` / `🟢 类比`，复用 `s.cards`），并附两个清晰动作按钮：**`打开完整全流程专题 →`**（`#series/<slug>/<stage>`）与对应 **`计算器/原书直达`**。
   - 在 `frontend/patches/motion.js` 挂接 `mountMiniDiagrams(signal, reduced)`，处理工况切换与减少动效冻结。

---

## 四、样式与响应式（`frontend/styles/explainer.css`）

- 延续四主题 CSS 变量、纸墨质感与 `.frame-sheet` 风格；
- `.coupling-map` 与 `.watch-mini-diagram` 在 `1440 / 1024 / 768 / 390 / 320px` 均零横向溢出、中文标签清晰零重叠；
- `html[data-motion="reduced"]` 下冻结 `.coupling-map *` 与 `.watch-mini-diagram *` 动画。

---

## 五、构建、QA 与记录

1. 运行 `python scripts/build.py`。
2. 更新 `qa/verify.py`（`OUT = ROOT / "work/v15_preview"`）：
   - 新增 `check_v15_coupling_and_mini(page, go, snap)`：
     - 打开 `#series`，断言 `.coupling-map` 有 5 个系统节点且无文字重叠，依次点击 `aero` 与 `ev` 节点，断言 `.coupling-panel` 动态切换并含正确 `#series/...` 跳转按钮，截取 `series_coupling_map.png`；
     - 打开 `#watch/11`（空动 `BV1tf4y1F7RL`）、`#watch/1`（悬架 `BV1mV4y1o72n`）、`#watch/35`（电车 `BV13V41197Xi`）、`#watch/41`（制动 `BV19BuC6BEHE`），断言 `.watch-mini-diagram` 渲染且零 `undefined`；在 `#watch/1`（Stage 03）和 `#watch/41`（Stage 02）测试 `[data-mini-mode]` 切换更新 `[data-submode]`；
     - 确认 `#watch/50`（`BV1hwzZByEHf`）仍保留原 `.explainer` 且未重复挂载 `.watch-mini-diagram`；
     - 截取 `watch_mini_aero.png`（`#watch/11`）、`watch_mini_ev.png`（`#watch/35`）与 `390×844` 移动端 `mobile_watch_mini.png`（`#watch/41`），验证零横向溢出；
     - 验证 `BV1EjSszGEjG`（`#watch/43`）存在双专题微图解切换胶囊且可正常切换。
3. 运行 `python qa/verify.py` 必须 **exit 0**，并在 `qa/badcases.md` 追加 v15 验收摘要。
