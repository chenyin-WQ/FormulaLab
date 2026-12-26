# Formula Lab v26 — 全站 8 大动画专题「投影演示模式」+ 键盘快捷键 + `#machining/m-01..m-15` 内嵌 SVG 预览卡

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：打造适合车队新老培训/答辩评审的 **「投影演示模式 + 键盘快捷键」**（覆盖全部 8 大 `#series/:slug` 动画工作室），并复用 `workflowDiagramRenderers.machining` 为全部 **15 篇机加工艺指南（`#machining/m-01..m-15`）** 嵌入零重复代码的内嵌 SVG 预览卡。

## 硬性约束
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.3 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画。

## 模块 A：8 大专题键盘快捷键 + 「投影演示模式」
- 在 `#series/:slug` 工作室绑定键盘监听（当焦点在 `input / textarea / select / button[dialog]` 时安全跳过！）：
  - `ArrowLeft` / `ArrowRight`：切换上一阶段 / 下一阶段
  - `Space`：播放 / 暂停自动演示（`reduced` 模式忽略）
  - `1` / `2` / `3`：若当前阶段含 `subModes` 则切换工况
- 在控制栏增加克制的快捷键提示条与 **「投影演示模式」** 按钮：打开 `<dialog>` 无干扰大屏演示窗，放大展示当前动画 SVG、三色精讲、阶段切换与子工况按钮，`Esc` 或关闭按钮退出并同步当前阶段回主页面。

## 模块 B：`#machining/m-01..m-15` 复用内嵌 SVG 预览卡
- 直接调用 `workflowDiagramRenderers.machining`（零复制 SVG），按每篇指南对应的阶段（如 `m-01..03 → 1`, `m-04..05 → 2`, `m-06..07 → 3`, `m-08..12 → 4`, `m-13..15 → 6`）渲染紧凑交互预览卡与 `#series/machining/:stage` 直达按钮；阶段 3（`m-06`, `m-07`）内嵌 `H7/g6`/`k6`/`p6` 实时切换！

## QA 与验收
- `qa/verify.py`（`OUT = ROOT / "work/v26_preview"`）：测试键盘 `ArrowRight` 切阶段、打开/切换/关闭投影演示 `<dialog>`、验证 `m-01..m-15` 均渲染内嵌 SVG 且 `m-06` 可切换 `H7` 配合、`390px` 零溢出；截图 `series_present_mode.png`、`machining_detail_svg.png`、`mobile_mach_svg.png`；更新 `README.md` 与 `qa/badcases.md`。
