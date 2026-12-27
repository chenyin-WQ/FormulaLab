# Formula Lab v27 — 机加工测量仪器与量具动画实验室（`#instruments`）+ 融合 GitHub 高星 Skill（`fsae-metrology-instrument-animator`）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> **已本地抓取好的 GitHub 高热度上游 Skill（只读参考，位于 `work/upstream_skills/`）**：
> - `archify_SKILL.md` — **`tt-a1i/archify`（114,412★）**：语义化交互架构/流程解释图设计
> - `diagram-design_SKILL.md` — **`cathrynlavery/diagram-design`（84,199★）**：去 AI 味、编辑级自包含 HTML/SVG 图表审美
> - `improve-animations_SKILL.md` & `choreograph_SKILL.md` — **`emilkowalski/skills`（68,436★）**：有目的的工程动效节奏、GPU 合成与缓动规范
> - `scientific-visualization_SKILL.md` — **`K-Dense-AI/scientific-agent-skills`（61,826★）**：诚实刻度、零误导精度与误差表达、无障碍配色
> - 完整元数据见 `work/upstream_skills/sources.json`。

---

## 一、硬性约束与禁区

1. **禁止修改 SHA-256 保护资产**：`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`。
2. **核心指标不变**：顶部 `<header><nav>` 精确保持 **`6` 项**（`#instruments` 作为机加工板块内的独立栏目/入口，激活时 `tab = 'machining'`）；`assets/` WebP 精确保持 **`34`** 张；离线单文件 **`方程式工坊.html < 4.4 MB`**（尽量控制在 `4.18 MB` 内）；浏览器**零外网 HTTP/HTTPS 请求**；八档视口（`320–1440px`）零横向溢出；四主题 AA+ 对比度；`60.0 fps` 风洞；`data-motion="reduced"` 冻结所有动画并直接呈现清晰刻度终态。
3. **工程诚实底线**：所有分辨率、示值误差 MPE、测力与参考温度（`20 °C`）注明为常见 ISO/GB 教学参考值（如 ISO 13385 / ISO 3611 / ISO 286 概念），车间正式验收须以量具校准证书与最新国标/国际标准为准。

---

## 二、交付物 A：沉淀可复用 Skill `fsae-metrology-instrument-animator`

在 `skills/fsae-metrology-instrument-animator/` 创建：
- `SKILL.md`（标准 YAML frontmatter：`name: fsae-metrology-instrument-animator`，清晰中英文触发 `description`）
- `references/metrology-animation-spec.md`

要求**实际阅读并提炼** `work/upstream_skills/` 中的核心原则（准确引用 `sources.json` 中的仓库名与真实 Star 数），结合机械计量规范，固化为一套可复用的**「仪器科普动画制作标准」**：
1. **仪器技术铭牌**：分度值/分辨力、典型示值误差（MPE）、适用公差带（`10:1` 法则）、测力要求与 `20 °C` 基准温度。
2. **真数学驱动的机械刻度动画**：滑块/角度变化实时驱动游标、微分筒、指针、测头位置——禁止虚假装饰循环；必须带放大读数窗与典型误差机理演示（余弦误差、摆动弦长误差、测力过大变形）。
3. **4 步车间 SOP + 红/蓝/绿三色精讲 + 报废/伤具避坑**（清擦对零 → 夹持/测力 → 精准读数/找拐点 → 保养归位）。
4. **编辑级动效与无障碍准则**：有目的缓动、仅变换 `transform`/`opacity`、`reduced-motion` 即时终态、零 SVG 文字碰撞、四主题 AA+。

---

## 三、交付物 B：独立互动栏目 `#instruments`（及 `#instruments/:id`）

