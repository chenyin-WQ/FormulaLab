# Formula Lab v10 — 车架设计全流程系列合集与 8 阶段交互动画专题（Codex 实施规范）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 目标：把分散的 **11 条已核验真实车架教学视频**（5 条用户投稿 + 6 条 FSCC 莞翎车队同系列课程）整合进统一的 **`#series/chassis`** 专题页（支持直达 `#series/chassis/1` .. `#series/chassis/8`），升级为**8 阶段车架设计全流程交互动画图解工作室**，并完成站内全链路互链、QA 自动化校验与离线包构建。

---

## 一、硬性约束与禁区（必须严格遵守）

1. **禁止修改以下受保护文件（SHA-256 写入 `qa/verify.py`）**：
   - `backup_gpt_v1/`（原始备份，严禁触碰）
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **零新增位图资源**：全部 8 阶段图解使用纯内联 SVG + CSS + JS 绘制；`assets/` 中 WebP 数量保持精确 **`34`** 张；离线单文件 `方程式工坊.html` 体积 **`< 4.4 MB`**。
3. **保留全部 v1–v9 功能与 QA 不变量**：
   - 四主题 AA+ 对比度（`light/dark × cinnabar/indigo`）；
   - 8 档视口宽度零横向溢出（`320 / 360 / 390 / 768 / 980 / 981 / 1024 / 1440px`）；
   - 首页风洞 Canvas 与水墨背景 `ink-wash.css` 完整保留；
   - `html[data-motion="reduced"]` 下冻结全部 CSS/SVG 动画并直接展示最终清晰图形，禁用自动演示按钮；
   - 完全离线自包含（加载时零外部 HTTP/HTTPS 请求）。
4. **诚实声明底线**：不得编造逐帧语音文稿、伪造时间戳或虚构 B 站 BV 号。页内醒目注明：本 8 阶段交互动画依据所整合的 11 条已核验视频主题、FSCC/FS Rules 通行条款及原书第 1–2 章提炼，未逐帧听写原视频音频；具体尺寸与管材规格以当季官方规则书为准。
5. **顺手修复重复监听**：删除 `frontend/app.js` 第 13–17 行重复的 `document.addEventListener('input', ...)` 块（仅保留文件末尾第 242–247 行的那一处）。

---

## 二、数据结构设计（`content/videos/explainers.js`）

- **完整保留**现有 `videoExplainers.BV1hwzZByEHf` 对象（确保 `#watch/50` 零回退）。
- 在同一文件新增 `seriesWorkflows` 与 `videoToSeriesStage`：

