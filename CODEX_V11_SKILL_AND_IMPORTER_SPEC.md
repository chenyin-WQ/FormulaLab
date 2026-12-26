# Formula Lab v11 — 多系列全流程专题（车架 28 + 空动 11）、快速链接导入分析模块与可复用 Skill（Codex 高强度实施规范）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 本次任务由 Codex CLI（`gpt-6.3-astra`，`--effort high`）一次性高质量完成四大模块：
> 1. **同系列视频整合升级**：扩充 `#series/chassis` 至 **28 条已核验视频**（新增 5 条用户投稿解析出的车架相关视频及其 B 站官方合集 `ugc_season` 全部同系列剧集），并支持「按设计阶段 01→08 / 按同系列合集分组」一键切换；
> 2. **新增空动全流程专题 `#series/aero`**：整合 **11 条已核验视频**（《赛博算命》第一季 001–009 全集 + `从零开始画赛车09（空套01）` + 站内总榜 `#01` `天印泠风车队` 空套入门教程），配 **6 阶段独立交互动画 SVG**（含阶段 05 压力中心 CoP 三模式实时切换）；
> 3. **新增快速视频链接导入与分析模块**：离线前端工作台 **`#import`**（支持粘贴 B 站分享文案 / `b23.tv` / `BV` / `av` / 完整链接，本地解析分类、映射到系列阶段、保存至 `localStorage` 并实时汇入 `#series` 与 `#videos`、导出 JSON、复制 CLI 命令）+ 联网解析命令行工具 **`scripts/import_video.py`**；
> 4. **打磨可复用 Skill `fsae-video-series-studio`**：创建于 `.agents/skills/fsae-video-series-studio/`（含 `SKILL.md` 与 `references/schema-and-svg-guide.md`）。

---

## 一、硬性约束与禁区（必须严格遵守）

1. **禁止修改以下受保护文件（SHA-256 写入 `qa/verify.py`）**：
   - `backup_gpt_v1/`
   - `content/videos/videos.js`
   - `content/articles/articles.js`
   - `content/book-toc/toc.js`
2. **严禁改动顶部 `<header><nav>` 链接数量**：`qa/verify.py` 强制校验 `$$('header nav a').length === 6`。新入口 `#series/chassis`、`#series/aero`、`#import` 放在 `#videos`、`#series`、`#home` 与 `Ctrl+K` 搜索中。
3. **零新增位图资源**：纯内联 SVG + CSS + JS；`assets/` 中 WebP 精确保持 **`34`** 张；离线单文件 `方程式工坊.html` 体积 **`< 4.4 MB`**。
4. **完全离线无外网请求**：浏览器端 `#import` 严禁在页面加载或分析按钮点击时发起任何 `http:`/`https:` 请求（`qa/verify.py` 在 `offline=True` 下检测并拦截所有外网请求）。真实 B 站 API 与短链重定向解析由本地 CLI `scripts/import_video.py` 承担。
5. **保留全部 v1–v10 不变量**：
   - 四主题 AA+ 对比度（`light/dark × cinnabar/indigo`）；
   - 八档视口零横向溢出（`320 / 360 / 390 / 768 / 980 / 981 / 1024 / 1440px`）；
   - 首页风洞 Canvas `60.0 fps` 与水墨背景 `ink-wash.css` 完整保留；
   - `390px` 移动端 `#videos` 第一张卡片 `top < 780`；
   - `html[data-motion="reduced"]` 下冻结全部 CSS/SVG 动画并直接展示最终几何，禁用自动演示；
   - 完整保留 `#watch/50`（`BV1hwzZByEHf`）原 6 步图解；
   - 诚实声明：所有图解均依据公开标题、合集结构、FSCC/FS Rules 与原书提炼，未逐帧听写原视频音频。

---

## 二、已实时核验的 B 站视频与官方合集（`content/videos/explainers.js`）

以下元数据已通过 `https://api.bilibili.com/x/web-interface/view` 实时核验，**严禁改写或杜撰任何 BV 号/标题/时长**。

