from pathlib import Path
from playwright.sync_api import sync_playwright
import math,json
root=Path(__file__).resolve().parents[1]
work=root/'work/v39'
coord=Path.home()/'Documents/FormulaLab_Coord/results'
def read(name):
 return json.loads((coord/('dot-'+name+'.json')).read_text('utf-8-sig'))
def eq(a,b):assert abs(a-b)<1e-6,(a,b)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 c=b.new_context(is_mobile=True,has_touch=True,offline=True,viewport={'width':320,'height':640})
 p=c.new_page()
 p.goto((root/'layout.html').as_uri())
 ev=p.evaluate
 def run(params):return ev('(d)=>{Object.assign(q,d);return solve()}',params)
 members=read('frame-teaching-centerlines')['members']
 assert len(members)==ev('frameLines.length')==59
 failed=[]; unknown=[]; ungraded=[]
 for i,m in enumerate(members,1):
  t=m['actualThickness_mm']
  x=run(dict(id=i,t=t or 1.6))
  assert x['row'][1]==t
  eq(x['row'][2],sum(math.dist(a,b) for a,b in zip(m['pts'],m['pts'][1:])))
  if not t:unknown.append(i)
  elif not x['limit']:ungraded.append(i)
  elif x['mat']=='低于名义值':failed.append(i)
 assert failed==[19,22,47,48] and len(unknown)==6 and ungraded==[24],(failed,unknown,ungraded)
 print('59 lengths and thicknesses verified, unknown',unknown)
 for row in read('ergonomic-chain-005')['torso_cases']:
  x=run(dict(angle=row['torso_deg_from_vertical']))
  eq(x['front']['gap'],row['front_margin_mm'])
  eq(x['rear']['gap'],row['rear_margin_mm'])
 assert run(dict(angle=39.2))['front']['gap']<50<run(dict(angle=39.3))['front']['gap']
 for point,expected in [([200,800],64.30),([200,820],48.79),([260,820],86.64),([280,870],60.47)]:
  v=ev('p=>distance([-440,555.7],[310,1165.7],p)',point)
  assert round(v['gap'],2)==expected,v
 assert ev('distance([0,0],[100,0],[115,-200]).k')>1
 for slide in range(-50,81):
  shape=ev('opening')
  cut=500-slide
  ys=[a[1]+(cut-a[0])*(b[1]-a[1])/(b[0]-a[0]) for a,b in zip(shape,shape[1:]) if a[0]!=b[0] and min(a[0],b[0])<=cut<=max(a[0],b[0])]
  eq(run(dict(slide=slide))['span'],max(ys)-min(ys))
 assert ev("""()=>{const c=document.createElement('canvas').getContext('2d'),path=new Path2D(cross);
 return [[160,160,false],[130,130,true],[0,-150,false],[0,0,true],[0,150,false]].every(([x,y,hit])=>c.isPointInPath(path,x,y)===hit)}""")
 print('Dot template cases, head projections, 131 opening sections, five plate checks PASS')
 p.reload()
 p.locator('nav [data-go="2"]').tap()
 el=p.locator('#by')
 el.evaluate("e=>e.scrollIntoView({block:'center'})")
 box=el.bounding_box()
 before=p.inner_text('#compact')
 client=c.new_cdp_session(p)
 for typ,u in [('touchStart',.5),('touchMove',.6),('touchMove',.76),('touchEnd',None)]:
  client.send('Input.dispatchTouchEvent',dict(type=typ,touchPoints=[] if u is None else [dict(x=box['x']+u*box['width'],y=box['y']+box['height']/2)]))
 p.wait_for_timeout(120)
 assert p.inner_text('#compact')!=before
 rect=p.locator('.model').bounding_box()
 assert rect['y']>=0 and rect['y']+rect['height']<box['y'],(rect,box)
 p.screenshot(path=work/'mobile.png')
 print('320 touch PASS',before,p.inner_text('#compact'))
 b.close()
