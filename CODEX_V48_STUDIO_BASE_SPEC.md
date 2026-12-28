# Formula Lab v48-B · 共享底座 2× 提质（`--effort medium`）

> 目标：不新增庞大数据，只升级 3 处高杠杆共享底座，让 **5 个工程子实验室 + 15 台 3D/2D 设备**整体升维。

## 0. 严格禁令（防浪费与护栏）
1. **严禁运行** Playwright、`qa/verify.py`、`qa/run_all.py` 或在沙箱中查找 Python —— 主控会在你退出后外部全量运行并目检截图。
2. **严禁修改**受保护文件：`backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`、`calculators/core/tools.js`。
3. **严禁执行** `git commit` / `git push`。
4. **必须保持兼容**：
   - `.learn42 a` 数量保持 **`15`**（`qa/learning42.py` 强校验）；`header nav a` 数量保持 **`7`**（`qa/verify.py` 强校验）。
   - 所有子实验室原有 `#save`、`#upload`、`#load`、`#apply`、`#cancel`、`#files`、`#demo`、`#theme` ID 与导出 JSON schema 保持 100% 兼容（`qa/layout39`、`wheel40`、`handoff41`、`suspension45`、`roll46`、`review47`）。
   - 严守 `localStorage` 空值/异常 `try/catch` 安全（无痕/离线环境不报错）。

---

## 1. 五大子实验室共享工业 UI + 主题同步 + 入口补全

`scripts/build.py` 会自动提取 `frontend/layout/layout.html` 的 `<style>...</style>` 作为 `/*THEME*/` 注入 `wheel`、`handoff`、`suspension`、`review` 全部 5 页。

1. **升级 `frontend/layout/layout.html` 的 `<style>`**：
   - 定制工业游标式滑块 `input[type=range]`（`-webkit-slider-runnable-track` / `-webkit-slider-thumb` / `-moz-range-track` / `-moz-range-thumb`，轨道与圆滑块使用 `--line` / `--act` / `--card`，高对比清晰可拖）。
   - SVG 画布双层蓝图工程网格（80px 主线 + 20px 细点/细格，使用 `color-mix` 或轻透明 `--line` + 内阴影与清晰圆角边框）。
   - `.stat` 数据卡升级为顶部 `2px solid var(--line)` 强调边 + 柔和背景层次；`.stat .ok` / `.stat .fail` 语义突出；统一 `button:focus-visible, select:focus-visible, a:focus-visible { outline: 2px solid var(--act); outline-offset: 2px; }`。
   - 新增 `.lab-bar` 紧凑 5 实验室导航胶囊样式（`flex-wrap: wrap; gap: 6px; margin: 10px 0`，当前页 `[aria-current="page"]` 用 `--act` 高亮底色与 `--card` 文字，`320px–1440px` 零横向溢出，4 套主题对比度均 `>= 4.5:1`）。
2. **统一 5 实验室顶部快捷条 `.lab-bar` + 主站 4 主题双向同步**：
   - 在 `frontend/layout/layout.html`、`frontend/wheel/wheel.html`、`frontend/handoff/handoff.html`、`frontend/suspension/suspension.html`、`frontend/review/review.html` 顶部 `<header>` 下方加入紧凑 `<div class="lab-bar" aria-label="五大工程实验室">`：`① 总布置` (`layout.html`)、`② 车轮` (`wheel.html`)、`③ 悬架` (`suspension.html`)、`④ 制造` (`handoff.html`)、`⑤ 评审` (`review.html`)，当前页标 `aria-current="page"`。
   - 在这 5 页对应的 JS 初始化处（`layout/ui.js`、`wheel/ui.js`、`handoff/ui.js`、`suspension/ui.js`、`review/review.js`），读取并写入与主站 `frontend/app.js` 完全一致的 `localStorage` 键（JSON 序列化！）：
     - `flab2.theme`: `"light"` / `"dark"`
     - `flab2.accent`: `"cinnabar"` / `"indigo"`
     映射规则：`""` ⇄ `light + cinnabar`，`"blue"` ⇄ `light + indigo`，`"dark"` ⇄ `dark + cinnabar`，`"dark blue"` ⇄ `dark + indigo`。页面加载时应用到 `document.body.className` 与 `#theme.value`；监听 `#theme` `change` 同步写回。
3. **补接 `suspension.html` 与 `review.html` 入口**：
   - `frontend/pages/home.js` 的 `ROUTE 02` 链接列表内补充：`双叉臂硬点与选簧 ↗` (`suspension.html`) 与 `跨组设计评审与交接 ↗` (`review.html`)。
   - `frontend/pages/learning.js` 在 `.learn42` 容器**外部之后**（绝不能放进 `.learn42` 里，保持 `.learn42 a` 恰好 15 个！）追加一行紧凑链接条：`<div class="kentry"><a href="suspension.html" target="_blank" rel="noopener">实训 · 双叉臂硬点与选簧 ↗</a><a href="review.html" target="_blank" rel="noopener">实训 · 跨组设计评审与交接 ↗</a></div>`。

