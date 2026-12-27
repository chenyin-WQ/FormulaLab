# Formula Lab v29 实施规范：零依赖 WebGL2 交互三维机械与量具模型（`#instruments/:id`）

> **目标模型 / 思考强度**：Codex CLI `gpt-6.3-astra` / `--effort high`
> **前置基线**：`origin/main` (`e86a48a`, v28 已通过 366 路由 / 8 宽度零溢出 / 4 主题 AA+ / 60.0 fps / `4,062,028` 字节)
> **硬体积预算**：`方程式工坊.html` 必须 `< 4,250,000` 字节（当前余量约 `188 KB`）。**严禁引入 `three.min.js`、任何 CDN 外链或新增位图**。
> **Git 约束**：Codex 沙箱 `.git` 只读，**严禁执行 `git commit` 或 `git push`**。

---

## 1. 精选 Skill 约束（强制）

**只读取并遵循以下 2 个精简 Skill**：
1. `skills/formula-lab-iterative-craft/SKILL.md`
2. `skills/fsae-3d-instrument-modeler/SKILL.md` 及 `skills/fsae-3d-instrument-modeler/references/webgl2-cad-spec.md`

**明确禁止**读取 `work/upstream_skills/` 原始大文件或其它无关 Skill。

---

## 2. 零依赖 WebGL2 引擎（`frontend/components/cad3d.js`）

编写紧凑、稳健、纯 JS（无 `import`/`export`、无 `fetch`）的 WebGL2 参数化 CAD 引擎，暴露全局 `createCad3DViewer(container, options)`：

1. **WebGL2 初始化与释放**：
   - `canvas.getContext('webgl2', { antialias: true, alpha: true, preserveDrawingBuffer: true })`；若浏览器不支持 WebGL2，自动显示清晰提示并引导切换至「2D 精密图纸」。
   - `DEPTH_TEST`、合理背面剔除（薄片/剖面双面可配）、`DPR <= 2`。
   - `destroy()` 必须取消 `requestAnimationFrame`、通过 `AbortSignal` 移除监听、删除 buffers/VAO/program，并调用 `WEBGL_lose_context` 释放上下文。
2. **GLSL ES 300 es 影棚金属着色器**：
   - 暖前左主光 + 冷后右轮廓光 + 主题自适应半球补光 + 程序化软箱高光反射带 + Fresnel 轮廓亮边 + ACES Filmic 色调映射 + sRGB 输出。
   - 支持 `color`、`metal`、`rough`、`emissive`、`opacity`（半透明队列延后绘制、`depthMask(false)`）与 `highlight` 选中高亮。
3. **几何图元库（`cad3d.geo`）**：
   - `box(w, h, d)`、`cylinder(rTop, rBot, h, segs=24)`、`sphere(r, lat=14, lon=20)`、`torus(R, r, segU=28, segV=12)`、`tube(points3D, r, segs=10)`、`helix(R, length, turns, wireR, segsPerTurn=14)`、`lathe(profile2D, segs=24)`。
4. **相机交互与爆炸视图**：
   - `pointerdown/move/up`（带 `setPointerCapture`）支持 360° 水平旋转 `yaw` 与 `pitch ∈ [-78°, +78°]`；
   - 滚轮缩放仅在指针位于画布内时生效，另配 `＋`/`－` 按钮与合理 `minDist / maxDist` 钳制；
   - 支持 `setView('iso' | 'front' | 'top')`、`setExplode(0..1)` 平滑插值位移 `explodeVec: [dx, dy, dz]`；
   - **3D 投影标注层**：按 `MVP` 将关键部件锚点投影为 `%` 坐标写入 `.cad3d-labels`，钳制在 `[6%, 94%]`，避免重叠与裁切，使用 `var(--surface)` / `var(--ink)` 保证 4 主题 AA+ `>= 4.5:1`。
   - **`data-motion="reduced"` 兼容**：禁用常驻自动旋转与高频闪烁循环，交互、拖拽、切步和切视角时按需渲染清晰静帧。

---

## 3. 8 台设备参数化 3D 装配体（`frontend/components/instruments-3d.js`）

编写高质量、可辨识、真实机械比例的 3D 子装配模型（`buildInstrument3D(id)`），**每组零件带 `part`、`explodeVec` 与实时运动学更新 `update(state, time)`**：

