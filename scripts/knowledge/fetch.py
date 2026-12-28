"""Public references only. Never retry a denial or issue subsequent host requests after a block."""
import urllib.request as req,urllib.parse as url,json,time,re,hashlib,datetime,threading,sys
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
out=Path(__file__).resolve().parents[2]/'work/v37'
cache=out/'sources'
cache.mkdir(parents=True,exist_ok=True)
blocked=set()
def fetch(pair):
    key,u=pair
    path=cache/(key+'.json')
    if path.exists():
        old=json.loads(path.read_text('utf8'))
        if old['url']==u and time.time()-path.stat().st_mtime<86400:return old
    host=url.urlsplit(u).hostname
    record=dict(url=u,checked=datetime.datetime.now().astimezone().isoformat(timespec='seconds'))
    try:
        if host in blocked:raise ValueError('blocked')
        with req.urlopen(u,timeout=12) as r:
            content=r.read(3500000)
            record.update(status=r.status,final=r.geturl(),type=r.headers.get_content_type(),sha256=hashlib.sha256(content).hexdigest())
            if key.startswith(('article','mit','fsc','chalmers')):
                (cache/(key+'.raw')).write_bytes(content)
    except Exception as e:
        code=getattr(e,'code',None)
        if code in (401,403,412,429):blocked.add(host)
        record.update(status=code,error=str(e)[:140])
    path.write_text(json.dumps(record,ensure_ascii=False,indent=2),'utf8')
    print(key,record.get('status'),record.get('error',''))
    return record
if __name__=='__main__':
    d=json.loads((out/'snapshot.json').read_text('utf8'))
    pairs=[('mit','https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/resources/lecture-15-trusses-and-a-t-ca/'),('fsc','https://www.formulastudent.cn/')]
    pairs.extend(('article'+str(i+1),a['sourceUrl']) for i,a in enumerate(d['articles']))
    pairs.extend(('site'+str(i+1),a['url']) for i,a in enumerate(d['curatedSites']) if a['url']!=pairs[1][1])
    byhost={}
    for pair in pairs:byhost.setdefault(url.urlsplit(pair[1]).hostname,[]).append(pair)
    def batch(items):
        for pair in items:fetch(pair);time.sleep(.45)
    with ThreadPoolExecutor(6) as pool:list(pool.map(batch,byhost.values()))
