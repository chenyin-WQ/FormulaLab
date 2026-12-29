"""Offline v52 handbook and FSC rush regression."""
import json
import re
from pathlib import Path

from playwright.sync_api import sync_playwright
from partflow50 import CHROME, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v52_check"
HTML = ROOT / "方程式工坊.html"


def check_svg(svg):
    svg.wait_for()
    issues = svg.evaluate("""s => {
        const {width:w,height:h}=s.viewBox.baseVal, errors=[], boxes=[];
        for (const t of s.querySelectorAll('text')) {
            if (getComputedStyle(t).display === 'none') continue;
            const b=t.getBBox(), name=t.textContent;
            if (!b.width || !b.height || b.x<0 || b.y<0 || b.x+b.width>w || b.y+b.height>h)
                errors.push(name);
            for (const a of boxes) {
                const ox=Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x);
                const oy=Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y);
                if(ox>4 && oy>4) errors.push([a.name,name]);
            }
            boxes.push({name,x:b.x,y:b.y,width:b.width,height:b.height});
        }
        return boxes.length ? errors : ['empty'];
    }""")
    assert not issues, issues


def layout(page, selectors):
    for theme in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            page.evaluate("([t,a])=>{setTheme(t);setAccent(a)}", [theme, accent])
            for width in (320, 360, 390, 768, 980, 981, 1024, 1440):
                page.set_viewport_size({"width": width, "height": 900})
                overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
                assert overflow <= 0, (page.url, width, theme, accent, overflow)
            page.evaluate("""() => Promise.all(document.getAnimations()
                .filter(a=>a instanceof CSSTransition).map(a=>a.finished.catch(()=>{})))""")
            pairs = page.evaluate(r"""selectors => selectors.map(sel=>{
                const el=document.querySelector(sel);
                let bg=[255,255,255];
                const layers=[];
                for(let p=el;p;p=p.parentElement) layers.unshift(p);
                for(const p of layers){
                    const [r,g,b,a=1]=getComputedStyle(p).backgroundColor.match(/[\d.]+/g).map(Number);
                    bg=[r,g,b].map((v,i)=>Math.round(v*a+bg[i]*(1-a)));
                }
                return [sel,getComputedStyle(el).color,bg.join(',')];
            })""", [".eb-reader", ".eb-cls-bar [aria-pressed=true]", *selectors])
            for selector, fg, bg in pairs:
                assert contrast(fg, bg) >= 4.5, (theme, accent, selector, fg, bg)
    page.evaluate("setTheme('light');setAccent('cinnabar')")


def start(page, cooldown):
    page.click('[data-rush-cls="FSEC"]')
    page.click('[data-rush-mode="fast"]')
    assert page.input_value("#rush-cooldown") == "5"
    page.select_option("#rush-cooldown", str(cooldown))
    page.fill("#rush-team", "测试车队")
    page.click("#rush-start")
    assert page.is_disabled("#rush-submit")
    assert re.fullmatch(r"\d{2}:\d{2}", page.inner_text("#rush-timer"))
    assert page.locator("[data-rush-jump]").count() == 10
    page.click('[data-rush-flag="0"]')
    assert "存疑" in page.inner_text('[data-rush-jump="0"]')
    page.click(".rush-lookup summary")
    page.fill("#rush-find", "EV5.3.1")
    assert "120 VDC" in page.inner_text(".rush-lookup div")
    page.click(".rush-lookup summary")


def miss_one(page):
    questions = page.evaluate("""() => rushState.indices.map(i=>{
        const q=examBook.quiz[i];
        return [q.question,q.correct,q.options.length,examChapterOf(q.card).id];
    })""")
    assert len(questions) == 10
    for i, (_, correct, count, chapter) in enumerate(questions):
        assert chapter not in ("CV", "AV")
        picks = correct
        if i == 0:
            picks = correct[:1] if len(correct) > 1 else [(correct[0] + 1) % count]
        for j in picks:
            page.check(f'#rush-q{i} input[value="{j}"]')
    page.click("#rush-submit")
    alert = page.inner_text(".rush-alert")
    assert alert == "本轮未满分：答对 9 / 10 题（尚有 1 题有误）——按官方抢号规则不透露具体错题，请结合存疑标记复查！", alert
    assert questions[0][0] not in alert and "第1题" not in alert
    assert not page.locator(".rush-plate").count()
    return questions[0][1]


