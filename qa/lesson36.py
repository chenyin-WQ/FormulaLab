"""Exercise v36 teaching controls in a full-motion offline browser."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

out=Path('work/v36')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    page=browser.new_page(viewport={'width':1366,'height':940},offline=True,reduced_motion='no-preference')
    page.set_default_timeout(8000)
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(Path('方程式工坊.html').resolve().as_uri())
    rows={}
    for name in page.evaluate('instruments.map(t=>t.id)'):
        page.evaluate("id=>{history.replaceState(null,'','#instruments/'+id);render()}",name)
        result=page.evaluate("""async ()=>{
          const click=selector=>document.querySelector(selector).click();
          const act=k=>click('[data-lesson='+k+']');
          const m=!!document.querySelector('.edm-scrubber');
          const bar=document.querySelector('.edm-scrubber,.lesson-range');
          const seek=v=>{bar.value=v;bar.dispatchEvent(new Event('input'))};
          const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
          const play=()=>m?click('[data-edm-nav=auto]'):act('play');
          const check=(ok,msg)=>{if(!ok) throw Error(location.hash+' '+msg)};
          if(m)click('[data-edm-view=process]');
          seek(-9);check(+bar.value===0,'min');
          seek(106);check(+bar.value===100,'max');
          act('good');check(document.querySelector('.lab-quiz').dataset.result==='good','correct');
          act('bad');check(+bar.value>0&&+bar.value<100,'review');
          act('reset');check(+bar.value===0,'reset');
          act('key');const key=bar.value;
          for(const d of ['2d','3d']){click('[data-il-view="'+d+'"]');check(bar.value===key,'switch')}
          act('focus');
          if(m)click('[data-edm-speed]');else act('slow');
          seek(20);
          play();
          for(let i=0; i<20 && +bar.value===20; i++)await sleep(100);
          play();
          const pause=bar.value;
          await sleep(250);
          check(+pause>20&&bar.value===pause,'pause');
          const gl=document.querySelector('.cad3d-canvas').getContext('webgl2');
          check(gl && !gl.getError(),'GL');
          click('[data-il-view="2d"]');
          await sleep(120);
          check(gl.isContextLost(),'release');
          return {key,pausedAt:pause,released:true};
        }""")
        print(name,result)
        rows[name]=result
        assert not errors,errors
    (out/'lessons.json').write_text(json.dumps(rows,indent=2))
    browser.close()