### 1. `seriesWorkflows.chassis`
- `slug: 'chassis'`
- `title: '桁架式钢管车架设计全流程'`
- `subtitle: '整合 11 条已核验车架教学视频（含 5 条用户投稿 + 莞翎车队【01】–【08】系列），以 8 阶段交互动画串联“规则保护笼 → 人机样架 → 线框建模 → 坡口焊接 → 模态仿真 → 刚度标定 → 极限工况 → 拓扑优化闭环”'`
- `notice`: 诚实声明文案（说明未逐帧听写音频、具体规格以当季规则书为准）
- `videos`: 精确收录以下 **11 条已核验真实视频**（字段：`bv`, `aid`（若有）, `title`, `uploader`, `durationText`, `durationSec`, `stage` 1..8, `role` 短标签, `userPick` 布尔值；若存在于 `videos.js` 中，运行时通过 `videos.find(v => v.bv === item.bv)?.id` 动态解析站内 `#watch/:id` 链接）：
  1. `BV1Pt411h7zv`（`av41331573`, `梧桐明明桑`, `15:55`, `stage: 1`, `role: '车架启蒙'`, `userPick: true`）— `车架培训1-认识车架`
  2. `BV1hwzZByEHf`（`Hundred_rivers`, `51:56`, `stage: 1`, `role: '规则与保护笼'`, `userPick: true`）— `【01】FSCC莞翎车队关于桁架式钢管车架与座舱安全的规则讲解`
  3. `BV1om6bB5Ea9`（`Hundred_rivers`, `01:11:04`, `stage: 2`, `role: '前置人机工程'`, `userPick: false`）— `【02】FSCC莞翎车队关于车架设计的前置人机工程设计`
  4. `BV1NuyTzxEXe`（`av117774881921312`, `yang哥梦想笑了`, `03:36`, `stage: 2`, `role: '头枕支架设计'`, `userPick: true`）— `大学生方程式头枕支架设计分享`
  5. `BV1144y1W7i7`（`av978351644`, `南昌大学梅老板`, `53:57`, `stage: 3`, `role: '从零画线框'`, `userPick: true`）— `从零开始画赛车01`
  6. `BV12V411H7eL`（`av419230254`, `stovesam`, `57:02`, `stage: 3`, `role: 'CATIA 建模'`, `userPick: true`）— `基于CATIA的FSC车架设计`
  7. `BV1uqFLzVEH5`（`Hundred_rivers`, `01:18:16`, `stage: 4`, `role: '坡口展开图'`, `userPick: false`）— `【03】FSCC莞翎车队关于桁架式钢管车架的设计以及钢管坡口的平面图导出`
  8. `BV1uxFazdEbW`（`Hundred_rivers`, `01:11:40`, `stage: 5`, `role: '模态前处理与仿真'`, `userPick: false`）— `【05】FSCC莞翎车队关于车架模态的前处理以及仿真`
  9. `BV1tbcKzDECN`（`Hundred_rivers`, `28:42`, `stage: 6`, `role: '扭转与弯曲刚度'`, `userPick: false`）— `【06】FSCC莞翎车队关于车架扭转刚度和弯曲刚度的仿真与计算`
  10. `BV1TecKzEEFs`（`Hundred_rivers`, `24:29`, `stage: 7`, `role: '三大极限工况'`, `userPick: false`）— `【07】FSCC莞翎车队关于车架的弯曲工况、急转弯工况、紧急制动工况的仿真`
  11. `BV1pMfnByEUf`（`Hundred_rivers`, `42:17`, `stage: 8`, `role: '结构拓扑优化'`, `userPick: false`）— `【08】FSCC莞翎车队关于桁架式钢管车架结构的拓扑优化设计`
  - 提示：`videos` 数组渲染时同时计算总时长（合计秒数格式化为 `X 小时 Y 分`）并展示在页头徽章/目录抬头中。

- `stages`: 8 个阶段对象（`id: 1..8`, `code: '01'..'08'`, `title`, `shortTitle`, `phase`, `deliverable`, `keywords`, `videoBvs`, `bookRefs`（如 `[['2/2.2.4', '安全包络']]`）, `articleIds`（合法索引，先核对 `articles.js` 长度避免越界）, `cards: { red, blue, green }`）：
  1. `01` `认识车架与规则保护笼`（`定义与合规`，对应 `BV1Pt411h7zv`、`BV1hwzZByEHf`）
  2. `02` `前置人机样架与头枕支架`（`人机封装`，对应 `BV1om6bB5Ea9`、`BV1NuyTzxEXe`）
  3. `03` `空间线框建模与硬点冻结`（`几何建模`，对应 `BV1144y1W7i7`、`BV12V411H7eL`）
  4. `04` `钢管坡口展开与夹具焊接`（`下料制造`，对应 `BV1uqFLzVEH5`）
  5. `05` `有限元前处理与自由模态`（`动态模态`，对应 `BV1uxFazdEbW`）
  6. `06` `扭转刚度与弯曲刚度仿真`（`刚度标定`，对应 `BV1tbcKzDECN`）
  7. `07` `三大极限工况校核`（`强度校核`，对应 `BV1TecKzEEFs`），额外包含 `subModes` 数组（3 个可交互切换子工况：`2g 垂向弯曲`、`1.5g 急转弯侧载`、`1.5g 紧急制动前俯`），每个含 `label`、`desc`、`highlight`。
  8. `08` `拓扑优化、轻量化与车检闭环`（`优化闭环`，对应 `BV1pMfnByEUf`）

- `checks`: 6 项全流程交付自查（`[问题, 核查说明, 原书小节id]`）：覆盖 ① 连续冷弯主环与保护笼 SES、② 头枕三向支撑与 5 秒逃生、③ 节点中心线共点收敛、④ 坡口试拼间隙与焊接三次复测、⑤ 6 阶刚体模态排除与刚度达标、⑥ 三大工况强度校核后回到阶段 01 复核包络。

- `videoToSeriesStage`: 由 `seriesWorkflows.chassis.videos` 自动派生或显式映射，供 `#videos` 卡片和 `#watch/:id` 横幅查询对应阶段号与标题。

---

