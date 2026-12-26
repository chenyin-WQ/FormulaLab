# 方程式工坊 · Formula Lab v8：新中式水墨气韵升级规范

> **任务目标**：解决页面纯色底（`#f4f1ea` / `#0b0c0f`）偏单调的问题，在**绝不喧宾夺主、不糊文字、不增加图片体积**的前提下，为全站注入克制高级的**新中式水墨留白气韵**——既像《天工开物》般温润有纸感与笔意，又像方程式赛车风洞般灵动锋利，做到**「背景不单纯，也不杂乱」**。
>
> **执行时机**：待 Codex CLI 额度重置（`20:18` 后）再由用户指令启动。
> **执行模型**：Codex CLI (`gpt-6.3-astra`, `model_reasoning_effort="medium"`)。

---

## 0. 核心审美原则与硬性红线

### 美学原则：「底纸透气，正文锐利」
- **留白分层**：水墨与宣纸肌理只铺在**视口底层与页面左右外边距 / 区块留白处**；所有正文卡片（`--surface`）保持干脆通透的实底，绝不让水墨纹理直接糊到文字与表格下方。
- **古今合一**：远山淡墨轮廓同时勾勒**赛道连续 S 弯与空气动力学流线**，把「山水写意」和「方程式工程」融为一体。
- **四套配色和谐**：`图纸暖纸`（宣纸淡墨）与 `碳纤夜墨`（夜墨玄纸）× `赛红朱砂` / `风洞靛青`（矿彩点缀）各自调校独立透明度和色相，绝不一刀切。

### 硬性红线（MUST NOT VIOLATE）
1. **禁止改动受保护文件**（SHA-256 校验）：
   - `backup_gpt_v1/`
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **保持 34 张单实例内联 WebP 资产不变**：`方程式工坊.html` 中 `data:image/webp;base64,` 计数必须精确等于 `34`；本轮纯 CSS + 轻量内联 SVG + 复用现有 Canvas，增量 `< 8 KB`，离线单文件必须 `< 4,400,000` bytes。
3. **禁止对任何实拍/生成照片施加 `filter: invert(1)`**。
4. **100% 离线可用**：禁止引入外部图片 URL、外部 CDN、外部字体或 `fetch()`，禁止 ESM `import/export`。
5. **AA+ 对比度与零溢出**：四套配色组合对比度全部 `>= 4.5:1`；`390 / 768 / 1024 / 1440px` 全路由（含 `320 / 360 / 980 / 981px`）零横向溢出；`.vstamp` 保持 `white-space: nowrap`。
6. **动效降级与性能**：Hero Canvas 保持 `60.0 fps`（1440px 采样），`html[data-motion="reduced"]` 时水墨雾气漂移与流线全部静止。

---

## 1. Layer 1 · 宣纸纤维肌理与淡墨晕染画布

**新增文件**：`frontend/styles/ink-wash.css`（并在 `scripts/build.py` 的 `CSS_FILES` 末尾注册）。

### 1.1 浅色模式「图纸暖纸 · 宣纸淡墨」
1. **宣纸微纤维质感**（`body::before`，`position: fixed; inset: 0; pointer-events: none; z-index: 0;`）：
   - 使用极轻量内联 `data:image/svg+xml` 的 `feTurbulence`（`type="fractalNoise"`, `baseFrequency="0.78"`, `numOctaves="3"`）生成细腻纸纹；**严禁使用 `data:image/webp`**，以免影响 34 张 WebP 断言。
   - 透明度控制在 `opacity: 0.03–0.035`，搭配 `mix-blend-mode: multiply`，让暖纸底产生手造宣纸的温润触感，远看干净、近看有质感。
