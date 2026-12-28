---
name: formula-lab-iterative-craft
description: >-
  Formula Lab 多轮迭代开发与 Codex 额度分级规范（v5.0）。在规划新一轮迭代、拆分波次、分配 Codex 思考强度（high/medium/low）、编写实施规范、执行验收推送或遇到额度熔断时触发。Use when planning multi-wave Formula Lab iterations, allocating Codex reasoning effort, enforcing visual/QA ship gates, and handling quota limits cleanly.
---

# Formula Lab 多轮迭代 9 条原则（v5.0 完整版）

本规范沉淀自 Formula Lab `v1`–`v50` 实战，目标是在有限算力与额度下持续交付**高质、美观、真实、零半成品**的工程学习平台。

- 配套技术手册：[references/v5-pipeline-and-gates.md](./references/v5-pipeline-and-gates.md)（8 行 3D 黄金 API 样本、命令模板、独立子实验室与体积防爆协议、实测 Token ROI 基准）
- 关联专题 Skill：`fsae-video-series-studio`（B 站系列视频合集与 SVG 蓝图）、`fsae-3d-instrument-modeler`（WebGL2 参数化 3D 机械建模）、`fsae-metrology-instrument-animator`（量具读数动画与公差选型）

## 9 条核心原则

### 1. 高质有用（以“30 秒看懂 + 3 分钟能用”为唯一标尺）
- **问题驱动，不做装饰**：每项新增功能或图解先回答“解决哪个新手/工程师真实痛点”，不堆砌纯文字百科。
- **四件套闭环**：每个交互动画阶段尽量打通 **「动画机理图 + 红/蓝/绿三色精讲（规则红线 / 工程逻辑 / 大白话）+ 已核验原视频 + 原书/计算器直达」**。
- **信息减法**：同系列视频统一收口聚合，支持按“设计阶段 / 原合集”双视图切换，不在多个页面重复铺开同类入口。

### 2. 美观统一（设计语言锁死，视觉必须人眼过审）
- **母版统一**：严格沿用“图纸暖纸 / 碳纤夜墨 × 赛红朱砂 / 风洞靛青”四套 AA+ 配色与蓝图网格，SVG 统一 `viewBox="0 0 920 440"` 及红/蓝/绿三语义色，杜绝新页面画风突变；独立工程子实验室统一复用 `frontend/layout/layout.html` 共享 `/*THEME*/`、`.lab-bar` 与 `frontend/lab-shared.js`。
- **可读性红线**：所有 SVG 中文标签描边防遮挡、**零重叠**；移动端 `390px` 零横向溢出且可读全图；`html[data-motion="reduced"]` 下静止即清晰终态并禁用自动演示。
- **视觉必审**：每波完成后逐张打开新功能桌面端与 `390px` 移动端截图复核，发现挤字、压线或首屏过高必须修复后再交付。

### 3. 不浪费额度（算力分级 + 脏活前置）
- **思考强度分级表**：

| 强度档位 | 适用任务 | 典型场景 |
|---|---|---|
| **`high`（高）** | 搭架构、抽公共引擎、定复杂数据协议、写可复用 Skill、跨多模块重构、高风险边界逻辑 | 抽离多专题引擎、制定离线/CLI 共用规则、打磨 Skill、整车系统联动图谱 |
| **`medium`（中）** | 按成熟母版扩充新专题/新子实验室、绘制新系统交互 SVG 或 3D 机床、补同款工况、同步搜索与 QA | 悬架 / 电车 / 制动专题扩展、3D 机床批产、独立子实验室搭建、常规 UI 与图纸迭代 |
| **`low`（低）/ 本地直做** | 文案润色、README / 验收日志更新、Skill 打包、Git 提交推送、运行本地脚本与 QA | `scripts/import_video.py` 抓数据、独立跑 `qa/run_all.py`、截图核验与 `git push` |

- **数据预处理前置**：抓 B 站短链、`ugc_season` 合集、核对 `videos.js` / `toc.js` / `articles.js` 合法索引等脏活，先由本地脚本跑完并把精确 JSON 写进 Spec，再交给 Codex 编码，**不浪费额度在爬虫试错上**。

