# Formula Lab v5 流水线与门禁技术手册

本文档为 [SKILL.md](../SKILL.md) 的可执行附录，沉淀自 Formula Lab `v32`–`v50` 实战。所有命令行验收均由**主控在本地执行**，严禁 Codex 在沙箱内探测 Playwright 或跑全量 `qa/`。

---

## 1. 8 行防错 3D 黄金 API 样本（写进每次 3D Codex Spec）

新增 3D 机床放在 `frontend/components/machines/<id>.3d.js`（纯新建，零读旧文件），由 `scripts/build.py` 自动注入 `instruments-3d.js` 之后。

```js
machine3DRegistry['<id>'] = (ctx) => {
  const {assembly, emit, cad, prefab, model, pose, X, Z, O} = ctx;
  const {unit, focus} = assembly([[0,-10,0], [12,0,8], ...], [-24, 20]); // 偏移向量与初始 iso 视角
  const [base, head] = [unit(0), unit(1)];                                // unit(partIndex) 返回组对象
  cad.bed(base, 68, 24, 32, 0, 'blue', 'steel');                          // 铸铁床身 + 地脚 + 顶面
  emit(head, [['cb','enamel',0,28,0,30,14,18,1.5], ['c','chrome',0,20,0,3,10,Z]]);
  model.update = (s) => {
    head.matrix = pose(0, s.y || 0, 0, 0, 0, s.angle || 0);               // 严禁写 g.pos / g.rot / g.y！全角度制
    focus(s, [[base,[0,12,0]], [head,[0,28,0]]], [[head,[0,24,6]]]);      // parts/actions 均传 [group, [x,y,z]]
  };
};
```

### 常见踩坑红线
- **禁止**写 `g.pos`、`g.rot`、`g.y`（不存在的属性，会导致静默不渲染）；统一写 `g.matrix = pose(x, y, z, rxDeg, ryDeg, rzDeg)`，旋转角**一律为角度制**。
- **`focus(s, parts, actions)`** 中 `parts[s.part]` 与 `actions[s.step]` 的首元素必须是 `unit(...)` 返回的**组对象**，不可传字符串或索引。
- **`model.detail.parts`**（若使用局部特写联动）传**数字索引数组**。
- **材质名** 可直接传字符串（由 `ctx.mats` 映射）：`steel / alum / iron / black / white / brass / blue / enamel / red / green / ruby / wire / paint / yellow / light / glass / chrome`。

### 内置复用积木速查（`instruments-3d.js`）
- **`ctx.emit(g, rows)`** 声明式几何表：
  - `['b', mat, x, y, z, w, h, d, rot?]` 方块
  - `['cb', mat, x, y, z, w, h, d, bevel?, rot?]` 倒角方块（`chamferBox`，推荐用于机身壳体）
  - `['c', mat, x, y, z, r, h, rot?, segs?]` 圆柱
  - `['r', mat, x, y, z, outerR, innerR, h, rot?]` 圆环/空心管
  - `['s', mat, x, y, z, r]` 球体
  - `['p', mat, points, r]` 空间管线/导管
- **`ctx.cad`** 工业级超装配体：
  - `bed(g, w, h, d, y0, body, top)`、`tTable(g, y, w, d, slots)`、`vise(g, x, y, z, open, w)`、`guard(g, x, y, z, w, h, d, rot)`、`sparks(g, x, y, z, dirX, count)`、`arrow(g, pts, mat, r)`
- **`ctx.prefab`** 9 大高频工业预制件：
  - `handwheel`、`buttonBox`、`cncPanel`、`hydraulicCyl`、`bellows`、`clamp`、`footPedal`、`beacon`、`gauge`

---

## 2. 标准命令速查