### A. 扩充 `seriesWorkflows.chassis`（合计 **28 条**唯一视频）
为原有 **11 条**视频补全 `seriesGroup` 字段（`'莞翎车队【01–08】'` / `'从零开始画赛车'` / `'单期专题'`），并新增以下 **17 条**已核验视频：

- **Stage 01 · 认识车架与规则保护笼**（新增 1 条）：
  1. `BV1MuUPzYEHx`（`aid: 117787783596304`, `uploader: '在风中慢慢走'`, `durationText: '01:29'`, `durationSec: 89`, `stage: 1`, `role: '设计顺序总览'`, `seriesGroup: '单期专题'`, `userPick: true`）— `车架的设计顺序是如何的，如有问题 欢迎各位大佬指教`
- **Stage 02 · 前置人机样架与头枕支架**（新增 4 条）：
  2. `BV1xY4y1Q7kA`（`aid: 654049242`, `uploader: 'paul_wei'`, `durationText: '15:23'`, `durationSec: 923`, `stage: 2`, `role: 'RAMSIS 人体优化'`, `seriesGroup: '单期专题'`, `userPick: true`）— `FSAE-人体优化-RAMSIS`
  3. `BV1RP4y1P7rm`（`uploader: '南昌大学梅老板'`, `durationText: '01:14:43'`, `durationSec: 4483`, `stage: 2`, `role: '参数化座椅 01'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车10（福利案例参数化座椅建模01）`
  4. `BV1H34y1q7aF`（`uploader: '南昌大学梅老板'`, `durationText: '59:32'`, `durationSec: 3572`, `stage: 2`, `role: '参数化座椅 02'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车11（福利案例参数化座椅建模02）`
  5. `BV1Fb4y1E7zo`（`uploader: '南昌大学梅老板'`, `durationText: '01:18:50'`, `durationSec: 4730`, `stage: 2`, `role: '参数化座椅 03'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车12（福利案例参数化座椅建模03）`
- **Stage 03 · 空间线框建模与硬点冻结**（新增 9 条）：
  6. `BV1TctVzMEQY`（`uploader: 'sleepy-beluga'`, `durationText: '14:50'`, `durationSec: 890`, `stage: 3`, `role: '速成 01 · 基座标'`, `seriesGroup: 'FSAE 车架速成'`, `userPick: false`）— `fsae车架速成01:基座标`
  7. `BV1EKS1BSEv7`（`uploader: 'sleepy-beluga'`, `durationText: '19:13'`, `durationSec: 1153`, `stage: 3`, `role: '速成 02 · 车架建模'`, `seriesGroup: 'FSAE 车架速成'`, `userPick: false`）— `fsae车架速成02：车架建模`
  8. `BV1pS4y1o7bD`（`uploader: '南昌大学梅老板'`, `durationText: '46:47'`, `durationSec: 2807`, `stage: 3`, `role: '从零画赛车 02'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车02`
  9. `BV1pP4y177i8`（`uploader: '南昌大学梅老板'`, `durationText: '38:07'`, `durationSec: 2287`, `stage: 3`, `role: '从零画赛车 03'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车03`
  10. `BV1v34y1i7Gd`（`aid: 808256741`, `uploader: '南昌大学梅老板'`, `durationText: '41:46'`, `durationSec: 2506`, `stage: 3`, `role: '从零画赛车 04'`, `seriesGroup: '从零开始画赛车'`, `userPick: true`）— `从零开始画赛车04`
  11. `BV1y34y1i75F`（`uploader: '南昌大学梅老板'`, `durationText: '01:02:17'`, `durationSec: 3737`, `stage: 3`, `role: '从零画赛车 05'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车05`
  12. `BV1Ca41127Tv`（`uploader: '南昌大学梅老板'`, `durationText: '01:07:19'`, `durationSec: 4039`, `stage: 3`, `role: '从零画赛车 06'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车06`
  13. `BV1mT4y1C7z2`（`uploader: '南昌大学梅老板'`, `durationText: '59:51'`, `durationSec: 3591`, `stage: 3`, `role: '从零画赛车 07'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车07`
  14. `BV1wL411F7Cp`（`uploader: '南昌大学梅老板'`, `durationText: '38:07'`, `durationSec: 2287`, `stage: 3`, `role: '从零画赛车 08'`, `seriesGroup: '从零开始画赛车'`, `userPick: false`）— `从零开始画赛车08`
