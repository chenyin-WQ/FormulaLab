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

- 3D：`machine3DRegistry['band-saw'] = (ctx) => { ... };`（`ctx` 含 `geo`, `mats`, `mat`, `X`, `Z`, `O`, `pose`, `rad`, `each`, `arc`, `digits`, `group`, `add`, `box`, `cyl`, `ball`, `turned`, `ring`, `pipe`, `screw`, `knurl`, `model`, `assembly`；用法 `const {unit, focus} = ctx.assembly(vectors, [yaw, pitch])`）。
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
- **3D 核心视觉**：深蓝灰底座与冷却槽、快夹虎钳夹持 `4130` 钢管 + 定长挡尺、铰接铸铁锯弓与双锯轮、移动双金属锯条与导向块、液压缓降油缸、半透锯条防护罩；画中画特写呈现 **细齿咬合 vs 粗齿打齿崩刃**。

---

## 3. 验收标准
运行 `python scripts/snap_machine.py --ids band-saw --out work/v36_preview --prefix v36` 必须 exit `0`。
