# 机加工艺资料整理记录

2026-12-26 使用 Python requests 联网 GET，跟随重定向后核对状态、页面标题、正文与技术表格。保留 12 页公开免登录资料，审计中的 URL 为实际落地页。剔除挑战页、限流、连接失败和跳转至泛目录的结果（含 Fictiv 预探入口）。摘录按正文顺序截取并合并空白。静态站构建只读取本地审计，无运行时请求。

## 取值与适用范围

- Protolabs Network 的型腔、刀具与报价示例用于初筛。深度三分之一适用于型腔竖向圆角。公差与 Ra 示例来自 CNC 综合指南，实际以订单和图纸为准。
- 铝材和 POM 强度为供应商材料族分档，密度按材料族列示。40Cr、42CrMo 为 25 mm 调质试样，304 为板材资料，钛合金列典型规定塑性延伸强度。不同状态、方向与截面的数据不可直接换用。
- NORAMARK 的配合表和 NSK 轴承资料用于解释方向。按实际尺寸段查标准与配套件目录，未把字母代号换算成固定微米值。
- 工序建议、赛车案例、询价话术与检查单为编辑归纳。引用覆盖相关工艺原理，不能代替图纸、公差标准、焊接工艺评定、校内安全培训或赛事规则。机床安全参考 George Fox University 车床规程。
- 表格与指南共享同一组来源。页面外链仅用于自愿查阅，核验时间见 sources_audit.json。

## 指南索引

### L1 · 工艺入门与选型

- #machining/m-01　车、铣、钻，还是切割成形？
- #machining/m-02　六类赛车零件怎样排工序
- #machining/m-03　三轴翻面、分度与五轴联动

### L2 · DFM 可制造性与公差配合

- #machining/m-04　型腔圆角、深孔与薄壁
- #machining/m-05　翻面装夹与孔系细节
- #machining/m-06　H7 配合、轴承游隙与位置度
- #machining/m-07　交付一套工厂能验收的图纸

### L3 · 赛车材料、热处理与表面处理

- #machining/m-08　6061、7075 与 2024 怎么选
- #machining/m-09　4130 管架与吊耳的焊接准备
- #machining/m-10　半轴、花键与齿轮的热处理路线
- #machining/m-11　阳极氧化后，H7 孔为什么装不进

### L4 · 外协报价、质检与车间安全

- #machining/m-12　读懂报价单的六个降本动作
- #machining/m-13　IQC 来料检验与超差沟通
- #machining/m-14　旋转机床开机前的安全红线
- #machining/m-15　焊接工装与脱胎复测

## 公开资料

- [How to design parts for CNC machining  | Protolabs Network](https://www.hubs.com/knowledge-base/how-design-parts-cnc-machining/) · 型腔, 刀具, 装夹
- [CNC machining design guide | Protolabs Network (formerly Hubs)](https://www.hubs.com/guides/cnc-machining/) · 报价, 粗糙度, 阳极氧化
- [How do you select the right materials for CNC machining? | Protolabs Network](https://www.hubs.com/knowledge-base/selecting-right-cnc-material/) · 选材, 铝合金, 聚合物
- [AISI 4130 Alloy Steel (UNS G41300)](https://www.azom.com/article.aspx?ArticleID=6742) · 4130, 焊接
- [Titanium Alloys - Ti6Al4V Grade 5](https://www.azom.com/article.aspx?ArticleID=1547) · 钛合金, 比强度
- [42CrMo Steel Equivalent, Chemical Composition, Mechanical Properties](https://www.theworldmaterial.com/42crmo-steel-equivalent-composition-properties/) · 42CrMo, 调质
- [40Cr Steel Equivalent, Mechanical Properties & Chemical Composition](https://www.theworldmaterial.com/40cr-steel/) · 40Cr, 表面淬火
- [7—Fits and Internal Clearance | NSK Global](https://www.nsk.com/tools-resources/abc-bearings/fits-and-internal-clearance/) · 轴承, 游隙
- [CMM (Coordinate Measuring Machine) | KEYENCE America](https://www.keyence.com/products/3d-measure/cmm/) · 三坐标, 计量
- [Lathe - makerhub](https://maker-hub.georgefox.edu/wiki/Lathe) · 旋转机床, 防护
- [ISO Preferred Fits Chart (Hole Basis) | NORAMARK](https://www.noramark.com/resources/charts/preferred-fits-chart/) · ISO286, 配合
- [Stainless Steel - Grade 304 (UNS S30400)](https://www.azom.com/article.aspx?ArticleID=965) · 不锈钢, 304
