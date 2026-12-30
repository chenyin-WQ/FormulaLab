"""Offline cost atlas, chapter filters, theme contrast and audit export."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v131_check"
ATLAS = ROOT / "cost-atlas.html"
IDS = [f"C{i:02d}" for i in range(1, 13)]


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
    page.screenshot(path=OUT / f"v131_cost_{name}.png", animations="disabled")


def atlas(page):
    page.goto(ATLAS.as_uri())
    page.evaluate("document.fonts.ready")
    buttons = page.locator("#index [data-id]")
    expect(buttons).to_have_count(len(IDS))
    assert buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)") == IDS
    filters = page.locator("#filters button")
    chapters = filters.all()[1:]
    assert len(chapters) >= 2
    covered = []
    for button in chapters:
        button.click()
        subset = buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)")
        assert 0 < len(subset) < len(IDS), subset
        covered.extend(subset)
    assert sorted(covered) == IDS, covered
    filters.first.click()
    expect(buttons).to_have_count(len(IDS))

    search = page.locator("#search")
    search.fill("C05")
    expect(buttons).to_have_count(1)
    expect(buttons).to_have_attribute("data-id", "C05")
    page.select_option("#status", label="需跟进")
    page.fill("#memo", "BOM-131")
    search.fill("no-such-plate-131")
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
                const {x,y,width:w,height:h}=s.viewBox.baseVal, errors=[], boxes=[];
                const inv=s.getScreenCTM().inverse();
                for (const t of s.querySelectorAll('text')) {
                    if (getComputedStyle(t).display === 'none') continue;
                    const r=t.getBBox(), m=inv.multiply(t.getScreenCTM()), name=t.textContent;
                    const pts=[[r.x,r.y],[r.x+r.width,r.y],[r.x,r.y+r.height],[r.x+r.width,r.y+r.height]]
                        .map(([px,py])=>({x:m.a*px+m.c*py+m.e,y:m.b*px+m.d*py+m.f}));
                    const x0=Math.min(...pts.map(p=>p.x)), x1=Math.max(...pts.map(p=>p.x));
                    const y0=Math.min(...pts.map(p=>p.y)), y1=Math.max(...pts.map(p=>p.y));
                    if (!r.width || !r.height || x0<x || y0<y || x1>x+w || y1>y+h)
                        errors.push(name);
                    for (const a of boxes) {
                        const ox=Math.min(a.x1,x1)-Math.max(a.x0,x0);
                        const oy=Math.min(a.y1,y1)-Math.max(a.y0,y0);
                        if (ox>0.01 && oy>0.01) errors.push([a.name,name]);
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
            if code == "C01" and theme == "":
                shot(page, "C01_1440" if width == 1440 else "mobile_390")
            if code == "C05" and theme == "dark" and width == 1440:
                shot(page, "C05_dark")

    for theme in ("", "blue", "dark", "dark blue"):
        check_plates(1440, theme)
    with page.expect_download() as download:
        page.click("#download")
    file = download.value
    assert file.suggested_filename == "COST-AUDIT-2026.json"
    audit = json.loads(file.path().read_bytes())
    assert audit["total"] == len(IDS)
    assert [item["id"] for item in audit["items"]] == IDS
    assert audit["items"][4]["status"] == "需跟进"
    assert audit["items"][4]["memo"] == "BOM-131"

    page.set_viewport_size({"width": 390, "height": 844})
    for theme in ("", "blue", "dark", "dark blue"):
        check_plates(390, theme)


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
    print("cost_atlas131 OK", size)


if __name__ == "__main__":
    main()
