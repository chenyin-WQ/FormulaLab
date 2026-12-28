"""Independent section closure by Newton iteration on the upright, not circle intersection."""
import math,cmath,json,csv,io
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
w=root/'work/v45'
def check(a,b,tol=2e-7):
 assert abs(a-b)<tol,(a,b)
def model(h,f,t):
 A,D=265+155j,305+h*1j
 arm=(285-10j)*cmath.exp(1j*math.radians(t))
 B=A+arm
 ang=0
 for _ in range(9):
  up=(-28+200j)*cmath.exp(1j*ang)
  dc=B+up-D
  err=abs(dc)**2-(217**2+(345-h)**2)
  ang-=err/(2*(dc.conjugate()*1j*up).real)
 C=B+(-28+200j)*cmath.exp(1j*ang)
 W=B+(50+80j)*cmath.exp(1j*ang)
 P=A+f*arm
 stroke=abs(330+455j-A-f*(285-10j))-abs(330+455j-P)
 return B,C,W,P,-1-math.degrees(ang),stroke
def verify(r):
 h,f,t=r['H'],r['f'],r['theta']
 B,C,W,P,g,s=model(h,f,t)
 for pt,key in zip([B,C,W,P],'BCWP'):check(pt,complex(*r[key]))
 check(g,r['camber']);check(s,r['stroke'])
 check(W.imag-225,r['travel']);check((W.real-600)*2,r['track'])
 D=305+h*1j
 check(abs(C-D),r['u']);check(abs(C-B),math.hypot(28,200))
 assert ((B-D).conjugate()*(C-D)).imag>0
 a,b=model(h,f,t-.0001),model(h,f,t+.0001)
 dz=b[2].imag-a[2].imag
 assert dz>0
 check((b[-1]-a[-1])/dz,r['ratio'])
 check((b[-2]-a[-2])/dz,r['gain'])
 check(r['bookMR']*r['ratio'],1)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 for path in (root/'suspension.html',root/'site/suspension.html'):
  page=browser.new_page(offline=True,has_touch=True,reduced_motion='reduce')
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_default_timeout(5000)
  page.goto(path.as_uri())
  ev=page.evaluate
  ref=ev("()=>[310,350,390].flatMap(h=>[-5,0,5].map(t=>pose(h,.68,t)))")
  for row in ref:verify(row)
  if path.parent==root:(w/'020-local.json').write_text(json.dumps(ref,indent=2),'utf8')
  for h in range(290,411,10):
   for row in ev("h=>[.5,.68,.85].flatMap(f=>sweep(h,f))",h):verify(row)
  assert ev("""()=>{
   for(let h=290;h<=410;h++){
    for(let f of [.50,.68,.85]){
     const v=sweep(h,f);
     if(v[0].travel>=-50||v.at(-1).travel<=50)return false;
     for(let z of [-50,-25,0,25,50])if(Math.abs(atTravel(h,f,z).travel-z)>1e-6)return false;
    }
   }return true
  }""")
  assert ev("""()=>[
    ()=>circle([0,0],[10,0],3,2),()=>circle([0,0],[5,0],3,2),
    ()=>circle([0,0],[1,0],3,2),()=>circle([0,0],[.5,0],3,2),
    ()=>circle([0,0],[0,0],3,3),()=>circle([0,0],[2,0],0,1),
    ()=>pose(289,.68,0),()=>pose(411,.68,0),()=>pose(350,.49,0),
    ()=>pose(350,.86,0),()=>pose(350,.68,12.1),()=>pose(NaN,.6,0),
    ()=>atTravel(350,.68,99),()=>atTravel(350,.68,-99)
   ].every(fn=>{try{fn();return false}catch(e){return e instanceof Error}})""")
  for z in [-25,0,25]:
   page.tap(f'[data-z="{z}"]')
   for h in [310,350,390]:
    page.tap(f'[data-h="{h}"]')
    r=ev('current');verify(r);check(r['travel'],z)
    assert str(format(r['camber'],'.2f')) in page.inner_text('#stats')
    page.tap('#keep')
    assert ('拒绝' in page.inner_text('#check'))==(h!=350)
  for i in ['z','h','f']:
   for key in ['Home','End']:
    page.locator('#'+i).press(key)
    verify(ev('current'))
  page.click('#reset')
  assert abs(ev('current.travel'))<1e-7
  for target in ['','-100','75','30']:
   page.fill('#askZ',target);page.click('#solve')
   assert ('独立试算' in page.inner_text('#reach'))==(target=='30')
   check(ev('current.travel'),0)
  page.tap('#play')
  page.wait_for_function('Math.abs(current.travel)>1')
  page.tap('#play')
  assert ev('!frame')
  page.tap('[data-z="25"]');page.tap('[data-h="310"]')
  first=ev('current')
  page.locator('#f').press('End')
  check(first['camber'],ev('current.camber'))
  assert abs(first['ratio']-ev('current.ratio'))>.05
  page.locator('#f').evaluate("x=>{x.value=68;x.dispatchEvent(new Event('input'))}")
  for sel in ['save','csv']:
   with page.expect_download() as d:page.click('#'+sel)
   data=d.value.path().read_bytes()
   if sel=='save':
    report=json.loads(data);verify(report['当前'])
    assert all(v is None for v in report['待核'].values())
    assert b'file:///' not in data
   else:
    lines=list(csv.reader(io.StringIO(data.decode('utf-8-sig'))))
    assert len(lines)==98 and all(len(x)==17 for x in lines)
    for x in lines[1:]:
     m=model(310,.68,float(x[0]));check(m[-2],float(x[2]));check(m[-1],float(x[5]))
   if path.parent==root:(w/d.value.suggested_filename).write_bytes(data)
  ev("document.querySelectorAll('details').forEach(d=>d.open=true)")
  for width in [320,360,390,768,980,981,1024,1440]:
   page.set_viewport_size({'width':width,'height':844})
   for mode in ['','blue','dark','dark blue']:
    page.select_option('#theme',value=mode)
    assert ev('document.body.className')==mode
    for z in [-50,25,50]:
     ev("n=>change('z',n)",z)
     assert ev("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('table,.model,#stats,.stat,aside')].every(x=>x.scrollWidth<=x.clientWidth+1)"),(width,mode,z)
     assert ev("Array.from(document.querySelectorAll('#scene text')).every(x=>{let b=x.getBBox();return b.x>=0&&b.x+b.width<600&&b.y>=-25&&b.y+b.height<=565})")
    if width in (320,1440) and mode in ('','dark blue') and path.parent==root:page.screenshot(path=w/f'view-{width}-{mode or "paper"}.png')
  home=path.with_name('方程式工坊.html' if path.parent==root else 'index.html')
  routes=page.locator('a').evaluate_all("a=>a.map(x=>x.href)")
  for r in routes:
   if r.startswith('https:'):continue
   if '#' in r:assert r.startswith(home.as_uri()+'#')
   else:assert r in [path.with_name(n+'.html').as_uri() for n in ['wheel','layout','handoff','suspension','review','partflow','evpack','aero','brake','powertrain','testing','static']]
  for route in ['series/suspension/3','series/suspension/5','series/braking/4/check','study/ride','layout','wheel']:
   page.goto(path.with_name(route+'.html').as_uri() if route in ['layout','wheel'] else home.as_uri()+'#'+route)
   a=page.locator('a[href="suspension.html"][target="_blank"]').first
   with page.expect_popup() as pop:a.click()
   other=pop.value
   other.wait_for_selector('#stats b')
   assert other.url==path.as_uri()
   other.close()
  assert not errors,errors
  print(path.name,path.parent.name,'PASS 3783 Newton + 9 references, 121 H x 3 spring positions x 97 poses + 5 inverse targets, 14 rejects, 6 entries, exports, 4 themes x 8 widths')
  page.close()
 browser.close()
