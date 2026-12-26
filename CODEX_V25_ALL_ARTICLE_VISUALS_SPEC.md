# Formula Lab v25 — 全站 13 篇精读文章 100% 交互式 SVG 图解覆盖（`frontend/components/article-visuals.js`）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：在已有 `article/0, 2, 3, 7, 8` 五张图解的基础上，先只读查看 `content/articles/articles.js` 中其余 8 篇（`article/1, 4, 5, 6, 9, 10, 11, 12`）的准确标题与核心机理，将 **`frontend/components/article-visuals.js`** 扩展至 **全部 13 篇精读文章（100% 覆盖）**——**优先复用**既有 `workflowDiagramRenderers`（避免重复代码、保持离线体积 `< 4.25 MB`），对独特主题补绘简洁清晰的专属交互蓝图 SVG（`viewBox="0 0 840 340"`，零文字重叠，四主题 AA+ 对比度，`data-motion="reduced"` 冻结）。

## 硬性约束
1. **严禁修改**：`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. **核心指标**：顶部 `6` 项导航、`34` 张 WebP、**`方程式工坊.html < 4.25 MB`**（严格控制体积！）、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画。
3. 每张图解卡片底部附直达对应 `#series/:slug` / `#calc/:id` / `#quiz` / `#onboarding` 的快捷按钮。

## QA 与验收
- 更新 `qa/verify.py`（`OUT = ROOT / "work/v25_preview"`）：
  - 更新 `check_v21_article_visuals`（或新增 `check_v25_all_articles`）：遍历 **全部 13 篇 `#article/0..12`**，断言每篇均渲染 `.article-visual` 且零文字重叠、零 `undefined`、具备交互切换/滑块控件且 `390px` 移动端零横向溢出；
  - 截图：`article_visual_all_sample1.png`（例如 `article/1` 或 `article/4`）、`article_visual_all_sample2.png`（例如 `article/9` 或 `article/11`）、`mobile_article_v25.png`；
- 更新 `README.md` 与 `qa/badcases.md`，确保 `python scripts/build.py` 与 `python qa/verify.py` 退出 `0`。
