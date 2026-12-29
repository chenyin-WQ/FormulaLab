"""Chrome acceptance tests for the offline bundle and portable site."""
import argparse
import base64
import hashlib
import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v35_regression"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
BOOK = Path.home() / "Desktop/大学生方程式赛车设计.pdf"
HTML = ROOT / "方程式工坊.html"


def check_package():
    for name,digest in {
        "videos/videos.js":"517941de4fe3aed3543770c776c1356bd8f46bd00c909ea033a59bd84d096d8f",
        "articles/articles.js":"86f56bb35ba0812a24ed59c15048d2158c647ea6a00059dede8b859d886b6153",
        "book-toc/toc.js":"f067b66ab20e211c53f55cd4dd1f71851bc74d1e03d248087f5163d1ebb938b6"
    }.items():
        assert hashlib.sha256((ROOT/"content"/name).read_bytes()).hexdigest()==digest,name
    backup = ROOT / "backup_gpt_v1"
    tree = hashlib.sha256()
    for path in sorted(backup.rglob("*")):
        if path.is_file():
            tree.update(path.relative_to(backup).as_posix().encode() + bytes(1))
            tree.update(hashlib.sha256(path.read_bytes()).digest())
    assert tree.hexdigest() == "cf0cb7681452b9ad9d5363e483af91a1911b9b124dbf69f540dd882041fd08fe"
    assert hashlib.sha256((ROOT/"calculators/core/tools.js").read_bytes()).hexdigest() == (
        "973a13c34433a7ac284422c7dd0eb63788ccb07b73b850842d98c2c5d7df6a58")
    assert len(list((ROOT / "assets").rglob("*.webp"))) == 34
    payload = HTML.read_text("utf8")
    for bv in ("BV19HGczgEMX", "BV19am6YFE8Q"):
        assert bv not in payload and bv not in (ROOT/"site/app.js").read_text("utf8")
    assert BOOK.is_file() and BOOK.as_uri() in payload
    assert HTML.stat().st_size <= 4_850_000 and payload.count("data:image/webp;base64,") == 34
    assert len(list((ROOT/"site").glob("*.webp"))) == 34
    assert not re.search(r"\bfetch\s*\(|^\s*(?:import|export)\s",payload,re.M)
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert set(archive.namelist()) == {f.name for f in (ROOT / "site").iterdir()}
        for name in archive.namelist():
            assert archive.read(name) == (ROOT / "site" / name).read_bytes()


def check_data(page):
    audit = json.loads((ROOT / "scripts/video-curator/raw_candidates.json").read_text("utf8"))
    videos, arts = page.evaluate("[videos,articles]")
    assert len(videos)==38 and len(arts)==14
    assert [sum(v["tier"].startswith(t) for v in videos) for t in "SAB"]==[12,17,9]
    assert len({v["bv"] for v in videos}) == len({v["id"] for v in videos}) == len(videos)
    assert sorted(a["order"] for a in arts) == list(range(1,len(arts)+1))
    assert all(a["reason"] and 0 < a["score"] <= 100 for a in arts)
    assert page.evaluate("toc.length===186 && guides.length===10 && tools.length===9")
    assert page.evaluate("videos.every(v=>refSection(v.sectionId) && parseInt(v.sectionId)===v.chapter)")
    assert page.evaluate("articles.slice(10).every(a=>a.linkedPages.every(([id,n,p])=>refSection(id)[2]===p))")
    scores = [v["qualityScore"] for v in videos]
    assert scores == sorted(scores, reverse=True)
    counts = [0]*10
    for rank,v in enumerate(videos,1):
        assert re.fullmatch("BV[0-9A-Za-z]{10}",v["bv"]) and v["verified"] is True
        log = audit["views"][v["bv"]]
        d = log["data"]
        assert log["code"] == 0 and log["http"] == 200 and v["verifiedDate"] == log["time"][:10]
        assert (v.get("userPick") or d["desc"].strip(" -\r\n")) and d["title"] == v["title"] and d["owner"]["name"] == v["uploader"]
        assert d["duration"] == v["durationSec"] and v["editorNote"] and v["tags"]
        assert not v["watchFrom"] or v["watchFrom"] in d["desc"]
        for key,field in zip(["views","likes","favorites","coins"],["view","like","favorite","coin"]):
            assert v[key] == d["stat"][field]
        assert abs(v["favRate"]-v["favorites"]/max(1,v["views"])) < 1e-7
        score = v["qualityScore"]
        parts = v["scoreBreakdown"]
        limits = dict(density=40, beginner=25, practice=20, community=15)
        assert parts.keys()==limits.keys() and all(0 <= parts[k] <= limit for k,limit in limits.items())
        assert sum(parts.values()) == score and v["tier"] == ("S级·必看" if score>=84 else "A级·推荐" if score>=72 else "B级·拓展")
        counts[v["chapter"]-1] += 1
        assert v["overallRank"] == rank and v["chapterRank"] == counts[v["chapter"]-1]
    assert counts==[3,9,2,3,4,3,4,4,3,3]
    print("Videos", len(videos), counts, "Articles",len(arts))
    return videos, arts, counts


def contrast(fg,bg):
    def luminance(color):
        rgb = [int(x)/255 for x in re.findall(r"\d+",color)]
        assert len(rgb)==3,color
        return sum(weight*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)
                   for weight,v in zip((.2126,.7152,.0722),rgb))
    low,high=sorted([luminance(fg),luminance(bg)])
    return (high+.05)/(low+.05)


def check_palette(page,go):
    theme = page.evaluate("[document.documentElement.dataset.theme,document.documentElement.dataset.accent]")
    go("home")
    pairs = page.locator(".prep-dashboard :is(h2,strong,b,small)").evaluate_all(
        "els=>els.map(t=>[getComputedStyle(t).color,getComputedStyle(document.body).backgroundColor])")
    assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,pairs)
    for i in range(13):
        go(f"article/{i}")
        check_sheet(page, ".av-sheet")
        pairs = page.locator(".av-sheet text").evaluate_all("""els=>els.map(t=>{
            const path=t.closest('[data-av-mode]')?.querySelector('path');
            return [getComputedStyle(t).fill,path ? getComputedStyle(path).fill : getComputedStyle($('.av-sheet')).backgroundColor];
        })""")
        assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,i,pairs)
    def check_instrument_colors(key):
        # 步骤切换会在下一帧重建标注。等这一帧完成，再同步取节点和颜色，避免读到已脱离文档的旧标注。
        pairs = page.evaluate("""async ()=>{
            await new Promise(requestAnimationFrame);
            const nodes=document.querySelectorAll('.instrument-lab :is(text,button,a,small,dt,dd,b,strong,span,p)');
            return Array.from(nodes,e=>{
                if(e.matches('text')) return [getComputedStyle(e).fill,getComputedStyle(e.ownerSVGElement).backgroundColor];
                let bg=e;
                while(getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)') bg=bg.parentElement;
                return [getComputedStyle(e).color,getComputedStyle(bg).backgroundColor];
            });
        }""")
        assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,key,[p for p in pairs if contrast(*p)<4.5])
    for key in page.evaluate('instruments.map(t=>t.id)'):
        go('instruments/'+key)
        page.wait_for_selector('.cad3d-labels span')
        check_instrument_colors(key)
        page.click('[data-explode]')
        check_instrument_colors(key+' exploded')
    go('instruments/wire-edm')
    page.click('[data-il-view="2d"]')
    for i in (3,6):
        page.click(f'button[data-edm-part="{i}"]')
        check_sheet(page,'.instrument-sheet')
        check_instrument_colors('DK7735 drawing '+str(i))
    page.click('[data-il-view="3d"]')
    for selector in ['[data-edm-view=process]','[data-edm-step="1"]','[data-edm-step="2"]',
                     '[data-edm-step="3"]','[data-edm-fault="1"]','[data-edm-step="4"]','[data-edm-step="5"]']:
        page.locator(selector).evaluate('b=>b.click()')
        page.wait_for_selector('.cad3d-labels span')
        check_instrument_colors(selector)
    page.click('[data-edm-speed]')
    page.click('[data-edm-follow]')
    check_instrument_colors('timeline slow, manual camera')
    for machine,step in [('cnc-mill',2),('lathe',0),('drill-press',1),('tig-welder',2)]:
        go('instruments/'+machine)
        page.click('[data-edm-view=process]')
        page.click(f'[data-edm-step="{step}"]')
        check_instrument_colors(machine+' process')
        page.click('[data-edm-fault="1"]')
        check_instrument_colors(machine+' fault')
        page.click('[data-il-view="2d"]')
        check_instrument_colors(machine+' diagram')
    ratios=[]
    for route,selector in [("home",".mini-badge:not(.soft),.bulletin-meta strong"),("chapter/2",".btn-pill.solid"),
                           ("article/2",".primary"),("videos",".bpill.accent")]:
        go(route)
        styles=page.locator(selector).evaluate_all("els=>els.map(e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor])")
        assert styles and all(fg=="rgb(255, 255, 255)" for fg,bg in styles),styles
        ratios.extend(contrast(fg,bg) for fg,bg in styles)
        assert page.evaluate("""[...document.querySelectorAll('.studio-bg,.car,.collage-cell,.bulletin-image')].every(el=>
            !getComputedStyle(el).filter.includes('invert'))""")
    assert min(ratios)>=4.5 and len(set(ratios))==1,(theme,ratios)
    text=page.evaluate("""() => ['.total-score','.rank-stamp','[data-act="clear-video"]'].map(sel=>{
        const el=document.querySelector(sel);
        return [getComputedStyle(el).color,getComputedStyle(el.closest('.video-card')||document.body).backgroundColor];
    })""")
    lowest=min(contrast(*pair) for pair in text)
    assert lowest>=4.5,(theme,text)
    go("quiz")
    page.click('[data-choice="0"]')
    pairs = page.locator(".quiz :is(h1,h2,h3,p,small,button,b,select,a,.quiz-meta,.quiz-legend,.quiz-key)").evaluate_all("""els=>els.map(el=>{
        let bg=el;
        while (getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)') bg=bg.parentElement;
        return [getComputedStyle(el).color,getComputedStyle(bg).backgroundColor];
    })""")
    assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,pairs)
    page.evaluate("localStorage.removeItem('fl_judge_quiz')")
    go("onboarding")
    pairs = page.locator(".rookie-day :is(strong, small, p, b, a, label), .rookie output").evaluate_all(
        "els=>els.map(el=>[getComputedStyle(el).color,getComputedStyle(document.body).backgroundColor])")
    assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,pairs)
    for i in range(8):
        go(f"calc/{i}")
        check_sheet(page, "svg[data-calc-visual]")
        pairs = page.locator("[data-calc-visual] text").evaluate_all("""els=>els.map(t=>
            [getComputedStyle(t).fill,getComputedStyle(t.ownerSVGElement).backgroundColor])""")
        assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,i,pairs)
    go("series/chassis/7")
    pairs = page.evaluate("""() => [
        ...$$('.ex-cards b').map(e=>[getComputedStyle(e).color,getComputedStyle(e.parentElement).backgroundColor]),
        ...$$('.workflow-svg text').map(e=>[getComputedStyle(e).fill,getComputedStyle($('.workflow-svg')).backgroundColor]),
        ...$$('.stage-submodes [aria-pressed=true]').map(e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor])
    ]""")
    assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,pairs)
    page.click("[data-present]")
    pairs = page.locator(".series-present :is(.series-keys,kbd,.ex-controls button:visible)").evaluate_all(
        """els=>els.map(e=>[getComputedStyle(e).color,getComputedStyle(e.matches('small') ?
            e.closest('dialog') : e).backgroundColor])""")
    assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,pairs)
    page.keyboard.press("Escape")
    page.wait_for_selector(".series-studio > .series-player")
    for route in ("series/machining/3","series/testing/2"):
        go(route)
        fit = page.evaluate("""$$('.workflow-svg text').map(e=>
            [getComputedStyle(e).fill,getComputedStyle($('.workflow-svg')).backgroundColor])""")
        assert min(contrast(*pair) for pair in fit)>=4.5,(theme,fit)
    go("series/aero/5")
    aero = page.evaluate("""$$('.workflow-svg text').map(e=>
        [getComputedStyle(e).fill,getComputedStyle($('.workflow-svg')).backgroundColor])""")
    assert min(contrast(*pair) for pair in aero)>=4.5,(theme,aero)
    for route in ("series","watch/41","watch/43","machining/m-06"):
        go(route)
        pairs = page.evaluate("""() => {
          const card = $('.coupling-map,.watch-mini-diagram');
          const paper = getComputedStyle(card).backgroundColor;
          const grid = getComputedStyle(card.querySelector('svg')).backgroundColor;
          return [
            ...$$('.frame-sheet text').map(t=>[getComputedStyle(t).fill,
              t.closest('[data-couple-node]') ? getComputedStyle(t.parentNode.querySelector('rect')).fill : grid]),
            ...card.querySelectorAll('small,.ex-note,b,.coupling-panel p,.mini-summary p,.mach-overview p'),
            ...card.querySelectorAll('a,button[aria-pressed=true]')
          ].map(el=>Array.isArray(el) ? el : [getComputedStyle(el).color,
            el.matches('a,button:not(.sheet-toggle)') ? getComputedStyle(el).backgroundColor : paper]);
        }""")
        assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,route,pairs)
    go("library")
    for gate in range(1,7):
        page.click(f'[data-scrut-gate="{gate}"]')
        check_sheet(page, ".scrut-svg")
        labels = page.locator(".scrut-svg text").evaluate_all("""els=>els.map(t=>
            [getComputedStyle(t).fill,getComputedStyle($('.scrut-figure')).backgroundColor])""")
        assert labels and min(contrast(*pair) for pair in labels)>=4.5,(theme,gate,labels)
    page.click('[data-scrut-gate="2"]')
    pairs = page.evaluate("""() => {
      const paper=getComputedStyle($('.scrut-sim')).backgroundColor;
      const grid=getComputedStyle($('.scrut-figure')).backgroundColor;
      return [
        ...$$('.scrut-svg text').map(t=>[getComputedStyle(t).fill,grid]),
        ...$$('.scrut-notes b,.scrut-ref,.scrut-head strong,.scrut-gates button').map(t=>[getComputedStyle(t).color,paper]),
        ...$$('.scrut-modes [aria-pressed=true],.scrut-actions button').map(t=>[getComputedStyle(t).color,getComputedStyle(t).backgroundColor])
      ];
    }""")
    assert pairs and min(contrast(*pair) for pair in pairs)>=4.5,(theme,pairs)
    go("import")
    button = page.locator("[data-analyze]").evaluate("e=>[getComputedStyle(e).color,getComputedStyle(e).backgroundColor]")
    assert contrast(*button)>=4.5,(theme,button)
    go("videos")
    print(*theme,f"white on accent {min(ratios):.2f}, accent text {lowest:.2f}")


def check_ink_wash(page, go):
    go("home")
    assert page.locator("#inkBackdrop").evaluate("""svg=>{
        const s=getComputedStyle(svg), fog=getComputedStyle(svg.querySelector('.mist'));
        return s.pointerEvents==='none' && s.zIndex==='0' && s.position==='fixed' &&
            document.documentElement.dataset.motion==='reduced' &&
            (fog.animationName==='none' || fog.animationPlayState==='paused') &&
            Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth;
    }""")
    assert page.locator(".resonance").evaluate("""el=>{
        const titles=el.querySelectorAll('h3');
        return el.scrollWidth<=el.clientWidth && getComputedStyle(el,'::before').content.includes('工') &&
            titles.length===3 && [...titles].every(h=>{
                const a=h.getBoundingClientRect(),b=h.querySelector('svg').getBoundingClientRect();
                return Math.abs(a.top+a.bottom-b.top-b.bottom)<2 && getComputedStyle(h).whiteSpace==='nowrap';
            });
    }""")


def check_motion(page, go):
    def active(n):
        assert page.inner_text(".bulletin-page") == f"{n:02} / 05"
        assert page.locator(f'.bulletins [data-slide="{n-1}"][aria-current=true]').count() == 2
        assert page.locator(".bulletin-slide:not([inert]) .bulletin-mark").inner_text() == marks[n-1]

    def mode(value):
        page.wait_for_selector(f'html[data-motion="{value}"]')
        assert page.locator(f'[data-set-motion="{value}"]').get_attribute("aria-pressed") == "true"

    def canvas():
        return page.locator("#windTunnelCanvas").evaluate("c=>c.toDataURL().slice(-8000)")

    marks = ["939.2", "FSEC", "#33", "v1.1", "927.61"]
    assert page.locator(".bulletin-slide").count() == 5
    assert page.locator(".bulletin-mark").all_text_contents() == marks
    assert page.locator(".bulletin-slide a").evaluate_all("els=>els.map(a=>a.hostname)") == [
        "www.formulastudent.cn", "www.formulastudent.cn", "www.formulastudent.de",
        "www.formulastudent.cn", "www.sae-china.org"]
    assert page.locator("#windTunnelCanvas").evaluate("""c=>c.width>0 && c.height>0 &&
        c.width<=2*c.clientWidth && c.height<=2*c.clientHeight &&
        c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x>0)""")
    mode("reduced")
    assert page.is_disabled('[data-set-motion="full"]')
    frame = canvas()
    page.wait_for_timeout(120)
    assert frame == canvas()
    page.evaluate("setAccent('indigo')")
    assert canvas() != frame
    page.evaluate("setAccent('cinnabar')")
    active(1)
    page.click(".bulletin-next")
    active(2)
    page.click('.bulletin-index [data-slide="3"]')
    active(4)
    page.click('.bulletin-caption [data-act="notice"]')
    assert page.is_visible("#noticeModal[open]")
    page.keyboard.press("Escape")
    page.click(".bulletin-prev")
    active(3)
    page.keyboard.press("ArrowRight")
    active(4)
    page.click('.bulletin-dots [data-slide="0"]')
    page.keyboard.press("ArrowLeft")
    active(5)
    page.click(".bulletin-next")
    active(1)
    page.click(".bulletin-all")
    assert page.is_visible("#noticeModal[open]")
    page.keyboard.press("Escape")

    page.emulate_media(reduced_motion="no-preference")
    mode("full")
    assert page.locator("#inkBackdrop .mist").evaluate("e=>getComputedStyle(e).animationDuration==='38s'")
    for value in ["reduced","full"]:
        page.click(f'[data-set-motion="{value}"]')
        mode(value)
        page.reload()
        mode(value)
    page.mouse.move(1,1)
    page.evaluate("scrollTo({top:0,behavior:'instant'})")
    go("home")
    page.wait_for_function("document.querySelector('.studio-stats [data-count]').textContent==='10'")
    assert page.locator("[data-count]").all_text_contents() == ["10","186","14","38","12"]
    frame = canvas()
    fps = page.evaluate("""async () => {
        const start = await new Promise(requestAnimationFrame);
        let end;
        for(let i=0; i<90; i++) end=await new Promise(requestAnimationFrame);
        return 90000/(end-start);
    }""")
    print(f"Hero rAF sample, 90 intervals at 1440px: {fps:.1f} fps")
    assert round(fps,1)>=60.0,fps
    page.mouse.move(1120,180)
    page.wait_for_timeout(130)
    assert canvas() != frame
    assert page.locator(".studio-bg").evaluate("el=>parseFloat(el.style.translate)<0")
    page.evaluate("""() => {
        Object.defineProperty(document, 'hidden', {value:true, configurable:true});
        document.dispatchEvent(new Event('visibilitychange'));
    }""")
    frame = canvas()
    page.wait_for_timeout(100)
    assert frame == canvas() and page.locator(".bulletin-stage.is-hidden").count()==1
    page.evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))")
    page.wait_for_timeout(120)
    assert canvas()!=frame
    for sel in [".pillar", ".podium-card"]:
        card = page.locator(sel).first
        card.hover(position={"x":32,"y":32})
        assert card.evaluate("el=>el.classList.contains('is-tilted') && el.style.getPropertyValue('--mx')")
        page.mouse.move(1,1)
        assert not card.evaluate("el=>el.classList.contains('is-tilted')")
    page.wait_for_selector(".studio-hero.is-paused")
    frame = canvas()
    page.wait_for_timeout(110)
    assert frame == canvas()
    page.locator(".bulletin-next").hover()
    clock = """() => getComputedStyle(document.querySelector('.bulletin-dots [aria-current=true] i'),
        '::before').animationPlayState"""
    assert page.evaluate(clock) == "paused"
    page.click(".bulletin-next")
    page.mouse.move(1,1)
    assert page.evaluate(clock) == "paused"
    page.evaluate("document.activeElement.blur()")
    assert page.evaluate(clock) == "running"
    page.wait_for_function("document.querySelector('.bulletin-page').textContent==='03 / 05'", timeout=8500)
    active(3)
    page.locator(".anatomy-card").evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    dots, rows = page.locator(".tag i"), page.locator(".hotspot-list a")
    assert dots.count() == rows.count() == 5
    for dot, row in [(0,0),(1,1),(2,2),(2,3),(3,4),(4,4)]:
        dots.nth(dot).hover()
        assert rows.nth(row).evaluate("el=>el.classList.contains('is-linked')")
        rows.nth(row).hover()
        assert dots.nth(dot).evaluate("el=>el.closest('.tag').classList.contains('is-linked')")
    for route in ["videos","articles","library","home"]:
        page.evaluate("r=>location.hash=r",route)
        page.wait_for_selector(f'nav [href="#{route}"][aria-current]')
        page.evaluate("scrollTo({top:document.body.scrollHeight,behavior:'instant'})")
        assert page.evaluate("""$$('.reveal').length>0 && $$('.reveal').every(e=>
            +getComputedStyle(e).opacity>0 && e.getBoundingClientRect().height>0)""")
    page.emulate_media(reduced_motion="reduce")
    mode("reduced")
    assert page.evaluate("$$('.reveal').every(el=>el.classList.contains('is-visible'))")
    go("home")
    print("Motion, wind tunnel, autoplay, navigation, notice, hotspot links and rapid scroll passed")


def check_carousel_layout(page, width):
    frame, index = [page.locator(sel).bounding_box() for sel in (".bulletin-frame", ".bulletin-index")]
    assert (index["y"] >= frame["y"] + frame["height"] - 1) == (width<=980)
    assert index["x"] + index["width"] <= width
    assert page.evaluate("""$$('.bulletin-slide').every(el=>{
        const rect = sel => el.querySelector(sel).getBoundingClientRect();
        const frame=el.getBoundingClientRect();
        const image=rect('.bulletin-image'), caption=getComputedStyle(el.querySelector('.bulletin-caption'));
        return Math.abs(image.height-frame.height)<=2 && Math.abs(image.width-frame.width)<=2 &&
            Math.abs(image.top-frame.top)<=1 && Math.abs(image.left-frame.left)<=1 &&
            getComputedStyle(el.querySelector('.bulletin-image')).backgroundSize==='cover' &&
            caption.backdropFilter==='none' && caption.borderTopWidth==='0px' &&
            caption.backgroundImage==='none' && caption.backgroundColor==='rgba(0, 0, 0, 0)' &&
            rect('.bulletin-caption').top > rect('.bulletin-mark').bottom &&
            rect('.bulletin-actions').bottom <= frame.bottom-48 &&
            rect('.bulletin-caption').bottom <= frame.bottom+1 &&
            rect('p').bottom <= frame.bottom-48 &&
            rect('h3').right <= frame.right && el.scrollWidth <= el.clientWidth+1;
    })"""),width


