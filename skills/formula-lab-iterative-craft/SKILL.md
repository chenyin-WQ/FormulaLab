---
name: formula-lab-iterative-craft
description: >-
  Formula Lab 多轮迭代开发与 Codex 额度分级规范。在规划新一轮迭代、拆分波次、分配 Codex 思考强度（high/medium/low）、编写实施规范、执行验收推送或遇到额度熔断时触发。Use when planning multi-wave Formula Lab iterations, allocating Codex reasoning effort, enforcing visual/QA ship gates, and handling quota limits cleanly.
---

# Formula Lab 多轮迭代 9 条原则

本规范沉淀自 Formula Lab `v1`–`v14` 实战，目标是在有限算力与额度下持续交付**高质、美观、真实、零半成品**的工程学习平台。若涉及具体 B 站系列视频合集与 SVG 蓝图字段，配合 `fsae-video-series-studio` 技能使用。

## 9 条核心原则

### 1. 高质有用（以“30 秒看懂 + 3 分钟能用”为唯一标尺）
- **问题驱动，不做装饰**：每项新增功能或图解先回答“解决哪个新手/工程师真实痛点”，不堆砌纯文字百科。
- **四件套闭环**：每个交互动画阶段尽量打通 **「动画机理图 + 红/蓝/绿三色精讲（规则红线 / 工程逻辑 / 大白话）+ 已核验原视频 + 原书/计算器直达」**。
- **信息减法**：同系列视频统一收口聚合，支持按“设计阶段 / 原合集”双视图切换，不在多个页面重复铺开同类入口。

### 2. 美观统一（设计语言锁死，视觉必须人眼过审）
- **母版统一**：严格沿用“图纸暖纸 / 碳纤夜墨 × 赛红朱砂 / 风洞靛青”四套 AA+ 配色与蓝图网格，SVG 统一 `viewBox="0 0 920 440"` 及红/蓝/绿三语义色，杜绝新页面画风突变。
- **可读性红线**：所有 SVG 中文标签描边防遮挡、**零重叠**；移动端 `390px` 零横向溢出且可读全图；`html[data-motion="reduced"]` 下静止即清晰终态并禁用自动演示。
- **视觉必审**：每波完成后逐张打开新功能桌面端与 `390px` 移动端截图复核，发现挤字、压线或首屏过高必须修复后再交付。

### 3. 不浪费额度（算力分级 + 脏活前置）
- **思考强度分级表**：

| 强度档位 | 适用任务 | 典型场景 |
|---|---|---|
| **`high`（高）** | 搭架构、抽公共引擎、定复杂数据协议、写可复用 Skill、跨多模块重构、高风险边界逻辑 | 抽离多专题引擎、制定离线/CLI 共用规则、打磨 Skill、整车系统联动图谱 |
| **`medium`（中）** | 按成熟母版扩充新专题、绘制新系统 6–8 阶段交互 SVG、补同款交互工况、同步搜索/导入规则与 QA | 悬架 / 电车 / 制动专题扩展、常规 UI 与图纸迭代 |
| **`low`（低）/ 本地直做** | 文案润色、README / 验收日志更新、Git 提交推送、运行本地脚本与 QA | `scripts/import_video.py` 抓数据、独立跑 `qa/verify.py`、截图核验与 `git push` |

- **数据预处理前置**：抓 B 站短链、`ugc_season` 合集、核对 `videos.js` / `toc.js` / `articles.js` 合法索引等脏活，先由本地脚本跑完并把精确 JSON 写进 Spec，再交给 Codex 编码，**不浪费额度在爬虫试错上**。

### 4. 真实核验与诚实底线（绝不杜撰，保护资产）
- 视频 BV、标题、UP 主、时长及外部网站均须实时核验后入库；发现标题差异或缺失集数如实标注，绝不编造 BV、补造剧集或伪造未听写的原声逐字稿。
- 页内明确标注：“图解依据公开标题、合集结构、FSCC / FS Rules 与原书提炼，未逐帧听写原视频音频；尺寸与验收要求以当季官方规则为准。”
- 受保护资产（`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`）维持 SHA-256 锁定，严禁擅改。

### 5. 单波次单主线（小步快跑，绝不贪多塞爆）
- 每轮迭代严格聚焦 **1 个核心主线**（目标 8–15 分钟可完成并验收），不将“新专题 + 首页改版 + 全站重构”捆绑在同一波，降低上下文漂移与半成品风险。