### 4. 真实核验与诚实底线（绝不杜撰，保护资产）
- 视频 BV、标题、UP 主、时长及外部网站均须实时核验后入库；发现标题差异或缺失集数如实标注，绝不编造 BV、补造剧集或伪造未听写的原声逐字稿。
- 页内明确标注：“图解依据公开标题、合集结构、FSCC / FS Rules 与原书提炼，未逐帧听写原视频音频；尺寸与验收要求以当季官方规则为准。”
- 受保护资产（`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`、`calculators/core/tools.js`）维持 SHA-256 锁定，严禁擅改。

### 5. 单波次单主线（小步快跑，绝不贪多塞爆）
- 每轮迭代严格聚焦 **1 个核心主线**（目标 8–15 分钟可完成并验收），不将“新专题 + 首页改版 + 全站重构”捆绑在同一波，降低上下文漂移与半成品风险。

### 6. 先抽“母版”再扩“内容”（架构先行，越往后越省）
- 预计复用 2 次以上的能力（如专题页布局、SVG 蓝图骨架、3D RealView 预制件、子实验室共享底座、导入分类规则、进度持久化），首轮用 `high` 抽成配置驱动母版；后续扩充只需填数据与专属逻辑，视觉自动一致、代码零重复。

### 7. 机器 QA + 人工目检双门禁（不绿不推，不绿不开下一波）
- **统一总回归门禁**：独立执行 `python qa/run_all.py`（一键串联 `scripts/build.py` + `qa/verify.py` + `layout39 / wheel40 / handoff41 / suspension45 / roll46 / review47 / partflow50` 全部 7 大子实验室专项测试），确认退出码 `0`。
  - 核心指标：全路由（`374+`）无报错、八档视口 `320–1440px` 零溢出、四主题 AA+ 对比度、风洞 `60.0 fps`、顶部导航精确 **`7` 项**、WebP 精确 **`34` 张**、离线单文件 `方程式工坊.html` 警戒黄线 **`< 4.50 MB`** / 硬上限 **`< 4.85 MB`**、浏览器零外网请求、受保护文件 SHA-256 不变。
- **3D 机床专项门禁**：`python scripts/snap_machine.py --ids <id...> --out <dir> --prefix <tag>`（硬卡 `meshes >= 100`、`colors >= 100`、`fill 0.08–0.88`、`bbox` 居中、`front_vs_iso > 20`、`act_vs_iso > 25`、`fault_px > 15`、`svg_clean` 零重叠、4 主题 AA+、`390px` 零溢出）。
- **视觉门禁**：人工逐张打开新截图（含五视图联系表与 `390px` 移动端）复核清晰度、对比度与排版。两道门禁全过才更新 `README.md`、`qa/badcases.md` 并推送 GitHub。

### 8. 额度熔断与无损止损（收尾必留绿色主分支）
- 一旦 Codex 触发额度或速率上限，立刻停止启动新波次：
  - 若当波已完成编码：在本地独立跑 `qa/run_all.py` 与视觉验收；全部通过则更新文档、提交并推送。
  - 若当波处于半成品状态或 QA 未通过：立即保存补丁或回退至上一绿点，确保 `main` 分支与离线 HTML **任何时刻打开都是完整可用的成品**。