### ① 3D 机床快速视觉与硬门禁（主控本地运行）
```bash
python scripts/snap_machine.py --ids press-brake surface-grinder band-saw --out work/v35_check --prefix v35
```
自动检查并生成 `1200×640` 五视图联系表（ISO / Action / Fault / 2D / 390px Mobile），硬门槛：
- `meshes >= 100`、`colors >= 100`、`fill` 在 `0.08–0.88` 之间、`bbox` 居中
- `front_vs_iso > 20`、`act_vs_iso > 25`、`fault_px > 15`
- 2D SVG `<text>` 成对**零重叠**（`svg_clean`）
- 四主题 AA+ 对比度、`390px` 移动端零横向溢出

### ② 全站统一总回归门禁（1 波 1 绿点）
```bash
# 全量串跑：build + verify.py + 全部 7 大子实验室专项 QA
python qa/run_all.py

# 开发期仅重跑指定套件
python qa/run_all.py build verify partflow50
```
`qa/run_all.py` 当前覆盖：`build`、`verify`、`layout39`、`wheel40`、`handoff41`、`suspension45`、`roll46`、`review47`、`partflow50`。

### ③ Codex 无头执行推荐模板
```bash
codex exec -m <model> -c model_reasoning_effort="medium" --ephemeral \
  "请严格按 <SPEC.md> 完成编码。禁止寻找或运行 Python/Playwright/qa/，禁止修改受保护 SHA-256 文件，完成后仅列出改动文件。"
```
- 新架构 / 公共引擎 / Skill 提炼用 `high`；按母版扩充内容 / 3D 机床 / 独立子实验室用 `medium`；文档 / 打包 / QA / Git 推送本地直做（`0` Codex tokens）。

---

## 3. 独立子实验室架构规范（体积防爆 + 统一 UI）

主离线单文件 `方程式工坊.html` 体积红线管理：
- **警戒黄线**：`4.50 MB`（`4,500,000` B）
- **硬上限红线**：`4.85 MB`（`4,850,000` B）
- **现状基线（`v50`）**：`4,435,240` B（距硬线余量 `~414.8 KB`）
- **应急减负预案**：若后续主站逼近黄线，优先将大型题库（`content/knowledge/exam-data.js`）拆出至独立 `exam.html`。

新建大型交互模块一律走**独立 `*.html` 子实验室**（仅向主离线包增加数百字节导航入口）：
1. **样式复用**：从 `frontend/layout/layout.html` 注入共享 `/*THEME*/`（含定制游标滑块、80px/20px 双层蓝图网格、`.stat` 卡片与聚焦环）与 `.lab-bar` 顶栏。
2. **主题与接力同步**：引入 `frontend/lab-shared.js`，自动双向同步主站 `flab2.theme` / `flab2.accent` 四套主题，并通过 `localStorage['fl_lab_relay_v1']` 完成跨实验室草稿一键接力（保留原 JSON/CSV 导入导出校验）。
3. **现行 6 大子实验室序列**：`layout.html`（总布置）→ `wheel.html`（车轮）→ `suspension.html`（悬架）→ `handoff.html`（制造）→ `review.html`（评审）→ `partflow.html`（零件实战）。
4. **门禁注册**：新建 `qa/<lab>.py` 后同步登记进 `qa/run_all.py` 的 `SUITES` 列表。

---

## 4. 实测 Token ROI 基准表

| 波次 | 任务内容 | 档位 | Codex Token 实耗 | 效率/结论 |
|---|---|---|---|---|
| `v32` 基线 | 早期 3D 机床（含沙箱试错与重复 QA） | 混合 | `~130K / 台` | 基准 `1×` |
| `v35`（v5 流水线） | `press-brake` / `surface-grinder` / `band-saw` 三台 3D 机床 | `medium` | `22,478`（`~7.5K / 台`） | **`17.3×`** 利用率，质量达 RealView 门禁 |
| `v48-B/C` | 共享 `/*THEME*/` + `lab-shared.js` 双向同步/接力 + 3D X-Ray/悬停/镜头 | `medium --ephemeral` | `51,035` | 约 `8%` 5h 额度，15 台设备全员继承 |
| `v50` | 独立第 6 子实验室 `partflow.html`（6 关闭环）+ `qa/partflow50.py` | `medium --ephemeral` | `55,272` | 约 `8%` 5h 额度，主离线包仅 `+220 B` |
