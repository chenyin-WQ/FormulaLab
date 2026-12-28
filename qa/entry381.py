"""v38.1 onboarding, editorial order and pressure terminology, isolated offline profiles."""
from pathlib import Path
import zipfile
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
html=root/'方程式工坊.html'
assert html.stat().st_size<=4250000
with zipfile.ZipFile(root/'方程式工坊-静态网站.zip') as z:
    assert z.testzip() is None
    for f in ['app.js','index.html','app.css']:assert z.read(f)==(root/'site'/f).read_bytes()
order=[10,11,12,0,1,3,5,6,7]
blocked={'#article/2','#article/9'}
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    for target in [html,root/'site/index.html']:
        p=browser.new_page(offline=True,reduced_motion='reduce')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.set_default_timeout(3500)
        p.goto(target.as_uri()+'#home')
        assert not errors,errors
        def go(route):
            p.evaluate("r=>{history.replaceState(null,'','#'+r);render()}",route)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),route
        def links(selector):
            return p.locator(selector).evaluate_all('a=>a.map(x=>x.hash)')
        for width in (320,390,1440):
            p.set_viewport_size(dict(width=width,height=870))
            for mode in ('light','dark'):
                for accent in ('cinnabar','indigo'):
                    p.evaluate('([m,a])=>{setTheme(m);setAccent(a)}',[mode,accent])
                    go('home')
                    assert p.locator('.route-card').count()==3
                    paths=links('.route-card a,.resonance a')
                    assert not blocked.intersection(paths)
                    assert {'#study/sections/design','#study/brake','#study/circle','#series/testing/5','#onboarding'}<=set(paths)
                    go('onboarding')
                    assert not blocked.intersection(links('.rookie a'))
                    assert links('.rookie-links a')[6]=='#study/brake'
                    assert p.locator('.rookie-day input').count()==7
                    go('articles')
                    assert links('.article-card')==['#article/'+str(i) for i in order+[4,8,2,9]]
                    assert p.locator('.article-card').count()==13
                    for i in (2,9):
                        go('article/'+str(i))
                        assert '不作推荐' in p.inner_text('main')
        for i in range(13):
            go('article/'+str(i))
            nxt=order[(order.index(i)+1)%len(order)] if i in order else order[0]
            assert links('a.primary[href^="#article/"]')==['#article/'+str(nxt)],i
        go('articles')
        for sort in ['零基础优先','系统分类','推荐阅读顺序']:
            p.locator(f'[data-art-sort="{sort}"]').click()
            ids=[int(x.split('/')[1]) for x in links('.article-card')]
            if sort=='系统分类':
                ch=p.evaluate('ids=>ids.map(i=>articles[i].linkedChapter)',ids)
                assert ch==sorted(ch)
            else:assert ids[-2:]==[2,9]
        p.evaluate("openSearch('')")
        assert not blocked.intersection(links('.matches a'))
        p.keyboard.press('Escape')
        for route,sel in [('study/sections/design','.frame38'),('study/brake','.klab'),('study/circle','.klab'),('study/logger','.klab'),('series/testing/5','.series-studio')]:
            go('home')
            p.locator(f'.route-links a[href="#{route}"],.resonance a[href="#{route}"]').first.click()
            p.wait_for_selector(sel)
        p.evaluate("localStorage.fl_onboarding=JSON.stringify([true,false,true,false,false,false,false])")
        go('onboarding')
        assert p.locator('.rookie-day :checked').count()==2
        for box in p.locator('.rookie-day input').all():box.check()
        p.reload()
        assert p.locator('.rookie-day :checked').count()==7
        go('watch/41')
        assert '总夹紧力为单片法向力的两倍' in p.locator('.brakeSolve').text_content()
        assert abs(p.evaluate("solveBrake(14.7,700.4/15.3,71.9,.42,700).total")-2223.113156)<.001
        assert not errors,errors
        print(target.name,'PASS: 3 widths x 4 themes, entry paths, 13 direct/next, 7-day persistence and hydraulic check')
        p.close()
    browser.close()