## 三、8 阶段独立交互动画工程 SVG 图解（`frontend/components/explainer.js`）

新增 `renderChassisWorkflowSvg(stageIndex, subMode = 0)`，统一 `viewBox="0 0 920 440"`，携带 `class="frame-sheet workflow-svg"`、`data-workflow-stage="${stageIndex + 1}"`、`data-submode="${subMode}"`、`role="img"` 和准确中文 `aria-label`。复用工程蓝图网格 `<pattern>`、描边防遮挡中文标签与三色语义（`--red` 主传力/规则红线、`--blue` 基准/几何约束、`--green` 合格/安全区/白话提示），**确保文字之间零重叠、移动端可辨识**：

1. **Stage 01 · 认识车架与规则保护笼**：侧视三段分区（前隔板 IA/AIP、座舱主环/前环、后部动力舱），`.draw` 连续冷弯主环/前环描边、头盔防滚基准线 `≥50 mm` 与 `5s` 独立离车弧线。
2. **Stage 02 · 前置人机样架与头枕支架**：座舱侧视人机封装图，含 5%–95% 车手包络线、踏板行程区、方向盘可达弧与视线锥、座椅倾角、重点高亮的**头枕背板与三向三角支撑支架**、安全带肩带锚点角度带。
3. **Stage 03 · 空间线框建模与硬点冻结**：先悬架/动力硬点锚标（脉冲圆点）→ 再 `.draw` 生成 3D 中心线空间桁架 → 右上角放大镜圆窗对比“理想共点交汇”与“节点偏心 `e` 引起 `M = F × e` 附加弯矩”的脉冲警告。
4. **Stage 04 · 钢管坡口展开与夹具焊接**：左右分栏工程图纸——左侧为立体相贯管端（鱼嘴口/马鞍口相贯线）+ 展开流向箭头；右侧为 1:1 展开坡口纸样板（含正弦曲线展开轮廓）；底部为三步夹具焊接节奏带（`点固定位 → 对称退焊 → 焊前/点固/脱胎三次复测`）。
5. **Stage 05 · 有限元前处理与自由模态**：上方为 1D Beam 梁单元抽线网与节点合并检查点；中部为带平滑正弦起伏动画（CSS `@keyframes ex-oscillate`）的**1 阶弹性扭转/弯曲模态振型示意**；底部为频率避让横条标尺（`≈0 Hz 6 阶刚体模态` → `路面/悬架激振带` → `目标 1 阶弹性模态安全区`）。
6. **Stage 06 · 扭转刚度与弯曲刚度仿真**：前轴/等轴测刚度试验台架示意——后隔板固定三角支座、前减振塔施加反向力偶 `+F / -F`（动态箭头 + 轻微扭转摆动动画 `ex-twist`）、角位移 `θ` 弧标，醒目标注公式卡片 `K_t = (F·L) / θ (N·m/°)` 与底部弯曲挠度/比刚度 `K_t / m` 对比条。
7. **Stage 07 · 三大极限工况校核（支持 `subMode = 0/1/2` 实时切换）**：
   - `0`（**2g 垂向弯曲工况**）：整车对称向下惯性载荷 + 前后轮心垂向反力箭头，高亮下纵梁受拉与上纵梁受压流向。
   - `1`（**1.5g 急转弯侧载工况**）：横侧离心载荷箭头 + 外侧车轮反力放大，高亮侧撞三角网与防滚环横向剪切。
   - `2`（**1.5g 紧急制动前俯工况**）：向前惯性载荷 + 前轴载荷转移峰值箭头，高亮前悬安装点与前隔板区受压传力路径。
8. **Stage 08 · 拓扑优化、轻量化与车检闭环**：低应力冗余杆件渐淡虚线化（`ex-dim`）、主传力路径加粗高亮、分级降壁厚标注（`主结构 → 辅助杆件`），并用一条醒目的动态弧形回流箭头指回 **`01 · 规则/SES 复核`**，形成完整的工程闭环。

---

## 四、统一专题页与全站互链

