"""Report the largest translation between adjacent scrubber ticks for visual review.
Local group origins include pivot changes and deliberate mode swaps. No arbitrary
distance threshold is used as a collision or safety certificate.
"""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

out=Path('work/v36')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    t=b.new_page(reduced_motion='reduce',offline=True)
    t.goto(Path('方程式工坊.html').resolve().as_uri())
    t.evaluate("""()=>{
      const create=createCad3DViewer;
      createCad3DViewer=(el,opt)=>{
        const viewer=create(el,opt),orig=viewer.update;
        window.assembly36=opt.model;
        viewer.update=state=>{window.state36=state;orig(state)};
        return viewer;
      };
    }""")
    data={}
    for id in t.evaluate("instruments.map(i=>i.id)"):
        result=t.evaluate("""id=>{
          history.replaceState(null,'','#instruments/'+id);render();
          document.querySelector('[data-edm-view=process]')?.click();
          const r=document.querySelector('.edm-scrubber,.lesson-range');
          const prev=[],peak=[];
          for(let i=0;i<=200;i++){
            r.value=i/2;r.dispatchEvent(new Event('input'));
            assembly36.update(state36,0);
            assembly36.groups.forEach((g,j)=>{
              if(!g.visible){prev[j]=null;return}
              const m=g.matrix,pt=[m.m41,m.m42,m.m43];
              if(!Array.from(m.toFloat64Array()).every(Number.isFinite))throw Error(id+' '+i+' '+j);
              if(prev[j]){
                const d=Math.hypot(...pt.map((v,k)=>v-prev[j][k]));
                if(d>(peak[j]?.distance||0))peak[j]={group:j,part:g.part,percent:i/2,distance:d};
              }
              prev[j]=pt;
            });
          }
          return peak.filter(Boolean).sort((a,b)=>b.distance-a.distance);
        }""",id)
        data[id]=result
        print(id,round(result[0]['distance'],3),result[0]['percent'])
    (out/'travel.json').write_text(json.dumps(data,indent=2))
    b.close()
