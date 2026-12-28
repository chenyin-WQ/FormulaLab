"""Overlay verified routes without mutating the Wave 1 inventory."""
import json
from collections import Counter
from playwright.sync_api import sync_playwright
from review import ROOT,OUT,write
grid=json.loads((OUT/'coverage.json').read_text('utf8'))
topics=list(grid)
assign={'cockpit':3,'hoops':2,'sections':2,'tube':5,'target':4,'brace':4,'load':5,'fea':19,'rig':4,'mass':4,'ride':7,'steer':8,'brake':9,'circle':6}
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    page=browser.new_page(offline=True)
    page.goto((ROOT/'方程式工坊.html').as_uri()+'#study')
    lessons=page.evaluate("""()=>[...studyProblems.map(p=>({...p,kind:'问题'})),...practice.map(([id,area,title,aliases,route,label,value,min,max,step,unit,solve,math,example,test])=>({id,area,title,aliases,route,math,example,test,kind:'单变量练习'}))]""")
    for row in lessons:
        key=row['id']
        row['routeId']='study/'+key
        row['area']=row.get('area') or topics[assign[key]-1]
        row['status']='有教学算例，未实车验证'
        assert page.locator(f'.kgrid a[href="#study/{key}"]').count()==1
        for dim in ['数学计算','参数选择']+(['理论原理','常见错误'] if key in assign else []):
            cell=grid[row['area']][dim]
            cell['ids']=list(dict.fromkeys([row['routeId'],*cell['ids']]))
            if cell['status']!='已覆盖':cell['status']='部分覆盖'
    assert set(r['area'] for r in lessons)==set(topics)
    archive=page.evaluate("Object.entries(studyArchive).map(([bv,c])=>[videos.find(v=>v.bv===bv).id,c.length])")
    for i,n in archive:
        page.evaluate("i=>{history.replaceState(null,'','#watch/'+i);render()}",i)
        links=page.locator('.knotes a').evaluate_all('els=>els.map(el=>el.href)')
        assert len(links)==n and all('?p=' in x and '&t=' in x for x in links)
    browser.close()
for cols in grid.values():
    for cell in cols.values():cell['ids']=list(dict.fromkeys(cell['ids']))
write(OUT/'coverage-final.json',grid)
write(OUT/'lessons.json',lessons)
md=['# 专业覆盖与练习入口','','按学习目标标记。部分覆盖表示存在相关资料或局部练习，待核验表示只有线索。提供验证步骤不计作已完成实测。原版关键词索引保留在 coverage.json。','',
'|专业|'+'|'.join(next(iter(grid.values())))+'|','|'+'---|'*12]
for area,cols in grid.items():md.append('|'+area+'|'+'|'.join(c['status'] for c in cols.values())+'|')
md+=['','## 离线学习入口','']
for row in lessons:md.append(f"- {row['area']} · [{row['title']}](../../方程式工坊.html#{row['routeId']})")
(OUT/'coverage-final.md').write_text('\n'.join(md)+'\n','utf8')
print(Counter(c['status'] for area in grid.values() for c in area.values()),len(lessons),archive)
