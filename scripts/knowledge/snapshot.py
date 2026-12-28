from pathlib import Path
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
out=root/'work/v37'
out.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    t=b.new_page(offline=True)
    t.goto((root/'方程式工坊.html').as_uri())
    data=t.evaluate("()=>({articles,videos,videoExplainers,seriesWorkflows,stagesByVideo,tools,curatedSites,guides,toc,instruments,machiningGuides})")
    b.close()
for key,items in data.items():
    x=next(iter(items.values())) if isinstance(items,dict) else items[0]
    print(key,len(items),','.join(x) if isinstance(x,dict) else '')
(out/'snapshot.json').write_text(json.dumps(data,ensure_ascii=False),'utf8')
