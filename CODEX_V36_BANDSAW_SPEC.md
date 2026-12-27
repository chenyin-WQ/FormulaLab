# Formula Lab v36（省 Token 插件化版）：卧式带锯床 G4028（`--effort medium`）

> **目标**：仅新增 `15 band-saw`（G4028 卧式金属带锯床），凑齐 **15 台** 离线 3D+2D 双模式设备（`7 量具 + 8 车间加工设备`）。
> **强度**：Codex CLI **`--effort medium`**（目标消耗 `35K–55K` tokens）。
> **硬体积预算**：`方程式工坊.html < 4,250,000` 字节。

---

## 0. 严格禁令（防 Token 浪费铁律）

1. **禁止读取** `frontend/components/instruments-3d.js`、`frontend/pages/instruments.js`、`qa/verify.py`、`work/upstream_skills/`。
2. **禁止手写**临时 Playwright 脚本，**禁止运行** `qa/verify.py` 或探测 `uv`/`pip`。
3. **只修改/创建 2 个目标文件**：
   - 追加 `band-saw` 数据到 `content/machining/instruments.js` 末尾 `];` 前
   - 创建 `frontend/components/machines/band-saw.js`（约 `7–9 KB`，同时注册 `machine3DRegistry['band-saw']` + `machine2DRegistry['band-saw']`）
4. **仅运行 1 条验收命令**：
   `python scripts/snap_machine.py --ids band-saw --out work/v36_preview --prefix v36`
5. **严禁执行 `git commit` 或 `git push`**。

---

## 1. 插件 API 速查（免读大文件）

- 3D：`machine3DRegistry['band-saw'] = (ctx) => { ... };`（`ctx` 含 `geo`, `mats`, `mat`, `X`, `Z`, `O`, `pose`, `rad`, `each`, `arc`, `digits`, `group`, `add`, `box`, `cyl`, `ball`, `turned`, `ring`, `pipe`, `screw`, `knurl`, `wheel`, `prefab`, `model`, `assembly`；用法 `const {unit, focus} = ctx.assembly(vectors, [yaw, pitch])`）。
- 工业预制件 `ctx.prefab`（一行调用高细节部件）：`handwheel(g,x,y,z,r,rot)`, `buttonBox(g,x,y,z,rot,onGreen,onRed)`, `cncPanel(g,x,y,z,val,rot)`, `hydraulicCyl(g,x,y,z,r,bodyH,rodExt,rot)`, `bellows(g,x,y,z,w,h,d,folds,axis)`, `clamp(g,x,y,z,rot)`, `footPedal(g,x,y,z,rot,pressed)`。
- 2D：`machine2DRegistry['band-saw'] = (tool) => ({ machine, process, seek, cue, motion });`（`viewBox="0 0 920 420"`，使用 `.steel/.paper/.moving/.grip/.reference/.focus/.leader/.guide/.small/.accent`）。
- `scripts/build.py` 自动打包 `frontend/components/machines/*.js`。

---

## 2. 已核验设备数据（`15 band-saw`）

- `id: 'band-saw'`, `kind: 'machine'`, `short: '卧式带锯床'`, `name: 'G4028 卧式金属带锯床'`, `guide: 'm-01'`
- `keywords: '带锯床 卧式带锯床 G4028 锯条 下料 选齿 打齿 4130钢管 液压下降 定长挡尺 BV13e4y1Q7Bp'`
- `video`: `{bv:'BV13e4y1Q7Bp',aid:556788639,title:'锯床的使用方法',uploader:'自学智造',durationText:'04:57',durationSec:297,pubDate:'2022-08-07',views:9780,favorites:72,likes:86,coins:14,url:'https://www.bilibili.com/video/BV13e4y1Q7Bp'}`
- `parts`（7）：`01 铸铁底座与集液盘`, `02 快夹虎钳与定长挡尺`, `03 铰接锯弓与双锯轮`, `04 双金属锯条与导向块`, `05 液压缓降油缸`, `06 冷却泵与控制盒`, `07 锯条防护罩`
- `steps`（6，`breaks:[0,.16,.32,.46,.61,.86]`, `previews:[.10,.28,.42,.57,.76,.96]`）：
  `01 选齿与张紧检查`（**故障开关 `fault[0]=0`**：`细齿 ≥ 3 齿咬合 ✓` vs `粗齿切薄管打齿崩刃 ✗`）→ `02 托料与定长` → `03 快夹锁紧与让尺` → `04 合罩启动与接近` → `05 液压缓降锯切` → `06 停稳抬弓与验长`
- **3D 核心视觉与坐标骨架**（`model.iso=[-24,20]`）：蓝灰铸铁底座与 recessed 冷却槽 `y=0..24`，前侧快夹虎钳（`z=2`）夹持沿 X 的 `4130` 钢管（`x=-24..22`）+ 可翻让定长挡尺（`x=24`）；左后铰接轴 `[-28,28,-4]` 带动倾转铸铁锯弓（倾角从 `34°` 缓降至 `0°`），锯弓局部含双锯轮（`x=-24` 与 `x=22`）、连续双金属锯条环、硬质合金导向块与半透防护罩；斜置 `prefab.hydraulicCyl` 控制缓降；右侧配冷却泵与 `prefab.buttonBox`；`model.detail={point:[6,28,2],size:22,parts:[1,2,3],compact:true}` 呈现 **细齿 ≥ 3 齿咬合 vs 粗齿打齿崩刃红色警示**（`fault[0]=0`）。

---

## 3. 验收标准
1. 运行 `python scripts/snap_machine.py --ids band-saw --out work/v36_preview --prefix v36` 必须 exit `0`（自动校验视口填充率、动作差、故障差、2D SVG 越界、4 主题 AA+、搜索、`390px` 溢出、离线体积 `< 4,250,000` 字节，并输出 5 视图联系表）。
2. **省 Token 目检规则**：仅打开 **1 张** 紧凑合成图 `work/v36_preview/v36_band-saw_sheet.png`（禁止单独读取 5 张全尺寸单图！），确认无悬空/穿模/遮挡与锯齿特写清晰。
