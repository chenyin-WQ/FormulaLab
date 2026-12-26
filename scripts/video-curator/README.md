# 视频课堂维护

在项目根目录运行。抓取公开搜索页需要 Python 3 和 beautifulsoup4，详情抓取、发布与构建仅使用标准库。浏览器验收另需 playwright 和本机 Chrome。

```powershell
python -m pip install beautifulsoup4 playwright
python scripts/video-curator/curate_bilibili.py search
python scripts/video-curator/curate_bilibili.py view
python scripts/video-curator/publish.py
python scripts/build.py
python qa/verify.py
```

- `search` 使用十卷关键词抓取公开首屏结果，跳过已有结果的词。`extra 5 "FSC 制动计算"` 可补查一组。遇空页、HTTP 412 或 429 即停，不处理验证码。
- `view` 无参数时核对 original.json 中的旧池。检视 raw_candidates.json，按标题、时长和教学相关性初筛，用 `view` 后接一个或多个候选 BV 号获取详情。已核验成功的会跳过。此次搜索 API 曾返回 412，脚本现默认只用免登录搜索网页收集候选。
- `refresh` 重新请求已送检的所有 BV，或仅刷新参数指定的 BV。该操作更新快照，历史版本请先另存。运行时不要并发写同一份快照。
- 人工核对简介、分集和时长后编辑 reviews.txt。保留固定编号，新增视频从未使用的编号开始。入选行按空格分隔，依次为编号、BV、原书小节、门槛、干货分、新手分、实操分、英文逗号分隔的标签、起点和点评。起点无依据填短横线。有依据则必须出现在简介行首。淘汰行填写编号、BV 和原因。
- `publish.py` 离线读取快照与编辑决定，计算社区分及排名，检查覆盖和章节后生成 videos.js 和 curation_report.md。报告含评分细则。新增候选需先完成上一步编辑审核。静态包不包含抓取脚本、原始响应或桌面 PDF。