- **Stage 04 · 钢管坡口展开与夹具焊接**（新增 3 条）：
  15. `BV1a7b1zzEHX`（`uploader: 'sleepy-beluga'`, `durationText: '10:06'`, `durationSec: 606`, `stage: 4`, `role: 'CATIA 钢管剖口'`, `seriesGroup: 'FSAE 车架速成'`, `userPick: false`）— `如何利用catia制作钢管剖口`
  16. `BV1Tx9iBSERA`（`aid: 116494612564650`, `uploader: 'sleepy-beluga'`, `durationText: '13:31'`, `durationSec: 811`, `stage: 4`, `role: '速成 03 · 车架夹具'`, `seriesGroup: 'FSAE 车架速成'`, `userPick: true`）— `fsae车架速成03：车架夹具设计`
  17. `BV19HGczgEMX`（`uploader: 'sleepy-beluga'`, `durationText: '00:41'`, `durationSec: 41`, `stage: 4`, `role: '40h 加工实录'`, `seriesGroup: 'FSAE 车架速成'`, `userPick: false`）— `合工大越影车队三人40小时从0到1速通车架加工（摄于25年04月25日）`

> 同步更新 `stages[0..3].videoBvs`，并确保 `videoToSeriesStage` 自动覆盖所有内置 `seriesWorkflows` 视频（含 `aero`）。