def check_resonance(page, go, snap):
    assert page.evaluate("""['.studio-hero','footer'].every(sel=>{
        const curb=getComputedStyle(document.querySelector(sel),'::before');
        return curb.height==='3px' && curb.backgroundImage.includes('repeating-linear-gradient');
    })""")
    assert page.locator('.pit-mini[href="#library"] .pit-led').count()==10
    assert page.locator('.plate-key svg').count()==1
    assert all(t in page.inner_text('.plate-key') for t in ('SAE J670','FS SPEC','+X 前进','+Y 左','+Z 上'))
    assert page.inner_text('.resonance .vstamp')=='车房·共鸣'
    assert page.locator('.resonance a').evaluate_all('els=>els.map(a=>a.hash)')==['#chapter/2','#study/circle','#library']
    page.evaluate("scrollTo(0,document.body.scrollHeight)")
    snap("home_resonance",False)
    go("library")
    assert "PIT-WALL READINESS" in page.inner_text(".pit-wall")
    assert page.locator(".pit-volumes a").evaluate_all("els=>els.map(a=>a.hash)")==[f"#chapter/{i}" for i in range(1,11)]
    assert page.locator(".pit-wall .pit-led").count()==10
    assert "0 / 30" in page.inner_text(".pit-heading")
    for n in range(1,4):
        go("chapter/2")
        page.locator("[data-done]").nth(n-1).check()
        go("library")
        assert f"{n} / 30" in page.inner_text(".pit-heading")
        assert page.locator('.pit-volumes a[href="#chapter/2"] .'+('passed' if n==3 else 'active')).count()==1
    assert "1 / 10 卷" in page.inner_text(".pit-heading")
    for parent in (".pit-volumes",".panel-row"):
        assert "TECH PASS" in page.inner_text(parent+' a[href="#chapter/2"]')
    snap("library_pitwall")
    go("home")
    assert "3 / 30" in page.inner_text(".pit-mini")
    assert page.locator(".pit-mini .passed").count()==1
    assert "TECH PASS" in page.inner_text('.topic-card[href="#chapter/2"]')
    go("chapter/2")
    for box in page.locator("[data-done]").all():
        box.uncheck()
    go("home")
    assert "0 / 30" in page.inner_text(".pit-mini") and not page.locator(".tech-pass").count()


def check_swipe(page):
    frame = page.locator(".bulletin-frame")
    frame.evaluate("el=>el.scrollIntoView({block:'center'})")
    box = frame.bounding_box()
    touch = page.context.new_cdp_session(page)
    for start,end,expected in [(290,85,"02"),(85,290,"01")]:
        for kind,x in [("touchStart",start),("touchMove",end),("touchEnd",None)]:
            points = [] if x is None else [{"x":x,"y":box["y"]+64}]
            touch.send("Input.dispatchTouchEvent", {"type":kind,"touchPoints":points})
        assert page.inner_text(".bulletin-page") == expected+" / 05"
    touch.detach()


def check_covers(page, go, offline):
    def images(selector, names):
        actual = page.locator(selector).evaluate_all("""els=>els.map(el=>{
            const style=getComputedStyle(el);
            if (!el.offsetHeight || !el.offsetWidth || style.filter.includes('invert')) return '';
            return style.backgroundImage.match(/url\\("([^"]+)"\\)/)?.[1] || '';
        })""")
        assert len(actual) == len(names), selector
        for url, name in zip(actual,names):
            path = ROOT / "assets" / (name+".webp")
            expected = ("data:image/webp;base64," + base64.b64encode(path.read_bytes()).decode()
                        if offline else (ROOT/"site"/path.name).as_uri())
            assert url == expected, (selector,name,url[:50])
    volumes = [f"vol-{n:02}" for n in range(1,11)]
    go("home")
    images(".topic-card .topic-cover",volumes)
    assert page.evaluate("""$$('.topic-cover').every(e=>Math.abs(e.offsetHeight-e.offsetWidth*9/16)<1)""")
    images(".studio-bg",["garage"])
    go("library")
    images(".volume-thumb",volumes)
    for n,name in enumerate(volumes,1):
        go(f"chapter/{n}")
        images(".volume-banner",[name])
    for route in ["articles","tools","videos","machining"]:
        go(route)
        images(".dark-banner",["mach-l1" if route=="machining" else "cover-"+route])
    images(".mach-cover",[f"mach-l{i}" for i in range(1,5)])
    for g in page.evaluate("machiningGuides"):
        go("machining/"+g["id"])
        images(".module-banner-bg",["mach-"+g["layer"].lower()])
    go("resources")
    assert page.locator(".media-credits li").count()==25
    assert page.locator(".media-credits a").count()==22
    go("home")
    print("Cover mappings passed", "offline" if offline else "static")


def check_resources_v7(page, go, snap):
    audit = json.loads((ROOT / "scripts/resource-curator/sites_audit.json").read_text("utf8"))
    ok_urls = {r["url"] for r in audit if r["http"] == 200}
    sites = page.evaluate("curatedSites")
    assert len(sites) >= 20, len(sites)
    for s in sites:
        assert s["url"] in ok_urls, s
    go("home")
    assert page.evaluate("""$$('.route-cover').length===3 && $$('.route-cover').every(e=>e.offsetHeight>80 && !getComputedStyle(e).filter.includes('invert'))""")
    assert page.evaluate("""$$('.scrut-cover').length===4 && $$('.scrut-cover').every(e=>e.offsetHeight>80 && !getComputedStyle(e).filter.includes('invert'))""")
    page.locator(".route-grid").evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    snap("home_routes", False)
    page.locator(".scrut-section").evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    snap("home_scrutineering", False)
    go("resources")
    assert page.locator(".resources-banner").count() == 1
    assert page.evaluate("!getComputedStyle($('.resources-banner')).filter.includes('invert')")
    assert page.locator(".site-card").count() == len(sites)
    snap("resources_hub")
    page.click('[data-site-cat="开源仿真与车队代码"]')
    expected = sum(s["cat"] == "开源仿真与车队代码" for s in sites)
    assert page.locator(".site-card").count() == expected
    page.click('[data-site-cat="全部"]')
    assert page.locator(".site-card").count() == len(sites)
    for term in ["Airfoil", "KiCad", "OpenFOAM"]:
        page.keyboard.press("Control+k")
        page.fill("#finder input", term)
        assert page.locator('.matches a[href^="#resources/site-"]').count() >= 1, term
        page.keyboard.press("Escape")
    page.set_viewport_size({"width": 390, "height": 844})
    go("resources")
    assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")
    snap("mobile_resources")
    page.set_viewport_size({"width": 1440, "height": 900})
    go("home")
    print(f"Resources v7 passed: {len(sites)} verified sites, 3 route covers, 4 scrutineering covers")


def check_v9_explainer(page, go, snap):
    must = ["BV1hwzZByEHf", "BV1Pt411h7zv", "BV1144y1W7i7", "BV1NuyTzxEXe", "BV12V411H7eL"]
    picks = page.evaluate("videos.filter(v=>v.userPick).map(v=>[v.bv, v.aid, v.id])")
    assert {b for b, _, _ in picks} == set(must) and all(a for _, a, _ in picks), picks
    pilot_id = next(i for b, _, i in picks if b == "BV1hwzZByEHf")
    go("videos")
    assert page.locator(".videos-hub-bar a").first.get_attribute("href") == "#series"
    assert page.locator(".diagram-badge").count() == 1
    for term, expected_bv in [
        ("av41331573", "BV1Pt411h7zv"),
        ("莞翎", "BV1hwzZByEHf"),
        ("CATIA", "BV12V411H7eL"),
        ("头枕", "BV1NuyTzxEXe"),
        ("BV1hwzZByEHf", "BV1hwzZByEHf"),
    ]:
        page.fill("#videoQuery", term)
        assert page.locator(f'.video-card[data-bv="{expected_bv}"]').count() == 1, term
    page.fill("#videoQuery", "莞翎")
    snap("videos_search")
    page.click('[data-act="clear-query"]')
    assert page.locator(".video-card").count() == 38

    go(f"watch/{pilot_id}")
    page.wait_for_selector(".explainer")
    assert page.locator("[data-step]").count() == 6
    assert page.locator("[data-play]").count() == 1
    assert page.locator(".ex-cards > div").count() == 3
    assert page.locator(".ex-route > div").count() == 6
    assert page.locator(".ex-series a").count() >= 5
    assert page.locator(".match-reason").count() >= 1
    page.locator(".explainer").evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
    snap("watch_pilot_stage1", False)
    page.click('[data-step="2"]')
    assert page.locator('[data-layer="3"]').count() == 1
    assert "三角" in page.inner_text(".ex-stage h3")
    page.locator(".explainer").evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
    snap("watch_pilot_stage3", False)
    page.click('[data-step="5"]')
    assert page.locator('[data-layer="6"]').count() == 1
    assert "5 秒" in page.inner_text(".ex-stage h3")
    page.locator(".explainer").evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
    snap("watch_pilot_stage6", False)
    for box in page.locator(".ex-check input").all():
        box.check()
    assert "5 / 5" in page.inner_text(".ex-check output") and "PRE-CHECK PASS" in page.inner_text(".ex-check output")
    for box in page.locator(".ex-check input").all():
        box.uncheck()
    page.set_viewport_size({"width": 390, "height": 844})
    go(f"watch/{pilot_id}")
    assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")
    page.locator(".explainer").evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
    snap("mobile_watch_explainer", False)
    page.set_viewport_size({"width": 1440, "height": 900})
    go("home")
    print(f"v9 explainer passed: 5 user videos (38 total), pilot BV1hwzZByEHf (#{pilot_id}) 6-stage interactive SVG")


def check_v10_series(page, go, snap):
    go("series/chassis")
    steps = page.locator(".series-stepper [data-step]")
    assert steps.count() == 8
    assert page.locator(".series-playlist .series-video").count() == 42
    assert page.locator(".series-playlist [data-jump-stage]").count() == 42
    page.click('.playlist-switch [data-playlist-view="group"]')
    assert page.evaluate("document.activeElement.dataset.playlistView==='group'")
    groups = page.locator('.playlist-group').evaluate_all("""els=>Object.fromEntries(els.map(el=>
        [el.querySelector('h3').firstChild.textContent,Array.from(el.querySelectorAll('.series-video'),v=>v.dataset.bv)]))""")
    assert sorted(map(len,groups.values())) == [3,4,4,5,7,8,11]
    assert groups['莞翎车队【01–08】'][2:5] == ['BV1uqFLzVEH5','BV1NufoBSES2','BV1uxFazdEbW']
    assert groups['莞翎车队【01–08】'][1:] == page.evaluate("videoExplainers.BV1hwzZByEHf.series.map(v=>v.bv)")
    assert groups['-CC冲冲冲- ANSYS 车架仿真'] == ['BV1jM411e7Pc','BV1bU4y1o7tK','BV1GPNdejEjM','BV1MTPoegE1W']
    assert groups['梧桐明明桑 车架与 CATIA'] == ['BV14K4y1C7qB','BV1zt411b7Uu','BV1MK411g7e9']
    assert groups['车架规则 · 坡口 · 单体壳精选'] == [
        'BV1fy4y187HQ','BV1tb411K71a','BV1C54y1q7bx','BV1CyTizCEwT','BV1ZX4y1V7d3','BV1tEME6HEPx','BV1gJC1zuEPe']
    page.locator(".series-playlist").evaluate("el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-85)")
    snap("series_chassis_grouped",False)
    page.click('.playlist-switch [data-playlist-view="stage"]')
    assert page.evaluate("$$('.playlist-rows button').every((b,i,a)=>!i || +b.dataset.jumpStage>=+a[i-1].dataset.jumpStage)")
    assert page.locator(".series-studio [data-play]").is_disabled()
    assert page.evaluate("""new Set(chassisVideos.map(v=>v.bv)).size===42 &&
        chassisVideos.filter(v=>v.userPick).length===9 &&
        chassisVideos.reduce((n,v)=>n+v.durationSec,0)===91885 &&
        seriesWorkflows.chassis.stages.every(s=>s.articleIds.every(i=>articles[i]) &&
          s.bookRefs.every(([key])=>refSection(key.split('/')[1]))) &&
        $$('.series-playlist a[target]').every(a=>a.rel==='noopener noreferrer' &&
          a.href===biliUrl(a.closest('[data-bv]').dataset))""")
    names = ["rules","ergo","wireframe","notch","modal","stiffness","loadcases","topo"]
    for n,name in enumerate(names,1):
        steps.nth(n-1).click()
        assert page.url.endswith(f"#series/chassis/{n}")
        assert page.locator(f'[data-workflow-stage="{n}"]').count()==1
        assert page.locator(".ex-cards > div").count()==3
        assert page.locator(".stage-videos a[target]").count()>=1
        assert not re.search(r"undefined|\[object Object\]",page.inner_text("main"))
        assert page.evaluate("$$('.workflow-svg *').every(e=>getComputedStyle(e).animationName==='none')")
        if n==7:
            titles=set()
            for i in range(3):
                page.click(f'[data-loadcase="{i}"]')
                assert page.locator(".workflow-svg").get_attribute("data-submode")==str(i)
                assert page.evaluate("document.activeElement.dataset.loadcase")==str(i)
                titles.add(page.inner_text(".series-stage h2"))
            assert len(titles)==3
        page.locator(".series-stage").evaluate("el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-85)")
        snap(f"series_stage{n}_{name}",False)
    page.locator('.series-playlist [data-jump-stage="3"]').first.click()
    assert page.url.endswith("#series/chassis/3")
    boxes=page.locator(".series-check input")
    assert boxes.count()==6
    for box in boxes.all():
        box.check()
    assert "6 / 6 · PRE-CHECK PASS" in page.inner_text(".series-check output")
    for box in boxes.all():
        box.uncheck()
    assert page.inner_text(".series-check output")=="0 / 6"
    for bv,n in [("BV1Pt411h7zv",1),("BV1om6bB5Ea9",2)]:
        go("watch/"+str(page.evaluate("bv=>videos.find(v=>v.bv===bv).id",bv)))
        page.click(".series-jump-banner a")
        page.wait_for_selector(f'.series-stage [data-workflow-stage="{n}"]')
        assert page.url.endswith(f"#series/chassis/{n}")
    for term,n in [("坡口展开",4),("拓扑优化",8)]:
        page.wait_for_selector("#finder",state="hidden")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        assert page.locator(f'.matches a[href="#series/chassis/{n}"]').count()==1
        page.keyboard.press("Escape")
    page.set_viewport_size({"width":390,"height":844})
    go("series/chassis")
    assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")
    page.locator(".series-stepper").evaluate("e=>e.scrollIntoView({behavior:'instant'})")
    snap("mobile_series",False)
    page.click(".sheet-toggle")
    assert page.evaluate("$('.sheet-scroll').scrollWidth <= $('.sheet-scroll').clientWidth")
    for n in range(1,9):
        go(f"series/chassis/{n}")
        assert page.locator(".workflow-svg").get_attribute("data-workflow-stage")==str(n)
        assert page.evaluate("""() => {
            const boxes=$$('.workflow-svg text').map(e=>e.getBBox());
            return boxes.every((r,i)=>r.x>=0 && r.y>=0 && r.x+r.width<=920 && r.y+r.height<=440 &&
                boxes.slice(0,i).every(q=>r.x>=q.x+q.width || q.x>=r.x+r.width ||
                    r.y>=q.y+q.height || q.y>=r.y+r.height));
        }"""), n
    go("series/chassis/99")
    assert page.locator('[data-workflow-stage="1"]').count()==1
    page.set_viewport_size({"width":1440,"height":900})
    page.emulate_media(reduced_motion="no-preference")
    page.wait_for_function("!$('.series-studio [data-play]').disabled")
    page.click(".series-studio [data-play]")
    page.wait_for_selector('[data-workflow-stage="2"]',timeout=9500)
    page.click('.series-studio [data-nav="-1"]')
    assert page.locator(".series-studio [data-play]").get_attribute("aria-pressed")=="false"
    page.click(".series-studio [data-play]")
    page.evaluate("window.dispatchEvent(new PageTransitionEvent('pagehide'))")
    assert page.inner_text(".series-studio [data-play]")=="自动演示"
    page.emulate_media(reduced_motion="reduce")
    go("home")
    print("v10 series passed: 42 videos, 8 stages, 3 load cases, 6 checks")


def check_v11_aero_and_importer(page, go, snap):
    cli = [sys.executable, "-X", "utf8", str(ROOT/"scripts/import_video.py")]
    subprocess.run([*cli, "--help"], check=True, capture_output=True)
    assert subprocess.run([*cli, "--dry-run", "av0"], capture_output=True).returncode != 0
    raw = ("【车架夹具设计03-哔哩哔哩】 https://b23.tv/fixtureQA\n"
           "【赛博算命第007期】 https://www.bilibili.com/video/BV1di1QzBEJQ/?p=1\n"
           "【悬架转向】 av12345\n【底板扩散器】 b23.tv/qaDiffuser")
    parsed = json.loads(subprocess.check_output([*cli, "--dry-run", "--json", raw]))
    assert [(v["chapter"],v["stage"]) for v in parsed]==[(2,4),(9,5),(4,4),(9,4)]
    for v in parsed:
        assert page.evaluate("v=>classifyVideo(v.title)",v)=={
            k:v[k] for k in ("chapter","targetSeries","stage","tags","episode","seriesGroup")}
    go("series/aero")
    assert page.locator(".series-stepper button").count() == 6
    assert page.locator(".series-playlist .series-video").count() == 11
    assert page.evaluate("""new Set(aeroVideos.map(v=>v.bv)).size===11 &&
        aeroVideos.reduce((n,v)=>n+v.durationSec,0)===32635 &&
        Object.values(seriesWorkflows).every(wf=>wf.videos.every(v=>
          (wf.slug==='testing' && ['BV1dM4y1n7dC','BV1Xg4y1K7x5'].includes(v.bv)
            ? videoToSeriesStage[v.bv].slug==='suspension' && videoToSeriesStage[v.bv].id===6
            : wf.slug==='braking' && v.bv==='BV1EjSszGEjG'
            ? videoToSeriesStage[v.bv].slug==='ev' && videoToSeriesStage[v.bv].id===2
            : videoToSeriesStage[v.bv].slug===wf.slug && videoToSeriesStage[v.bv].id===v.stage) &&
          wf.stages[v.stage-1].videoBvs.includes(v.bv) && v.seriesGroup &&
          v.durationText.split(':').reduce((n,s)=>n*60+Number(s),0)===v.durationSec) &&
          wf.checks.every(c=>refSection(c[2])) &&
          wf.stages.every(s=>s.articleIds.every(id=>articles[id]) &&
            s.bookRefs.every(([key])=>refSection(key.split('/')[1]))))""")
    page.click('[data-playlist-view="group"]')
    assert sorted(page.locator('.playlist-group').evaluate_all("els=>els.map(el=>el.querySelectorAll('.series-video').length)"))==[2,9]
    assert page.evaluate("""$$('.playlist-group')[1].querySelectorAll('.series-video').length===9 &&
        [...$$('.playlist-group')[1].querySelectorAll('.series-video')].every((el,i)=>
            el.innerText.includes('赛博算命 '+String(i+1).padStart(3,'0')))""")
    for n in range(1,7):
        page.click(f'[data-step="{n-1}"]')
        assert page.url.endswith(f"#series/aero/{n}")
        assert page.locator(".stage-videos .series-video").count()==[2,1,2,2,2,2][n-1]
        assert page.locator(".series-studio [data-play]").is_disabled()
        assert page.evaluate("$$('.workflow-svg *').every(el=>getComputedStyle(el).animationName==='none')")
        if n==5:
            xs=[]
            for i,title in enumerate(["平衡基线","前翼过强","尾翼过强"]):
                page.click(f'[data-loadcase="{i}"]')
                assert page.locator(".workflow-svg").get_attribute("data-submode")==str(i)
                assert title in page.inner_text(".series-stage h2")
                xs.append(int(page.locator(".cop-marker").get_attribute("data-x")))
            assert xs[1] < xs[0] == 460 < xs[2]
        page.locator(".series-stage").evaluate("el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-85)")
        snap("series_aero_stage"+str(n)+["","_rules","_slot","_outwash","_diffuser","_cop","_test"][n],False)
    checks=page.locator(".series-check input")
    assert checks.count()==6
    for box in checks.all():
        box.check()
    assert "6 / 6 · PRE-CHECK PASS" in page.inner_text(".series-check output")
    for slug in ["chassis","aero"]:
        page.click(f'.series-switch a[href="#series/{slug}"]')
        page.wait_for_selector(f'.series-studio[data-slug="{slug}"]')
    go("watch/11")
    assert page.locator(".series-jump-banner a").get_attribute("href")=="#series/aero/1"
    for term,route in [("赛博算命","series/aero"),("压力中心","series/aero/5"),
                       ("RAMSIS","series/chassis/2"),("夹具设计","series/chassis/4"),("导入分析","import")]:
        page.wait_for_selector("#finder",state="hidden")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        assert page.locator(f'.matches a[href="#{route}"]').count()==1,term
        page.keyboard.press("Escape")
    go("import")
    assert page.evaluate("analyzeVideoInput('bad BV123 av0 https://example.com').length===0")
    assert page.evaluate("""analyzeVideoInput('av654049242 BV1xY4y1Q7kA').length===1 &&
        importCatalog.every(v=>v.aid && analyzeVideoInput('av'+v.aid)[0].existing)""")
    sample = "【FSAE车架夹具设计03-哔哩哔哩】 https://b23.tv/fixtureQA\nBV1aByXzAEPe\n【前翼端板外洗】 b23.tv/outwashQA"
    page.fill("#importInput",sample)
    page.click("[data-analyze]")
    cards=page.locator(".import-preview")
    assert cards.count()==3
    assert cards.evaluate_all("els=>els.map(e=>[e.elements.targetSeries.value,e.elements.stage.value])")==[
        ["chassis","4"],["aero","1"],["aero","3"]]
    assert cards.nth(1).locator("[type=submit]").is_disabled()
    assert cards.first.locator('.related-imports a[href^="#watch/"]').count()==3
    first=cards.first
    first.locator('[name=uploader]').fill('测试 "<em>UP</em>"')
    first.locator('[name=durationText]').fill("01:76")
    first.locator('[type=submit]').click()
    assert page.evaluate("!getImportedVideos().length")
    first.locator('[name=durationText]').fill("12:34")
    first.locator('[name=uploader]').fill("校队 · 制造组")
    first.locator('[name=uploader]').blur()
    snap("importer_desktop")
    first.locator('[name=uploader]').fill('测试 "<em>UP</em>"')
    with page.expect_download() as download:
        first.locator("[data-export-one]").click()
    assert json.loads(download.value.path().read_text("utf8"))[0]["durationSec"]==754
    first.locator("[data-cli]").click()
    assert page.evaluate("navigator.clipboard.readText()")=='python scripts/import_video.py "https://b23.tv/fixtureQA"'
    first.locator('[type=submit]').click()
    cards.last.locator('[type=submit]').click()
    assert page.evaluate("getImportedVideos().length===2 && analyzeVideoInput('b23.tv/fixtureQA')[0].existing")
    with page.expect_download() as download:
        page.click("[data-export-all]")
    assert len(json.loads(download.value.path().read_text("utf8")))==2
    go("videos")
    assert page.locator(".import-strip a").count()==3
    go("series/chassis/4")
    assert page.locator(".series-playlist .series-video").count()==43
    assert "本地导入" in page.inner_text(".stage-videos")
    assert page.locator(".series-video em").count()==0
    page.click('[data-playlist-view="group"]')
    page.click(".series-playlist [data-remove-import]")
    assert page.locator(".series-playlist .series-video").count()==42
    assert page.locator(".stage-videos [data-remove-import]").count()==0
    page.set_viewport_size({"width":390,"height":844})
    for n in range(1,7):
        go(f"series/aero/{n}")
        assert page.evaluate("""() => {
            const boxes=$$('.workflow-svg text').map(e=>e.getBBox());
            return boxes.every((r,i)=>r.x>=0 && r.y>=0 && r.x+r.width<=920 && r.y+r.height<=440 &&
                boxes.slice(0,i).every(q=>r.x>=q.x+q.width || q.x>=r.x+r.width ||
                r.y>=q.y+q.height || q.y>=r.y+r.height));
        }"""),n
    for route in ["series/aero/3","import","videos"]:
        go(route)
        if route=="import":
            page.fill("#importInput",sample)
            page.click("[data-analyze]")
            snap("mobile_importer")
        elif route=="videos":
            assert page.locator(".podium-card").first.bounding_box()["y"] < 780
        else:
            assert "本地导入" in page.inner_text(".series-playlist")
            page.click(".sheet-toggle")
            page.locator(".series-stepper").evaluate("e=>e.scrollIntoView({behavior:'instant'})")
            snap("mobile_aero",False)
        assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")
    go("import")
    page.once("dialog",lambda d:d.accept())
    page.click("[data-clear-imports]")
    assert page.evaluate("localStorage.getItem('fl_imported_videos')===null")
    page.set_viewport_size({"width":1440,"height":900})
    go("home")
    print("v11 aero and importer passed: 11 videos, 6 stages, 3 CoP modes, offline save/export/remove")


