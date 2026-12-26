# 方程式工坊 · Formula Lab v5 视觉升级与赛车共鸣优化规范

> **任务目标**：彻底去掉官方赛讯轮播底部的「不透明纯黑半屏底块」（以及全站横幅里过重的死黑压层），改为**满幅经典实拍照片通透铺底**；同时融入克制、地道、能引起大学生方程式赛车手与工程师共鸣的细节元素。
>
> **执行模型**：Codex CLI (`gpt-6.3-astra`, `model_reasoning_effort="medium"`)。

---

## 0. 硬性约束与红线（MUST NOT VIOLATE）

1. **禁止改动**以下文件（`qa/verify.py` 对它们做了 SHA-256 硬校验）：
   - `backup_gpt_v1/`（任何文件）
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **保留全部 9 张内联 WebP 资产**（`car`, `parts`, `garage`, `lessons`, `bulletin-1..5`），单文件 `方程式工坊.html` 体积必须 `< 2,500,000` bytes（`2.5 MB`），`data:image/webp;base64,` 出现次数必须为 `9`。
3. **禁止对任何实拍/图版图片施加 `filter: invert(1)`**（含 `.studio-bg`、`.car`、`.collage-cell`、`.bulletin-image`）。
4. **保持 100% 离线可用**，禁止新增外部 CDN / 字体 / 网络 `fetch()`，禁止 ESM `import/export`。
5. **保持四套配色组合 AA+ 对比度**（light/dark × cinnabar/indigo：`--accent-solid` 配 `#fff`，`--accent-text` 独立 ≥ 4.5:1）。
6. **保持 0 横向溢出**：`390 / 768 / 1024 / 1440px` 全路由（含 `320 / 360 / 980 / 981px` 轮播边界）零溢出，`.vstamp` 保持 `white-space: nowrap`。
7. **保留原书 PDF `#page=N` 跳转**、263+ 路由、所有已有交互（风洞粒子 Canvas、动效降级开关、轮播自动播放/滑动/键盘、计算器 CSV、Markdown 复制）。
8. **不修改/捏造官方赛讯数据**：`content/bulletins/bulletins.js` 仅允许微调 `pos` 焦点坐标以适配满幅构图，**不得**修改标题、分数、名次、队名、日期、URL 或图源标注。
9. **保持 `qa/verify.py` 中 `check_motion` / `check_data` / `check_package` 的既有数据契约**；如因 v5 视觉布局变化需要微调截图输出目录或断言，必须确保等价或更严格。

---

## 1. Priority 1 · 官方赛讯轮播「满幅实拍通透化」（核心修复）

**用户反馈原图问题**：当前 `frontend/styles/bulletins.css` 中 `.bulletin-image` 设置了 `bottom: 30%`（680px 以下为 `height: clamp(192px, 56vw, 270px)`），且 `.bulletin-caption` 使用了不透明深黑渐变块 + `backdrop-filter: blur(12px)` + `border-top: 1px solid #ffffff29`，把 SZTU `E27` 等经典实拍照片生生切掉下半截，留下大块死黑背景。

### 修改文件
- `frontend/styles/bulletins.css`
- `frontend/components/bulletins.js`（仅按需微调结构）
- `content/bulletins/bulletins.js`（仅按需微调 `pos` 字段）

### 设计要求
1. **桌面与移动端全部满幅实拍铺底**：
   - `.bulletin-image` 改为 `position: absolute; inset: 0; bottom: 0; width: 100%; height: 100%; background-size: cover; background-repeat: no-repeat;`。
   - **移动端（`max-width: 680px`）同样满幅**，去掉 `bottom: auto; height: clamp(192px, 56vw, 270px)`，让手机上也是一张完整通透的大图；可通过调整 `.bulletin-frame` / `.bulletin-slide` 的 `min-height` 与 `padding-top` 留出足够展示主体照片的空间（确保不裁切人脸/赛车主体）。
