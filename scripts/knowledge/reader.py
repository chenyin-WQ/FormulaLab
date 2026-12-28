"""Standalone OCW evidence companion, kept outside the deployable site."""
from review import ROOT,OUT
import json,hashlib,base64
from html import escape
def read(path):return json.loads(path.read_text('utf8'))
def timestamp(t):return f'{int(t//60):02}:{t%60:05.2f}'
notes=ROOT/'content/video-notes'
review=read(notes/'mit.review.json')
clips=[read(notes/'mit-extra.json'),*review['segments']]
sources=OUT/'sources'
def digest(p):
    with p.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
key='-'.join(digest(sources/n)[:20] for n in ('mit.vtt','mit.mp4'))+'-v2'
folder=OUT/'evidence'/key
ev=read(folder/'index.json')
starts={a for a,b,t in ev['cues']}
sections=[]
for i,c in enumerate(clips):
    a,b=c['start'],c['end']
    assert a in starts and b in starts and a<b and (not i or clips[i-1]['end']==a)
    frames=[]
    for t in c['verifiedFrames']:
        f=ev['frames'][str(t)]
        assert a<=t<b and f['sha256']==digest(folder/f['file'])
        frames.append(f'<button data-at="{t}"><img alt="板书抽帧" src="evidence/{key}/{t}.png">{timestamp(t)} · 定位</button>')
    route=['fea','load','brace','brace'][i]
    prior=['弧度与三角函数','向量投影','矩阵的秩','前两段与矩阵乘法'][i]
    trap=['一阶忽略不代表真实下降为零。','只看杆长，忽略轴线方向。','把两次反向摆动数成两种独立运动。','把方阵当成可逆的充分条件。'][i]
    formula=['Δy/L = 1 − cos θ','Δℓ ≈ n · (uⱼ − uᵢ)，n 为杆轴单位向量。','自由运动维数 = 列数 − rank(A)','K = AᵀCA，C 为正定轴向刚度阵。'][i]
    sections.append(f"""<section id="s{i}" data-start="{a}" data-end="{b}">
    <small>0{i+1}　/　{timestamp(a)} — {timestamp(b)}　·　预备知识　{prior}</small>
    <h2>{escape(c['question'])}</h2><button data-play>播放这一段</button>
    <a href="https://www.youtube.com/watch?v=ZOBgPxmXeVM&amp;t={int(a)}s">外站从整秒起播 ↗</a>
    <p>{escape(c['explanation'])}</p><div>{''.join(frames)}</div><p>{escape(c['evidence'])}</p>
    <strong>推导与迁移　{formula}</strong><p>{escape(c['meaning'])}</p>
    <p>误区　{trap}</p><p>复核　{escape(c['verification'])}</p>
    <a href="../../方程式工坊.html#study/{route}">进入参数实验 →</a>
    <a href="../../方程式工坊.html#calc/1">扭矩与转角换算 →</a>
    <a href="../../方程式工坊.html#study/{'clip-'+str(i) if i else 'fea'}">打开站内关联页并收藏 →</a></section>""")
out="""<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>桁架的运动与约束 · 片段研读</title><style>
body{margin:4vw auto;padding:0 4vw;max-width:1080px;background:#f7f5ee;color:#162d30;font:16px/1.75 system-ui}
main{display:grid;grid-template-columns:42% 54%;gap:4%}aside{align-self:start;position:sticky;top:12px}
section{margin-bottom:36px;padding-bottom:24px;border-bottom:1px solid #bdb9ad}
img,video{display:block;width:100%;background:#13252b}section div{display:grid;grid-template-columns:1fr 1fr;gap:6px}
button,a{font:inherit;color:#8f3115;cursor:pointer;margin-right:8px}button{background:#fff;border:1px solid #c4bfad;border-radius:8px;padding:6px}
small,strong{color:#06635c}h2{line-height:1.35} @media(max-width:760px){main{display:block}aside{position:static;margin-bottom:24px}}
</style><h1>桁架的运动与约束</h1><main><aside><video controls preload="metadata" playsinline src="sources/mit.mp4">
<track default kind="captions" srclang="en" src="sources/mit.vtt"></video><p>点击板书定位并暂停，点击播放可在片段结束时自动停止。浏览器若限制本地字幕，请查看<a href="sources/mit.vtt">原字幕</a>。</p>
<p>Gilbert Strang · MIT OpenCourseWare · 18.085 · 2008 秋 · <a href="COURSE">Lecture 15</a>。原片、英文字幕、缩放截帧与中文研读依据 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>，仅供非商业学习。</p>
<small>L2 · 字幕与关键帧局部核验。算例为本站推导。平面铰接模型未覆盖焊接节点、失稳或实车试验。</small></aside><div>""".replace('COURSE',review['references']['course'])+''.join(sections)+"""</div></main>
<script>
const v=document.querySelector('video');
let end=Infinity;
document.querySelectorAll('button').forEach(b=>b.onclick=()=>{
 const s=b.closest('section').dataset;
 v.pause();
 end=b.hasAttribute('data-play')?Number(s.end):Infinity;
 v.currentTime=Number(b.dataset.at||s.start);
 if(Number.isFinite(end))v.play();
 if(innerWidth<=760)v.scrollIntoView();
});
v.ontimeupdate=()=>{if(v.currentTime>=end){v.pause();end=Infinity}};
</script></html>"""
track=base64.b64encode((sources/'mit.vtt').read_bytes()).decode('ascii')
out=out.replace('src="sources/mit.vtt"',f'src="data:text/vtt;base64,{track}"')
(OUT/'研读.html').write_text(out,'utf8')
print('Verified',len(clips),'segments',clips[-1]['end']-clips[0]['start'])

