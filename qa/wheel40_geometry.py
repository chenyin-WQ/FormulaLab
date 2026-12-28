"""Independent check by clipping the rotated tire polygon to an axis-aligned bracket."""
import math,json,subprocess
from pathlib import Path
root=Path(__file__).resolve().parents[1]
def clipped(a):
 c,s=math.cos(math.radians(a)),math.sin(math.radians(a))
 poly=[(u*c-v*s,600+u*s+v*c) for u,v in [(-225,-100),(225,-100),(225,100),(-225,100)]]
 for k,b,d in [(0,-240,1),(0,-160,-1),(1,390,1),(1,415,-1)]:
  out=[]
  for v,w in zip(poly,poly[1:]+poly[:1]):
   f=(v[k]-b)*d
   g=(w[k]-b)*d
   if f>=0:out.append(v)
   if (f>=0)!=(g>=0):out.append(tuple(u+(t-u)*f/(f-g) for u,t in zip(v,w)))
  poly=out
 return bool(poly)
def edge(l,r):
 state=clipped(l)
 assert clipped(r)!=state
 for i in range(52):
  m=(l+r)/2
  if clipped(m)==state:l=m
  else:r=m
 return (l+r)/2
assert not clipped(0) and not clipped(45) and not clipped(-45) and clipped(25)
x=json.loads(subprocess.check_output(['node','-e',"""eval(require('fs').readFileSync('frontend/wheel/model.js','utf8')+';console.log(JSON.stringify(solve({...q,rail:415,station:-200,a:45,lock:45})))')"""],cwd=root,encoding='utf8'))
a,b=x['left']['intervals'][0]
assert abs(a-edge(0,25))<1e-8 and abs(b-edge(25,45))<1e-8
for j in range(-4500,4501):
 t=j/100
 assert clipped(t)==(a<=t<=b),t
print('Polygon clip 9001 angles, two roots PASS',a,b)