---

## 2. 五大子实验室 `localStorage` 一键草稿接力（`fl_lab_relay_v1`）

保留全部原有 JSON 导出/导入按钮与校验流程 100% 不动！
- **自动写入草稿**（键名 `fl_lab_relay_v1`，对象 `{layout, wheel, hard, roll, all}`，每次 `try/catch` 安全读写）：
  - `frontend/layout/ui.js`：点击 `#save` 时把当前导出的 `report` 对象写入 `relay.layout`；
  - `frontend/wheel/ui.js`：点击 `#save` 时把当前导出的 `report` 对象写入 `relay.wheel`；
  - `frontend/suspension/ui.js`：点击 `#save` 时把当前导出的 `report` 对象写入 `relay.hard`；
  - `frontend/suspension/roll.js`：点击导出时把当前导出的 `report` 对象写入 `relay.roll`；
  - `frontend/handoff/io.js`：点击 `#save` 或导出 JSON 时把 `{schema, selected, ...state}` 写入 `relay.all`。
- **一键读取同步**（默认 `hidden`，只在检测到有效本地草稿时显示，**不影响全新无缓存的 QA 环境**！）：
  - `frontend/handoff/handoff.html` + `frontend/handoff/io.js`：在 `#transfer` 内增加 `<button id="syncRelay" type="button" hidden>同步上一步草稿</button>`。加载及 `storage` 事件时检查 `fl_lab_relay_v1` 中最新的 `layout` 或 `wheel` 是否通过 `decode(...)`；有效则显示按钮，点击后调用现有 `decode` + `stage` 流程确认载入！
  - `frontend/review/review.html` + `frontend/review/review.js`：在 `#demo` 旁增加 `<button id="syncRelay47" type="button" hidden>同步本机草稿</button>`。加载及 `storage` 事件时检查 `fl_lab_relay_v1` 中能通过 `parse47(...)` 的上游报告（`layout/wheel/all/hard/roll`）；存在至少 1 份则显示按钮，点击后调用 `prepare47(docs)` 确认载入！

---

## 3. 3D 引擎 `cad3d.js` RealView 交互三件套（15 台设备全员继承）

修改 `frontend/components/cad3d.js`、`frontend/pages/instruments.js`（`.cad3d-bar`）、`frontend/styles/instruments.css`：
1. **外壳透视（X-Ray 解剖）**：
   - `createCad3DViewer` 内部维护 `let xray = false;`，返回对象暴露 `setXray(on) { xray = !!on; request(); }`。
   - 在 `render()` 遍历 `model.groups` 时，若 `xray` 为 true 且 `(!state.process && g.part !== state.part) || (state.process && g.part === 0)`，将此组 item 路由进 `glass` 透明渲染队列，并为其设置临时 `item.alpha = Math.min(item.material.opacity ?? 1, 0.22)`（**严禁直接修改 `item.material.opacity`**！），在 `shade(item, view)` 中使用 `item.alpha ?? opacity` 传给 `gl.uniform4f`。
   - `frontend/pages/instruments.js` 的 `.cad3d-bar` 中在 `[data-explode]` 旁增加 `<button data-xray aria-pressed="false">透视解剖</button>`，点击切换 `viewer.setXray(on)`；切换 3D/2D 视图时重置 `aria-pressed="false"`。
2. **悬停拾取微高光（Hover Pick）**：
   - 从 `pick(e)` 抽取公共几何命中函数 `hitPart(e)` 返回命中 `part` 或 `undefined`。
   - 新增 `let hoverPart = null, lastHover = 0;`，在 `pointermove` 且 `!drag && state.process === false` 时按 `50ms` 节流更新 `hoverPart = hitPart(e) ?? null`，`canvas.style.cursor = hoverPart != null ? 'pointer' : ''`，仅在变化时调用 `request()`；在 `pointerleave` 与 `pointerdown` 时清空 `hoverPart`。
   - 在 `render()` 中，当 `!state.process && hoverPart === g.part` 时将 `item.highlight` 叠加 `+0.15`。
3. **平滑相机预设过渡**：
   - 将 `setView(view)` 改为调用 `const [a,b] = ({iso, front:[0,0], top:[0,78]})[view] || iso; setCamera(a, b, 1);`（`reduced()` 下 `render()` 自动 `t = 1` 瞬切，完全遵守 `data-motion="reduced"`）。

完成后输出简洁修改文件清单（≤ 8 行），即刻结束。
