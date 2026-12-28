"""Offline acceptance, same query and task path for both outputs."""
from pathlib import Path
import json,csv,io,math,zipfile,sys
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
work=root/'work/v42'
main=root/'方程式工坊.html'
assert main.stat().st_size<=4250000
idx=json.loads((root/'work/v37/index.json').read_text('utf8'))
bv=[a['id'] for a in idx if a['type']=='视频']
assert len(idx)==len(set(a['id'] for a in idx))==454 and len(set(bv))==131
def pop(p,selector):
 with p.expect_popup() as d:p.locator(selector).first.click()
 t=d.value;t.wait_for_load_state();return t
def down(t,sel='#save'):
 with t.expect_download() as d:t.click(sel)
 return d.value.path().read_bytes()
def pick(t,n):t.click(f'nav [data-go="{n}"]')
def demo(t,n):t.click(f'[data-try="{n}"]')
def upload(t,buf):
 t.set_input_files('#upload',dict(name='report.json',mimeType='application/json',buffer=buf))
 t.click('#apply')
def widthOK(p):
 return p.evaluate('document.documentElement.scrollWidth<=innerWidth')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 for host in (main,root/'site/index.html'):
  c=b.new_context(offline=True,reduced_motion='reduce')
  c.set_default_timeout(4000)
  errors=[]
  c.on('page',lambda p:p.on('pageerror',lambda e:errors.append(str(e))))
  p=c.new_page()
  ev=p.evaluate
  p.goto(host.as_uri())
  p.click('.studio-sub a')
  p.wait_for_selector('.learn42')
  assert ev('[...studyProblems,...practice].length')==27
  def go(r):ev("s=>{history.replaceState(null,'','#'+s);render()}",r)
  for width in (320,360,390,768,980,981,1024,1440):
   p.set_viewport_size(dict(width=width,height=860))
   for mode in ['light','dark']:
    for accent in ['cinnabar','indigo']:
     ev('([m,a])=>{setTheme(m);setAccent(a)}',[mode,accent])
     for r in ['study','series/braking/4/check']:
      go(r)
      assert widthOK(p),(host.name,width,r)
      if width==320 and mode=='light' and accent=='cinnabar' and host==main:
       p.locator('.learn42' if r=='study' else '.hub42').screenshot(path=work/('mobile-'+r.split('/')[0]+'.png'))
  go('study')
  links=p.locator('.learn42 a').evaluate_all("els=>els.map(a=>a.getAttribute('href'))")
  assert len(links)==15
  for a in links:
   if a.startswith('#'):
    go(a[1:])
    assert not p.locator('.studio-hero').count() and len(p.inner_text('main'))>70,a
    if a.endswith('check'):
     el='.hub42' if 'series' in a else '.brakeSolve summary'
     assert p.locator(el).count() and p.locator(el).bounding_box()['y']<860,a
  go('series/braking/4/check')
  assert ev('progressFor(seriesWorkflows.braking).checks.length')==0
  r=p.locator('.hub42 input[data-h]')
  for j in (0,1):
   for k in ('Home','End'):
    before=p.inner_html('.hub42 [data-view=load] svg');r.nth(j).press(k)
    B,E=map(float,[r.nth(i).input_value() for i in (0,1)])
    v=1000*E/B
    assert p.inner_html('.hub42 [data-view=load] svg')!=before and f'B {1000+v:.0f} N' in p.text_content('.hub42 [data-view=load] svg')
    assert math.isclose((1000+v)*B,1000*(B+E))
  print(host.name,'2 screens x 8 widths x 4 themes, 15 links, hub PASS')
  go('study')
  result=ev("""codes=>{openSearch('');const e=document.querySelector('#finder input');
  const m=codes.map(k=>{e.value=k;e.dispatchEvent(new Event('input'));return [k,document.querySelector('.matches a')?.getAttribute('href'),document.querySelector('.matches em')?.textContent]});
  document.querySelector('#finder').close();return m}""",bv+['#01','#02','#03','我要设计车架','选管','转向/轮胎','我要做制动','轮边轴承','图2.7','T4.6.7','T 3.3.3','R915','T2.6.1','鱼嘴','踏板力'])
  hits={k:(v,t) for k,v,t in result}
  assert all(hits[k][0] for k in bv)
  assert [hits[k][1] for k in ['#01','#02','#03']]==['待逐段核验','L2 片段','待逐段核验'],[hits[k] for k in ['#01','#02','#03']]
  assert [v for k,v,t in result[-12:]]==['layout.html','layout.html#7','wheel.html#2','#watch/41','#series/braking/4','layout.html#1','handoff.html#4','wheel.html#3','layout.html#4','wheel.html','handoff.html#2','#watch/41'],result[-12:]
  for url in ev('nodes42.map(a=>a[0])'):
   filename,_,n=url.partition('#')
   t=c.new_page()
   t.goto(host.with_name(filename).as_uri()+('#'+n if n else ''))
   assert t.evaluate('step')==int(n or 0),url
   assert '#page=' in t.locator('#rulePage').get_attribute('href')
   if filename!='handoff.html':assert t.evaluate("document.querySelector('#studyReturn').href").startswith(host.as_uri()+'#study')
   t.close()
  for j,s in enumerate(ev('brakeCues.map(c=>c[4])')):
   ev("q=>openSearch('#02 '+q)",s)
   locator=p.locator('.matches a[href="#watch/41/c'+str(j)+'"]')
   assert locator.count()==1,(s,j)
   locator.click()
   p.wait_for_selector(f'.brake38 details[open] p:nth-of-type({j+1}).highlight')
   assert s in p.inner_text('.brake38 p.highlight')
  print('18 brake cue searches and in-page matches PASS')
  print('131 BV lookups, 3 grades, 12 intents, all rule anchors PASS')
  p.evaluate("openSearch('选管')")
  selected=pop(p,'.matches a')
  assert selected.evaluate('step')==7
  back=pop(selected,'#studyReturn')
  assert back.url==host.as_uri()+'#study/sections'
  back.close();selected.close();p.keyboard.press('Escape')
  go('study')
  layout=pop(p,'.learn42 a[href="layout.html"]')
  pick(layout,1);demo(layout,1)
  pick(layout,5);demo(layout,1);demo(layout,2)
  pick(layout,6);demo(layout,1);demo(layout,2)
  pick(layout,8)
  wheel=pop(layout,'#wheelLab')
  demo(wheel,1);pick(wheel,3);demo(wheel,2)
  assert wheel.evaluate('solve().current')=='投影重叠'
  demo(wheel,5);pick(wheel,4)
  second=down(wheel)
  pick(layout,7);demo(layout,2);pick(layout,8)
  first=down(layout)
  for buf in [first,second]:assert all(x[1] for x in json.loads(buf)['result']['checks'])
  hand=pop(wheel,'#handoff')
  upload(hand,first);upload(hand,second)
  assert hand.evaluate('selected===18 && state.layout.t===1.8 && state.wheel.rail===365')
  pick(hand,5)
  assert hand.evaluate('Object.keys(state.records).length===0')
  resume=down(hand)
  parsed=list(csv.reader(io.StringIO(down(hand,'#csv').decode('utf-8-sig'))))
  assert len(parsed)==60 and parsed[19][0]=='M19' and all(not v for v in parsed[19][10:-2])
  hand.reload();upload(hand,resume)
  assert hand.evaluate('selected===18 && !current().cert')
  assert not errors,errors
  print('home → study → layout → wheel → M19 reselection → handoff, CSV/JSON and blank evidence PASS')
  c.close()
 b.close()


