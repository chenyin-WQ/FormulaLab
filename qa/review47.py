"""The signed IDs below are isolated UI test fixtures, never release records."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import copy,json
root=Path(__file__).resolve().parents[1]
w=root/'work/v47'
old=root/'work/v46'
def blob(d):
 return dict(name='record.json',mimeType='application/json',buffer=d if isinstance(d,bytes) else json.dumps(d,ensure_ascii=False).encode())
read=lambda p:json.loads(p.read_text('utf-8-sig'))
def dl(page,sel='#save'):
 with page.expect_download() as out:page.locator(sel).evaluate('b=>b.click()')
 return out.value.path().read_bytes()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='C:/Program Files/Google/Chrome/Application/chrome.exe')
 for base in [root,root/'site']:
  ctx=browser.new_context(offline=True,has_touch=True,reduced_motion='reduce')
  ctx.set_default_timeout(5000)
  errors=[]
  ctx.on('page',lambda t:t.on('pageerror',lambda e:errors.append(str(e))))
  page=ctx.new_page()
  home=base/('方程式工坊.html' if base==root else 'index.html')
  uri=(base/'review.html').as_uri()
  ev=page.evaluate
  sources={}
  for k in ['wheel','layout','handoff']:
   page.goto((base/(k+'.html')).as_uri())
   if k=='handoff':
    for name in ['wheel','layout']:
     page.set_input_files('#upload',blob(sources[name]));page.click('#apply')
   sources[k]=json.loads(dl(page))
   assert sources[k]==read(w/(k+'.json'))
   if k=='wheel':
    page.locator('#tr').evaluate("el=>{el.value=1150;el.dispatchEvent(new Event('input',{bubbles:true}))}")
    fixed=json.loads(dl(page));assert fixed['inputs']['tr']==1150
  for name,k in [('制动复算示例','brake'),('轮边后轮复算','hub'),('双叉臂前视核查','hard'),('选簧与轮载','roll')]:
   sources[k]=read(old/(name+'-未实测.json'))
  for link in [home.as_uri()+'#study',(base/'handoff.html').as_uri(),(base/'suspension.html').as_uri()]:
   page.goto(link)
   with page.expect_popup() as pop:page.locator('a[href="review.html"][target="_blank"]').first.click()
   other=pop.value;other.wait_for_selector('#topic');assert other.url==uri;other.close()
  page.goto(uri)
  assert '缺资料' in page.inner_text('#topic')
  page.focus('#demo');page.keyboard.press('Enter')
  assert page.is_visible('#stage') and not ev('Object.keys(project.files).length')
  page.focus('#apply');page.keyboard.press('Enter')
  assert '890' in page.inner_text('#alerts') and '1150' in page.inner_text('#alerts')
  assert '教学预检' in page.inner_text('#topic')
  def load(items,ok=True,apply=True):
   before=ev('JSON.stringify(project)')
   ev("document.querySelector('#notice').textContent=''")
   page.set_input_files('#files',[blob(v) for v in items])
   page.wait_for_function("()=>!busy && document.querySelector('#notice').textContent.length")
   assert before==ev('JSON.stringify(project)')
   assert page.is_visible('#stage')==ok,(page.inner_text('#notice'),str(items)[:65])
   if ok and apply:page.click('#apply')
  load([fixed])
  assert '轮距不同' not in page.inner_text('#alerts')
  assert '后轮距输入同为 1150 mm' in page.inner_text('#why') and '未解决' in page.inner_text('#why')
  load(list(sources.values()))
  warnings=page.inner_text('#alerts')
  for r in ['890','1150','1525','1530','17.97','硬点文件']:assert r in warnings,r
  assert '质量' not in warnings and '半径' not in warnings
  assert '制动版本与本轮文件不同' not in warnings
  assert len(ev('Object.keys(project.files)'))==7
  example=dl(page)
  if base==root:(w/'七份算例评审-无实测.json').write_bytes(example)
  exported=json.loads(example)
  assert all(not any(v.values()) for v in exported['project']['notes'])
  assert all(it['status']=='教学预检' for it in exported['summary']['items'])
  assert b'file:///' not in example and b'Users' not in example
  def tab(i):page.locator('nav button').nth(i).tap()
  tab(1);assert 'M19' in page.inner_text('#why')
  tab(2);assert '后轮目标' in page.inner_text('#why')
  tab(3);assert '310' in page.inner_text('#why')
  tab(0)
  for k,v in [('code','TEST-R1'),('owner','TEST-A'),('record','TEST-M1')]:page.fill('#'+k,v)
  page.click('#commit');assert '实测待核' in page.inner_text('#topic')
  page.fill('#reviewer','test-a');page.fill('#review','TEST-RV')
  page.click('#commit');assert '未记录' in page.inner_text('#msg')
  page.fill('#reviewer','TEST-B');page.click('#commit')
  assert '已核对记录' in page.inner_text('#topic') and '890' in page.inner_text('#alerts')
  page.fill('#record','TEST-M2');page.click('#commit');assert '未记录' in page.inner_text('#msg')
  page.click('#undo')
  saved=dl(page)
  page.reload();load([saved]);assert dl(page)==saved
  load([fixed],apply=False);assert '清除' in page.inner_text('#notice')
  page.click('#cancel');assert dl(page)==saved
  load([fixed]);assert '教学预检' in page.inner_text('#topic') and '快照' in page.inner_text('#alerts')
  load([saved])
  invalid=[b'null',b'{',b'[]',{},b'{"__proto__":{"attack":true}}',b'{"constructor":{}}',b'{"bad":1e9999}',b' '*262145,b' '*2097153,{'schema':'FormulaLab/99'}]
  for k,path,val in [
   ('wheel',['units'],'m'),('wheel',['inputs','tf'],None),('wheel',['result','gap'],999),
   ('layout',['inputs','id'],0),('handoff',['records'],{'M60':{}}),('handoff',['records'],{'M19':{'lot':'C:/fake'}}),
   ('handoff',['records'],{'M19':{'cert':'<img src=x onerror=alert(1)>'}}),
   ('brake',['实测'],True),('brake',['假设'],'300 kg'),('brake',['输入','试选踏板比'],3.51),
   ('hub',['制动','车轮'],'前'),('hub',['输入','向前 Y · N'],0),('hub',['结果','Ax'],0),
   ('hard',['当前','ratio'],.5),('hard',['静态','W'],[1,2]),('hard',['当前','H'],0),
   ('roll',['前轴硬点来源','z'],25),('roll',['输入','front','track'],1.2),
   ('roll',['对照输入','g'],-1),('roll',['结果','actualCase','M'],0),
   ('project',['summary','alerts'],[]),('project',['project','notes',0,'review'],'../../bad'),
   ('project',['project','code'],'<script>alert(1)</script>')]:
   d=copy.deepcopy(exported if k=='project' else sources[k]);q=d
   for item in path[:-1]:q=q[item]
   q[path[-1]]=val;invalid.append(d)
  for k,v in sources.items():
   d=copy.deepcopy(v);del d[next(iter(d))];invalid.append(d)
  for d in invalid:load([d],False)
  load([sources['wheel'],sources['wheel']],False)
  load([fixed,{}],False)
  assert dl(page)==saved and ev('({}).attack===undefined')
  for width in [320,360,390,768,980,981,1024,1440]:
   page.set_viewport_size({'width':width,'height':844})
   for mode in ['','blue','dark','dark blue']:
    page.select_option('#theme',value=mode)
    for i in range(4):
     ev("i=>document.querySelectorAll('nav button')[i].click()",i)
     assert ev('document.documentElement.scrollWidth<=innerWidth'),(width,mode,i)
    if base==root and width in (320,1440) and mode in ('','dark blue'):
     ev('scrollTo(0,0)');page.screenshot(path=w/f'view-{width}-{mode or "paper"}.png')
  assert not errors,errors
  print(base.name,'PASS 7 contracts, demo repair, 4 evidence states, archive restore, stale invalidation,',len(invalid)+2,'rejects, keyboard, touch, 4 themes x 8 widths x 4 groups')
  ctx.close()
 browser.close()