2. **彻底移除不透明纯黑底块与硬分割线**：
   - 删除 `.bulletin-caption` 的 `background: linear-gradient(#090d15bb,#090c12f7)`、`backdrop-filter: blur(12px)`、`border-top: 1px solid #ffffff29`。
   - 改为在 `.bulletin-grid`（重命名或直接改写其背景，保持兼容）上使用**单一、无缝、柔顺的底部摄影渐变暗角（scrim）**，且**移除实拍照片上的白色网格线**（`42px 42px` grid）：
     ```css
     background: linear-gradient(
       180deg,
       rgba(8, 10, 14, 0.34) 0%,
       rgba(8, 10, 14, 0.04) 24%,
       rgba(8, 10, 14, 0.05) 48%,
       rgba(8, 10, 14, 0.58) 72%,
       rgba(8, 10, 14, 0.88) 100%
     );
     ```
     注意：顶部 0%–24% 轻度压暗只为保证左上角 `.bulletin-venue` 和右上角 `.bulletin-mark` 清晰，中间 24%–48% 几乎完全透明，底部平滑过渡到 0.88，**绝不能出现明显的水平黑边/断层**。
3. **压缩底部文字区高度，让 70%+ 画面属于真实照片**：
   - `.bulletin-frame` 在桌面保持宽大气场（建议 `min-height: 500px` 或 `520px` 左右，视比例自然协调）。
   - `.bulletin-slide` 桌面 `padding-top: clamp(240px, 24vw, 310px)`（确保 `.bulletin-caption.top > .bulletin-mark.bottom` 在所有宽度下成立，避免水印和标题重叠）。
   - `.bulletin-caption` 紧凑收底：`padding: 18px var(--gutter) 46px; background: transparent;`。
   - 所有底部文字、标签、摘要、链接增加克制的摄影可读性阴影（如 `text-shadow: 0 2px 10px rgba(0, 0, 0, 0.72), 0 1px 2px rgba(0, 0, 0, 0.85)`），保证在明亮的赛道/领奖台照片区域上仍清晰锐利、易读（AA+ 体感）。
4. **控制按钮与焦点构图**：
   - `.bulletin-prev` / `.bulletin-next` 调整到视觉中偏上位置（如 `top: 46%`，垂直居中或用 `transform: translateY(-50%)`），移动端同步调整避免挡住人脸或标题。
   - 逐张检查 5 张照片的 `pos`（`background-position`），让每张图的主体（奖杯墙、SZTU E27 举车、ETH #33 领奖台、FSG Academy 课堂、JLU 夺冠香槟）都稳稳落在文字区上方，不被标题遮挡：
     - Slide 1 (`bulletin-1.webp`, JLU 奖杯墙)
     - Slide 2 (`bulletin-2.webp`, SZTU `E27` 举车 — 重点复查！车体与队徽完整露出)
     - Slide 3 (`bulletin-3.webp`, FSG 2026 ETH Zürich `#33` 领奖台 — 保护车手头部)
     - Slide 4 (`bulletin-4.webp`, FSG Academy 2026 课堂)
     - Slide 5 (`bulletin-5.webp`, 2025 FSCC 吉林大学夺冠瞬间)
   - 确保 `.bulletin-page` 与 `.bulletin-dots` 在左下/右下清晰可见，不与 `.bulletin-actions` / `.bulletin-credit` 重叠。

---

## 2. Priority 2 · 全站深色横幅「去死黑、增摄影氛围」

检查 `frontend/styles/layout.css`、`frontend/styles/catalog.css`（及相关模板 `frontend/pages/home.js`、`frontend/pages/videos.js`、`frontend/pages/topics.js`），让全站横幅摆脱廉价纯黑块感，统一为**有真实车房/赛道层次的摄影底氛围**：

1. **首页 `.studio-hero`**：
   - 提高 `.studio-bg`（`garage.webp`）可见度，从 `opacity: .34` 提升至约 `0.50–0.58`（结合略微通透的 `::before` / `::after` 梯度）。
   - 仅在中心标题与搜索框背后保留柔和的径向压暗 scrim，边缘能清楚看到真实车房光影与赛车轮廓，保证白色标题、副标题、统计行、搜索框与 4 张玻璃卡对比度依然锐利。
