"""Offline testing atlas, chapter filters, theme contrast and audit export."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT, check_svg
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v124_check"
ATLAS = ROOT / "testing-atlas.html"
IDS = [f"T{i:02d}" for i in range(1, 13)]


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
    page.screenshot(path=OUT / f"v124_testing_{name}.png", animations="disabled")


def atlas(page):
    page.goto(ATLAS.as_uri())
    page.evaluate("document.fonts.ready")
    buttons = page.locator("#index [data-id]")
    expect(buttons).to_have_count(len(IDS))
    assert buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)") == IDS
    filters = page.locator("#filters button")
    expect(filters).to_have_count(4)
    for start, button in zip(range(0, 12, 4), filters.all()[1:]):
        button.click()
        subset = buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)")
        assert subset == IDS[start:start + 4], subset
    filters.first.click()
    expect(buttons).to_have_count(len(IDS))

    search = page.locator("#search")
    search.fill("GG")
    expect(buttons).to_have_count(1)
    expect(buttons).to_have_attribute("data-id", "T05")
    page.select_option("#status", label="需跟进")
    page.fill("#memo", "Lap 5")
    search.fill("no-such-plate-124")
    expect(buttons).to_have_count(0)
    expect(page.locator("#empty")).to_be_visible()
    search.clear()
    expect(buttons).to_have_count(len(IDS))
    svg = page.locator("#drawing svg")

    def select(code):
        if page.is_visible("#jump"):
            page.select_option("#jump", value=code)
        else:
            buttons.nth(IDS.index(code)).click()
        expect(page.locator("#jump")).to_have_value(code)
        expect(page.locator("#code")).to_contain_text(code)

    def check_plates(width, theme):
        page.select_option("#theme", value=theme)
        page.evaluate("""async () => {
            document.documentElement.getBoundingClientRect();
            await Promise.allSettled(document.getAnimations()
                .filter(a => a instanceof CSSTransition).map(a => a.finished));
        }""")
        drawings = set()
        for code in IDS:
            select(code)
            svg.wait_for()
            issues = svg.evaluate("""s => {
                const {width:w,height:h}=s.viewBox.baseVal, errors=[], boxes=[];
                const inv=s.getScreenCTM().inverse();
                for (const t of s.querySelectorAll('text')) {
                    if (getComputedStyle(t).display === 'none') continue;
                    const r=t.getBBox(), m=inv.multiply(t.getScreenCTM()), name=t.textContent;
                    const pts=[[r.x,r.y],[r.x+r.width,r.y],[r.x,r.y+r.height],[r.x+r.width,r.y+r.height]]
                        .map(([px,py])=>({x:m.a*px+m.c*py+m.e,y:m.b*px+m.d*py+m.f}));
                    const x0=Math.min(...pts.map(p=>p.x)), x1=Math.max(...pts.map(p=>p.x));
                    const y0=Math.min(...pts.map(p=>p.y)), y1=Math.max(...pts.map(p=>p.y));
                    if (!r.width || !r.height || x0<0 || y0<0 || x1>w || y1>h)
                        errors.push(name);
                    for (const a of boxes) {
                        const ox=Math.min(a.x1,x1)-Math.max(a.x0,x0);
                        const oy=Math.min(a.y1,y1)-Math.max(a.y0,y0);
                        if (ox>4 && oy>4) errors.push([a.name,name]);
                    }
                    boxes.push({name,x0,y0,x1,y1});
                }
                return boxes.length ? errors : ['empty'];
            }""")
            assert not issues, (width, theme, code, issues)
            drawing = svg.inner_html()
            assert drawing not in drawings, (width, theme, code, "repeated drawing")
            drawings.add(drawing)
            # LAYOUT checks horizontal overflow and 4.5:1 contrast for visible HTML text.
            issues = page.evaluate(LAYOUT, "body *:not(svg *, script, style, option)")
            assert not issues, (width, theme, code, issues)
            if code == "T01" and theme == "":
                shot(page, "T01_1440" if width == 1440 else "mobile_390")
            if code == "T05" and theme == "dark" and width == 1440:
                shot(page, "T05_dark")

    for theme in ("", "blue", "dark", "dark blue"):
        check_plates(1440, theme)
    with page.expect_download() as download:
        page.click("#download")
    file = download.value
    assert file.suggested_filename == "TRACK-TEST-AUDIT.json"
    audit = json.loads(file.path().read_bytes())
    assert audit["total"] == len(IDS)
    assert [item["id"] for item in audit["items"]] == IDS
    assert audit["items"][4]["status"] == "需跟进"
    assert audit["items"][4]["memo"] == "Lap 5"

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
    print("testing_atlas124 OK", size)


if __name__ == "__main__":
    main()
