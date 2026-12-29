"""Offline checks for the whole-vehicle matrix and master bundle."""
import json
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from spechub67 import PAYLOAD, clear, seed
from testing57 import CHROME, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v74_check"
KEYS = ("layout all partflow composites iad stiffness wheel hard aero brake steering tire "
        "evpack powertrain electronics autonomous drivetrain workshop testing static scrut "
        "ergo telemetry pitops").split()
DOMAINS = ["车架结构", "底盘操稳", "动力电控", "车检赛场"]


def check_svg(page):
    svg = page.locator("#chart svg")
    assert svg.get_attribute("viewBox") == "0 0 860 280"
    boxes = svg.evaluate("""svg => Array.from(svg.querySelectorAll('text'), t => {
        const {x,y,width,height} = t.getBBox();
        return [t.textContent,x,y,x+width,y+height];
    })""")
    assert len(boxes) == 11
    for i, (name, x, y, right, bottom) in enumerate(boxes):
        assert 0 <= x < right <= 860 and 0 <= y < bottom <= 280, boxes[i]
        for other, a, b, c, d in boxes[:i]:
            assert min(right, c) <= max(x, a) or min(bottom, d) <= max(y, b), (name, other)


def check_theme(page):
    samples = page.evaluate("""() => {
        const pairs = new Map();
        for (const el of document.querySelectorAll('main *')) {
            if (!Array.from(el.childNodes).some(n=>n.nodeType===3 && n.textContent.trim())) continue;
            if (el.tagName==='OPTION') continue;
            const style=getComputedStyle(el);
            const fg=el.localName==='text'?style.fill:style.color;
            let parent=el;
            while (getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)') parent=parent.parentElement;
            const bg=getComputedStyle(parent).backgroundColor;
            pairs.set(fg+bg,[fg,bg,el.textContent.slice(0,32)]);
        }
        return [...pairs.values()];
    }""")
    assert samples
    for fg, bg, label in samples:
        assert contrast(fg, bg) >= 4.5, (label, fg, bg)


def check_page(page, capture):
    clear(page)
    count = page.locator("#count")
    cards = page.locator("#matrix .mcard")
    export = page.locator("#export")
    assert page.locator(".lab-bar a").count() == 5 and cards.count() == 24
    assert count.inner_text() == "0 / 24 已记录" and export.is_disabled()
    check_svg(page)
    partial = {key: {"code": key.upper()} for key in KEYS[:6]}
    partial.update(stiffness={"code": PAYLOAD}, wheel={}, hard=[1], tire=True, static=None)
    seed(page, partial, notify=False)
    page.click("#refresh")
    assert count.inner_text() == "6 / 24 已记录" and export.is_enabled()
    assert page.locator("#matrix img").count() == 0
    assert page.locator('[href="stiffness.html"] code').text_content() == PAYLOAD
    assert page.locator("#chart .percent").text_content() == "25%"
    check_svg(page)

    full = {key: {"code": key.upper() + "-" + "7" * 32} for key in KEYS}
    seed(page, full)
    assert count.inner_text() == "24 / 24 已记录"
    assert page.locator(".mcard.done").count() == 24
    assert cards.first.locator("code").text_content() == full["layout"]["code"][:28]
    for domain in DOMAINS:
        page.get_by_role("button", name=domain, exact=True).click()
        assert cards.count() == 6 and cards.filter(has_text=domain).count() == 6
        assert count.inner_text() == "24 / 24 已记录"
    with page.expect_download() as event:
        export.click()
    download = event.value
    assert download.suggested_filename == "FORMULA-LAB-MASTER-BUNDLE.json"
    data = json.loads(download.path().read_text("utf8"))
    assert data["schema"] == "FormulaLab/master-bundle-v74" and data["exportedAt"]
    assert data["completed"] == data["total"] == len(data["items"]) == 24
    assert {item["relayKey"]: item["report"] for item in data["items"]} == full
    assert [d["completed"] for d in data["domains"]] == [6] * 4
    page.get_by_role("button", name="全部", exact=True).click()
    assert cards.count() == 24
    check_svg(page)

    seed(page, {k: v for i, (k, v) in enumerate(full.items()) if i % 6 <= i // 6})
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", value=theme)
        check_theme(page)
        for width in (1440, 1280, 1024, 960, 768, 560, 390, 320):
            page.set_viewport_size({"width": width, "height": 900})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (theme, width)
            check_svg(page)
            shot = {("", 1440): "1440", ("dark blue", 1440): "dark_blue", ("", 390): "390"}.get((theme, width))
            if capture and shot:
                page.screenshot(path=OUT / f"v74_mastery_{shot}.png", full_page=True)
    clear(page)
    assert count.inner_text() == "0 / 24 已记录" and export.is_disabled()


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    root, site = ROOT / "mastery.html", ROOT / "site/mastery.html"
    assert (ROOT / "方程式工坊.html").stat().st_size < 4_500_000
    assert root.read_text("utf8").replace("方程式工坊.html", "index.html") == site.read_text("utf8")
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("mastery.html") == site.read_bytes()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        for target in (root, site):
            page = browser.new_page(accept_downloads=True)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(target.as_uri())
            check_page(page, target == root)
            assert not errors, errors
            page.close()
        browser.close()


if __name__ == "__main__":
    main()
