from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
root=Path(__file__).resolve().parents[1]
out=root/'work/v38'
def go(route):
    p.evaluate("r=>{history.replaceState(null,'','#'+r);render()}",route)
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),route
def snap(sel,name):
    if mode=='light' and accent=='cinnabar' and offline:
        p.set_viewport_size(dict(width=width,height=1550))
        p.locator(sel).first.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.locator(sel).first.screenshot(path=out/f'{name}-{width}.png')
        p.set_viewport_size(dict(width=width,height=840))
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    for offline in [True,False]:
        p=browser.new_page(offline=True,reduced_motion='reduce')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(4000)
        p.goto((root/('方程式工坊.html' if offline else 'site/index.html')).as_uri()+'#articles')
        assert not errors,errors
        rules=p.evaluate('s=>{const a=new CSSStyleSheet();a.replaceSync(s||document.querySelector(\u0022style\u0022).textContent);return [...a.cssRules].map(x=>x.selectorText||x.type)}',None if offline else (root/'site/app.css').read_text('utf8'))
        if offline:baseline=rules
        else:assert rules==baseline
        for width in (320,390,1440):
            p.set_viewport_size(dict(width=width,height=840))
            for mode in ['light','dark']:
                for accent in ['cinnabar','indigo']:
                    p.evaluate('([m,a])=>{setTheme(m);setAccent(a)}',[mode,accent])
                    if 'side' in sys.argv:
                        for key in ('tube','sections'):
                            go('study/'+key)
                            for limit in ('min','max'):
                                p.evaluate("""k=>{let [a,b]=document.querySelectorAll('.klab input');a.value=a[k];b.value=b[k];a.dispatchEvent(new Event('input',{bubbles:true}))}""",limit)
                                assert p.evaluate("""()=>{const [a,b]=document.querySelectorAll('.klab input'),[A,B]=document.querySelectorAll('.klab circle');return A.r.baseVal.value+82<166&&Math.abs(B.r.baseVal.value/1.55-(a.value-2*b.value))<.001}""")
                            snap('.klab','tube')
                        go('study/sections/design')
                        assert p.locator('.frame38 polyline').count()==59
                        snap('.frame38','frame')
                        snap('.bay38','bay')
                        assert p.locator('.sresults strong').all_text_contents()[:9]==['328.000','670.820','124.878','10997.096','0.658','3354.102','26.859','0.090','0.101'],p.locator('.sresults strong').all_text_contents()
                        p.locator('.answer38').fill('3354')
                        p.locator('[data-grade]').evaluate('b=>b.click()')
                        assert '相符' in p.inner_text('.hint38')
                        p.locator('.slope38').fill('29785.214')
                        assert '0.00%' in p.inner_text('.compare38')
                        def change(i,value):
                            p.locator('.sfields input').nth(i).evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))}",value)
                        p.locator('[data-challenge]').evaluate('e=>e.click()')
                        change(4,0)
                        assert '位移超目标' in p.inner_text('.state38')
                        assert '未提供' in p.inner_text('.compare38')
                        assert 'A 不足' in p.inner_text('.state38') and 'I 不足' in p.inner_text('.state38')
                        p.locator('[data-side-reset]').evaluate('e=>e.click()')
                        for i,x,word in [(4,-3000,'受压'),(4,0,'零载'),(1,261,'越界'),(1,262,'通过'),(1,317,'通过'),(1,318,'越界'),(1,300,'通过'),(5,90,'建议'),(5,91,'超限')]:
                            change(i,x)
                            assert word in p.inner_text('.state38'),p.inner_text('.state38')
                        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
                        if width==390 and mode=='dark' and accent=='indigo':
                            with p.expect_download() as download:p.locator('[data-record]').click()
                            assert '离地超限' in download.value.path().read_text('utf8')
                    if 'brake' in sys.argv:
                        go('watch/41')
                        assert p.locator('.brake38 details:first-of-type a').count()==18
                        assert p.locator('details.knotes a').count()==7
                        p.locator('.brakeSolve summary').click()
                        vals=p.locator('.klab strong')
                        printvals=vals.all_text_contents()
                        assert printvals[0]=='4116.00' and printvals[3]=='85.45' and printvals[-1]=='3.18',printvals
                        snap('.klab','brake')
                        gap=p.locator('.klab .gap43')
                        original_gap=gap.inner_text()
                        for el in p.locator('.klab input').all():
                            el.evaluate("e=>{e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}))}")
                            # A trial lever changes supply, never the inverse required ratio.
                            if '试选踏板比' in el.locator('xpath=ancestor::label[1]').inner_text():
                                assert vals.all_text_contents()==printvals
                                assert gap.inner_text()!=original_gap
                            else:
                                assert vals.all_text_contents()!=printvals
                            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
                            p.locator('[data-defaults]').evaluate('b=>b.click()')
                            assert vals.all_text_contents()==printvals and gap.inner_text()==original_gap
                        for i in (11,31):
                            go('watch/'+str(i))
                            assert p.locator('.knotes a').count()==8
                    if 'articles' in sys.argv:
                        go('articles')
                        assert p.locator('.article-card').count()==13
                        for i in range(13):
                            go('article/'+str(i))
                            p.locator('.knotes summary').first.evaluate('s=>s.click()')
                            assert p.locator('.knotes div').count()==8
                            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
                            if i==2:
                                assert '未通过' in p.locator('.knotes').inner_text()
                                snap('.knotes','review')
                        assert p.evaluate("!JSON.stringify(articles).includes('永远会') && articles[6].takeaways[0].body.includes('26.82')")
        for query,route in [('侧防撞直杆','study/sections/design'),('卡钳','watch/41')]:
            p.evaluate('q=>openSearch(q)',query)
            p.locator(f'.matches a[href="#{route}"]').first.click()
            p.wait_for_function('r=>location.hash==="#"+r',arg=route)
            p.wait_for_selector('.frame38' if route.startswith('study') else '.brake38')
        p.locator('[data-save="watch/41"]').first.click()
        p.reload()
        assert p.evaluate("saved.has('watch/41')")
        print('OK',offline,sys.argv[1:],len(rules))
        assert not errors,errors
        p.close()
    browser.close()

