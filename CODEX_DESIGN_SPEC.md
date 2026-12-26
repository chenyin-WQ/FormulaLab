# Codex CLI 施工规范：方程式工坊（Formula Lab）高质量抓取、排序与终极打磨

> 请使用 **高思考强度（high）** 严格按本规范在工作区 `D:\gpt工作区\科普视频\FormulaLab` 内完成实测抓取、质量筛选、量化排序、前端升级、重新打包与自动化 QA 验收。

---

## 一、工作区现状与硬性约束

1. **基线目录**：`D:\gpt工作区\科普视频\FormulaLab\`
   - `backup_gpt_v1/`：GPT 初版完整备份，**严禁修改或删除**。
   - 现有模块化 v2 结构（务必延续小文件夹强隔离，不要把数据和视图混写回单文件）：
     - `content/book-toc/`：`toc.js`（原书 186 节目录 + Lucide SVG 图标 + 10 卷元信息）与 `guides.js`（10 卷导读任务与参考来源）。
     - `content/articles/articles.js`：已有 10 篇经全文通读核验的中文新手精读文章（来源：`DesignJudges.com` + `BITFSAE`）。
     - `content/videos/videos.js`：现有 12 条 B 站视频标签池（已预留 `verified` / `watchFrom` / `editorNote` / `qualityScore` 字段）。
     - `content/notices/notices.js`：「告示」弹窗 3 个 Tab 数据（`规则红线` / `备赛节点` / `免费资源`）。
     - `calculators/core/tools.js` & `calculators/charts/charts.js`：8 个带经验区间标尺与滑块的计算器 + 2 张交互 SVG 权衡图（轮胎载荷敏感性 / 空套速度权衡）。
     - `frontend/tokens/theme.css`、`frontend/styles/{layout,responsive}.css`、`frontend/components/ui.js`、`frontend/pages/{home,articles,topics,tools,videos,misc}.js`、`frontend/patches/media-pdf.js`、`frontend/app.js`、`frontend/index.template.html`。
     - `scripts/build.py`：一键构建离线单文件 `方程式工坊.html`、静态站 `site/` 与 `方程式工坊-静态网站.zip`。
     - `qa/verify.py`：Python Playwright + Chrome 自动化测试与多端截图脚本。
2. **离线与原书关联约束（不可破坏）**：
   - 必须保持纯原生 HTML/CSS/JS（无 ES `import`/`export`，无运行时 `fetch()`），双击 `方程式工坊.html` 可完全离线使用。
   - 必须保留桌面原书 `C:\Users\dow\Desktop\大学生方程式赛车设计.pdf`（367 页、10 章、186 节）的自动关联与 `#page=XX` 精准跳页。
   - 单文件 `方程式工坊.html` 必须延续 `scripts/build.py` 的单实例 base64 注入方式（CSS `--img-*` + JS `__CAR_URI`），最终体积建议控制在 **< 2.5 MB**。
3. **视觉红线（对标 `https://tiangongkaiwuai.cn/` 天工开物）**：
   - 延续 **「图纸暖纸 `#f4f1ea` / 碳纤夜墨 `#0b0c0f`」双主题 + 「赛红朱砂 / 风洞靛青」双点缀色**。
   - 延续 1px 极细线框、双横线标题分割、竖排卷标印章（`white-space: nowrap` 单列竖排，禁止折成双列）、等宽数字对齐（`tabular-nums`）。
   - **绝对禁止对 `car.webp`、`garage.webp`、`lessons.webp` 使用 `filter: invert(1)`！**（深色模式下 `car.webp` 必须保留亮纸档案图版托底）。
   - 保留首页暗底工作室 Hero + 4 张微倾斜暗色玻璃态支柱卡 + 暗底拼贴横幅 + 吸顶目录 + 双栏「告示」弹窗 + 一键复制 Markdown。
4. **真实性红线**：
   - **严禁编造任何 B 站 BV 号、播放量、点赞收藏数、UP主名称、视频时长、文章 URL 或文章内容。**
   - 每一条新增视频/文章必须经过脚本实际 HTTP 请求核验（可访问且解析到真实元数据/正文），并记录真实 `verifiedDate`。

---

## 二、核心任务 1：真正抓取、严筛并量化排序 B 站高质量方程式赛车视频

请编写并运行可复用的抓取与校验脚本放在 `scripts/video-curator/`（例如 `curate_bilibili.py`），输出审计数据到 `scripts/video-curator/raw_candidates.json` 与 `scripts/video-curator/curation_report.md`，最终写入 `content/videos/videos.js`。

