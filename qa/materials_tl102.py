"""Offline materials workbench, exam module filters and vehicle diagrams."""
import re
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from raw_toggle96 import LAYOUT
from testing57 import CHROME
from ux_pack101 import check_contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v102_check"
HTML = ROOT / "方程式工坊.html"
DESKTOP = {"width": 1440, "height": 1100}


def check_files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    root_bytes = (ROOT / "materials.html").read_bytes()
    site_bytes = (ROOT / "site/materials.html").read_bytes()
    assert root_bytes and root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("materials.html") == site_bytes
    return size


def no_overflow(page):
    assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), page.url


def shot(page, name, target):
    target.evaluate("el => el.scrollIntoView({block:'center', behavior:'instant'})")
    page.screenshot(path=OUT / f"v102_{name}.png", animations="disabled")


def check_cg(svg):
    expect(svg).to_be_visible()
    expect(svg).to_contain_text(re.compile("重心|CG"))
    # A plumb line must remain vertical in screen coordinates, even on a tilted car.
    assert svg.evaluate("""svg => [...svg.querySelectorAll('line,path,polyline')].some(el => {
        if (!el.getClientRects().length || getComputedStyle(el).stroke === 'none') return false;
        const matrix = el.getScreenCTM();
        const a = el.getPointAtLength(0).matrixTransform(matrix);
        const b = el.getPointAtLength(el.getTotalLength()).matrixTransform(matrix);
        return Math.abs(a.x-b.x)<1 && Math.abs(a.y-b.y)>30;
    })"""), "Missing vertical gravity line"


def check_exam(page):
    page.goto(HTML.as_uri() + "#exam/TS")
    pills = page.locator("[data-eb-mod-filter]")
    for label in ("全部", "尺寸约束", "材料要求", "检验流程"):
        expect(pills.filter(has_text=label)).to_be_visible()
    banner = page.locator(".eb-mod-banner")
    for href in ("atlas.html", "materials.html"):
        expect(banner.locator(f'a[href="{href}"]')).to_be_visible()
    material = pills.filter(has_text="材料要求")
    reset = pills.filter(has_text="全部")
    cards = page.locator(".eb-lesson:visible")
    expect(cards).to_have_count(21)
    material.click()
    expect(material).to_have_attribute("aria-pressed", "true")
    ids = cards.evaluate_all("els => els.map(el => el.id.slice(3))")
    assert set(ids) == {
        "T4.4.1", "T4.5.1", "T4.7.1", "T4.22.1", "T4.24.1", "T4.31.1", "T6.1.2", "T6.7.1"
    }, ids
    expect(page.locator('.eb-lesson:not([data-eb-mod="mat"]):visible')).to_have_count(0)
    page.locator(".eb-data[open] summary").click()
    banner.evaluate("el => el.scrollIntoView({block:'start', behavior:'instant'})")
    page.evaluate("window.scrollBy({top:-100, behavior:'instant'})")
    expect(material).to_be_in_viewport()
    expect(banner).to_be_in_viewport()
    page.screenshot(path=OUT / "v102_exam_ts_modules_1440.png", animations="disabled")
    reset.click()
    expect(cards).to_have_count(21)

    lift = page.locator('[id="eb-T3.4.1"]')
    figures = lift.locator(".eb-dim-figure")
    page.goto(HTML.as_uri() + "#exam/TL/T3.4.1")
    expect(lift.locator(".eb-card-toggle")).to_have_attribute("aria-expanded", "true")
    expect(figures).to_have_count(2)
    expect(figures.locator("svg:visible")).to_have_count(2)
    expect(figures.first).to_contain_text("后视")
    for height in ("75", "200", "100"):
        expect(figures.last).to_contain_text(height)
    no_overflow(page)
    shot(page, "exam_T341_1440", figures.last.locator(".eb-dim-head"))

    page.goto(HTML.as_uri() + "#exam/TL/T3.6.1")
    tilt = page.locator('[id="eb-T3.6.1"]')
    expect(tilt.locator(".eb-card-toggle")).to_have_attribute("aria-expanded", "true")
    cg = tilt.locator(".eb-dim-figure svg")
    check_cg(cg)
    shot(page, "exam_T361_1440", cg)

    page.goto(HTML.as_uri() + "#exam/TL")
    material.click()
    expect(material).to_have_attribute("aria-pressed", "true")
    expect(lift).to_be_hidden()
    page.locator('.fl-rule-ref a[href="#exam/TL/T3.4.1"]').filter(has_text="查看条款").first.click()
    expect(reset).to_have_attribute("aria-pressed", "true")
    expect(lift.locator(".eb-card-toggle")).to_have_attribute("aria-expanded", "true")
    expect(figures.locator("svg:visible")).to_have_count(2)


