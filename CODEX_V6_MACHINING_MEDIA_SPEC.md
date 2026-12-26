# 方程式工坊 · Formula Lab v6：分层机加工艺知识库 + 全站模块专属封面规范

> **任务目标**：
> 1. **新增高质量分层「机加工艺」模块（`#machining` / `#machining/:id`）**：真实联网抓取公开权威机加工 / DFM / 公差配合 / 材料热处理 / 质检安全资料，按 **L1–L4 四层结构** 整理成 12–16 篇高密度实用中文指南 + 3 张速查工程表，深度接入导航、收藏、全局 `Ctrl+K` 搜索与首页入口。
> 2. **全站模块专属封面图升级**：读取 `assets/media_manifest.json`，把已准备好的 **17 张全新 16:9 专属 WebP 封面**（14 张实拍抓取 + 3 张 Nano Banana 生成）接入所有模块（十卷卡片、十个章节横幅、精读文章库、工程计算台、视频课堂、机加工艺 L1–L4），告别「全站重复用那一两张背景图」。
> 3. **顺手修复 v5 微小视觉细节**：`车房·共鸣` 三栏标题旁 `↗` 图标换行问题。
>
> **执行模型**：Codex CLI (`gpt-6.3-astra`, `model_reasoning_effort="medium"`)。

---

## 0. 硬性约束与红线（MUST NOT VIOLATE）

1. **禁止改动**以下受保护文件（`qa/verify.py` 对它们做了 SHA-256 硬校验）：
   - `backup_gpt_v1/`（任何文件）
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **保留全部 26 张内联 WebP 资产**（原有 9 张：`car`, `parts`, `garage`, `lessons`, `bulletin-1..5` + 新增 17 张：`vol-01..10`, `mach-l1..4`, `cover-articles`, `cover-tools`, `cover-videos`）。
   - `scripts/build.py` 必须用统一的**单实例 `--img-*` CSS 变量**或 JS 映射注入每个 base64 WebP，确保 `方程式工坊.html` 中 `data:image/webp;base64,` 出现次数 **精确等于 `26`**。
   - 离线单文件 `方程式工坊.html` 体积必须 `< 4,200,000` bytes（目标约 `3.0–3.2 MB`）。
3. **禁止对任何实拍/生成摄影图施加 `filter: invert(1)`**（含 `.studio-bg`、`.car`、`.collage-cell`、`.bulletin-image`、`.topic-cover`、`.module-banner-bg`、`.mach-cover`）。
4. **保持 100% 离线可用**，禁止新增外部 CDN / 字体 / 网络 `fetch()`，禁止 ESM `import/export`。
5. **保持四套配色组合 AA+ 对比度**（light/dark × cinnabar/indigo：`--accent-solid` 配 `#fff`，`--accent-text` 独立 ≥ 4.5:1）。
6. **保持 0 横向溢出**：`390 / 768 / 1024 / 1440px` 全路由（含 `320 / 360 / 980 / 981px` 轮播边界）零溢出，`.vstamp` 保持 `white-space: nowrap`。
7. **顶栏导航单行约束**：新增 `机加工艺` 后顶栏共 6 个导航链接（`首页 / 精读文章 / 原书专题 / 机加工艺 / 工程计算 / 视频课堂`），在 **`1024px` 和 `1440px`** 下必须保持单行（`white-space: nowrap`，所有 `nav a` 的 `offsetTop` 一致，不折行、不挤压右侧按钮）。
8. **严禁捏造未核验 URL 或工程参数**：机加工每篇指南引用的外部链接必须来自本轮真实抓取并验证 HTTP `200` 的公开网页，并如实记录在 `scripts/machining-curator/sources_audit.json`。

---

## 1. Part A · 分层高质量机加工艺知识库（`#machining` & `#machining/:id`）

