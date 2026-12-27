---
name: fsae-3d-instrument-modeler
description: >-
  为 Formula Lab 或车间教学构建、审阅可旋转缩放的 WebGL2 参数化三维机械与量具模型。
  Use when building or reviewing interactive 3D models, exploded views, studio metallic lighting,
  or kinematic 3D assemblies for FSAE workshop machines and metrology instruments.
---

# 三维机械与量具建模工作流（提炼自高星 3D 工程可视化 Skill）

本规范提炼自 `doorlessai/explainer-video`（`6,774★` · `lesics-engineering-3d` / `exploded-3d`）与 `gamedev-skills/awesome-gamedev-agent-skills`（`18,398★` · `threejs-scene-setup` / `threejs-materials-lighting`），针对离线单文件体积约束改写为零依赖 **WebGL2** 流程。详细参数见 [webgl2-cad-spec.md](references/webgl2-cad-spec.md)。

1. **参数化子装配拆解**：按真实机械子装配建组，为每组写明局部铰点/导轨原点、材质角色（铸铁深壳、拉丝不锈钢、阳极氧化铝、钼丝/铜线、红宝石测球、半透乳化液）与不互相穿透的 `explodeVec` 爆炸分离向量。
2. **影棚三点光与色调映射**：采用暖前左主光 + 冷后右轮廓光 + 半球环境补光 + 程序化影棚软箱高光带 + ACES Filmic 色调映射，背景保持干净暗/亮渐晕，零外部 `.hdr` 依赖。
3. **单一状态源运动耦合**：3D 平移、旋转、摆角、螺旋排丝/叠丝故障、火花闪烁、爆炸偏移必须与右侧铭牌读数及 2D 工程图共用同一组状态变量。支持 360° 拖拽、滚轮/按钮缩放、CAD 预设视角，并在 `data-motion="reduced"` 下停止常驻循环、按需静帧渲染。
4. **验证与释放门禁**：路由切换时必须销毁缓冲并释放 WebGL 上下文；验收须确认非空白帧像素方差、拖拽旋转像素变化、爆炸分离生效、3D 投影标注四主题 AA+ 对比度 `>= 4.5:1`，并经人工逐张目检实际渲染截图。

教学三维模型用于理解结构、运动与误差机理，不替代正式加工图纸或检定报告。
