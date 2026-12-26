# Formula Lab v24 — `#home` 统一备赛进度聚合看板 + 四主题（暗色 / 靛青）视觉精修

> 项目根目录：`D:\gpt工作区\科普视频\FormulaLab`
> 遵循：`skills/formula-lab-iterative-craft/SKILL.md`。
> 唯一主线：在首页（不改动 `.home-picks .video-card` 顺序与数量、不改变顶部 `6` 项导航、保持 `60.0 fps` 风洞）新增一行极简克制的 **「我的 FSAE 备赛控制台」** 进度聚合条，实时汇总 `localStorage` 四大模块进度（8 大全流程专题 / 车检六关模拟 / 7 天新队员打卡 / 20 题裁判快问快答）并提供一键断点续学直达；同时对深色（Dark）与风洞靛青（Indigo）主题下的新 SVG 组件（耦合图、计算器、文章图解、车检模拟器）做一轮视觉对比度与间距精修。

## 硬性约束
1. 严禁修改 `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`（SHA-256 不变）。
2. 保持顶部 `6` 项导航、`34` 张 WebP、`方程式工坊.html < 4.4 MB`、零浏览器外网请求、八档视口零溢出、四主题 AA+、`60.0 fps` 风洞、`data-motion="reduced"` 冻结动画。
3. 更新 `README.md` 完整反映 Formula Lab `v1–v24` 全部成果（8 大全流程专题、8 计算器实时图示、5 精读交互图解、车检六关模拟、7 天入队路线、20 题答辩快问快答、25 核验网站、15 机加工指南、38 排行榜视频）。

## QA 与验收
- `qa/verify.py`（`OUT = ROOT / "work/v24_preview"`）：断言首页进度聚合条 4 项入口渲染且随 `localStorage` 动态更新、深色靛青下无文字对比度不足或溢出；截图 `home_dashboard_light.png`、`home_dashboard_dark_indigo.png`、`series_dark_indigo.png`、`mobile_home_dashboard.png`。
- 确保 `python scripts/build.py` 与 `python qa/verify.py` 退出 `0`。