### 1.1 联网抓取与核验审计（MUST DO）
使用 Python / curl 抓取真实、公开免登录、HTTP `200` 的权威机加工与 DFM 文档。已预探可用入口（请继续补充至 8–12 个权威来源）：
- `https://www.fictiv.com/articles/cnc-machining-design-guidelines`（已验证 200）
- `https://www.protolabs.com/resources/design-tips/`（已验证 200）
- 可继续探测并抓取 HTTP `200` 的权威页面：
  - Wikipedia：`CNC machining`、`Geometric dimensioning and tolerancing`、`IT Grade` / `Engineering tolerance`、`6061 aluminium alloy`、`7075 aluminium alloy`、`41xx steel`、`Anodizing`、`Surface roughness`、`Wire EDM` / `Electrical discharge machining`、`Coordinate-measuring machine`
  - 公开机加工/DFM 手册：MIT Edgerton / OpenCourseWare 制造工艺资料、Sandvik Coromant 技术指南、MakeItFrom 材料性能页面、Protolabs CNC 细分指南、Fictiv 公差/表面处理/材料对比文章、公开中文机械加工或国标公差资料等。
- **审计留痕**：
  - `scripts/machining-curator/sources_audit.json`：记录每条来源的 `id`, `url`, `http`, `fetchedDate`, `title`, `domain`, `topics`, `excerpt`（真实正文摘录 80–250 字）。
  - `scripts/machining-curator/curation_report.md`：汇总本轮抓取来源数、筛选规则、四层结构与 12–16 篇指南索引。

### 1.2 四层知识架构（`content/machining/machining.js`）
编写 **12–16 篇高密度中文工程指南**（每层 3–4 篇，面向大学生方程式车队新手 → 核心设计 → 车间落地）：

- **L1 · 工艺入门与选型（零基础 · 封面 `mach-l1.webp`）**
  - 车 / 铣 / 钻 / 激光切割 / 水刀 / 线切割 / 折弯工艺原理与精度/成本/批量对比。
  - FSAE 典型零件怎么选工艺（铝合金立柱 Upright、悬架摇臂 Rocker、车架钢管马鞍口切管、吊耳 Tab、防倾杆/花键轴、碳板 CNC）。
  - 三轴 vs 五轴 CNC：什么时候真的需要多轴，什么时候用双面装夹就能省一半钱？
- **L2 · DFM 可制造性与公差配合（核心实战 · 封面 `mach-l2.webp`）**
  - CNC 结构避坑黄金法则：内圆角 R 角（刀具半径 ≥1/3 型腔深）、深径比、最小壁厚、底面圆角与倒角。
  - 装夹基准、翻面加工、防干涉与沉头孔/螺纹底孔/退刀槽规范（给工厂留活路）。
  - ISO 286 孔轴公差配合（`H7/g6` 间隙、`H7/k6`/`H7/m6` 过渡、轴承座 `J7`/`K7`/`M7` 与轴 `k5`/`m5`、GD&T 关键位置度与同轴度）及 `Ra` 表面粗糙度选型。
  - 发外协出图规范：`STEP` 3D 模型 + 标注关键尺寸/公差/基准/材料/热处理/表处理的 `2D` 工程图（哪些尺寸不该乱标 ±0.02）。
- **L3 · 赛车材料、热处理与表面处理（进阶选材 · 封面 `mach-l3.webp`）**
  - `6061-T6` vs `7075-T6` vs `2024` 铝合金：强度、韧性、焊接性、加工性与 FSAE 选型边界（为什么 7075 不能随便熔焊）。
  - `4130` 铬钼钢（25CrMo4）管材与板材：焊前坡口、焊后正火/变形控制、为什么车架和悬架吊耳常用它。
  - `45#` / `40Cr` / `42CrMo` 合金钢与调质/淬火/渗碳热处理（半轴、花键、销轴、齿轮），以及 `Ti-6Al-4V` 钛合金高成本取舍。
  - 表面处理避坑：普通阳极氧化 vs 硬质阳极氧化（膜厚对 H7 精密轴承孔径的影响与遮蔽要求）、发黑、镀锌、钝化与电偶腐蚀防护。