def check_sheet(page, selector):
    assert page.locator(selector).evaluate("""svg=>{
      const sheet=svg.getBoundingClientRect();
      const boxes=[...svg.querySelectorAll('text')].map(t=>t.getBoundingClientRect());
      return boxes.length && boxes.every((a,i)=>a.width>0 && a.left>=sheet.left && a.top>=sheet.top &&
        a.right<=sheet.right && a.bottom<=sheet.bottom && boxes.slice(0,i).every(b=>
          a.left>=b.right || b.left>=a.right || a.top>=b.bottom || b.top>=a.bottom));
    }"""),(page.url,page.viewport_size)
    assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")


def check_v18_calc_visuals(page, go, snap):
    stages = ["suspension/2", "chassis/6", "suspension/5", "braking/1",
              "braking/5", "ev/6", "aero/1", "suspension/6"]
    for width, height in [(1440, 1000), (390, 844)]:
        page.set_viewport_size(dict(width=width, height=height))
        for i, stage in enumerate(stages):
            go(f"calc/{i}")
            selector = f'svg[data-calc-visual="{i}"]'
            svg = page.locator(selector)
            assert svg.get_attribute("viewBox") == "0 0 640 240"
            assert svg.evaluate("""s=>document.documentElement.dataset.motion==='reduced' &&
                !s.getAnimations({subtree:true}).length && s.querySelector('path,rect')!==null""")
            check_sheet(page, selector)
            if width == 1440 and i in (0, 2, 6):
                snap(f"calc{i}_visual")
            if width == 390 and i == 2:
                snap("calc_mobile")
            # Retain handles so replacing a focused input or the entire SVG fails this test.
            drawing = svg.element_handle()
            original = svg.inner_html()
            geometry = "s=>[...s.querySelectorAll('path,rect,circle')].map(e=>e.outerHTML)"
            for slider in page.locator("#calcInputs input[type=range]").element_handles():
                before = drawing.evaluate(geometry)
                slider.press("ArrowRight")
                assert slider.evaluate("e=>e===document.activeElement"), (i, width)
                assert drawing.evaluate("e=>e.isConnected") and drawing.evaluate(geometry) != before, (i, width)
                check_sheet(page, selector)
                slider.press("ArrowLeft")
            field = page.locator("#ci-0").element_handle()
            before = drawing.inner_html()
            field.fill(field.get_attribute("max"))
            assert field.evaluate("e=>e===document.activeElement") and drawing.inner_html() != before
            check_sheet(page, selector)
            field.fill("")
            assert "检查输入" in svg.text_content() and page.is_disabled('[data-act="download"]')
            if i == 0:
                field.fill("300")
                page.fill("#ci-2", "0.0001")
                assert "<0.1%" in svg.text_content()
                check_sheet(page, selector)
            if i == 3:
                field.fill("300")
                page.fill("#ci-3", "5")
                assert "后轮离地" in svg.text_content() and "失效" in page.inner_text("#results")
                assert page.is_disabled('[data-act="download"]')
                check_sheet(page, selector)
            if i == 5:
                field.fill("2.5")
                assert "整数" in page.inner_text("#results") and "检查输入" in svg.text_content()
            if i == 6:
                field.fill("0")
                assert "阻力为零" in svg.text_content() and "NaN" not in svg.inner_html()
            page.click("#calcInputs button[type=reset]")
            page.wait_for_function("html=>$('[data-calc-visual]').innerHTML===html", arg=original)
            link = page.get_by_role("link", name="配套全流程动画专题 →")
            assert link.get_attribute("href") == "#series/" + stage
            if width == 1440:
                link.click()
                slug, n = stage.split("/")
                page.wait_for_selector(f'.series-studio[data-slug="{slug}"] [data-workflow-stage="{n}"]')
    page.set_viewport_size(dict(width=1440, height=900))
    go("calc/8")
    assert not page.locator("[data-calc-visual]").count()
    go("home")
    print("v18 calculator visuals passed, 8 diagrams, input focus, limits, reset and stage links")


def open_drawing(page,go,route):
    go(route)
    assert page.inner_text('.il-view-switch [aria-pressed=true]')=='3D 实体模型'
    assert page.is_visible('.cad3d-canvas')
    page.click('[data-il-view="2d"]')
    assert page.is_visible('.instrument-sheet') and not page.locator('.cad3d-canvas').count()


def check_v27_instruments(page, go, snap):
    ids = ['caliper','micrometer','dial-indicator','bore-gauge','height-gauge','go-nogo','cmm',
           'wire-edm','cnc-mill','lathe','drill-press','tig-welder',
           'band-saw','press-brake','surface-grinder']
    page.set_viewport_size(dict(width=1440,height=900))
    def check():
        check_sheet(page,'.instrument-sheet')
        assert not re.search(r'undefined|NaN|\[object Object\]',page.inner_html('main'))
        assert page.locator('.instrument-sheet').evaluate('e=>!e.getAnimations({subtree:true}).length')
    def adjust(value):
        page.locator('.il-range input').evaluate("""(e,v)=>{
          e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}))
        }""",value)
        check()
        return page.inner_text('.il-plate strong')
    def choose(i,expected):
        page.click(f'.il-control [data-mode="{i}"]')
        assert page.get_attribute(f'[data-mode="{i}"]','aria-pressed')=='true'
        assert expected in page.inner_text('.il-plate output'),expected
        check()

    open_drawing(page,go,'instruments')
    assert page.locator('.il-tabs a').evaluate_all('els=>els.map(a=>a.hash)')==['#instruments/'+s for s in ids]
    assert page.locator('.il-tabs b').all_inner_texts()==['精密量具 · 7','车间加工设备']
    assert page.evaluate("instruments.filter(t=>t.kind==='machine').map(t=>t.id)")==ids[7:]
    assert page.evaluate("instruments[7].steps.map(s=>s[0])")==['装钼丝盘','丝筒压头','导轮穿丝','单层排丝','紧丝校直','试跑起割']
    assert page.locator('[data-case]').count()==6
    assert page.get_attribute('.il-range input','step')=='0.02'
    assert adjust(0)=='0.00 mm' and adjust(45)=='45.00 mm'
    assert adjust(12.98)=='12.98 mm'
    assert page.text_content('.align')=='第 49 格重合'
    page.locator('.il-range input').press('ArrowRight')
    assert '13 + 0 × 0.02 = 13.00 mm' in page.inner_text('.il-plate output')
    assert adjust(18.36)=='18.36 mm'
    assert '18 + 18 × 0.02 = 18.36 mm' in page.inner_text('.il-plate output')
    assert page.locator('.match').evaluate('e=>e.getCTM().e>0 && e.style.transform.includes("252px")')
    snap('instruments_caliper')
    open_drawing(page,go,'instruments/micrometer')
    assert page.get_attribute('.il-range input','step')=='0.01'
    assert adjust(0)=='0.00 mm' and page.is_disabled('.il-force')
    assert adjust(25)=='25.00 mm'
    for value,half,k in [(12.49,0,49),(12.50,0.5,0),(12.78,0.5,28)]:
        assert adjust(value)==f'{value:.2f} mm'
        assert f'12 + {half} + {k} × 0.01' in page.inner_text('.il-plate output')
        assert page.text_content('.ring-2')==f'{k:02}'
    page.click('.il-force')
    assert page.inner_text('.il-plate strong')=='12.76 mm'
    page.click('.il-force')
    snap('instruments_micrometer')
    open_drawing(page,go,'instruments/dial-indicator')
    for i,label in enumerate(['TIR 0.03','TIR 0.14','cos 30° ≈ 0.12']):
        choose(i,label)
    adjust(0)
    assert '0.98 mm' in page.text_content('.dial-value')
    before = page.get_attribute('.counter','style')
    adjust(180)
    assert '1.12 mm' in page.text_content('.dial-value') and before!=page.get_attribute('.counter','style')
    open_drawing(page,go,'instruments/bore-gauge')
    assert adjust(-12)==adjust(12)=='42.95 mm'
    assert adjust(0)=='42.01 mm' and '拐点' in page.text_content('.tilt')
    snap('instruments_bore_inflection')
    for key,labels in [('height-gauge',['平台','39.00','20.67']),('go-nogo',['PASS','REWORK','SCRAP']),
                       ('cmm',['基准面 A','轴线 B','Ø0.040 mm'])]:
        open_drawing(page,go,'instruments/'+key)
        for i,label in enumerate(labels):
            choose(i,label)
    assert page.locator('.zone').evaluate("e=>getComputedStyle(e).opacity==='1'")
    snap('instruments_cmm')
    for i,(target,limit) in enumerate(zip([0,0,1,3,2,6],[0.1,0.02,0.004,0.0025,0.005,0.003])):
        page.click(f'[data-case="{i}"]')
        assert f'= {limit} mm' in page.inner_text('.il-advice')
        assert page.get_attribute('.il-advice a','href')=='#instruments/'+ids[target]
        assert page.evaluate('i=>gaugeCases[i][3]<=gaugeCases[i][1]/10',i)
        if i==3:
            assert '0.02 mm 游标卡尺' in page.inner_text('.il-advice')
    open_drawing(page,go,'instruments/invalid')
    assert page.get_attribute('.instrument-lab','data-tool')=='caliper'
    for term,index in [('游标卡尺',0),('千分尺',1),('余弦误差',2),('三坐标',6)]:
        page.keyboard.press('Control+k')
        page.fill('#finder input',term)
        assert page.locator(f'.matches a[href="#instruments/{ids[index]}"]').count(),term
        page.keyboard.press('Escape')
    for route in ['home','machining','series/machining/3','series/machining/6']:
        go(route)
        assert page.locator('main a[href="#instruments"]').count(),route
    for n in ('06','07','14'):
        go('machining/m-'+n)
        assert page.locator('.mach-detail a[href^="#instruments/"]').count()
    go('machining/m-01')
    assert page.inner_text('.mach-detail a[href="#instruments/wire-edm"]')=='线切割机 →'
    page.set_viewport_size(dict(width=390,height=844))
    go('machining')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    for key in ['instruments']+['instruments/'+i for i in ids]:
        open_drawing(page,go,key)
        check()
        assert page.locator('header nav a').count()==7
        assert page.get_attribute('header nav [aria-current]','href')=='#machining'
        assert page.locator('.il-tabs a').count()==len(ids) and page.locator('.il-sop li').count()==4
        assert page.locator('.il-plate dd').count()==4 and page.locator('.ex-cards > div').count()==3
        assert page.locator('.il-plate a[href^="#machining/m-"]').count()==1
        if key=='instruments':
            snap('mobile_instruments')
            page.click('.il-zoom')
            assert page.locator('.il-scroll').evaluate('e=>e.scrollWidth>e.clientWidth && document.documentElement.scrollWidth<=innerWidth')
        for button in page.locator('.il-control [data-mode]').all():
            button.click()
            check()
    page.set_viewport_size(dict(width=1440,height=900))
    go('home')
    print(f'v27 passed: {len(ids)} instruments, 6 gauge cases, readings, modes, search, links and mobile drawings')


def check_v28_wire_edm(page, go, snap):
    route = 'instruments/wire-edm'
    auto = '[data-edm-nav=auto]'
    def sheet():
        check_sheet(page,'.instrument-sheet')
        assert page.get_attribute('.instrument-sheet','viewBox')=='0 0 920 420'
        assert page.locator('.instrument-sheet').evaluate('s=>!s.getAnimations({subtree:true}).length')
    def step(i):
        return f'[data-edm-step="{i}"]'
    def active(i):
        return page.get_attribute(step(i),'aria-pressed')=='true'

    for route_name in ('home','machining'):
        go(route_name)
        assert '15 大仪器' in page.locator('main a[href="#instruments"]').all_inner_texts()[-1]
    open_drawing(page,go,route)
    assert page.inner_text('.edm-view-switch [aria-pressed=true]')=='01 整机结构解剖'
    assert page.get_attribute('.il-plate a','href')=='#machining/m-01'
    assert page.locator('g[data-edm-part]').count()==page.locator('button[data-edm-part]').count()==7
    snap('instruments_wire_edm_machine')
    for i in [1,2,3,4,5,6,0]:
        key = f'[data-edm-part="{i}"]'
        previous = page.inner_text('.il-plate output')
        page.click('g'+key+' text')
        assert page.inner_text('.il-plate output')!=previous
        assert page.inner_text('.il-plate strong')==page.inner_text('button'+key)
        assert page.locator(key+'[aria-pressed=true]').count()==2
        assert page.locator('g'+key+' text').evaluate_all("""els=>els.every(e=>getComputedStyle(e).fill!==
            getComputedStyle(document.querySelector('g[data-edm-part][aria-pressed=false] text')).fill)""")
        sheet()
    for i in range(7):
        page.locator(f'button[data-edm-part="{i}"]').press('Enter')
        assert page.locator(f'g[data-edm-part="{i}"][aria-pressed=true]').count()==1
        assert page.locator('g[data-edm-part][aria-pressed=true]').count()==1

    page.click('[data-edm-view=process]')
    assert active(0) and page.is_disabled('[data-edm-nav=prev]') and page.is_disabled(auto)
    assert page.locator('[data-edm-step]').count()==6
    for i,term in enumerate(['阻尼套','预绕 2–3 圈','上下导电块','丝杠横移','0.0° 垂直','① 停高频 → ② 停运丝 → ③ 回原点查断口重穿']):
        page.click(step(i))
        assert active(i) and page.inner_text('.il-plate strong')==page.inner_text(step(i))
        assert term in page.inner_text('.il-plate output'),term
        assert page.is_visible('.edm-quality')==(i==3)
        if i<5:
            assert '高频 OFF' in page.text_content('.instrument-sheet')
        sheet()
        if i==3:
            assert '平整单层排丝' in page.inner_text('.edm-quality [aria-pressed=true]')
            page.click('[data-edm-fault="1"]')
            assert '叠丝松圈卡断' in page.inner_text('.edm-quality [aria-pressed=true]')
            assert '换向时易挤伤卡断钼丝' in page.text_content('.instrument-sheet')
            sheet()
            snap('instruments_wire_edm_fault')
            page.click('[data-edm-fault="0"]')
            assert '单层紧密' in page.text_content('.instrument-sheet')
        if i==2:
            assert page.locator('path.edm-wire-flow').evaluate("""p=>p.getAttribute('d').endsWith('Z') &&
                p.getTotalLength()>1000 && getComputedStyle(p).animationName==='none'""")
            snap('instruments_wire_edm_thread')
    assert page.is_disabled('[data-edm-nav=next]')
    page.click('[data-edm-nav=prev]')
    assert active(4)
    page.click('[data-edm-nav=next]')
    assert active(5)
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_selector('html[data-motion=full]')
    assert page.locator('.edm-spark').evaluate('e=>e.getAnimations().length>0')
    page.click(step(3))
    # 每转横移一个丝距，已绕区域的边缘保持在固定放丝点。
    assert page.locator('.edm-carriage').evaluate("""e=>{
        const animations=e.getAnimations({subtree:true});
        const spin=animations.find(a=>a.animationName==='edm-spin').effect.getTiming();
        const x=node=>new DOMMatrix(getComputedStyle(node).transform).e;
        return [0,1,2,3,4].every(n=>{
            for(const a of animations) { a.pause(); a.currentTime=n*spin.duration; }
            return x(e)===40-10*n && x(e)+x(e.querySelector('.edm-edge'))===0;
        });
    }""")
    page.click(step(2))
    assert page.locator('.edm-wire-flow').evaluate("e=>getComputedStyle(e).animationName==='edm-flow'")
    page.click(step(3))
    page.click(auto)
    assert page.get_attribute(auto,'aria-pressed')=='true'
    page.wait_for_selector(step(4)+'[aria-pressed=true]')
    page.click(auto)
    assert page.get_attribute(auto,'aria-pressed')=='false'
    page.click(auto)
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_selector('html[data-motion=reduced]')
    assert active(4) and page.is_disabled(auto) and page.get_attribute(auto,'aria-pressed')=='false'
    sheet()
    card = page.inner_text('.edm-video-card')
    for term in ('魅影—线切割机上丝过程讲解','魅影菜鸡','13:12','BV1UHFjzGEZg','2026-02-03',
                 '本页流程拆解依据视频主题','不虚构原视频未核实的逐字口播或时间码','实际操作请结合原视频与本机说明书'):
        assert term in card,term
    assert page.locator('.edm-video-card a').evaluate('a=>[a.href,a.target,a.rel]')==[
        'https://www.bilibili.com/video/BV1UHFjzGEZg','_blank','noopener']
    for term in ['线切割','上丝','钼丝','导轮','储丝筒','Wire EDM','BV1UHFjzGEZg','魅影']:
        page.keyboard.press('Control+k')
        page.fill('#finder input',term)
        assert page.locator('.matches a[href="#instruments/wire-edm"]').count()==1,term
        page.keyboard.press('Escape')
    for term in ['线切割','上丝','钼丝','WEDM']:
        assert page.evaluate('t=>classifyVideo(t).targetSeries',term)=='machining',term

    for width in (320,360,390,768,980,981,1024,1440):
        page.set_viewport_size(dict(width=width,height=844))
        open_drawing(page,go,route)
        sheet()
        if width==390:
            snap('mobile_wire_edm')
        page.click('[data-edm-view=process]')
        for i in range(6):
            page.locator(step(i)).evaluate('b=>b.click()')
            sheet()
            if width==390 and i==2:
                snap('mobile_wire_edm_thread')
    page.set_viewport_size(dict(width=1440,height=900))
    go('home')
    print('v28 passed: 7 machine parts, 6 threading steps, winding fault, motion, links, search and 8 widths')



