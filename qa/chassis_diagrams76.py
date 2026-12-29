"""Offline v76 chassis workflow and TS dimension atlas regression."""
from pathlib import Path

from playwright.sync_api import sync_playwright
from partflow50 import CHROME, contrast
from exam52 import check_svg, layout

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "方程式工坊.html"
OUT = ROOT / "work/v76_check"


def shot(target, name):
    target.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    target.screenshot(path=OUT / f"v76_{name}.png")


def atlas(page):
    page.goto(HTML.as_uri() + "#exam/TS")
    page.click("details.eb-atlas:not([open]) > summary")
    page.click('[data-eb-expand-all="1"]')
    links = page.locator(".eb-atlas-links a")
    links.first.wait_for()
    assert links.count() == 19
    ids = links.evaluate_all("""links=>links.map(a=>{
        const id=a.hash.split('/')[2];
        return a.hash==='#exam/TS/'+id && document.getElementById('eb-'+id)
            ?.querySelectorAll('.eb-diagram svg').length===1 ? id : null;
    })""")
    assert None not in ids and len(set(ids)) == 19, ids
    figures = page.locator(".eb-dim-figure svg")
    assert figures.count() == 26
    for svg in figures.all():
        check_svg(svg)
    assert page.locator(".eb-reader svg").evaluate_all(
        "ss=>ss.every(s=>!/#fbfaf6|#223e42|NaN|undefined/i.test(s.outerHTML))")

    zoom = page.locator(".eb-dim-head button").first
    dialog = page.locator(".eb-dim-dialog[open]")
    for escape in (True, False):
        zoom.click()
        dialog.locator("svg").wait_for()
        assert dialog.locator("svg").get_attribute("aria-label") == figures.first.get_attribute("aria-label")
        if escape:
            page.keyboard.press("Escape")
        else:
            dialog.locator("button").click()
        page.locator(".eb-dim-dialog").wait_for(state="detached")
        assert zoom.evaluate("b=>document.activeElement===b")

    # exam52 exercises all four palettes at 320, 360, 390, 768, 980, 981, 1024 and 1440.
    layout(page, [".eb-atlas-links a", ".eb-dim-head b", ".eb-dim-head button",
                  ".eb-dim-figure figcaption", ".eb-dim-figure figcaption a"])
    frame = page.locator('[id="eb-T4.1.1"] .eb-dim-figure')
    shot(frame, "exam_T411")
    shot(page.locator('[id="eb-T4.12.4"] .eb-dim-figure').first, "exam_T4124")
    for theme in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            page.evaluate("([t,a])=>{setTheme(t);setAccent(a)}", [theme, accent])
            page.evaluate("""()=>Promise.all(document.getAnimations()
                .filter(a=>a instanceof CSSTransition).map(a=>a.finished.catch(()=>{})))""")
            colors = page.locator(".eb-dim-scroll").evaluate_all("""els=>els.map(el=>[
                getComputedStyle(el).backgroundColor,
                ...new Set([...el.querySelectorAll('text')].map(t=>getComputedStyle(t).fill))
            ])""")
            assert len(colors) == 26
            for bg, *inks in colors:
                assert inks and all(contrast(fg, bg) >= 4.5 for fg in inks), (theme, accent, inks, bg)
                if theme == "dark":
                    assert bg != "rgb(251, 250, 246)" and contrast("255,255,255", bg) >= 4.5, bg
    shot(frame, "exam_dark")
    page.evaluate("setTheme('light');setAccent('cinnabar')")
    page.set_viewport_size({"width": 390, "height": 844})
    assert frame.locator(".eb-dim-scroll").evaluate("e=>e.scrollWidth>e.clientWidth")
    frame.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.screenshot(path=OUT / "v76_exam_390.png")


def chassis(page):
    page.set_viewport_size({"width": 1440, "height": 900})
    page.goto(HTML.as_uri() + "#series/chassis")
    for stage in (1, 3, 6, 7, 8):
        page.click(f'[data-step="{stage-1}"]')
        for mode in range(3 if stage == 7 else 1):
            if stage == 7:
                page.click(f'[data-loadcase="{mode}"]')
            svg = page.locator(f'.workflow-svg[data-workflow-stage="{stage}"][data-submode="{mode}"]')
            check_svg(svg)
            assert svg.get_attribute("viewBox") == "0 0 920 440"
            assert svg.evaluate("s=>!/skewY|NaN|undefined/i.test(s.outerHTML)"), (stage, mode)
            if stage != 7:
                shot(svg, f"series_s{stage}")


def main():
    size = HTML.stat().st_size
    source = (ROOT / "frontend/components/exam-diagrams.js").stat().st_size
    assert size < 4_500_000, size
    assert source <= 26_000, source
    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(offline=True, reduced_motion="reduce",
                                viewport={"width": 1440, "height": 900})
        page.set_default_timeout(8000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        atlas(page)
        chassis(page)
        browser.close()
    assert not errors, errors
    print("chassis_diagrams76 OK", size, source)


if __name__ == "__main__":
    main()
