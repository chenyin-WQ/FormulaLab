# Formula Lab v35 实施规范：再增 3 台 FSAE 车间 3D 加工设备（液压折弯机 / 平面磨床 / 卧式带锯床）

> **目标模型 / 思考强度**：Codex CLI `gpt-6.3-astra` / **`--effort high`**
> **前置基线**：v34 已完成并推送（12 台设备 + 安全构建压缩后体积 `<= 4,160,000` 字节）。
> **硬体积预算**：本波完成后 `方程式工坊.html` 必须 **`< 4,250,000` 字节**。**严禁引入外部依赖、CDN 或新增位图**。
> **Git 约束**：Codex 沙箱 `.git` 只读，**严禁执行 `git commit` 或 `git push`**。

---

## 1. 精选 Skill 约束（强制）

**只读取并遵循以下 2 个精简 Skill**：
1. `skills/formula-lab-iterative-craft/SKILL.md`
2. `skills/fsae-3d-instrument-modeler/SKILL.md` 及 `skills/fsae-3d-instrument-modeler/references/webgl2-cad-spec.md`

**明确禁止**读取 `work/upstream_skills/` 或其它无关 Skill。

---

## 2. 复用共享架构新增 3 台 3D+2D 双模式机床（总计 `15` 台：`精密量具 · 7` + `车间加工设备 · 8`）

全部复用 `mountMachineLab`、`cad3d.js`（GGX 拉丝/车削金属、砂铸铁、地面接触阴影）、画中画特写窗、双分组 `.il-tabs` 与 `0%–100%` 连续时间轴：

### 2.1 设备 `13` · 液压折弯机（`press-brake`）
- **已核验伴学视频（严禁虚构）**：
  - `bv`: `BV1uKRHYDEVG`, `aid`: `114142413328497`
  - `title`: `#折弯机DA53T系统操作方式，手动页面的基本操作方式#折弯机系统操作#DELEMDA53T，#DA53T折弯机操作视频，#亚威折弯机`
  - `uploader`: `江苏克劳斯机床`, `durationText`: `05:23` (`323s`), `pubDate`: `2025-03-11`, `views`: `4494`, `favorites`: `123`, `likes`: `53`, `coins`: `6`
  - `url`: `https://www.bilibili.com/video/BV1uKRHYDEVG`
  - 诚实性声明：依据视频主题及数控折弯机标准安全操作规程整理，不虚构逐字口播/时间码。
- **元数据**：`id: 'press-brake'`, `short: '液压折弯机'`, `name: 'WC67Y 数控液压折弯机'`, `guide: 'm-01'`, `kind: 'machine'`
- **关键词**：`'折弯机 液压折弯 钣金 DA53T K因子 折弯系数 V槽 下模 鹅颈上模 后挡料 折弯耳片 BV1uKRHYDEVG'`
- **7 大部件**：`01 C型机身与双油缸`、`02 滑块与鹅颈上模`、`03 下模座与 V 槽`、`04 后挡料定位指`、`05 数控面板 DA53T`、`06 脚踏开关与光幕`、`07 铝板支架与孔边安全`。
- **3D 几何 & 6 步动画（`0%–100%`）**：
  - 工业灰蓝焊接 C 型机身 + 双顶置液压缸 + 下压滑块与鹅颈上模 + V 槽下模 + 电动后挡料指 + 脚踏开关 + DA53T 悬臂屏 + **FSAE 铝板支架沿 V 槽真实从 `180°` 折弯成 `90°`！**
  - **故障对照（Step 03 `踩踏下压与远离模口`）**：`双手远离模口 · 孔距≥2.5t ✓` vs `手伸模口 / 孔近折弯线拉长 ✗`（红标警示压伤与拉孔变形）。

### 2.2 设备 `14` · 平面磨床（`surface-grinder`）
- **已核验伴学视频（严禁虚构）**：
  - `bv`: `BV1KS4y1q7co`, `aid`: `727424914`
  - `title`: `4磨床—砂轮及其平衡和修整`
  - `uploader`: `沧野极匠`, `durationText`: `04:08` (`248s`), `pubDate`: `2022-06-13`, `views`: `19361`, `favorites`: `290`, `likes`: `136`, `coins`: `26`
  - `url`: `https://www.bilibili.com/video/BV1KS4y1q7co`
  - 诚实性声明：依据视频主题及卧轴矩台平面磨床标准安全修整磨削规程整理，不虚构逐字口播/时间码。
