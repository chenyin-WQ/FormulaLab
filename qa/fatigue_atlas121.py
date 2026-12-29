"""Offline fatigue atlas, dual datums, theme contrast and audit export."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT, check_svg
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v121_check"
ATLAS = ROOT / "fatigue-atlas.html"
IDS = [
    "FAT-01", "FAT-02", "FAT-03", "WLD-01", "BLT-01", "LUG-01",
    "BCK-01", "CMP-01", "TRD-01", "AXL-01", "WHL-01", "DMP-01",
]


def files():
    for path in (HTML, ATLAS):
        size = path.stat().st_size
        assert 0 < size < 4_500_000, (path, size)
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / ATLAS.name).read_bytes()
    assert site and ATLAS.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(ATLAS.name) == site
    return ATLAS.stat().st_size


def shot(page, name):
    page.locator("#drawing").evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.screenshot(path=OUT / f"v121_fatigue_{name}.png", animations="disabled")


def atlas(page):
    page.goto(ATLAS.as_uri())
    page.evaluate("document.fonts.ready")
    buttons = page.locator("#index [data-id]")
    expect(buttons).to_have_count(len(IDS))
    assert buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)") == IDS
    svg = page.locator("#drawing svg")

    def select(code):
        if page.is_visible("#jump"):
            page.select_option("#jump", value=code)
        else:
            buttons.nth(IDS.index(code)).click()
        expect(page.locator("#jump")).to_have_value(code)

    def check_plates(width, theme):
        page.select_option("#theme", value=theme)
        page.evaluate("""async () => {
            document.documentElement.getBoundingClientRect();
            await Promise.allSettled(document.getAnimations()
                .filter(a => a instanceof CSSTransition).map(a => a.finished));
        }""")
        for code in IDS:
            select(code)
            check_svg(svg)
            dots = svg.locator("circle.datum")
            expect(dots).to_have_count(2)
            for dot in dots.all():
                expect(dot).to_be_visible()
                red = dot.evaluate(r"""el => {
                    const style = getComputedStyle(el);
                    const [r,g,b,a=1] = style.fill.match(/[\d.]+/g)?.map(Number) || [];
                    return a > 0 && style.fillOpacity > 0 && style.opacity > 0 && r > g && r > b;
                }""")
                assert red, (width, code)
            # LAYOUT checks horizontal overflow and 4.5:1 contrast for visible HTML text.
            issues = page.evaluate(LAYOUT, "body *:not(svg *, script, style, option)")
            assert not issues, (width, theme, code, issues)
            if code == "FAT-01" and theme == "":
                shot(page, "sn_1440" if width == 1440 else "mobile_390")
            if code == "LUG-01" and theme == "dark" and width == 1440:
                shot(page, "lug_dark")

    for theme in ("", "blue", "dark", "dark blue"):
        check_plates(1440, theme)
    with page.expect_download() as download:
        page.click("#download")
    file = download.value
    assert file.suggested_filename == "FATIGUE-FAILURE-AUDIT.json"
    audit = json.loads(file.path().read_bytes())
    assert audit["total"] == len(IDS)
    assert [item["id"] for item in audit["items"]] == IDS

    page.set_viewport_size({"width": 390, "height": 844})
    check_plates(390, "")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    size = files()
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        atlas(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("fatigue_atlas121 OK", size)


if __name__ == "__main__":
    main()
