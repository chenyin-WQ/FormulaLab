# Formula Lab v35（v3 极速版）：3 台机床 3D 装配（`--effort low`）

> 3 个插件文件已预置 **100% 完整元数据 + 完整动画 2D 蓝图**，只需填充各文件 `machine3DRegistry[id]` 内的 `// TODO`！
> 目标：**2–3 轮结束**，`--effort low --ephemeral`，总耗 **`15K–25K` tokens（~5K–8K/台）**。

## 禁令（违反即浪费）
1. 禁止读取 `content/`、`frontend/components/instruments-3d.js`、`frontend/pages/`、`qa/`、`work/`。
2. 禁止改动 3 个文件里的 `instruments.push(...)` 与 `machine2DRegistry[...]`，只编辑 `machine3DRegistry[...]` 的 `// TODO`。
3. 禁止打开/检查任何 PNG 图片，禁止 `git commit`/`push`，通过后 ≤3 行汇报即止。

## 3D 速查（零读大文件）
- `ctx`：`mats` / `mat(hex,metal,rough,emissive,op)` / `X,Z,O` / `pose` / `rad` / `each` / `arc` / `box` / `cyl` / `ball` / `turned` / `ring` / `pipe` / `screw` / `wheel` / `digits` / `assembly(vecs,[yaw,pitch])`→`{unit,focus}` / `model.detail={point,size,parts,compact:true}`
- **`ctx.emit(g, rows)`**：`['b',m,x,y,z,w,h,d,rot]` | `['c',m,x,y,z,r,h,rot,n]` | `['r',m,x,y,z,r,bore,h,rot]` | `['s',m,x,y,z,r]` | `['p',m,pts,r]`（`m` 可传材质名如 `'steel'/'iron'/'blue'/'chrome'/'brass'/'yellow'/'ruby'/'light'/'black'/'white'/'alum'/'glass'`）
- **`ctx.cad`**：`bed(g,w,h,d,y0,body,top)` | `tTable(g,y,w,d,slots)` | `vise(g,x,y,z,open,w)` | `guard(g,x,y,z,w,h,d,rot)` | `sparks(g,x,y,z,dirX,n)` | `arrow(g,pts,m,r)`
- **`ctx.prefab`**：`handwheel(g,x,y,z,r,rot)` | `buttonBox(g,x,y,z,rot,onG,onR)` | `cncPanel(g,x,y,z,val,rot)` | `hydraulicCyl(g,x,y,z,r,bodyH,rodExt,rot)` | `bellows(g,x,y,z,w,h,d,folds,axis)` | `clamp(g,x,y,z,rot)` | `footPedal(g,x,y,z,rot,pressed)`

## 三台目标（仅改 `machine3DRegistry`）
1. `frontend/components/machines/press-brake.js`：C型侧板 `x=±34`、下梁 `cad.bed(y0=0,h=24)` + V槽下模（开口 `y=30,z=4`）、双 `prefab.hydraulicCyl` `x=±26,y=70` 驱滑块与鹅颈上模下行、后挡料 `z=-14`、`prefab.cncPanel(44,52,16,90)`、`prefab.footPedal(12,0,32)`、两片铰接 5052 铝板耳片绕 `(0,30,4)` 从 `180°→90°` 折弯（`s.fault` 显红手警戒区 + `cad.arrow`）、`detail:[0,31,4],size:26`。
2. `frontend/components/machines/surface-grinder.js`：深灰 `cad.bed(y0=0,h=24)`、`cad.tTable(27)`、`prefab.bellows`×2、`prefab.handwheel`×2、`prefab.buttonBox`、电磁吸盘 `y=31..35`（绿/红灯）+ 挡块 + 淬硬垫片、后立柱 + 砂轮头 + 护罩 + 旋转白刚玉砂轮 `y=44` + 金刚石修整笔 + `cad.sparks` + `cad.guard`（`s.fault` 红灯 + `cad.arrow` 抛射垫片）、`detail:[0,37,2],size:24`。
3. `frontend/components/machines/band-saw.js`：蓝灰 `cad.bed(y0=0,h=24)`、`cad.vise` 夹 `4130` 钢管 `x=-24..22,z=2` + 可翻让定长挡尺 `x=24`、左后铰接 `[-28,28,-4]` 带动倾转锯弓 `34°→0°`（双锯轮 + 锯条环 + 导向块 + 半透护罩）、斜置 `prefab.hydraulicCyl`、右侧冷却泵 + `prefab.buttonBox`（`s.fault` 锯齿红标警示）、`detail:[6,28,2],size:22`。

## 唯一验收命令
`python scripts/snap_machine.py --ids press-brake surface-grinder band-saw --out work/v35_preview --prefix v35`
