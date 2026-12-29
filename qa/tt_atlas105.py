"""Offline TT dimension atlas, measurement feedback and audit export."""
import json
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME
from exam52 import ROOT, HTML, check_svg
from ux_pack101 import check_contrast

OUT = ROOT / "work/v105_check"
ATLAS = ROOT / "tt-atlas.html"
DESKTOP = {"width": 1440, "height": 960}


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / ATLAS.name).read_bytes()
    assert site and ATLAS.read_bytes().replace(HTML.name.encode("utf8"), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        entries = [e for e in archive.infolist() if e.filename.split("/")[-1] == ATLAS.name]
        assert entries and all(archive.read(e) == site for e in entries)
    return size


def shot(page, name):
    page.locator("#drawing").evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
    page.screenshot(path=OUT / f"v105_ttatlas_{name}.png", animations="disabled")


def atlas(page):
    page.goto(ATLAS.as_uri())
    buttons = page.locator("#index [data-id]")
    buttons.first.wait_for()
    ids = buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)")
    rules = buttons.evaluate_all("bs=>bs.map(b=>b.dataset.rule)")
    linked = page.evaluate("Object.fromEntries(plates.map(p=>[p.id,p.rules]))")
    assert ids and len(ids) == len(set(ids))
    raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    svg = page.locator("#drawing svg")
    fault = svg.locator(".fault path, path.fault")

    def select(code):
        if page.is_visible("#jump"):
            page.select_option("#jump", value=code)
        else:
            buttons.nth(ids.index(code)).click()
        assert page.input_value("#jump") == code

    page.select_option("#theme", value="")
    for code, rule in zip(ids, rules):
        select(code)
        assert svg.locator("circle.datum").count() == 2, code
        assert fault.evaluate_all("ps=>ps.some(p=>getComputedStyle(p).strokeDasharray!=='none')"), code
        check_svg(svg)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), code
        link = page.get_by_role("link", name="精读卡片 ↗")
        assert link.get_attribute("href") == f"{HTML.name}#exam/TT/{rule}", code

    search = page.locator("#search")
    search.fill("BSPD")
    assert 0 < buttons.count() < len(ids)
    bspd = "T12.6.1"
    assert buttons.filter(has_text="BSPD").first.get_attribute("data-id") == bspd
    search.fill("no-such-plate")
    assert not buttons.count() and page.is_visible("#empty")
    search.fill("")
    filters = page.locator("#filters button")
    assert filters.count() > 1
    for i in [*range(1, filters.count()), 0]:
        filters.nth(i).click()
        expected = page.evaluate("i=>plates.filter(p=>!i||p.group===groups[i]).map(p=>p.id)", i)
        assert expected and buttons.evaluate_all("bs=>bs.map(b=>b.dataset.id)") == expected, i

    aero, number = "T9.3.1", "T14.1.2"
    select(aero)
    shot(page, "aero_1440")
    select(bspd)
    page.select_option("#theme", value="dark")
    shot(page, "bspd_dark")
    select(number)
    page.select_option("#theme", value="")
    for value, status in (("151", "通过"), ("150", "通过"), ("-1", "输入无效"), ("149", "红线")):
        page.fill("#value", value)
        assert page.inner_text("#result").startswith(status), value
    page.click("#mode")
    assert fault.first.evaluate("el => getComputedStyle(el.closest('.fault') || el).display !== 'none'")
    shot(page, "number_wrong")
    page.click("#mode")
    assert fault.first.evaluate("el => getComputedStyle(el.closest('.fault') || el).display === 'none'")

    page.click("#raw-toggle")
    assert page.is_visible("#raw-box")
    expected_text = [x["text"] for rule in linked[number] for x in raw[rule]]
    assert page.locator("#raw-box .raw-text").all_text_contents() == expected_text
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", value=theme)
        check_contrast(page, "#raw-box", "", theme)
    page.click("#raw-toggle")
    assert page.is_hidden("#raw-box")
    with page.expect_download() as download:
        page.click("#export")
    file = download.value
    assert file.suggested_filename == "TT-RULES-AUDIT.json"
    audit = json.loads(file.path().read_bytes())
    assert audit["total"] == len(ids) and audit["rules"] == len(set().union(*linked.values()))
    assert {x["id"]: x["rules"] for x in audit["items"]} == linked
    assert [x["id"] for x in audit["items"]] == ids
    item = next(x for x in audit["items"] if x["id"] == number)
    assert item["value"] == 149 and item["status"] == "红线"

    page.select_option("#theme", value="")
    page.set_viewport_size({"width": 390, "height": 844})
    for code in ids:
        select(code)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), code
        if code == aero:
            shot(page, "mobile_390")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    size = files()
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport=DESKTOP)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        atlas(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("tt_atlas105 OK", size)


if __name__ == "__main__":
    main()