def run(page):
    def visit(route, selector):
        page.goto(HTML.as_uri() + "#exam" + route)
        page.wait_for_selector(selector)

    def shot(name):
        page.screenshot(path=OUT / f"v52_{name}.png")

    visit("", ".eb-cover")
    assert page.locator("header nav a").count() == 7
    assert page.evaluate("[examAll.length, examBook.quiz.length]") == [111, 75]
    page.click('[data-eb-cls="FSEC"]')
    for chapter, match in (("CV", "opt"), ("AV", "opt"), ("EV", "req")):
        link = page.locator(f'.eb-desktop-toc a[href="#exam/{chapter}"]')
        assert link.get_attribute("data-cls-match") == match

    visit("/TS", "#eb-T4\\.10\\.5")
    page.click("[data-eb-mask]")
    value = page.locator(".eb-reader.eb-masked .fl-rule-value").first
    value.click()
    assert value.evaluate("e=>e.classList.contains('eb-revealed')")
    shot("exam_mask_1440")
    page.click(".eb-mask-reset")
    assert not page.locator(".eb-revealed").count()
    page.click("[data-eb-mask]")
    page.click('[data-eb-expand-all="1"]')
    layout(page, [".fl-rule-value", ".eb-key b", ".eb-diagram figcaption"])
    for route in ("TS/T4.10.5", "TS/T5.1.1", "TT/T9.3.1", "EV/EV5.3.1", "EV/EV4.6.1", "D/D6.4.1"):
        selector = f'[id="eb-{route.split("/")[1]}"] .eb-diagram svg'
        visit("/" + route, selector)
        svg = page.locator(selector)
        check_svg(svg)
        if route == "TS/T4.10.5":
            page.wait_for_function("s=>document.querySelector(s).getBoundingClientRect().top<innerHeight", arg=selector)
            svg.evaluate("s=>s.scrollIntoView({block:'center',behavior:'instant'})")
            shot("exam_diagrams_1440")

    visit("/rush", "#rush-start")
    shot("rush_lobby_1440")
    layout(page, ["#rush-start", "#rush-team", "[data-rush-mode=std]"])
    start(page, 5)
    layout(page, ["#rush-timer", "#rush-proj", "#rush-submit"])
    page.set_viewport_size({"width": 390, "height": 844})
    page.locator(".rush-bar").evaluate("e=>e.parentElement.scrollIntoView()")
    shot("rush_390")
    page.set_viewport_size({"width": 1440, "height": 900})
    miss_one(page)
    assert page.is_disabled("#rush-submit") and "冷却" in page.inner_text("#rush-submit")
    shot("rush_arena_wrong")
    page.wait_for_selector("#rush-submit:enabled", timeout=7000)
    page.click("#rush-restart")
    start(page, 0)
    correct = miss_one(page)
    assert page.is_enabled("#rush-submit")
    for j in correct:
        page.check(f'#rush-q0 input[value="{j}"]')
    page.click("#rush-submit")
    plate = page.locator("svg.rush-plate")
    check_svg(plate)
    car = plate.locator("text").nth(1).text_content()
    assert re.fullmatch(r"E(0[7-9]|[1-8]\d|90)", car), car
    records = page.evaluate("JSON.parse(localStorage['flab2.exam52.records'])")
    assert 1 <= len(records) <= 10 and records[0]["carNo"] == car
    assert records[0]["team"] == "测试车队" and records[0]["accuracy"] == 90
    assert page.locator('.eb-question a[href^="#exam/"]').count() == 10
    with page.expect_download() as event:
        page.click("#rush-export")
    download = event.value
    assert download.suggested_filename == f"FSC-RUSH-{car}.json"
    assert not download.failure()
    assert json.loads(download.path().read_text("utf8"))["carNo"] == car
    page.evaluate("setTheme('dark');setAccent('indigo')")
    plate.evaluate("s=>s.scrollIntoView({block:'center',behavior:'instant'})")
    shot("rush_plate_dark_blue")
    page.click("#rush-restart")
    assert "测试车队" in page.inner_text(".eb-reader table")
    for query, href in (("模拟抢车号", "#exam/rush"), ("电车三电", "evpack.html")):
        page.keyboard.press("Control+k")
        page.fill("#finder input", query)
        page.wait_for_selector(f'#finder .matches a[href="{href}"]')
        page.keyboard.press("Escape")


def main():
    size = HTML.stat().st_size
    assert size <= 4_850_000, size
    assert size < 4_500_000, size
    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        context = browser.new_context(offline=True, reduced_motion="reduce", accept_downloads=True,
                                      viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(8000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        run(page)
        browser.close()
    assert not errors, errors
    print("exam52 OK", size)


if __name__ == "__main__":
    main()
