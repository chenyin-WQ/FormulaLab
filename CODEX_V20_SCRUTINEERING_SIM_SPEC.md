# Formula Lab v20 — `#library` 车检六关通关动画模拟器（持久化通关灯 + 6 张检查原理 SVG）

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：在 `#library` 既有 Pit-Wall 区域下方新增交互式 **「车检六关通关动画模拟」**（机械与逃生 / 称重与倾斜测试 / 淋雨绝缘 / 声浪或高压上电 / 急刹四轮抱死 / 车检贴纸放行），用 6 张简洁清晰的交互蓝图 SVG + 红/蓝/绿通关判据 + `localStorage` 持久化通关进度条，帮助新手车队赛前自查一次过检！

## 硬性约束
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.4 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画。
3. 不破坏 `#library` 既有 `.pit-wall .pit-led` 10 盏系统备赛灯与 QA 断言！

## 6 关交互蓝图 SVG（`viewBox="0 0 920 380"`）
1. `01 机械车检与 5 秒逃生`（安全包络、头盔 `≥50mm` 净空、全装备独立离车）
2. `02 称重与倾斜测试`（**交互 2 模式**：`45° 油液不泄漏` / `60° 整车不侧翻` 动态倾角平台与重力线）
3. `03 淋雨测试与绝缘监测`（电车高压 IP 防护喷淋 + 绝缘电阻合格门槛示意）
4. `04 声浪上限 / 高压上电与 TSAL`（油车分贝计 vs 电车 TSAL 绿/红闪状态判据）
5. `05 急刹四轮抱死测试`（前轮先抱死或四轮同步锁死轨迹 + `BSPD` 安全互锁检查）
6. `06 放行贴纸与动态赛项入场`（6 关全亮时点亮 `SCRUTINEERING PASSED ✓` 印章与闭环回顾）

## 联动与 QA
- 持久化保存至 `localStorage['fl_scrut_sim']`（页内提供非阻塞重置按钮）。
- `qa/verify.py`（`OUT = ROOT / "work/v20_preview"`）：断言 `#library` 既有 10 盏 `.pit-led` 完好、六关可切换、倾斜测试 `45°/60°` 模式可切换、6 关勾选后显示 `SCRUTINEERING PASSED` 并支持刷新恢复、`390px` 零溢出；截图 `library_scrutineering_sim.png`、`mobile_scrutineering_sim.png`。