def check_tube(page, preset, grades, verdict):
    page.get_by_role("button", name=preset, exact=True).click()
    for grade in grades:
        row = page.locator("#grades tr").filter(has_text=grade)
        expect(row.locator("td").last).to_have_text(verdict)


def check_materials(page):
    page.goto((ROOT / "materials.html").as_uri())
    tabs = page.get_by_role("tab")
    expect(tabs).to_have_count(5)
    expect(page.locator("#tubing")).to_have_attribute("aria-selected", "true")
    check_tube(page, "25.4×1.25", ("第一类", "第二类"), "FAIL")
    check_tube(page, "25.4×2.4", ("第一类", "第二类", "第三类"), "PASS")
    inertia = re.search(r"I\s+([\d.]+)", page.locator("#result").inner_text())
    assert inertia and abs(float(inertia.group(1)) - 11592) < 1
    toggle = page.get_by_text("查看规则原文", exact=True).first
    toggle.click()
    page.locator(".raw .hl-must").first.wait_for()
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", value=theme)
        # v101 waits for CSSTransition and composites translucent layers in raw_toggle96.LAYOUT.
        check_contrast(page, "body", "", theme)
        failures = page.evaluate(LAYOUT, "button, a, label, th, td, summary, #result, .metrics span")
        assert not failures, (theme, failures)
        if theme in ("", "dark"):
            shot(page, "materials_tubing_" + (theme or "light"), toggle)
    page.select_option("#theme", value="")
    page.set_viewport_size({"width": 390, "height": 844})
    no_overflow(page)
    shot(page, "materials_mobile_390", tabs.first)
    for name, rule in (
        ("alt", "TS/T4.5.1"),
        ("shield", "TS/T4.22.1"),
        ("comp", "TS/T4.31.1"),
        ("fast", "TT/T11.1.1"),
    ):
        tab = page.locator("#" + name)
        tab.click()
        expect(tab).to_have_attribute("aria-selected", "true")
        link = page.locator(f'a[href$="方程式工坊.html#exam/{rule}"]:visible').filter(has_text="精读卡片 ↗").first
        expect(link).to_be_visible()
        for card in page.locator("#cards article:visible").all():
            assert card.locator("h2").inner_text().strip() and card.locator("p").first.inner_text().strip()
            expect(card.get_by_role("link", name="精读卡片 ↗")).to_have_attribute("href", re.compile(r"#exam/[^/]+/[^/]+$"))
        no_overflow(page)


def check_atlas(page):
    page.set_viewport_size(DESKTOP)
    page.goto((ROOT / "vehicle-atlas.html").as_uri())
    page.locator('#index button[data-id="T3.6.1"]').click()
    svg = page.locator("#drawing svg")
    check_cg(svg)
    fault = svg.locator("path.fault")
    assert fault.evaluate("el => getComputedStyle(el).display === 'none'")
    page.locator("#mode").click()
    expect(page.locator("#mode")).to_contain_text("常见错误量法")
    assert fault.evaluate("el => getComputedStyle(el).display !== 'none'")
    expect(svg.locator("g.fault path").first).to_be_visible()
    assert fault.evaluate("el => el.getBBox().width < 1 && el.getBBox().height > 100")
    shot(page, "vatlas_T361_1440", svg)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    size = check_files()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport=DESKTOP)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        check_exam(page)
        check_materials(page)
        check_atlas(page)
        browser.close()
    assert not errors, errors
    print(f"materials_tl102 OK bundle={size}")


if __name__ == "__main__":
    main()