### B. 新增 `seriesWorkflows.aero`（合计 **11 条**唯一视频 · **6 阶段**交互动画）
- `slug: 'aero'`
- `diagram: 'aero'`
- `title: 'FSAE 空气动力学套件设计与评审全流程'`
- `subtitle: '整合《赛博算命》第一季 001–009 全集、从零画赛车空套建模及天印泠风车队入门教程共 11 条视频，以 6 阶段交互动画串联“规则盒权衡 → 多段翼缝隙流 → 前翼外洗 → 侧箱与扩散器 → 压力中心 CoP 平衡 → CFD 与赛道标定闭环”'`
- `notice`: 诚实声明文案（未逐帧听写音频；图解仅作教学认知与概念评审参考；规则盒尺寸以当季官方规则为准）
- **11 条已核验视频**：
  1. `BV1tf4y1F7RL`（`uploader: '天印泠风车队'`, `durationText: '48:18'`, `durationSec: 2898`, `stage: 1`, `role: '空套入门总览'`, `seriesGroup: '车队入门与建模'`, `userPick: false`）— `车身空套组-空气动力学套件入门教程`（站内总榜 `#01`，`id: 11`）
  2. `BV1aByXzAEPe`（`aid: 117666232666646`, `uploader: '战术二狗子'`, `durationText: '41:19'`, `durationSec: 2479`, `stage: 1`, `role: '赛博算命 001'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: true`）— `大型连续剧-FSAE赛车空气动力学【赛博算命】第001期`
  3. `BV1Kb4y1n7Yt`（`uploader: '南昌大学梅老板'`, `durationText: '01:06:30'`, `durationSec: 3990`, `stage: 2`, `role: '空套 01 建模'`, `seriesGroup: '车队入门与建模'`, `userPick: false`）— `从零开始画赛车09（空套01）`
  4. `BV1XKyfzEEWe`（`uploader: '战术二狗子'`, `durationText: '24:00'`, `durationSec: 1440`, `stage: 3`, `role: '赛博算命 002'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE赛车空气动力学【赛博算命】+【赛博要饭】第002期`
  5. `BV1gFyrz8EME`（`uploader: '战术二狗子'`, `durationText: '55:21'`, `durationSec: 3321`, `stage: 3`, `role: '赛博算命 003 · 北理/UIUC'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE空气动力学【赛博算命】-003期-2026北理电车+油车+UIUC概念车`
  6. `BV1KpySz2E7a`（`uploader: '战术二狗子'`, `durationText: '51:25'`, `durationSec: 3085`, `stage: 4`, `role: '赛博算命 004 · 北京大区'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE空气动力学【赛博算命】-004期-疑似北京大区集合`
  7. `BV1X91WzpEsK`（`uploader: '战术二狗子'`, `durationText: '49:19'`, `durationSec: 2959`, `stage: 4`, `role: '赛博算命 005 · 同济/上交'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE赛车空气动力学【赛博算命】005期-同济油车&上交油电`
  8. `BV1Pk1uzvE1Q`（`uploader: '战术二狗子'`, `durationText: '01:02:52'`, `durationSec: 3772`, `stage: 5`, `role: '赛博算命 006 · 多校合评'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE赛车空气动力学【赛博算命】-006期 南京理工/利物浦/北航/广东工业/安工程/不知名投稿`
  9. `BV1di1QzBEJQ`（`uploader: '战术二狗子'`, `durationText: '46:52'`, `durationSec: 2812`, `stage: 5`, `role: '赛博算命 007 · 帝国理工新规'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE赛车空气动力学【赛博算命】-007期 帝国理工新规车/`
  10. `BV1891Yz5EfG`（`uploader: '战术二狗子'`, `durationText: '50:50'`, `durationSec: 3050`, `stage: 6`, `role: '赛博算命 008 · 闽台大区'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE赛车空气动力学【赛博算命】008期-福建与台湾海峡大区合集`
  11. `BV1TKk6zSESU`（`uploader: '战术二狗子'`, `durationText: '47:09'`, `durationSec: 2829`, `stage: 6`, `role: '赛博算命 009 · 第一季完结'`, `seriesGroup: 'FSAE 空动【赛博算命】第一季'`, `userPick: false`）— `大型连续剧-FSAE赛车空气动力学【赛博算命】009-第一季完结`

- **6 个空动阶段**（`bookRefs` 指向第 `9` 章合法小节，先核对 `toc.js` 避免无效链接；`articleIds` 指向合法空动精读文章，先核对 `articles.js`）：
  1. `01` `目标权衡与规则盒约束`（阶段：`立项与合规`）
  2. `02` `翼型筛选与多段翼缝隙流`（阶段：`气动元件`）
  3. `03` `前翼端板与前轮尾流管理`（阶段：`前部流场`）
  4. `04` `侧箱散热通道与底板扩散器`（阶段：`中部与底板`）
  5. `05` `尾翼载荷平衡与压力中心 CoP`（阶段：`整车平衡`，含 `subModes` 3 项可交互工况：`平衡基线 · CoP ≈ CoG` / `前翼过强 · 偏前过转` / `尾翼过强 · 偏后推头`）
  6. `06` `CFD 复盘、赛博算命与赛道标定`（阶段：`验证闭环`）
- **6 项空动交付自查**：覆盖规则盒包络与安装强度、多段翼缝隙不失速、前轮尾流外洗导流、散热进出风面积与扩散器喉道、CoP 相对 CoG 位置核查、毛线/滑行测试回到阶段 01 迭代。

---

## 三、空动 6 阶段独立交互动画 SVG（`frontend/components/explainer.js`）

新增 `renderAeroWorkflowSvg(stageIndex, subMode = 0)`（与 `renderChassisWorkflowSvg` 并列，均注册到 `workflowDiagramRenderers = { frame: renderChassisWorkflowSvg, aero: renderAeroWorkflowSvg }`），统一 `viewBox="0 0 920 440"`、`class="frame-sheet workflow-svg"`、`data-workflow-stage="${stageIndex + 1}"`、`data-submode="${subMode}"`、描边防遮挡中文标签、三色语义一致、零文字重叠：

