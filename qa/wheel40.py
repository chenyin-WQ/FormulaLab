from pathlib import Path
from playwright.sync_api import sync_playwright
import zipfile,json,math
root=Path(__file__).resolve().parents[1]
work=root/'work/v40'
main=root/'方程式工坊.html'
lab=root/'wheel.html'
assert main.stat().st_size<=4850000
with zipfile.ZipFile(root/'方程式工坊-静态网站.zip') as z:
 assert z.testzip() is None
 for name in z.namelist():assert (root/'site'/name).read_bytes()==z.read(name)
 for name in ['wheel.html','layout.html']:assert (root/name).read_bytes().replace('方程式工坊.html'.encode(),b'index.html')==z.read(name)
assert not any(k in lab.read_text('utf8').lower() for k in ['catpart','catproduct','users\\','file:///','<script src'])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 c=b.new_context(offline=True)
 errors=[]
 c.on('page',lambda page:page.on('pageerror',lambda e:errors.append(str(e))))
 p=c.new_page()
 p.set_default_timeout(10000)
 for file in [main,root/'site/index.html']:
  for route in ['study/steer','study/hoops']:
   p.goto(file.as_uri()+'#'+route)
   if route.endswith('hoops'):
    with p.expect_popup() as tab:p.locator('a[href="layout.html"]').first.click()
    h=tab.value
    h.click('nav [data-go="8"]')
   else:h=p
   with h.expect_popup() as tab:h.locator('a[href="wheel.html"][target="_blank"]').first.click()
   w=tab.value
   w.wait_for_load_state()
   assert w.url==file.with_name('wheel.html').as_uri() and w.locator('svg rect').count()>=10,(w.url,errors)
   w.close()
   if h!=p:h.close()
 print('Both offline and static: steer, hoops → layout review → wheel PASS')
 p.goto(lab.as_uri())
 ev=p.evaluate
 def step(n):p.click(f'nav [data-go="{n}"]')
 def demo(i):p.click(f'[data-try="{i}"]')
 def x():return ev('solve()')
 for width in [320,390,1440]:
  p.set_viewport_size(dict(width=width,height=850))
  for theme in ['','dark','blue','dark blue']:
   p.select_option('#theme',theme)
   for i in range(5):
    step(i)
    assert ev('step')==i and ev('document.body.className')==theme
    assert ev('document.documentElement.scrollWidth<=innerWidth') and not errors,(width,i,errors)
    assert ev('! /NaN|undefined|Infinity/.test(document.body.innerText+document.querySelector("svg").innerHTML)')
    if not theme and width==1440:p.locator('svg').screenshot(path=work/f'{i}.png')
 print('60 states PASS')
 step(0)
 assert x()['margin']==-10
 demo(1)
 assert x()['margin']==0
 demo(2)
 assert not x()['checks'][0][1]
 demo(3)
 p.click('.next')
 assert x()['shift']==400 and x()['difference']==800
 p.click('#play')
 p.wait_for_function('q.tr>900')
 p.click('#play')
 demo(1)
 assert x()['shift']==300 and x()['outside']==1300
 p.click('.next')
 p.click('#play')
 p.wait_for_function('progress>.18')
 p.click('#play')
 assert ev('frame')==0 and 32<x()['inner']<33
 p.click('.next')
 assert x()['gap']==110
 demo(1)
 assert round(x()['gap'],2)==10.90
 demo(2)
 assert round(x()['gap'],2)==-11.23 and x()['current']=='投影重叠'
 p.locator('svg').screenshot(path=work/'overlap.png')
 demo(3)
 assert x()['current']=='分离' and x()['checks'][4][1]
 demo(4)
 demo(6)
 assert not x()['checks'][3][1] and x()['checks'][4][1] and ev('q.a')==30
 demo(2)
 demo(7)
 assert x()['current']=='分离' and not x()['checks'][4][1]
 demo(8)
 assert x()['current']=='投影重叠'
 p.locator('svg').screenshot(path=work/'midlock.png')
 demo(9)
 demo(5)
 assert all(a[1] for a in x()['checks'])
 p.click('#play')
 p.wait_for_function('q.a>25 && q.a<38')
 p.wait_for_function('q.a<0',timeout=5500)
 p.click('.next')
 assert not ev('frame')
 with p.expect_download() as d:p.click('#save')
 report=json.loads(d.value.path().read_text('utf8'))
 assert report['inputs']==ev('q') and len(report['pending'])==5 and all(a[1] for a in report['result']['checks'])
 p.click('#controls [data-go="3"]')
 for n in range(4):
  step(n)
  for slider in p.locator('input').all():
   slider.press('Home')
   start=p.inner_html('svg')+p.inner_text('#stats')
   slider.press('End')
   assert start!=p.inner_html('svg')+p.inner_text('#stats'),slider.get_attribute('id')
   assert not errors,errors
 print('Animated controls, boundaries, full exercise and export PASS')
 p=b.new_page(is_mobile=True,has_touch=True,viewport=dict(width=320,height=640),offline=True)
 p.goto(lab.as_uri())
 p.tap('nav [data-go="3"]')
 p.tap('[data-try="2"]')
 e=p.locator('#rail')
 e.evaluate("e=>e.scrollIntoView({block:'center'})")
 rect=e.bounding_box()
 before=p.inner_text('#compact')
 client=p.context.new_cdp_session(p)
 for typ,u in [('touchStart',.36),('touchMove',.42),('touchMove',.55),('touchEnd',None)]:
  client.send('Input.dispatchTouchEvent',dict(type=typ,touchPoints=[] if u is None else [dict(x=rect['x']+u*rect['width'],y=rect['y']+rect['height']/2)]))
 p.wait_for_timeout(100)
 assert before!=p.inner_text('#compact')
 area=p.locator('.model').bounding_box()
 assert 0<=area['y'] and area['y']+area['height']<rect['y']
 p.screenshot(path=work/'mobile.png')
 print('Touch 320 PASS')
 b.close()

