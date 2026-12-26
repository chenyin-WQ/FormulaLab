# Formula Lab v22 — 新队员 7 天零基础入队通关路线图（`#onboarding`）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：新增紧凑优雅的 **`#onboarding`「新队员 7 天零基础入队通关路线图」**（从首页路线 01 与 `#series` 总览页直达，**绝不增加顶部 `<header><nav>` 数量**！），串联全部 8 大动画专题、8 个实时计算器与 13 篇新手精读，配 `localStorage['fl_onboarding']` 持久化每日打卡（`7 / 7 ROOKIE READY ✓`）。

## 硬性约束
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.4 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画。

## 7 天学习主线（每日含：当日目标 + 预计用时 + 3 个真实站内直达动作 + 大白话验收标准 + 打卡复选框）
- **Day 01 · 看懂比赛与造车优先级** → `#article/0`、`#article/1`、`#chapter/1`
- **Day 02 · 车架保护笼与 5 秒逃生** → `#series/chassis/1`、`#watch/50`、`#calc/1`
- **Day 03 · 轮胎抓地与载荷转移** → `#article/2`、`#series/suspension/1`、`#calc/0`
- **Day 04 · 双叉臂几何、摇臂与偏频** → `#series/suspension/3`、`#series/suspension/5`、`#calc/2`
- **Day 05 · 制动安全红线与轮边传动** → `#series/braking/2`、`#calc/3`、`#series/machining/3`
- **Day 06 · 尾翼回本与电车安全回路** → `#article/7`、`#series/aero/5`、`#series/ev/2`
- **Day 07 · 动力散热、车检通关与答辩思维** → `#series/powertrain/3`、`#library`（车检模拟器）、`#series/testing/5`

## QA 与验收
- `qa/verify.py`（`OUT = ROOT / "work/v22_preview"`）：`qaRoutes` 加入 `'onboarding'`，测试全部 7 天打卡持久化、刷新恢复、非阻塞重置、`Ctrl+K` 搜索 `"入队"` / `"7天"`、`390px` 零溢出；截图 `onboarding_desktop.png`、`mobile_onboarding.png`。
