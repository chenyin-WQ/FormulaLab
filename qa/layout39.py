"""Offline extension, actual entry links, independent examples and interaction."""
from pathlib import Path
import json,zipfile,math
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
lab=root/'layout.html'
main=root/'方程式工坊.html'
assert main.stat().st_size<=4850000
with zipfile.ZipFile(root/'方程式工坊-静态网站.zip') as z:
 assert z.testzip() is None
 assert z.read('layout.html')==lab.read_bytes().replace('方程式工坊.html'.encode(),b'index.html')==(root/'site/layout.html').read_bytes()
assert not any(k in lab.read_text('utf8').lower() for k in ['catpart','catproduct','users\\','file:///','<script src'])
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 c=b.new_context(offline=True)
 errors=[]
 c.on('page',lambda page:page.on('pageerror',lambda e:errors.append(str(e))))
 host=c.new_page()
 host.set_default_timeout(10000)
 for html in (main,root/'site/index.html'):
  for route in ('home','study','study/hoops','study/cockpit'):
   host.goto(html.as_uri()+'#'+route)
   host.wait_for_timeout(140)
   with host.expect_popup() as popup:host.locator('a[href="layout.html"]').first.click()
   p=popup.value
   p.wait_for_load_state()
   assert p.url==html.with_name('layout.html').as_uri() and p.locator('svg path').count()>=59,(route,errors,p.url)
   p.close()
 print('8 entries verified')
 p=c.new_page()
 p.set_default_timeout(5000)
 p.goto(lab.as_uri())
 ev=p.evaluate
 click=p.click
 def demo(i):click(f'[data-try="{i}"]')
 def go(i):click(f'nav [data-go="{i}"]')
 def state():return ev('solve()')
 def change(d):ev('(d)=>{Object.assign(q,d);draw()}',d)
 def close(a,b):assert math.isclose(a,b,abs_tol=1e-7),(a,b)
 for w in (320,390,1440):
  p.set_viewport_size({'width':w,'height':850})
  for theme in ('','blue','dark','dark blue'):
   p.select_option('#theme',theme)
   assert ev('document.body.className')==theme
   for n in range(9):
    go(n)
    assert ev('step')==n and ev('document.documentElement.scrollWidth<=innerWidth') and not errors,(n,w,errors)
    assert not ev('/NaN|undefined|Infinity/.test(document.querySelector("svg").innerHTML+document.body.innerText)')
    if w==1440 and not theme:p.locator('svg').screenshot(path=root/f'work/v39/{n}.png')
 print('108 stage/viewport/theme states')
 go(0)
 click('.next')
 close(state()['front']['gap'],14.576254481958216)
 demo(1)
 x=state()
 close(math.dist(x['H'],x['S']),490)
 close(math.dist(x['S'],x['P']),280)
 close(x['front']['gap'],56.163410191834714)
 close(x['rear']['gap'],113.33302546529865)
 click('.next')
 demo(0)
 assert state()['front']['gap']>50>state()['rear']['gap']
 demo(1)
 click('.next')
 demo(0)
 assert '4.14.4' in p.inner_text('#action')
 demo(1)
 assert '4.14.5' in p.inner_text('#action')
 demo(2)
 assert state()['checks'][2][1]
 click('.next')
 demo(0)
 close(state()['radius'],math.hypot(910,100))
 demo(1)
 close(min(state()['clear']),22.3)
 demo(2)
 close(min(state()['clear']),27.3)
 click('.next')
 demo(0)
 close(state()['side'],-10)
 demo(1)
 demo(2)
 close(state()['side'],2)
 click('.next')
 demo(0)
 assert '零余量' in p.inner_text('#action')
 demo(1)
 demo(2)
 close(state()['stop'],720)
 click('.next')
 demo(0)
 assert state()['mat']=='低于名义值'
 demo(1)
 assert state()['mat']=='精度边界'
 demo(3)
 assert state()['mat']=='用途待定'
 demo(2)
 click('.next')
 assert all(row[1] for row in state()['checks']),state()['checks']
 with p.expect_download() as down:click('#save')
 assert json.loads(down.value.path().read_text('utf8'))['inputs']==ev('q')
 click('#controls [data-go="4"]')
 p.press('#px','ArrowLeft')
 assert state()['stop']==721 and not state()['checks'][5][1]
 change(dict(depth=125,gap=550,slide=0,width=350,push=840))
 assert not any(r[1] for r in state()['checks'][4:6])
 change(dict(lean=10,drop=160,fd=50,px=-1015,wall=-1120,travel=80))
 assert all(r[1] for r in state()['checks'][2:4])
 for n in range(8):
  go(n)
  for slider in p.locator('input').all():
   slider.press('End')
   before=p.inner_html('svg')+p.inner_text('#stats')
   slider.press('Home')
   assert before!=p.inner_html('svg')+p.inner_text('#stats'),slider.get_attribute('id')
 assert not errors,errors
 print('interaction, boundaries, export PASS')
 b.close()