### 6. 先抽“母版”再扩“内容”（架构先行，越往后越省）
- 预计复用 2 次以上的能力（如专题页布局、SVG 蓝图骨架、导入分类规则、进度持久化），首轮用 `high` 抽成配置驱动母版；后续扩充只需填数据与专属 SVG，视觉自动一致、代码零重复。

### 7. 机器 QA + 人工目检双门禁（不绿不推，不绿不开下一波）
- **机器门禁**：独立执行 `python scripts/build.py` 与 `python qa/verify.py` 并确认退出码 `0`（全路由无报错、八档视口 `320–1440px` 零溢出、四主题 AA+ 对比度、风洞 `60.0 fps`、顶部导航精确 `6` 项、WebP 精确 `34` 张、离线 HTML `< 4.4 MB`、浏览器零外网请求、受保护文件 SHA-256 不变）。
- **视觉门禁**：人工打开新截图检查清晰度、对比度、排版与移动端表现。两道门禁全过才更新 `README.md`、`qa/badcases.md` 并推送 GitHub。

### 8. 额度熔断与无损止损（收尾必留绿色主分支）
- 一旦 Codex 触发额度或速率上限，立刻停止启动新波次：
  - 若当波已完成编码：在本地独立跑构建、QA 与视觉验收；全部通过则更新文档、提交并推送。
  - 若当波处于半成品状态或 QA 未通过：立即保存补丁或回退至上一绿点，确保 `main` 分支与离线 HTML **任何时刻打开都是完整可用的成品**。

### 9. Token 物超所值铁律（v3 极速流水线：目标 ~5K–8K/台）
- **插件化隔离 + 预置完整元数据与 2D 蓝图**：新增机床一律写成独立小文件 `frontend/components/machines/<id>.js`（载入位于 `instruments.js` 之后）。由主控零 Codex Token 预置 **100% 已核验元数据（`instruments.push`）+ 完整动画 2D 蓝图（`machine2DRegistry`）** 至 `scripts/scaffolds/`，Codex 只填 `machine3DRegistry` 的 `// TODO`，**严禁读取任何 `> 30 KB` 单体文件**。
- **超装配 + 声明式编译器 + 预制件**：3D 优先调用 `ctx.cad`（`bed`/`tTable`/`vise`/`guard`/`sparks`/`arrow`）、`ctx.prefab`（`handwheel`/`buttonBox`/`cncPanel`/`hydraulicCyl`/`bellows`/`clamp`/`footPedal`）与 `ctx.emit(g, rows)`，既大幅抬高工业质感又将输出代码再砍 60%。
- **3合1 批量 + `--ephemeral --effort low` + 文本门禁（Codex 零读图）**：模板化 3D 扩充一律用 `run_codex.py --effort low`（内建 `--ephemeral` 跳过会话落盘）配合 `< 2.6 KB` 极简 Spec，限定 `2–3` 轮跑通 `python scripts/snap_machine.py`（自动校验体积、WebGL2、填充率、居中 `bbox`、动作差、故障差、2D SVG 零越界与**零文本重叠**、4 主题 AA+、搜索、390px 溢出）。Codex **不读 PNG**；主控在外部逐张目检 `1200×640` 五视图联系表并做零 Token 精修兜底 + 全量 `qa/verify.py`，确保**省 Token 且质量不掉反升**。
- **先核真机再建模**：新机床开工前由主控在 Spec 中定死核心朝向、关键坐标与故障对照，`--effort high` 仅用于底层引擎、着色器重构或复杂机械纠偏。

---

## 执行清单

### 开波前（Pre-Wave）
1. 明确本波**唯一主线**与它解决的具体学习/工程痛点。
2. 本地预核验所有外部链接、BV、合集剧集与原书/精读/计算器索引，写入 `CODEX_VXX_*.md`。
3. 按分级表选定 Codex 强度（`high` / `medium`），在规范中显式写明禁止修改的 SHA-256 保护文件与 QA 验收项。

### 收尾前（Post-Wave Ship Gate）
1. 确认 Codex 退出状态（若遇额度上限立即启用原则 8）。
2. 本地独立运行 `python scripts/build.py` 和 `python qa/verify.py`，确保退出码 `0`。
3. 使用图像查看工具逐张目检本波核心桌面端与 `390px` 移动端截图。
4. 更新 `README.md` 与 `qa/badcases.md`，核对 `git status --short` 与 `git diff --check`，提交并推送 `origin/main`。
