# Formula Lab v34 实施规范：视频库质量审计（中思考强度）+ 既有优质 UP 主车架视频扩充 + 安全构建压缩

> **目标模型 / 思考强度**：Codex CLI `gpt-6.3-astra` / **`--effort medium`**（按用户要求对视频筛选与清理采用中思考强度，避免浪费额度）
> **前置基线**：`origin/main` (`712c741`, v33 已通过 370 路由 / 12 台设备 / 8 宽度零溢出 / 4 主题 AA+ / `60.0 fps` / `4,198,236` 字节)
> **硬体积预算**：本波引入安全构建压缩后，`方程式工坊.html` 必须 **`<= 4,160,000` 字节**（为 v35 新增 3 台 3D 机床预留 `>= 90 KB` 余量，总硬上限 `4,250,000` 字节）。
> **受保护文件**：**严禁修改** `backup_gpt_v1/`、`content/videos/videos.js`、`content/articles/articles.js`、`content/book-toc/toc.js`、`calculators/core/tools.js`（SHA-256 强校验）。
> **Git 约束**：Codex 沙箱 `.git` 只读，**严禁执行 `git commit` 或 `git push`**。

---

## 1. 精选 Skill 约束（强制）

**只读取并遵循以下 2 个精简 Skill**：
1. `skills/formula-lab-iterative-craft/SKILL.md`
2. `skills/fsae-video-series-studio/SKILL.md`

**明确禁止**读取 `work/upstream_skills/` 或其它无关 Skill。

---

## 2. 安全构建压缩（`scripts/build.py`）

在 `scripts/build.py` 生成 `site/app.js` 与 `site/app.css`（并内联进 `方程式工坊.html`）时，添加安全去冗余步骤：
- **JS 安全压缩**：逐行去除空行、前导缩进、以及整行纯注释（`line.lstrip().startswith("//")`）。**严禁**删除行内 `//`（防止误伤 `https://` 或正则）或改动模板字符串内的换行语义。
- **CSS 安全压缩**：逐行去除空行与前导缩进。
- 执行 `python scripts/build.py` 后，确认 `方程式工坊.html <= 4,160,000` 字节且全部 `qa/verify.py` 路由正常渲染零报错。

---

## 3. 视频库质量审计与低质剪辑清理

### 3.1 输出完整审计报告：`qa/video_quality_audit.md`
统计并记录：
- `content/videos/videos.js` 全部 `38` 条视频的质量分、时长、播放、收藏与收藏率（`favRate`）。明确列出 4 条**受 SHA-256 保护基线中偏低密度 / 第一视角车载类候选**：
  - `BV1Cj411f7wk`（ch8，score `53`，`01:27`，`0.87%` favRate，车载遥测短片）
  - `BV1gQ4y1M79o`（ch10，score `63`，`03:53`，`0.37%` favRate，练习车载）
  - `BV1rz17YuEhb`（ch10，score `62`，`05:38`，`0.56%` favRate，八字车载）
  - `BV14g3g6iEeu`（ch5，score `61`，`02:37`，`279` 播放 / `4` 收藏）
  - 注明：因 `videos.js` 受 SHA-256 基线保护，本轮保留不强删，待用户确认后可统一解锁替换。
- `content/videos/explainers.js` 全部系列专题中的短视频/剪辑类条目审计结论。

### 3.2 直接清理 `explainers.js` 中 2 条非教学短剪辑
1. 从 `seriesWorkflows.chassis.videos` 移除 **`BV19HGczgEMX`**（`00:41`，`合工大越影车队三人40小时从0到1速通车架加工` — 41 秒延时/剪辑 Vlog，非干货教学）。
2. 从 `seriesWorkflows.testing.videos` 移除 **`BV19am6YFE8Q`**（`01:56`，`[FSEC 2024] E12的征程` — 宣传混剪，非工程教学）。
   - 若 `seriesWorkflows` 的 `groups` 或 `videoToSeriesStage` 或 `qa/verify.py` 中引用了上述两条 BV，同步干净移除。

---

## 4. 车架专题扩充（重点深挖既有优质 UP 主 · 共新增 15 条已核验视频）

在 `content/videos/explainers.js` → `seriesWorkflows.chassis.videos` 中**全部按实测元数据写入以下 15 条高价值车架视频**（使 `chassis` 从 `28 - 1 + 15 = 42` 条！），并同步将 **`BV1NufoBSES2`**（莞翎车队缺席的 `04` 集！）插入 `videoExplainers.BV1hwzZByEHf.series` 的 `03` 与 `05` 之间：

