# Formula Lab v35（省 Token 插件化版）：液压折弯机 + 平面磨床（`--effort medium`）

> **目标**：仅新增 `13 press-brake`（液压折弯机 WC67Y）和 `14 surface-grinder`（平面磨床 M7130）两台 3D+2D 双模式机床。
> **强度**：Codex CLI **`--effort medium`**（目标消耗 `50K–85K` tokens）。
> **硬体积预算**：`方程式工坊.html < 4,250,000` 字节（当前 `4,133,406` 字节，余量 **`116.6 KB`**）。

---

## 0. 严格禁令（防 Token 浪费铁律）

1. **禁止读取** `frontend/components/instruments-3d.js`、`frontend/pages/instruments.js`、`qa/verify.py`、`work/upstream_skills/`（全部 API 已在下方完整列出！）。
2. **禁止手写**临时 Playwright 脚本，**禁止运行** `qa/verify.py` 或探测 `uv`/`pip`。
3. **只修改/创建 3 个目标文件**：
   - 追加两条设备数据到 `content/machining/instruments.js` 末尾 `];` 前
   - 创建 `frontend/components/machines/press-brake.js`（约 `7–10 KB`，同时注册 3D + 2D）
   - 创建 `frontend/components/machines/surface-grinder.js`（约 `7–10 KB`，同时注册 3D + 2D）
4. **仅运行 1 条验收命令**（内部会自动 `build.py` + 检查 WebGL2/拖拽/爆炸/故障/对比度/2D/搜索/390px 并出图）：
   `python scripts/snap_machine.py --ids press-brake surface-grinder --out work/v35_preview --prefix v35`
5. **严禁执行 `git commit` 或 `git push`**。完成后简要汇报并附实测体积即可。

---

## 1. 插件 API 速查（免读任何大文件）

`scripts/build.py` 会自动打包 `frontend/components/machines/*.js`（无需改 `build.py`）。

### 3D 注册：`machine3DRegistry['<id>'] = (ctx) => { ... };`
`ctx` 提供：
- `geo`：`box(w,h,d)`, `cylinder(rt,rb,h,segs)`, `sphere(r)`, `torus(R,r)`, `tube(pts,r)`, `helix(R,len,turns,wr)`, `lathe(profile,segs)`
- `mats`：`steel`, `alum`, `iron`, `black`, `white`, `brass`, `blue`, `enamel`, `red`, `green`, `ruby`, `wire`, `paint`, `yellow`, `light`, `glass`, `chrome`；自定义：`mat(0xhex, metal, rough, emissive=0, opacity=1)`
- 旋转常量：`X=[0,0,-90]`, `Z=[90,0,0]`, `O=[0,0,0]`
- 工具：`pose(x=0,y=0,z=0,rx=0,ry=0,rz=0)`、`rad(deg)`、`each(n,fn)`、`arc(cx,cy,z,r,a,b,n)`、`digits(g,val,x,y,z,size,mat)`
- 装配：`group(partIdx, explodeVec)`（`g.matrix`, `g.visible`, `g.highlight`）、`add(g,geometry,m,matrix)`、`box(g,m,x,y,z,w,h,d,rot)`、`cyl(g,m,x,y,z,r,h,rot,n)`、`ball(g,m,x,y,z,r)`、`turned(g,m,x,y,z,profile,rot,n)`、`ring(g,m,x,y,z,r,bore,h,rot)`、`pipe(g,m,pts,r)`、`screw(g,x,y,z,r,rot)`、`knurl(g,m,x,y,z,r,len)`、`wheel(g,x,y,z,r,rot)`
- 工业预制件 `ctx.prefab`（一行调用高细节部件，省代码更逼真）：
  - `prefab.handwheel(g,x,y,z,r=5.5,rot=Z)` — 带镀铬刻度环手轮
  - `prefab.buttonBox(g,x,y,z,rot=O,onGreen=true,onRed=false)` — 防水按钮盒（绿启/红停/状态灯）
  - `prefab.cncPanel(g,x,y,z,val=90,rot=O)` — 悬臂数控屏（DA53T 风：数码管+按键矩阵+急停蘑菇+波段旋钮）
  - `prefab.hydraulicCyl(g,x,y,z,r=3.5,bodyH=14,rodExt=6,rot=O)` — 带上下法兰与镀铬活塞杆的液压缸
  - `prefab.bellows(g,x,y,z,w,h,d,folds=7,axis='y')` — 风琴式防屑护罩（`axis`: `'x'|'y'|'z'`）
  - `prefab.clamp(g,x,y,z,rot=O)` — T型槽压板+阶梯垫块+螺柱+黄铜螺母
  - `prefab.footPedal(g,x,y,z,rot=O,pressed=false)` — 黄色护罩脚踏开关
