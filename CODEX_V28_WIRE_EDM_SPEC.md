# Formula Lab v28 实施规范：快走丝线切割机整机结构解剖与 6 步上丝动画 (`#instruments/wire-edm`)

> **目标模型 / 思考强度**：Codex CLI `gpt-6.3-astra` / `--effort high`
> **前置基线**：`origin/main` (`3ad2e74`, v27 已通过 365 路由 / 8 宽度零溢出 / 4 主题 AA+ 对比度 / 60 fps / 3,944.3 KB)
> **Git 约束**：Codex 沙箱 `.git` 只读，**严禁执行 `git commit` 或 `git push`**；只改代码、构建并跑通 QA，由主控侧独立复核、目检截图并提交推送。

---

## 1. 精选 Skill 约束（强制）

为避免冗余 Token 消耗，**只读取并遵循以下 2 个高度相关的精简 Skill**：
1. `skills/formula-lab-iterative-craft/SKILL.md`
2. `skills/fsae-metrology-instrument-animator/SKILL.md` 及 `skills/fsae-metrology-instrument-animator/references/metrology-animation-spec.md`

**明确禁止**读取 `work/upstream_skills/` 原始大文件、`fsae-video-series-studio` 或其它无关 Skill。

---

## 2. 已核验视频元数据（严禁虚构）

- 短链：`https://b23.tv/BXJf15h`
- 规范链接：`https://www.bilibili.com/video/BV1UHFjzGEZg`
- `bv`: `BV1UHFjzGEZg`
- `aid`: `116005992927581`
- `title`: `魅影—线切割机上丝过程讲解`
- `uploader`: `魅影菜鸡`
- `durationText`: `13:12`（`durationSec`: `792`）
- `pubDate`: `2026-02-03`
- `views`: `3465` / `favorites`: `81` / `likes`: `39` / `coins`: `16`

**诚实性声明（必须写入页面可见文案）**：
> 本页流程拆解依据视频主题《魅影—线切割机上丝过程讲解》及快走丝电火花线切割机（WEDM-HS）标准车间上丝规程整理，不虚构原视频未核实的逐字口播或时间码；实际操作请结合原视频与本机说明书。

**离线原则**：页面加载严禁发起任何 `http:`/`https:` 请求，B 站视频卡片仅作为外链 `<a>`（`target="_blank" rel="noopener"`）展示。

---

## 3. 路由与数据接入

### 3.1 `content/machining/instruments.js`
在 `instruments` 数组末尾追加第 8 项设备：
- `id`: `'wire-edm'`
- `short`: `'线切割机'`
- `name`: `'快走丝线切割机 · WEDM-HS'`
- `guide`: `'m-01'`（确保 `#machining/m-01` 自动双向链接到 `#instruments/wire-edm`）
- `task`: `'先识整机结构，再按 6 步完成上丝与起割'`
- `keywords`: `'线切割 快走丝 WEDM 上丝 穿丝 储丝筒 钼丝 导轮 导电块 紧丝 断丝 乳化液 高频 BV1UHFjzGEZg 魅影'`
- `plate`（4 行铭牌参数，与现有结构一致）：
  1. `'Ø0.18 mm 钼丝 · 快走丝'`
  2. `'约 ±0.015–0.02 mm（多次修切可提升）'`
  3. `'单层排丝 · 换向限位留余量'`
  4. `'断高频上丝 · 冲液包丝再起割'`
- `sop`（4 步车间 SOP）：
  1. 断电备丝：确认高频脉冲电源与运丝电机断电，擦净导轮、导电块与储丝筒。
  2. 排丝穿轮：左限位留余量压丝固定，同步排丝单层绕筒，再依序绕过导轮与导电块。
  3. 紧丝校直：张紧器均匀拉紧消除松弛，检查上下丝架垂直度以防切割锥度。
  4. 试跑起割：空载往复换向 2–3 次无异常，开乳化液包丝冲屑后再合高频起割。
- `notes`（三色卡片：操作红线 / 工程逻辑 / 大白话）：
  - 红（操作红线）：`上丝与穿丝期间严禁合高频电源或带电扶丝。断液、水柱不包丝或叠丝卡滞都会瞬间烧断或拉断钼丝。`
  - 蓝（工程逻辑）：`储丝筒往复运丝（约 8–11 m/s）与丝杠同步横移保证单层排丝；导电块引入微秒级脉冲，乳化液完成冷却、消电离与排屑。`
  - 绿（大白话）：`先认清机器身上哪块管存丝、哪块管走正、哪块管通电和喷水，再按“装盘→压头→绕整齐→穿闭环→拉直→试跑喷水开电”一步步来。`
- `video`：写入第 2 节全部已核验字段（`bv`, `aid`, `title`, `uploader`, `durationText`, `durationSec`, `pubDate`, `views`, `favorites`, `likes`, `coins`, `url: 'https://www.bilibili.com/video/BV1UHFjzGEZg'`, `shortUrl: 'https://b23.tv/BXJf15h'`）。