### 3.1 旗舰：`wire-edm`（快走丝线切割机 · 最高精度）
按 7 大部件建构真实立体机身与运动件：
- `0` **储丝筒**：铸铁床身 + 双直线导轨 + **真 3D 螺旋单层排丝钼丝筒（可旋转 + 沿轴向往复平移）** + 驱动电机箱。
- `1` **上下导轮与导电块**：`lathe` V 槽精密上下导轮 + 陶瓷/硬质合金导电块。
- `2` **上下丝架臂**：重型立柱 + 悬臂式上下丝架臂与安装座。
- `3` **张紧轮与紧丝机构**：带弹簧与导轨的张紧轮摆臂组件。
- `4` **X-Y 十字滑台与工件夹具**：双层交叉滑台 + 压板螺栓 + **带可见切割缝的 FSAE 钢制耳片工件**。
- `5` **乳化液箱与同轴喷嘴**：底座水箱 + 上下同轴喷嘴 + **半透蓝色冷却液水柱（Step 06 激活）**。
- `6` **高频脉冲电源**：立式电源控制柜 + 凹陷波形面板 + 状态指示灯。

**双向实时联动**：
- 处于「01 整机结构解剖」：点击任一部件按钮（0–6）或直接关联选中态，高亮对应 3D 子装配（暖色自发光）并显示其 3D 投影标注；
- 处于「02 上丝与起割 6 步动画」：
  - `01 装钼丝盘`：侧方放丝架装夹 3D 新钼丝盘，电源柜红灯锁定 `高频 OFF`；
  - `02 丝筒压头`：储丝筒移至左限位并凸显端盖压丝点；
  - `03 单层排丝`：3D 螺旋排丝转动 + **排丝故障切换**：正常为整齐单层蓝银螺旋线圈；故障（`叠丝松圈卡断 ✗`）为突出外鼓、交叉杂乱的**红色 3D 叠丝线圈团**！
  - `04 导轮穿丝`：高亮 `tube()` 扫掠而成的 **完整 3D 闭环电极丝路径**，绕过储丝筒→导丝轮→下导轮→工件切缝→上导轮→张紧轮→回筒；
  - `05 紧丝校直`：张紧轮压紧丝路 + 显示垂直度校准指示杆（对比轻微倾斜）；
  - `06 试跑起割`：储丝筒往复运丝 + 上下喷嘴射出 **3D 半透蓝色乳化液水柱** + 切缝处 **发光火花簇脉冲**（reduced 模式下为清晰静帧火花）。

### 3.2 其余 7 台精密量具（全部真 3D 可旋转/可联动）
1. **`caliper` 游标卡尺**：拉丝不锈钢主尺 + 固定内外测量爪 + 随滑块平移的活动量爪与尾端深度尺 + 黄铜拇指滚轮与锁紧螺钉。
2. **`micrometer` 外径千分尺**：深灰隔热护套 C 型弓架 + 固定测砧 + 平移测微螺杆 + 旋转微分筒与棘轮测力旋钮 + 夹持中的薄壁套筒（过力模式可见微压缩形变）。
3. **`dial-indicator` 百分表**：带散热孔/划槽的 FSAE 立体旋转制动盘（随 `0–360°` 旋转）+ 磁性表座支架 + 圆柱表头与旋转 3D 指针（模式 2 切换 30° 倾斜杠杆测头）。
4. **`bore-gauge` 内径百分表**：剖切铝合金 FSAE 立柱轴承孔（`Ø42 H7`）+ 随 `-12°..+12°` 摆动的 3D 测杆、定心桥与钨钢测球 + 顶部立体百分表盘。
5. **`height-gauge` 高度尺**：`00` 级深黑大理石平台 + 重型底座与立柱 + 上下升降的划针滑座 + 精密 V 型块与 `Ø20` 标定芯轴。
6. **`go-nogo` 通止规**：剖切钢套通孔 + 滚花双头通端（绿环）与止端（红环）塞规，随 `PASS / REWORK / SCRAP` 模式动态插入或止于孔口。
7. **`cmm` 三坐标测量机**：大理石基座 + 可移动龙门桥（X/Y）+ Z 轴滑枕 + **发光红宝石测球**，停在立体 FSAE 立柱上对应基准面 A / 基准轴 B / 卡钳孔位，步骤 3 显示半透明绿色 `Ø0.05` 公差圆柱！

