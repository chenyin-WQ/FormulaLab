"""Local inventory. Keyword hits flag review work; they never grant a score."""
from pathlib import Path
from collections import defaultdict,Counter
import re,hashlib,json,html,urllib.parse,unicodedata,difflib
root=Path(__file__).resolve().parents[2]
out=root/'work/v37'
def read(p):return json.loads(p.read_text('utf8'))
def dump(p,obj):p.write_text(json.dumps(obj,ensure_ascii=False,indent=1),'utf8')
def norm(t):return re.sub(r'[^\w\u4e00-\u9fff]','',unicodedata.normalize('NFKC',t).lower())
def canonical(u):
    a=urllib.parse.urlsplit(u)
    return urllib.parse.urlunsplit((a.scheme.lower(),a.netloc.lower(),a.path.rstrip('/'),urllib.parse.urlencode(sorted((k,v) for k,v in urllib.parse.parse_qsl(a.query) if not k.startswith(('utm_','spm')))),'')) if a.netloc else u
def sha(v):return hashlib.sha256(json.dumps(v,ensure_ascii=False,sort_keys=True).encode()).hexdigest()
d=read(out/'snapshot.json')
views=read(root/'scripts/video-curator/raw_candidates.json')['views']
links={canonical(x['url']):x for x in map(read,[p for p in (out/'sources').glob('*.json') if p.stem.startswith(('article','site','fsc'))])}
topics='整车目标与总体设计 竞赛规则与技术检查 人机工程与驾驶舱 车架与结构设计 材料力学与机械设计 轮胎与车辆动力学 悬架系统 转向系统 制动系统 轮边与传动系统 空气动力学 发动机与燃油系统 电机与电驱系统 动力电池与电气安全 热管理系统 数据采集与控制 加工制造与焊接 测量与质量控制 仿真分析 赛车测试与调校 成本分析与设计答辩 项目管理与技术传承'.split()
keywords='总体|整车|总布置 规则|车检|SES|技术检查 车手|人机|踏板|驾驶舱|座椅 车架|主环|前环|桁架|单体壳 材料|应力|截面|强度|刚度 轮胎|抓地|动力学|侧偏|载荷转移 悬架|悬挂|轮心|摇臂 转向|阿克曼|方向盘 制动|刹车|卡钳 传动|轮边|链轮|差速|轮毂|变速 空气动力|空动|风阻|下压力|尾翼 发动机|燃油|进气|排气 电机|电驱|逆变 电池|电气|高压|绝缘|预充 冷却|热管理|散热|热容|温升 数采|数据采集|遥测|控制器|CAN 加工|焊|车床|铣|钻|下料|制造 测量|测厚|量具|公差|检验|卡尺 仿真|有限元|FEA|ANSYS|网格 测试|调校|赛道|台架|实测 成本|答辩|评审 项目管理|交接|传承|新队|建队'.split()
dims='基础认知 设计流程 理论原理 数学计算 参数选择 CAD实现 仿真验证 加工装配 实际测试 常见错误 进阶优化'.split()
tests='入门|新手|基础|定义|概念|认识 流程|步骤|顺序|方案|设计 原理|力矩|刚度|模型|受力|定律 [=＝÷×]|公式|计算 参数|选型|选择|取值|规格 CAD|三维|草图|CATIA|建模|SolidWorks 仿真|有限元|网格|求解 加工|制造|焊接|装配 台架|实车|试验|实测|试车 误区|错误|避免|失效|误差|陷阱 优化|迭代|权衡|改进|轻量化'.split()
rows=[];issues=[];byid={};members=defaultdict(list);pool={};cache=out/'cache';cache.mkdir(exist_ok=True)
def issue(p,k,x):issues.append([p,k,x])
def add(key,kind,title,source,author,text='',related=None,**fields):
    content=title+' '+text
    fp=sha([3,content,tests,keywords])
    path=cache/(fp+'.json')
    if not path.exists():
        dump(path,dict(subjects=[t for t,w in zip(topics,keywords) if re.search(w,content,re.I)],signals=[t for t,w in zip(dims,tests) if re.search(w,content,re.I)]))
    meta=read(path)
    a=dict(id=key,type=kind,title=title,source=source,author=author,published=None,durationSec=None,concepts=[],difficulty=None,use=None,depth='索引',evidence=None,formula=None,example=None,validation=None,duplicates=[],related=related or [],needsReview=True,score=None,confidence='待核验',fingerprint=fp,**meta)
    if text and kind not in ('视频','网站','目录'):
        a.update(formula=bool(re.search('[=＝÷×√π]|公式',text)),example=bool(re.search('例如|案例|示例|比如|假设|代入',text)),validation=bool(re.search('验证|试验|复核|实测|测量|检查|测试',text)))
    a.update(fields)
    check=links.get(canonical(source),{})
    a['linkStatus']=check.get('status') or '未核验'
    if check.get('status')!=200 and check:issue(2,key,'入口未确认 '+str(check.get('status'))+'，不等同于失效')
    assert key not in byid,key
    byid[key]=a;rows.append(a)
    return a
