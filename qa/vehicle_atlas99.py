"""Offline vehicle atlas and illustrated TL handbook regression."""
import json
import re
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME
from exam52 import ROOT, HTML, check_svg
from raw_toggle96 import exam_theme, layout

OUT = ROOT / "work/v99_check"
ATLAS = ROOT / "vehicle-atlas.html"
RULES = set("T1.1.1 T1.3.1 T2.1.1 T2.3.1 T2.5.1 T2.6.1 T2.7.1 T3.1.1 T3.3.1 T3.4.1 T3.6.1".split())
WIDTHS = (1440, 1280, 1024, 768, 560, 414, 390, 320)
DESKTOP = {"width": 1440, "height": 960}


def files():
    components = ROOT / "frontend/components"
    size = HTML.stat().st_size
    chassis = (components / "exam-diagrams.js").stat().st_size
    vehicle = (components / "exam-vehicle-diagrams.js").stat().st_size
    assert 0 < size < 4_500_000 and 0 < chassis <= 26_000 and 0 < vehicle <= 7_500
    site_bytes = (ROOT / "site/vehicle-atlas.html").read_bytes()
    assert site_bytes and ATLAS.read_bytes().replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        names = [n for n in archive.namelist() if n.split("/")[-1] == ATLAS.name]
        assert names and all(archive.read(n) == site_bytes for n in names)
    for path in (HTML, ATLAS):
        assert not re.search(r"\bfetch\s*\(|\bimport\s*\(|^\s*(?:import|export)\s", path.read_text("utf8"), re.M)
    return size, chassis, vehicle


def shot(page, name, target):
    target.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    page.screenshot(path=OUT / f"v99_{name}.png")


def themes(page, exam=False):
    for mode in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            if exam:
                exam_theme(page, mode, accent)
                selector = ".eb-illustrated-badge,.eb-dim-head b,.eb-card-toggle,.eb-atlas a"
            else:
                value = " ".join(x for x in ("dark" if mode == "dark" else "",
                                             "blue" if accent == "indigo" else "") if x)
                page.select_option("#theme", value)
                page.evaluate("""() => Promise.all(document.getAnimations()
                    .filter(a=>a instanceof CSSTransition).map(a=>a.finished.catch(()=>{})))""")
                selector = "#title,#method,#note,#mode,#result,#filters button"
            for width in WIDTHS:
                layout(page, width, (mode, accent), selector)
                if not exam and width == 390 and mode == "light" and accent == "cinnabar":
                    shot(page, "vatlas_mobile_390", page.locator("#drawing"))
    page.set_viewport_size(DESKTOP)


