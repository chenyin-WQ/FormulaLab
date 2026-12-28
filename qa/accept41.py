"""Synthetic QA fixtures, run offline. No record or profile is shared."""
from pathlib import Path
import json,hashlib
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
w=root/'work/v41'
review=json.loads((root/'content/knowledge/editorial.json').read_text('utf8'))['art-10']
assert review['guideSha256']==hashlib.sha256((w/'guide.md').read_bytes()).hexdigest()
assert all(key in (w/'guide.md').read_text('utf8') for key in ['rookie','electrical-core','electrical-junior','vehicle-dynamics','operations'])
cards=json.loads((root/'content/video-notes/legacy-cards.json').read_text('utf8'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 for host in (root/'方程式工坊.html',root/'site/index.html'):
  p=b.new_page(offline=True)
  p.set_default_timeout(3500)
  p.goto(host.as_uri()+'#article/9')
  assert p.get_attribute('#ref-2 a','href')==review['references']['guide']
  assert '权限' in p.inner_text('main') and '待核验' in p.inner_text('main')
  for key,segments in cards.items():
   assert p.evaluate('k=>studyArchive[k]',key)==segments
   assert p.evaluate("k=>renderEvidence(videos.find(v=>v.bv===k))",key).find('历史分段留档' if key=='BV19BuC6BEHE' else '待逐段核验')>=0
  print(host.name,'article 10 exact guide + ungraded, archive evidence 8/7/8 PASS')
  p.close()
 p=b.new_page(offline=True,has_touch=True,is_mobile=True,viewport=dict(width=320,height=660))
 p.set_default_timeout(3500)
 p.goto((root/'handoff.html').as_uri())
 def step(i):p.tap(f'nav [data-go="{i}"]')
 def fill(k,v):p.fill('#'+k,str(v))
 def status():return p.evaluate('rating(selected,current()).status')
 step(1)
 assert status()=='教学'
 fill('D',25.4)
 assert status()=='待实测'
 fill('t',2.4)
 for k in ('lot','cert','measure'):fill(k,'QA-ONLY')
 step(2)
 for k in ('drawing','datum','endA','endB','fit','fixture','point'):fill(k,'QA-ONLY')
 for k,v in [('cut',1300),('target',400),('tol',.2),('actual',400.21)]:fill(k,v)
 assert status()=='需复核'
 fill('actual',399.8)
 assert status()=='待实测'
 fill('actual',400.2)
 assert status()=='待实测'
 e=p.locator('#angle')
 e.evaluate("e=>e.scrollIntoView({block:'center'})")
 rect=e.bounding_box()
 prev=p.inner_html('svg')
 p.touchscreen.tap(rect['x']+rect['width']*.85,rect['y']+rect['height']/2)
 p.wait_for_timeout(100)
 assert p.inner_html('svg')!=prev
 assert p.locator('.model').bounding_box()['y']>=0
 p.screenshot(path=w/'phone.png')
 step(3)
 for k,v in [('E',195),('Y',300),('U',350),('WY',175),('WU',280),('weld','QA-ONLY'),('process','QA-ONLY')]:fill(k,v)
 step(4)
 p.select_option('#route','基准钢管')
 step(5)
 fill('ses','QA-ONLY');fill('model','QA-ONLY')
 assert status()=='资料齐全'
 step(2);fill('actual',400.201)
 assert status()=='需复核'
 p.select_option('#member','22')
 assert p.input_value('#actual')==''
 p.select_option('#member','0')
 assert p.input_value('#actual')=='400.201'
 print('Synthetic fixture: four states, symmetric tolerance endpoints, record separation, touch PASS')
 b.close()
