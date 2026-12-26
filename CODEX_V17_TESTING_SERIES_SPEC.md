# Formula Lab v17 — 动态赛项、测试数采与设计答辩全流程专题（11 视频 × 6 阶段交互动画）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md` 与 `skills/fsae-video-series-studio/SKILL.md`。
> 唯一主线：上线 **`#series/testing`（11 条已实时核验真实视频 × 6 阶段交互式 SVG 动画，阶段 02 支持八字绕环 / 高速避障 / 22km 耐久三赛项实时切换）**。

---

## 一、硬性约束与禁区
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.4 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画、`390px` `#videos` 首卡 `top < 780`。
3. 严禁编造 BV/逐帧文稿。

---

## 二、已核验视频（11 条，`seriesWorkflows.testing`）
- **Group `广东工业大学 E12 · FSEC 2024 赛项全录`（`臻电日记`）**：
  1. `BV1rz17YuEhb`（`05:38`, `338s`, Stage 2 · 八字绕环车载）— `[FSEC 2024] 广东工业大学 E12 八字绕环车载`
  2. `BV1cz17YgEZC`（`01:49`, `109s`, Stage 3 · 高速避障车载）— `[FSEC 2024] 广东工业大学 E12 高速避障车载`
  3. `BV1beSxYJEAp`（`39:39`, `2379s`, Stage 4 · 耐久测试车载）— `[FSEC 2024] 广东工业大学 E12 耐久测试车载`
  4. `BV19am6YFE8Q`（`01:56`, `116s`, Stage 6 · E12 征程）— `[FSEC 2024]  E12的征程`
- **Group `国内车队赛道实战`**：
  5. `BV1gQ4y1M79o`（`武汉理工大学WUT车队`, `03:53`, `233s`, Stage 2 · 八字绕环过转实录）— `【FSC】“转向过度”甩出5秒11！？——八字绕环项目第一视角练习记录`
  6. `BV1JWmhYyEkq`（`锦喜Paul_Jason`, `18:31`, `1111s`, Stage 4 · 2024 深技大耐久车载）— `2024FSEC深圳技术大学耐久测试二车手车载——传奇铲桩王耐久赛车载`
- **Group `OptimumG 调校与国际设计评审`**：
  7. `BV1dM4y1n7dC`（`葉湘倫的秘密`, `01:32:13`, `5533s`, Stage 1 · 测试与调校）— `FSAE车辆测试和调校-Claude Rouelle克劳德·鲁埃尔OptimumG- 俄罗斯大学生方程式网络研讨会`
  8. `BV1Xg4y1K7x5`（`葉湘倫的秘密`, `01:24:18`, `5058s`, Stage 1 · 车手与底盘汇报）— `驾驶员和底盘汇报 - Claude Rouelle克劳德·鲁埃尔OptimumG-俄罗斯大学生方程式网络研讨会 双语字幕`
  9. `BV1uh411M7mA`（`葉湘倫的秘密`, `02:48:52`, `10132s`, Stage 5 · 2023 密西根公开设计评审）— `2023赛季FSAE公开设计评审和颁奖典礼-FSAE密西根赛IC 2023`
  10. `BV1Nh4y1j7PL`（`葉湘倫的秘密`, `56:18`, `3378s`, Stage 5 · 匈牙利 ART 设计冻结汇报）— `德国奥地利赛总亚军 设计汇报 匈牙利ART车队第9号车2022赛季大学生方程式设计冻结汇报`
  11. `BV1EjSszGE7A`（`百渡sama`, `24:03`, `1443s`, Stage 6 · 隆德大学换代权衡）— `【FSG Academy 2026｜02-02】隆德大学车队如何权衡换代风险与队员留任【中英双语】`

## 三、6 阶段动画 SVG（`renderTestingWorkflowSvg`，`viewBox="0 0 920 440"`）
1. `01 测试计划与数采传感器布置`（整车传感器布局：轮速 / IMU / 踏板压力 / 胎温 / 转向角）
2. `02 动态赛项物理剖面`（**交互 3 模式**：`八字绕环 Skidpad` / `高速避障 Autocross` / `22km 耐久 Endurance` 赛道俯视轨迹 + 核心力学指标）
3. `03 圈速分段与 G-G 图诊断`（纵向/侧向加速度包络与瓶颈路段对比）
4. `04 耐久可靠性、散热与换车手节奏`（22km 双车手时间轴 + 温升曲线 + 紧固件点检）
5. `05 静态设计答辩闭环`（目标 → 计算/仿真 → 试制 → 实测 → 改进 5 环证据链）
6. `06 赛季复盘与下一代换代权衡`（换代风险矩阵 + 知识留任 → 回流阶段 01）

## 四、联动与 QA
- 更新 `import-rules.json`、`#series` 总览与耦合图、`searchIndex`、`#watch/:id` 微图解复用、`README.md`、`qa/badcases.md`。
- `qa/verify.py`（`OUT = ROOT / "work/v17_preview"`）：加入 `'series/testing'` 及 `'1'..'6'` 到 `qaRoutes`，新增 `check_v17_testing_series`，校验 11 视频 / 6 阶段 / Stage 02 3 赛项模式切换 / 6 自查 / 搜索 / `390px` 零溢出；截图：`series_testing_stage2_events.png`、`series_testing_stage5_design.png`、`mobile_testing.png`。
- 必须确保 `python scripts/build.py` 与 `python qa/verify.py` 退出 `0`。