1. **Stage 01 · 目标权衡与规则盒约束**：侧视 FSAE 车身虚线规则盒（前翼区 / 侧箱区 / 尾翼区）+ 右侧紧凑 `CL / CD` 下压力–阻力–增重三向权衡条。
2. **Stage 02 · 翼型筛选与多段翼缝隙流**：放大的三段式倒置翼型剖面（主翼 + 一级襟翼 + 二级襟翼），动态 `.flow` 加速流线穿过缝隙（Slot Gap）贴附下表面并对比失速风险点。
3. **Stage 03 · 前翼端板与前轮尾流管理**：俯视前半车示意——前翼多段襟翼与外倾端板、动态外洗涡流线将脏气流绕开前轮外侧、保护后方底板入口洁净区。
4. **Stage 04 · 侧箱散热通道与底板扩散器**：纵剖面流场图——上方水箱散热内部导风通道 + 下方底板文丘里喉道（低压吸地示意）与后扩散器扩压恢复梯度。
5. **Stage 05 · 尾翼载荷平衡与压力中心 CoP（交互 3 模式 `subMode = 0|1|2`）**：整车侧视 + 前后翼下压力矢量箭头长度随模式变化 + 质心 `CoG` 固定标 + 压力中心 `CoP` 标记动态平移并提示 `中性平衡 / 偏前易过转 / 偏后易推头`。
6. **Stage 06 · CFD 复盘、赛博算命与赛道标定**：三步校验链（`网格 / y+ 复核` → `多队方案对照评审` → `毛线贴片 / 滑行标定`）+ 动态回流弧线指回 **`01 · 规则盒与目标复核`**，形成设计闭环。

---

## 四、升级多系列专题页（`frontend/pages/series.js`）

1. **顶部系列切换栏（`.series-switch`）**：
   - 一键切换：`车架设计全流程（含本地导入计数）`（`#series/chassis`） / `空动套件全流程`（`#series/aero`） / `＋ 快速导入分析视频`（`#import`）。
2. **动态融合本地导入视频**：
   - 运行时读取 `getImportedVideos()`（`localStorage['fl_imported_videos']`），将用户导入并归属到当前 `slug` 的视频无缝合并进该阶段 `.stage-videos` 与总目录 `.series-playlist`（标记 `本地导入` 徽章并支持一键删除）。
3. **总目录双视图切换（`.playlist-switch`）**：
   - **`按设计阶段 01→N`**（默认）：严格按工程阶段顺序排布；
   - **`按同系列合集分组`**：自动按 `seriesGroup` 聚合（如「莞翎车队【01–08】」、「从零开始画赛车」、「FSAE 车架速成」、「FSAE 空动【赛博算命】第一季」、「单期专题」、「本地导入」），让同一 UP 主/系列视频整齐聚在一起，每组显示条数与总时长！
4. **`mountSeriesStudio(signal, reduced)`**：
   - 使用 `wf.diagram` 分发渲染 `workflowDiagramRenderers[wf.diagram]`；
   - 支持 Stage 07（车架）与 Stage 05（空动）的 `[data-loadcase]` 交互切换；
   - 支持 `[data-playlist-view="stage|group"]` 切换总目录视图且不丢失滚动与焦点；
   - 支持删除本机导入视频 `[data-remove-import]` 后立即重绘当前专题页；
   - 保持 `history.replaceState` 同步 `#series/${wf.slug}/${stage}` 与 `reduced` 模式冻结全部动画。

---

## 五、快速视频链接导入与分析模块

