# 数据、图纸和验收

## 运行时数据

以下工厂以已核验的 001 为例说明必填字段。`stageRows` 传入 6–8 个对象，`checks` 传入 6 组自查三元组。可在浏览器中对照 `seriesWorkflows.aero` 的完整实例。每条视频仅指定一个阶段，不重复存储反向索引。

```js
const sampleVideo = {
  bv:'BV1aByXzAEPe', aid:117666232666646, userPick:true,
  title:'大型连续剧-FSAE赛车空气动力学【赛博算命】第001期',
  uploader:'战术二狗子', durationSec:2479, durationText:'41:19',
  stage:1, role:'赛博算命 001', seriesGroup:'FSAE 空动【赛博算命】第一季'
};
const sampleStage = {
  title:'目标权衡与规则盒约束', shortTitle:'目标与规则盒', phase:'立项与合规',
  deliverable:'包络与性能预算', keywords:'空套 下压力 阻力',
  bookRefs:[['9/9.2.1','下压力的产生']], articleIds:[7,10],
  cards:{red:'按当季限界查干涉。',blue:'统一车速与参考面积。',green:'观察直道上额外的阻力。'}
};
// 仅有可交互工况的阶段添加 subModes。顺序要与几何参数表一致。
const balanceModes = [
  {label:'平衡基线',desc:'前后载荷相同。',highlight:'合力位置'},
  {label:'前翼过强',desc:'合力前移。',highlight:'后轴裕量'},
  {label:'尾翼过强',desc:'合力后移。',highlight:'前轴裕量'}
];
const sampleCheck = ['规则盒已复核？','在三视图中标注间隙。','9.3'];
function makeWorkflow({slug,diagram,title,subtitle,notice,videos,stageRows,checks}) {
  const stages = stageRows.map((s,i)=>({
    ...s, id:i+1, code:String(i+1).padStart(2,'0'),
    videoBvs:videos.filter(v=>v.stage===i+1).map(v=>v.bv)
  }));
  return {slug,diagram,title,subtitle,notice,videos,stages,checks};
}
const seriesWorkflows = {aero:makeWorkflow({
  slug:'aero', diagram:'aero', title:'FSAE 空气动力学套件设计与评审全流程',
  subtitle:'从规则盒到赛道标定', notice:'依据公开标题、合集结构、规则和原书提炼，未逐帧听写音频。',
  videos:aeroVideos, stageRows:aeroStageRows, checks:aeroChecks
})};
const videoToSeriesStage = Object.fromEntries(Object.values(seriesWorkflows).flatMap(wf=>
  wf.videos.map(v=>[v.bv,{...wf.stages[v.stage-1],slug:wf.slug}])));
```

- 工厂用于说明结构，接入现有工程时直接向已有对象增项，沿用已有派生逻辑。`id` 只在总榜有已知编号时使用。`aid` 取自真实响应。严禁把空时长记为已核验的零秒。
- `bookRefs` 使用章号与小节组合，如 `9/9.3.3`。自查只填 `9.3.3`。`articleIds` 是 `articles` 数组下标，视频详情用 `videos[].id`，两者不要混用。
- `slug` 是路由名，`diagram` 是绘图函数键。同步检查首页、视频页、专题切换、搜索和导入分类中的显示名称。`#series/slug/1` 对应 `data-step="0"`。阶段和子工况的索引基准不同。
- 本地记录用 `fl_imported_videos`，在基础视频字段上增加 `canonicalUrl`、`shortUrl`、`targetSeries`、`chapter`、`tags`、`episode` 和 `notes`。独立视频用 `standalone` 和阶段 0。URL 从已验证的标识重建，表单、标题与属性按上下文转义。网页不可解析短链跳转。

## SVG 坐标与移动端

- 使用 `workflowSheet(stage,subMode,art)` 复用底纹、箭头、无障碍标题和状态属性。布局可用 x=30–890、y=28–412，箭头与描边同样需要留边。用 20–21 单位中文，保留 `paint-order: stroke fill`，避免文字覆盖转折点或缝隙。
- 工况切换时固定基准点。例如两翼简化图用 `x = (F前 × x前 + F后 × x后) / (F前 + F后)`，总力为零时不绘压力中心。载荷比例和矢量长度同步变化，明确假设。示意流线不能充当 CFD 结果。
- `.sheet-scroll` 内保留可滑动大图和全图切换，页面本身不横滚。在 320、360、390、768、980、981、1024、1440 像素下检查按钮、长标题、目录和表单。检验减弱模式的虚线路径终态、定时器清理、键盘焦点和工况切换。
- 各系列阶段通过 `workflowDiagramRenderers` 分发。新增 CSS 或 JS 必须进入 `scripts/build.py` 的清单，禁止直接改 `site/` 产物。前端分类 JSON 在构建时内嵌，修改规则后同时跑 CLI 和页面样例。

## Playwright 回归模板

在 `qa/verify.py` 的离线上下文使用既有 `go` 与 `snap`。切换案例前检查 `data-loadcase` 是否存在。涉及 transform 的文字需额外用 `getBoundingClientRect()` 核对屏幕位置。

```python
go("series/aero/5")
assert page.locator("header nav a").count() == 6
assert page.locator(".series-playlist .series-video").count() == 11
for i in range(3):
    page.click(f'[data-loadcase="{i}"]')
    assert page.locator(".workflow-svg").get_attribute("data-submode") == str(i)
    assert page.evaluate("""() => {
      const boxes=$$('.workflow-svg text').map(t=>t.getBBox());
      return boxes.every((a,i)=>a.x>=0 && a.y>=0 && a.x+a.width<=920 && a.y+a.height<=440 &&
        boxes.slice(0,i).every(b=>a.x>=b.x+b.width || b.x>=a.x+a.width ||
                                a.y>=b.y+b.height || b.y>=a.y+a.height));
    }""")
    snap(f"aero_05_mode_{i}",False)
assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
```

保留 SHA-256、外网请求监听、四主题对比度、34 张 WebP、离线文件小于 4,400,000 字节、ZIP 与静态目录逐文件一致等检查。重点回归 `#watch/50` 原六步、短链与 BV 混贴、重复保存、异常输入、导出、删除以及清空后计数恢复。