### 1. 抓取范围（覆盖全部 10 大系统）
对以下 10 个子系统分别构造真实 B 站公开搜索词并抓取候选列表（可尝试 `https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=...` 与视频详情接口 `https://api.bilibili.com/x/web-interface/view?bvid=...`，带正常 `User-Agent`、`Referer: https://www.bilibili.com/`、节流延时；若遇到风控/WBI 校验，可按公开免登录方式降级或记录具体响应，**禁止绕过 CAPTCHA/反爬验证**）：
1. 总体布置（`FSAE 总体布置` / `大学生方程式 整车设计`）
2. 车架结构（`FSAE 车架设计` / `大学生方程式 车架焊接` / `SES 车架`）
3. 轮胎与动力学（`FSAE 轮胎` / `赛车载荷转移` / `车辆动力学 入门`）
4. 悬架与转向（`FSAE 悬架设计` / `双叉臂 悬架几何` / `Adams 悬架`）
5. 制动系统（`FSAE 制动设计` / `方程式 刹车 踏板`）
6. 发动机与动力总成（`FSAE 进气 稳压腔` / `大学生方程式 动力 冷却` / `CBR600 FSAE`）
7. 传动与轮边（`FSAE 轮边` / `差速器 链传动` / `立柱 轮毂 设计`）
8. 电子与数采（`FSAE 数采` / `大学生方程式 电控` / `遥测 CAN`）
9. 空气动力学与 CFD（`FSAE 空气动力学` / `FSAE CFD Fluent` / `STAR-CCM+ 赛车`）
10. 驾驶与测试（`大学生方程式 八字绕环` / `FSAE 耐久` / `赛车测试 调校`）

### 2. 严格质量过滤标准
- **核验通过**：BV 号真实存在、`view` 接口返回 `code == 0`、可读取真实标题、UP主、时长、播放/点赞/投币/收藏/简介。
- **直接剔除**：纯卡点 BGM 剪辑、几十秒无讲解炫技短视频、纯招聘宣传片、标题党、与 FSAE/FSC 无关的 F1 八卦或游戏视频。
- **高优先加权**：
  - 高校方程式车队官方/老队员培训课与复盘（如清华、同济、吉大、北理工、合工大、哈工大、天印泠风、广工、湖大、重理工等）；
  - 可实操工程软件教学（SolidWorks / CATIA / ANSYS / Adams / Fluent / STAR-CCM+ / MATLAB）；
  - 国际权威科普汉化（OptimumG、DesignJudges、Engineering Explained、Formula Student Germany 等）；
  - 真实加工装配与台架/赛道测试记录。

### 3. 量化评分与排序规则（对标天工开物「阶梯榜 / 精选排行」）
- 目标数量：**24–36 条真实核验高质量视频**，且 **10 个系统每个至少覆盖 2 条**（尽量 2–4 条）。
- 保留并重新核验原有 12 条视频；若某条已失效或质量远不如新抓结果，在 `curation_report.md` 如实注明并替换或降级。
- **100 分透明量化评分模型**（写入字段 `scoreBreakdown` 与 `qualityScore`）：
  - `干货密度 (0–40)`：是否讲透原理/设计流程/参数/避坑，基于标题、简介、时长（培训课通常 5–90 分钟）客观评估；
  - `新手友好度 (0–25)`：零基础能否听懂、中文讲解/字幕友好度；
  - `工程实操性 (0–20)`：能否直接指导建模、仿真、加工、装配或测试；
  - `社区认可度 (0–15)`：根据真实 **收藏/播放比（含点赞比）** 与播放规模归一化打分，防止单纯刷播放量的浅内容霸榜。
- **分级与排序**：
  - `tier`：`S级·必看`（≥84 分） / `A级·推荐`（72–83 分） / `B级·拓展`（<72 分）
  - `level`：`零基础` / `低门槛` / `进阶`
  - `overallRank`（全站总榜排名 1..N）与 `chapterRank`（该系统内排名）
  - 必含真实字段：`bv`, `title`, `uploader`, `durationSec`, `durationText`, `pubDate`, `views`, `likes`, `favorites`, `coins`, `favRate`, `chapter`, `sectionId`, `tags`, `verified: true`, `verifiedDate: "2026-12-26"`, `watchFrom`（仅在有明确依据时填写，不瞎编）, `editorNote`（真诚克制的一句话“实测点评”：讲清为什么值得看 & 有什么局限/注意事项）。