2. **视频课堂 `.video-banner` / `.dark-banner`**：
   - 为视频页顶部横幅叠加低调的满幅 `garage.webp` 维修区实拍氛围层（低透明度 + 平滑渐变），托住右侧 4 张 `lessons.webp` 拼贴缩略图，告别纯黑矩形平板。
   - **重要**：单文件离线构建中 `scripts/build.py` 已经提供 `--img-garage` 变量并把 `url(garage.webp)` 替换为 `var(--img-garage)`，务必复用该写法（不要新增额外 base64 重复副本）。
3. **章节详情页 `#chapter/:n` `.dark-banner.volume-banner`**：
   - 保持深邃工程蓝图/赛道氛围：以轻微可见的 `garage.webp` 维修区阴影 + 细腻工程网格底纹衬托右侧 `VOL.01–04` 蓝图零件 `parts.webp` 或 `VOL.05–10` 遥测进度卡。
   - 保持 `check_data` / `chapter_detail` 对 `.blueprint.p{n-1}` 和 `.telemetry progress` 的既有结构与断言不变。

---

## 3. Priority 3 · 大学生方程式审美与工程共鸣细节（克制、专业、不花哨）

在保持原有中文期刊/工程手账气质的前提下，加入 4 处让 FSAE / FSC 车队人一眼会心一笑的细节：

### 3A. 3px 赛道红白路肩分割线（Curb Divider）
- 在首页 `.studio-hero` 底边（以及页脚顶部或两者择一/克制双处）添加一条仅 `3px` 高的细微斜纹路肩分隔线（`repeating-linear-gradient(-45deg, ...)`）。
- 颜色跟随当前强调色：`cinnabar`（朱砂红白经典路肩）、`indigo`（靛蓝白电车/科技路肩），在浅/深模式下透明度克制、高级不刺眼。

### 3B. Pit-Wall 10 系统备赛进度灯（`整车备赛进度灯 · PIT-WALL READINESS`）
- 数据来源：直接复用现有本地 `reviews` 状态与 `progressOf(i + 1)`（每章 `0–3` 项设计检查任务，全书共 `30` 项）。
- **展示位置**：
  1. **`#library` 页面顶部**（原书与 10 大设计专题列表上方）：渲染完整的 **Pit-Wall Readiness 面板**，含 10 颗横向 LED 指示段（`VOL.01` – `VOL.10`，可点击跳往对应章节）：
     - `0/3`：未点亮（中性线框/暗灯）
     - `1–2/3`：进行中（琥珀/强调色半亮或描边）
     - `3/3`：全部完成（高亮绿灯/满格 + 在对应章节卡片与面板显示 **`TECH PASS ✓`** 车检通过贴纸角标）
     - 同时显示汇总 `X / 30 项设计任务` 与已完成车检章数 `Y / 10 卷`。
  2. **首页 `十卷全览` 区块头部**：放一个**紧凑版** 10 段 LED 备赛进度指示条（显示 `X / 30`，点击跳 `#library`），不抢占正文层级，且勾选任意章节任务后回首页或原书页实时反映。

### 3C. SAE J670 整车坐标系图例与微型参数行（`car.webp` 透视图版）
- 在首页整车透视图版 `.plate` 的左下角（档案亮纸底上，与右下角 `.plate-tools` 按钮对称不遮挡车身与热点），叠加一张低调、精细的工程图纸铭牌：
  - 微型 SVG **SAE J670 车辆坐标系**箭标：`+X 前进 / +Y 左 / +Z 上`（线条清爽、高对比）。
  - 一行等宽微型参数参考：`FS SPEC · WB 1550–1600mm · TRACK ~1200mm · CGz ~280mm`。
- 确保在 `390px` 移动端下不遮挡车身关键部位、不溢出、字号可读（可精简布局）。