def atlas(page):
    page.goto(ATLAS.as_uri())
    buttons = page.locator("#index [data-id]")
    buttons.first.wait_for()
    ids = buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)")
    assert len(ids) == len(set(ids)) == 17
    assert set(buttons.evaluate_all("bs=>bs.map(b=>b.dataset.rule)")) == RULES
    raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    drawing = page.locator("#drawing")

    def select(code):
        page.locator(f'#index [data-id="{code}"]').click()
        assert page.input_value("#jump") == code

    page.select_option("#theme", "")
    for code in ids:
        select(code)
        svg = drawing.locator("svg")
        assert svg.locator("circle.datum").count() == 2, code
        assert svg.locator('.fault path[stroke-dasharray="12 7"]').count(), code
        assert svg.locator("text").count() >= 4, code
        check_svg(svg)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), code

    search = page.locator("#search")
    search.fill("T3.6.1")
    assert buttons.count() == 1 and buttons.first.get_attribute("data-id") == "T3.6.1"
    search.fill("no-such-plate")
    assert not buttons.count() and page.is_visible("#empty")
    search.fill("")
    filters = page.locator("#filters button")
    assert filters.count() == 6
    for i in (1, 2, 3, 4, 5, 0):
        filters.nth(i).click()
        expected = page.evaluate("i=>plates.filter(p=>!i||p.group===groups[i]).map(p=>p.id)", i)
        assert expected and buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)") == expected

    select("T2.1.1")
    for value, status in (("80", "通过"), ("75", "通过"), ("-1", "输入无效"), ("60", "红线")):
        page.fill("#value", value)
        assert page.inner_text("#result").startswith(status)
    page.fill("#value", "80")
    shot(page, "vatlas_T211_1440", drawing)
    page.click("#raw-toggle")
    assert page.is_visible("#raw-box")
    assert page.locator("#raw-box .raw-text").all_text_contents() == [x["text"] for x in raw["T2.1.1"]]
    page.click("#raw-toggle")
    assert page.is_hidden("#raw-box")
    with page.expect_download() as download:
        page.click("#export")
    file = download.value
    assert file.suggested_filename == "VEHICLE-RULES-AUDIT.json"
    audit = json.loads(file.path().read_bytes())
    assert audit["total"] == 17 and audit["rules"] == 11
    assert [x["id"] for x in audit["items"]] == ids
    assert next(x for x in audit["items"] if x["id"] == "T2.1.1")["value"] == 80
    select("T3.4.2b")
    page.click("#mode")
    assert page.inner_text("#mode") == "❌ 常见错误量法" and page.is_visible(".fault path")
    shot(page, "vatlas_T341_wrong", drawing)
    page.click("#mode")
    assert page.is_hidden(".fault path")
    select("T3.6.1")
    page.select_option("#theme", "dark")
    shot(page, "vatlas_T361_dark", drawing)
    select("T2.1.1")
    themes(page)


def handbook(page):
    url = HTML.as_uri() + "#exam/TL"
    page.goto(url)
    bar = page.locator(".eb-collapse-bar")
    bar.wait_for()
    exam_theme(page, "light", "cinnabar")
    cards = page.locator(".eb-lesson")
    assert cards.count() == 11 and set(cards.locator(".eb-clause-id").all_inner_texts()) == RULES
    assert cards.filter(has=page.locator(".eb-illustrated-badge", has_text="已用图解释")).count() == 11

    def state(opened):
        assert cards.evaluate_all("""(cards,ids)=>cards.every(c=>{
            const open=ids.includes(c.id.slice(3)),body=c.querySelector('.eb-lesson-body');
            return c.querySelector('[data-eb-card-toggle]').ariaExpanded===String(open)
                && body.hidden!==open && !!body.getClientRects().length===open;
        })""", list(opened))

    state([])
    shot(page, "exam_tl_collapsed_1440", bar)
    index = page.locator("details.eb-atlas")
    index.locator("summary").click()
    assert index.locator('a[href^="#exam/TL/"]').count() == 8
    assert index.locator('a[href="vehicle-atlas.html"]').count() == 1
    page.click('[data-eb-expand-all="1"]')
    state(RULES)
    figures = cards.locator(".eb-dim-figure")
    assert figures.count() == 8
    for figure in figures.all():
        check_svg(figure.locator("svg"))
    zoom = figures.first.locator("[data-dim-zoom]")
    zoom.click()
    dialog = page.locator("dialog.eb-dim-dialog[open]")
    check_svg(dialog.locator("svg"))
    dialog.locator("button").click()
    page.locator(".eb-dim-dialog").wait_for(state="detached")
    assert zoom.evaluate("b=>b===document.activeElement")
    themes(page, exam=True)
    exam_theme(page, "light", "cinnabar")
    page.goto(url + "/T2.1.1")
    page.locator('[data-eb-card-toggle="T3.1.1"][aria-expanded="false"]').wait_for()
    state(["T2.1.1"])
    shot(page, "exam_tl_T211_1440", page.locator('[id="eb-T2.1.1"] .eb-dim-figure'))


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    sizes = files()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        for check in (atlas, handbook):
            page = browser.new_page(viewport=DESKTOP)
            page.on("pageerror", lambda error: errors.append(str(error)))
            check(page)
            page.close()
        browser.close()
    assert not errors, errors
    print("vehicle_atlas99 OK", *sizes)


if __name__ == "__main__":
    main()
