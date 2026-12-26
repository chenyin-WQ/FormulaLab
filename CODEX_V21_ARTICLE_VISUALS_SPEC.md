# Formula Lab v21 — 精读文章库 `#article/:id` 核心原理交互图解卡片（`frontend/components/article-visuals.js`）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：为最核心的 **5 篇入门精读文章**（`article/0`、`article/2`、`article/3`、`article/7`、`article/8`）嵌入零外网、高颜值的 **交互式工程蓝图 SVG 图解卡片**，并附上直达对应 `#series/:slug` 全流程动画专题与 `#calc/:id` 计算器的快捷按钮。

## 硬性约束
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.4 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画。
3. 新建 `frontend/components/article-visuals.js` 并在 `scripts/build.py` `JS_FILES` 注册；保持原有 `.reading-guide`、`.article-toc`、`.citation`、`copy-md` 全部完好。

## 5 张文章交互图解（`viewBox="0 0 840 340"`，零文字重叠）
1. **`article/0`（整车设计 10 大优先级）**：金字塔 / 漏斗式层级图（`安全与完赛 → 规则与可靠 → 车手信心 → 机械抓地 → 轻量化 → 空套与高阶电控`），点击任一层高亮说明与对应专题链接。
2. **`article/2`（初二数学看懂轮胎与调校）**：双胎载荷不均对比图（滑块调节载荷转移 `ΔFz` 百分比，实时显示外轮多得的抓地力 < 内轮损失的抓地力 → 总抓地力下降曲线！）。
3. **`article/3`（极简悬架运动学指南）**：直接复用 `workflowDiagramRenderers.suspension(2, mode)` 双叉臂瞬心 IC 图并内嵌 `静平衡 / 压缩 / 侧倾` 3 姿态按钮！
4. **`article/7`（新手到底该不该装尾翼？）**：`车速 v` 滑块互动图（`20–120 km/h`），实时对比 `12 kg 空套自重（≈118 N）` 与当前车速下压力 `F_down`（直观标注“回本临界速度”！）。
5. **`article/8`（从秒表到“厨房温度计”数采）**：**胎面内/中/外三点温度交互诊断切换器**（4 模式按钮：`理想均匀` / `胎压过高` / `胎压过低` / `负外倾过大`），实时渲染胎面断面与红/蓝/绿热区色带 + 调校建议！

## QA 与验收
- `qa/verify.py`（`OUT = ROOT / "work/v21_preview"`）：新增 `check_v21_article_visuals`，验证 5 篇文章均渲染 `.article-visual` 且零文字重叠、`article/2` & `article/7` 滑块实时更新、`article/3` 三姿态切换、`article/8` 四种胎温模式切换、`390px` 零溢出；截图 `article_visual_aero.png`、`article_visual_tiretemp.png`、`mobile_article_visual.png`。
- 必须确保 `python scripts/build.py` 与 `python qa/verify.py` 退出 `0`（注意监控单文件体积 `< 4.3 MB` 安全线！）。