2. **非对称淡墨与矿彩晕染**（叠在 `body` 背景上）：
   - 左上角极淡暖赭墨云：`radial-gradient(ellipse 46% 38% at 8% 12%, rgba(118, 106, 90, 0.075), transparent 72%)`
   - 右中侧远青灰淡墨：`radial-gradient(ellipse 42% 44% at 94% 46%, rgba(48, 58, 70, 0.055), transparent 70%)`
   - 左下角微弱矿彩气韵（随强调色变化）：
     - 朱砂：`radial-gradient(ellipse 38% 32% at 14% 86%, rgba(185, 35, 30, 0.032), transparent 68%)`
     - 靛青：`radial-gradient(ellipse 38% 32% at 14% 86%, rgba(30, 78, 140, 0.038), transparent 68%)`

### 1.2 深色模式「碳纤夜墨 · 夜墨玄纸」
- 保持深邃玄黑底 `#0b0c0f`，不做发灰雾蒙蒙的遮罩：
  - 右侧/底部烟岚灰蓝晕染：`rgba(92, 114, 142, 0.075)`
  - 强调色微光：朱砂 `rgba(213, 55, 48, 0.045)` / 靛青 `rgba(76, 141, 255, 0.055)`
  - 深色下纸纹 `body::before` 降至极轻（`opacity: 0.025`，`mix-blend-mode: screen` 或微弱叠加），保证碳纤质感锐利干净。

---

## 2. Layer 2 · 远山淡墨 × 赛道弯道意象底景（`#inkBackdrop`）

**修改文件**：`frontend/index.template.html`、`frontend/styles/ink-wash.css`。

1. 在 `<body>` 开头（`header` 之前）插入单一固定轻量内联 SVG：
   ```html
   <svg id="inkBackdrop" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">...</svg>
   ```
   - 样式：`position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;`
   - 确保 `header`, `main`, `footer` 处于 `position: relative; z-index: 1;`（注意保留 `header` 原有 `sticky` 定位，不要破坏层级或覆盖弹窗 `dialog`）。
2. **构图要求（「远山似赛道，留白归中央」）**：
   - 包含 **3 层半透明远山墨影**（通过柔和 `feGaussianBlur` 羽化墨边）：
     - 主墨峰群落收在**右下角**与**左下/左侧外缘**，**页面正中阅读区保持大面积干净留白**。
     - 山脊曲线刻意走成流畅的**高速连续 S 弯 / 翼型气动弧线**，既是中国山水意境，又隐喻赛道起伏与气流走向。
     - 整体透明度克制在 `0.06–0.11`（浅色墨灰、深色青黛微光），绝不干扰阅读。
3. **微动呼吸雾气**：
   - 为其中 1 层极淡山岚雾带添加 `38s ease-in-out infinite alternate` 的极轻微横向呼吸飘移（仅 `translateX(±1.2%)` + `opacity` 微变）。
   - 在 `html[data-motion="reduced"]` 下严格 `animation: none !important;` 静止。
4. **移动端适配（`max-width: 680px`）**：
   - 进一步淡化至 `opacity: 0.7`，保证小屏文字对比度与页面清爽度。

---

## 3. Layer 3 · 飞白笔触分隔线、石印气韵与「车房·共鸣」水墨落款

**修改文件**：`frontend/styles/ink-wash.css`（不改动既有 HTML 语义结构）。

1. **飞白笔触区块线（`.sec-head::after`）**：
   - 把生硬的 1px 纯色横线升级为**毛笔起收锋渐隐墨线**：左端浓郁（`var(--ink)`），中段渐淡，尾端轻染一点 `var(--accent)` 并渐隐至透明。
   - 在线头或线尾可点缀一颗仅 `4px` 的方正朱砂/靛青小印点（`border-radius: 1px`），精致耐看。
2. **石刻竖排印章质感（`.vstamp`）**：
   - 保持现有 `white-space: nowrap` 与 `writing-mode: vertical-rl` 布局不变。
   - 增加细腻内凹边阴影与微弱暖底层次（`box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 18%, transparent), 0 1px 0 rgba(255,255,255,.55);` — 深色模式对应调暗），营造金石盖印的手账触感。