### 3D. 「车房共鸣 · 造车人的工程铁律」三栏静谧引用带
- 在首页 `#home` 最底部、`footer` 上方新增一个静谧的杂志感 3 栏引用带，沿用全站竖排印章风格（`.vstamp`：`车房·共鸣`）：
  - **01 · 车检铁律**：「没过车检的车，跑得再快也进不了赛道。」——先读规则红线与安全结构等效，再画第一个零件。 → 链接 `#chapter/2` 或打开规则告示板（或 `#chapter/2`）。
  - **02 · 轮胎本质**：「你设计的不是悬架和车架，你是在帮四块巴掌大的橡胶干活。」——一切载荷转移与几何设定，最终都回到轮胎附着椭圆。 → 链接 `#article/2`（初二数学看懂轮胎）。
  - **03 · 工程传承**：「赛场上的 0.1 秒，藏在上一届留在仓库里的那本测试笔记里。」——把每次调校、每次失误和实测数采沉淀下来。 → 链接 `#library`（或 `#tools` / 导出设计记录）。
- 视觉上克制留白、细顶线分割、衬线引号/标题，无多余浮夸阴影，浅/深两套主题均和谐高级。

---

## 4. 构建与 QA 验收清单

完成后必须按顺序执行：

1. 运行构建：
   ```powershell
   python scripts/build.py
   ```
   确认：
   - `site/` 完整生成（包含 `bulletin-1..5.webp` 与全部静态资源）
   - `方程式工坊-静态网站.zip` 同步生成
   - `方程式工坊.html` 体积 `< 2,500,000` bytes（目标约 `2.05–2.15 MB`）
2. 更新 `qa/verify.py`：
   - 将输出目录改为 `OUT = ROOT / "work/v5_preview"`。
   - **轮播满幅实拍断言**：在所有检查宽度（`320/360/390/768/980/981/1024/1440`）下验证 `.bulletin-image` 覆盖整个 `.bulletin-slide`（高度差异 ≤ 2px），且 `.bulletin-caption` 无不透明纯黑边框/硬底块（`backdropFilter === 'none'` 且 `borderTopWidth === '0px'`），同时保留 `.bulletin-caption.top > .bulletin-mark.bottom` 与 `.bulletin-actions.bottom <= frame.bottom - 44` 无重叠校验。
   - **v5 共鸣元素断言**：
     - 首页存在 3px 路肩分割线、紧凑版 Pit-Wall 10 段 LED 条、SAE J670 坐标系图例与 `FS SPEC` 参数、`车房共鸣` 3 栏引用带（链接均有效）。
     - `#library` 存在完整 `PIT-WALL READINESS` 10 段 LED 面板；勾选某章全部 3 项任务后，该章显示 `TECH PASS` 标识且总计增加 `3`（测完记得取消勾选或恢复状态，以免影响后续截图/测试）。
   - **新增/保留截图**（全部写入 `work/v5_preview/`，并同步更新根目录 `首页预览.png`）：
     - `home_light.png`、`home_dark.png`
     - `home_carousel_slide1.png` ~ `home_carousel_slide5.png`（满幅实拍 5 张全覆盖）
     - `home_anatomy_light.png`（确认 SAE J670 图例）
     - `home_resonance.png`（滚动至底部拍「车房共鸣」3 栏 + 路肩线）
     - `videos_wall.png`（确认视频横幅实拍氛围）
     - `chapter_detail.png`（确认章节横幅工程氛围）
     - `library_pitwall.png`（`#library` 页含 10 段 LED 面板，可含至少 1 卷 `TECH PASS` 演示态或清晰展示点亮态）
     - `mobile_390.png`、`mobile_carousel.png`（确认手机端也是满幅实拍无半截黑块）
   - 保留原有全部检查：33 视频 / 13 精读 SHA-256 与一致性、263+ 路由、4 组配色 AA+ 对比度、风洞 Canvas 60fps 与动效开关、PDF `#page=` 跳转、计算器与 CSV、Clipboard 复制、离线无网络报错、`site/index.html` 与单文件一致。
3. 运行验收：
   ```powershell
   python qa/verify.py
   ```
   必须退出码 `0`，零 console error / pageerror / overflow。
4. 在 `qa/badcases.md` 末尾追加 **v5 修复与优化记录**（记录修复的「半截纯黑底块」问题、满幅 scrim 方案、共鸣元素与验收结果）。
5. 最终回复请简洁汇报：修改的文件清单、构建体积、`qa/verify.py` 关键结果、以及生成的截图路径。
