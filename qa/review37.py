"""Regression fixtures, never included in the catalogue."""
from pathlib import Path
import json,sys
from copy import deepcopy
ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'scripts/knowledge'))
from review import assess
from evidence import cues
def sample(name):
    return json.loads((ROOT/f'content/video-notes/{name}.review.json').read_text('utf8'))
a=sample('structure')
assert assess(a)['score']==65
for flag in ['veto','ruleClaim','safetyClaim','conflicts']:
    assert assess(dict(a,**{flag:True}))['score'] is None
for score,grade in [(69,'C'),(70,'B'),(79,'B'),(80,'A'),(89,'A'),(90,'S'),(100,'S')]:
    t=deepcopy(a)
    for axis,n in zip(t['scores'],[25,20,15,15,10,5,5,5]):t['scores'][axis]['points']=n
    for axis in t['scores'].values():
        delta=min(axis['points'],100-score)
        axis['points']-=delta
        score+=delta
    assert assess(t)['grade']==grade
t['scores']['信息密度']['basis']=''
assert assess(t)['score'] is None
m=sample('mit')
assert assess(m)['level']=='L2' and assess(m)['score'] is None
assert assess(dict(m,segments=[],wholeReviewed=True))['level']=='L2'
for field,v in [('start',-1),('part',0),('part',1.5),('end',3000),('verifiedFrames',[2210]),('end',2300)]:
    t=deepcopy(m);t['segments'][0][field]=v
    try:assess(t)
    except ValueError:continue
    raise AssertionError(field)
assert cues('1\n00:00:10,100 --> 00:00:11,000\nabc')==[[10.1,11,'abc']]
print('grade boundaries, blocking conditions, time and evidence validation passed')