- **元数据**：`id: 'surface-grinder'`, `short: '平面磨床'`, `name: 'M7130 卧轴矩台平面磨床'`, `guide: 'm-06'`, `kind: 'machine'`
- **关键词**：`'平面磨床 M7130 磨床 砂轮 金刚石修整 电磁吸盘 挡块 火花 精磨垫片 平面度 BV1KS4y1q7co'`
- **7 大部件**：`01 铸铁床身与手轮`、`02 电磁吸盘与通磁开关`、`03 挡块与精磨垫片`、`04 砂轮主轴与防护罩`、`05 金刚石砂轮修整器`、`06 冷却喷嘴与接屑盘`、`07 急停与安全护屏`。
- **3D 几何 & 6 步动画（`0%–100%`）**：
  - 工业深灰铸铁床身 + 纵横镀铬手轮 + 矩形电磁吸盘（配绿/红通磁灯）+ FSAE 淬硬垫片与周边挡块 + 立柱砂轮箱 + 防护罩内旋转砂轮 + 金刚石修整笔 + 橙黄磨削火花！
  - **故障对照（Step 03 `通磁吸牢与推拉复核`）**：`通磁吸牢 + 挡块防滑 ✓` vs `忘开磁吸盘工件飞出 ✗`（红标抛射轨迹警示）。

### 2.3 设备 `15` · 卧式带锯床（`band-saw`）
- **已核验伴学视频（严禁虚构）**：
  - `bv`: `BV13e4y1Q7Bp`, `aid`: `556788639`
  - `title`: `锯床的使用方法`
  - `uploader`: `自学智造`, `durationText`: `04:57` (`297s`), `pubDate`: `2022-08-07`, `views`: `9780`, `favorites`: `72`, `likes`: `86`, `coins`: `14`
  - `url`: `https://www.bilibili.com/video/BV13e4y1Q7Bp`
  - 诚实性声明：依据视频主题及金属卧式带锯床标准下料与选齿规程整理，不虚构逐字口播/时间码。
- **元数据**：`id: 'band-saw'`, `short: '卧式带锯床'`, `name: 'G4028 卧式金属带锯床'`, `guide: 'm-01'`, `kind: 'machine'`
- **关键词**：`'带锯床 卧式带锯床 G4028 锯条 下料 选齿 打齿 4130钢管 液压下降 定长挡尺 BV13e4y1Q7Bp'`
- **7 大部件**：`01 铸铁底座与集液盘`、`02 快夹虎钳与定长挡尺`、`03 铰接锯弓与双锯轮`、`04 双金属锯条与导向块`、`05 液压缓降油缸`、`06 冷却泵与控制盒`、`07 锯条防护罩`。
- **3D 几何 & 6 步动画（`0%–100%`）**：
  - 深蓝灰底座与冷却槽 + 快夹虎钳夹持 `4130` 钢管 + 定长挡尺 + 可俯仰铰接铸铁锯弓与双轮 + 移动双金属锯条 + 导向块 + 液压缓降油缸！
  - **故障对照（Step 01 `选齿与张紧检查`）**：`细齿 ≥ 3 齿咬合 ✓` vs `粗齿切薄管打齿崩刃 ✗`（画中画特写红标警示锯齿崩断）。

---

## 3. 构建与 QA 验收（`scripts/build.py` & `qa/verify.py`）

1. 执行 `python scripts/build.py`，确认 `方程式工坊.html < 4,250,000` 字节！
   - 若接近 `4.25 MB`，优先压缩共享几何生成辅助函数，严禁删减功能或画质。
2. 更新 `qa/verify.py`：
   - `OUT = ROOT / "work/v35_preview"`
   - 更新 `check_v27_instruments` 覆盖全部 **`15` 台设备**（7 精密量具 + 8 车间设备）；
   - 新增 `check_v35_three_machines(page, go, snap)`：校验 `press-brake` / `surface-grinder` / `band-saw` 的 3D/2D 双模式、WebGL2 非空白着色、时间轴动态像素变化、故障切换、已核验 B 站卡片、`Ctrl+K` 搜索、`#machining/m-01` & `m-06` 双向链接、移动端 `390×844` 零溢出；
   - 截取 7 张验收图：`v35_brake_iso.png`、`v35_brake_bend.png`、`v35_grinder_iso.png`、`v35_grinder_fault.png`、`v35_bandsaw_iso.png`、`v35_bandsaw_cut.png`、`v35_mobile_brake.png`。
3. 全部硬门禁 exit `0`：`qaRoutes >= 373`、8 宽度零溢出、4 主题 AA+ `>= 4.5:1`、`60.0 fps` 风洞、`方程式工坊.html < 4,250,000` 字节、`34` WebP、`6` 导航、零外网请求、受保护文件 SHA-256 不变。