### 3.2 `frontend/styles/instruments.css`
- 桌面端 `.il-tabs` 从 `repeat(7,minmax(0,1fr))` 改为 `repeat(8,minmax(0,1fr))`。
- 移动端 `@media (max-width:720px)` 保持 `repeat(4,minmax(0,1fr))`（正好 2×4 两行对齐）。
- 为线切割机新增简洁一致的样式：
  - 顶层视图切换：`01 整机结构解剖` / `02 上丝与起割 6 步动画`（复用 `.il-switch` 或专属 `.edm-view-switch`）。
  - 整机解剖 7 部件热点与按钮高亮态（点击 SVG 热点或按钮均能同步切换）。
  - 6 步上丝流程控制条（步骤 01–06 + `上一步` / `自动演示` / `下一步`）。
  - 第 03 步排丝质量对照开关（`平整单层排丝 ✓` vs `叠丝松圈卡断 ✗`）。
  - 动态电极丝路径 `.edm-wire-flow`：`stroke-dasharray` + `stroke-dashoffset` 仅在 `[data-motion=full]` 下运行；`data-motion="reduced"` 下完全静止且可读。
  - 已核验视频伴学卡片（`.edm-video-card`）：紧凑清晰，显式展示 `BV1UHFjzGEZg`、`魅影菜鸡`、`13:12`、`https://www.bilibili.com/video/BV1UHFjzGEZg` 外链按钮及诚实性声明。
- **对比度铁律**：`.instrument-lab` 内所有 `text, button, a, small, dt, dd, b, strong, span, p` 在全部 4 套主题（`light/dark` × `cinnabar/indigo`）下对比度均须 `>= 4.5:1`。

---

## 4. 双阶段交互动画实现（`frontend/pages/instruments.js`）

在 `instrumentDrawings['wire-edm']` 与 `mountInstrumentsLab` 中实现（保持纯 SVG/CSS/JS，**零新增位图**）：

### 阶段 A：`01 整机结构解剖`（默认视图，`viewBox="0 0 920 420"`）
绘制清晰的快走丝线切割机立面剖视蓝图，包含 **7 个可点击部件**（SVG `<g data-edm-part="0..6">` 热点 + 下方无障碍按钮同步联动）：
0. `01 储丝筒` — 双向往复卷绕 Ø0.18 mm 钼丝（约 8–11 m/s），配合丝杠同步横移实现单层排丝。
1. `02 上下导轮与导电块` — 精密导轮定位丝路轨迹，硬质合金/宝石导电块引入高频脉冲电流（磨损起槽需及时换位）。
2. `03 上下丝架臂` — 维持切割区电极丝刚度与垂直度，降低厚板上下口锥度误差。
3. `04 张紧轮与紧丝机构` — 保持电极丝均匀张力；过松抖丝产生条纹，过紧换向易拉断。
4. `05 X-Y 十字滑台与工件夹具` — 驱动工件按 CNC 程序进给；工件接正极、钼丝接负极，内轮廓须预留穿丝孔。
5. `06 乳化液箱与同轴喷嘴` — 冷却、绝缘消电离与排屑；断液或水柱不包丝会导致瞬间烧丝。
6. `07 高频脉冲电源` — 输出微秒级脉冲实现非接触火花蚀除（淬硬钢/立柱花键/窄缝耳片）；上丝期严禁合闸。

选中任意部件时：
- 在图纸上高亮该部件轮廓与引线编号（非选中部件适度弱化但仍保持 >= 4.5:1 文字对比度）；
- 右侧 `.il-plate` 实时更新为该部件的名称、核心职责、精度/磨损检查要点与一句大白话提示。
- 所有 `<text>` 必须严格留在 `viewBox="0 0 920 420"` 内，零裁切、零重叠。

### 阶段 B：`02 上丝与起割 6 步动画`（`viewBox="0 0 920 420"`）
提供 6 步可点击按钮（`01 装钼丝盘` → `02 丝筒压头` → `03 单层排丝` → `04 导轮穿丝` → `05 紧丝校直` → `06 试跑起割`）及 `上一步` / `自动演示` / `下一步` 按钮（`自动演示` 定时器必须在 `signal` abort 时清理，且在 `data-motion="reduced"` 下不播放自动轮播动画、保持清晰静态帧）：

- **Step 01 装钼丝盘**：展示放丝架装夹 Ø0.18 mm 新钼丝盘、阻尼套控张力、电源面板红色联锁牌（`高频 OFF`）。
- **Step 02 丝筒压头**：展示储丝筒移至左限位（标注留余量约 10 mm），丝头压入端盖螺钉下并手摇预绕 2–3 圈防止打滑。
- **Step 03 单层排丝**：展示丝筒旋转与丝杠横移同步单层铺排，**内置排丝质量对照开关**：
  - `平整单层排丝 ✓`（默认）：均匀紧密单层线圈排列，绿色状态指示；
  - `叠丝松圈卡断 ✗`：局部堆叠鼓包与松圈打结，红色预警标注“换向时易挤伤卡断钼丝”。
