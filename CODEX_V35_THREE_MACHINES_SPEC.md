# Formula Lab v35（v4.5 电影级 RealView 零读版）：创建 3 个 `.3d.js` 文件（`--effort medium`）

`frontend/components/machines/{press-brake,surface-grinder,band-saw}.meta2d.js` 已预置并经 Chrome 实测通过（完整元数据 + 动画 2D 蓝图 + 搜索 + 对比度）。
**请勿读取任何文件！** 直接 **第 1 轮创建 3 个高细节 `.3d.js` 文件**，**第 2 轮跑验收命令**，exit 0 即止。

## 禁令
- **零读文件**（禁读 `.meta2d.js`、`instruments-3d.js`、`pages/`、`qa/`、`work/`、PNG 图片）。
- 禁 `git commit`/`push`。通过后输出 ≤3 行总结。

## 3D API 速查
`machine3DRegistry['<id>']=(ctx)=>{ const {mats,mat,X,Z,O,pose,rad,each,arc,box,cyl,ball,turned,ring,pipe,screw,knurl,wheel,digits,assembly,prefab,cad,emit,model}=ctx; ... };`
- `assembly(vecs7,[yaw,pitch])` → `{unit,focus}`；`focus(s, parts7, steps6)` 中每项为 `[group,[x,y,z]]`
- `emit(g,rows)`: `['b',m,x,y,z,w,h,d,rot]` | `['cb',m,x,y,z,w,h,d,c,rot]`（倒角块） | `['c',m,x,y,z,r,h,rot,n]` | `['r',m,x,y,z,r,bore,h,rot]` | `['s',m,x,y,z,r]` | `['p',m,pts,r]`
- `m` 名：`steel/alum/iron/black/white/brass/blue/enamel/red/green/ruby/wire/paint/yellow/light/glass/chrome`
- `cad`: `bed(g,w,h,d,y0,body,top)` | `tTable(g,y,w,d,slots)` | `vise(g,x,y,z,open,w)` | `guard(g,x,y,z,w,h,d,rot)` | `sparks(g,x,y,z,dirX,n)` | `arrow(g,pts,m,r)`
- `prefab`: `handwheel(g,x,y,z,r,rot)` | `buttonBox(g,x,y,z,rot,onG,onR)` | `cncPanel(g,x,y,z,val,rot)` | `hydraulicCyl(g,x,y,z,r,bodyH,rodExt,rot)` | `bellows(g,x,y,z,w,h,d,folds,axis)` | `clamp(g,x,y,z,rot)` | `footPedal(g,x,y,z,rot,pressed)` | `beacon(g,x,y,z,active)`（三色报警灯） | `gauge(g,x,y,z,r,rot)`（液压表）
- `model.update=(s,t)=>{ ... }`（`s={process,part,step,progress,fault}`）；`model.detail={point,size,parts,compact:true}`

## 3 个待建文件（硬质量门槛：`meshes ≥ 55`, `colors ≥ 70`, `fill 0.08–0.88`, `front_vs_iso > 20`）
1. `frontend/components/machines/press-brake.3d.js`（`iso=[-28,16]`,`fault[0]=2`）：C型倒角侧板 `x=±34`、`cad.bed(y0=0,h=24)` + V槽下模(`y=30,z=4`)、双 `prefab.hydraulicCyl(x=±26,y=70)` + `prefab.gauge` + `prefab.beacon` 驱滑块与鹅颈上模下行、后挡料 `z=-14`、`prefab.cncPanel(44,52,16,90)`、`prefab.footPedal(12,0,32)`、铰接铝板耳片绕 `(0,30,4)` 从 `180°→90°` 折弯（`s.fault` 红手警戒块+`cad.arrow`）、`detail:[0,31,4],size:26`。
2. `frontend/components/machines/surface-grinder.3d.js`（`iso=[-26,20]`,`fault[0]=2`）：`cad.bed(y0=0,h=24)`、`cad.tTable(27)`、`prefab.bellows`×2、`prefab.handwheel`×2、`prefab.buttonBox`、`prefab.beacon`、电磁吸盘 `y=31..35`（绿/红灯）+ 挡块 + 淬硬垫片、后立柱 + 砂轮头 + 护罩 + 旋转白刚玉砂轮 `y=44` + 金刚石修整笔 + `cad.sparks` + `cad.guard`（`s.fault` 红灯+`cad.arrow` 抛射垫片）、`detail:[0,37,2],size:24`。
3. `frontend/components/machines/band-saw.3d.js`（`iso=[-24,20]`,`fault[0]=0`）：蓝灰 `cad.bed(y0=0,h=24)`、`cad.vise` 夹 `4130` 钢管 `x=-24..22,z=2` + 可翻让定长挡尺 `x=24`、左后铰接 `[-28,28,-4]` 带动倾转锯弓 `34°→0°`（双锯轮+锯条环+导向块+半透护罩）、斜置 `prefab.hydraulicCyl` + `prefab.gauge`、冷却泵+`prefab.buttonBox`+`prefab.beacon`（`s.fault` 锯齿红标警示）、`detail:[6,28,2],size:22`。

## 唯一验收命令
`python scripts/snap_machine.py --ids press-brake surface-grinder band-saw --out work/v35_preview --prefix v35`
