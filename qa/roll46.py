"""Independent single-wheel force/lever and energy checks, and offline UI."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import math,itertools,json,copy
root=Path(__file__).resolve().parents[1]
w=root/'work/v46'
def close(x,y):
 assert math.isclose(x,y,abs_tol=2e-8,rel_tol=1e-10),(x,y)
def check(inp,out):
 ax=[inp['front'],inp['rear']]
 def delta(a,deg):
  arm=a['track']/2
  wheel=math.radians(deg)*arm
  springForce=wheel*a['ratio']*a['spring']
  return springForce*a['ratio']+a['bar']*deg*1000/a['track']
 # Each side contributes moment at a half-track. Compute at 1 degree, not via radian stiffness.
 one=[delta(a,1)*a['track']/1000 for a in ax]
 mass=2*sum(a['mass'] for a in ax)
 momentPerG=mass*9.81*.28
 phiUnit=momentPerG/sum(one)
 thresholds=[(a['mass']+10)*9.81/delta(a,phiUnit) for a in ax]
 threshold=min(thresholds)
 close(threshold,out['limitG']);close(out['totalK'],sum(one)*180/math.pi)
 close(out['demand'],inp['g']*momentPerG)
 beyond=inp['g']>threshold+1e-10
 assert (out['actualCase'] is None)==beyond and (out['boundary'] is not None)==beyond
 b=out['actualCase'] or out['boundary']
 degree=min(inp['g'],threshold)*phiUnit
 close(degree,b['deg']);close(math.radians(degree),b['phi'])
 close(b['M'],min(inp['g'],threshold)*momentPerG)
 force=moment=energy=0
 for a,x,K in zip(ax,b['axes'],one):
  static=(a['mass']+10)*9.81;d=delta(a,degree)
  close(x['staticN'],static);close(x['perDeg'],K)
  close(x['K']*math.pi/180,K)
  close(x['hz']**2*4*math.pi**2*a['mass'],1000*a['spring']*a['ratio']**2)
  close(x['target3Hz']['exact']*a['ratio']**2*1000,(6*math.pi)**2*a['mass'])
  close(x['bookMR']*a['ratio'],1)
  close(x['M'],d*a['track']/1000);close(x['transfer'],d);close(x['difference'],2*d)
  close(x['inner'],static-d);close(x['outer'],static+d)
  assert x['inner']>=0 and x['outer']>=0
  force+=x['inner']+x['outer']
  moment+=(x['outer']-x['inner'])*a['track']/2000
  travel=math.radians(degree)*a['track']/2
  close(x['wheelMM'],travel);close(x['springMM'],travel*a['ratio'])
  energy+=a['spring']*x['springMM']**2/1000+.5*a['bar']*degree*math.radians(degree)
 close(energy,.5*b['M']*b['phi'])
 close(force,(mass+40)*9.81);close(moment,b['M']);close(b['forceResidual'],0);close(b['momentResidual'],0)
 assert out['trackOK']==(min(a['track'] for a in ax)*4>=max(a['track'] for a in ax)*3)
def fixtures(baseline):
 samples=[]
 for prop in [{},{'front.bar':180},{'rear.track':890},{'rear.track':900},{'g':0},{'g':3.2},{'front.bar':0,'rear.bar':0}]:
  data=copy.deepcopy(baseline)
  for k,val in prop.items():
   if k=='g':data[k]=val
   else:
    a,b=k.split('.');data[a][b]=val
  samples.append(data)
 for g,fs,rs,fb,rb,ft,rt,fr,rr,fm,rm in itertools.product([0,1,3.2],[25,110],[25,110],[0,250],[0,250],[850,1500],[850,1500],[.25,1.3],[.25,1.3],[35,95],[35,95]):
  samples.append(dict(g=g,front=dict(spring=fs,bar=fb,track=ft,ratio=fr,mass=fm),rear=dict(spring=rs,bar=rb,track=rt,ratio=rr,mass=rm)))
 return samples
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 for base in [root,root/'site']:
  page=browser.new_page(offline=True,has_touch=True,reduced_motion='reduce')
  page.set_default_timeout(6000)
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  ev=page.evaluate
  link=(base/'suspension.html').as_uri()
  page.goto(link+'#roll')
  assert page.is_visible('#rollLab')
  samples=fixtures(ev('rollDefault()'))
  critical=ev('rollSolve(setup).limitG')
  samples.extend(dict(samples[0],g=critical+x) for x in [-1e-6,0,1e-6])
  for i in range(0,len(samples),160):
   block=samples[i:i+160]
   for a,b in zip(block,ev("v=>v.map(rollSolve)",block)):check(a,b)
  if base==root:(w/'021-local.json').write_text(json.dumps(ev('v=>v.map(input=>({input,output:rollSolve(input)}))',samples[:7]),ensure_ascii=False,indent=2),'utf8')
  assert ev("""()=>{let n=0;for(const [k,[lo,hi]] of Object.entries(rollLimits)){
   for(const bad of [NaN,Infinity,-Infinity,null,'1',lo-1,hi+1]){
    const d=rollDefault();(k==='g'?d:d.front)[k]=bad;
    try{rollSolve(d);return -1}catch(e){if(!(e instanceof RangeError))return -2;n++}
   }}return n}""")==42
  def click(sel):page.locator(sel).tap()
  def setv(sel,v):page.locator(sel).evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}",v)
  def export():
   with page.expect_download() as d:click('#rollExport')
   return d.value.path().read_bytes()
  initial=ev("rollSolve(setup).actualCase")
  click('#rollStiffen')
  changed=ev("rollSolve(setup).actualCase")
  assert changed['deg']<initial['deg'] and changed['axes'][0]['inner']<initial['axes'][0]['inner']
  assert '34.4' in page.inner_text('#rollAction')
  close(changed['axes'][0]['hz'],initial['axes'][0]['hz'])
  data=export();report=json.loads(data)
  assert all(v is None for v in report['待核'].values()) and b'file:///' not in data
  check(report['输入'],report['结果'])
  if base==root:(w/'选簧与轮载-未实测.json').write_bytes(data)
  click('#rollPin');assert '0.000°' in page.inner_text('#rollAction')
  click('#rollLift');out=json.loads(export())['结果']
  assert out['actualCase'] is None and min(a['inner'] for a in out['boundary']['axes'])==0
  assert '临界' in page.inner_text('#rollState') and page.is_disabled('#rollPin')
  click('#rollReset');click('[data-axis=rear]')
  for t in [890,900]:
   setv('#roll-track',t);assert ('低于' in page.inner_text('#trackCheck'))==(t==890)
  click('#rollReset');click('#trialPick')
  assert abs(ev("rollSolve(setup).actualCase.axes[0].hz")-3)<.02
  setv('#roll-ratio',.25);assert page.is_disabled('#trialPick')
  click('#toGeo');click('[data-z="25"]');click('[data-h="310"]');click('#carryRatio')
  close(ev('setup.front.ratio'),.6037139246048855)
  assert '310' in page.inner_text('#ratioSource')
  for axis in ['front','rear']:
   click('[data-axis='+axis+']')
   for name in ['spring','bar','track','ratio','mass']:
    for key in ['End','Home']:
     page.locator('#roll-'+name).press(key)
     check(ev('setup'),ev('rollSolve(setup)'))
  click('#rollReset')
  ev("document.querySelectorAll('#rollLab details').forEach(d=>d.open=true)")
  for width in [320,360,390,768,980,981,1024,1440]:
   page.set_viewport_size(dict(width=width,height=844))
   for mode in ['','blue','dark','dark blue']:
    page.select_option('#theme',value=mode)
    for g in [0,1,3.2]:
     setv('#ay',g)
     assert ev("document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#rollLab table,.rollPlot,.rollControls')].every(x=>x.scrollWidth<=x.clientWidth+1)"),(width,mode,g)
     assert ev("[...document.querySelectorAll('#rollScene text')].every(x=>{const b=x.getBBox();return b.x>=0&&b.y>=0&&b.x+b.width<=560&&b.y+b.height<=364})"),(width,mode,g)
    if base==root and width in [320,1440] and mode in ['','dark blue']:
     ev('scrollTo(0,0)');page.screenshot(path=w/f'roll-{width}-{mode or "paper"}.png')
  home=(base/('方程式工坊.html' if base==root else 'index.html')).as_uri()
  for url in [home+'#series/suspension/2',home+'#series/suspension/5',home+'#study/ride',(base/'wheel.html').as_uri()]:
   page.goto(url)
   with page.expect_popup() as pop:page.locator('a[href="suspension.html#roll"]').first.click()
   q=pop.value;q.wait_for_selector('#rollScene text');assert q.url==link+'#roll';q.close()
  assert not errors,errors
  print(base.name,'PASS',len(samples),'cases, force, moment, energy, Hz, deg/rad, 42 invalid, pin, pickup, lift, target, export, 4 links and 4x8 widths')
  page.close()
 browser.close()
