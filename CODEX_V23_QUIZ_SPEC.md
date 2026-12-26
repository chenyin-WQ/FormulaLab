# Formula Lab v23 — 静态设计答辩「裁判快问快答」交互式自测工作室（`#quiz`）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：新增零外网、高实用价值的 **`#quiz`「静态设计答辩 · 裁判快问快答」**（20 道真实感极强的 FSAE 工程答辩题，覆盖全部 8 大系统：车架 / 悬架 / 空动 / 制动 / 电车 / 动力散热 / 机加工 / 测试与答辩），每题答完即时弹出 **红/蓝/绿三色解析**（`裁判考什么 / 工程高分答法 / 直达对应动画专题或计算器`），并配 `localStorage['fl_judge_quiz']` 错题薄弱系统统计条与重做按钮。

## 硬性约束
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.4 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画。
3. 从 `#series/testing`、`#library`、`#onboarding` 与 `Ctrl+K` 搜索直达 `#quiz`。

## QA 与验收
- `qa/verify.py`（`OUT = ROOT / "work/v23_preview"`）：`qaRoutes` 加入 `'quiz'`，验证系统筛选、答题反馈、错题统计刷新恢复、非阻塞重置、`390px` 零溢出；截图 `quiz_desktop.png`、`mobile_quiz.png`。