新建模块化文件（在 `scripts/build.py` 的 `CSS_FILES` / `JS_FILES` 中注册）：
- `content/machining/instruments.js`：7 大仪器结构化数据 + 6 组 `10:1` 量具选型场景数据。
- `frontend/pages/instruments.js`：`renderInstrumentsPage(activeId)` + 7 个交互蓝图 SVG 渲染器（统一 `viewBox="0 0 920 420"`、描边防遮挡中文标签、零文字重叠）+ `mountInstrumentsLab(signal, reduced)`（在 `frontend/patches/motion.js` 挂接）。
- `frontend/styles/instruments.css`：延续图纸暖纸 / 碳纤夜墨 × 朱砂 / 靛青四主题编辑级风格。
- `frontend/app.js` 新增路由：`else if (key === 'instruments') { main.innerHTML = renderInstrumentsPage(num); tab = 'machining'; }`。

### 7 大交互动画测量仪器（每台均含：技术铭牌 + 真数学驱动 SVG 动画 + 4 步车间 SOP + 红/蓝/绿精讲 + 常见误差/伤具避坑 + 对应 `#machining/m-XX` 指南直达）

1. **`caliper` · 游标卡尺（分度值 `0.02 mm` · 50 分度）**
   - 交互滑块：`0.00–45.00 mm`（步长 `0.02 mm`），实时滑动副尺动爪；
   - **放大读数窗**高亮主尺整毫米刻度与精确对齐的那一条游标 `0.02 mm` 刻线；
   - 实时公式拆解：`主尺整毫米 + 对齐格数 × 0.02 mm = 最终读数`；
   - 标注 4 个测量部位（外径爪 / 内径爪 / 深度尺 / 台阶面）。
2. **`micrometer` · 外径千分尺（分度值 `0.01 mm` · `0–25 mm`）**
   - 交互滑块：`0.00–25.00 mm`（步长 `0.01 mm`），联动测微螺杆开合、固定套筒 `0.5 mm` 半毫米刻线、微分筒 `50` 等分刻度平移；
   - 醒目展示 **棘轮测力装置（咔哒三声停手 · 约 `5–10 N` 恒定测力）** 动效提示；
   - 实时公式拆解：`整毫米 + 0.5 mm 半格 + 微分筒读数 × 0.01 mm = 最终读数`。
3. **`dial-indicator` · 百分表 / 杠杆百分表（分度值 `0.01 mm` · 跳动 TIR）**
   - 交互 **3 模式切换**：`正常端面跳动 TIR 0.03 mm` / `偏摆超差 TIR 0.14 mm` / `测杆倾斜 30° 余弦误差`；
   - 简化轮毂/制动盘旋转 + 活表盘指针与转数小针联动 + `TIR = Max − Min` 读数卡 + 余弦误差公式 `真实值 = 读数 × cos θ`（并提示杠杆表倾斜角修正）。
4. **`bore-gauge` · 内径百分表 / 缸径规（分度值 `0.01 mm` · 轴承孔 `H7`）**
   - 剖视 FSAE 立柱轴承孔（示例 **`Ø42 H7: 0 ~ +0.025 mm`**），配交互 **摆动倾角滑块（`-12° ~ +12°`）**；
   - 实时演示倾斜时测得的是更长对角弦长、唯有摆过 `0°` 垂直面才命中**指针回转拐点（最小读数 = 真实孔径）**！
5. **`height-gauge` · 高度尺 + 大理石检验平台（`0.01–0.02 mm` · `00 级` 平台）**
   - 交互 **3 步基准操作**：`01 擦净平台归零` → `02 V 型块架稳基准` → `03 测孔心/台阶高差`；
   - 动态展示划针/测头沿立柱升降，强调平台基准面清洁与防划伤。
6. **`go-nogo` · 光面塞规 & 螺纹通止规（`Go / No-Go`）**
   - 交互 **3 模式判别**：`合格（通端顺滑通过、止端止于入口）` / `偏小（通端卡住需铰修）` / `偏大报废（止端进入超差）`；
   - 动画插入过程 + 即时 `PASS / REWORK / SCRAP` 判定徽章，强调严禁强行砸入。
