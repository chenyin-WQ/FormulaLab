---
name: formula-lab-iterative-craft
description: >-
  Formula Lab 多轮迭代开发与 Codex 额度分级规范（v6.0，沉淀自 v1–v138 实战）。在规划新一轮迭代、拆分双 Worker 并发波次、分配 Codex 思考强度（high/medium/low）、编写实施规范、执行 96 套件回归验收推送或跨 5h 额度窗口无损接力时触发。Use when planning multi-wave Formula Lab iterations, isolating parallel Codex workers, enforcing visual/QA ship gates, keeping 0 B main-bundle delta, and handling 5h quota limits cleanly.
---

# Formula Lab 多轮迭代 9 条原则（v6.0 实战完整版）

本规范沉淀自 Formula Lab **`v1`–`v138`** 全程连续交付实战（截至 `v138`：**81 个独立工程子实验室入口、96/96 全量并发 QA 套件、主离线包连续 38 波 `0 B` 增量稳定在 `4,491,427` B**）。

- 配套技术手册：[references/v6-pipeline-and-gates.md](./references/v6-pipeline-and-gates.md)（8 行 3D 黄金 API、三大独立子实验室防坑母版、PowerShell 5.1 命令模板、跨 5h 额度无损接力与实测 Token ROI 基准）
- 关联专题 Skill：`fsae-video-series-studio`（B 站系列视频合集与 SVG 蓝图）、`fsae-3d-instrument-modeler`（WebGL2 参数化 3D 机械建模）、`fsae-metrology-instrument-animator`（量具读数动画与公差选型）

---

## 9 条核心原则

### 1. 高质有用（以“30 秒看懂 + 3 分钟能用”为唯一标尺）
- **问题驱动，不做装饰**：每项新增功能、图谱或影院先回答“解决哪个新手/低年级工程师真实痛点”，不堆砌纯文字百科。
- **四件套闭环**：每个交互动画阶段尽量打通 **「动画机理图 + 红/蓝/绿三色精讲（规则红线 / 工程逻辑 / 大白话）+ 已核验原视频 + 原书/计算器/独立工坊直达」**。
- **信息减法**：同系列视频统一收口聚合；规则卡片中“已用图解释”的条目打标并默认折叠，提供单卡与「全部展开 / 全部折叠」控制，避免信息墙压迫。

### 2. 美观统一（设计语言锁死，视觉必须人眼过审）
- **双视觉母版锁死**：
  - 百科 / 图谱 / 工具页：沿用“图纸暖纸 / 碳纤夜墨 × 赛红朱砂 / 风洞靛青”四套 AA+（`>= 4.5:1`）配色与蓝图网格，SVG 统一 `viewBox="0 0 920 440"` 及红/蓝/绿三语义色。
  - 5 幕暗场 CAD 影院：统一 `#060b14 → #0e1d33` 三灯箱光锥、顶部 5 步导航、右置圆形仪表盘、底部 5 段胶囊条与 `ArrowLeft / ArrowRight / Space / Escape` 键盘控制。
- **可读性与移动端红线**：所有 SVG 中文标签描边防遮挡、**零重叠**；移动端 `390px` 零横向溢出；`html[data-motion="reduced"]` 下静止即清晰终态并禁用自动演示。
- **视觉必审**：每波完成后将全部 QA 截图复制至审阅目录，**逐张人工打开目检**（12 图版图谱至少 3 张：暖纸/夜墨/`390px`；5 幕影院全部 **6 张**：5 幕 1440px + `390px`），发现压线、裁切、空洞或溢出必须修复重拍后再交付。

### 3. 不浪费额度（思考强度分级 + 脏活前置 + 双 Worker 并发）
- **思考强度分级表**：

| 强度档位 | 适用任务 | 典型场景 |
|---|---|---|
| **`high`（高）** | 搭新架构、抽公共引擎、复杂力学/控制建模、写可复用 Skill、高风险边界逻辑 | 5 幕暗场 CAD 影院核心（W1）、多专题引擎重构、Skill 提炼、复杂几何/求解协议 |
| **`medium`（中）** | 按成熟母版批产新图谱/新工具/新子实验室、接线与 QA 脚本、定向补全与局部精修 | 12 图版双基准图谱（W1×`medium`）、接线与 QA（W2×`medium`）、术语/清单/模拟器、3D 机床批产 |
| **`low`（低）/ 本地直做** | 文案润色、`README.md` / `badcases.md`、Skill 打包、构建、全量 QA、截图目检与 Git 推送 | `scripts/build.py`、`qa/run_all.py`、截图复核、`git commit/push`（`0` Codex tokens） |

