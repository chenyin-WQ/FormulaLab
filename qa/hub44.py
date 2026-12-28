"""Right wheel: check independent ground-force projections, cross products, transfer and assembly."""
import itertools,json,math
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
w=root/'work/v44'
coord=Path.home()/'Documents/FormulaLab_Coord/results'
def read(p):return json.loads(p.read_text('utf-8-sig'))
cases=read(coord/'dot-hub-load-path-018.json')['cases']
old=read(coord/'v43-brake-chain-017.json')
assert len(old['cases'])==8 and old['exact_match_v43_example']
sample=(root/'work/v43/制动复算示例-未实测.json').read_bytes()
def near(a,b=0):
 assert abs(a-b)<1e-6,(a,b)
def cross(a,b):
 return [a[j]*b[k]-a[k]*b[j] for j,k in [(1,2),(2,0),(0,1)]]
def equilibrium(v,r):
 b,e,R,X,Y,Z,d,*_=v
 c,s=math.cos(math.radians(d)),math.sin(math.radians(d))
 u,vv=r['Fx'],r['Fy']
 near(c*u-s*vv,X);near(s*u+c*vv,Y)
 near(r['Ay']+r['By']+vv);near(r['Az']+r['Bz']+Z);near(r['sumAxial']+u)
 g=cross([b+e,0,-R],[u,vv,Z]);q=cross([b,0,0],[0,r['By'],r['Bz']])
 near(g[1]+q[1]);near(g[2]+q[2]);near(g[0],r['Mx']*1000)
 for i in 'AB':near(math.hypot(r[i+'y'],r[i+'z']),r['Fr'+i])
 assert r['Ax'] is None and r['Bx'] is None
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 for host in [root/'方程式工坊.html',root/'site/index.html']:
  p=browser.new_page(offline=True,reduced_motion='reduce',viewport={'width':390,'height':850},has_touch=True)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_default_timeout(5500)
  ev=p.evaluate
  p.goto(host.as_uri()+'#watch/41/check')
  def slider(el,x):
   el.evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))}",x)
  def change(i,x):slider(p.locator(f'[data-h="{i}"]'),x)
  def click(k):p.locator('[data-hub='+k+']').tap()
  def get():return ev('hubView().q')
  def save():
   with p.expect_download() as d:click('save')
   return read(d.value.path())
  inputs=p.locator('.brakeSolve input')
  slider(inputs.nth(7),3.5);slider(inputs.nth(8),70)
  p.tap('[data-to-hub]');click('rear')
  near(get()['Mx'],-104.28457633264134)
  assert '供给不足' in p.inner_text('[data-view=load]')
  change(0,80)
  out=save()
  assert out['制动']['车轮']=='后'
  near(out['制动']['记录']['结果']['wheels'][1]['delta'],-17.966716254627215)
  assert all(x is None for x in out['待填记录'].values())
  assert all(out[k] is None for k in ('实测','车检','寿命','厂家数据'))
  assert not any(k in str(out) for k in ('Users','file:///','CATPart','<script'))
  if host.name!='index.html':(w/'轮边后轮复算-未实测.json').write_text(json.dumps(out,ensure_ascii=False,indent=2),'utf8')
  change(6,30)
  assert save()['制动'] is None
  def upload(data,ok=False):
   before=ev('JSON.stringify(hubState)')
   ev("document.querySelector('.hub42 [role=status]').textContent=''")
   p.set_input_files('[data-brake-file]',dict(name='trial.json',mimeType='application/json',buffer=data))
   p.wait_for_function("document.querySelector('.hub42 [role=status]').textContent.length>0")
   assert p.locator('[data-hub=front]').is_enabled()==ok
   assert ev('JSON.stringify(hubState)')==before
  upload(sample,True);click('front');near(get()['Mx'],-313.90102366735863)
  bad=json.loads(sample);bad['输入']['试选踏板比']=100
  for data in [b'{}',b'null',b'{',b'a'*32769,json.dumps(bad).encode(),sample.replace(b'4116',b'4115'),sample.replace(b'null',b'1'),b'{"__proto__":{"x":1},"html":"<script>"}']:
   upload(data)
  assert ev('({}).x===undefined')
  click('reset')
  vals=[]
  for t in cases:
   vals.append([t[k] for k in ('b_mm','e_mm','R_mm','Fx_N','Fy_N','Fz_N')]+[0,40,39.9,.04,.06])
  vals.extend(list(x)+[40,39.9,.04,.06] for x in itertools.product([40,80],[10,50],[150,300],[-3000,0,3000],[-3000,0,3000],[-3000,0,3000],[-45,-30,0,30,45]))
  vals.extend([60,30,203.2,600,-800,1200,d,40,39.9,.04,.06] for d in (-30,0,30))
  results=ev('a=>a.map(v=>hubSolve(v))',vals)
  for v,r in zip(vals,results):equilibrium(v,r)
  for t,r in zip(cases,results):
   for k,j in zip(['Ay','Az','By','Bz','FrA','FrB','Mx','My','sumAxial'],['A_y_N','A_z_N','B_y_N','B_z_N','FrA_N','FrB_N','about_x_torque_Nm','My_Nmm','sum_axial_support_N']):near(r[k],t[j])
  for key,i in [('plus',2),('minus',3)]:
   click(key);near(get()['Bz'],cases[i]['B_z_N'])
  click('road')
  for d,r in zip([-30,0,30],results[-3:]):
   change(6,d);near(get()['Fx'],r['Fx']);near(get()['By'],r['By'])
  for i in range(5):
   p.select_option('[data-hsel=seat]',index=i)
   q=get()
   if i<=2:assert q['Ax']==q['Bx']==None
   else:near(q['Ax']+q['Bx'],q['sumAxial']);near(q['Bx' if i==3 else 'Ax'])
  for i,txt in enumerate(['先确定','T2.6.2','多螺栓']):
   p.select_option('[data-hsel=lock]',index=i)
   assert txt in p.inner_text('[data-view=retain]')
  for L,key in [(39.8,'干涉'),(39.99,'风险'),(40,'接触'),(40.01,'留隙')]:
   change(7,L);near(get()['minGap'],L-40);near(get()['maxGap'],L-39.8)
   assert key in p.inner_text('[data-view=fit]')
  for i in range(11):
   el=p.locator(f'[data-h="{i}"]')
   for key in ['Home','End']:
    el.press(key)
    near(ev('i=>hubState.v[i]',i),float(el.get_attribute('min' if key=='Home' else 'max')))
  click('reset');click('minus')
  p.select_option('[data-hsel=seat]',index=1)
  p.select_option('[data-hsel=lock]',index=1)
  ev("document.querySelectorAll('.hub42 details').forEach(x=>x.open=true)")
  for width in (320,360,390,768,980,981,1024,1440):
   p.set_viewport_size({'width':width,'height':870})
   for mode,accent in itertools.product(['light','dark'],['cinnabar','indigo']):
    ev('([a,b])=>{setTheme(a);setAccent(b)}',[mode,accent])
    assert ev("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.hub42 .klab,.h44table,.hub42 select')].every(el=>el.scrollWidth<=el.clientWidth+1)"),(width,mode,accent)
    assert ev("Array.from(document.querySelectorAll('.hub42 svg[viewBox] text')).every(el=>{const b=el.getBBox();return b.x>=0&&b.x+b.width<=400.5})")
    assert ev("Array.from(document.querySelectorAll('.hub42 a svg,.hub42 button svg')).every(el=>el.getBoundingClientRect().width<32)")
    if host.name!='index.html' and width in (320,1440) and (mode,accent) in [('light','cinnabar'),('dark','indigo')]:
     p.locator('.hub42').screenshot(path=w/f'hub-{width}-{mode}.png')
  for ref in ('#study/stack','#machining/m-06','#machining/m-07'):
   p.locator('.hub42 a[href="'+ref+'"]').click()
   p.wait_for_function('()=>!document.querySelector(".hub42")')
   assert len(p.inner_text('main'))>70
   p.go_back();p.wait_for_selector('.hub42')
   near(get()['Bz'],3532)
  assert not errors,errors
  print(host.name,'PASS',len(vals),'equilibria incl. 6 Dot 018, 3 steering; 11 controls, 5 seats, 3 locks, 4 gap states, 8 invalid files, v43 handoff and export, 4 themes x 8 widths, 3 links')
  p.close()
 browser.close()