- **L4 · 外协报价、质检与车间安全实操（车间落地 · 封面 `mach-l4.webp`）**
  - 机加工报价怎么算？材料 + 机时 + 装夹次数 + 公差 + 表处理，6 个不牺牲性能的立竿见影降本动作。
  - 来料质检（IQC）实战清单：游标卡尺、外径千分尺、内径百分表、塞规/止通规、螺纹规、CMM 三坐标抽检与常见超差沟通话术。
  - 大学金工车间与车房旋转机床安全红线：**严禁戴手套操作车床/铣床/台钻**、护目镜、长发盘起、袖口收紧、卡盘扳手离手、铁屑钩清理、切屑飞溅与急救准备。
  - 焊接与装配工装思路：定位销、基准平板、焊前点固与脱胎复测（与原书卷贰衔接）。

每篇指南对象字段建议：
```js
{
  id: 'm-01', // 唯一字符串
  layer: 'L1', // 'L1' | 'L2' | 'L3' | 'L4'
  layerTitle: '工艺入门与选型',
  order: 1, // 1..N 全局排序
  title: '...',
  subtitle: '...',
  difficulty: '零基础' | '低门槛' | '进阶',
  readMin: 6,
  fsaeParts: ['立柱', '摇臂', '耳片'],
  summary: '一句话核心结论...',
  rules: [
    { metric: '内圆角 R 角', value: '≥ 型腔深度 / 3', note: '...' }
  ],
  pitfalls: [
    { bad: '典型错误设计/操作', good: '正确做法与理由' }
  ],
  checklist: ['检查项 1', '检查项 2', '检查项 3'],
  linkedChapter: 2, // 1..10 关联原书卷册
  sources: [{ title: '...', url: 'https://...', verifiedDate: '2026-12-26' }]
}
```

### 1.3 三张紧凑速查工程表（集成于 `#machining`）
以可切换 tab（或清晰分隔的表格区，移动端支持横向 `overflow-x: auto` 包裹不撑破页面）展示：
1. **FSAE 常用材料性能与工艺速查表**（`6061-T6`, `7075-T6`, `4130`, `40Cr`, `42CrMo`, `304`, `Ti-6Al-4V`, `POM/Delrin` — 密度、屈服强度、焊接性、典型零件、注意红线，数值必须标注「典型参考值，实测以材料证书为准」）。
2. **常用孔轴公差配合速查表**（`H7/g6`, `H7/h6`, `H7/k6`, `H7/m6`, `H7/p6` 与轴承座典型配合，写清配合类型、典型间隙/过盈方向与 FSAE 使用部位）。
3. **CNC DFM 极限参数红线表**（最小内圆角、最大深径比、最小壁厚、常见螺纹攻丝深度、默认未注公差与 `Ra` 粗糙度范围，明确区分常规/加价区）。

### 1.4 前端路由、样式与全站联动
- 新增文件：`content/machining/machining.js`、`frontend/pages/machining.js`、`frontend/styles/machining.css`。
- `frontend/components/ui.js`：
  - `navMap` 中在 `library` 后新增 `machining: '机加工艺'`。
  - `searchIndex` 中加入所有机加工指南（标题、层名、零件标签、摘要、规则）以及材料/公差速查关键词（确保搜 `7075`、`H7`、`阳极氧化`、`线切割`、`千分尺` 均能命中）。
- `frontend/app.js`：注册路由 `#machining` 与 `#machining/:id`（支持收藏 `saved` 书签）。
- **`#machining` 首页结构**：
  - 顶部满幅摄影暗底横幅（`mach-l1.webp` + 柔和渐变 scrim，展示模块统计：4 层 / N 篇指南 / 3 张速查表 / M 个核验来源）。
  - 4 张**分层入口卡**（横排 4 列 → 980px 两列 → 680px 单列），每张各自配对应封面 `mach-l1.webp` .. `mach-l4.webp`，点击按层筛选或直达该层。
  - 分层筛选条（`全部 / L1 / L2 / L3 / L4`）+ 指南卡片网格。
  - 3 张工程速查表切换区。