- **数据预处理前置**：抓 B 站短链、核对 `videos.js` / `toc.js` / `articles.js` 合法索引、验证规则条号（如 `T4.4` / `T4.5` / `T9.3.1`）等脏活先由本地完成，把精确契约写进 Spec 再交给 Codex 编码，**不浪费额度在试错与全仓 grep 上**。
- **双 Worker 文件隔离并发**：每波拆为 **W1（纯新建 `frontend/<id>/*`）** 与 **W2（仅改 `scripts/build.py`、`frontend/labs/catalog.js`、`qa/labs88.py`、`qa/run_all.py` 并新建 `qa/<id>.py`）**，零文件写冲突，**单波耗时减半、额度利用率最大化**。

### 4. 真实核验与诚实底线（绝不杜撰，保护资产）
- 视频 BV、标题、UP 主、时长、规则条款与外部网站均须实时核验后入库；绝不编造 BV、补造剧集或伪造未听写的原声逐字稿。
- 所有教学图谱与仿真模型均在页脚/抽屉保留诚实声明：仅作教学原理示意与工程初筛，尺寸、材料等效、安全回路与验收要求以当季官方规则书及实车台架测试为准。
- 受保护资产（`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`、`calculators/core/tools.js`）维持 SHA-256 锁定，严禁擅改。
- **安全与离线底线**：独立页禁用 `fetch(`、`import`、`export`、`eval`、`new Function`；JS 内严禁硬编码字面量 `'方程式工坊.html'`；严禁向 `innerHTML` 拼入未转义文本；浏览器零外网请求。

### 5. 单波次单主线（小步快跑，绝不贪多塞爆）
- 每波严格聚焦 **1 个完整独立主题**（目标 5–12 分钟内编码+验收+推送闭环），严禁将“新影院 + 首页改版 + 全站重构”捆绑在同一波，杜绝上下文漂移与半成品堆积。

### 6. 先抽“母版”再扩“内容”（架构先行，越往后越省）
- 预计复用 2 次以上的能力一律先抽成母版；截至 `v138` 已沉淀 **3 套成熟零主包增量独立子实验室母版**（详见 [references/v6-pipeline-and-gates.md](./references/v6-pipeline-and-gates.md)）：
  1. **5 幕暗场 CAD 影院母版**（含移动端 `#model` 防回流锁）
  2. **12 图版双基准蓝图图谱母版**（含 `getScreenCTM()` 真实变换坐标防重叠检测）
  3. **交互工作台 / 词典 / 检查清单 / 模拟器母版**（含 `localStorage` 持久化、双确认重置、A4 打印、JSON 导出）

### 7. 机器 QA + 人工目检双门禁（不绿不推，不绿不开下一波）
- **专项先跑，全量兜底**：每波先跑 `py scripts/build.py`（核对主包体积不变）→ `py qa/<suite>.py` → `py qa/labs88.py`（**同时校验第 93 行与第 121 行入口数**），全部截图人工目检通过后再跑总回归：
  - **推荐并发度**：`py qa/run_all.py --jobs 4`（避免 6 并发冷启动抢占 CPU 导致 `verify_1` 首屏 `rAF` 抖动，稳定守住 **`60.0 fps`**；主包加载套件 `layout39`、`wheel40`、`handoff41` 统一使用 `10000 ms` 冷启动超时，**零弱化断言**）。
- **核心硬指标**：`374+` 全路由无报错、八档视口 `320–1440px` 零溢出、四主题 AA+ 对比度、首屏 `60.0 fps`、顶部导航精确 **`7` 项**、WebP 精确 **`34` 张**、root/`site`/ZIP 字节一致、主离线包 `< 4.50 MB` 黄线、`exam-diagrams.js <= 26,000` B、浏览器零外网请求。
- **3D 机床专项门禁**：`py scripts/snap_machine.py --ids <id...> --out <dir> --prefix <tag>`（硬卡 `meshes >= 100`、`colors >= 100`、`fill 0.08–0.88`、`front_vs_iso > 20`、`act_vs_iso > 25`、`fault_px > 15`、`svg_clean` 零重叠）。