- **Step 04 导轮穿丝**：绘制完整闭环动态电极丝路径（`.edm-wire-flow`）：储丝筒 → 导丝轮 → 下丝架臂/下导轮 → 工件切割区 → 上丝架臂/上导轮 → 张紧轮 → 回储丝筒，明确标出上下导电块贴靠方向。
- **Step 05 紧丝校直**：展示紧丝轮张紧丝路消除松弛，并在切割区显示垂直度校直示意（`0.0° 垂直` vs `倾斜锥度`）。
- **Step 06 试跑起割**：展示空载往复换向行程测试（2–3 个周期不撞限位）→ 乳化液同轴喷嘴冲液包丝 → 高频脉冲火花起割（仅在 `data-motion=full` 时闪烁微光），并在图面一角或右侧铭牌简明列出 **断丝急救 3 步**：`① 停高频 → ② 停运丝 → ③ 回原点查断口重穿`。

### 伴学视频卡片
在 `#instruments/wire-edm` 内（紧邻 SOP 上方或下方）渲染 `.edm-video-card`：
- 标题：`魅影—线切割机上丝过程讲解`
- 元信息：`UP主：魅影菜鸡 · 13:12 · BV1UHFjzGEZg · 发布 2026-02-03`
- 按钮链接：`前往 B 站观看原视频 ↗`（`href="https://www.bilibili.com/video/BV1UHFjzGEZg" target="_blank" rel="noopener"`）
- 诚实性声明文案（见第 2 节）。

---

## 5. 检索与双向链接

1. `frontend/components/ui.js`：确认 `searchIndex` 检索 `instruments` 时覆盖新增 `keywords`（搜索 `线切割`、`上丝`、`钼丝`、`导轮`、`储丝筒`、`Wire EDM`、`BV1UHFjzGEZg`、`魅影` 均可直达 `#instruments/wire-edm`）。
2. `frontend/pages/machining.js`：`#machining/m-01` 因 `guide: 'm-01'` 自动显示 `线切割机 →`；首页/机加工页计数继续使用 `${instruments.length}` 动态显示 `8 大仪器`。
3. `content/videos/import-rules.json`：确认或补充 `线切割` / `上丝` / `钼丝` / `WEDM` 关键词归类至 `machining`（若已存在则无需重复改动）。

---

## 6. 构建与 QA 验收（`scripts/build.py` & `qa/verify.py`）

1. 执行 `python scripts/build.py`，重建 `方程式工坊.html`、`site/`、`方程式工坊-静态网站.zip`。
2. 更新 `qa/verify.py`：
   - `OUT = ROOT / "work/v28_preview"`
   - `check_v27_instruments` 中 `ids` 扩展为 8 项（末尾加 `'wire-edm'`），并核查 `machining/m-01` 存在指向 `#instruments/wire-edm` 的链接；
   - 新增 `check_v28_wire_edm(page, go, snap)`：
     - 验证 `#instruments/wire-edm` 默认处于 `01 整机结构解剖`，逐一点按全部 7 个部件（检查 `.il-plate` 文字变更、高亮态与 SVG 边界无溢出裁切），截取 `instruments_wire_edm_machine.png`；
     - 切换至 `02 上丝与起割 6 步动画`，遍历全部 6 步验证状态与文案；
     - 第 03 步切换 `叠丝松圈卡断 ✗` 与 `平整单层排丝 ✓`，截取 `instruments_wire_edm_fault.png`；
     - 第 04 步检查闭环 `.edm-wire-flow` 路径存在，截取 `instruments_wire_edm_thread.png`；
     - 验证 `自动演示` 开关可切换且在 `data-motion="reduced"` 下动效冻结（`animation-name: none` 或静止）；
     - 验证 `.edm-video-card` 含 `BV1UHFjzGEZg`、`魅影菜鸡`、`13:12`、正确 `href` 及诚实性声明；
     - 验证 `Ctrl+K` 搜索 `线切割` 和 `上丝` 返回 `#instruments/wire-edm`；
     - 在 `390×844` 移动端检查 `#instruments/wire-edm`（解剖图与上丝动画双视图）零横向溢出，截取 `mobile_wire_edm.png`。
3. 全量硬指标必须全部通过（exit `0`）：
   - 受保护文件 SHA-256 不变（`backup_gpt_v1/`, `videos.js`, `articles.js`, `toc.js`, `calculators/core/tools.js`）
   - `qaRoutes >= 366`
   - 8 宽度（`320/360/390/768/980/981/1024/1440px`）零溢出
   - 4 主题 AA+ 对比度 `>= 4.5:1`
   - 顶部 `<header><nav>` 严格 `6` 个链接
   - `方程式工坊.html < 4,250,000` 字节，严格 `34` 张 WebP（无新增位图）
   - 离线零外链请求，`60.0 fps` 风洞动画