### 9. Token 物超所值铁律（v5 极省 Token 零返工规范：目标 ~5K–8K/台）
- **职责硬切分（Codex 零 Playwright 空转）**：Codex **只写核心代码、绝不在沙箱里找 Python/Playwright 或跑全量 `qa/`**；所有构建、`snap_machine.py`、`qa/run_all.py`、五视图联系表目检与微小瑕疵精修均由主控在外部执行，杜绝沙箱探测空转与双倍 QA 浪费。
- **零读文件拆分 + 8 行防错黄金样本**：新增 3D 机床拆为 `<id>.meta2d.js`（主控预置并经 Chrome 实测）与 `<id>.3d.js`（Codex 纯新建零读入）。Spec 必附黄金 API 样本（见 [references/v5-pipeline-and-gates.md](./references/v5-pipeline-and-gates.md)）：**严禁写 `g.pos`/`g.rot`/`g.y`**，一律用 `g.matrix = ctx.pose(x,y,z,rxDeg,ryDeg,rzDeg)`（**全角度制**）；`focus(s, parts, actions)` 传组对象；`model.detail.parts` 传数字索引数组。
- **RealView 底座 + 高质量硬门禁**：引擎内建 **`2048×2048` 地面投影 + CAD 地板网格 + 铸铁橘皮微法线 + 三灯箱拉丝钢 + 倒角棱边反光 + 菲涅尔玻璃 + X-Ray 透视解剖 / 悬停拾取微高光 / 平滑视角过渡**，配合 `snap_machine.py` 的 **`meshes >= 100 / colors >= 100`** 硬卡口确保“省 Token 不降质”。
- **单文件防爆预案**：主离线包 `方程式工坊.html` 警戒黄线 `4.50 MB`、硬上限 `4.85 MB`（`v50` 当前 `4,435,240` B）；后续大题库或大型新工具一律走独立 `*.html` 子实验室，必要时将 `exam-data.js` 拆出至独立 `exam.html`。
- **统一总入口 + 1 波 1 绿点**：每波收尾必跑 `python qa/run_all.py` 退出码 `0` 后立即提交推送，严禁跨十余版本堆积脏工作树。

#### 5 道原则保证硬锁

| 硬锁 | 核心机制 | 验收判据 |
|---|---|---|
| **① 防 Token 浪费锁** | 主控预置脚手架 + Codex 零 Playwright / 零全仓 grep + `--ephemeral` 分级思考 | 3D 机床 `~5K–8K` tokens/台；独立子实验室 `~50K–60K` |
| **② 质量不下滑锁** | RealView 2048 阴影 + X-Ray 透视解剖 + `snap_machine.py` + 人眼五视图复核 | `meshes >= 100`、`colors >= 100`、`svg_clean` 零重叠、4 主题 AA+ |
| **③ 资产真实性锁** | 实时核验 BV/规则 + 受保护文件 SHA-256 锁定 + 诚实性声明 | 浏览器零外网请求；受保护 5 项路径零改动 |
| **④ 体积防爆锁** | 主离线包双线预警 + 独立 `*.html` 子实验室 + `lab-shared.js` + `fl_lab_relay_v1` | 主文件 `< 4.50 MB` 黄线 / `< 4.85 MB` 红线 |
| **⑤ 绿点熔断锁** | 1 波 1 绿点 + 遇额度熔断立即止损或回退 | `python qa/run_all.py` 退出码 `0` 方可 `git push` |

---

## 执行清单

### 开波前（Pre-Wave）
1. 明确本波**唯一主线**与它解决的具体学习/工程痛点。
2. 本地预核验所有外部链接、BV、合集剧集与原书/精读/计算器索引；涉及 3D 机床时先由主控写完 `<id>.meta2d.js`，并附上 `references/v5-pipeline-and-gates.md` 中的 8 行黄金 API 样本。
3. 按分级表选定 Codex 强度（`high` / `medium`），在规范中显式写明“禁止运行 Playwright/qa、禁止修改受保护 SHA-256 文件”。

### 收尾前（Post-Wave Ship Gate）
1. 确认 Codex 退出状态（若遇额度上限立即启用原则 8）。
2. 若涉及 3D 机床或 2D 图纸，先跑 `python scripts/snap_machine.py --ids <id...> --out work/<tag> --prefix <tag>`；再本地独立运行 `python qa/run_all.py` 确保退出码 `0`。
3. 使用图像查看工具逐张目检五视图联系表与本波桌面端 / `390px` 移动端截图。
4. 更新 `README.md` 与 `qa/badcases.md`，核对 `git status --short` 与 `git diff --check`，提交并推送 `origin/main`。
