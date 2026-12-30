"""Isolated, offline, synthetic QA records only. No user documents or profile."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,math,csv,io,zipfile,copy
root=Path(__file__).resolve().parents[1]
work=root/'work/v41'
main=root/'方程式工坊.html'
assert main.stat().st_size<=4850000
with zipfile.ZipFile(root/'方程式工坊-静态网站.zip') as z:
 assert z.testzip() is None
 for n in z.namelist():assert z.read(n)==(root/'site'/n).read_bytes()
assert (root/'handoff.html').read_text('utf8').replace('方程式工坊.html','index.html')==(root/'site/handoff.html').read_text('utf8')
def download(p,selector='#save'):
 with p.expect_download() as d:p.click(selector)
 return d.value.path().read_bytes()
def popup(p,selector):
 with p.expect_popup() as tab:p.locator(selector).first.click()
 result=tab.value
 result.wait_for_load_state()
 return result
def upload(p,d,accept=True):
 buf=json.dumps(d,ensure_ascii=False).encode() if not isinstance(d,bytes) else d
 p.set_input_files('#upload',dict(name='mock.json',mimeType='application/json',buffer=buf))
 p.wait_for_function("!document.querySelector('#load').disabled && document.querySelector('#notice').textContent.length>0")
 assert p.is_visible('#apply')==accept,p.inner_text('#notice')
 if accept:p.click('#apply')
def go(n):p.click(f'nav [data-go="{n}"]')
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 c=b.new_context(offline=True)
 c.set_default_timeout(10000)
 errors=[];external=[]
 c.on('page',lambda tab:tab.on('pageerror',lambda e:errors.append(str(e))))
 c.on('request',lambda req:external.append(req.url) if req.url.startswith('http') else None)
 for m in (main,root/'site/index.html'):
  host=c.new_page()
  host.goto(m.as_uri()+'#study/sections')
  direct=popup(host,'a[href="handoff.html"]')
  assert direct.url==m.with_name('handoff.html').as_uri()
  direct.close()
  host.goto(m.as_uri()+'#study/hoops')
  layout=popup(host,'a[href="layout.html"]')
  layout.click('nav [data-go="7"]')
  layout.click('[data-try="2"]')
  layout.click('.next')
  first=json.loads(download(layout))
  wheel=popup(layout,'#wheelLab')
  wheel.click('nav [data-go="3"]')
  wheel.click('[data-try="5"]')
  wheel.click('.next')
  second=json.loads(download(wheel))
  p=popup(wheel,'#handoff')
  upload(p,first);upload(p,second)
  assert p.evaluate('selected===18 && state.layout.t===1.8 && state.wheel.rail===365')
  assert '减少 50' in p.inner_text('#legend') and not errors,errors
  for n in range(6):
   go(n)
   for a in p.locator('#related a').all():
    target=popup(p,'#related a[href="'+a.get_attribute('href')+'"]')
    assert target.url.startswith(m.as_uri()+'#') and len(target.inner_text('main'))>60,(target.url,target.inner_text('body')[:100])
    target.close()
  print(m.name,'3-stage imports, direct and 9 return links PASS')
  for tab in (host,layout,wheel):tab.close()
  if m==main:p.close()
 ev=p.evaluate
 for width in (320,390,1440):
  p.set_viewport_size(dict(width=width,height=850))
  for theme in ('','blue','dark','dark blue'):
   p.select_option('#theme',theme)
   for n in range(6):
    go(n)
    assert ev('document.documentElement.scrollWidth<=innerWidth') and ev('step')==n and ev('document.body.className')==theme,(width,theme,n)
    assert not ev('/NaN|undefined|Infinity/.test(document.body.innerText+document.querySelector("svg").innerHTML)'),n
    if width==1440 and not theme:p.locator('svg').screenshot(path=work/f'{n}.png')
 print('72 viewport/theme/step states PASS')
 go(1)
 for key,count in [('unknown',6),('thin',4),('na',1),('all',59)]:
  p.select_option('#filter',key)
  assert p.locator('#member option').count()==count,key
 assert '30.271' in p.inner_text('#summary')
 for i,L,C in [(0,1427.94,540),(22,2417.08,600)]:
  p.select_option('#member',str(i))
  assert str(L) in p.text_content('svg') and str(C) in p.text_content('svg')
  p.locator('svg').screenshot(path=work/f'rod{i}.png')
 assert ev("""()=>rows.every(([l,c],i)=>{
 const p=frameLines[i].map(k=>framePoints[k]);
 const d=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]))/100;
 return Math.abs(l-p.slice(1).reduce((s,b,j)=>s+d(p[j],b),0))<.7 && Math.abs(c-d(p[0],p.at(-1)))<.03
 })""")
 p.select_option('#member','18')
 p.fill('#D','25.4');p.fill('#t','20')
 assert p.is_disabled('#save')
 p.fill('#t','1.8');p.fill('#cert','=SUM(A1)')
 assert p.is_disabled('#save')
 p.fill('#cert','TEST-41')
 assert not p.is_disabled('#save') and ev('current().t')==1.8
 go(2)
 for k in ('host','phase','angle'):
  p.press('#'+k,'Home');g=p.inner_html('svg');p.press('#'+k,'End')
  assert g!=p.inner_html('svg')
 for a in [35,45,60,90]:
  for phi in [0,37,90,180,270]:
   s=ev(f'(()=>{{demo.angle={a};demo.host=30;return saddle(rad({phi}))}})()')
   y,z=12.7*math.cos(math.radians(phi)),12.7*math.sin(math.radians(phi))
   assert abs(math.hypot(s*math.sin(math.radians(a))-y*math.cos(math.radians(a)),z)-15)<1e-7
 go(3)
 for k,v in zip(['E','Y','U','WY','WU'],[190,325,380,160,290]):p.fill('#'+k,str(v))
 assert ev('basis(current())')==[190,305,365,160,290]
 go(4)
 p.select_option('#route','替代钢管物测')
 p.fill('#base','1');p.fill('#alt','2')
 assert '每类至少两件' in p.inner_text('#status')
 p.fill('#base','2')
 go(0)
 data=json.loads(download(p))
 assert data['records']['M19']['cert']=='TEST-41'
 raw=download(p,'#csv').decode('utf-8-sig')
 parsed=list(csv.reader(io.StringIO(raw)))
 assert len(parsed)==60 and parsed[19][0]=='M19' and 'TEST-41' in parsed[19] and parsed[1][10]==''
 p.reload();upload(p,data)
 assert json.loads(download(p))==data
 print('filters, geometry, partial record, min properties, H count, JSON/CSV PASS')
 bad=[{},b'{"schema":',b' '*262145,dict(data,selected=59),dict(data,extra=1),dict(first,inputs=dict(first['inputs'],D=999)),dict(second,inputs=dict(second['inputs'],a=50,lock=15)),dict(first,result={})]
 for r in [dict(cert='C:/users/data'),dict(cert='=2+2'),dict(cert='<img>'),dict(cert='@x'),dict(cert='a\nb'),dict(D='25'),dict(D=25,t=15),dict(Y=350,U=300),dict(base=1.5),{'__proto__':{}}]:
  bad.append(dict(data,records={'M01':r}))
 for d in bad:
  upload(p,d,False)
  assert ev('state.records.M19.cert')=='TEST-41'
 assert json.loads(download(p))==data
 print(len(bad),'invalid imports rejected, no mutation')
 assert not errors and not external,(errors,external)
 b.close()