### 1. 新建 `frontend/pages/series.js`（在 `scripts/build.py` 的 `JS_FILES` 中注册于 `frontend/components/explainer.js` 之后）
- **`renderSeriesPage(slug, initialStage = 1)`**：
  - 使用 `pageHeader('系列·专题', 'CHASSIS WORKFLOW / 11 VIDEOS / 8 STAGES', wf.title, ...)`，右侧 `starBtn('series/' + slug)`，返回 `videos`（「视频课堂」）。
  - 顶部信息条：共 `11` 条视频、总时长自动汇总、`8` 个交互阶段、`6` 项交付自查。
  - `.series-studio` 主体：
    - 诚实声明 `.ex-note`；
    - **8 阶段流程步进导航（`.series-stepper`）**：桌面端 8 栏网格/弹性条，移动端横向可滚动不撑宽页面；每步展示 `01`–`08`、短标题、阶段标签与已读绿点；配 `上一步` / `自动演示` / `下一步` 控制栏；
    - **实时动画 SVG 舞台（`.series-stage`）**：渲染当前阶段标题、交付物标签、Stage 07 专属 3 工况切换按钮（`.stage-submodes`，`data-loadcase="0|1|2"`）、`renderChassisWorkflowSvg`、三色差异化精讲卡（🔴 `规则与交付红线` / 🔵 `工程师底层逻辑` / 🟢 `小白大白话类比`）；
    - **本阶段配套原视频与原书直达区（`.stage-videos`）**：直接列出映射到当前阶段的每条视频卡片（UP 主、时长、角色标签；若在 `videos.js` 内同时提供 `#watch/:id` 详情按钮，以及所有视频通用的 `B 站原帖 ↗` 外链 `target="_blank" rel="noopener noreferrer"`），并附对应 `#chapter/...` 原书小节与合法 `#article/...` 文章链接；
    - **全系列 11 条视频总目录（`.series-playlist`）**：完整列出全部 11 条视频（按阶段 `01→08` 排布），每行含阶段跳跃按钮 `[data-jump-stage="N"]`（点击平滑滚回舞台并切换阶段）、UP、时长、站内详情（若有）及 B 站外链；
    - **6 项全流程交付自查表（`.series-check`）**：`<output>` + `<progress max="6">` + `PRE-CHECK PASS ✓`。
- **`mountSeriesStudio(signal, reduced)`**：
  - 处理 `[data-step]`、`[data-nav]`、`[data-play]`（`7500ms` 自动推进，`reduced` 下禁用）、`[data-loadcase]`（切换 Stage 07 子工况并保留焦点）、`[data-jump-stage]`（目录跳转到指定阶段）、`history.replaceState(null, '', '#series/chassis/' + (index + 1))`、自查进度统计及 `abort`/`pagehide` 定时清理。

### 2. 路由与动效挂接
- `frontend/app.js`：
  - 新增路由分支：
    ```js
    } else if (key === 'series' && seriesWorkflows[num]) {
      main.innerHTML = renderSeriesPage(num, Number(id) || 1);
      tab = 'videos';
    }
    ```
  - 删掉顶部第 13–17 行重复的 `#videoQuery` `input` 监听。
- `frontend/patches/motion.js`：
  - 在 `if ($(".explainer")) mountExplainer(signal, reduced());` 旁追加：
    ```js
    if ($('.series-studio')) mountSeriesStudio(signal, reduced());
    ```

### 3. 全站无死角互链
- `frontend/pages/videos.js`：
  - 将 `.pilot-link` 升级为单行紧凑的专题合集入口（指向 **`#series/chassis`**，文案：`✨ 车架设计全流程合集 · 11 条视频 × 8 阶段交互动画 →`），注意保持移动端 `#videos` 第一张视频卡片的垂直位置 **`< 780px`**！
  - 在 `videoCard(v, grouped)` 中：若 `videoToSeriesStage[v.bv]` 存在，显示紧凑角标直达 `#series/chassis/${stage}`（如 `全流程 · 阶段 01 ↗`）；`BV1hwzZByEHf` 仍保留 `.diagram-badge` 或保证跳转清晰。
  - 在 `renderWatch(i)` 中：若 `videoToSeriesStage[v.bv]` 存在，在 `pageHeader` 正下方渲染醒目的 `.series-jump-banner`（`已整合进《车架设计全流程 · 8 阶段交互动画专题》 · 当前对应阶段 XX · <标题>` + 按钮链接到 `#series/chassis/${stage}`）。保留 `BV1hwzZByEHf` 原有 `.explainer` 模块以确保向后兼容。
