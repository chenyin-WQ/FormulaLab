"""Offline motion and frame review. Run from FormulaLab, optionally supply ids."""
from pathlib import Path
import json,sys
from PIL import Image,ImageDraw
from playwright.sync_api import sync_playwright

out=Path('work/v36')
out.mkdir(exist_ok=True,parents=True)
shots={
 'press-brake':[.28,.35,.42,.68,.96,.55],
 'surface-grinder':[.42,.54,.692,.705,.96,.42],
 'band-saw':[.38,.49,.615,.71,.99,.10],
 'lathe':[.13,.35,.41,.79,.98,.135],
 'cnc-mill':[.25,.32,.41,.94,.99,.405],
 'drill-press':[.27,.35,.42,.66,.98,.295],
 'tig-welder':[.26,.42,.48,.80,.96,.435],
 'wire-edm':[.22,.3,.48,.94,.99,.6]}
audit="""({id,keys})=>{
 const tool=instruments.find(t=>t.id===id);
 const contacts={
  'press-brake':[.42,.68,.74,.82,.88], 'surface-grinder':[.36,.52,.58,.68,.69205,.713,.725,.91,.96],
  'band-saw':[.36,.45,.48,.61,.615,.65,.73,.825,.85,.88,.98],
  lathe:[.08,.16,.305,.36,.45,.515,.565,.67,.742,.771,.849,.875,.905,.95],
  'cnc-mill':[.39,.409,.425,.49,.509,.695,.785,.84,.903,.916,.94,.955,.97,.985],
  'drill-press':[.19,.307,.412,.424,.54,.582,.633,.676,.789,.925],
  'tig-welder':[.24,.295,.408,.48,.515,.585,.62,.86,.955,.96],
  'wire-edm':[.185,.215,.437,.46,.78,.81,.85,.93,.948,.952],
  cmm:[.12,.39,.42,.54,.71,.74,.96],'height-gauge':[.42,.55,.8],'go-nogo':[.12,.46,.52,.86]
 };
 keys=keys.concat(contacts[id]||[]);
 const stops=[...new Set([...keys,...(tool.breaks||[0,.25,.5,.75]),...(tool.previews||[]),...Array.from({length:21},(_,i)=>i/20)])].sort((a,b)=>a-b);
 const check=(ok,msg)=>{if(!ok)throw Error(id+' '+msg)};
 const trace=new Map(),g=tracked.groups;
 const deg=m=>Math.atan2(m.b,m.a)*180/Math.PI;
 const svg=cls=>document.querySelector('.instrument-sheet .'+cls);
 const mx=cls=>svg(cls).transform.baseVal.consolidate()?.matrix || new DOMMatrix(svg(cls).style.transform||'none');
 let maxError=0;
 for(const p of stops.concat([...stops].reverse())){
   seek36(p);
   const s=sample36;
   const near=(v,w,eps=.0001)=>check(Math.abs(v-w)<=eps,p+': '+v+' vs '+w);
   const capture=time=>{
     tracked.update(s,time);
     return JSON.stringify(g.map(o=>{
       let a=Array.from(o.matrix.toFloat64Array());
       check(a.every(Number.isFinite),p+' invalid');
       return [o.visible,a,o.items.map(i=>i.fraction)];
     }));
   };
   let sig=capture(0);
   check(sig===capture(2),p+' unstable pause');
   if(trace.has(p))check(trace.get(p)===sig,p+' reverse mismatch');
   trace.set(p,sig);
   if(id==='press-brake'){
     const [l,r]=g.slice(8,10).map(o=>o.matrix);
     const beta=p<.42?0:p<.68?46*(p-.42)/.26:p<.74?46:p<.82?46-(p-.74)/.08:45;
     near(Math.atan2(l.m23,l.m22)*180/Math.PI,beta,.1);
     near(l.m23,-r.m23); near(l.m42,r.m42);
     near(deg(mx('wingL')),beta,.1);near(deg(mx('wingR')),-beta,.1);
     const error=Math.abs(+svg('readout').textContent.match(/内角 ([.0-9]+)/)[1]-(180-2*beta));
     check(error<=.5,p+' reading'); maxError=Math.max(error,maxError);
     if(p>=.42&&p<=.74)near(34.5+g[2].matrix.m42,l.m42+.35/l.m22,.001);
   }
   if(id==='surface-grinder'){
     const x=g[1].matrix.m41,w=g.find(o=>o.part===3&&o.items.length===9);
     near(x,g[2].matrix.m41);near(x,g[7].matrix.m41);near(mx('table').e,x*7,.001);
     if(p<.5)near(x,0);
     if(g.find(o=>o.part===5 && o.items.length===24).visible){near(w.matrix.m42-7,36.8);check(Math.abs(x)<6&&p>=.68&&p<.725,'spark');}
   }
   if(id==='band-saw'){
     const m=g[3].matrix;near(m.e,-28);near(m.f,28);
     near(deg(m),-deg(mx('bow')),.1);
     if(p===0||p===1)near(deg(m),20);
     if(p===.61)near(34*m.b-m.a-3.175,3.5,.001);
     const material=g[12].items[0].fraction;
     if(p<.61)near(material,1);
     if(p>=.85)near(material,0);
     const q=DOMMatrix.fromMatrix(mx('bow')).transformPoint({x:256,y:228});near(q.x,256,.001);near(q.y,228,.001);
     if(p<.85) near(g[7].matrix.m43,0);
   }
   if(id==='lathe'){
     near(g[1].matrix.e,-26);near(g[1].matrix.f,37);
     near(mx('saddle').e,5*(g[8].matrix.e-16),.001);
   }
   if(id==='cnc-mill'){
     near(g[2].matrix.e,g[5].matrix.e);near(g[2].matrix.m43,g[5].matrix.m43);
     near(mx('xy').e,6*g[2].matrix.e,.001);
   }
   if(id==='drill-press'){
     near(g[1].matrix.e,0);near(g[1].matrix.m43,10);
     near(g[6].matrix.f,38);near(mx('quill').f,3*(49-g[1].matrix.f-(p>=.86?1:0)),.001);
   }
   if(id==='tig-welder'){
     near(g[3].matrix.e,g[6].matrix.e);near(g[3].matrix.f,g[6].matrix.f);
     if(g[6].visible)check(g[5].visible && p>=.48&&p<.86,'gas');
   }
   if(id==='wire-edm')near(g[2].matrix.m43,g[3].matrix.m43);
   if(id==='caliper'){near(g[1].matrix.e,s.v);near(mx('match').e,14*(Math.round(s.v*50)%50));near(mx('jaw').e,s.v*4.8,.001)}
   if(id==='micrometer'){near(g[1].matrix.e,s.v-(s.pressure?.02:0));near(mx('spindle').e,g[1].matrix.e*5.8,.001)}
   if(id==='height-gauge')near(mx('slider').f,-6*g[2].matrix.f,.001);
   if(id==='bore-gauge'){near(deg(g[1].matrix),s.v);near(deg(mx('rock')),s.v,.001)}
   if(id==='dial-indicator'||id==='bore-gauge'){
     const ticks=id==='dial-indicator'?98+Math.round(1.5*(1-Math.cos(s.v*Math.PI/180))):Math.round(4201/Math.cos(s.v*Math.PI/180))-4200;
     const a=ticks*Math.PI/50;
     near(mx('needle').a,Math.cos(a),.001);
     near(g[4].matrix.a,Math.cos((id==='bore-gauge'?s.v*Math.PI/180:0)-a),.001);
   }
   if(id==='dial-indicator')near(g[1].matrix.m11,Math.cos(s.v*Math.PI/180));
   if(id==='cmm'){near(g[1].matrix.m43,g[3].matrix.m43-7);near(g[2].matrix.e,g[3].matrix.e)}
   if(id==='go-nogo')for(let j=0;j<2;j++)near((mx('plug-'+j).e-7)/187,(g[j*4].matrix.e+19)/18,.001);
 }
 return {samples:stops.length,groups:g.length,maxError};
}"""
def sheet(files,path,n,w=275,h=163):
 im=Image.new('RGB',(n*w,((len(files)+n-1)//n)*(h+19)),'#222933')
 for i,file in enumerate(files):
  pic=Image.open(file).convert('RGB');pic.thumbnail((w-2,h))
  x=i%n*w;y=i//n*(h+19)
  im.paste(pic,(x+(w-pic.width)//2,y))
  ImageDraw.Draw(im).text((x+4,y+h),file.stem,fill='white')
 im.save(path)
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
 page=browser.new_page(viewport={'width':1320,'height':940},reduced_motion='reduce',offline=True)
 page.set_default_timeout(6000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(Path('方程式工坊.html').resolve().as_uri())
 page.evaluate("""()=>{
 const orig=createCad3DViewer;
 createCad3DViewer=(el,o)=>{
  window.tracked=o.model;
  const v=orig(el,o), update=v.update;
  v.update=s=>{window.sample36=s;update(s)};
  return v;
 };
 window.seek36=p=>{
  const r=document.querySelector('.edm-scrubber,.lesson-range');
  r.step='any';r.value=p*100;r.dispatchEvent(new Event('input',{bubbles:true}));
 };
 }""")
 ids=sys.argv[1:] or page.evaluate('instruments.map(t=>t.id)')
 results={}
 for id in ids:
  folder=out/id;folder.mkdir(exist_ok=True)
  keys=shots.get(id,[.22,.35,.7,.8,1,.85])
  if id=='dial-indicator':keys=[.12,.2,.28,.5,1,.5]
  if id=='cmm':keys=[.12,.25,.42,.82,1,.9]
  if id=='height-gauge':keys=[.22,.4,.8,.9,1,.85]
  if id=='go-nogo':keys=[.12,.22,.46,.86,1,.9]
  page.set_viewport_size({'width':1320,'height':940})
  page.evaluate("id=>{history.replaceState(null,'','#instruments/'+id);render()}",id)
  def snap(name):
   file=folder/(name+'.png')
   view=page.locator('.cad3d-viewport')
   view.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
   view.screenshot(path=file)
   return file
  files=[snap('01_full')]
  if id in shots:page.click('[data-edm-view=process]')
  results[id]=page.evaluate(audit,dict(id=id,keys=keys))
  page.evaluate('seek36',1)
  assert page.is_visible('.lab-quiz'),id
  page.evaluate('''()=>document.querySelector('[data-lesson=bad]').click()''')
  assert page.evaluate('()=>!!sample36.fault'),id
  page.evaluate('''()=>{for(const k of ['2d','3d'])document.querySelector('[data-il-view="'+k+'"]').click()}''')
  assert page.evaluate('()=>!!sample36.fault'),id
  page.evaluate("()=>document.querySelector('[data-lesson=reset]').click()")
  assert not page.is_visible('.lab-quiz'),id
  for i,(name,p) in enumerate(zip(['part','start','contact','work','result','fault','mobile'],keys+[keys[3]]),2):
   if i==8:
    page.evaluate("()=>document.querySelector('[data-edm-fault=\"0\"], [data-lesson=normal]')?.click()")
    page.set_viewport_size({'width':390,'height':844})
   page.evaluate('seek36',p)
   if i==7:page.click('[data-edm-fault="1"],[data-lesson=fault]')
   files.append(snap(f'{i:02}_{name}'))
  assert page.evaluate("document.documentElement.scrollWidth<=390"),id
  sheet(files,folder/'sheet.png',4)
  page.set_viewport_size({'width':1320,'height':940})
  frames=[]
  for j in range(9):
   p=keys[1]+(keys[4]-keys[1])*j/8
   page.evaluate('seek36',p)
   frames.append(snap('t%04d'%round(p*1000)))
  sheet(frames,folder/'motion.png',3)
  assert not errors,errors[:2]
  print(id,results[id],flush=True)
  (folder/'checks.json').write_text(json.dumps(results[id],indent=2))
  totals={p.parent.name:json.loads(p.read_text()) for p in out.glob('*/checks.json')}
  (out/'motion.json').write_text(json.dumps(totals,indent=2))
 browser.close()
