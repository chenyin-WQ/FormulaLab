# Formula Lab v18 — 8 个工程计算器 `#calc/0..7` 实时滑块联动交互 SVG 物理图示引擎

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：给全部 **8 个工程计算器（`#calc/0..7`）** 新增**随滑块实时变形响应的蓝图 SVG 物理图示组件**（`frontend/components/calc-visuals.js`），让新手拖一下滑块就能立刻“看见”物理变化，并附上直达对应 `#series/:slug/:stage` 动画专题按钮。

---

## 一、硬性约束
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.4 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 静止清晰。
3. 严禁改动 `calculators/core/tools.js` 已有计算公式与错误边界提示；新增文件 `frontend/components/calc-visuals.js` 必须在 `scripts/build.py` `JS_FILES` 中注册。

---

## 二、8 张实时同步交互 SVG（`viewBox="0 0 640 240"`，`data-calc-visual="${idx}"`）
1. **`calc/0` 静态轴荷与质心**：侧视轴距标尺 + 实时平移质心 `CoG` 准星 + 前后轮荷柱状条（显示 `β% / (1-β)%`）。
2. **`calc/1` 车架扭转刚度**：前视车架截面框随 `θ` 角度实时轻微扭转变形 + `±F` 力偶箭头 + 扭转刚度标尺。
3. **`calc/2` 悬架偏频与轮心刚度**：简化弹簧-质量示意图（弹簧匝数/间距随 `k轮` 压缩响应）+ 目标偏频频谱带（`偏软 / 无空套合理 / 强空套 / 过硬` 指示针实时移动）。
4. **`calc/3` 制动载荷转移**：侧视急刹载荷前移矢量化箭头 + 动态前/后轴竖向载荷对比条（超限后轮离地时高亮红色警示）。
5. **`calc/4` 传动比与理论车速**：实时绘制 `n → v` 线性车速响应曲线 + 当前输入转速定位点与常用极速区间带（`95–130 km/h`）。
6. **`calc/5` 数据记录容量**：实时写入速率条与 SD 卡容量占比可视化（按 `5–50 MB` / `50–150 MB` / `>150 MB` 分色提示）。
7. **`calc/6` 下压力与空气阻力**：侧视简化翼面 + 长度随 `F_down` / `F_drag` 实时伸缩的箭头 + `L/D` 气动效率仪与 `12 kg` 空套自重基准线。
8. **`calc/7` 定圆侧向加速度**：俯视定圆轨迹 + 速度切线/向心加速度矢量 + `g` 值色带指示（`磨合 / 常见热熔胎 1.2–1.7 g`）。

## 三、交互联动与专题跳转
- 拖动滑块或修改数字输入时，**仅局部更新 SVG 容器**（绝不重绘输入框导致丢失焦点！）。
- 每张可视化卡片底部附紧凑 **`配套全流程动画专题 →`** 深链接（直达 `#series/chassis/6`、`#series/suspension/5`、`#series/braking/1`、`#series/aero/1` 等）。

## 四、QA 与验收
- `qa/verify.py`（`OUT = ROOT / "work/v18_preview"`）：新增 `check_v18_calc_visuals`，依次访问 `#calc/0..7`，断言 SVG 渲染无文字重叠、修改滑块后 `[data-calc-visual]` 内容实时更新且焦点未丢失、`390px` 零横向溢出；截图 `calc0_visual.png`、`calc2_visual.png`、`calc6_visual.png`、`calc_mobile.png`。
- 更新 `README.md`、`qa/badcases.md`，确认 `python scripts/build.py` 与 `python qa/verify.py` 退出 `0`。