- `frontend/pages/home.js`：
  - 在「其二 · 机械与底盘组」`.route-links` 中追加一条直达链接 `<a href="#series/chassis"><span>专题：车架设计全流程（11 视频 · 8 阶段动画）</span>${icon('arrow-right', 14)}</a>`，不改动 `.home-picks .video-card` 顺序与数量。
- `frontend/components/ui.js`：
  - 在 `searchIndex` 中追加 `series/chassis` 与 8 个阶段条目（`series/chassis/1` .. `series/chassis/8`），索引关键词含：`车架全流程`、`系列合集`、`人机样架`、`头枕支架`、`坡口展开`、`鱼嘴口`、`模态分析`、`扭转刚度`、`极限工况`、`拓扑优化`、`莞翎`、`梧桐明明桑`、`南昌大学梅老板`、`stovesam`、`yang哥`。

---

## 五、样式与动效（`frontend/styles/explainer.css`）

- 延续现有图纸暖纸 / 碳纤夜墨 + 朱砂 / 靛青四主题变量与 `ink-wash.css` 纸墨气质；
- 新增 `.series-studio`、`.series-meta`、`.series-stepper`、`.stage-submodes`、`.stage-videos`、`.stage-refs`、`.series-playlist`、`.series-check`、`.series-jump-banner`、`.series-badge` 样式；
- 新增纯 CSS SVG 关键帧动画：`ex-oscillate`（模态波形）、`ex-twist`（刚度扭转摆动）、`ex-unwrap`（坡口展开脉冲）、`ex-dim`（拓扑冗余杆淡化）；
- 在 `html[data-motion="reduced"]` 下冻结 `.series-studio *` 与 `.workflow-svg *` 全部动画并让 `.draw` 直接 `stroke-dashoffset: 0`；
- 响应式：`<= 980px` 调整卡片列数与目录布局；`<= 680px` / `390px` / `320px` 下 `.series-stepper` 横向滚动不产生整页溢出，SVG 文字适当放大保持可读。

---

## 六、构建、QA 校验与记录

1. 运行 `python scripts/build.py`，重新生成 `site/`、`方程式工坊-静态网站.zip` 与 `方程式工坊.html`。
2. 更新 `qa/verify.py`：
   - 将 `OUT = ROOT / "work/v10_preview"`；
   - `check_v9_explainer` 中若原先断言 `.pilot-link` 跳到 `watch/{pilot_id}`，更新为校验 `.pilot-link` 指向 `#series/chassis`，同时继续保留对 `#watch/{pilot_id}` 试点 `.explainer` 的完整回归验证；
   - 新增 `check_v10_series(page, go, snap)`：
     - 打开 `#series/chassis`，断言 8 个阶段按钮、`.series-playlist` 中精确 `11` 条视频条目、无 `undefined`/`[object Object]`；
     - 依次点击 `01`–`08` 所有阶段，断言 `[data-workflow-stage="1..8"]` 渲染、3 张 `.ex-cards > div`、至少 1 个 `.stage-videos a`；
     - 在阶段 `07` 依次点击 `[data-loadcase="0|1|2"]`，断言 `data-submode` 切换且标题变化；
     - 勾选 `.series-check` 全部 6 项，断言显示 `6 / 6` 与 `PRE-CHECK PASS`，然后取消勾选；
     - 从 `#watch/<BV1Pt411h7zv>` 和 `#watch/<BV1om6bB5Ea9>` 验证 `.series-jump-banner` 正确跳转到 `#series/chassis/1` 和 `#series/chassis/2`；
     - `Ctrl+K` 搜索 `"坡口展开"` 与 `"拓扑优化"` 均命中 `#series/chassis/...`；
     - 切换到 `390×844` 移动端视口访问 `#series/chassis`，断言零横向溢出；
     - 截取并保存截图：`series_stage1_rules.png`、`series_stage2_ergo.png`、`series_stage4_notch.png`、`series_stage5_modal.png`、`series_stage6_stiffness.png`、`series_stage7_loadcases.png`、`series_stage8_topo.png`、`mobile_series.png`；
   - 在 `qaRoutes` 中加入 `'series/chassis'` 与 `'series/chassis/1'`..`'8'`。
3. 运行 `python qa/verify.py` 必须 **exit 0**，确认零控制台/请求错误、保护文件 SHA-256 一致、精确 `34` 张 WebP 且 `方程式工坊.html < 4.4 MB`。
4. 在 `qa/badcases.md` 末尾追加简洁的 v10 验收摘要。
