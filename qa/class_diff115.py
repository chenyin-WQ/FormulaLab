"""Offline three-class comparison, filters, official excerpts and JSON export."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v115_check"
DIFF = ROOT / "class-diff.html"
RULES = (
    "CV1.1.1", "CV2.1.1", "CV1.8.1", "EV1.1.1", "EV4.6.1", "EV5.3.1", "EV6.1.1",
    "AV1.1.1", "AV2.3.1", "D1.1.1", "D5.2.1", "D6.4.1", "D7.2.1", "D8.18.1",
    "D9.1.1", "T3.6.1", "T7.1.1", "T12.6.1",
)


def files():
    for path in (HTML, DIFF):
        size = path.stat().st_size
        assert 0 < size < 4_500_000, (path, size)
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / DIFF.name).read_bytes()
    assert site and DIFF.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(DIFF.name) == site


def capture(page, name):
    page.evaluate("window.scrollTo(0, 0)")
    page.screenshot(path=OUT / name, full_page=True, animations="disabled")


def set_theme(page, theme):
    page.select_option("#theme", value=theme)
    expect(page.locator("body")).to_have_class(theme)
    page.evaluate("""async () => {
        document.documentElement.getBoundingClientRect();
        await Promise.allSettled(document.getAnimations()
            .filter(a => a instanceof CSSTransition).map(a => a.finished));
    }""")


def check_filters(page):
    rows = page.evaluate("classDiffRows")
    categories = page.evaluate("classDiffCategories")
    assert len(rows) == 24 and len(set(categories)) == 5
    different = [row for row in rows if len(set(row["values"])) > 1]
    assert 0 < len(different) < len(rows)

    def visible(expected):
        headings = page.locator("#matrix article:visible h3")
        expect(headings).to_have_count(len(expected))
        if expected:
            expect(headings).to_have_text([row["title"] for row in expected])
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth")

    def select(label):
        page.locator("#tabs button").filter(has_text=label).click()

    expect(page.locator("#tabs button")).to_have_count(6)
    visible(rows)
    capture(page, "v115_diff_all_1440.png")
    for category in categories:
        select(category)
        subset = [row for row in rows if row["category"] == category]
        assert subset, category
        visible(subset)
        if category == "安全回路与停机":
            set_theme(page, "dark")
            capture(page, "v115_diff_safety_dark.png")
            set_theme(page, "")
    select("全部")
    visible(rows)
    search = page.locator('input[type="search"]')
    search.fill("动力形式")
    visible([rows[0]])
    search.fill("no-such-rule-v115")
    visible([])
    expect(page.locator("#save")).to_be_disabled()
    search.fill("")
    visible(rows)
    toggle = page.locator("#onlyDiff")
    toggle.check()
    visible(different)

    with page.expect_download() as download:
        page.get_by_text("导出差异清单 JSON", exact=True).click()
    file = download.value
    assert file.suggested_filename == "CLASS-DIFF-2026.json"
    report = json.loads(file.path().read_bytes())
    assert report["season"] == 2026 and report["classes"] == page.evaluate("classDiffClasses")
    assert report["rows"] == different
    toggle.uncheck()
    visible(rows)

    page.set_viewport_size({"width": 390, "height": 844})
    visible(rows)
    capture(page, "v115_diff_mobile_390.png")


def check_rules(page, raw):
    summaries = page.locator("#matrix details summary")
    expect(summaries.first).to_be_visible()
    summaries.first.click()
    expect(page.locator("#matrix details p").first).to_be_visible()
    summaries.evaluate_all("items => items.forEach(s => { if (!s.parentElement.open) s.click() })")
    excerpts = page.locator("#matrix details p:visible").all_text_contents()
    sources = page.evaluate("classDiffRows.flatMap(row => row.sources)")
    assert set(RULES) <= set(sources)
    expected = [entry["text"] for key in sources if key in RULES for entry in raw[key]]
    assert excerpts == expected, (len(excerpts), len(expected))
    for theme in ("", "blue", "dark", "dark blue"):
        set_theme(page, theme)
        for kind in ("must", "num"):
            expect(page.locator(f"details mark.hl-{kind}").first).to_be_visible()
        # LAYOUT checks viewport overflow and a minimum contrast ratio of 4.5:1.
        issues = page.evaluate(LAYOUT, "#matrix details p, #matrix details mark")
        assert not issues, (theme, issues)


def main():
    files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        page.goto(DIFF.as_uri())
        page.evaluate("document.fonts.ready")
        raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
        assert page.evaluate("classDiffRawClauses") == {key: raw[key] for key in RULES}
        check_filters(page)
        check_rules(page, raw)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("class_diff115 OK", DIFF.stat().st_size)


if __name__ == "__main__":
    main()
