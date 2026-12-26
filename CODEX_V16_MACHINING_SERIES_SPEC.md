# Formula Lab v16 — 机加工艺与零件制造全流程专题（6 阶段动画 SVG + 实时核验 B 站高质视频 + 与 L1–L4 15 篇指南深度互链）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md` 与 `skills/fsae-video-series-studio/SKILL.md`。
> 唯一主线：应用户明确要求「机加工的相关视频也需要筛选载入」，由 Codex 实时搜索核验 B 站高质 CNC / DFM / 公差 / 焊装 / FSAE 机加工视频，打造 **`#series/machining`（6 阶段交互 SVG 动画专题）**，并与站内 **L1–L4 15 篇机加工艺指南（`#machining/m-01..m-15`）双向互链**。

---

## 一、硬性约束与禁区

1. **禁止修改 SHA-256 保护资产**：`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`。新筛选的视频**仅写入 `seriesWorkflows.machining`（`content/videos/explainers.js`）**。
2. **核心指标不变**：顶部 `<header><nav>` 精确 `6` 项；`assets/` WebP 精确 `34` 张；`方程式工坊.html < 4.4 MB`；浏览器零外网请求；八档视口零横向溢出；四主题 AA+ 对比度；`390px` `#videos` 首卡 `top < 780`；`60.0 fps` 风洞；`data-motion="reduced"` 冻结所有动画。
3. **绝对真实核验**：通过 B 站公开搜索 / `https://api.bilibili.com/x/web-interface/view` 实时筛选核验 **10–14 条**真正高质量、低水份的机加工艺视频（每条必须核实真实 `bv`、`title`、`uploader`、`durationText`、`durationSec` 且 HTTP/code 0 可达）；严禁编造 BV、严禁编造原声逐字稿。若沙箱限制搜索接口，可用 `scripts/import_video.py` 或公开 API 直接查询多个精准关键词（如 `大学生方程式 立柱 CNC 加工`、`FSAE 机加工`、`机械公差配合 H7 g6 教学`、`GD&T 位置度 入门`、`铝合金 6061 7075 加工`、`游标卡尺 千分尺 测量`、`TIG 焊 4130 钢管 焊接`）。

---

## 二、数据结构：`seriesWorkflows.machining`（`content/videos/explainers.js`）

- `slug: 'machining'`, `diagram: 'machining'`, `title: '机加工艺与赛车零件制造全流程'`
- 6 个制造工程阶段（每个阶段映射 `machiningRefs`: `['m-01', ...]`，与站内 `#machining/m-01..m-15` 15 篇指南双向互链！）：
  1. `01` `工艺路线与毛坯选型`（`选型与下料`，关联 `m-01`, `m-02`, `m-03`：车/铣/钻/切割/三轴 vs 五轴）
  2. `02` `DFM 可制造性设计审查`（`DFM 设计`，关联 `m-04`, `m-05`：内圆角 `R ≥ 腔深/3`、深径比 `≤ 4D`、薄壁与装夹）
  3. `03` `公差配合与 GD&T 工程图`（`公差图纸`，关联 `m-06`, `m-07`：**含 `subModes` 3 项交互工况**：`间隙配合 H7/g6` / `过渡配合 H7/k6` / `过盈压装 H7/p6`！）
  4. `04` `材料牌号、热处理与表面处理`（`材料工艺`，关联 `m-08`..`m-12`：6061/7075/4130/阳极氧化/热处理）
  5. `05` `夹具装夹、切削与焊装实操`（`车间制造`，关联 `m-02`, `m-05` 及站内夹具/坡口视频）
  6. `06` `外协报价、量具质检与安全闭环`（`质检闭环`，关联 `m-13`..`m-15`：卡尺/千分尺/三坐标首件验收 → 回流阶段 01 迭代）
- 6 项机加工交付自查（`PRE-CHECK PASS ✓`）。
- 同步在 `frontend/pages/machining.js` 的 `#machining` 顶部与指南详情页增加**紧凑入口**跳转 `#series/machining` 对应阶段（不破坏现有 `.mach-grid` 与既有 QA 断言！）。

---

## 三、机加工 6 阶段独立交互动画 SVG（`frontend/components/explainer.js`）

新增 `renderMachiningWorkflowSvg(index, subMode = 0)`（注册到 `workflowDiagramRenderers.machining`，`viewBox="0 0 920 440"`，描边防遮挡中文标签、零文字重叠）：
1. **Stage 01 · 工艺路线与毛坯选型**：立柱/摇臂/支架毛坯 → 7 条成形路径流程图（车 / 铣钻 / 激光 / 水刀 / 线切割 / 折弯 / 切管）。
2. **Stage 02 · DFM 可制造性设计审查**：左侧错误“尖内角 + 过深盲槽 + 刀柄干涉”红色警示 vs 右侧合格“圆角 `R ≥ 深/3` + 倒角让位 + 合理悬伸”绿色对比。
3. **Stage 03 · 公差配合与 GD&T 工程图（交互 3 模式 `subMode = 0|1|2`）**：放大孔轴公差带示意（ISO 286 `H7` 孔固定基准带 vs 轴 `g6 / k6 / p6` 公差带动态平移，实时显示 `间隙 / 过渡 / 过盈` 结论与典型赛车装配部位！）。
4. **Stage 04 · 材料牌号、热处理与表面处理**：`6061-T6 / 7075-T6 / 4130 铬钼钢` 对比条（屈服强度 / 可焊性 / 典型零件）+ 阳极氧化/喷砂遮蔽区提示。
5. **Stage 05 · 夹具装夹、切削与焊装实操**：`3-2-1` 六点定位法则示意图 + 进刀方向与对称退焊热变形控制箭头。
6. **Stage 06 · 外协报价、量具质检与安全闭环**：`首件检验（卡尺/千分尺/三坐标） → 试装复核 → 安全防护（护目镜/集尘）`，底部弧形回流箭头指回 **`01 · 工艺路线与图纸更新`**。

---

## 四、全站联动与 QA

1. 更新 `content/videos/import-rules.json`（新增 `machining` 阶段规则）、`#series` 总览与耦合图、`searchIndex`、`README.md`、`qa/badcases.md`。
2. `qa/verify.py`（`OUT = ROOT / "work/v16_preview"`）：
   - `qaRoutes` 加入 `'series/machining'`、`'series/machining/1'`..`'6'`；
   - 新增 `check_v16_machining_series`：验证真实视频数量 `>= 10`（均含有效 `BV` 与时长、无重复）、Stage 03 三种公差配合模式切换、双向跳转 `#machining/m-06`、`Ctrl+K` 搜索 `"公差配合"` / `"DFM"` / `"三坐标"`、`390px` 零溢出；
   - 截图：`series_mach_stage2_dfm.png`、`series_mach_stage3_fit.png`、`mobile_mach_series.png`。
3. 构建与 `python qa/verify.py` 退出 `0`。