### 1. 前端离线工作台：`frontend/pages/importer.js`（在 `scripts/build.py` 的 `JS_FILES` 中注册于 `frontend/pages/series.js` 之后）
- 路由 **`#import`**（`frontend/app.js` 中 `tab = 'videos'`，`frontend/patches/motion.js` 中挂接 `mountImporter(signal)`）。
- 界面组成：
  - `pageHeader('视频·导入', 'LINK IMPORTER / OFFLINE ANALYZER', '快速导入与分析 B 站视频', ...)`，返回 `videos`。
  - **输入区**：多行 `<textarea id="importInput">`（支持直接粘贴 B 站手机/网页分享文案，如 `【标题-哔哩哔哩】 https://b23.tv/xxx`、裸 `BV` 号、`av` 号或完整链接，支持一次粘贴多条）、`填入示例` 按钮、`立即分析` 按钮、`清空` 按钮。
  - **离线规则引擎 `analyzeVideoInput(raw)`**（零网络请求）：
    - 自动提取：`title`（若从分享文案识别出 `【...】` 去掉末尾 `-哔哩哔哩`）、`bv`、`aid`、`shortUrl`（`b23.tv/...`）、`canonicalUrl`、集数标识（如 `01` / `03` / `第001期`）；
    - 自动去重：对照内置 `videos.js`、`seriesWorkflows` 与已保存的 `fl_imported_videos`，标出 `站内已有` / `全新待导入`；
    - 关键词与同义词智能分类：映射 `chapter`（1–10）、推荐专题 `targetSeries`（`chassis` / `aero` / `standalone`）、推荐阶段 `stage`（车架 `1–8` / 空动 `1–6`）、推荐合集名 `seriesGroup`、匹配标签、原书 `#chapter/...` 入口、最相关 3 条站内视频 `#watch/:id`。
  - **交互分析结果卡（`.import-preview`）**：每条解析结果支持编辑标题、UP 主、时长、目标专题、对应阶段、合集名称与备注；提供 **「保存到本地合集」**、**「导出 JSON」**（触发 Blob 下载）与 **「复制 CLI 解析命令」**（`python scripts/import_video.py "..."` 供本机联网抓取真实时长、UP 主和 `ugc_season` 全集）。
  - **我的本地导入库（`.imported-library`）**：持久化于 `localStorage['fl_imported_videos']`，显示全部已导入条目、直达专题阶段按钮、`导出全部 JSON`、`清空本地导入` 与单条删除按钮。
  - **#videos 入口互链**：把 `#videos` 页的 `.pilot-link` 区域改为紧凑双入口横条 `.videos-hub-bar`（左：`🎬 系列全流程专题 · 车架(28) / 空动(11)` → `#series/chassis`，空动短链 `#series/aero`；右：`＋ 快速导入分析视频` → `#import`），**注意控制移动端高度确保 `390px` 首张视频卡片 `top < 780`**！并在 `#videos` 有本地导入记录时展示紧凑的 `我的本地导入` 条带。
  - **`Ctrl+K` 搜索**：索引 `#series/aero` 与 6 个空动阶段（关键词含 `空动全流程`、`赛博算命`、`战术二狗子`、`翼型`、`缝隙流`、`扩散器`、`压力中心`、`CoP`、`端板`）、车架新增视频关键词（`RAMSIS`、`夹具设计`、`基座标`、`钢管剖口`、`参数化座椅`、`从零开始画赛车`），以及 `#import`（`导入分析`、`粘贴链接`、`b23.tv`）。

### 2. 联网解析命令行工具：`scripts/import_video.py`
- 纯 Python 标准库（`urllib.request`、`json`、`re`、`argparse`、`datetime`、`pathlib`），无第三方依赖。
- 支持输入：`b23.tv` 短链、完整 `bilibili.com/video/BV...` / `av...` 链接、裸 `BV` / `av` 号、或整段分享文案（支持多参数批处理）。
- 功能：跟随短链重定向 → 请求 `https://api.bilibili.com/x/web-interface/view` 获取标题、UP 主、时长、发布日期、播放/收藏/点赞/投币数、`ugc_season` 官方合集及全集列表 → 运行与前端一致的 FSAE 系统与阶段分类 → 支持 `--json`、`--md`、`--save-json <path>`、`--dry-run` 与清晰的 `--help`（禁止自动修改受保护的 `videos.js`）。

