# Formula Lab v50 · 真实 FSAE 零件全流程实战工作台 `partflow.html`（`--effort medium`）

> 目标：新增独立工程子实验室 `partflow.html`，以 **2 个真实 FSAE 核心零件** 串起 **「设计载荷基线 → DFM 工艺自检 → 3D 机床加工 → 公差配合 → 10:1 量具选型 → 首件检验签核（FAI）」** 完整 6 关闭环。

## 0. 严格禁令（防浪费与护栏）
1. **严禁运行** Playwright、`qa/verify.py`、`qa/run_all.py` 或在沙箱中查找 Python —— 主控会在你退出后外部全量运行并目检截图。
2. **严禁修改**受保护文件：`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`、`calculators/core/tools.js`。
3. **严禁执行** `git commit` / `git push`。
4. **必须保持兼容**：`.learn42 a == 15`、`header nav a == 7`、零外网请求、零 `fetch(`、零顶层 `import`/`export`、320px–1440px 零横向溢出、4 套主题（暖纸/夜墨 × 朱砂/靛青）对比度均 `>= 4.5:1`、SVG 文本零越界零重叠。

---

## 1. 文件结构与构建接入
新建以下 5 个文件，完全沿用 `frontend/suspension/`、`frontend/layout/` 架构：
- `frontend/partflow/partflow.html`（复用 `/*THEME*/` + `/*LOGIC*/` + `/*MAIN*/`，含 `.lab-bar` 顶部 6 实验室快捷条，当前页标 `aria-current="page"`）
- `frontend/partflow/cases.js`（2 个零件完整数据、工序、公差配合表、量具对照、DFM 规则）
- `frontend/partflow/model.js`（纯计算：`H7 / k6 / g6` μm 公差计算、间隙/过盈最值与超差判定、`10:1` 量具分辨力阈值计算、DFM 违章检测、代号安全校验）
- `frontend/partflow/view.js`（清晰矢量 SVG `viewBox="0 0 640 360"`，所有 `<text>` 留足边距零重叠：剖视图/DFM 缺陷高亮图/孔轴公差带展开图/量具分辨力标尺对照图）
- `frontend/partflow/ui.js`（双零件切换、6 关步骤导航、交互滑块与反例切换、主题双向同步 `LabShared`、`localStorage['fl_lab_relay_v1'].partflow` 写入、FAI JSON & CSV 导出）

修改以下接线文件：
- `scripts/build.py`：仿照 `suspension` 段落注入 `shared_css` (`/*THEME*/`) + `frontend/lab-shared.js` + `cases.js / model.js / view.js / ui.js` 生成根目录 `partflow.html`（`/*MAIN*/` → `方程式工坊.html`）与 `site/partflow.html`（`/*MAIN*/` → `index.html`），自动打进 `方程式工坊-静态网站.zip`。
- 在 `layout.html`、`wheel.html`、`suspension.html`、`handoff.html`、`review.html` 的 `.lab-bar` 末尾追加 `<a href="partflow.html">⑥ 零件实战</a>`。
- 在 `frontend/pages/home.js` 的 `ROUTE 02` 与 `frontend/pages/learning.js`（`.learn42` **外部之后**的同伴链接条！）追加 `<a href="partflow.html" target="_blank" rel="noopener">实训 · 真实零件设计到加工全流程 ↗</a>`。

---

## 2. 两大真实 FSAE 零件案例（顶部一键切换）
1. **`upright` · 7075-T6 铝合金立柱（Upright 轴承座）**
   - 关键特征：`Ø42 H7` 轮毂轴承孔（`0 / +25 μm`）、配合轴选型（`k6: +2/+18 μm` 或 `g6: -25/-9 μm`）、端面平面度 `0.02 mm`、最小壁厚 `≥ 4.0 mm`、内圆角 `R ≥ 3.0 mm`。
   - 关联车间设备：`/*MAIN*/#instruments/cnc-mill`（VMC-850 粗精铣）、`/*MAIN*/#instruments/lathe`（CA6140 车基准/衬套）、`/*MAIN*/#instruments/surface-grinder`（M7130 精磨垫片/基准面）；关联指南：`m-03`, `m-06`。
   - 关联精密量具：`bore-gauge`（内径比较仪）、`dial-indicator`（端面跳动）、`cmm`（位置度）；典型反例：`R = 0.5 mm` 尖角应力集中崩刀 + 壁厚 `2.5 mm` 变形超差。
2. **`tab` · 4130 铬钼钢车架悬架吊耳（Chassis Tab）**
   - 关键特征：板厚 `t = 2.0–4.0 mm`（默认 `3.0 mm`）、折弯 V 槽 `6–8t`、孔边距 `e ≥ 2.5t`、`Ø8 H7` 销孔（`0 / +15 μm`）、配合销 `g6 (-14/-5 μm)`、TIG 4130 焊缝间隙 `≤ 0.5 mm`。
   - 关联车间设备：`/*MAIN*/#instruments/band-saw`（G4028 下料）、`/*MAIN*/#instruments/press-brake`（WC67Y 折弯）、`/*MAIN*/#instruments/drill-press`（Z4116 钻铰 H7）、`/*MAIN*/#instruments/tig-welder`（WSME-315 焊接）；关联指南：`m-01`, `m-04`, `m-09`, `m-11`。
   - 关联精密量具：`caliper`（下料长度）、`micrometer`（板厚实测）、`go-nogo`（Ø8 H7 通止规）；典型反例：孔距 `1.2t` 折弯拉长成椭圆 + 焊口间隙 `1.2 mm`。

---

## 3. 六关互动流程（`data-step="0..5"`）
- **01 载荷与尺寸基线**：可调关键尺寸滑块（立柱：壁厚/圆角/轴系载荷；吊耳：板厚/孔边距/焊缝间隙），实时 SVG 工程剖视图与状态卡（通过/红线）。若 `fl_lab_relay_v1` 有上游草稿（`layout`/`suspension`），展示提示条一键引用参考尺寸标签。
- **02 DFM 工艺自检与反例**：4 项 DFM 检查清单 + **「切换典型违章反例」** 按钮（`#dfmFault`），SVG 实时高亮红色缺陷区域与原因说明。
- **03 车间工序与 3D 机床直达**：按加工顺序显示工序卡，每张卡片含直达链接打开对应 3D 机床（`/*MAIN*/#instruments/<id>`）与工艺指南（`/*MAIN*/#machining/<guide>`），标注安全红线。
- **04 公差带与配合分析**：实时 SVG 孔轴公差带图（`H7` 孔 vs 可选 `k6` 过盈过渡 / `g6` 间隙），拖动「实测孔偏差 μm」与「实测轴偏差 μm」滑块，实时算出实际间隙/过盈（μm）及配合判定（合规/装不进/旷量超限）。
- **05 10:1 量具选型与误测对照**：自动计算 `T ÷ 10` 所需分辨力；对比「用 0.02 mm 游标卡尺硬测（仅占几格，高风险）」vs「合规精密量具（直达 `/*MAIN*/#instruments/<gauge>`）」，SVG 标尺直观画出公差带覆盖格数！
- **06 首件检验单（FAI）导出与签核**：录入件号、操作人、复核人、实测记录号（仅允许中文/字母/数字/`_`/`-`，拒路径与 URL），实时汇总前 5 关状态，支持一键导出 JSON & CSV，并将摘要写入 `localStorage['fl_lab_relay_v1'].partflow`（`try/catch` 安全）。

---

完成后输出简洁修改/新增文件清单（≤ 8 行），即刻结束。