### 4. 视频课堂 UI 升级（`frontend/pages/videos.js` & 样式）
借鉴天工开物 `/models` 的「阶梯榜 / 筛选」体验：
- 新增视图切换：**`阶梯总榜`（按 `qualityScore` 降序显示 S/A/B 梯队与排名印章）** | **`按系统分组`（10 个卷册各列 Top 推荐）**。
- 筛选条支持组合：**系统标签筛选** + **门槛筛选（全部 / 零基础 / 低门槛 / 进阶）** + **梯队筛选（全部 / S级·必看 / A级·推荐）**。
- 每张视频卡片清晰展示：
  - 排名角标（如 `#01`、`S级·必看`）与量化总分（等宽数字）；
  - 真实 UP主、时长、播放/收藏量（`favRate` 收藏率）；
  - 门槛标签、系统标签与 `已核验` 徽章；
  - **「实测点评」** 引用块；
  - 点击进入详情页 `#watch/<id>` 可看到 4 维得分明细条（干货/新手/实操/认可度）、配套原书 PDF 小节跳转与相关视频。
- 同步更新首页暗底 Hero 第 4 支柱或精读/试算旁的统计角标、以及搜索索引（支持搜 UP主、BV 号、梯队、标签）。

---

## 三、核心任务 2：文章库核验扩容与阅读顺序排序

1. 完整保留 `content/articles/articles.js` 现有 10 篇已全文通读核验的中文精读文章。
2. 尝试再检索、**完整抓取并实读正文** 2–4 篇真正适合小白、低门槛的补充文章（如 `DesignJudges.com` 的 `brake-bias-and-stability` / `rod-ends-and-spherical-bearings` / `writing-the-design-report` / `ev-vs-ic-race-car-architecture` 或高质量中文开源文档如 `xxkizashi.github.io/FSAE_TO_WIN` 等）。若某 URL 不可访问则跳过，绝不编造。
3. 为每篇文章新增 `order`（推荐入门阅读顺序 `1..N`）、`score`（小白友好与实用度评分）与 `reason`（一句话推荐理由）。
4. 升级 `#articles` 页面：支持按 **「推荐阅读顺序 / 零基础优先 / 系统分类」** 排序筛选，卡片上显示醒目的顺序号（如 `STEP 01`）与门槛星级。

---

## 四、核心任务 3：首页联动与视觉精修

1. 在首页暗底 Hero 实时统计条、4 张倾斜玻璃态支柱卡中同步更新真实抓取后的视频总数、S 级必看数量与文章总数。
2. 可在首页增加一个极其克制的 **「S 级必看精选（Top 3 视频）」** 预览块，与「先选路线」和「十卷全览」自然衔接，不显得拥挤。
3. 严守双主题对比度，所有新增徽章、得分条、阶梯榜卡片在 `图纸暖纸` 和 `碳纤夜墨` 下都要同样清晰高级。

---

## 五、强制构建、自动化 QA 与视觉验收

1. 运行 `python scripts/build.py`：
   - 确认 `site/`、`方程式工坊-静态网站.zip` 与 `方程式工坊.html` 全部成功生成。
   - 确认 `方程式工坊.html` 体积紧凑（< 2.5 MB）。
2. 更新并运行 `python qa/verify.py`（根据新的视频数/文章数同步调整断言）：
   - 校验所有视频 BV 字段格式合法（`/^BV[0-9A-Za-z]{10}$/`）、评分字段齐全、所有路由零 `undefined`/`[object Object]`、零 `pageerror` / `console.error`。
   - 校验 `390 / 768 / 1024 / 1440px` 零横向溢出。
   - 校验暗色模式下 `.car` 无 `invert` 滤镜、同义词搜索（`刹车→制动`）与 `#page=83` 跳页有效、计算器滑块/标尺/CSV 导出有效、Markdown 复制有效、视频视图切换与筛选有效。
3. 截取关键页面到 `work/v2_preview/`（覆盖 `home_light.png`、`home_dark.png`、`videos_wall.png`、`videos_grouped.png`、`watch_detail.png`、`articles_list.png`、`mobile_390.png` 等），实际检视并修复任何排版重叠、截断或对比度瑕疵。
4. 在 `qa/badcases.md` 追加本次抓取筛选结果统计、淘汰/替换记录以及修复的 UI 问题。
5. 最终回复请用中文简洁汇报：抓取候选数、实测通过数、S/A/B 分布、各系统覆盖数、新增文章数、最终文件体积与 QA 结论。
