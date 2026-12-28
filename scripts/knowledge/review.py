"""Evidence gates. Never infer a score from popularity, a keyword or a successful download."""
import json,hashlib,math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'work/v37'
axes={
 'article':dict(zip('准确性 工程价值 计算深度 教学逻辑 来源 信息密度 可视化 独特性'.split(),[25,20,15,15,10,5,5,5])),
 'video':dict(zip('准确性 工程价值 原理深度 实操案例 教学逻辑 信息密度 画面 独特性'.split(),[25,20,15,15,10,5,5,5]))}
templates={
 'CAD':'目标 基准 坐标 草图约束 参数 尺寸出处 特征顺序 装配 设计意图 可改性 错误',
 'FEA':'目标 简化 单元 材料 接触 约束 载荷来源 网格 收敛 结果 试验 局限',
 '赛车设计':'目标 赛事版本 参数 理论 计算 取舍 制造 装配 可靠性 测试 迭代',
 '车辆动力学':'工况 轮胎 载荷转移 方向 模型 变量 假设 操控 调校 验证',
 '制造':'目标 材料 基准 夹具 工序 原理 误差 检测 安全手册 应用',
 '规则':'赛事 赛季 版本 条号 原意 结构 限制 检查 失效 官方原件'}
def assess(r):
    kind=r['kind'];video=kind=='video'
    state={'score':None,'grade':None,'eligible':False,'level':'L1' if video else None,'reason':'待核验'}
    if r.get('veto'):return dict(state,reason='否决 · '+str(r['veto']))
    if not (r.get('reviewer') and r.get('reviewed') and r.get('references')):return state
    if video:
        prev=-1
        if not r.get('cuesReviewed') and not r.get('footageReviewed'):return state
        state.update(level='L2',reason='局部内容核验，未满足全片评审条件')
        if not r.get('parts') or not all(type(t) in (int,float) and math.isfinite(t) and t>0 for t in r['parts']):raise ValueError('缺少有效分段时长')
        for clip in r.get('segments',[]):
            p=clip.get('part',1);a=clip['start'];b=clip['end']
            if type(p)!=int or not (1<=p<=len(r['parts']) and 0<=a<b<=r['parts'][p-1]) or (p,a)<(prev,0) or (p==prev and a<end):raise ValueError('时间范围或次序错误')
            prev,end=p,b
            if not all(clip.get(x) for x in ('evidence','meaning','question','verification','explanation')):return state
            if r.get('visual',True):
                frames=clip.get('verifiedFrames')
                if not r.get('footageReviewed') or not frames:return state
                if any(type(t) not in (int,float) or not a<=t<b for t in frames):raise ValueError('核验画面不在本段')
        if not r.get('segments') or not r.get('wholeReviewed') or (r.get('visual',True) and not r.get('footageReviewed')):return state
        state.update(level='L3',reason='深度分析，评分依据待核验')
    if not r.get('crossChecked') or r.get('conflicts'):return dict(state,reason='缺交叉验证或存在未解决冲突')
    if r.get('ruleClaim') and not all(r.get(k) for k in ('event','season','version','clause','official')):return state
    if r.get('safetyClaim') and not r.get('safetyManual'):return state
    if r.get('template')=='FEA' and not all(r.get('observations',{}).get(x) for x in ('载荷来源','约束','收敛')):return dict(state,reason='缺少载荷、约束或收敛证据')
    total=0
    for name,cap in axes[kind].items():
        item=r.get('scores',{}).get(name)
        if not item or not item.get('basis','').strip() or not r['references'].get(item.get('source')):return dict(state,reason='缺评分依据 · '+name)
        n=item['points']
        if type(n)!=int or not 0<=n<=cap:raise ValueError(name)
        total+=n
    grade='S' if total>=90 else 'A' if total>=80 else 'B' if total>=70 else 'C'
    return dict(state,score=total,grade=grade,eligible=grade in 'SA',reason='逐项证据评审')
def write(p,value):
    b=json.dumps(value,indent=1,ensure_ascii=False).encode()
    if not p.exists() or p.read_bytes()!=b:p.write_bytes(b)
def run():
    notes=ROOT/'content/video-notes'
    output=OUT/'reviews';output.mkdir(exist_ok=True)
    write(OUT/'rubric.json',dict(axes=axes,templates=templates,grades={'S':90,'A':80,'B':70,'C':0},sourceTypes=['赛事当季原件','论文、教材、院校课程、官方手册','车队报告或工程案例','视频与社区经验'],conflicts='赛事 赛季 版本 单位 工况 假设 方法 转写'.split()))
    model=hashlib.sha256(Path(__file__).read_bytes()).hexdigest()
    reviews={};rank={};n=0
    for p in sorted(notes.glob('*.review.json')):
        review=json.loads(p.read_text('utf8'));key=review['id']
        if key in reviews:raise ValueError(key)
        digest=hashlib.sha256(p.read_bytes()+model.encode())
        changed=[]
        for ref in review.get('files',[]):
            f=(ROOT/ref).resolve()
            if not f.is_relative_to(ROOT) or not f.is_file():raise ValueError(ref)
            with f.open('rb') as fp:actual=hashlib.file_digest(fp,'sha256')
            digest.update(actual.digest())
            if actual.hexdigest()!=review.get('hashes',{}).get(ref):changed.append(ref)
        dest=output/(digest.hexdigest()+'.json')
        if not dest.exists():
            decision=assess(dict(review,veto='源文件变更，需复核 '+', '.join(changed)) if changed else review)
            write(dest,decision)
            n+=1
        status=json.loads(dest.read_text('utf8'))
        reviews[key]=dict(status,hash=dest.stem)
        if status['eligible'] and review['kind']=='video':
            slot=review['topic']+'/'+review['role']
            if status['score']>rank.get(slot,{}).get('score',-1):rank[slot]=dict(id=key,score=status['score'])
    write(OUT/'reviews.json',dict(results=reviews,bestByRole=rank))
    print(len(reviews),'reviewed records,',n,'recomputed')
if __name__=='__main__':run()
