"""Local evidence cache. Cues retain source boundaries. Candidate splits are never promoted automatically."""
import hashlib,json,re,subprocess,sys,html
from pathlib import Path
from PIL import Image,ImageDraw
from io import BytesIO
from difflib import SequenceMatcher
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'work/v37/evidence'
def fingerprint(path):
    with path.open('rb') as f:return hashlib.file_digest(f,'sha256').hexdigest()
def seconds(code):
    v=0
    for part in code.replace(',','.').split(':'):v=v*60+float(part)
    return round(v,3)
def cues(text):
    rows=[]
    for block in re.split(r'\n\s*\n',text.replace('\r','').strip()):
        m=re.search(r'(?m)^([\d:.]+[,\.]\d+)\s+-->\s+([\d:.]+[,\.]\d+)[^\n]*\n(.+)',block,re.S)
        if not m:continue
        a,b=map(seconds,m.groups()[:2])
        if a>=b:raise ValueError(block[:80])
        value=html.unescape(re.sub('<[^>]*>','',m[3])).strip().replace('\n',' ')
        rows.append([a,b,value])
    if not rows:raise ValueError('No valid timed cues')
    return sorted(rows)
def ff(*args):
    return subprocess.check_output(['ffmpeg','-loglevel','error','-nostdin',*map(str,args)])
def capture(file,start):
    return Image.open(BytesIO(ff('-ss',start,'-i',file,'-frames:v',1,'-vf','scale=480:-2','-f','image2pipe','-c:v','png','-')))
def process(sub,video=None,anchors=()):
    key=fingerprint(sub)[:20]+('-'+fingerprint(video)[:20] if video else '')+'-v2'
    dest=OUT/key;dest.mkdir(exist_ok=True,parents=True)
    file=dest/'index.json'
    if file.exists():data=json.loads(file.read_text('utf8'))
    else:
        rows=cues(sub.read_text('utf-8-sig'))
        text=[r[2].casefold() for r in rows]
        data=dict(id=key,cues=rows,repeatRate=1-len(set(text))/len(text),
          pauses=[b[0] for a,b in zip(rows,rows[1:]) if b[0]-a[1]>3],frames={})
        if video:
            r=subprocess.run(['ffmpeg','-nostdin','-v','info','-i',str(video),'-an','-vf',"scale=160:-2,select='gt(scene,0.22)',showinfo",'-f','null','-'],stderr=subprocess.PIPE)
            r.check_returncode()
            data['cuts']=[float(x) for x in re.findall(rb'pts_time:([0-9.]+)',r.stderr)]
    if video:
        for t in anchors:
            if str(t) in data['frames']:continue
            img=capture(video,t)
            path=dest/f'{t}.png';img.save(path)
            data['frames'][str(t)]={'file':path.name,'sha256':fingerprint(path)}
    file.write_text(json.dumps(data,ensure_ascii=False,indent=1),'utf8')
    if anchors:
        sheet=Image.new('RGB',(3*304,((len(anchors)+2)//3)*244),'white')
        for i,t in enumerate(anchors):
            img=Image.open(dest/f'{t}.png');img.thumbnail((303,222))
            x=i%3*304;y=i//3*244;sheet.paste(img,(x,y))
            ImageDraw.Draw(sheet).text((x+2,y+222),f'{t//60:02d}:{t%60:02d}',fill='black')
        sheet.save(dest/'sheet.jpg',quality=90)
    print(key,len(data['cues']),len(data.get('cuts',[])),len(data['frames']))
if __name__=='__main__':
    process(Path(sys.argv[1]),Path(sys.argv[2]) if len(sys.argv)>2 else None,[int(x) for x in sys.argv[3:]])