- `model`：`model.iso=[yaw,pitch]`、`model.labels=[{group,point,text,warning?}]`、`model.detail={point,size,parts,compact:true}`（可选画中画特写）、`model.update = (s, time) => { ... }`
  - `s` 含：`{process, part, step, progress, fault}`；返回 `true` 表示需要持续动画刷新（`time` 为秒）。
- 辅助：`const {unit, focus} = ctx.assembly(vectors, [yaw, pitch])`（`vectors` 为 7 个 `[dx,dy,dz]` 爆炸向量）。`unit(partIdx)` 创建带爆炸向量的子组，`focus(s, partAnchors, stepAnchors)` 一行完成高亮与标注！

### 2D 注册：`machine2DRegistry['<id>'] = (tool) => ({ machine, process, seek, cue, motion });`
- `machine()`：返回 `<svg>` 内部 HTML（`viewBox="0 0 920 420"`，使用 `.steel/.paper/.moving/.grip/.reference/.focus/.leader/.guide/.small/.accent` 类，所有 `<text>` 须在 `[0..920, 0..420]` 内零裁切）。
- `process(step, fault)`：返回流程模式 SVG 内部 HTML（或动态 `seek(s)` 更新属性）。
- `seek(s)`：按 `s` (`{progress, step, fault, ...}`) 更新 2D 关键件位移/显隐。
- `cue(s)`：返回当前微状态字符串（例如 `62% · 压弯 90°`）。
- `motion(s)`：更新 `s` 的运动学参数（供 2D/3D 共用单一状态源）。

---

## 2. 待写入的两台已核验设备数据（写入 `content/machining/instruments.js`）

### 2.1 设备 `13`：`press-brake`（WC67Y 数控液压折弯机）
- `id: 'press-brake'`, `kind: 'machine'`, `short: '液压折弯机'`, `name: 'WC67Y 数控液压折弯机'`, `guide: 'm-01'`
- `keywords: '折弯机 液压折弯 钣金 DA53T K因子 折弯系数 V槽 下模 鹅颈上模 后挡料 折弯耳片 BV1uKRHYDEVG'`
- `video`: `{bv:'BV1uKRHYDEVG',aid:114142413328497,title:'#折弯机DA53T系统操作方式，手动页面的基本操作方式#折弯机系统操作#DELEMDA53T，#DA53T折弯机操作视频，#亚威折弯机',uploader:'江苏克劳斯机床',durationText:'05:23',durationSec:323,pubDate:'2025-03-11',views:4494,favorites:123,likes:53,coins:6,url:'https://www.bilibili.com/video/BV1uKRHYDEVG'}`
- `parts`（7）：`01 C型机身与双油缸`, `02 滑块与鹅颈上模`, `03 下模座与 V 槽`, `04 后挡料定位指`, `05 数控面板 DA53T`, `06 脚踏开关与光幕`, `07 铝板支架与孔边安全`
- `steps`（6，`breaks:[0,.16,.34,.56,.74,.88]`, `previews:[.1,.28,.46,.66,.82,.96]`）：
  `01 核对板厚与 V 槽` → `02 靠后挡料定位` → `03 踩踏下压与远离模口`（**故障开关 `fault[0]=2`**：`双手远离模口 · 孔距≥2.5t ✓` vs `手伸模口 / 孔近折弯线拉长 ✗`）→ `04 保压成形 90°` → `05 回弹补偿复核` → `06 退料测角验收`
