"""Build compact evidence projections. No generated time codes."""
from pathlib import Path
import sys,json
from review import ROOT,OUT,write
def load(path):return json.loads(path.read_text('utf-8-sig'))
def project():
    data=load(ROOT/'content/video-notes/mit.review.json')
    courses=load(ROOT/'content/video-notes/legacy-cards.json')
    segments=[[v[k] for k in ('start','end','question','explanation','meaning','verification','evidence','verifiedFrames')] for v in data['segments']]
    payload='const studyArchive='+json.dumps(courses,ensure_ascii=False,separators=(',',':'))+';\nconst trussClips='+json.dumps(segments,ensure_ascii=False,separators=(',',':'))+';\n'
    p=ROOT/'content/video-notes/catalog.js'
    if not p.exists() or p.read_text('utf8')!=payload:p.write_text(payload,'utf8')
if __name__=='__main__':
    # Use only previously approved, normalized records. Never fetch footage.
    if len(sys.argv)>1:
        bridge=Path(sys.argv[1]);result=load(bridge/'results/dot-s3-normalize-001.json')
        if result['status']!='done' or result['errors']:raise ValueError('bridge not approved')
        selected={}
        for course in load(Path(result['outputs'][0])):
            selected[course['bv']]=[[s['timeBounds']['part'],s['timeBounds']['startSec'],s['timeBounds']['endSec'],s['title']] for s in course['slides']]
        write(ROOT/'content/video-notes/legacy-cards.json',selected)
    project()