- **`#machining/:id` 详情页结构**：
  - 对应分层封面暗底横幅（`mach-l{1..4}.webp`）+ 收藏 + 面包屑。
  - 定量工程规则表（`rules`）、**红绿对照避坑卡（`pitfalls`: 别这么做 vs 应该这么做）**、车间自检清单（`checklist`）、对应原书卷册快捷跳转（`#chapter/:n`）、参考来源链接（`sources`，`target="_blank" rel="noopener noreferrer"`）。
- **首页 `#home` 发现入口**：
  - 在 `S 级必看视频 Top 3` 与 `十卷全览` 之间（或 `十卷全览` 下方、`车房·共鸣` 上方）新增一个克制精致的 **「车间·机加工艺」横向导览带**：左侧 `mach-l1.webp` 实拍图（带轻微渐变角标），右侧 L1–L4 四层快速直达 pill 与「进入机加工艺模块 →」主按钮。

---

## 2. Part B · 全站模块专属封面图升级（读取 `assets/media_manifest.json`）

`D:\gpt工作区\科普视频\FormulaLab\assets\media_manifest.json` 已就绪，17 张新 WebP 已写入 `assets/`。请按以下映射**逐一接线**，消除「全站重复背景图」问题：

| 模块 / 页面 | 专属封面资产 | 渲染方式与要求 |
|---|---|---|
| 首页 `#home` Hero | `garage.webp`（保留） | 继续搭配风洞粒子 Canvas 与 3px 路肩线 |
| `#articles` 精读文章库 | `cover-articles.webp` | 顶部新增满幅摄影暗底横幅（柔和 scrim，白字锐利，无纯黑半块），展示文章数与推荐路线入口 |
| `#tools` 工程计算台 | `cover-tools.webp` | 顶部新增满幅摄影暗底横幅（8 个试算器 + 2 张交互曲线），柔和 scrim |
| `#videos` 视频课堂 | `cover-videos.webp` | **替换** `.video-banner` 原来重复使用的 `garage.webp` 背景为 `cover-videos.webp`，保留右侧 4 格 `lessons.webp` 拼贴 |
| `#machining` 机加工艺 | `mach-l1.webp`..`mach-l4.webp` | 顶部横幅用 `mach-l1.webp`；4 张分层卡与 `#machining/:id` 详情页按 `L1–L4` 各自使用对应 `mach-l1..4.webp` |
| `#home` 十卷全览 (`topic-card`) | `vol-01.webp`..`vol-10.webp` | **全部 10 张卷卡升级为带 16:9 实拍封面的精装图卡**（不再有 `05–10` 纯文字空白卡，也不再重复裁切同一张 `parts.webp`）；角标印章（`卷壹·总布志` 等）与卷号叠放在图面或卡片标题区，保持对比度与整齐对齐 |
| `#library` 原书专题总览 | `vol-01.webp`..`vol-10.webp` | 保留顶部 `PIT-WALL READINESS` 10 灯面板与 `TECH PASS ✓`，每条章节卡片左侧加入对应 `vol-{pad(n)}.webp` 缩略封面图（替换纯单色小图标方块，圆角裁剪整齐） |
| `#chapter/1..10` 章节详情横幅 | `vol-01.webp`..`vol-10.webp` | **替换** `.dark-banner.volume-banner` 原来重复使用的 `garage.webp` 为当前章节专属 **`vol-{pad(n)}.webp`**！右侧仍保留 Ch 1–4 的 `.blueprint.p{n-1}` 与 Ch 5–10 的 `.telemetry` 进度卡 |

- **图源署名与透明标注**：在 `#resources` 页面新增简明「封面图片与素材来源」列表，依据 `assets/media_manifest.json` 透明列出实拍抓取来源（含 Pexels 34277926、Oxford Brookes、Bradley FSAE、LiU、ETH Zürich AMZ、Formlabs、Škoda Motorsport、Southampton、CNC Rush、Uneed 等）以及明确标注 3 张 AI 生成示意图（`vol-04.webp`, `vol-06.webp`, `mach-l4.webp` — Nano Banana 生成，仅用于认知导览，不可直接用于加工）。
- **单实例构建要求**：在 `scripts/build.py` 中遍历 `IMAGE_ASSETS`（26 张），统一生成 `--img-<stem>` CSS 变量并替换 JS 中的 `url(<file>)`（以及 `car.webp` 与 `bulletin-1..5.webp` 的既有替换规则），确保单文件 HTML 中每个 base64 WebP **仅出现一次**！