- **3D 核心视觉与坐标骨架**（`model.iso=[-28,16]`）：双灰蓝 C 型侧板位于 `x=±34`，下横梁 `y=0..24` 托 V 槽下模（`y=26..30`，沿 X 开口中心 `y=30,z=4`）；双顶置 `prefab.hydraulicCyl` 位于 `x=±26,y=70` 驱动滑块与鹅颈上模下行压向 `y=30,z=4`；后挡料导轨与双定位指位于 `z=-12..-24`；悬臂 `prefab.cncPanel(val=90)` 位于 `[44,52,16]`；`prefab.footPedal` 位于 `[12,0,32]`；两片铰接 FSAE 铝板支架绕 `(0,30,4)` 从 `180°` 平板折弯至 `90°` L 形（故障态红手警戒区 + 安装孔椭圆拉长变形）；`model.detail={point:[0,31,4],size:26,parts:[1,2,6],compact:true}`。

### 2.2 设备 `14`：`surface-grinder`（M7130 卧轴矩台平面磨床）
- `id: 'surface-grinder'`, `kind: 'machine'`, `short: '平面磨床'`, `name: 'M7130 卧轴矩台平面磨床'`, `guide: 'm-06'`
- `keywords: '平面磨床 M7130 磨床 砂轮 金刚石修整 电磁吸盘 挡块 火花 精磨垫片 平面度 BV1KS4y1q7co'`
- `video`: `{bv:'BV1KS4y1q7co',aid:727424914,title:'4磨床—砂轮及其平衡和修整',uploader:'沧野极匠',durationText:'04:08',durationSec:248,pubDate:'2022-06-13',views:19361,favorites:290,likes:136,coins:26,url:'https://www.bilibili.com/video/BV1KS4y1q7co'}`
- `parts`（7）：`01 铸铁床身与手轮`, `02 电磁吸盘与通磁开关`, `03 挡块与精磨垫片`, `04 砂轮主轴与防护罩`, `05 金刚石砂轮修整器`, `06 冷却喷嘴与接屑盘`, `07 急停与安全护屏`
- `steps`（6，`breaks:[0,.16,.32,.50,.68,.86]`, `previews:[.09,.25,.42,.60,.78,.96]`）：
  `01 查砂轮裂纹与空转` → `02 修整砂轮平面` → `03 通磁吸牢与推拉复核`（**故障开关 `fault[0]=2`**：`通磁吸牢 + 挡块防滑 ✓` vs `忘开磁吸盘工件飞出 ✗`）→ `04 合屏对刀开冷却` → `05 往复精磨与光磨` → `06 退刀停稳再退磁`
- **3D 核心视觉与坐标骨架**（`model.iso=[-26,20]`）：深灰铸铁床身 `y=0..24`，滑鞍与往复工作台（`y=26..30`，沿 `X ∈ [-24,24]` 往复），两侧 `prefab.bellows` 防护导轨，前侧纵横 `prefab.handwheel` + `prefab.buttonBox`；矩形电磁吸盘（`y=31..35`，绿/红通磁灯）+ 周边钢挡块（或 `prefab.clamp`）+ 淬硬垫片（`y=35..37`）；后立柱 `z=-18` 配升降砂轮头、半圆防护罩与旋转白刚玉砂轮（`y≈44`），前置磁座金刚石修整笔、冷却喷嘴与切削线橙黄火花束（故障态 `fault[0]=2` 通磁灯变红，垫片沿红箭头抛射）；`model.detail={point:[0,37,2],size:24,parts:[1,2,3,4],compact:true}`。

---

## 3. 验收标准
1. 运行 `python scripts/snap_machine.py --ids press-brake surface-grinder --out work/v35_preview --prefix v35` 必须 exit `0`（自动校验非空白 WebGL2、视口填充率 `0.08–0.88`、拖拽旋转、爆炸拆解、动作位移差 `>25`、故障对比像素差、2D SVG 零越界、4 主题 AA+ `>= 4.5:1`、`Ctrl+K` 搜索、`390px` 零溢出、离线单文件 `< 4,250,000` 字节，并自动合成 `1200×640` 5 视图联系表）。
2. **省 Token 目检规则**：仅打开 **1 张/台** 紧凑合成图 `work/v35_preview/v35_press-brake_sheet.png` 与 `v35_surface-grinder_sheet.png`（禁止分别读取 5 张全尺寸单图！），确认无悬空件/穿模/遮挡与金属质感达标。