for i,a in enumerate(d['articles']):
    k=a['id'];text=json.dumps([a['takeaways'],a['warnings'],a['analogy']],ensure_ascii=False)
    raw=out/'sources'/f'article{i+1}.raw'
    title=''
    if raw.exists():
        r=raw.read_text('utf8','replace')
        title=html.unescape((re.findall('<title[^>]*>(.*?)</title>',r,re.S) or [''])[0]).strip()
        m=re.search(r'(?:datePublished["\s:]+|article:published_time" content=")(\d{4}-\d\d-\d\d)',r)
    row=add(k,'文章',a['title'],a['sourceUrl'],a['sourceAuthor'],text,['calc/'+str(a['linkedTool'])]+[s[0] for s in a['linkedPages']],concepts=a['tags'],difficulty=a['level'],use=a['reason'],depth='站内精读稿',evidence={'原文标题':title,'旧核验日期':a['verifiedDate']},published=m[1] if title and m else None,legacyScore=a['score'])
    if not row['formula']:issue(3,k,'未命中公式，按学习目标补推导或下游练习')
    if not row['validation']:issue(2,k,'未命中验证词，核查是否提供验证路径')
    if '100 倍' in text:issue(1,k,'返工成本 100 倍缺普适统计依据，改为定性风险')
    if a['linkedTool']==0 and i in (1,9):issue(2,k,'静态轴荷计算器仅为旁支练习，不能验证管理或答辩结论')
for k,items in [('榜单',d['videos'])]+[(k,v['videos']) for k,v in d['seriesWorkflows'].items()]+[('仪器', [a['video'] for a in d['instruments'] if 'video'in a])]:
    for x in items:
        bv=x['bv'];members[bv].append(k+('/'+str(x['stage']) if 'stage'in x else ''))
        for field in ('title','durationSec','uploader'):
            if bv in pool and x.get(field)!=pool[bv].get(field):issue(2,bv,field+' 跨入口不一致')
        pool[bv]={**x,**pool.get(bv,{})}
uploaders=Counter(x['uploader']for x in pool.values())
for bv,v in pool.items():
    rec=views.get(bv,{})
    raw=rec.get('data') or {};stat=raw.get('stat',{})
    plays=v.get('views',stat.get('view'));likes=v.get('likes',stat.get('like'));fav=v.get('favorites',stat.get('favorite'));reply=stat.get('reply')
    rate=lambda x:round(x/plays,6) if plays and x!=None else None
    row=add(bv,'视频',v['title'],'https://www.bilibili.com/video/'+bv+'/',v['uploader'],raw.get('desc','') or '',members[bv],durationSec=v.get('durationSec'),published=v.get('pubDate') or raw.get('pubdate'),use=v.get('role') or v.get('editorNote'),concepts=v.get('tags',[]),difficulty=v.get('level'),depth='L1',evidence='仅元数据',description=raw.get('desc'),parts=raw.get('parts'),views=plays,likes=likes,favorites=fav,comments=reply,likeRate=rate(likes),favoriteRate=rate(fav),interactionRate=rate(likes+fav+reply) if None not in (likes,fav,reply) else None,accountPoolCount=uploaders[v['uploader']],legacyStart=v.get('watchFrom'),legacyScore=v.get('qualityScore'),lastMetadataResponse=[rec.get('http'),rec.get('time')])
    if v.get('watchFrom'):issue(1,bv,'旧简介起点 '+v['watchFrom']+' 未由视频证据复核，不作知识时间轴')
    if v.get('qualityScore'):issue(2,bv,'旧编辑分仅用于发现，不作内容质量认证')
    if re.search('规则|SES|车检',v['title'],re.I):issue(1,bv,'赛事、赛季和条号须回到当季原件逐项复核')
videos=[x for x in rows if x['type']=='视频']
for v in videos:
    same=[w for w in videos if set(v['subjects'])&set(w['subjects']) and w['views']!=None]
    author=[w for w in videos if w['author']==v['author']]
    v['topicMatch']=v['subjects'];v['accountOverlap']=sum(bool(set(w['subjects'])&set(v['subjects'])) for w in author)/len(author)
    v['relativeViews']=sum(w['views']<=v['views'] for w in same)/len(same) if same and v['views']!=None else None