---

## 3. Part C · 修复 v5 遗留极小视觉细节

在 `frontend/styles/layout.css` 中修复 `.resonance h3`：
```css
.resonance h3 {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font: 600 15px var(--serif);
  color: var(--accent-text);
  white-space: nowrap;
}
```
确保首页 `车房·共鸣` 三栏里的 `01 · 车检铁律`、`02 · 轮胎本质`、`03 · 工程传承` 与右上角 `↗` 严格处在同一行水平对齐，不再换行。

---

## 4. 构建与 QA 验收清单

1. **构建**：
   ```powershell
   python scripts/build.py
   ```
   确认 `site/` 含全部 26 张 WebP、`方程式工坊-静态网站.zip` 同步、`方程式工坊.html` `< 4,200,000` bytes 且 `data:image/webp;base64,` 计数精确为 `26`。
2. **更新 `qa/verify.py`**：
   - 输出目录改为 `OUT = ROOT / "work/v6_preview"`。
   - `check_package()`：`HTML.stat().st_size < 4_200_000` 且 `payload.count("data:image/webp;base64,") == 26`。
   - **保留**原有 33 视频 / 13 精读 / 186 目录 SHA-256 与数据一致性、4 套配色 AA+ 对比度、风洞 60fps、动效开关、满幅轮播、PDF `#page=` 跳转、计算器 CSV、Clipboard 复制、离线无报错检查。
   - **新增 `check_machining()`**：
     - 校验 `machiningGuides` 数量 `12–16`、完整覆盖 `L1`–`L4`（每层 `>= 3` 篇）。
     - 校验每篇指南引用链接在 `scripts/machining-curator/sources_audit.json` 中均有 `http == 200` 记录。
     - 测试分层筛选按钮、详情页 `#machining/:id` 渲染 `rules` / `pitfalls` / `checklist` / 外部链接、3 张工程速查表切换与横向可滚动不溢出。
     - 测试 `Ctrl+K` 搜索 `7075`、`H7`、`阳极氧化`、`线切割` 均能命中对应机加工指南。
   - **新增专属封面校验**：
     - `#chapter/1..10` 的 `.volume-banner` 背景图均包含各自专属 `vol-01..10.webp`（`site/index.html` 与单文件均检查映射不重复）。
     - `#articles`、`#tools`、`#videos`、`#machining` 顶部横幅背景图彼此各不相同（无 `filter: invert(1)`）。
     - `#home` 10 张 `.topic-card` 均含独立封面图。
   - **新增导航单行与共鸣修复校验**：
     - `1024px` 与 `1440px` 下 `header nav a` 全部单行（`offsetTop` 方差 `0`）。
     - `.resonance h3` 与内部 `svg` 垂直中心对齐（同一行）。
   - **全路由与多端溢出校验**：包含全部 `#machining` 与 `#machining/:id` 路由，在 `390 / 768 / 1024 / 1440px` 下 `overflow=[]`。
   - **必拍截图**（写入 `work/v6_preview/`，同步更新根目录 `首页预览.png`）：
     - `home_light.png`、`home_volumes.png`、`home_resonance.png`
     - `machining_home.png`、`machining_detail.png`、`mobile_machining.png`
     - `articles_list.png`、`tools_charts.png`、`videos_wall.png`
     - `library_pitwall.png`、`chapter_ch2.png`、`chapter_ch9.png`
     - `mobile_390.png`、`mobile_carousel.png`
3. **运行验收**：
   ```powershell
   python qa/verify.py
   ```
   必须退出码 `0`，零 console/pageerror/overflow。
4. 在 `qa/badcases.md` 末尾追加 **v6 升级与验收记录**。
5. 最终回复简洁汇报：机加工来源数量与四层篇目、17 张专属封面接线情况、修改文件清单、构建体积、`qa/verify.py` 关键结果与截图路径。