def check_v30_dk7735_edm(page, go, snap):
    page.set_viewport_size(dict(width=1440,height=960))
    route='instruments/wire-edm'
    slider=page.locator('.edm-scrubber')
    auto, speed, follow='[data-edm-nav=auto]', '[data-edm-speed]', '[data-edm-follow]'
    def pressed(selector):
        return page.get_attribute(selector,'aria-pressed')=='true'
    def capture(name):
        page.locator('.il-board').evaluate("e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-84,behavior:'instant'})")
        snap('v30_'+name,False)
    def seek(percent):
        slider.evaluate("""(s,p)=>{s.value=p; s.dispatchEvent(new Event('input',{bubbles:true}))}""",percent)
        page.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
        step=sum(percent>=v for v in [14,26,48,72,86])
        assert pressed(f'[data-edm-step="{step}"]'),percent
        status=page.inner_text('.edm-status')
        assert status.startswith(f'{percent}% · ') and status==slider.get_attribute('aria-valuetext'),status
        return status
    def pixels(percent):
        seek(percent)
        # 固定相机，直接比较 WebGL 颜色缓冲。额外统计新出现的蓝色电极丝像素。
        return page.locator('.cad3d-canvas').evaluate("""c=>{
          const gl=c.getContext('webgl2'),p=new Uint8Array(c.width*c.height*4),old=c.previousFrame;
          gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,p);
          c.previousFrame=p;
          let changed=0,blue=0;
          for(let i=0;i<p.length;i+=4) {
            if(old && Math.abs(old[i]-p[i])+Math.abs(old[i+1]-p[i+1])+Math.abs(old[i+2]-p[i+2])>55) changed++;
            if(p[i+2]>175 && p[i+2]>1.45*p[i] && p[i+2]>1.1*p[i+1]) blue++;
          }
          return [changed,blue,gl.getError()];
        }""")
    for key in ('caliper','micrometer'):
        go('instruments/'+key)
        page.wait_for_selector('.cad3d-labels span')
        capture(key+'_metal')
    go(route)
    page.wait_for_selector('.cad3d-labels span')
    # 检查实际模型变换，避免用相机运动或整幅平移冒充排丝。
    assert page.evaluate("""()=>{
      const m=buildInstrument3D('wire-edm');
      const at=progress=>m.update({process:true,step:3,progress},0);
      at(.60);
      const winding=m.groups.find(g=>g.part===0 && g.items.some(i=>Math.abs(i.fraction-.5)<1e-6));
      const coil=winding.items[0], geo=coil.geo, mid=winding.matrix;
      const axis=mid.multiply(coil.matrix).transformPoint({x:0,y:1,z:0,w:0});
      // 旋转体局部 Y 是轴线。取左右轮缘与中央槽底半径，识别 V 槽轮。
      const centers=m.groups.filter(g=>g.part===1).flatMap(g=>g.items)
        .filter(i=>{
          if(Math.abs(i.matrix.m23)<.99999) return false;
          const v=i.geo.vertices, radii=[0,0,0];
          for(let j=0;j<v.length;j+=6) {
            const k=1+Math.sign(v[j+1]);
            radii[k]=Math.max(radii[k],Math.hypot(v[j],v[j+2]));
          }
          return radii[1]>0 && radii[1]<Math.min(radii[0],radii[2]);
        })
        .map(i=>i.matrix);
      at(.68);
      return Math.abs(axis.z)>.99999 && Math.abs(axis.x)<1e-6 && Math.abs(axis.y)<1e-6 &&
        winding.matrix.m43>mid.m43 && winding.matrix.m41===mid.m41 && winding.matrix.m42===mid.m42 &&
        coil.geo===geo && coil.fraction>.8 && centers.length===4 &&
        new Set(centers.map(p=>p.m43)).size===1 && new Set(centers.map(p=>p.m41)).size===2 &&
        new Set(centers.map(p=>p.m42)).size===2;
    }""")
    capture('edm_machine_iso')
    page.click('[data-explode]')
    capture('edm_exploded')
    page.click('[data-explode]')
    page.click('[data-il-view="2d"]')
    check_sheet(page,'.instrument-sheet')
    sheet=page.text_content('.instrument-sheet')
    assert all(s in sheet for s in ['90°','Z 轴','前插摇把','后端驱动电机','侧壁双限位'])
    page.click('[data-edm-view=process]')
    for percent in (82,85,96):
        seek(percent)
        assert page.is_visible('.edm-crank')==(percent<85)
        check_sheet(page,'.instrument-sheet')
    page.click('[data-il-view="3d"]')
    assert pressed(follow) and page.is_disabled(auto)
    assert slider.evaluate('s=>[s.min,s.max,s.step]')==['0','100','0.5']
    for percent in [0,13.5,14,21.5,25.5,26,31,37,43,47.5,48,57,63,69,71.5,72,85.5,86,88,93,95,95.5,100]:
        cue=seek(percent)
        if percent==37: assert '前下导轮 → 工件切缝' in cue
        if percent in (88,93,95): assert '高频 OFF' in page.inner_text('.cad3d-labels')
        if percent>=95.5: assert '高频 ON' in page.inner_text('.cad3d-labels')
    slider.press('Home')
    assert slider.input_value()=='0'
    slider.press('ArrowRight')
    assert slider.input_value()=='0.5'
    slider.press('End')
    assert slider.input_value()=='100'
    slider.blur()
    differences=[]
    for a,b in [(52,68),(30,44)]:
        _,before,error=pixels(a)
        changed,after,error2=pixels(b)
        differences.append((changed,after-before))
        assert not error and not error2 and changed>250 and after>before+80,(a,b,changed,before,after)
        assert pixels(b)[0]==0
    for percent,name in [(60,'winding_mid'),(62,'fault_3d'),(37,'threading_mid'),(47.5,'threading_full'),
                         (82,'tension_crank'),(96,'cutting_3d')]:
        seek(percent)
        if percent==62: page.click('[data-edm-fault="1"]')
        if percent==37: assert page.is_visible('.cad3d-labels .cad-tip')
        if percent==82: assert '开机前必拔摇把' in page.inner_text('.cad3d-labels')
        capture('edm_'+name)
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_selector('html[data-motion=full]')
    seek(100)
    page.click(speed)
    assert pressed(speed) and '0.5×' in page.inner_text(speed)
    page.click(follow)
    assert not pressed(follow)
    page.click(follow)
    page.click(auto)
    assert pressed(auto) and page.inner_text(auto)=='暂停播放'
    page.wait_for_function("()=>+$('.edm-scrubber').value>0 && +$('.edm-scrubber').value<10")
    rect=page.locator('.cad3d-canvas').bounding_box()
    x,y=rect['x']+rect['width']/2,rect['y']+rect['height']/2
    page.mouse.move(x,y)
    page.mouse.down()
    page.mouse.move(x+80,y-35,steps=4)
    page.mouse.up()
    assert not pressed(follow) and pressed(auto)
    page.click(auto)
    paused=slider.input_value()
    page.wait_for_timeout(180)
    assert not pressed(auto) and slider.input_value()==paused
    page.click(speed)
    assert not pressed(speed) and page.inner_text(speed)=='1×'
    seek(99.5)
    page.click(auto)
    page.wait_for_selector(auto+'[aria-pressed=false]')
    assert slider.input_value()=='100'
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_selector('html[data-motion=reduced]')
    page.set_viewport_size(dict(width=390,height=844))
    go(route)
    page.click('[data-edm-view=process]')
    seek(37)
    capture('mobile_edm')
    for width in [320,360,390,768,980,981,1024,1440]:
        page.set_viewport_size(dict(width=width,height=844))
        for percent in [0,21,42,63,82,96]:
            seek(percent)
            assert page.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth &&
              [...document.querySelectorAll('.edm-process button,.edm-timeline')].every(e=>e.scrollWidth<=e.clientWidth+1)"""),(width,percent)
    page.set_viewport_size(dict(width=1440,height=900))
    go('home')
    print('v30 DK7735 passed, (changed pixels, blue gain) for winding and threading:',differences)


def check_v31_dk7735_layout(page, go, snap):
    page.set_viewport_size(dict(width=1440,height=960))
    go('instruments/wire-edm')
    page.wait_for_selector('.cad3d-labels span')

    def capture(name):
        page.locator('.il-board').evaluate("e=>scrollTo({top:e.getBoundingClientRect().top+scrollY-84,behavior:'instant'})")
        snap('v31_'+name,False)

    def seek(percent):
        page.locator('.edm-scrubber').evaluate("""(s,p)=>{
            s.value=p; s.dispatchEvent(new Event('input',{bubbles:true}));
            return new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        }""",percent)
        assert page.inner_text('.edm-status').startswith(f'{percent}% · ')

    keywords=page.evaluate("instruments.find(t=>t.id==='wire-edm').keywords.split(' ')")
    assert {'上丝按钮','运丝按钮','张紧轮','紧丝轮','维度','DK7735'} <= set(keywords)
    for i,title,terms,name in [
        (3,'04 张紧轮与紧丝机构',['储丝筒与立柱之间的走丝走廊','垂直轴 V 槽','后下导轮'],'tensioner'),
        (6,'07 上丝按钮与高频电源',['床身前左角','上丝/运丝按钮盒','绿开、红停','右侧独立高频脉冲电源柜'],'buttons')]:
        page.click(f'button[data-edm-part="{i}"]')
        assert page.inner_text('.il-plate strong')==title
        detail=page.inner_text('.il-plate output')
        assert all(term in detail for term in terms),detail
        capture('edm_part_'+name)

    # 检查投影锚点对应的实体及按压、发光与拔柄动作。
    assert page.evaluate("""()=>{
        const m=buildInstrument3D('wire-edm');
        function at(p) {
            m.update({process:true,progress:p,step:[.14,.26,.48,.72,.86].filter(n=>p>=n).length},0);
            return m.labels[0].group;
        }
        const green=at(.60), down=green.matrix.m43;
        const red=at(.85), crank=m.labels[1].group, out=crank.matrix.m43;
        const roller=at(.78), active=roller.matrix, up=red.matrix.m43;
        if(green.part!==6 || red.part!==6 || green.matrix.m41>=red.matrix.m41 ||
           red.matrix.m41>=-36 || green.matrix.m43<45 || out-crank.matrix.m43<15 ||
           roller.part!==3 || active.m41<=-36 || active.m41>=-9 || active.m42>=13) return false;
        const lit=g=>g.items.some(i=>i.material.emissive>0);
        for(const p of [0,.14,.255,.26,.4,.475,.48,.6,.715,.72,.78,.805,.81,.85,.855,.86,.95,.952,1]) {
            at(p);
            const run=p>=.48 && p<.81 || p>=.86;
            if(lit(green)!==run || lit(red)===run || (green.matrix.m43<down+.1)!==run ||
               (red.matrix.m43<up-.1)!==(p>=.81 && p<.86) || (p>=.86 && crank.visible)) return false;
            if(p<=.72 && roller.matrix.m43-active.m43<3) return false;
        }
        // 根据轮缘、槽底与管面法线还原竖轴轮和丝心的接触点。
        const groove=roller.items.find(item=>{
            const v=item.geo.vertices, r=[0,0,0];
            for(let i=0;i<v.length;i+=6) {
                const k=1+Math.sign(v[i+1]);
                r[k]=Math.max(r[k],Math.hypot(v[i],v[i+2]));
            }
            return Math.abs(r[1]-2.85)<1e-6 && r[1]<Math.min(r[0],r[2]);
        });
        if(!groove || Math.abs(active.multiply(groove.matrix).m22)<.999) return false;
        at(.72);
        const spans=m.groups.filter(g=>g.part===1 && Math.abs(g.matrix.m13)>.01);
        at(.78);
        return spans.length===2 && spans.every(g=>Math.abs(g.matrix.m13)<1e-6) &&
            spans.some(g=>{
                const v=g.items[0].geo.vertices;
                return Math.hypot(v[0]-.42*v[3]-active.m41,v[1]-.42*v[4]-active.m42,
                    v[2]-.42*v[5]+2.85+.42-active.m43)<1e-5;
            });
    }""")
    page.click('[data-edm-view=process]')
    for percent,cue,caption,name in [
        (60,'按床身前左角上丝按钮 · 单层排丝','上丝按钮 · 运丝启动','winding_btn'),
        (78,'自动张紧 · 筒柱间张紧轮压丝','张紧轮 · 自动张紧','tension_active'),
        (85,'近限位按停 · ⚠ 开机前必拔摇把','⚠ 开机前必拔摇把','crank_out')]:
        seek(percent)
        assert cue in page.inner_text('.edm-status') and caption in page.inner_text('.cad3d-labels')
        assert '床身前左角上丝按钮' in page.inner_text('.il-plate output')
        capture('edm_'+name)
    page.click('[data-edm-view=machine]')
    page.click('[data-il-view="2d"]')
    check_sheet(page,'.instrument-sheet')
    for text in ('张紧轮','上丝按钮盒（绿开 / 红停）','高频电源柜'):
        assert text in page.text_content('.instrument-sheet')
    capture('edm_2d_check')
    page.set_viewport_size(dict(width=390,height=844))
    page.click('[data-il-view="3d"]')
    page.click('[data-edm-view=process]')
    for percent in (60,81,85,78):
        seek(percent)
        assert page.evaluate('Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth')
    capture('mobile_edm')
    page.set_viewport_size(dict(width=1440,height=900))
    go('home')
    print('v31 DK7735 passed: tensioner contact, local start/stop, crank withdrawal, 2D and mobile')


def sample_cad(page, reference=None):
    canvas='.cad3d-canvas'
    # 在渲染帧之后直接读 WebGL 缓冲，排除背景、文字和工具条造成的假阳性。
    page.wait_for_function("""()=>{
      const c=document.querySelector('.cad3d-canvas'),dpr=Math.min(devicePixelRatio,2);
      return c && c.width===Math.round(c.clientWidth*dpr) && c.height===Math.round(c.clientHeight*dpr);
    }""")
    stats=page.locator(canvas).evaluate("""async (c,reference)=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const gl=c.getContext('webgl2'), w=c.width,h=c.height, pixels=new Uint8Array(w*h*4);
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels);
      // GPU 多重采样的个别边缘通道可能相差一个色阶。比较真实缓冲，保留可定位的误差量。
      let changed=0,delta=0,peak=0;
      if(reference==='save') c.reference=pixels;
      if(reference==='compare') for(let i=0;i<pixels.length;i+=4) {
        let diff=0;
        for(let j=i;j<i+4;j++) diff+=Math.abs(c.reference[j]-pixels[j]);
        if(diff) changed++;
        peak=Math.max(peak,diff);
        delta+=diff;
      }
      const colors=new Set();
      let count=0,sum=0,sq=0,hash=0,red=0,blue=0,fire=0;
      for(let i=0;i<pixels.length;i+=4) {
        const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
        if(!pixels[i+3]) continue;
        const rgb=(r<<16)|(g<<8)|b, light=(r+g+b)/3;
        hash=(Math.imul(hash,31)+rgb+i)|0;
        colors.add(rgb); count++; sum+=light; sq+=light*light;
        if(r>175 && r>1.65*g && r>1.45*b) red++;
        if(b>175 && b>1.6*r && b>1.18*g) blue++;
        if(r>215 && g>115 && b<110) fire++;
      }
      return {hash,red,blue,fire,count,changed,delta,peak,colors:colors.size,sd:Math.sqrt(sq/count-(sum/count)**2),
              coverage:count/(w*h),error:gl.getError(),dpr:w/c.clientWidth};
    }""",reference)
    assert stats['error']==0 and stats['coverage']>.015 and stats['colors']>100 and stats['sd']>12,stats
    assert stats['dpr']<=2.01,stats
    assert page.locator('.cad3d-labels').evaluate("""layer=>{
      const area=layer.getBoundingClientRect();
      const boxes=[...layer.children].map(e=>e.getBoundingClientRect());
      return boxes.length>0 && boxes.every((b,i)=>b.left>=area.left && b.top>=area.top &&
        b.right<=area.right && b.bottom<=area.bottom && boxes.slice(i+1).every(o=>
          b.right<=o.left || b.left>=o.right || b.bottom<=o.top || b.top>=o.bottom));
    }""")
    return stats


def pick_cad_part(page, index):
    # 从当前标注还原画布锚点，先切到其他部件，再点实体验证拾取。
    pos=page.locator('.cad3d-labels span').evaluate('''e=>{
        const r=e.getBoundingClientRect(),c=document.querySelector('.cad3d-canvas').getBoundingClientRect();
        const angle=parseFloat(e.style.getPropertyValue('--angle')),d=parseFloat(e.style.getPropertyValue('--length'));
        return {x:r.left+r.width/2+d*Math.cos(angle)-c.left,y:r.top+r.height/2+d*Math.sin(angle)-c.top};
    }''')
    page.click(f'button[data-edm-part="{(index+1)%7}"]')
    page.locator('.cad3d-canvas').click(position=pos)
    assert page.get_attribute(f'button[data-edm-part="{index}"]','aria-pressed')=='true',(page.url,index,pos)


def check_v32_cnc_lathe(page, go, snap):
    def seek(p):
        page.locator('.edm-scrubber').evaluate("""(s,p)=>{
            s.value=p; s.dispatchEvent(new Event('input',{bubbles:true}));
        }""",p)
        expected=sum(p>=b for b in breaks)
        assert page.get_attribute(f'[data-edm-step="{expected}"]','aria-pressed')=='true'
        assert page.is_visible('.edm-quality')==(expected==fault)
        assert page.inner_text('.edm-status').startswith(f'{p}% · ')
    def capture(name):
        page.locator('.il-board').evaluate("e=>scrollTo({top:e.getBoundingClientRect().top+scrollY-78,behavior:'instant'})")
        snap('v32_'+name,False)

    for key,guide,bv,term,breaks,fault,preview in [
        ('cnc-mill','m-03','BV1es4beYEZ1','分中棒',[16,30,52,66,82],2,40.5),
        ('lathe','m-06','BV1nt4y1L7oP','卡盘扳手',[18,34,50,66,86],0,13.5)
    ]:
        mill=key=='cnc-mill'
        name='cnc' if mill else 'lathe'
        route='instruments/'+key
        page.set_viewport_size(dict(width=1440,height=1000))
        go('machining/'+guide)
        page.click(f'.mach-detail a[href="#{route}"]')
        page.wait_for_selector(f'[data-tool="{key}"]')
        assert page.get_attribute('.il-plate a','href')=='#machining/'+guide
        card=page.inner_text('.edm-video-card')
        for text in [bv,'依据视频主题','不虚构原视频未核实的逐字口播或时间码',
                     '上帝叫我人才' if mill else '鹰眼的大舅子','05:18' if mill else '06:50',
                     '立式加工中心（VMC）' if mill else '卧式车床（CA6140 / 数车）']:
            assert text in card,text
        assert page.locator('.edm-video-card a').evaluate('a=>[a.href,a.target,a.rel]')==[
            'https://www.bilibili.com/video/'+bv,'_blank','noopener']
        for query in (term,bv,'G54' if mill else 'CA6140'):
            page.keyboard.press('Control+k')
            page.fill('#finder input',query)
            assert page.locator(f'.matches a[href="#{route}"]').count()==1,query
            page.keyboard.press('Escape')
        base=sample_cad(page)
        snap('v32_'+name+'_iso')
        page.click('[data-explode]')
        assert sample_cad(page)['hash']!=base['hash']
        page.click('[data-explode]')
        for i in range(7):
            page.click(f'button[data-edm-part="{i}"]')
            sample_cad(page)
            assert page.inner_text('.cad3d-labels') in page.inner_text('.il-plate strong')
        pick_cad_part(page,6)
        page.click('[data-il-view="2d"]')
        for i in range(7):
            page.click(f'g[data-edm-part="{i}"] text')
            assert page.get_attribute(f'button[data-edm-part="{i}"]','aria-pressed')=='true'
            check_sheet(page,'.instrument-sheet')
        page.click('[data-edm-view=process]')
        for i in range(6):
            page.click(f'[data-edm-step="{i}"]')
            check_sheet(page,'.instrument-sheet')
            assert page.inner_text('.il-plate strong')==page.inner_text(f'[data-edm-step="{i}"]')
            assert page.text_content('.readout') in page.inner_text('.edm-status')
        page.click('[data-il-view="3d"]')
        assert page.is_disabled('[data-edm-nav=auto]')
        for p in [0,*[v for b in breaks for v in (b-.5,b)],100]:
            seek(p)
            sample_cad(page)
        for a,b in ([(33,40.5),(55,59),(75,79.5),(85,97)] if mill else [(3,15),(22,29),(36,45),(67,81),(88,98)]):
            seek(a)
            before=sample_cad(page)
            seek(b)
            after=sample_cad(page)
            assert before['hash']!=after['hash'] and after['hash']==sample_cad(page)['hash'],(key,a,b)
        seek(preview)
        good=sample_cad(page,"save")
        if mill:
            assert '甩开' in page.inner_text('.edm-status')
            capture('cnc_edgefinder')
        else:
            assert '必拔卡盘扳手' in page.inner_text('.edm-status')
        page.click('[data-edm-fault="1"]')
        bad=sample_cad(page)
        assert bad['hash']!=good['hash'] and bad['red']>good['red'],(bad,good)
        assert '飞出' in page.inner_text('.il-plate output') and '⚠' in page.inner_text('.cad3d-labels')
        capture('cnc_fault' if mill else 'lathe_chuckkey_fault')
        page.click('[data-edm-fault="0"]')
        restored=sample_cad(page,"compare")
        assert restored['changed']<=8 and restored['delta']<=64,(key,good,bad,restored)
        print(key,'fault reset: changed pixels / total RGBA difference',restored['changed'],restored['delta'])
        if not mill:
            seek(81)
            capture('lathe_turning')
        for width in (320,360,390,768,980,981,1024,1440):
            page.set_viewport_size(dict(width=width,height=844))
            seek(preview)
            page.click('[data-edm-fault="1"]')
            sample_cad(page)
            assert page.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth &&
                [...document.querySelectorAll('.il-tabs a,.edm-process button,.edm-timeline')].every(e=>e.scrollWidth<=e.clientWidth+1)"""),(key,width)
            page.click('[data-edm-fault="0"]')
            if width==390 and mill:
                capture('mobile_cnc')
        page.click('.il-plate a')
        page.wait_for_function('hash=>location.hash===hash',arg='#machining/'+guide)
        page.wait_for_selector('.mach-detail')
    page.set_viewport_size(dict(width=1440,height=900))
    go('home')
    print('v32 passed: CNC and lathe parts, diagrams, motion, faults, cards, search, links and 8 widths')


