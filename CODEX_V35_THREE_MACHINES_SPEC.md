# Formula Lab v35（3合1 极简省 Token 版）：折弯机 + 平面磨床 + 卧式带锯床（`--effort medium`）

> **目标**：补完已预置好全部元数据的 3 个插件文件 `frontend/components/machines/{press-brake,surface-grinder,band-saw}.js` 的 **3D（`machine3DRegistry`）+ 2D（`machine2DRegistry`）** 实现，凑齐 15 台离线设备。
> **预算**：**4–5 轮内完成**，`--effort medium`，目标总量 **`45K–70K` tokens**（~18K/台）。

## 0. 省 Token 铁律（严禁违背）
1. **禁止读取**：`content/machining/instruments.js`、`frontend/components/instruments-3d.js`、`frontend/pages/instruments.js`、`qa/verify.py`、`work/`。全部元数据已预置在 3 个目标文件顶部！
2. **只编辑 3 个文件**里的 `// TODO` 区块（不要改顶部已核验的 `instruments.push(...)` 数据！）：
   - `frontend/components/machines/press-brake.js`
   - `frontend/components/machines/surface-grinder.js`
   - `frontend/components/machines/band-saw.js`
3. **只跑 1 条验收命令**（内部自动构建、测体积、测 3D 填充率与居中 bbox、拖拽/爆炸/动作差/故障差、2D SVG 零越界与**零文本重叠**、4 主题 AA+、搜索、390px 零溢出）：
   `python scripts/snap_machine.py --ids press-brake surface-grinder band-saw --out work/v35_preview --prefix v35`
4. **禁止打开或检查 PNG 图片**（全部布局门禁已在脚本里文本化输出，主控外部负责目检）。
5. **禁止 `git commit` / `git push`**，通过后输出 ≤ 5 行总结即刻结束。

## 1. API 速查（零读大文件）
- **3D `ctx`**：`geo`, `mats`（`steel/alum/iron/black/white/brass/blue/enamel/red/green/ruby/wire/paint/yellow/light/glass/chrome`）, `mat(hex,metal,rough,emissive,opacity)`, `X/Z/O`, `pose(x,y,z,rx,ry,rz)`, `rad`, `each`, `arc`, `digits`, `group`, `add`, `box`, `cyl`, `ball`, `turned`, `ring`, `pipe`, `screw`, `knurl`, `wheel`, `assembly(vecs,[yaw,pitch])` → `{unit,focus}`, `model.detail={point,size,parts,compact:true}`。
- **`ctx.prefab` 一行工业件**：
  `handwheel(g,x,y,z,r=5.5,rot=Z)` | `buttonBox(g,x,y,z,rot=O,onG=true,onR=false)` | `cncPanel(g,x,y,z,val=90,rot=O)` | `hydraulicCyl(g,x,y,z,r=3.5,bodyH=14,rodExt=6,rot=O)` | `bellows(g,x,y,z,w,h,d,folds=7,axis='y')` | `clamp(g,x,y,z,rot=O)` | `footPedal(g,x,y,z,rot=O,pressed=false)`
- **2D `machine2DKit`**：`repeat, line, rect, circle, label, part, node, move, write, spin, show, rad, hand, partsSheet(parts,proc,title,extra)`（`viewBox="0 0 920 440"`，类名 `.steel/.paper/.moving/.grip/.reference/.focus/.leader/.guide/.small/.accent`，所有文字留足间距避免 `verify_sheet` 重叠报错）。

## 2. 三台机床 3D 骨架与核心动作
1. **`press-brake`（`iso=[-28,16]`，`fault[0]=2`）**：双灰蓝 C 型侧板 `x=±34`，下梁 `y=0..24` + V 槽下模（开口中心 `y=30,z=4`）；双 `prefab.hydraulicCyl` `x=±26,y=70` 驱滑块与鹅颈上模下行；后挡料导轨与双定位指 `z=-12..-24`；`prefab.cncPanel(val=90)` `[44,52,16]`；`prefab.footPedal` `[12,0,32]`；两片铰接 5052/6061 铝板耳片绕 `(0,30,4)` 从 `180°` 折弯至 `90°`（故障态红手警戒块 + 椭圆拉伸孔警示）；`model.detail={point:[0,31,4],size:26,parts:[1,2,6],compact:true}`。
2. **`surface-grinder`（`iso=[-26,20]`，`fault[0]=2`）**：深灰床身 `y=0..24`，往复工作台 `y=26..30`（`X∈[-24,24]`），两侧 `prefab.bellows`，前置 `prefab.handwheel`×2 + `prefab.buttonBox`；电磁吸盘 `y=31..35`（绿/红通磁灯）+ 挡块 + 淬硬垫片 `y=35..37`；后立柱 `z=-18` + 砂轮头 + 半圆护罩 + 旋转白刚玉砂轮 `y≈44` + 金刚石修整笔 + 冷却喷嘴 + 橙黄火花束（故障态红灯并沿红箭头抛射垫片）；`model.detail={point:[0,37,2],size:24,parts:[1,2,3,4],compact:true}`。
3. **`band-saw`（`iso=[-24,20]`，`fault[0]=0`）**：蓝灰底座 + 集液盘 `y=0..24`，前侧快夹虎钳 `z=2` 夹持沿 X 的 `4130` 钢管 `x=-24..22` + 可翻让定长挡尺 `x=24`；左后铰接轴 `[-28,28,-4]` 带动倾转锯弓（`34°→0°`）含双锯轮、连续双金属锯条环、导向块与半透护罩；斜置 `prefab.hydraulicCyl`；右侧冷却泵 + `prefab.buttonBox`；`model.detail={point:[6,28,2],size:22,parts:[1,2,3],compact:true}` 呈现细齿 `≥3` 齿咬合 vs 粗齿打齿崩刃红标。

## 3. 验收
运行 `python scripts/snap_machine.py --ids press-brake surface-grinder band-saw --out work/v35_preview --prefix v35` 必须 exit `0`（离线单文件 `< 4,250,000` 字节）。
