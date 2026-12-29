"""Offline packaging, filtering and live examples for the v119 formula handbook."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME
from weldjig89 import CONTRAST

OUT = ROOT / "work/v119_check"
SHEET = ROOT / "formula-sheet.html"
DOMAINS = ("车辆动力学", "悬架转向", "制动轮胎", "空动动力", "结构三电")


def files():
    for path in (HTML, SHEET):
        size = path.stat().st_size
        assert 0 < size < 4_500_000, (path, size)
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / SHEET.name).read_bytes()
    assert site and SHEET.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(SHEET.name) == site


def check(page):
    page.goto(SHEET.as_uri())
    page.evaluate("document.fonts.ready")
    cards = page.locator("main #cards article:visible")
    search = page.locator("#search")

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v119_formula_{name}.png", full_page=True, animations="disabled")

    def select(name):
        page.locator("#domains").get_by_role("button", name=name, exact=True).click()
        expect(cards).to_have_count(20 if name == "全部" else 4)

    def titles():
        return cards.locator("h2").all_inner_texts()

    expect(cards).to_have_count(20)
    all_titles = set(titles())
    assert len(all_titles) == 20, all_titles
    capture("all_1440")
    for theme in ("", "blue", "dark blue", "dark"):
        page.select_option("#theme", value=theme)
        expect(page.locator("body")).to_have_class(theme)
        issues = page.evaluate(CONTRAST)
        assert not issues, (theme, issues)

    seen = set()
    for domain in DOMAINS:
        select(domain)
        assert all(domain in label for label in cards.locator("small").all_inner_texts()), domain
        seen.update(titles())
        if domain == "车辆动力学":
            capture("vd_dark")
    assert seen == all_titles, seen ^ all_titles
    select("全部")

    search.fill("纵向加速度")
    expect(cards).to_have_count(1)
    expect(cards).to_contain_text("纵向加速度")
    inputs = cards.locator('input[type="number"]')
    expect(inputs).to_have_count(2)
    result = cards.locator("output")
    # At 300 kg, doubling the net force must double acceleration without a submit.
    inputs.nth(1).fill("300")
    for force, acceleration in ((1800, 6), (3600, 12), (0, 0), (1800, 6)):
        inputs.first.fill(str(force))
        expect(result).to_have_text(f"{acceleration} m/s²")
    inputs.nth(1).fill("0")
    expect(inputs.nth(1)).to_have_attribute("aria-invalid", "true")
    expect(result).to_contain_text("须大于 0")
    inputs.nth(1).fill("300")
    expect(result).to_have_text("6 m/s²")
    search.fill("no-such-formula-119")
    expect(cards).to_have_count(0)
    search.fill("")
    expect(cards).to_have_count(20)

    with page.expect_download() as download:
        page.locator("#save").click()
    file = download.value
    assert file.suggested_filename == "FSAE-FORMULAS-2026.json"
    data = json.loads(file.path().read_bytes())
    rows = data["formulas"]
    assert len(rows) == 20 and {row["name"] for row in rows} == all_titles
    assert all(2 <= len(row["inputs"]) <= 3 and row["result"] is not None and not row["error"] for row in rows)
    example = next(row for row in rows if row["name"] == "纵向加速度")
    assert (example["result"], example["unit"]) == (6, "m/s²")

    page.set_viewport_size({"width": 390, "height": 844})
    page.select_option("#theme", value="")
    for domain in ("全部", *DOMAINS):
        select(domain)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), domain
        if domain == "全部":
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
        check(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("formula_sheet119 OK", SHEET.stat().st_size)


if __name__ == "__main__":
    main()