def check_v33_drill_tig(page, go, snap):
    def seek(p):
        page.locator('.edm-scrubber').evaluate("""(s,p)=>{
            s.value=p; s.dispatchEvent(new Event('input',{bubbles:true}));
        }""",p)
        step=sum(p>=n for n in breaks)
        assert page.get_attribute(f'[data-edm-step="{step}"]','aria-pressed')=='true'
        assert page.is_visible('.edm-quality')==(step==fault)
        assert page.inner_text('.edm-status').startswith(f'{p}% · ')
        assert page.text_content('.readout') in page.inner_text('.edm-status')

    def capture(name):
        page.locator('.il-board').evaluate("e=>scrollTo({top:e.getBoundingClientRect().top+scrollY-78,behavior:'instant'})")
        snap('v33_'+name,False)

    for key,guide,bv,title,author,duration,term,breaks,fault,preview in [
        ('drill-press','m-04','BV11t411D7tJ','钳工-钻孔','篱下旁观者','05:57','Z4116',[16,34,50,70,86],1,29.5),
        ('tig-welder','m-11','BV1eS4y1p78d','焊工科目二-氩弧焊操作要点','鲁班大课堂','13:52','滞后停气',[16,30,48,62,86],2,43.5)
    ]:
        tig=key=='tig-welder'
        name='tig' if tig else 'drill'
        route='instruments/'+key
        page.set_viewport_size(dict(width=1440,height=1000))
        go('machining/'+guide)
        page.click(f'.mach-detail a[href="#{route}"]')
        page.wait_for_selector(f'[data-tool="{key}"]')
        assert page.get_attribute('.il-plate a','href')=='#machining/'+guide
        card=page.inner_text('.edm-video-card')
        for text in [bv,title,author,duration,'依据视频主题','不虚构原视频未核实的逐字口播或时间码',
                     '4130 钢管车架 TIG 氩弧焊标准工艺' if tig else '立式台钻精孔加工及车间安全规程']:
            assert text in card,text
        assert page.locator('.edm-video-card a').evaluate('a=>[a.href,a.target,a.rel]')==[
            'https://www.bilibili.com/video/'+bv,'_blank','noopener']
        for query in (term,bv,'马鞍口' if tig else '禁戴手套'):
            page.keyboard.press('Control+k')
            page.fill('#finder input',query)
            assert page.locator(f'.matches a[href="#{route}"]').count()==1,query
            page.keyboard.press('Escape')
        assert page.locator('.edm-parts button').count()==7 and page.locator('.edm-steps button').count()==6
        iso=sample_cad(page)
        capture(name+'_iso')
        page.click('[data-explode]')
        assert sample_cad(page)['hash']!=iso['hash']
        page.click('[data-explode]')
        for i in range(7):
            page.click(f'button[data-edm-part="{i}"]')
            sample_cad(page)
            assert page.inner_text('.cad3d-labels') in page.inner_text('.il-plate strong')
            pick_cad_part(page,i)
        gl=page.locator('.cad3d-canvas').evaluate_handle("c=>c.getContext('webgl2')")
        page.click('[data-il-view="2d"]')
        assert gl.evaluate('gl=>gl.isContextLost()')
        assert page.get_attribute('.instrument-sheet','viewBox')=='0 0 920 440'
        for i in range(7):
            page.click(f'g[data-edm-part="{i}"] text.small')
            assert page.get_attribute(f'button[data-edm-part="{i}"]','aria-pressed')=='true'
            check_sheet(page,'.instrument-sheet')
        page.click('[data-edm-view=process]')
        for i in range(6):
            page.click(f'[data-edm-step="{i}"]')
            check_sheet(page,'.instrument-sheet')
            assert page.inner_text('.il-plate strong')==page.inner_text(f'[data-edm-step="{i}"]')
        seek(preview)
        page.click('[data-edm-fault="1"]')
        assert '⚠' in page.inner_text('.edm-status')
        check_sheet(page,'.instrument-sheet')
        page.click('[data-il-view="3d"]')
        assert page.is_disabled('[data-edm-nav=auto]')
        assert '⚠' in page.inner_text('.cad3d-labels')
        page.click('[data-edm-fault="0"]')
        for p in [0,*[v for n in breaks for v in (n-.5,n)],100]:
            seek(p)
            sample_cad(page)
        for a,b in ([(4,13),(17,28),(31,43),(49,59),(65,81),(90,100)] if tig else
                    [(18,30),(35,43),(54,55.5),(61,67),(71,79),(92,99)]):
            seek(a)
            sample_cad(page,'save')
            seek(b)
            delta=sample_cad(page,'compare')
            assert delta['changed']>50 and delta['hash']==sample_cad(page)['hash'],(key,a,b,delta)
        seek(preview)
        good=sample_cad(page,'save')
        page.click('[data-edm-fault="1"]')
        bad=sample_cad(page,'compare')
        assert bad['changed']>100 and bad['hash']!=good['hash'],(good,bad)
        assert '⚠' in page.inner_text('.cad3d-labels')
        assert ('气孔' if tig else '甩飞') in page.inner_text('.il-plate output')
        capture(name+'_fault')
        page.click('[data-edm-fault="0"]')
        reset=sample_cad(page,'compare')
        # 同时限制单像素和全帧的 RGBA 误差，避免抗锯齿舍入掩盖残留的故障颜色。
        assert reset['peak']<=4 and reset['delta']<=64,reset
        print(key,'fault changed pixels',bad['changed'],'reset',reset['changed'],reset['delta'])
        if tig:
            seek(61.5)
            assert page.locator('.tacks circle').evaluate_all('es=>es.every(e=>e.style.opacity==="1")')
            seek(80.5)
            assert page.locator('.seam circle').evaluate_all('es=>es.filter(e=>e.style.opacity==="1").length')==30
            sample_cad(page)
            capture('tig_welding')
            for p,shield,arc in [(85.5,'1','1'),(86,'1','0'),(95.5,'1','0'),(100,'0','0')]:
                seek(p)
                assert page.evaluate('[ $(".shield").style.opacity,$(".plasma").style.opacity ]')==[shield,arc]
        else:
            seek(0)
            assert '⚠ 严禁戴手套防卷入' in page.inner_text('.edm-status')
            seek(79)
            sample_cad(page)
            capture('drill_ream')
        for width in (320,360,390,768,980,981,1024,1440):
            page.set_viewport_size(dict(width=width,height=844))
            seek(preview)
            page.click('[data-edm-fault="1"]')
            sample_cad(page)
            assert page.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth &&
                [...document.querySelectorAll('.il-tabs a,.edm-process button,.edm-timeline')].every(e=>e.scrollWidth<=e.clientWidth+1)"""),(key,width)
            page.click('[data-edm-fault="0"]')
            if width==390 and tig:
                seek(80.5)
                sample_cad(page)
                capture('mobile_tig')
        page.click('.il-plate a')
        page.wait_for_function('hash=>location.hash===hash',arg='#machining/'+guide)
        page.wait_for_selector('.mach-detail')
    page.set_viewport_size(dict(width=1440,height=900))
    go('home')
    print('v33 passed: drill press and TIG, diagrams, WebGL, faults, search, videos, links and 8 widths')

def check_v29_3d_models(page,go,snap):
    page.set_viewport_size(dict(width=1440,height=900))
    canvas='.cad3d-canvas'
    def sample():
        return sample_cad(page)

    def change(selector,previous):
        page.click(selector)
        current=sample()
        assert previous['hash']!=current['hash'],(selector,previous,current)
        return current

    def adjust(v):
        page.locator('.il-range input').evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input'))}",v)
        return sample()

    ids=page.evaluate('instruments.map(t=>t.id)')
    assert len(ids)==15
    for key in ids:
        go('instruments/'+key)
        assert page.inner_text('.il-view-switch [aria-pressed=true]')=='3D 实体模型'
        assert page.is_visible(canvas) and not page.is_visible('.il-scroll')
        frame=sample()
        assert page.locator('.cad3d-labels span').count()
        if key in ['caliper','micrometer','wire-edm']:
            snap('v29_3d_'+key.replace('-','_'))
        if key=='caliper':
            assert adjust(0)['hash']!=adjust(35)['hash']
            old=page.locator(canvas).evaluate_handle("c=>c.getContext('webgl2')")
            page.click('[data-il-view="2d"]')
            assert old.evaluate('gl=>gl.isContextLost()')
            assert '35.00 mm' in page.inner_text('.il-plate strong')
            page.click('[data-il-view="3d"]')
            sample()
            assert '35.00 mm' in page.inner_text('.cad3d-labels')
        elif key=='micrometer':
            change('.il-force',frame)
        elif key=='bore-gauge':
            assert len({adjust(v)['hash'] for v in [-12,0,12]})==3
        elif not page.evaluate("id=>instruments.find(t=>t.id===id).kind==='machine'", key):
            if key=='dial-indicator':
                assert adjust(0)['hash']!=adjust(180)['hash']
                frame=sample()
            for i in [1,2]:
                frame=change(f'.il-control [data-mode="{i}"]',frame)
            if key=='cmm':
                assert 'Ø0.05' in page.inner_text('.cad3d-labels')
                snap('v29_3d_cmm')

    go('instruments/wire-edm')
    frame=sample()
    rect=page.locator(canvas).bounding_box()
    x,y=rect['x']+rect['width']/2,rect['y']+rect['height']/2
    page.mouse.move(x,y)
    page.mouse.down()
    page.mouse.move(x+125,y-58,steps=8)
    page.mouse.up()
    rotated=sample()
    assert rotated['hash']!=frame['hash']
    page.mouse.wheel(0,-110)
    page.wait_for_timeout(100)
    frame=sample()
    assert frame['hash']!=rotated['hash']
    for sel in ['[data-zoom="0.8"]','[data-zoom="1.25"]','[data-cad-view=front]',
                '[data-cad-view=top]','[data-cad-view=iso]','[data-explode]']:
        frame=change(sel,frame)
    snap('v29_3d_wire_edm_exploded')
    frame=change('[data-explode]',frame)
    for i in range(1,7):
        frame=change(f'button[data-edm-part="{i}"]',frame)
        assert page.inner_text('.cad3d-labels') in page.inner_text('.il-plate strong')
    frame=change('[data-edm-view=process]',frame)
    assert '高频 OFF' in page.inner_text('.cad3d-labels')
    for i in range(1,6):
        prev=frame
        frame=change(f'[data-edm-step="{i}"]',prev)
        if i==3:
            fault=change('[data-edm-fault="1"]',frame)
            assert fault['red']>frame['red']+100,(fault,frame)
            snap('v29_3d_wire_edm_fault')
            assert change('[data-edm-fault="0"]',fault)['hash']==frame['hash']
        if i==2:
            assert '闭环电极丝' in page.inner_text('.cad3d-labels') and frame['blue']>prev['blue'],(frame,prev)
            snap('v29_3d_wire_edm_thread')
        if i==5:
            assert frame['fire']>prev['fire'] and frame['blue']>prev['blue'],(frame,prev)
            assert frame['hash']==sample()['hash']
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_selector('html[data-motion=full]')
    assert sample()['hash']!=sample()['hash']
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_selector('html[data-motion=reduced]')
    old=page.locator(canvas).evaluate_handle("c=>c.getContext('webgl2')")
    go('instruments/wire-edm')
    assert old.evaluate('gl=>gl.isContextLost()')
    page.set_viewport_size(dict(width=390,height=844))
    sample()
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    snap('v29_3d_mobile')
    page.set_viewport_size(dict(width=1440,height=900))
    # 模拟无 WebGL2 的浏览器，确认仍可打开完整图纸。
    page.evaluate("""()=>{window.savedContext=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(kind,...args){
        return kind==='webgl2'?null:savedContext.call(this,kind,...args);
      }}""")
    try:
        go('instruments/caliper')
        assert '2D 精密图纸' in page.inner_text('.cad3d-viewport')
        page.click('[data-il-view="2d"]')
        check_sheet(page,'.instrument-sheet')
    finally:
        page.evaluate('HTMLCanvasElement.prototype.getContext=savedContext;delete window.savedContext')
    go('home')
    print(f'v29 passed: {len(ids)} shaded WebGL2 models, controls, wire states, motion, release and fallback')



def check_v26_presentation(page, go, snap):
    press = page.keyboard.press
    dialog = page.locator("dialog.series-present[open]")
    workflows = page.evaluate("Object.keys(seriesWorkflows)")
    assert len(workflows) == 8
    for slug in workflows:
        go(f"series/{slug}/1")
        press("ArrowRight")
        assert page.url.endswith(f"#series/{slug}/2")
        page.click("[data-present]")
        assert dialog.locator('[data-workflow-stage="2"]').is_visible()
        assert dialog.locator(".ex-cards p:visible").count() == 3
        assert not dialog.locator(".stage-videos").is_visible()
        press("Space")
        assert dialog.locator("[data-play]").is_disabled()
        assert dialog.locator('[data-workflow-stage="2"]').is_visible()
        dialog.locator('[data-nav="1"]').click()
        assert dialog.locator('[data-workflow-stage="3"]').is_visible()
        if slug == "machining":
            for key in ("3", "1", "2"):
                press(key)
                assert dialog.locator(".workflow-svg").get_attribute("data-submode") == str(int(key)-1)
            assert dialog.locator(".workflow-svg").bounding_box()["width"] > 1080
            snap("series_present_mode", False)
        assert dialog.evaluate("d=>d.scrollWidth<=d.clientWidth && !d.getAnimations({subtree:true}).length")
        press("Escape")
        page.wait_for_selector('.series-studio > .series-player [data-workflow-stage="3"]')
        assert page.evaluate("document.activeElement === $('[data-present]')")
        assert page.url.endswith(f"#series/{slug}/3")
        if slug == "machining":
            assert "H7/k6" in page.inner_text(".series-stage h2")
        page.click("[data-present]")
        press("ArrowLeft")
        dialog.locator('[data-act="close"]').click()
        page.wait_for_selector('.series-studio > .series-player [data-workflow-stage="2"]')
        assert page.evaluate("slug=>readSeriesProgress()[slug].lastStage===2",slug)

    go("series/machining/1")
    assert page.evaluate("""() => ['textarea','select','button'].every(tag=>{
        const field=document.createElement(tag);
        if(tag==='button') field.setAttribute('dialog','');
        $('.series-studio').append(field);
        field.focus();
        const ignored=field.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
        field.remove();
        return ignored;
    })""")
    page.locator(".series-check input").first.focus()
    press("ArrowRight")
    press("Control+k")
    page.wait_for_selector("#finder input")
    press("ArrowRight")
    press("Escape")
    assert page.url.endswith("#series/machining/1")
    page.locator("main").focus()
    press("ArrowLeft")
    assert page.url.endswith("#series/machining/6")
    press("ArrowRight")
    assert page.url.endswith("#series/machining/1")
    page.emulate_media(reduced_motion="no-preference")
    page.wait_for_function("!$('.series-player [data-play]').disabled")
    press("Space")
    assert page.is_visible('[data-play][aria-pressed=true]')
    page.click("[data-present]")
    press("Space")
    assert dialog.locator('[data-play][aria-pressed=false]').count() == 1
    press("Space")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_function("$('.series-present [data-play]').disabled")
    assert dialog.locator('[data-play][aria-pressed=false]').count() == 1
    press("Escape")
    page.wait_for_selector(".series-studio > .series-player")

    for width in (320, 360, 390, 768, 980, 981, 1024, 1440):
        page.set_viewport_size(dict(width=width, height=844))
        for route in ("series/ev/2", "series/machining/3"):
            go(route)
            page.click("[data-present]")
            assert dialog.evaluate("""d=>[d,d.querySelector('.sheet-scroll'),...d.querySelectorAll('button')]
                .every(e=>e.scrollWidth<=e.clientWidth)"""),(width,route)
            if width == 390 and route == "series/machining/3":
                snap("mobile_present", False)
            press("Escape")
            page.wait_for_selector(".series-studio > .series-player")

    for width, height in [(1440,900), (390,844)]:
        page.set_viewport_size(dict(width=width, height=height))
        for n, stage in enumerate([1]*3 + [2]*2 + [3]*2 + [4]*5 + [6]*3, 1):
            go(f"machining/m-{n:02}")
            card = page.locator(".mach-preview")
            assert card.locator(".workflow-svg").get_attribute("data-workflow-stage") == str(stage)
            assert card.locator("a").first.get_attribute("href") == f"#series/machining/{stage}"
            assert card.locator("[data-mini-mode]").count() == (3 if stage == 3 else 0)
            check_sheet(page, ".mach-preview .workflow-svg")
            assert card.evaluate("c=>!c.getAnimations({subtree:true}).length")
            if stage == 3:
                for i, fit, gap in [(0,"g6","+7 … +41"), (2,"p6","-35 … -1"), (1,"k6","-15 … +19")]:
                    card.locator(f'[data-mini-mode="{i}"]').click()
                    drawing = card.locator(".workflow-svg").text_content()
                    assert "H7/" + fit in drawing and gap in drawing
                    check_sheet(page, ".mach-preview .workflow-svg")
                if width == 390:
                    card.locator(".sheet-toggle").click()
                    assert card.locator(".sheet-scroll").evaluate("s=>s.scrollWidth>s.clientWidth")
                    card.locator(".sheet-toggle").click()
                if n == 6:
                    card.evaluate("c=>c.scrollIntoView({block:'center'})")
                    snap("mobile_mach_svg" if width == 390 else "machining_detail_svg", False)
    press("ArrowRight")
    assert page.url.endswith("#machining/m-15")
    page.set_viewport_size(dict(width=1440,height=900))
    go("home")
    print("v26 passed: 8 studios, modal controls and keyboard, 15 machining guides, both fit previews")


def check_v25_all_articles(page, go, snap):
    card = page.locator(".article-visual")
    svg = card.locator(".av-sheet")
    modes = card.locator("[data-av-mode]")
    result = card.locator(".av-result")
    series = card.locator('a[href^="#series/"]')
    layers = ["chassis", "braking", "testing", "suspension", "machining", "aero"]
    cases = [
        ("chassis", 6), ("chassis", 3), ("suspension", 0), ("suspension", 3),
        ("chassis", 3), ("chassis", 0), ("braking", 3), ("aero", 0),
        ("testing", 4), ("testing", 3), ("aero", 0), ("aero", 0), ("testing", 0)
    ]
    sliders = {
        2: ([0, 5, 45, 90, 60], "%"), 5: ([20, 40, 30], " mm"),
        7: ([20, 32, 33, 120, 60], " km/h"), 10: ([18, 36, 90, 72], " km/h"),
        11: ([0.9, 1.125, 1.5, 1.2], " m²"), 12: ([0, 15, 240, 60], " Pa")
    }

    def check_drawing():
        check_sheet(page, ".article-visual .av-sheet")
        assert card.evaluate("""c=>document.documentElement.dataset.motion==='reduced' &&
            !c.getAnimations({subtree:true}).length && c.scrollWidth<=c.clientWidth &&
            !/undefined|NaN|Infinity/.test(c.innerHTML)"""), page.url

    for width, height in [(1440, 940), (390, 844)]:
        page.set_viewport_size(dict(width=width, height=height))
        for i, (slug, count) in enumerate(cases):
            go(f"article/{i}")
            assert page.locator(".reading-guide + .article-visual").count() == 1
            assert svg.get_attribute("viewBox") == "0 0 840 340"
            assert series.get_attribute("href") == "#series/" + slug
            calc = page.evaluate("i=>articles[i].linkedTool", i)
            assert card.locator(".av-links a").evaluate_all("els=>els.map(a=>a.hash)") == [
                "#series/" + slug, f"#calc/{calc}", "#quiz", "#onboarding"]
            assert modes.count() == count
            assert card.locator('input[type="range"]').count() == (count == 0)
            check_drawing()
            states, drawings = set(), set()
            for j in range(count):
                modes.nth(j).click()
                assert modes.nth(j).get_attribute("aria-pressed") == "true"
                assert card.locator('[data-av-mode][aria-pressed=true]').count() == 1
                states.add(result.inner_text())
                if i == 0:
                    assert series.get_attribute("href") == "#series/" + layers[j]
                    assert modes.nth(j).get_attribute("aria-label") in result.inner_text()
                elif i == 1:
                    assert ["分工表", "预算表", "试制件"][j] in svg.text_content()
                    drawings.add(svg.text_content())
                elif i in (3, 4, 6):
                    assert svg.locator(".workflow-svg").get_attribute("data-submode") == str(j)
                    if i == 3:
                        assert "瞬心 IC" in svg.text_content()
                        drawings.add(svg.locator(".pulse").get_attribute("cx"))
                    else:
                        assert (["弯曲", "侧载", "前俯"] if i == 4 else ["70%", "60%", "50%"])[j] in svg.text_content()
                        drawings.add(svg.locator("path").evaluate_all("els=>els.map(p=>p.getAttribute('d')).join()"))
                elif i == 9:
                    stage = svg.locator(".workflow-svg").get_attribute("data-workflow-stage")
                    assert stage == ["3", "5", "6"][j]
                    drawings.add(stage)
                elif i == 8:
                    assert ["保留", "降压", "升压", "减小负外倾"][j] in result.inner_text()
                    assert svg.text_content().count("°C") == 4
                    drawings.add(tuple(svg.locator("rect[rx]").evaluate_all("els=>els.map(e=>e.getAttribute('fill'))")))
                check_drawing()
            assert len(states) == count
            if i != 0:
                assert len(drawings) == count
            if i == 0:
                modes.first.press("Enter")
                assert series.get_attribute("href") == "#series/chassis"
            if not count:
                slider = card.locator('input[type="range"]')
                slider.focus()
                values, unit = sliders[i]
                for v in values:
                    before = svg.inner_html()
                    slider.fill(str(v))
                    assert slider.evaluate("s=>s===document.activeElement") and svg.inner_html() != before
                    assert card.locator("output").inner_text() == str(v) + unit
                    labels = svg.locator("text").all_text_contents()
                    if i == 2:
                        f = 300 * 9.81 / 4
                        loss = 2 * .00028 * (f * v / 100)**2
                        assert f"{2*f*(1.85-.00028*f)-loss:.1f} N" in labels
                        assert ("<" in result.inner_text()) == (v > 0)
                    elif i == 5:
                        assert f"抗弯刚度 × {2*(v/20)**2-1:.2f}" == labels[-1]
                        assert svg.evaluate("""s=>[...s.querySelectorAll('circle')].every(c=>{
                            const r=c.r.baseVal.value, w=+c.getAttribute('stroke-width');
                            return Math.abs(2*r*w-2500)<.01 && r+w/2<=100;
                        })""")
                    elif i == 7:
                        force = .5 * 1.225 * (v/3.6)**2 * 2.4
                        assert f"{force:.1f} N" in labels and "32.2 km/h" in labels
                        assert ("小" if v <= 32 else "大") in result.inner_text()
                    elif i == 10:
                        assert labels[-1] == f"{30*(v/36)**2:g} N" and labels[2] == "30 N"
                    elif i == 11:
                        assert labels[2] == f"{160*v:g} N" and labels[-1] == "180 N"
                        assert ("相等" in result.inner_text()) == (v == 1.125)
                    elif i == 12:
                        assert f"{(2*v/1.2)**.5:.2f} m/s" in labels
                    check_drawing()
            if width == 390:
                zoom = card.locator(".sheet-toggle")
                zoom.click()
                assert card.locator(".sheet-scroll").evaluate("s=>s.scrollWidth>s.clientWidth")
                check_drawing()
                zoom.click()
                assert card.locator(".sheet-scroll").evaluate("s=>s.scrollWidth===s.clientWidth")
            shots = {1:"article_visual_all_sample1", 7:"article_visual_aero",
                     8:"article_visual_tiretemp", 11:"article_visual_all_sample2"} if width == 1440 else {
                     8:"mobile_article_visual", 12:"mobile_article_v25"}
            if i in shots:
                card.evaluate("c=>scrollTo(0,scrollY+c.getBoundingClientRect().top-145)")
                snap(shots[i], False)

    page.set_viewport_size(dict(width=1440, height=900))
    go("home")
    print("v25 article visuals passed, 13/13 interactive sheets at 1440 and 390px")


def check_v20_scrutineering(page, go, snap):
    go("library")
    assert page.locator(".pit-wall + .scrut-sim").count() == 1
    assert page.locator(".pit-wall .pit-led").count() == 10
    pit = page.inner_html(".pit-wall")
    tabs = page.locator("[data-scrut-gate]")
    box = page.locator(".scrut-sim input")
    svg = page.locator(".scrut-svg")
    progress = page.locator(".scrut-head progress")
    assert tabs.count() == 6
    assert progress.evaluate("p=>p.max===6 && p.value===0")
    # Reject corrupt JSON, duplicate IDs and values that could falsely light all six lamps.
    page.evaluate("localStorage.fl_scrut_sim='{'")
    go("library")
    assert not box.is_checked()
    page.evaluate("localStorage.fl_scrut_sim='[0,1,1,7,2.5,true,\"3\"]'")
    go("library")
    assert progress.evaluate("p=>p.value") == 1
    assert tabs.nth(1).get_attribute("aria-pressed") == "true"
    page.click("[data-scrut-reset]")
    for width, height in [(1440,900),(390,844)]:
        page.set_viewport_size(dict(width=width,height=height))
        for i, title in enumerate(["5 秒逃生","称重与倾斜","淋雨测试","TSAL","四轮抱死","放行贴纸"]):
            tabs.nth(i).click()
            assert tabs.nth(i).get_attribute("aria-pressed") == "true"
            assert title in page.inner_text(".scrut-tools h3")
            assert svg.get_attribute("viewBox") == "0 0 920 380"
            assert page.locator(".scrut-notes b").count() == 3
            modes = page.locator("[data-scrut-mode]")
            expected = {1:["45°","60°"], 3:["dB(C)","车侧","红闪"], 4:["前轮先锁","前轮同步"]}.get(i,[])
            assert modes.count() == len(expected)
            for j in range(max(1,len(expected))):
                if expected:
                    modes.nth(j).click()
                    assert modes.nth(j).get_attribute("aria-pressed") == "true"
                    assert expected[j] in svg.text_content()
                check_sheet(page,".scrut-svg")
                assert svg.evaluate("""s=>document.documentElement.dataset.motion==='reduced' &&
                    !s.getAnimations({subtree:true}).length""")
                if i == 1:
                    assert svg.evaluate("""(s,angle)=>{
                      const m=s.querySelector('.s-platform').getCTM(), g=s.querySelector('.s-gravity').getCTM();
                      return Math.abs(Math.atan2(m.b,m.a)*180/Math.PI+angle)<.01 && Math.abs(g.c)<.001 && g.d>0;
                    }""",[45,60][j])
                    if j == 1:
                        page.locator(".scrut-sim").evaluate("s=>scrollTo(0,s.getBoundingClientRect().top+scrollY-76)")
                        snap("mobile_scrutineering_sim" if width==390 else "library_scrutineering_sim",False)
            assert "SCRUTINEERING PASSED" not in svg.text_content()
            box.check()
            assert progress.evaluate("p=>p.value") == i+1
            assert page.locator(".scrut-gates .passed").count() == i+1
        assert "SCRUTINEERING PASSED ✓" in svg.text_content()
        assert page.evaluate("JSON.parse(localStorage.fl_scrut_sim)") == list(range(1,7))
        page.reload()
        assert box.is_checked() and page.locator(".scrut-gates .passed").count() == 6
        assert "SCRUTINEERING PASSED ✓" in svg.text_content()
        check_sheet(page,".scrut-svg")
        box.uncheck()
        assert "SCRUTINEERING PASSED" not in svg.text_content()
        page.click("[data-scrut-reset]")
        assert page.evaluate("localStorage.getItem('fl_scrut_sim')===null")
        assert progress.evaluate("p=>p.value") == 0 and not box.is_checked()
        assert page.inner_html(".pit-wall") == pit
    page.set_viewport_size(dict(width=1440,height=900))
    go("home")
    print("v20 scrutineering passed, 6 gates, 45°/60°, CV/EV, braking, reload and reset")


def check_v19_powertrain(page,go,snap):
    go("series/powertrain")
    assert page.evaluate("""seriesWorkflows.powertrain.videos.every(v=>
        v.aid && classifyVideo(v.title).targetSeries==='powertrain' && classifyVideo(v.title).stage===v.stage)""")
    for width,height in [(1440,900),(390,844)]:
        page.set_viewport_size(dict(width=width,height=height))
        for n in range(1,7):
            go(f'series/powertrain/{n}')
            assert page.locator('.stage-videos .series-video').count()==1
            svg=page.locator('.workflow-svg')
            assert svg.get_attribute('data-workflow-stage')==str(n)
            if width==390:
                page.click('.series-stage .sheet-toggle')
            check_sheet(page,'.workflow-svg')
            if n==3:
                paths=set()
                for mode,label in enumerate(['原地怠速','低速绕桩','高速全油门']):
                    page.click(f'[data-loadcase="{mode}"]')
                    assert svg.get_attribute('data-submode')==str(mode) and label in svg.text_content()
                    paths.add(svg.locator('.flow').first.get_attribute('d'))
                    check_sheet(page,'.workflow-svg')
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
                    if mode==1:
                        page.locator('.series-stage').evaluate("e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-85)")
                        snap('mobile_powertrain' if width==390 else 'series_powertrain_stage3_cooling',False)
                assert len(paths)==3
            assert svg.evaluate("el=>!el.getAnimations({subtree:true}).length")
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    page.set_viewport_size(dict(width=1440,height=900))
    page.click('[data-jump-stage="1"]')
    page.wait_for_selector('[data-workflow-stage="1"]')
    for term,n in [('低速绕桩',3),('多孔介质',4),('进气限流阀',5),('链条张紧度',6)]:
        page.keyboard.press('Control+k')
        page.fill('#finder input',term)
        assert page.locator(f'.matches a[href="#series/powertrain/{n}"]').count(),term
        page.keyboard.press('Escape')
    for n,vid in enumerate(page.evaluate("seriesWorkflows.powertrain.videos.map(x=>videos.find(v=>v.bv===x.bv)?.id??x.bv)"),1):
        go(f'watch/{vid}')
        assert page.get_attribute('.watch-mini-diagram','data-slug')=='powertrain'
        assert page.get_attribute('.workflow-svg','data-workflow-stage')==str(n)
        if n==3:
            page.click('[data-mini-mode="2"]')
            assert '高速全油门' in page.text_content('.workflow-svg')
    go('home')
    print('v19 powertrain passed, 6 stages, 3 modes, 6 watch diagrams')



def check_v17_testing_series(page, go, snap):
    go("series/testing/1")
    assert page.evaluate("""() => {
      const {videos,stages,checks}=seriesWorkflows.testing;
      return videos.length===10 && stages.length===6 && checks.length===6 &&
        new Set(videos.map(v=>v.bv)).size===10 && videos.reduce((n,v)=>n+v.durationSec,0)===29714 &&
        videos.every(v=>v.aid && v.title && v.uploader && classifyVideo(v.title).targetSeries==='testing' &&
          classifyVideo(v.title).stage===v.stage);
    }""")
    assert page.locator('.series-playlist .series-video').count()==10
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_function("$('.workflow-svg').getAnimations({subtree:true}).length>0")
    page.emulate_media(reduced_motion='reduce')
    page.wait_for_function("!$('.workflow-svg').getAnimations({subtree:true}).length")
    page.click('[data-playlist-view="group"]')
    assert [g.locator('.series-video').count() for g in page.locator('.playlist-group').all()]==[3,2,5]
    assert page.evaluate("$$('.playlist-group .series-video').every((el,i)=>el.dataset.bv===seriesWorkflows.testing.videos[i].bv)")
    for width,height in [(1440,900),(390,844)]:
        page.set_viewport_size(dict(width=width,height=height))
        for n,count in enumerate([2,2,1,2,2,1],1):
            go(f'series/testing/{n}')
            assert page.locator('.stage-videos .series-video').count()==count
            svg=page.locator('.workflow-svg')
            assert svg.get_attribute('data-workflow-stage')==str(n)
            assert svg.get_attribute('viewBox')=='0 0 920 440'
            check_sheet(page,'.workflow-svg')
            if n==2:
                tracks=set()
                for mode in (1,2,0):
                    page.click(f'[data-loadcase="{mode}"]')
                    assert svg.get_attribute('data-submode')==str(mode)
                    assert ['Skidpad','Autocross','Endurance'][mode] in svg.text_content()
                    tracks.add(svg.locator('.flow').get_attribute('d'))
                    check_sheet(page,'.workflow-svg')
                assert len(tracks)==3
            assert svg.evaluate("el=>!el.getAnimations({subtree:true}).length")
            if n==2 or (n==5 and width==1440):
                if width==390:
                    page.click('.series-stage .sheet-toggle')
                    check_sheet(page,'.workflow-svg')
                page.locator('.series-stage').evaluate("e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-85)")
                snap('mobile_testing' if width==390 else
                     'series_testing_stage2_events' if n==2 else 'series_testing_stage5_design',False)
    page.set_viewport_size(dict(width=1440,height=900))
    assert page.locator('.series-check input').count()==6
    for box in page.locator('.series-check input').all():
        box.check()
    assert 'PRE-CHECK PASS' in page.inner_text('.series-check output')
    page.click('[data-jump-stage="1"]')
    page.wait_for_selector('[data-workflow-stage="1"]')
    for term,n in [('Skidpad',2),('G-G',3),('设计答辩',5),('换代风险',6)]:
        page.keyboard.press('Control+k')
        page.fill('#finder input',term)
        assert page.locator(f'.matches a[href="#series/testing/{n}"]').count(),term
        page.keyboard.press('Escape')
    ids=page.evaluate("videos.filter(v=>videoToSeriesStage[v.bv]?.slug==='testing').map(v=>v.id)")
    assert len(ids)==4
    for vid in ids:
        go(f'watch/{vid}')
        assert page.get_attribute('.watch-mini-diagram','data-slug')=='testing'
        if page.locator('[data-mini-mode]').count():
            page.click('[data-mini-mode="2"]')
            assert 'Endurance' in page.text_content('.workflow-svg')
    go('home')
    print('v17 testing passed, 10 videos, 6 stages, 3 events, watch IDs', ids)


def check_v16_machining_series(page, go, snap):
    go("series/machining/1")
    assert page.evaluate(r"""() => {
      const {videos, stages} = seriesWorkflows.machining;
      return stages.length===6 && videos.length>=10 && videos.length<=14 &&
        new Set(videos.map(v=>v.bv)).size===videos.length &&
        videos.every(v=>/^BV[a-zA-Z0-9]{10}$/.test(v.bv) && v.title && v.uploader &&
          Number.isInteger(v.durationSec) && v.durationSec>0 &&
          v.durationText.split(':').reduce((n,t)=>60*n+Number(t),0)===v.durationSec);
    }""")
    for n,term in enumerate(['CNC','DFM','公差配合','阳极氧化','六点定位','三坐标'],1):
        v = page.evaluate("term=>classifyVideo(term)",term)
        assert (v["targetSeries"],v["stage"])==("machining",n)
    refs = page.evaluate("seriesWorkflows.machining.stages.map(s=>s.machiningRefs)")
    assert {g for row in refs for g in row} == {f'm-{i:02}' for i in range(1,16)}
    for n,row in enumerate(refs,1):
        go(f"series/machining/{n}")
        check_sheet(page,'.workflow-svg')
        assert page.locator('.stage-videos .series-video').count()==2
        assert page.locator('.workflow-svg').evaluate("svg=>!svg.getAnimations({subtree:true}).length")
        for key in row:
            assert page.locator(f'.stage-refs a[href="#machining/{key}"]').count()==1
        if n==2:
            page.locator('.series-stage').evaluate("e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-85)")
            snap('series_mach_stage2_dfm',False)
        if n==3:
            for i,(fit,gap) in enumerate([('H7/g6','+7 … +41'),('H7/k6','-15 … +19'),('H7/p6','-35 … -1')]):
                page.click(f'[data-loadcase="{i}"]')
                svg=page.locator('.workflow-svg')
                assert 'undefined' not in page.inner_text('.series-stage')
                assert fit in svg.text_content() and gap in svg.text_content()
                assert svg.locator('.mach-shaft').get_attribute('transform')==f'translate(0 {[265,155,55][i]})'
                check_sheet(page,'.workflow-svg')
                if i==1:
                    page.locator('.series-stage').evaluate("e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-85)")
                    snap('series_mach_stage3_fit',False)
            page.click('.stage-refs a[href="#machining/m-06"]')
            page.click('.mach-options a[href="#series/machining/3"]')
            page.wait_for_selector('.series-studio [data-workflow-stage="3"]')
    for box in page.locator('.series-check input').all():
        box.check()
    assert 'PRE-CHECK PASS ✓' in page.inner_text('.series-check output')
    for key in sorted(set(sum(refs,[]))):
        go('machining/'+key)
        for n,row in enumerate(refs,1):
            if key in row:
                assert page.locator(f'.mach-options a[href="#series/machining/{n}"]').count()==1
    for term,n in [('公差配合',3),('DFM',2),('三坐标',6)]:
        page.keyboard.press('Control+k')
        page.fill('#finder input',term)
        assert page.locator(f'.matches a[href="#series/machining/{n}"]').count(),term
        page.keyboard.press('Escape')
    page.set_viewport_size(dict(width=390,height=844))
    for n in range(1,7):
        go(f'series/machining/{n}')
        check_sheet(page,'.workflow-svg')
        if n==3:
            page.click('.series-stage .sheet-toggle')
            page.locator('.series-stage').evaluate("e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-85)")
            snap('mobile_mach_series',False)
    page.set_viewport_size(dict(width=1440,height=900))
    go('home')
    print('v16 machining diagrams, 12 videos, 15 guides and search passed')


def check_v15_coupling_and_mini(page, go, snap):
    def capture(selector, name):
        page.locator(selector).evaluate("e=>scrollTo({top:e.getBoundingClientRect().top+scrollY-84,behavior:'instant'})")
        snap(name,False)

    go("series")
    assert page.locator('.coupling-map [role=button][tabindex="0"][data-couple-node]').count()==8
    assert page.locator('[data-couple-link]').count()==10
    assert page.get_attribute('.coupling-svg','viewBox')=='0 0 920 340'
    for slug,neighbors,edges in [('chassis',['aero','ev','suspension','powertrain'],5),('powertrain',['chassis'],1),('aero',['chassis','suspension'],2),
                                  ('ev',['chassis','braking'],3),('braking',['ev','suspension'],2),
                                  ('machining',['suspension'],1),('testing',['suspension'],1),
                                  ('suspension',['chassis','braking','aero','machining','testing'],5)]:
        node=page.locator(f'[data-couple-node="{slug}"]')
        if slug in ('aero','ev'):
            node.click()
        elif slug!='chassis':
            node.press('Enter' if slug=='braking' else 'Space')
        assert node.get_attribute('aria-pressed')=='true'
        assert page.locator('[data-couple-link].connected').count()==edges
        connected=page.locator('[data-couple-node].connected').evaluate_all("els=>els.map(e=>e.dataset.coupleNode)")
        assert set(connected)=={slug,*neighbors}
        assert page.locator('.coupling-panel p').count()==3
        assert node.locator('text').first.text_content() in page.inner_text('.coupling-panel h3')
        assert page.get_attribute('.coupling-panel a','href')==f'#series/{slug}'
        if slug=='ev':
            capture('.coupling-map','series_coupling_map')
    assert page.evaluate("$('.coupling-map').getAnimations({subtree:true}).length===0")

    cases=[(11,'BV1tf4y1F7RL','aero',1),(1,'BV1mV4y1o72n','suspension',3),
           (35,'BV13V41197Xi','ev',3),(41,'BV19BuC6BEHE','braking',2),
           ('BV1Fs421M7ja','BV1Fs421M7ja','braking',5)]
    for vid,bv,slug,stage in cases:
        go(f'watch/{vid}')
        mini=page.locator('.series-jump-banner + .watch-mini-diagram')
        assert mini.get_attribute('data-bv')==bv and mini.get_attribute('data-slug')==slug
        assert 'undefined' not in mini.inner_html() and mini.locator('.mini-summary p').count()==3
        assert mini.locator('.mini-links a').first.get_attribute('href')==f'#series/{slug}/{stage}'
        assert mini.locator('.mini-links a').count()==2
        assert page.get_attribute('.workflow-svg','data-workflow-stage')==str(stage)
        if vid in (1,41):
            drawings=set()
            for mode in (1,2,0):
                page.click(f'[data-mini-mode="{mode}"]')
                assert page.get_attribute('.workflow-svg','data-submode')==str(mode)
                assert page.get_attribute('[data-mini-mode][aria-pressed=true]','data-mini-mode')==str(mode)
                drawings.add(page.inner_html('.workflow-svg'))
            assert len(drawings)==3
        assert mini.evaluate("el=>el.getAnimations({subtree:true}).length===0")
        if vid in (11,35):
            capture('.watch-mini-diagram','watch_mini_'+slug)

    go('watch/50')
    assert page.locator('.explainer [data-step]').count()==6 and not page.locator('.watch-mini-diagram').count()
    go('watch/43')
    assert page.get_attribute('.watch-mini-diagram','data-bv')=='BV1EjSszGEjG'
    assert page.locator('[data-mini-series]').count()==2
    page.emulate_media(reduced_motion="no-preference")
    page.wait_for_function("$('.workflow-svg').getAnimations({subtree:true}).length>0")
    page.emulate_media(reduced_motion="reduce")
    page.wait_for_function("document.documentElement.dataset.motion==='reduced' && !$('.watch-mini-diagram').getAnimations({subtree:true}).length")
    page.click('[data-mini-mode="2"]')
    for slug,stage in [('braking',6),('ev',2)]:
        page.click(f'[data-mini-series="{slug}"]')
        assert page.get_attribute('[data-mini-series][aria-pressed=true]','data-mini-series')==slug
        assert page.get_attribute('.workflow-svg','data-workflow-stage')==str(stage)
        assert page.get_attribute('.workflow-svg','data-submode')=='0'
        assert page.locator('[data-mini-mode]').count()==(3 if slug=='ev' else 0)
        assert page.locator(f'.watch-page a[href="#series/{slug}/{stage}"]').count()==2

    for w in (320,360,390,768,980,981,1024,1440):
        page.set_viewport_size({"width":w,"height":844})
        go('series')
        check_sheet(page, '.coupling-svg')
        if w==390:
            assert page.locator('.sheet-scroll.overview').count()==1
            page.click('[data-couple-node="aero"]')
            capture('.coupling-map','mobile_coupling_map')
            page.click('.sheet-toggle')
            check_sheet(page, '.coupling-svg')
            assert page.locator('[data-couple-node="aero"]').evaluate("""el=>{
              const r=el.getBoundingClientRect(), area=el.closest('.sheet-scroll').getBoundingClientRect();
              return r.left>=area.left && r.right<=area.right;
            }""")
        go('watch/41')
        check_sheet(page, '.workflow-svg')
        if w==390:
            page.click('.sheet-toggle')
            page.click('[data-mini-mode="1"]')
            assert page.locator('.sheet-scroll.overview').count()==1
            check_sheet(page, '.workflow-svg')
            capture('.watch-mini-diagram','mobile_watch_mini')
            page.click('.sheet-toggle')
            assert page.locator('.sheet-scroll').evaluate("el=>el.scrollWidth>el.clientWidth")
    page.set_viewport_size({"width":1440,"height":900})
    go("home")
    print("v15 coupling, mini diagrams, shared lesson and mobile controls passed")


def check_v14_braking_and_progress(page, go, snap):
    go("watch/43")
    assert page.locator(".series-jump-banner a").all_text_contents() == ["进入阶段 02 →"]
    go("watch/BV1Fs421M7ja")
    assert "预载" in page.inner_text("h1")
    go("calc/8")
    assert "56.25" in page.inner_text("#results")
    page.fill("#ci-1","0")
    assert "56.25" not in page.inner_text("#results")
    page.fill("#ci-3","0")
    assert page.get_attribute("#ci-3","aria-invalid")=="true"
    go("series/braking")
    assert page.locator(".series-stepper button").count()==6
    assert page.locator('.series-playlist a[href^="#watch/"]').count()==9
    assert page.evaluate("brakingVideos.map(v=>v.durationSec)")==[157,818,902,2635,3971,187,194,571,707]
    page.click('[data-playlist-view="group"]')
    assert [g.locator(".series-video").count() for g in page.locator(".playlist-group").all()]==[4,5]
    for n in [1,2]:
        page.click(f'[data-step="{n-1}"]')
    for i,title in enumerate(["前偏置 · 安全锁死","理想分配参考","后偏置 · 甩尾风险"]):
        page.click(f'[data-loadcase="{i}"]')
        assert page.get_attribute(".workflow-svg","data-submode")==str(i)
        assert title in page.inner_text(".series-stage h2")
        assert str(70-i*10)+"%" in page.text_content(".workflow-svg")
        page.locator(".series-stage").evaluate("el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-85)")
        snap("series_braking_stage2_bias" if i==1 else f"braking_bias_{i}",False)
    boxes=page.locator(".series-check input")
    for i in [0,2]:
        boxes.nth(i).check()
    page.click('[data-step="3"]')
    page.reload()
    page.wait_for_selector('[data-workflow-stage="4"]')
    assert page.evaluate("$$('.series-check input').map(b=>b.checked)")==[True,False,True,False,False,False]
    assert page.evaluate("$('.series-check progress').value===2 && $$('.series-stepper .visited').length===3")
    go("series/braking")
    assert page.get_attribute(".workflow-svg","data-workflow-stage")=="4"
    go("series")
    assert "119 条视频条目（去重后 116 条）" in page.inner_text(".series-summary")
    card=page.locator('.series-card[data-slug="braking"]')
    assert card.locator("progress").evaluate_all("els=>els.map(e=>e.value)")==[3,2]
    assert "继续第 04 阶段" in card.inner_text()
    page.screenshot(path=OUT/"series_hub_all5.png",full_page=True)
    card.locator('a[href="#series/braking/4"]').last.click()
    page.wait_for_selector('[data-workflow-stage="4"]')
    for n in range(1,7):
        page.click(f'[data-step="{n-1}"]')
        assert page.evaluate("""() => {
          const boxes=$$('.workflow-svg text').map(t=>t.getBBox());
          return boxes.every((a,i)=>a.x>=0 && a.y>=0 && a.x+a.width<=920 && a.y+a.height<=440 &&
            boxes.slice(0,i).every(b=>a.x>=b.x+b.width || b.x>=a.x+a.width ||
              a.y>=b.y+b.height || b.y>=a.y+a.height));
        }"""),n
        page.locator(".series-stage").evaluate("el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-85)")
        snap(f"braking_{n}",False)
    for box in boxes.all():
        box.check()
    assert "PRE-CHECK PASS ✓" in page.inner_text(".series-check output")
    go("series")
    assert "✓ 已完成复习" in card.inner_text()
    page.click("[data-reset-series]")
    page.click("[data-confirm-series]")
    assert page.evaluate("!localStorage.fl_series_progress && $$('.series-card progress').every(p=>!p.value)")
    assert "开始学习" in card.inner_text()
    for term in ["平衡杆","轮边总成","差速器"]:
        page.wait_for_selector("#finder",state="hidden")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        assert page.locator('.matches a[href^="#series/braking"]').count(),term
        page.keyboard.press("Escape")
    samples=["制动分配","平衡杆 双回路 主缸","制动底板 热容 卡钳","轮边总成 轮毂 角接触轴承","差速器 LSD 预载","四轮抱死车检"]
    raw="\n".join(f"【{t}】 av{93000+i}" for i,t in enumerate(samples))
    parsed=json.loads(subprocess.check_output([sys.executable,"-X","utf8",str(ROOT/"scripts/import_video.py"),"--dry-run","--json",raw]))
    assert len(parsed)==6
    for i,v in enumerate(parsed,1):
        assert (v["targetSeries"],v["stage"],v["chapter"])==("braking",i,7 if i in (4,5) else 5)
        assert page.evaluate("v=>classifyVideo(v.title)",v)=={
            k:v[k] for k in ("chapter","targetSeries","stage","tags","episode","seriesGroup")}
    page.set_viewport_size({"width":390,"height":844})
    for route in ["series","series/braking","videos"]:
        go(route)
        assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth"),route
        if route=="videos":
            top=page.locator(".podium-card").first.bounding_box()["y"]
            assert top<780,top
        if route=="series/braking":
            page.click('[data-step="1"]')
            page.click('[data-loadcase="1"]')
            page.click(".sheet-toggle")
            page.locator(".series-stepper").evaluate("e=>e.scrollIntoView({behavior:'instant'})")
            snap("mobile_braking",False)
    page.set_viewport_size({"width":1440,"height":900})
    go("home")
    print("v14 braking, progress, import and search passed, mobile card top",top)


def check_v13_ev(page, go, snap):
    go("series/ev")
    assert page.locator(".series-stepper button").count() == 6
    assert page.locator(".series-playlist .series-video").count() == 15
    assert page.evaluate("""new Set(evVideos.map(v=>v.bv)).size===15 &&
        evVideos.reduce((n,v)=>n+v.durationSec,0)===32384 &&
        evVideos.every(v=>classifyVideo(v.title).stage===v.stage && classifyVideo(v.title).targetSeries==='ev')""")
    page.click('[data-playlist-view="group"]')
    assert [g.locator(".series-video").count() for g in page.locator(".playlist-group").all()] == [13,2]
    page.locator(".playlist-group").first.scroll_into_view_if_needed()
    snap("ev_groups",False)
    for n,count in enumerate([4,3,1,2,2,3],1):
        page.click(f'[data-step="{n-1}"]')
        assert page.locator(".stage-videos .series-video").count() == count
        modes = ["全回路闭合 · AIR 吸合","急停 BOTS/E-Stop 断开","IMD/BMS/BSPD 锁存断开"] if n==2 else [None]
        for i,title in enumerate(modes):
            if title:
                page.click(f'[data-loadcase="{i}"]')
                assert page.get_attribute(".workflow-svg","data-submode") == str(i)
                assert title in page.inner_text(".series-stage h2")
                assert page.locator(".workflow-svg .pulse").evaluate_all("els=>els.map(e=>e.cx.baseVal.value)") == [[],[246],[674]][i]
                assert page.locator(".workflow-svg .ev-current").count() == int(i==0)
                assert page.locator(".workflow-svg [stroke-dasharray]").count() == int(i!=0)
                assert ["高压就绪","高压切断","禁止自动重合"][i] in page.locator(".workflow-svg").text_content()
            assert page.locator(".series-studio [data-play]").is_disabled()
            assert page.evaluate("$('.workflow-svg').getAnimations({subtree:true}).length===0")
            assert page.evaluate("""() => {
                const boxes=$$('.workflow-svg text').map(e=>e.getBoundingClientRect());
                const svg=$('.workflow-svg').getBoundingClientRect();
                return boxes.every((r,i)=>r.left>=svg.left && r.top>=svg.top && r.right<=svg.right && r.bottom<=svg.bottom &&
                    boxes.slice(0,i).every(q=>r.left>=q.right || q.left>=r.right || r.top>=q.bottom || q.top>=r.bottom));
            }"""),(n,i)
            page.locator(".series-stage").evaluate("el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-85)")
            suffix = ["_closed","_estop","_sdc"][i] if n==2 else "_precharge" if n==3 else ""
            snap(f"series_ev_stage{n}{suffix}",False)
    boxes = page.locator(".series-check input")
    assert boxes.count() == 6
    for box in boxes.all():
        box.check()
    assert "6 / 6 · PRE-CHECK PASS ✓" in page.inner_text(".series-check output")
    for box in boxes.all():
        box.uncheck()
    assert page.inner_text(".series-check output") == "0 / 6"
    for term in ["安全回路","预充电","BSPD"]:
        page.wait_for_selector("#finder",state="hidden")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        assert page.locator('.matches a[href^="#series/ev"]').count(),term
        page.keyboard.press("Escape")
    samples = ["TSAL HVD 高压隔离","安全回路 IMD 急停 互锁","预充电 AIR","电池箱 BMS","APPS BSPD VCU","DBC CAN V型开发 遥测"]
    raw = "\n".join(f"【{t}】 av{92000+i}" for i,t in enumerate(samples))
    parsed = json.loads(subprocess.check_output([sys.executable,"-X","utf8",str(ROOT/"scripts/import_video.py"),"--dry-run","--json",raw]))
    assert len(parsed)==6
    for i,v in enumerate(parsed,1):
        assert v["targetSeries"]=="ev" and v["stage"]==i and v["chapter"]==8
        assert page.evaluate("v=>classifyVideo(v.title)",v)=={
            k:v[k] for k in ("chapter","targetSeries","stage","tags","episode","seriesGroup")}
    assert page.evaluate("classifyVideo('airfoil').targetSeries==='aero' && classifyVideo('canvas').targetSeries!=='ev'")
    page.set_viewport_size({"width":390,"height":844})
    for route in ["series/ev","videos"]:
        go(route)
        assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")
        if route=="videos":
            assert page.locator(".podium-card").first.bounding_box()["y"] < 780
        else:
            page.click('[data-step="1"]')
            page.click('[data-loadcase="1"]')
            page.click(".sheet-toggle")
            page.locator(".series-stepper").evaluate("e=>e.scrollIntoView({behavior:'instant'})")
            snap("mobile_ev",False)
    page.set_viewport_size({"width":1440,"height":900})
    go("home")
    print("v13 EV passed: 15 videos, 6 stages, 3 SDC modes, search, import and mobile")


def check_v12_suspension(page, go, snap):
    go("series")
    cards = page.locator(".series-card")
    assert cards.count() == 8 and "undefined" not in page.inner_text("main")
    for card, count in zip(cards.all(), [42, 11, 14, 15, 9, 12, 10, 6]):
        assert f"{count} 条视频" in card.inner_text() and card.locator("div a").count() == 4
    snap("series_hub")
    go("series/suspension")
    assert page.locator(".series-stepper button").count() == 6
    assert page.locator(".series-playlist .series-video").count() == 14
    assert page.evaluate("""new Set(suspensionVideos.map(v=>v.bv)).size===14 &&
        suspensionVideos.reduce((n,v)=>n+v.durationSec,0)===54453 &&
        Object.values(seriesWorkflows).every(w=>w.stages.every(s=>
          (s.calcIds||[]).every(i=>i==='tools'||tools[i])))""")
    page.click('[data-playlist-view="group"]')
    assert [g.locator(".series-video").count() for g in page.locator(".playlist-group").all()] == [4,7,3]
    poses = set()
    for n in range(1,7):
        page.click(f'[data-step="{n-1}"]')
        assert page.locator(".stage-videos .series-video").count() == [4,1,2,1,1,5][n-1]
        if n == 3:
            for i, title in enumerate(["静平衡基准","外轮压缩上跳","过弯车身侧倾"]):
                page.click(f'[data-loadcase="{i}"]')
                assert page.get_attribute(".workflow-svg","data-submode") == str(i)
                assert title in page.inner_text(".series-stage h2")
                poses.add(page.get_attribute(".workflow-svg .pulse","cx"))
                if i < 2:
                    page.locator(".workflow-svg").screenshot(path=OUT/f"susp_pose_{i}.png")
            assert len(poses) == 3
        if n == 5:
            assert page.locator('.stage-refs a[href="#calc/2"]').count() == 1
        assert page.locator(".series-studio [data-play]").is_disabled()
        assert page.evaluate("$('.workflow-svg').getAnimations({subtree:true}).length===0")
        page.locator(".series-stage").evaluate("el=>scrollTo(0,el.getBoundingClientRect().top+scrollY-85)")
        snap("series_susp_stage"+str(n)+{3:"_ic",5:"_mr"}.get(n,""),False)
    boxes = page.locator(".series-check input")
    assert boxes.count() == 6
    for box in boxes.all():
        box.check()
    assert "6 / 6 · PRE-CHECK PASS" in page.inner_text(".series-check output")
    for box in boxes.all():
        box.uncheck()
    assert page.inner_text(".series-check output") == "0 / 6"
    for term in ["双叉臂","杠杆比","OptimumG"]:
        page.wait_for_selector("#finder",state="hidden")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        assert page.locator('.matches a[href^="#series/suspension"]').count(),term
        page.keyboard.press("Escape")
    samples = ["轮胎摩擦圆","侧倾中心与载荷转移","悬架双叉臂瞬心","阿克曼立柱主销","摇臂杠杆比与阻尼","ADAMS 悬架调校"]
    raw = "\n".join(f"【{t}】 av{91000+i}" for i,t in enumerate(samples))
    parsed = json.loads(subprocess.check_output([sys.executable,"-X","utf8",str(ROOT/"scripts/import_video.py"),"--dry-run","--json",raw]))
    assert len(parsed) == 6
    for i,v in enumerate(parsed,1):
        assert v["targetSeries"] == "suspension" and v["stage"] == i
        assert page.evaluate("v=>classifyVideo(v.title)",v) == {
            k:v[k] for k in ("chapter","targetSeries","stage","tags","episode","seriesGroup")}
    page.set_viewport_size({"width":390,"height":844})
    for route in ["series","series/suspension","videos"]:
        go(route)
        assert page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")
        if route == "videos":
            assert page.locator(".podium-card").first.bounding_box()["y"] < 780
        if route == "series/suspension":
            page.click(".sheet-toggle")
            page.locator(".series-stepper").evaluate("e=>e.scrollIntoView({behavior:'instant'})")
            snap("mobile_susp",False)
    for n in range(1,7):
        go(f"series/suspension/{n}")
        assert page.evaluate("""() => {
            const boxes=$$('.workflow-svg text').map(e=>e.getBoundingClientRect());
            const svg=$('.workflow-svg').getBoundingClientRect();
            return boxes.every((r,i)=>r.left>=svg.left && r.top>=svg.top && r.right<=svg.right && r.bottom<=svg.bottom &&
                boxes.slice(0,i).every(q=>r.left>=q.right || q.left>=r.right || r.top>=q.bottom || q.top>=r.bottom));
        }"""),n
    page.set_viewport_size({"width":1440,"height":900})
    go("home")
    print("v12 suspension passed: hub, 14 videos, 6 stages, 3 IC poses, calculators, search and import")


def check_machining(page,go,snap):
    audit=json.loads((ROOT/"scripts/machining-curator/sources_audit.json").read_text("utf8"))
    urls={r["url"] for r in audit if r["http"]==200 and 80<=len(r["excerpt"])<=250}
    assert 8<=len(urls)==len(audit)<=12
    data=page.evaluate("machiningGuides")
    assert 12<=len(data)<=16 and len({g["id"] for g in data})==len(data)
    go("machining")
    snap("machining_home")
    for layer in ["L1","L2","L3","L4"]:
        count=sum(g["layer"]==layer for g in data)
        assert 3<=count<=4
        page.click(f'.mach-options [data-layer="{layer}"]')
        assert page.locator(".mach-grid a:visible").count()==count
        assert page.locator(f'[data-level="{layer}"]:visible').count()==count
    page.click('.mach-options [data-layer=""]')
    assert page.locator(".mach-grid a:visible").count()==len(data)
    for g in data:
        go("machining/"+g["id"])
        refs=[s["url"] for s in g["sources"]]
        assert refs and set(refs)<=urls
        assert page.locator('.mach-detail a[target="_blank"][rel="noopener noreferrer"]').evaluate_all("els=>els.map(e=>e.href)")==refs
        for key,sel in [('rules','tbody tr'),('pitfalls','div:nth-child(even)'),('checklist','input')]:
            assert page.locator(f".mach-{key} {sel}").count()==len(g[key])>0
    go("machining/m-06")
    snap("machining_detail")
    page.click(".mach-actions .star")
    go("saved")
    assert page.locator('main a[href="#machining/m-06"]').count()==1
    page.click('main [data-save="machining/m-06"]')
    for term in ["7075","H7","阳极氧化","线切割","千分尺"]:
        page.wait_for_selector("#finder",state="hidden")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        assert page.locator('.matches a[href^="#machining/m-"]').count(),term
        page.keyboard.press("Escape")
    for width in [390,1024,1440]:
        page.set_viewport_size({"width":width,"height":844})
        go("home")
        assert page.evaluate("""$$('.resonance h3').length===3 && $$('.resonance h3').every(h=>{
            const a=h.getBoundingClientRect(),b=h.querySelector('svg').getBoundingClientRect();
            return Math.abs(a.top+a.bottom-b.top-b.bottom)<2 && getComputedStyle(h).whiteSpace==='nowrap'
        })""")
        if width>390:
            assert page.evaluate("""(()=>{const links=$$('header nav a');
              return links.length===7 && new Set(links.map(a=>a.offsetTop)).size===1 &&
                links.every(a=>a.offsetWidth && getComputedStyle(a).whiteSpace==='nowrap') &&
                $('nav').getBoundingClientRect().right <= $('[data-act="search"]').getBoundingClientRect().left
            })()"""),width
        else:
            go("machining")
            snap("mobile_machining")
            for i in range(3):
                page.click(f'[data-table="{i}"]')
                assert page.inner_text("#quick-sheet th:first-child")==page.evaluate(f"machTables[{i}].columns[0]")
                assert page.locator("#quick-sheet .mach-scroll").evaluate("""el=>{
                    el.scrollLeft=40;return el.scrollLeft>0 && document.documentElement.scrollWidth<=innerWidth
                }""")
    page.set_viewport_size({"width":1440,"height":900})
    go("home")
    print("Machining, bookmarks, search, tables, nav and resonance passed",len(data),len(urls))



def check_v23_quiz(page, go, snap):
    for route in ("series/testing", "library", "onboarding"):
        go(route)
        page.click('main a[href="#quiz"]')
        page.wait_for_selector(".quiz-options")
    for term in ("裁判", "答辩自测", "quiz"):
        go("home")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        page.click('.matches a[href="#quiz"]')
        page.wait_for_selector(".quiz-options")

    assert page.evaluate("""judgeQuestions.length===20 && new Set(judgeQuestions.map(q=>q.id)).size===20 &&
        new Set(judgeQuestions.map(q=>q.ask)).size===20 && Object.keys(quizSystems).length===8 &&
        Object.keys(quizSystems).every(s=>judgeQuestions.filter(q=>q.system===s).length>=2) &&
        judgeQuestions.every(q=>quizSystems[q.system] && q.options.length===3 && new Set(q.options).size===3 &&
            q.options[q.answer] && q.point && q.model && (q.stage ? seriesWorkflows[q.system].stages[q.stage-1] : tools[q.calc]))""")
    for value in ('broken','{"twist":-1,"bore":8,"lock":"0","unknown":0}'):
        page.evaluate("v=>localStorage.fl_judge_quiz=v",value)
        go("quiz")
        assert page.is_disabled("[data-retry]") and page.inner_text(".quiz-totals b")=="0"
    page.select_option(".quiz select","suspension")
    assert page.inner_text(".quiz-meta strong")=="悬架"
    page.click('[data-choice="0"]')
    assert page.locator(".quiz-options :disabled").count()==3
    assert page.inner_text(".quiz-feedback h3")=="答错了 · 正确答案 C"
    assert page.get_attribute(".quiz-feedback a","href")=="#calc/2"
    page.click('[data-system="chassis"]')
    page.click('[data-choice="0"]')
    assert page.inner_text("[data-system=chassis] b")=="1 / 3"
    assert page.evaluate("JSON.parse(localStorage.fl_judge_quiz)")=={"rocker":0,"twist":0}
    snap("quiz_desktop")
    page.set_viewport_size({"width":390,"height":844})
    page.locator(".quiz-sheet").evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
    assert page.evaluate("document.documentElement.scrollWidth===390 && !$('.quiz').getAnimations({subtree:true}).length")
    snap("mobile_quiz",False)
    page.reload()
    assert page.locator(".quiz-bars i.miss").count()==2
    assert page.inner_text("[data-system=suspension] b")=="1 / 3"
    page.click("[data-retry]")
    page.click('[data-choice="0"]')
    assert page.locator(".quiz-bars i.miss").count()==2
    page.click("[data-retry]")
    page.click('[data-choice="1"]')
    assert page.inner_text(".quiz-feedback h3")=="回答正确 · 正确答案 B"
    assert page.locator(".quiz-bars i.miss").count()==1
    page.click("[data-next]")
    assert page.inner_text(".quiz-meta strong")=="悬架"
    page.click('[data-choice="2"]')
    page.click("[data-next]")
    assert "2 / 2" in page.inner_text(".quiz-sheet h2")
    page.click("[data-again]")
    page.reload()
    assert page.is_disabled("[data-retry]") and page.locator(".quiz-bars i.hit").count()==2
    assert page.is_hidden("[data-clear-quiz]")
    page.click("[data-reset-quiz]")
    assert page.is_visible("[data-clear-quiz]") and page.evaluate("document.documentElement.scrollWidth===390")
    page.click("[data-reset-quiz]")
    assert page.is_hidden("[data-clear-quiz]") and page.inner_text(".quiz-totals b")=="2"
    page.click("[data-reset-quiz]")
    page.click("[data-clear-quiz]")
    page.reload()
    assert page.evaluate("localStorage.getItem('fl_judge_quiz')===null && localStorage.fl_series_progress!=null")

    # Walk the entire round, including each explanation and local study link.
    assert page.evaluate("""() => {
        for (const q of judgeQuestions) {
            if ($('.quiz-sheet h2').textContent!==q.ask || $('.quiz-feedback').textContent) return false;
            $$('.quiz-options button')[q.answer].click();
            const link=$('.quiz-feedback a');
            if (!$('.quiz-feedback .hit') || !link ||
                link.hash!==(q.stage?'#series/'+q.system+'/'+q.stage:'#calc/'+q.calc) ||
                !$('.quiz-feedback').textContent.includes(q.model) ||
                document.documentElement.scrollWidth>innerWidth) return false;
            $('[data-next]').click();
        }
        return $('.quiz-sheet h2').textContent.includes('20 / 20') && $('[data-retry]').disabled;
    }""")
    page.click("[data-reset-quiz]")
    page.click("[data-clear-quiz]")
    page.set_viewport_size({"width":1440,"height":900})
    go("home")
    print("v23 quiz passed, 8 systems, 20 explanations, retry, reload and reset")


def check_v22_onboarding(page, go, snap):
    assert page.locator('.route-card').first.locator('a[href="#onboarding"]').count()==1
    go("series")
    page.click('.series-summary a[href="#onboarding"]')
    page.wait_for_selector(".rookie-day")
    routes = [
        "article/0 article/1 exam/A", "series/chassis/1 watch/50 exam/TS/T5.1.1",
        "study/brake series/suspension/1 calc/0", "series/suspension/3 series/suspension/5 calc/2",
        "series/braking/2 calc/3 series/machining/3", "exam/TT/T9.3.1 series/aero/5 series/ev/2",
        "series/powertrain/3 library series/testing/5"
    ]
    assert page.locator(".rookie-day").evaluate_all("""days=>days.map(day=>
        [...day.querySelectorAll('a')].map(a=>a.hash.slice(1)).join(' '))""")==routes
    for kind,n in [("calc",9),("article",page.evaluate("readingOrder.length"))]:
        assert page.locator(f'.rookie details a[href^="#{kind}/"]').count()==n
    boxes = page.locator(".rookie-day input")
    assert boxes.count()==7
    page.evaluate("localStorage.fl_onboarding='broken'")
    go("onboarding")
    assert not page.locator(".rookie-day :checked").count()
    for i in range(7):
        boxes.nth(i).check()
        assert page.evaluate("JSON.parse(localStorage.fl_onboarding)")==[j<=i for j in range(7)]
        if i==1:
            snap("onboarding_desktop")
            page.set_viewport_size({"width":390,"height":844})
            assert page.evaluate("document.documentElement.scrollWidth<=390")
            snap("mobile_onboarding")
            page.set_viewport_size({"width":1440,"height":900})
    page.reload()
    assert page.locator(".rookie-day :checked").count()==7
    assert page.inner_text(".rookie output")=="7 / 7 ROOKIE READY ✓"
    boxes.nth(3).uncheck()
    page.reload()
    assert not boxes.nth(3).is_checked() and page.locator(".rookie-day :checked").count()==6
    assert page.locator("[data-clear-rookie]").is_hidden()
    page.click("[data-reset-rookie]")
    assert page.locator("[data-clear-rookie]").is_visible()
    page.click("[data-reset-rookie]")
    assert page.locator("[data-clear-rookie]").is_hidden()
    page.click("[data-reset-rookie]")
    assert page.locator(".rookie-day :checked").count()==6
    page.click("[data-clear-rookie]")
    page.reload()
    assert page.locator(".rookie-day :checked").count()==0
    assert page.evaluate("localStorage.getItem('fl_onboarding')===null")
    for term in ["入队","7天"]:
        go("home")
        page.keyboard.press("Control+k")
        page.fill("#finder input",term)
        page.click('.matches a[href="#onboarding"]')
        page.wait_for_selector(".rookie-day")
    go("home")
    print("v22 onboarding passed")


def check_v24_dashboard(page, go, snap):
    go("home")
    bar = page.locator(".prep-dashboard")
    links = bar.locator("a")
    assert links.count() == 5 and bar.locator("h2").inner_text() == "我的 FSAE 备赛控制台"
    exam_total = page.evaluate("examAll.length")
    def counts(values):
        totals = [8,6,7,20,exam_total]
        full = [*values, 0]
        page.wait_for_function("""([values,totals]) => $$('.prep-dashboard progress').every((p,i)=>
            p.value===values[i] && p.max===totals[i])""", arg=[full,totals])
        assert links.locator("b").all_text_contents() == [f"{n}/{m}" for n,m in zip(full,totals)]
    counts([0]*4)
    writer = page.context.new_page()
    writer.goto(HTML.as_uri())
    writer.evaluate("""() => {
        localStorage.fl_series_progress = JSON.stringify({
          chassis:{visited:[1,2,3,4,5,6,7,8],checks:[0,1,2,3,4,5]},
          aero:{visited:[1,3,99],lastStage:3}
        });
        localStorage.fl_scrut_sim = '[1,1,3,0,9]';
        localStorage.fl_onboarding = '[true,true,false,true,1]';
        localStorage.fl_judge_quiz = JSON.stringify({[judgeQuestions[0].id]:0,[judgeQuestions[1].id]:99});
    }""")
    counts([1,2,3,1])
    for mode,accent in [('light','cinnabar'),('dark','indigo')]:
        page.evaluate("([m,a])=>{setTheme(m);setAccent(a)}", [mode,accent])
        for w in (320,360,390,768,980,981,1024,1440):
            page.set_viewport_size(dict(width=w,height=844))
            assert bar.evaluate("""el=>document.documentElement.scrollWidth<=innerWidth &&
                [...el.querySelectorAll('*')].every(t=>t.scrollWidth<=t.clientWidth+1)"""),(mode,w)
            if w==1440 or (w==390 and mode=='dark'):
                bar.evaluate("el=>el.scrollIntoView({block:'center'})")
                snap("mobile_home_dashboard" if w==390 else "home_dashboard_"+("light" if mode=="light" else "dark_indigo"),False)
    go("series")
    snap("series_dark_indigo")
    for i,selector in enumerate(('.series-stepper [aria-pressed=true]', '[data-scrut-gate="2"][aria-pressed=true]',
                                 '.rookie-day:nth-of-type(3).highlight', '.quiz-sheet h2')):
        go("home")
        links.nth(i).click()
        page.wait_for_selector(selector)
        if i==0:
            assert page.url.endswith("#series/aero/3")
        elif i==3:
            assert page.evaluate("$('.quiz-sheet').textContent.includes(judgeQuestions[1].ask)")
        else:
            assert page.locator(selector).evaluate("el=>el.getBoundingClientRect().top<innerHeight")
    go("series/chassis/2")
    go("home")
    assert links.first.get_attribute("href") == "#series/chassis/2"
    writer.evaluate("""() => {
        localStorage.fl_series_progress=JSON.stringify(Object.fromEntries(Object.entries(seriesWorkflows)
          .map(([slug,w])=>[slug,{visited:w.stages.map((_,i)=>i+1),checks:w.checks.map((_,i)=>i)}])));
        localStorage.fl_scrut_sim='[1,2,3,4,5,6]';
        localStorage.fl_onboarding=JSON.stringify(Array(7).fill(true));
        localStorage.fl_judge_quiz=JSON.stringify(Object.fromEntries(judgeQuestions.map(q=>[q.id,0])));
    }""")
    counts([8,6,7,20])
    writer.evaluate("() => {for(const k of [seriesProgressKey,scrutineeringKey,onboardingKey,quizKey]) localStorage[k]='{'}")
    counts([0]*4)
    writer.evaluate("() => {for(const k of [seriesProgressKey,scrutineeringKey,onboardingKey,quizKey]) localStorage.removeItem(k)}")
    writer.close()
    page.evaluate("() => {setTheme('light');setAccent('cinnabar')}")
    page.set_viewport_size(dict(width=1440,height=900))
    go("home")
    print("v24 dashboard passed, live updates, resume links, completion and corrupt storage")


def run_shard(shard_num):
    errors = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME)
        ctx = browser.new_context(viewport={"width":1440,"height":900}, reduced_motion="reduce", offline=True)
        ctx.grant_permissions(["clipboard-read","clipboard-write"])
        page = ctx.new_page()
        page.set_default_timeout(6500)
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.on("console",lambda m: errors.append(m.text) if m.type=="error" else None)
        page.on("request",lambda r: errors.append(r.url) if r.url.startswith(("https:","http:")) else None)
        page.goto(HTML.as_uri())
        page.wait_for_selector(".studio-hero")
        videos,arts,counts = check_data(page)

        def snap(name,top=True):
            page.mouse.move(1,1)
            if top:
                page.evaluate("window.scrollTo({top:0,behavior:'instant'})")
            page.evaluate("document.querySelector('#toast').textContent=''")
            page.wait_for_timeout(80)
            page.screenshot(path=OUT/(name+".png"))

        def go(route):
            page.evaluate("r=>{history.replaceState(null,'','#'+r);render()}", route)

        def theme():
            page.click('[data-act="theme"]')

        if shard_num == 1:
            check_v24_dashboard(page,go,snap)
            check_v23_quiz(page,go,snap)
            check_v22_onboarding(page,go,snap)
            check_motion(page,go)
            check_ink_wash(page,go)
            check_resonance(page,go,snap)
            check_machining(page,go,snap)
            check_covers(page,go,True)
            check_resources_v7(page,go,snap)
            check_v9_explainer(page,go,snap)
            check_v10_series(page,go,snap)
            check_v11_aero_and_importer(page,go,snap)
            check_v12_suspension(page,go,snap)
            check_v13_ev(page,go,snap)
            check_v14_braking_and_progress(page,go,snap)
            check_v15_coupling_and_mini(page,go,snap)
            check_v16_machining_series(page,go,snap)
            check_v17_testing_series(page,go,snap)
            check_v18_calc_visuals(page,go,snap)
            check_v19_powertrain(page,go,snap)
            check_v20_scrutineering(page,go,snap)
            check_v25_all_articles(page,go,snap)
        elif shard_num == 2:
            check_v26_presentation(page,go,snap)
            check_v27_instruments(page,go,snap)
            check_v28_wire_edm(page,go,snap)
            check_v29_3d_models(page,go,snap)
            check_v30_dk7735_edm(page,go,snap)
            check_v31_dk7735_layout(page,go,snap)
            check_v32_cnc_lathe(page,go,snap)
            check_v33_drill_tig(page,go,snap)
        else:
            card_ids = "els=>els.map(el=>el.dataset.bv)"
            top_three = [v["bv"] for v in videos[:3]]
            assert page.locator(".home-picks .video-card").evaluate_all(card_ids)==top_three
            assert page.locator(".volume-number").all_text_contents()==[f"{i:02}" for i in range(1,11)]
            assert page.evaluate("document.querySelector('.car').naturalWidth>1000 && document.querySelectorAll('.pillar').length===4")
            assert page.evaluate("document.querySelector('.studio-stats').textContent.includes(videos.length+' 条')")
            for mode in ("light","dark"):
                if mode=="dark":
                    theme()
                assert page.evaluate("document.documentElement.dataset.theme")==mode
                assert page.evaluate("[...document.querySelectorAll('.car,.studio-bg')].every(el=>!getComputedStyle(el).filter.includes('invert'))")
                snap("home_"+mode)
                if mode=="light":
                    (ROOT/"首页预览.png").write_bytes((OUT/"home_light.png").read_bytes())
                page.locator(".bulletins").evaluate("el=>el.scrollIntoView({block:'center'})")
                snap("home_carousel_"+mode,False)
                if mode=="light":
                    for si in range(1, 6):
                        if si > 1:
                            page.click(".bulletin-next")
                        page.wait_for_timeout(560)
                        snap(f"home_carousel_slide{si}",False)
                    page.click('.bulletin-dots [data-slide="0"]')
                    page.wait_for_timeout(560)
                page.locator(".anatomy-card").evaluate("el=>el.scrollIntoView({block:'center'})")
                snap("home_anatomy_"+mode,False)
                if mode=="light":
                    page.evaluate("scrollTo(0,document.querySelector('.home-picks').offsetTop-100)")
                    snap("home_s_videos",False)
                    page.locator(".topic-grid").evaluate("""el=>{
                    const head=el.closest('section').querySelector('.sec-head');
                    scrollTo(0,head.getBoundingClientRect().top+scrollY-100);
                }""")
                    snap("home_volumes",False)
            for accent in ("indigo","cinnabar"):
                page.click(f'[data-set-accent="{accent}"]')
                assert page.evaluate("document.documentElement.dataset.accent")==accent
            theme()
            page.evaluate("scrollTo(0,0)")
            page.click('[data-act="notice"]')
            page.wait_for_selector("#noticeModal[open]")
            snap("notice_modal")
            page.click('[data-nm-tab="timeline"]')
            assert "阶段" in page.inner_text("#noticeModal")
            page.click('[data-act="notice-ack"]')
            assert not page.is_visible("#noticeModal")
            page.keyboard.press("Control+k")
            page.fill("#finder input","刹车")
            assert "制动" in page.inner_text(".matches")
            for term in (videos[0]["bv"],videos[0]["uploader"],videos[0]["tier"],videos[0]["tags"][0]):
                page.fill("#finder input",term)
                assert page.locator(f'.matches a[href="#watch/{videos[0]["id"]}"]').count()==1,term
            page.fill("#finder input","2.3.3")
            page.click('.matches a[href="#chapter/2/2.3.3"]')
            assert page.locator(".toc a").first.get_attribute("href")==BOOK.as_uri()+"#page=83"
            with ctx.expect_page() as pdf_tab:
                page.locator(".toc a").first.click()
            pdf_tab.value.wait_for_url(BOOK.as_uri()+"#page=83",wait_until="commit")
            pdf_tab.value.close()
            page.bring_to_front()
            page.locator(".done input").first.check()
            page.locator("summary").first.click()
            page.locator("textarea").first.fill("QA测试记录 2026")
            page.reload()
            assert page.locator("textarea").first.input_value()=="QA测试记录 2026"
            assert "1 / 3" in page.inner_text("#progress")
            go("chapter/2")
            snap("chapter_detail")
            snap("chapter_ch2")
            for n in range(1,11):
                go(f"chapter/{n}")
                assert not page.locator(".collage").count()
                if n<=4:
                    assert page.locator(f".blueprint.p{n-1}").count()==1
                else:
                    panel=page.locator(".telemetry")
                    first=next(v for v in videos if v["chapter"]==n)
                    assert panel.locator(f'a[href="#watch/{first["id"]}"]').count()==1
                    matches=[i for i in (10,11,12,0,1,3,5,6,7) if arts[i]["linkedChapter"]==n]
                    links=panel.locator('a[href^="#article/"]')
                    assert links.count()==int(bool(matches))
                    if matches:
                        assert links.first.get_attribute("href")==f"#article/{matches[0]}"
            go("chapter/6")
            page.locator(".done input").first.check()
            assert page.locator(".telemetry progress").get_attribute("value")=="1"
            snap("chapter_ch6")
            page.locator(".done input").first.uncheck()
            assert page.locator(".telemetry progress").get_attribute("value")=="0"
            go("chapter/9")
            snap("chapter_ch9")
            go("articles")
            assert page.locator('.article-card').evaluate_all('els=>els.map(e=>+e.hash.split("/")[1])')==[10,11,12,0,1,3,5,6,7,13,4,8,2,9]
            snap("articles_list")
            page.click('[data-art-sort="零基础优先"]')
            assert page.evaluate("Array.from(document.querySelectorAll('.article-card')).slice(0,10).map(el=>articles[+el.hash.split('/')[1]].level).join('').indexOf('低门槛零基础')===-1")
            page.click('[data-art-sort="系统分类"]')
            ordered = page.evaluate("Array.from(document.querySelectorAll('.article-card'),el=>articles[+el.hash.split('/')[1]].linkedChapter)")
            assert ordered==sorted(ordered)
            page.click('[data-art-cat="空气动力学"]')
            assert page.locator(".article-card").count()==sum(a["category"]=="空气动力学" for a in arts)
            page.click('[data-art-cat="全部"]')
            page.click('[data-art-sort="推荐阅读顺序"]')
            go("article/2")
            snap("article_detail")
            assert page.locator(".reading-guide .doc-analogy").count()==1
            page.click(".article-toc summary")
            assert page.is_visible('.article-toc [data-jump="point-0"]')
            snap("article_toc")
            page.click('.article-toc [data-jump="point-0"]')
            page.wait_for_function("document.querySelector('#point-0').getBoundingClientRect().top<160")
            assert page.evaluate("getComputedStyle(document.querySelector('.article-page aside')).position==='sticky'")
            page.wait_for_function("""() => {
            const bar=document.querySelector('.reading-progress');
            return +bar.ariaValueNow>0 && +bar.ariaValueNow<100 &&
                Math.abs(bar.getBoundingClientRect().width/bar.parentElement.clientWidth - bar.ariaValueNow/100)<.01;
        }""")
            snap("article_reading",False)
            page.locator(".citation").first.click()
            assert page.evaluate("document.activeElement.id==='ref-1'")
            page.evaluate("scrollTo(0,document.body.scrollHeight)")
            page.wait_for_function("document.querySelector('.reading-progress').ariaValueNow==='100'")
            page.click(".article-toc summary")
            assert not page.is_visible('.article-toc [data-jump="point-0"]')
            go("article/9")
            page.click('.citation[data-jump="ref-2"]')
            assert page.evaluate("document.activeElement.id==='ref-2' && document.querySelector('#ref-2 a').hostname==='github.com'")
            go("article/2")
            page.click('[data-act="copy-md"]')
            page.wait_for_function("document.querySelector('#toast').textContent.includes('已复制')")
            assert page.evaluate("async()=> (await navigator.clipboard.readText()).replaceAll('\\r','') === articleToMarkdown(articles[2])")
            go("tools")
            page.wait_for_selector("#chart-tire svg")
            page.wait_for_selector("#chart-aero svg")
            before=page.inner_text("#ct-kpis")
            page.fill("#ct-xfer","20")
            assert before!=page.inner_text("#ct-kpis")
            page.fill("#ct-xfer","67")
            snap("tools_charts")
            go("calc/1")
            assert "1,000" in page.inner_text("#results")
            bar = page.locator(".bm-fill")
            before = bar.get_attribute("style")
            page.fill('[data-range="0"]',"1000")
            assert page.input_value("#ci-0")=="1000" and "2,000" in page.inner_text("#results")
            assert bar.get_attribute("style")!=before
            page.fill("#ci-0","500")
            assert page.input_value('[data-range="0"]')=="500"
            with page.expect_download() as dl:
                page.click('[data-act="download"]')
            assert "1000" in Path(dl.value.path()).read_text("utf8")
            snap("calc_detail")
            go("calc/3")
            page.fill("#ci-3","5")
            assert "失效" in page.inner_text("#results") and page.is_disabled('[data-act="download"]')
            page.fill("#ci-3","")
            assert page.is_disabled('[data-act="download"]')
            go("calc/0")
            page.fill("#ci-0","1")
            assert page.is_enabled('[data-act="download"]')
            page.fill("#ci-0","0")
            assert page.is_disabled('[data-act="download"]')
            page.fill("#ci-0","300")
            go("videos")
            assert page.locator(".video-card").evaluate_all(card_ids)==[v["bv"] for v in videos]
            assert page.locator(".podium-card").evaluate_all(card_ids)==top_three
            for i,v in enumerate(videos[:3]):
                card=page.locator(".podium-card").nth(i)
                assert card.locator(".vc-foot a").first.get_attribute("href")==f'#watch/{v["id"]}'
                assert card.locator(".vc-foot a").last.get_attribute("href")==f'https://www.bilibili.com/video/{v["bv"]}/'
                assert v["uploader"] in card.inner_text() and v["durationText"] in card.inner_text()
            assert page.locator(".rank-group .video-card").evaluate_all(card_ids)==[v["bv"] for v in videos[3:]]
            assert page.locator(".filter-system b").all_text_contents()==list(map(str,[38]+counts))
            check_palette(page,go)
            snap("videos_wall")
            page.click('[data-set-accent="indigo"]')
            check_palette(page,go)
            snap("videos_light_indigo")
            page.click('[data-set-accent="cinnabar"]')
            theme()
            check_palette(page,go)
            snap("videos_dark")
            page.click('[data-set-accent="indigo"]')
            check_palette(page,go)
            snap("videos_indigo")
            page.click('[data-set-accent="cinnabar"]')
            theme()
            page.click('[data-filter="tier"][value="S级·必看"]')
            assert not page.locator(".podium").count()
            assert page.locator(".video-card").count()==12
            assert page.locator(".filter-system b").all_text_contents()==list(map(str,[12]+[
                sum(v["chapter"]==n for v in videos[:12]) for n in range(1,11)]))
            page.click('.catalog-bar [data-act="clear-video"]')
            page.click('[data-filter="view"][value="按系统分组"]')
            assert not page.locator(".podium").count()
            assert page.locator(".rank-group").evaluate_all("gs=>gs.map(g=>g.querySelectorAll('.video-card').length)")==counts
            snap("videos_grouped")
            for key,value in (("system","空气动力学"),("level","零基础"),("tier","S级·必看")):
                page.click(f'[data-filter="{key}"][value="{value}"]')
            expected=[v["bv"] for v in videos if v["level"]=="零基础" and v["chapter"]==9 and v["tier"].startswith("S")]
            assert expected and page.locator(".video-card").evaluate_all(card_ids)==expected
            page.click('[data-filter="system"][value="驾驶与测试"]')
            assert page.locator("#videoBoard .empty").count()==1
            page.click('.catalog-bar [data-act="clear-video"]')
            page.click('[data-filter="view"][value="阶梯总榜"]')
            assert page.locator(".rank-group").count()==3
            page.locator(".video-card h3 a").first.click()
            page.wait_for_selector(".score-bars")
            assert page.locator(".score-bars .track").count()==4
            assert page.evaluate("""[...document.querySelectorAll('.track')].every(el=>
            getComputedStyle(el,'::after').backgroundSize==='25% 100%')""")
            assert page.evaluate("document.querySelector('.watch-pdf a').hash==='#page='+refSection(videos[0].sectionId)[2]")
            assert videos[0]["bv"] in page.inner_text(".watch-page .eyebrow")
            assert page.locator(".watch-pdf a").evaluate("a=>getComputedStyle(a).display==='inline-flex'")
            snap("watch_detail")
            page.click(".score-guide summary")
            assert page.is_visible(".score-guide p")
            page.click(".score-guide summary")
            theme()
            snap("watch_dark")
            theme()
            bad = page.evaluate("""() => {
            window.qaRoutes = ['quiz','onboarding','series','series/powertrain', ...Array.from({length:6},(_,i)=>'series/powertrain/'+(i+1)),
                'series/testing', ...Array.from({length:6},(_,i)=>'series/testing/'+(i+1)),
                'series/machining', ...Array.from({length:6},(_,i)=>'series/machining/'+(i+1)),'series/braking', ...Array.from({length:6},(_,i)=>'series/braking/'+(i+1)),
                'series/ev', ...Array.from({length:6},(_,i)=>'series/ev/'+(i+1)),
                'series/suspension', ...Array.from({length:6},(_,i)=>'series/suspension/'+(i+1)),
                'import','series/aero', ...Array.from({length:6},(_,i)=>'series/aero/'+(i+1)),
                'series/chassis', ...Array.from({length:8},(_,i)=>'series/chassis/'+(i+1)),
                'instruments', ...instruments.map(t=>'instruments/'+t.id),
                'machining', ...machiningGuides.map(g=>'machining/'+g.id),
                ...layerKeys.map(k=>'machining/'+k), ...machTables.map((_,i)=>'machining/table'+i),'home','articles','library','tools','videos','resources','saved',
                ...articles.map((_,i)=>'article/'+i), ...guides.map((_,i)=>'chapter/'+(i+1)),
                ...tools.map((_,i)=>'calc/'+i), ...videos.map(v=>'watch/'+v.id),
                ...seriesWorkflows.powertrain.videos.filter(x=>!videos.some(v=>v.bv===x.bv)).map(x=>'watch/'+x.bv),
                ...sources.map((_,i)=>'resources/'+i)];
            qaRoutes.push(...toc.map(([id])=>'chapter/'+parseInt(id)+'/'+id));
            return qaRoutes.filter(r=>{
                history.replaceState(null,'','#'+r);
                render();
                const html = document.querySelector('main').innerHTML;
                const section=r.split('/')[2];
                if (section && r.startsWith('chapter/') && document.querySelector('.toc a').hash!=='#page='+refSection(section)[2]) return true;
                if (r.startsWith('watch/BV')) {
                    const bv=r.split('/')[1];
                    if ($('.watch-mini-diagram')?.dataset.bv!==bv ||
                        +$('.workflow-svg').dataset.workflowStage!==videoToSeriesStage[bv].id) return true;
                } else if (r.startsWith('watch/')) {
                    const v=videoById.get(+r.split('/')[1]);
                    const stage=videoToSeriesStage[v.bv];
                    const mini=$('.watch-mini-diagram');
                    if (!!mini!==(!!stage && !videoExplainers[v.bv])) return true;
                    if (mini && (mini.dataset.slug!==stage.slug ||
                        +mini.querySelector('.workflow-svg').dataset.workflowStage!==stage.id)) return true;
                    const expected=articles.flatMap((a,i)=>a.linkedChapter===v.chapter?['#article/'+i]:[]);
                    const actual=[...document.querySelectorAll('.watch-reading a')].map(a=>a.hash);
                    if (actual.join()!==expected.join() || document.querySelector('.watch-pdf a').hash!=='#page='+refSection(v.sectionId)[2]) return true;
                }
                if (r.startsWith('article/') && [...document.querySelectorAll('.citation')].some(b=>!document.getElementById(b.dataset.jump))) return true;
                return !document.querySelector('h1') || html.includes('undefined') ||
                    html.includes('[object Object]') || (r.startsWith('watch/') && !document.querySelector('.watch-page'));
            });
        }""")
            assert not bad,bad
            assert page.evaluate("new Set(qaRoutes).size>=370")
            print("Routes checked",page.evaluate("qaRoutes.length"))
            go("home")
            for w in [320,360,980,981,390,768,1024,1440]:
                page.set_viewport_size({"width":w,"height":844})
                go("home")
                check_carousel_layout(page,w)
                check_ink_wash(page,go)
                overflow=page.evaluate("""() => {
                return [...qaRoutes,'grouped'].filter(r=>{
                    videoFilter.view=r==='grouped'?'按系统分组':'阶梯总榜';
                    history.replaceState(null,'','#'+(r==='grouped'?'videos':r));
                    render();
                    return Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)>innerWidth ||
                        [...document.querySelectorAll('.vstamp')].some(el=>getComputedStyle(el).whiteSpace!=='nowrap');
                });
            }""")
                print(f"width={w} overflow={overflow}")
                assert not overflow,overflow
                if w in (320,360,980,981):
                    continue
                if w in (768,1024):
                    page.click('[data-filter="view"][value="阶梯总榜"]')
                    snap(f"videos_{w}")
                if w>=1024:
                    assert page.evaluate("""Math.abs(document.querySelector('.filter-view').offsetTop -
                    document.querySelector('.filter-level').offsetTop)<10""")
                assert page.locator(".filter-system").evaluate("el=>new Set([...el.querySelectorAll('button')].map(b=>b.offsetTop)).size===1")
                if w==390:
                    snap("mobile_grouped")
                    page.click('[data-filter="view"][value="阶梯总榜"]')
                    snap("mobile_videos")
                    first=page.locator(".podium-card").first.bounding_box()
                    assert first["y"]<780 and first["height"]<420
                    print("390px first card top/bottom",round(first["y"]),round(first["y"]+first["height"]))
                    assert page.locator(".filter-system").evaluate("""el=>el.scrollWidth>el.clientWidth &&
                    getComputedStyle(el).flexWrap==='nowrap' && new Set([...el.querySelectorAll('button')].map(b=>b.offsetTop)).size===1""")
                    page.locator(".filter-system button").last.click()
                    assert page.locator(".filter-system").evaluate("el=>el.scrollLeft>0 && document.documentElement.scrollWidth===390")
                    assert page.locator(".video-card").count()==counts[-1]
                    page.click('.catalog-bar [data-act="clear-video"]')
                    assert page.locator(".filter-system").evaluate("el=>el.scrollLeft===0")
                    go("home")
                    snap("mobile_390")
                    check_swipe(page)
                    page.set_viewport_size({"width":390,"height":1170})
                    page.locator(".bulletin-frame").evaluate("el=>el.scrollIntoView({block:'center'})")
                    snap("mobile_carousel",False)
                    page.click(".bulletin-next")
                    page.wait_for_timeout(560)
                    snap("mobile_e27",False)
                    page.click(".bulletin-prev")
                    page.set_viewport_size({"width":390,"height":844})
                    go("articles")
                    snap("mobile_articles")
                    go("article/2")
                    page.locator(".citation").first.click()
                    assert page.locator(".references").evaluate("e=>e.getBoundingClientRect().top>110 && e.getBoundingClientRect().bottom<innerHeight")
                    snap("mobile_references",False)
                    go("chapter/6")
                    snap("mobile_chapter")
                    go("watch/"+str(videos[0]["id"]))
                    snap("mobile_watch")
            mobile = ctx.new_cdp_session(page)
            mobile.send("Emulation.setDeviceMetricsOverride", dict(width=390,height=844,deviceScaleFactor=3,mobile=True))
            go("home")
            page.wait_for_function("devicePixelRatio===3 && $('#windTunnelCanvas').width===780")
            mobile.send("Emulation.clearDeviceMetricsOverride")
            mobile.detach()
            page.goto((ROOT/"site/index.html").as_uri()+"#videos")
            page.wait_for_selector(".video-card")
            check_covers(page,go,False)
            go("videos")
            assert page.locator(".video-card").count()==len(videos)
            go("home")
            assert page.locator(".bulletin-slide").count()==5
            assert page.evaluate("$$('.bulletin-image').every(el=>getComputedStyle(el).backgroundImage.includes('.webp'))")
            go("library")
            assert page.locator(".pit-wall .pit-led").count()==10
            assert page.locator(".scrut-gates button").count()==6
            go("chapter/2")
            page.wait_for_selector("[data-page]")
            page.set_input_files("#pdfFile", {"name":"bad.pdf","mimeType":"application/pdf","buffer":b"notpdf"})
            page.wait_for_function("document.querySelector('#toast').textContent.includes('有效')")
            page.set_input_files("#pdfFile",str(BOOK))
            page.wait_for_selector('.toc a[href^="blob:"]')
            assert page.locator('.toc a[href$="#page=83"]').count() >= 1
        browser.close()
    assert not errors, errors


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--shard", choices=("1/3", "2/3", "3/3"))
    args = parser.parse_args()
    shard = int(args.shard[0]) if args.shard else None

    def should_run(n):
        return shard is None or shard == n

    OUT.mkdir(exist_ok=True, parents=True)
    if should_run(1):
        check_package()
    for shard_num in (1, 2, 3):
        if should_run(shard_num):
            run_shard(shard_num)
    print(f"ALL QA CHECKS PASSED! {OUT}" + (f" (shard {shard}/3)" if shard else ""))


if __name__ == "__main__":
    main()