for s in d['curatedSites']:add('site/'+str(s['id']),'网站',s['name'],s['url'],s['domain'],s['summary'],use=s['bestFor'])
for i,g in enumerate(d['guides']):add('chapter/'+str(i+1),'导读',g[0],'大学生方程式赛车设计','中国汽车工程学会 等',str(g[4:]),use=g[2])
for id,title,page in d['toc']:add('section/'+id,'目录',title,'大学生方程式赛车设计','中国汽车工程学会 等',related=[page])
for i,t in enumerate(d['tools']):add('calc/'+str(i),'计算器',t[1],'calculators/core/tools.js','FormulaLab',str(t[4:]),[t[3]],formula=True,use=t[6])
for k,a in d['seriesWorkflows'].items():
    for s in a['stages']:add('series/'+k+'/'+str(s['id']),'动画',s['title'],'content/videos/explainers.js','FormulaLab',str(s['cards']),s['videoBvs'],use=s['deliverable'],concepts=s['keywords'].split())
for x in d['machiningGuides']:add(x['id'],'工艺',x['title'],x['sources'][0]['url'],'FormulaLab',str(x['rules'])+str(x['checklist']),[y['url'] for y in x['sources']],difficulty=x['difficulty'],use=x['summary'])
for x in d['instruments']:add('instruments/'+x['id'],'仪器',x['name'],'content/machining/instruments.js','FormulaLab',str(x['notes']),[x['guide']],use=x['task'])
for i,x in enumerate(rows):
    if x['type'] not in ('视频','文章','网站'):continue
    for y in rows[:i]:
        if x['type']!=y['type']:continue
        sim=difflib.SequenceMatcher(None,norm(x['title']),norm(y['title'])).ratio()
        if canonical(x['source'])==canonical(y['source']) or sim>.91:
            for a,b in ((x,y),(y,x)):a['duplicates'].append(b['id'])
            issue(3,x['id'],'标题或 URL 相近，保留并比较 '+y['id'])
issue(1,'B站','页面和元数据接口 HTTP 412，停止该域检查。未对其余 BV 假报可用或失效。')
issue(1,'车架','2026 最终版 T4.11.1 规定钢管连续，未找到冷弯限定。拆分工艺建议与条文。')
issue(1,'车架','截面示例需并查表 2.1 四项，不能只比较外径和壁厚')
issue(2,'旧评分','13 篇旧分缺八维证据，暂缓评级。视频旧社区分上限 15，播放量仅占其中一部分。')
def matrix(rows):
    data={}
    for topic in topics:
        data[topic]={}
        for dim in dims:
            candidates=[r for r in rows if topic in r['subjects'] and dim in r['signals']]
            core=[r for r in candidates if r.get('confidence')=='已审' and dim in r.get('verifiedDimensions',[])]
            partial=[r for r in candidates if r['type']in ('文章','工艺','导读','动画','计算器','仪器','知识点')]
            status='已覆盖' if core else '部分覆盖' if partial else '待核验' if candidates else '缺失'
            data[topic][dim]=dict(status=status,ids=[r['id'] for r in core+partial+candidates][:8])
    return data
def save_matrix(data,stem):
    dump(out/(stem+'.json'),data)
    md=['|专业|'+'|'.join(dims)+'|','|'+'---|'*12]
    for key,cols in data.items():md.append('|'+key+'|'+'|'.join(c['status'] for c in cols.values())+'|')
    (out/(stem+'.md')).write_text('\n'.join(md),'utf8')
if __name__=='__main__':
    for x in rows:
        if not x['concepts']:x['concepts']=x['subjects']
    dump(out/'index.json',rows);save_matrix(matrix(rows),'coverage')
    (out/'issues.md').write_text('# 原始内容复核队列\n\n'+'\n'.join(f'- P{p} · {key}　{msg}' for p,key,msg in sorted(issues)),'utf8')
    stats=dict(types=Counter(x['type'] for x in rows),refs=sum(map(len,members.values())),unique=len(videos),duration=sum(x['durationSec'] or 0 for x in videos),missingDuration=sum(not x['durationSec']for x in videos),metadataWithDesc=sum(bool(x['description']) for x in videos),linkResults=Counter(str(x.get('status')) for x in links.values()),issues=Counter(str(x[0])for x in issues))
    dump(out/'stats.json',stats);print(stats)