3. **「车房·共鸣」水墨落款区（`.resonance`）**：
   - 在三栏引言区右侧/底角用 `::before` 叠一枚超大、极淡（浅色 `opacity: 0.045` / 深色 `opacity: 0.055`）的衬线毛笔气韵水印字 **「工」**（或「道」），配一抹柔和角部淡墨晕染，作为首页收尾最有《天工开物》神韵的一笔。
   - 注意：`overflow: hidden` 保护外框不产生横向滚动条，且**不破坏 `.resonance h3` 与 `↗` 同行对齐校验**。
4. **卡片底面保护**：
   - 既有 `.route-card`、`.topic-card`、`.article-card`、`.video-card`、`.site-card`、`.scrut-card`、`.mach-grid a` 等卡片维持清晰实底与细线边框，让水墨背景在**卡片外围与区块缝隙之间**呼吸流动。

---

## 4. Layer 4 · Hero 风洞画布「飞白墨韵流线」融合

**修改文件**：`frontend/patches/motion.js`（复用现有 `#windTunnelCanvas`，**不新增 Canvas**）。

- 在 `windTunnel(hero, signal)` 的 `draw()` 中，于原有 16 条精密遥测流线**之下**，新增 **2 条极柔和的「飞白墨韵飘带」**：
  - 沿着与空气动力学流线同源但略舒缓的曲线行进，线宽随时间与位置呈**毛笔提按般的起伏变化**（如 `2.5px → 7px → 1.8px`）。
  - 透明度克制在 `0.08–0.14`，色相随 `data-accent` 切换：
    - `cinnabar`：暖朱砂金（如 `#ff8a65` / `#e8c48d` 柔和渐变）
    - `indigo`：天青水墨蓝（如 `#7bc4ff` / `#a6d8ff` 柔和渐变）
  - 同样响应鼠标偏转，并在 `reduced` / 页面隐藏 / 滚出视口时严格暂停。
  - 确保渲染开销极低，1440px 下 90 帧 rAF 采样继续保持 **`60.0 fps`**。

---

## 5. 构建与 QA 验收清单

1. **构建注册**：
   - 在 `scripts/build.py` 的 `CSS_FILES` 末尾加入 `"frontend/styles/ink-wash.css"`。
   - 执行 `python scripts/build.py`，确认 `方程式工坊.html` 体积 `< 4,400,000` bytes（增量预计仅数 KB），`data:image/webp;base64,` 计数精确为 `34`。
2. **更新 `qa/verify.py`**：
   - 输出目录改为 `OUT = ROOT / "work/v8_preview"`。
   - 新增 `check_ink_wash(page, go)` 断言：
     - `#inkBackdrop` 存在、`pointerEvents === 'none'`、`zIndex === '0'`、无横向溢出。
     - `data-motion="reduced"` 时 `#inkBackdrop` 内的漂移雾气层动画状态为 `paused` 或 `none`。
     - `.resonance` 水印不导致 `scrollWidth > clientWidth`，且 `.resonance h3` 与 `↗` 仍同行对齐。
   - 保留原有全部校验：286 条路由、33 条视频 / 13 篇精读 / 186 节目录 SHA-256、15 篇机加工指南与 12 来源、25 核验网站与 34 张专属封面、4 套配色 AA+ 对比度、60.0 fps 风洞 Canvas、PDF `#page=` 跳转、离线零报错、`390/768/1024/1440px` 零溢出。
   - 必拍截图（写入 `work/v8_preview/` 并同步更新根目录 `首页预览.png`）：
     - `home_light.png`、`home_dark.png`（确认宣纸淡墨与夜墨玄纸双模式质感）
     - `home_routes.png`、`home_volumes.png`、`home_resonance.png`（重点检查远山淡墨留白、飞白分割线、`工` 字水印与卡片实底对比）
     - `machining_home.png`、`resources_hub.png`、`mobile_390.png`
3. **运行验收**：
   ```powershell
   python qa/verify.py
   ```
   必须退出码 `0`，零 console/pageerror/overflow。
4. 在 `qa/badcases.md` 末尾追加 **v8 水墨气韵升级记录**。
5. 完成后简洁汇报修改文件清单、构建体积变化、`qa/verify.py` 结果与截图路径，方便用户目视复核。