### 8. 额度熔断与跨 5h 窗口无损接力（收尾必留绿色主分支）
- 遇到 Codex 提示 `You've hit your usage limit... try again at <time>` 或用户要求暂停时，立即停止新波次：
  - **双 Worker 均已完成**：本地独立跑构建、QA、目检、更新文档并提交推送。
  - **半成品状态**：将未提交改动无损暂存至 `work\vXXX_stash\`（拷贝新增目录/脚本并导出 `git diff --output=work\vXXX_stash\tracked.patch`），随即还原工作区至上一个绿色 `main`，确保 `方程式工坊.html` 任何时刻打开都是完整成品。
  - **连续窗口接力**：在自动推进模式下设置一次性定时器于 **`reset + 2 min`** 唤醒继续；遇 `github.com:443` 瞬时网络超时不阻断当前波次推进（本地逐波保持绿点提交，恢复后或走系统代理 `127.0.0.1:7897` 一次性同步推送）。

### 9. Token 物超所值铁律（目标：3D `~7.5K/台`、图谱 `~57K/套`、影院 `~110K/套`）
- **职责硬切分（Codex 零 Playwright 空转）**：Codex **只写代码，绝不在沙箱里探测 Python/Playwright/Chrome、绝不运行 `build.py` 或 `qa/`**；一切构建、测试、截图目检与微小瑕疵精修由主控在外部执行。
- **单文件防爆锁死**：主离线包 `方程式工坊.html` 警戒黄线 **`4.50 MB`**、硬上限 **`4.85 MB`**，自 `v101` 起所有新专题一律走独立 `*.html` 子实验室，连续 38 波保持 **`4,491,427` B（`0 B` 增量，余量 `8,573` B）**。
- **Windows PowerShell 5.1 纪律**：命令分隔用 `;` 并检查 `$LASTEXITCODE`（禁用 bash `&&`/`||`）；Python 一律用 `py`（不用裸 `python`）；`codex exec` 一律经 UTF-8 管道并加 `--ephemeral -s workspace-write`。
- **1 波 1 绿点 + 及时预置 Spec**：上一波跑全量 QA 或目检期间顺手在 `work/` 预置下一波 `vXXX_spec_w1/w2.txt`，做到零空窗衔接，每波绿点立即提交，绝不堆积跨十余版本的脏工作树。

---

## 5 道原则保证硬锁

| 硬锁 | 核心机制 | 验收判据（`v138` 实测基线） |
|---|---|---|
| **① 防 Token 浪费锁** | 主控预置脚手架/Spec + 双 Worker 文件隔离 + Codex 零 Playwright `--ephemeral` | 3D 机床 `~7.5K/台`；12 图版图谱 `~56–64K/套`；工具/词典 `~57–60K/套`；5 幕影院 `~106–134K/套` |
| **② 质量不下滑锁** | 三大成熟母版 + `getScreenCTM()` 零重叠 + 移动端防回流锁 + 人工逐张目检 | `svg_clean` 零重叠、四主题 AA+、`390px` 零溢出、首屏 `60.0 fps` |
| **③ 资产真实性锁** | 实时核验 BV/规则 + 受保护 5 路径 SHA-256 锁定 + 诚实声明 + 零外网 | 浏览器零外网请求；无字面量 `'方程式工坊.html'`；无未转义 `innerHTML` |
| **④ 体积防爆锁** | 独立 `*.html` 子实验室 + `0 B` 主包增量 + root/`site`/ZIP 字节一致 | **`方程式工坊.html = 4,491,427` B**（`< 4.50 MB` 黄线）；`exam-diagrams.js = 25,142` B（`≤ 26,000` B） |
| **⑤ 绿点熔断锁** | 1 波 1 绿点 + `work\vXXX_stash\` 无损止损 + 跨 5h 窗口接力 | **`py qa/run_all.py --jobs 4` → 96/96 PASS**，**81 入口**绿点随时可停 |

---

## 执行清单

### 开波前（Pre-Wave）
1. 明确本波**唯一主线**、所属母版（影院 / 12 图版图谱 / 工具工作台）与目标入口分组（`catalog.js` & `qa/labs88.py`）。
2. 本地预核验所有规则号、BV、原书索引；按分级表选定 `W1`（`high`/`medium`）+ `W2`（`medium`），在两份 Spec 中显式写明“禁止运行 Python/Playwright/qa、禁止修改受保护文件、禁止嵌入字面量 `'方程式工坊.html'`”。
3. 影院必写**移动端 CSS 防回流锁**；双基准图谱必写 **`getScreenCTM()` 重叠校验**。

### 收尾前（Post-Wave Ship Gate）
1. 确认双 Worker 退出状态与 `work/vXXX_w*.log` 无额度上限告警（触发则执行原则 8）。
2. 依次运行：`py scripts/build.py`（确认 `4,491,427` B）→ `py qa/<suite>.py` → `py qa/labs88.py`。
3. 将全部 QA 截图复制至审阅目录并逐张用图像查看工具目检，生成 `vXXX_<id>_showcase.md`。
4. 运行 `py qa/run_all.py --jobs 4` 确认退出码 `0`、`ALL SUITES PASSED` 与 `60.0 fps`。
5. 更新 `README.md` 与 `qa/badcases.md`，清理当波 `work/vXXX_*` 临时文件，若 `首页预览.png` 脏了则 `git checkout -- '首页预览.png'`，核对 `git diff --check` 后提交并推送 `origin/main`。
