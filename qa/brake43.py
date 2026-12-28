"""No measurements. Repeat the inverse and forward models by independent equilibrium checks."""
from pathlib import Path
import json,math,itertools
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
work=root/'work/v43'
old=root/'work/v38'
read=lambda p:json.loads(p.read_text('utf-8-sig'))
def close(a,b):
 assert math.isclose(a,b,rel_tol=1e-9,abs_tol=1e-7),(a,b)
def verify(params,x):
 a,p,r,mu,F,front,rear,g,bias=params
 z=280*9.8+425.31
 q=280*a
 # Moment about rear contact, back-calculate the tire forces under equal utilization.
 front_load=(280*9.8*.7004+q*.345)/1.53+425.31*p/100
 close(x['zf'],front_load)
 close(x['zr'],z-front_load)
 close(x['grip'],q/z)
 R=2*(97.7**2+97.7*r+r*r)/(3*(97.7+r))
 close(x['R'],R)
 total=0;minimum=[];force=0
 for i,(A,C,t) in enumerate([(front,1013,bias/100),(rear,506,1-bias/100)]):
  w=x['wheels'][i]
  expected=(front_load if i==0 else z-front_load)*q/z*.2032/2
  close(w['T'],expected)
  close(w['P']*.97*C,w['N'])
  close(w['N']*mu*2*R/1000,expected)
  close(w['push']*.95/A,w['P'])
  close(w['supply']*A/.95,F*g*t)
  close(w['drive'],F*g*t)
  close(w['torque'],2*C*.97*mu*R/1000*w['supply'])
  close(w['delta'],expected*(w['drive']/w['push']-1))
  minimum.append(g*expected/w['torque'])
  total+=w['push'];force+=2*w['T']/.2032
 close(force,q)
 close(total,x['total'])
 close(x['reserve'],F*g-total)
 close(x['ratio'],total/F)
 close(x['split'],100*x['wheels'][0]['push']/total)
 close(x['fixed'],max(minimum))
 assert x['fixed']+1e-9>=x['ratio']
cases=list(itertools.product(*[(4,16),(20,80),(55,90),(.25,.6),(300,900),(200,400),(200,400),(2,5),(30,85)]))
nom=[14.7,45.78,71.9,.42,700]
cases.extend(nom+[f,r,g,h] for f,r in [(285,285),(250,320)] for g in [3,3.5] for h in [60,70])
asr=read(old/'asr.json')
audit=read(old/'brake-audit.json')
assert len(asr)==352
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 for file in [root/'方程式工坊.html',root/'site/index.html']:
  p=b.new_page(offline=True,reduced_motion='reduce')
  p.set_default_timeout(5000)
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(file.as_uri()+'#watch/41/check')
  ev=p.evaluate
  assert ev("document.querySelector('.brakeSolve').open")
  cues=ev('brakeCues')
  prior=0
  for n,(s,e,i,j,title,note,frames) in enumerate(cues):
   assert i==prior+1 and s==asr[i-1][0] and e==asr[j-1][1]
   assert (title,note,frames)==(audit[n]['title'],audit[n]['note'],[v['t'] for v in audit[n]['frames']])
   assert p.locator('.brake38 details:first-of-type a').nth(n).get_attribute('href').endswith('?t='+str(math.floor(s)))
   prior=j
  assert prior==352 and len(cues)==18 and sum(len(c[-1])for c in cues)==51
  outputs=ev('a=>a.map(v=>solveBrake(...v))',cases)
  for params,x in zip(cases,outputs):verify(params,x)
  assert outputs[-5]['reserve']>0 and outputs[-5]['wheels'][1]['delta']<0
  for w in [320,360,390,768,980,981,1024,1440]:
   p.set_viewport_size(dict(width=w,height=850))
   for mode,accent in itertools.product(['light','dark'],['indigo','cinnabar']):
    ev('([m,a])=>{setTheme(m);setAccent(a)}',[mode,accent])
    assert ev("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.klab,.gap43,.b43')].every(e=>e.scrollWidth<=e.clientWidth+1)"),(w,mode,accent)
  controls=p.locator('.brakeSolve .klab input')
  assert controls.count()==9
  for el in controls.all():
   start=p.inner_text('.b43')
   el.press('Home')
   assert start!=p.inner_text('.b43')
   p.click('[data-defaults]')
  p.set_viewport_size({'width':390,'height':844})
  ev("()=>{const v=document.querySelectorAll('.brakeSolve input');v[7].value=3.5;v[8].value=70;v[8].dispatchEvent(new Event('input',{bubbles:true}));v[8].scrollIntoView({block:'center'})}")
  assert '后路不足' in p.inner_text('.kresults')
  p.screenshot(path=work/'brake-mobile.png')
  with p.expect_download() as d:p.click('[data-brake]')
  data=read(d.value.path())
  assert data['实测'] is None and len(data['待核'])==4 and data['结果']==outputs[-5]
  assert 'BV19BuC6BEHE' in data['来源']
  assert list(data['输入'].values())==cases[-5]
  assert not errors,errors
  if file.name!='index.html':
   (work/'制动复算示例-未实测.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),'utf8')
  print(file.name,'PASS 18 ASR spans, 51 frame refs,',len(cases),'cases, 4 themes x 8 widths, 9 controls, export')
  p.close()
 b.close()
