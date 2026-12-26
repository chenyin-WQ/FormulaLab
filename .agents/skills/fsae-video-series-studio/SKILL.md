---
name: fsae-video-series-studio
description: 为 Formula Lab 整合 B 站系列视频、制作设计全流程动画图解、新增系列专题或导入视频链接分析。Use for curating Bilibili playlists, analyzing shared video links and building interactive FSAE engineering workflows in Formula Lab.
---

# Formula Lab 系列专题

从项目根目录执行。涉及字段、图纸布局或测试时，先读 [数据与 SVG 指南](references/schema-and-svg-guide.md)。

1. **查清来源。** 用 `python scripts/import_video.py --dry-run --json "分享文案"` 检查提取，再去掉 `--dry-run` 联网查询。核对 `ugc_season.episodes` 各分区、BV、UP 主和秒数。合集中跨系统课程按内容分流。请求失败时保留缺项，禁止猜测 BV、补写原声逐字稿或将推断说成实测。
2. **组织学习路径。** 按 BV 去重，按系列和原集序保留追课入口。用 6–8 个阶段串起规则与输入、建模与实施、仿真与验证、迭代复核。每阶段给出可交付成果。原集号与工程阶段分开记录，对未收录的集数注明范围。
3. **维护数据。** 在 `content/videos/explainers.js` 配置 `seriesWorkflows`，从各条目的 `stage` 派生 `videoBvs` 和 `videoToSeriesStage`。核对原书小节及精读索引。保持 `backup_gpt_v1/`、`videos.js`、`articles.js`、`toc.js` 的 SHA-256 校验原样。分类规则由 `content/videos/import-rules.json` 提供，浏览器不联网。
4. **制作图纸。** 使用 `workflowSheet` 和 `viewBox="0 0 920 440"`。在 `workflowDiagramRenderers` 注册图种，红标约束或作用路径，蓝标主体与机理，绿标验证位置。子工况同步改标题、几何和结论。用 SVG 文本边界框及截图排除遮挡，减少动态时直接展示最终几何并停用演示。
5. **撰写精讲。** 红卡写必须核查的条件与证据，蓝卡解释变量关系和适用条件，绿卡用直观类比引导观察。编绘说明可用“图解依据公开标题、合集结构、FSCC / FS Rules 与原书提炼，未逐帧听写原视频音频。示意仅供教学与概念评审，尺寸和验收要求以当季官方规则为准。”
6. **构建与交付。** 执行 `python scripts/build.py`、`python qa/verify.py`。逐张检查阶段、工况、分组、导入和手机截图，修复后重跑。将验收结果写入 `qa/badcases.md`。用 `git status --short`、`git diff --check` 和差异核对源码与 `site/` 同步，仅按用户授权提交或推送，排除本地资料、个人导入和无关改动。