---

## 六、打磨可复用 Skill（`.agents/skills/fsae-video-series-studio/`）

1. **`.agents/skills/fsae-video-series-studio/SKILL.md`**：
   - 标准 YAML frontmatter（`name: fsae-video-series-studio`，清晰的触发条件 `description`：中英文覆盖“整合 B 站系列视频、做设计全流程动画图解、新增 Formula Lab 系列专题、导入视频链接分析”）。
   - 精炼可执行的 6 步工作流：
     1. 链接解析与合集发现（调用 `scripts/import_video.py`，绝不编造 BV/逐帧文稿）
     2. 同系列聚类与 6–8 阶段工程闭环拆解（规则/输入 → 建模/实施 → 仿真/验证 → 优化闭环）
     3. 数据写入规范（`seriesWorkflows` + `videoToSeriesStage`，保护 `videos.js`/`articles.js`/`toc.js` SHA-256）
     4. 交互式工程 SVG 蓝图准则（`viewBox="0 0 920 440"`、三色语义、子工况切换、文字零重叠、`data-motion="reduced"` 冻结）
     5. 红/蓝/绿三色精讲文案与诚实声明模板
     6. 构建（`scripts/build.py`）、自动化 QA（`qa/verify.py`）、逐张截图目检与 Git 同步
2. **`.agents/skills/fsae-video-series-studio/references/schema-and-svg-guide.md`**：
   - 完整 `seriesWorkflows` JS Schema 样例、SVG 坐标安全区与移动端可读性清单、Playwright QA 断言模板及常见坑位速查。

---

## 七、构建、QA 校验与验收

1. 运行 `python scripts/build.py` 重建 `site/`、`方程式工坊-静态网站.zip` 与 `方程式工坊.html`。
2. 验证 `python scripts/import_video.py --help` 退出 0，并用 `--dry-run` 验证分享文案离线提取逻辑（若沙箱无外网，不强制联网请求）。
3. 更新 `qa/verify.py`：
   - `OUT = ROOT / "work/v11_preview"`；
   - 更新 `check_v10_series`：适配车架 **28 条**视频、测试 `.playlist-switch` 切换「按设计阶段」与「按同系列合集分组」，截取 `series_chassis_grouped.png`；
   - 新增 `check_v11_aero_and_importer(page, go, snap)`：
     - 验证 `#series/aero`：6 个阶段按钮、11 条视频、切换至 Stage 05 依次点击 `[data-loadcase="0|1|2"]` 校验 `data-submode` 与标题更新、勾选 6 项自查显示 `6 / 6` 与 `PRE-CHECK PASS`、切换回 `#series/chassis` 再切回 `#series/aero`；
     - 验证 `#import`：粘贴包含 `b23.tv` 与 `BV` 的多行分享文案，点击立即分析，断言识别数量 `>= 2`、自动推荐正确专题/阶段、**零外部 HTTP 请求**、点击「保存到本地合集」后能在 `#series/chassis` 或 `#series/aero` 总目录看见 `本地导入` 条目，再通过删除/清空恢复干净状态；
     - 验证 `Ctrl+K` 搜索 `"赛博算命"`、`"压力中心"`、`"RAMSIS"`、`"夹具设计"`、`"导入分析"` 全部命中正确路由；
     - 验证 `390×844` 移动端 `#series/aero`、`#import`、`#videos` 零横向溢出（且 `#videos` 首卡 `top < 780`）；
     - 截取并保存：`series_aero_stage2_slot.png`、`series_aero_stage5_cop.png`、`series_chassis_grouped.png`、`importer_desktop.png`、`mobile_aero.png`、`mobile_importer.png`；
   - 在 `qaRoutes` 加入 `'series/aero'`、`'series/aero/1'`..`'6'` 与 `'import'`。
4. 运行 `python qa/verify.py` 必须 **exit 0**，并在 `qa/badcases.md` 末尾追加简洁的 v11 验收记录。
