---
name: fsae-metrology-instrument-animator
description: >-
  为 Formula Lab 或车间教学制作、审阅机械量具读数动画、测量误差演示与公差选型器。
  Use when building or checking interactive FSAE metrology diagrams, vernier and dial scales,
  micrometers, limit gauges, CMM datum sequences or tolerance-based gauge selection.
---

# 量具动画工作流

先确定学员要测哪个特征、依据什么基准、如何判断一次错误操作。按 [仪器科普动画制作标准](references/metrology-animation-spec.md) 选用对应的几何模型和边界用例。

1. 写下量纲、有效范围、最小步长、仪器型号或教学假设。把测量任务、铭牌、四步 SOP、三色解释与误操作后果放在同一份数据里。
2. 从输入推导唯一读数状态，再同时驱动机械位置、局部放大窗和文字算式。画出至少一组可切换的正确与错误姿态或判定。不为视觉效果增加有效位数。
3. 将滑块、分步按钮、键盘操作和静态终态接入宿主的动效生命周期。Formula Lab 中沿用机加工路由、搜索索引、主题变量和离线构建清单。
4. 独立复算零点、进位、量程端点、拐点和超差分支。检查实际交付页面的文字边界、缩放、四主题、减弱动态及断网行为。说明哪些是模型推演，哪些经过浏览器与人工目检。

教学演示不能签发检验结论。缺少型号、证书或有效标准时标明假设，保留待核项。