7. **`cmm` · 三坐标测量机 CMM（`0.001–0.003 mm` · GD&T 位置度）**
   - 交互 **3 步采点序列**：`01 采点拟合基准面 A` → `02 采点拟合主轴承轴线 B` → `03 扫描卡钳孔位置度 Ø0.05 | A | B`；
   - 动态红宝石测球路径 + 实时公差带圆框，直观解释**为什么游标卡尺测不出位置度与同轴度**。

### 附加工具：`10:1 量具选型决策器（Gauge Maker's Rule）`
- 在 `#instruments` 内提供 6 个 FSAE 典型公差场景按钮（`±0.5 mm 焊接下料` / `±0.1 mm 常规铣削` / `±0.02 mm 精密轴肩` / `Ø42 H7 轴承孔 (+0.025)` / `盘面跳动 ≤0.05` / `位置度 Ø0.03 | A | B`）；
- 点击后实时标出：**推荐量具（满足 `分辨力 ≤ 总公差/10`）**、**不适用/高风险量具及原因（例如为何 `0.02 mm` 游标卡尺不能验 `H7` 轴承孔！）**，并一键跳转该仪器动画。

---

## 四、全站互链与搜索

1. **`#machining`（`frontend/pages/machining.js`）**：顶部新增清晰双栏导航条（`机加工艺指南 · 15 篇` | `测量仪器与量具动画实验室 · 7 大仪器 → #instruments`），并在 `m-06`、`m-07`、`m-14` 详情页增加直达 `#instruments` 对应仪器的按钮。
2. **`#series/machining`（`content/videos/explainers.js` 或 `frontend/pages/series.js`）**：在 Stage 03（公差图纸）与 Stage 06（质检闭环）补链 `#instruments`。
3. **`#home`（`frontend/pages/home.js`）**：不改动 `.home-picks .video-card` 与顶部导航，可在合适位置轻巧补一条 `#instruments` 入口。
4. **`Ctrl+K` 搜索（`frontend/components/ui.js`）**：索引 `#instruments` 及全部 7 大仪器关键词（`游标卡尺`、`千分尺`、`棘轮测力`、`百分表`、`杠杆表`、`跳动`、`余弦误差`、`内径百分表`、`缸径规`、`拐点`、`高度尺`、`大理石平台`、`通止规`、`塞规`、`三坐标`、`CMM`、`10:1`、`量具`）。

---

## 五、构建、QA 校验与记录

1. 运行 `python scripts/build.py`（确保离线单文件 `< 4.4 MB`、精确 `34` 张 WebP、顶部精确 `6` 项导航）。
2. 更新 `qa/verify.py`（`OUT = ROOT / "work/v27_preview"`）：
   - `qaRoutes` 加入 `'instruments'` 与 7 个 `'instruments/<id>'`；
   - 新增 `check_v27_instruments(page, go, snap)`：
     - 验证 7 个仪器标签与 `10:1` 选型器完整渲染、零 `undefined`；
     - 拖动/修改 `caliper` 滑块，断言读数公式实时精确更新（`0.02 mm` 步长）；
     - 拖动/修改 `micrometer` 滑块，断言套筒半格与微分筒读数联动；
     - 验证 `dial-indicator` 3 模式、`bore-gauge` 摆角滑块（`-12°` vs `0°` 最小读数拐点）、`height-gauge` 3 步、`go-nogo` 3 模式、`cmm` 3 步及 `10:1` 选型点击；
     - 验证 `Ctrl+K` 搜索 `"游标卡尺"` / `"千分尺"` / `"余弦误差"` / `"三坐标"` 命中 `#instruments...`；
     - 验证 `390×844` 移动端 `#instruments` 与 `#machining` 零横向溢出、SVG 文字零重叠；
     - 截取：`instruments_caliper.png`、`instruments_micrometer.png`、`instruments_bore_inflection.png`、`instruments_cmm.png`、`mobile_instruments.png`；
3. 运行 `python qa/verify.py` 必须 **exit 0**，更新 `README.md` 与 `qa/badcases.md`（注明本轮融合的高星 GitHub 上游仓库名与 Star 数）。
