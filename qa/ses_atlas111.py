"""Offline SES atlas, dual datums, rule excerpts and audit export."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT, check_svg
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v111_check"
ATLAS = ROOT / "ses-atlas.html"
IDS = ["T4.31.1", "T4.31.1b", "T4.31.1c", "M6.1.1", "M1.1.1", "M1.1.1b", "M2.1.1", "T4.5.1"]
RULES = ["T4.31.1", "M1.1.1", "M2.1.1", "M6.1.1", "T4.5.1", "T4.7.1"]


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / ATLAS.name).read_bytes()
    assert site and ATLAS.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(ATLAS.name) == site
    return size


def shot(page, name):
    page.locator("#drawing").evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.screenshot(path=OUT / f"v111_ses_{name}.png", animations="disabled")


def atlas(page):
    page.goto(ATLAS.as_uri())
    page.evaluate("document.fonts.ready")
    buttons = page.locator("#index [data-id]")
    expect(buttons).to_have_count(8)
    assert buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)") == IDS
    raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    assert page.evaluate("sesAtlasRawClauses") == {key: raw[key] for key in RULES}
    svg = page.locator("#drawing svg")

    def select(code):
        if page.is_visible("#jump"):
            page.select_option("#jump", value=code)
        else:
            buttons.nth(IDS.index(code)).click()
        expect(page.locator("#jump")).to_have_value(code)

    def check_plates(width):
        page.select_option("#theme", value="")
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
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), (width, code)
            if code == "T4.31.1":
                shot(page, "290_1440" if width == 1440 else "mobile_390")

    check_plates(1440)
    select("M6.1.1")
    page.select_option("#theme", value="dark")
    shot(page, "disc_dark")
    with page.expect_download() as download:
        page.click("#download")
    file = download.value
    assert file.suggested_filename == "SES-RULES-AUDIT.json"
    audit = json.loads(file.path().read_bytes())
    assert audit["total"] == len(IDS)
    assert [item["id"] for item in audit["items"]] == IDS

    for item in audit["items"]:
        code = item["id"]
        select(code)
        page.click("#raw-toggle")
        texts = page.locator("#raw-box .raw-text")
        expect(texts.first).to_be_visible()
        expected = [entry["text"] for key in item["rules"] for entry in raw[key]]
        assert expected and texts.all_text_contents() == expected, code
        for theme in ("", "blue", "dark", "dark blue"):
            page.select_option("#theme", value=theme)
            page.evaluate("""async () => {
                document.documentElement.getBoundingClientRect();
                await Promise.allSettled(document.getAnimations()
                    .filter(a => a instanceof CSSTransition).map(a => a.finished));
            }""")
            # LAYOUT enforces 4.5:1 for plain text and highlighted spans.
            errors = page.evaluate(LAYOUT, "#raw-box .raw-text, #raw-box .raw-text *")
            assert not errors, (code, theme, errors)
        page.click("#raw-toggle")

    page.set_viewport_size({"width": 390, "height": 844})
    check_plates(390)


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
        atlas(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("ses_atlas111 OK", size)


if __name__ == "__main__":
    main()
