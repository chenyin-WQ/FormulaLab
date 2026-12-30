# Formula Lab v6 流水线与门禁技术手册

本文档为 [SKILL.md](../SKILL.md) 的可执行附录，沉淀自 Formula Lab **`v1`–`v138`** 全程实战。所有构建、浏览器与回归验收均由**主控在本地执行**，严禁 Codex 在沙箱内探测 Playwright 或运行全量 `qa/`。

---

## 1. 三大独立子实验室防坑母版（`v101`–`v138` 实战）

自 `v101` 起，所有新建大型交互模块一律走**独立 `*.html` 子实验室**，保持主离线单文件 **`方程式工坊.html = 4,491,427` B（`0 B` 增量）**。

### 母版 A：5 幕暗场 CAD 影院（强制移动端 CSS 防回流锁）
适用于机制拆解与动态诊断（如 `suspension-anim`、`brake-anim`、`tire-anim`、`ecu-anim`、`damper-anim`）。
- 视觉规范：`#060b14 → #0e1d33`、3 束顶部光锥、顶部 5 步导航、右置圆形表盘、底部 5 段胶囊条、键盘 `ArrowLeft / ArrowRight / Space / Escape`、`reduced-motion` 支持、AA+ `>= 4.5:1`。
- **防 `ResizeObserver / 100vh` 死循环 CSS 硬锁**（必须写入 HTML）：
```css
#model { display:flex; flex-direction:column; min-width:0; min-height:0; }
@media (max-width: 640px) {
  #stage { flex: 0 0 auto; display:flex; flex-direction:column; min-height:0; }
  #model { flex: 0 0 clamp(275px, 76vw, 380px); height: clamp(275px, 76vw, 380px); }
  #view  { min-height: 0; }
}
```
- 验收截图：**6 张**（5 幕 1440px + 1 张 `390px` 移动端）。

### 母版 B：12 图版双基准蓝图图谱（强制 `getScreenCTM()` 防重叠校验）
适用于规则/设计/验证知识体系（如 `testing-atlas`、`cost-atlas`、`power-atlas`、`design-atlas`、`aero-atlas`）。
- 规格：3 章 × 4 图版（共 12 幅）、`viewBox="0 0 920 440"`、暖纸/夜墨 × 朱砂/靛青四主题、章节筛选、实时搜索、逐图复核状态与 `*-AUDIT-2026.json` 导出。
- **SVG 文字重叠校验防误报写法**：`qa/exam52.py` 的原始 `t.getBBox()` 会忽略 `<g transform="translate(460 0)">` 导致误报；新图谱 QA 必须用 `getScreenCTM()` 投射四角到 `viewBox` 空间：
```js
const inv = svg.getScreenCTM().inverse();
const mat = inv.multiply(textEl.getScreenCTM());
const bb = textEl.getBBox();
const corners = [[bb.x, bb.y], [bb.x + bb.width, bb.y], [bb.x, bb.y + bb.height], [bb.x + bb.width, bb.y + bb.height]]
  .map(([x, y]) => {
    const pt = svg.createSVGPoint();
    pt.x = x; pt.y = y;
    return pt.matrixTransform(mat);
  });
```
- 验收截图：**3 张**（浅色 1440px、暗色 1440px、`390px` 移动端）。

### 母版 C：交互工具 / 词典 / 检查清单 / 模拟器
适用于日常查表与实操流程（如 `glossary`、`scrut-checklist`、`lap-sim`）。
- 规格：共享四主题、`localStorage` 持久化、双确认重置、A4 打印视图、JSON 导出、零硬编码 `'方程式工坊.html'`、零未转义 `innerHTML`。
- 验收截图：**3 张**（浅色 1440px、暗色 1440px、`390px` 移动端）。

### 统一 5 文件接线清单（Worker 2 固定职责）
1. `scripts/build.py`：登记新 `*.html`（自动同步 root、`site/`、`方程式工坊-静态网站.zip`）。
2. `frontend/labs/catalog.js`：加入对应分组与搜索关键词。
3. `qa/labs88.py`：更新对应 `GROUPS[...]` 顺序，并**同步修改第 93 行（`cards.count() == N`）与第 121 行（`(2, 39, N)`）两处总数**。
4. `qa/run_all.py`：在 `SUITES` 末尾/对应位置注册 `("<id><ver>", [sys.executable, str(ROOT / "qa/<id><ver>.py")])`。
5. `qa/<id><ver>.py`：校验主包 `< 4,500,000` B、`exam-diagrams.js <= 26,000` B、root/`site`/ZIP 同步、零外网、零 `pageerror`、对比度 `>= 4.5`、`390px` 零溢出、核心交互/告警/导出与抓图。

---

## 2. 8 行防错 3D 黄金 API 样本（写入每次 3D Codex Spec）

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

- **材质名速查**：`steel / alum / iron / black / white / brass / blue / enamel / red / green / ruby / wire / paint / yellow / light / glass / chrome`。
- **`ctx.emit(g, rows)`**：`b`（方块）、`cb`（倒角方块）、`c`（圆柱）、`r`（空心圆环/管）、`s`（球体）、`p`（空间管线）。
- **`ctx.cad`**：`bed` / `tTable` / `vise` / `guard` / `sparks` / `arrow`。
- **`ctx.prefab`**：`handwheel` / `buttonBox` / `cncPanel` / `hydraulicCyl` / `bellows` / `clamp` / `footPedal` / `beacon` / `gauge`。

