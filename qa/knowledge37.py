"""Run offline against both outputs. No writes to a real browser profile."""
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
expected=dict(cockpit=[890.45,167.59],hoops=[55.92,5.92],sections=[0,0,-1691.8,-28.49],tube=[124.88,10997.10,785.51,.980],target=[20,320],brace=[1000,7200],load=[60,-20,2],fea=[1.46],rig=[600,.5,1200],mass=[63.33,5.56,-40],ride=[8,38.4,4.03],steer=[19.98,15.95,4.04],brake=[450,1921.5,1021.5],circle=[10,3000,0])
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    for path in [root/'方程式工坊.html',root/'site/index.html']:
        page=browser.new_page(offline=True,reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_default_timeout(3000)
        page.goto(path.as_uri()+'#study')
        print(path.name,errors,page.title())
        ids=page.evaluate("[...studyProblems.map(p=>p.id),...practice.map(x=>x[0])]")
        assert page.evaluate("practice.every(x=>searchIndex.some(r=>r[0]===x[4]))"),page.evaluate("practice.filter(x=>!searchIndex.some(r=>r[0]===x[4])).map(x=>x[4])")
        assert page.evaluate("studyProblems.every(p=>p.articles.every(i=>articles[i])&&(!p.chapter||toc.some(x=>x[0]===p.chapter.split('/')[1]))&&(!p.stage||seriesWorkflows[p.stage.split('/')[0]].stages[p.stage.split('/')[1]-1]))"),page.evaluate("studyProblems.map(p=>[p.id,p.chapter,toc.some(x=>x[0]===p.chapter.split('/')[1])])")
        def go(route):
            page.evaluate("r=>{history.replaceState(null,'','#'+r);render()}",route)
        expected.update(dict(zip(page.evaluate('practice.map(x=>x[0])'),[[v,0] for v in (24.53,86.71,192,1.98,15.71,3.6,5,7.68,.25,3,.48,100,9)])))
        for width in (360,1366):
            page.set_viewport_size(dict(width=width,height=850))
            for mode in ['light','dark']:
                for accent in ['cinnabar','indigo']:
                    page.evaluate('([m,a])=>{setTheme(m);setAccent(a)}',[mode,accent])
                    for id in ['',*ids,'clip-1','clip-2','clip-3']:
                        go('study/'+id)
                        assert page.locator('.kstudy').count() and page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(id,width,errors)
                        if id not in ids:continue
                        values=page.locator('.kresults strong')
                        before=values.all_text_contents()
                        if id in expected:assert list(map(float,before))==expected[id],(id,before)
                        for el in page.locator('.klab input').all():
                            for bound in ['min','max']:
                                el.evaluate("(e,k)=>{e.value=e[k];e.dispatchEvent(new Event('input',{bubbles:true}))}",bound)
                                assert page.evaluate("! /NaN|Infinity|undefined/.test(document.querySelector('.klab').innerHTML)")
                            if id=='rig':assert '不可算' in values.all_text_contents()
                            page.locator('[data-defaults]').evaluate('b=>b.click()')
                            assert before==values.all_text_contents()
            go('study/hoops')
            page.locator('.klab').screenshot(path=root/f'work/v37/check-{width}.png')
        page.locator('[data-save="study/hoops"]').click()
        page.reload()
        assert page.evaluate("saved.has('study/hoops')")
        for term,id in [('主环高度怎么确定','hoops'),('main hoop','hoops'),('扭刚','target'),('FEA','fea')]:
            page.evaluate('q=>openSearch(q)',term)
            assert page.locator(f'.matches a[href="#study/{id}"]').count(),term
            page.keyboard.press('Escape')
        go('article/5')
        assert page.locator('.kentry a[href="#study/hoops"]').count()
        print('old archive links',page.evaluate("Object.keys(studyArchive).map(k=>videos.find(v=>v.bv===k)?.id)"))
        assert not errors,errors
        print(len(ids),'lessons OK')
        page.close()
    browser.close()