| # | BV | UP 主 | 标题 | 时长 (`sec`) | 发布日期 | 播放 | 收藏 | 建议阶段 |
|---|---|---|---|---|---|---:|---:|---:|
| 1 | `BV1NufoBSES2` | `Hundred_rivers`（既有UP·补全04集） | `【04】FSCC莞翎车队关于SES表的填写以及SE3D模型的制作` | `20:59` (`1259`) | `2026-02-04` | `993` | `26` | `1` |
| 2 | `BV1jM411e7Pc` | `-CC冲冲冲-`（既有UP） | `【Ansys】钢管车架扭转刚度仿真` | `01:14:30` (`4470`) | `2023-02-13` | `23667` | `798` | `6` |
| 3 | `BV1bU4y1o7tK` | `-CC冲冲冲-`（既有UP） | `【ANSYS】FSAE车架有限元分析` | `27:53` (`1673`) | `2022-03-13` | `14419` | `432` | `7` |
| 4 | `BV1GPNdejEjM` | `-CC冲冲冲-`（既有UP） | `【小车队入门·ANSYS基操】带副车架的钢管车架扭转刚度仿真` | `33:07` (`1987`) | `2025-02-10` | `4848` | `221` | `6` |
| 5 | `BV1MTPoegE1W` | `-CC冲冲冲-`（既有UP） | `【小车队入门·ANSYS基操】FSAE车架仿真报错常见问题` | `32:45` (`1965`) | `2025-02-03` | `2748` | `101` | `5` |
| 6 | `BV1zt411b7Uu` | `梧桐明明桑`（既有UP） | `车架培训2-桁架建模方法` | `30:23` (`1823`) | `2019-01-25` | `22902` | `696` | `3` |
| 7 | `BV1MK411g7e9` | `梧桐明明桑`（既有UP） | `【FSAE】CATIA_弯曲钢管的绘制` | `10:51` (`651`) | `2020-12-30` | `31866` | `564` | `3` |
| 8 | `BV14K4y1C7qB` | `梧桐明明桑`（既有UP） | `【FSAE】当我们设计车架时我们在设计什么` | `17:14` (`1034`) | `2020-03-31` | `5142` | `302` | `1` |
| 9 | `BV1tEME6HEPx` | `yang哥梦想笑了`（既有UP） | `大学生方程式ansys基础焊接仿真教学` | `06:41` (`401`) | `2026-07-09` | `957` | `61` | `7` |
| 10 | `BV1gJC1zuEPe` | `在风中慢慢走`（既有UP） | `以大学生方程式赛车设计的视角打开四种刚度` | `03:00` (`180`) | `2026-12-13` | `783` | `54` | `6` |
| 11 | `BV1tb411K71a` | `南昌大学板爷` | `基于ansys的FSEC赛车车架扭转刚度分析` | `58:10` (`3490`) | `2019-04-12` | `23863` | `610` | `6` |
| 12 | `BV1fy4y187HQ` | `南昌大学板爷` | `FSEC车架规则` | `32:13` (`1933`) | `2021-03-17` | `7796` | `313` | `1` |
| 13 | `BV1ZX4y1V7d3` | `FSAEerTV` | `#如何打造一块方程式赛车单体壳# The Carbon Fibre Monocoque` | `24:28` (`1468`) | `2021-03-12` | `10324` | `345` | `8` |
| 14 | `BV1C54y1q7bx` | `Shawn7ZH` | `FSAE车架钢管坡口处理` | `04:58` (`298`) | `2020-07-18` | `5842` | `170` | `4` |
| 15 | `BV1CyTizCEwT` | `木染水柒` | `FSC车架钢管坡口的激光切割预处理` | `13:28` (`808`) | `2025-06-09` | `801` | `34` | `4` |

同步优化 `seriesWorkflows.chassis.groups` 合集分组，新增：
- `-CC冲冲冲- ANSYS 车架仿真`（`BV1jM411e7Pc`, `BV1bU4y1o7tK`, `BV1GPNdejEjM`, `BV1MTPoegE1W`）
- `梧桐明明桑 车架与 CATIA`（`BV14K4y1C7qB`, `BV1zt411b7Uu`, `BV1MK411g7e9`）
- `车架规则 · 坡口 · 单体壳精选`（`BV1fy4y187HQ`, `BV1tb411K71a`, `BV1C54y1q7bx`, `BV1CyTizCEwT`, `BV1ZX4y1V7d3`, `BV1tEME6HEPx`, `BV1gJC1zuEPe`）
（`BV1NufoBSES2` 归入既有 `FSCC莞翎车队` 系列合集！）

每条新增视频补齐简洁准确的 `note`/`summary`/`focus`（严禁虚构未核实的逐字口播或时间码），并同步更新总时长与阶段计数说明。

---

## 5. 构建与 QA 验收（`scripts/build.py` & `qa/verify.py`）

1. 执行 `python scripts/build.py`，确认 `方程式工坊.html <= 4,160,000` 字节！
2. 更新 `qa/verify.py`：
   - `OUT = ROOT / "work/v34_preview"`
   - 更新 `chassis` 视频计数为 `42`、`testing` 视频计数为 `10`（同步更新 `v10/v17/v26` 等相关硬编码断言）；
   - 验证 `BV19HGczgEMX` 与 `BV19am6YFE8Q` 已被移除；
   - 验证 `BV1NufoBSES2`（补全 04 集）、`BV1jM411e7Pc`、`BV1ZX4y1V7d3` 等新视频在 `#series/chassis` 正常渲染且按合集分组正确；
   - 核验 `方程式工坊.html <= 4,160,000` 字节；
   - 确认全部硬门禁 exit `0`：`qaRoutes >= 370`、8 宽度零溢出、4 主题 AA+ `>= 4.5:1`、`60.0 fps` 风洞、`34` WebP、`6` 导航、零外网请求、受保护文件 SHA-256 不变。
