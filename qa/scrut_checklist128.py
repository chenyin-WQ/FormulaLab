"""Offline packaging, persistence and accessibility of the five-station audit."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v128_check"
CHECKLIST = ROOT / "scrut-checklist.html"


def files():
    for path in (HTML, CHECKLIST):
        size = path.stat().st_size
        assert 0 < size < 4_500_000, (path, size)
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / CHECKLIST.name).read_bytes()
    assert site and CHECKLIST.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(CHECKLIST.name) == site


def check_audit(page):
    page.goto(CHECKLIST.as_uri())
    page.evaluate("document.fonts.ready")
    stations = page.evaluate("scrutStations")
    assert len(stations) == len({station["id"] for station in stations}) == 5
    assert all(len(station["items"]) >= 8 for station in stations)
    checks = [item for station in stations for item in station["items"]]
    total = len(checks)
    ids = [station["id"] + "-" + item[0] for station in stations for item in station["items"]]
    assert total >= 42 and len(set(ids)) == len({item[2] for item in checks}) == total
    articles = page.locator("#stations article:visible")
    expect(articles).to_have_count(5)
    items = page.locator("#stations .item:visible")
    expect(items).to_have_count(total)
    for station in stations:
        rows = articles.filter(has_text=station["name"]).locator(".item:visible")
        expect(rows).to_contain_text([item[2] for item in station["items"]])
        expect(rows).to_have_count(len(station["items"]))

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v128_scrut_{name}.png", full_page=True, animations="disabled")

    def layout(theme):
        page.select_option("#theme", value=theme)
        expect(page.locator("body")).to_have_class(theme)
        issues = page.evaluate(LAYOUT, "body *")
        assert not issues, (theme, issues[:5])

    for theme in ("", "blue", "dark blue", "dark"):
        layout(theme)
        if not theme:
            capture("all_1440")

    search = page.locator("#search")
    ev = next(station for station in stations if station["id"] == "ev")
    search.fill("电车高压")
    expect(items).to_have_count(len(ev["items"]))
    expect(articles).to_have_count(1)
    expect(articles).to_contain_text(ev["name"])
    capture("ev_dark")
    search.fill("TSAL")
    expect(items).to_have_count(1)
    expect(items).to_contain_text("TSAL")
    search.fill("no-such-check-128")
    expect(items).to_have_count(0)
    search.clear()
    expect(items).to_have_count(total)
    layout("")

    readiness = page.locator("#rate")
    expect(readiness).to_have_text("0%")
    items.first.locator("select").select_option(label="通过")
    progress = f"{round(100 / total)}%"
    expect(readiness).to_have_text(progress)
    items.nth(1).locator("select").select_option(label="阻断")
    page.reload()
    expect(readiness).to_have_text(progress)

    def filter_by(label):
        page.locator("#filters button").filter(has_text=label).click()

    for label, index in (("阻断", 1), ("通过", 0)):
        filter_by(label)
        expect(items).to_have_count(1)
        expect(items.locator("option:checked")).to_have_text(label)
        expect(items).to_contain_text(checks[index][2])
    filter_by("全部")
    expect(items).to_have_count(total)

    with page.expect_download() as download:
        page.locator("#save").click()
    assert download.value.suggested_filename == "SCRUT-AUDIT-2026.json"
    audit = json.loads(download.value.path().read_text("utf-8-sig"))
    assert [group["name"] for group in audit["stations"]] == [s["name"] for s in stations]
    exported = [item for group in audit["stations"] for item in group["items"]]
    assert [item["id"] for item in exported] == ids
    assert [item["status"] for item in exported] == ["通过", "阻断"] + ["未检"] * (total - 2)

    page.set_viewport_size({"width": 390, "height": 844})
    layout("")
    assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth")
    capture("mobile_390")


def main():
    files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960}, reduced_motion="reduce")
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        check_audit(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("scrut_checklist128 OK", CHECKLIST.stat().st_size)


if __name__ == "__main__":
    main()