---

## 4. UI 与构建集成

1. **`frontend/pages/instruments.js`**：
   - 在 `.il-head` 标题栏新增双模式切换：**`3D 实体模型`（默认选中）** | **`2D 精密图纸`**；
   - `3D 实体模型` 模式下渲染 `.il-stage-3d`（WebGL2 画布 + `.cad3d-labels` 投影标注 + 简洁工具条：`等轴测 3D` / `正视` / `俯视` / `爆炸拆解` / `＋` / `－` + 爆炸滑块或开关 + 一行提示 `拖拽 360° 旋转 · 滚轮缩放`）；
   - `2D 精密图纸` 模式完整保留原有 `.il-scroll` + `.instrument-sheet` SVG + `放大图纸 ＋` 功能；
   - 底部 `.il-control`（量具滑块、工况、线切割 7 部件/6 步骤/排丝故障）与右侧 `.il-plate` 铭牌 **同时驱动 3D 与 2D**；
   - 路由离开或切回 2D 时必须干净调用 `viewer.destroy()`，严禁泄漏 WebGL 上下文。
2. **`frontend/styles/instruments.css`**：
   - 新增 `.il-view-switch`、`.il-stage-3d`、`.cad3d-canvas`、`.cad3d-labels`、`.cad3d-bar` 样式，背景沿用主题自适应干净影棚渐晕，按钮与标注在 4 套主题下对比度 `>= 4.5:1`，移动端 `390px` 零横向溢出。
3. **`scripts/build.py`**：
   - 在 `JS_FILES` 中 `frontend/pages/instruments.js` 之前加入 `"frontend/components/cad3d.js"` 和 `"frontend/components/instruments-3d.js"`。
   - 运行 `python scripts/build.py` 生成更新后的 `方程式工坊.html`、`site/`、`方程式工坊-静态网站.zip`。
   - **确认体积**：`方程式工坊.html < 4,250,000` 字节！若接近上限，优先精简重复代码与注释，严禁删减现有内容。

---

## 5. QA 验收脚本（`qa/verify.py`）

1. 将 `OUT` 更新为 `ROOT / "work/v29_preview"`。
2. 调整 `check_v27_instruments` 与 `check_v28_wire_edm`：先确认 `#instruments/:id` 默认打开 **`3D 实体模型`**，然后显式点击切换至 **`2D 精密图纸`** 执行原有全部 2D SVG 与交互断言（保证零回归）。
3. 新增 `check_v29_3d_models(page, go, snap)`：
   - 校验全部 8 台设备默认加载 `.cad3d-canvas` 且非空白（采样像素标准差/颜色种类 > 阈值，证明真实 WebGL2 阴影着色）；
   - 在 `#instruments/wire-edm` 执行真实鼠标拖拽旋转，断言前后画布图像数据发生变化；
   - 点击 `正视`、`俯视`、`等轴测 3D`、`爆炸拆解`，断言图像发生变化且零控制台错误；
   - 校验线切割机 Step 03 排丝故障切换、Step 04 闭环 3D 丝路、Step 06 火花冲液与游标卡尺 `0 → 35 mm` 滑块均触发实时 3D 更新；
   - 校验 4 主题下 `.instrument-lab`（含 3D 工具条与投影标注）对比度 `>= 4.5:1`；
   - 截取 8 张高清 3D 验收图：
     - `v29_3d_wire_edm.png`
     - `v29_3d_wire_edm_exploded.png`
     - `v29_3d_wire_edm_thread.png`
     - `v29_3d_wire_edm_fault.png`
     - `v29_3d_caliper.png`
     - `v29_3d_micrometer.png`
     - `v29_3d_cmm.png`
     - `v29_3d_mobile.png`（`390×844`）
4. 全量硬指标必须通过（exit `0`）：`qaRoutes >= 366`、8 宽度零溢出、4 主题 AA+、60.0 fps、`方程式工坊.html < 4,250,000` 字节、`34` 张 WebP、`6` 项顶部导航、零外网请求、受保护文件 SHA-256 不变。