---

## 3. Windows PowerShell 5.1 标准命令模板

### ① 双 Worker 并发启动 Codex（UTF-8 无头隔离）
```powershell
# Worker 1（high 或 medium）
Set-Location 'D:\gpt工作区\科普视频\FormulaLab'; Get-Content -Raw -Encoding UTF8 'work\vXXX_spec_w1.txt' | codex exec -c model_reasoning_effort="medium" --ephemeral -s workspace-write - 2>&1 | Tee-Object -FilePath 'work\vXXX_w1.log' | Out-Null; Write-Host "W1_EXIT=$LASTEXITCODE"

# Worker 2（medium，独立并行）
Set-Location 'D:\gpt工作区\科普视频\FormulaLab'; Get-Content -Raw -Encoding UTF8 'work\vXXX_spec_w2.txt' | codex exec -c model_reasoning_effort="medium" --ephemeral -s workspace-write - 2>&1 | Tee-Object -FilePath 'work\vXXX_w2.log' | Out-Null; Write-Host "W2_EXIT=$LASTEXITCODE"
```

### ② 3D 机床硬门禁与联系表
```powershell
py scripts/snap_machine.py --ids <id...> --out work/vXXX_check --prefix vXXX
```
硬卡：`meshes >= 100`、`colors >= 100`、`fill 0.08–0.88`、`front_vs_iso > 20`、`act_vs_iso > 25`、`fault_px > 15`、`svg_clean` 零重叠、四主题 AA+、`390px` 零溢出。

### ③ 构建、专项与全量 96 套件回归
```powershell
# 构建 + 专项 + 入口校验
Set-Location 'D:\gpt工作区\科普视频\FormulaLab'; py scripts/build.py; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; py qa/<suite>.py; if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }; py qa/labs88.py

# 全量 96 套件总门禁（推荐 --jobs 4 防止 6 并发 CPU 抢占导致 Hero rAF 抖动）
py qa/run_all.py --jobs 4
```

### ④ 额度熔断 / 中断无损暂存
```powershell
New-Item -ItemType Directory -Force 'work\vXXX_stash' | Out-Null
git diff --output='work\vXXX_stash\tracked.patch'
Copy-Item -Recurse -Force 'frontend\<id>' 'work\vXXX_stash\<id>'
Copy-Item -Force 'qa\<suite>.py' 'work\vXXX_stash\'
git checkout -- scripts/build.py frontend/labs/catalog.js qa/labs88.py qa/run_all.py
Remove-Item -Recurse -Force 'frontend\<id>','qa\<suite>.py','<id>.html','site\<id>.html'
```

### ⑤ 遇系统代理环境的 GitHub 推送
若直连 `github.com:443` 超时且本机存在代理（如 `127.0.0.1:7897`），临时带参数推送（不篡改全局配置）：
```powershell
git -c http.proxy=http://127.0.0.1:7897 push origin main
```

---

## 4. 体积红线与实测 Token ROI 基准表

- **主离线单文件 `方程式工坊.html`**：`4,491,427` B（距 `4,500,000` B 黄线余量 `8,573` B；距 `4,850,000` B 硬线余量 `358,573` B）。
- **题解矢量组件 `exam-diagrams.js`**：`25,142` B（硬上限 `≤ 26,000` B）。
- **独立工程子实验室目录 `labs.html`**：**81 入口**。
- **总回归门禁 `qa/run_all.py`**：**96/96 PASS**（`wall 223.7s`，`sum 877.9s`，`3.9x`，`jobs=4`）。

| 阶段 / 波次 | 代表交付内容 | 档位 | Codex Token 实耗 | 结论 / 效率 |
|---|---|---|---|---|
| `v32` 基线 | 早期 3D 机床（含沙箱试错与重复 QA） | 混合 | `~130K / 台` | 基准 `1×` |
| `v35`（v5 流水线） | 3 台 3D 机床（`press-brake` 等） | `medium` | `22,478`（`~7.5K / 台`） | **`17.3×`** 利用率 |
| `v50` | 独立子实验室 `partflow.html` + QA | `medium` | `55,272` | 仅 `+220 B` 主包增量 |
| `v101`–`v138`（38 波） | 6 个 UX/材料/车检页 + 12 图版图谱 ×6 + 5 幕暗场影院 ×14 + 工具/词典/清单/模拟器 ×6 | `high` + `medium` 双 Worker | 图谱 **`56–64K/套`**；工具 **`57–60K/套`**；影院 **`106–134K/套`** | **连续 38 波 `0 B` 主包增量**；单 5h 窗口稳定交付 **9–10 个全绿版本** |
| `v137`（双里程碑） | `aero-atlas.html`（80 入口 & 95 套件） | `medium × 2` | **`56,636`**（W1 `32,020` + W2 `24,616`） | 首轮全绿、`getScreenCTM()` 零重叠 |
| `v138`（收官波） | `damper-anim.html`（81 入口 & 96 套件） | `medium` 定向补全 | **`26,626`**（补全 5 渲染函数） | 首轮全绿、177 组模拟渲染 + 6 图目检 |
