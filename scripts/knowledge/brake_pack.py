"""Local study package only. Omit the file explorer screenshot from the archive."""
from pathlib import Path
import json,zipfile,hashlib
root=Path(__file__).resolve().parents[2]
out=root/'work/v38'
audit=json.loads((out/'brake-audit.json').read_text('utf8'))
source=Path.home()/'Desktop/Formula Lab_S级核心视频精讲/02_evidence'
base=(root/'方程式工坊.html').read_text('utf8')
hook="([a,b,i,j,t,n,p])=>"
assert base.count(hook)==1
base=base.replace(hook,"([a,b,i,j,t,n,p],index)=>").replace("</small></p>`).join('')}</details>","</small></p>${brakeEvidence(index)}`).join('')}</details>",1)
assert base.count('${brakeEvidence(index)}')==1
folder=out/'制动研读'
(folder/'frames').mkdir(exist_ok=True,parents=True)
for item in audit:
 for f in item['frames']:
    name="f%03d.png"%f['t']
    raw=(source/name).read_bytes()
    assert hashlib.sha256(raw).hexdigest()==f['sha']
    (folder/'frames'/name).write_bytes(raw)
def render(data):
    js=(root/'frontend/components/brake-reader.js').read_text('utf8')
    script="const localBrake="+json.dumps(data,ensure_ascii=False).replace('</','<\\/')+";\n"+js+"\nif(!location.hash)history.replaceState(null,'','#watch/41');\n"
    return base.replace("'use strict';","'use strict';\n"+script,1).replace("const localBook = '"+(Path.home()/'Desktop/大学生方程式赛车设计.pdf').as_uri()+"';","const localBook = '';")
(folder/'index.html').write_text(render(audit),'utf8')
for s in audit:s['frames']=[f for f in s['frames'] if f['t']!=470]
path=root/'方程式工坊-制动研读-仅本地.zip'
with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('index.html',render(audit).replace('51 张抽帧','51 张抽帧（包内省略文件管理器画面，保留 50 张）'))
    for f in (folder/'frames').glob('f???.png'):
        if f.name!='f470.png':z.write(f,'frames/'+f.name)
with zipfile.ZipFile(path) as z:assert z.testzip() is None and len(z.namelist())==51
