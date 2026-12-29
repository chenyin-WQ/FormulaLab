"""Offline static events cinema, scoring controls and verbatim rules."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v114_check"
CINEMA = ROOT / "static-anim.html"
ACTS = ("design", "cost", "business", "gates", "season")
RULES = ("S1.1", "S2.2.1", "S3.1.1", "S3.1.2", "S4.3.1", "S6.2.1")


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert 0 < CINEMA.stat().st_size < 4_500_000
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / CINEMA.name).read_bytes()
    assert site and CINEMA.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(CINEMA.name) == site
    return size


def check_drawer(page, raw):
    page.click("#openRules")
    expect(page.locator("#rules")).to_be_visible()
    for details in page.locator("#clauses details").all():
        if not details.evaluate("el => el.open"):
            details.locator("summary").click()
    rows = page.locator("#clauses h3 + p").evaluate_all(
        "ps => ps.slice(1).map(p => [p.previousElementSibling.textContent.split(' ')[0], p.textContent])"
    )
    assert len(rows) == len(raw) and dict(rows) == raw
    issues = page.evaluate(LAYOUT, "#clauses mark")
    assert not issues, issues
    for kind in ("must", "num"):
        expect(page.locator(f"#clauses mark.hl-{kind}").first).to_be_visible()
    page.click("#closeRules")


def check_acts(page):
    page.goto(CINEMA.as_uri())
    page.evaluate("document.fonts.ready")
    raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    assert page.evaluate("staticAnimRawClauses") == {key: raw[key] for key in RULES}
    segments = page.locator("#segments button")
    expect(segments).to_have_count(5)
    sliders = page.locator('#adjust input[type="range"]')
    result = page.locator("#result")
    metric = page.locator("#metric")
    fault = page.locator("#stage.fault")

    def go(n):
        segments.nth(n - 1).click()
        expect(page.locator("#number")).to_have_text(f"{n:02}")
        expect(result).to_be_visible()

    def set_values(*values):
        expect(sliders).to_have_count(len(values))
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
            assert float(slider.input_value()) == float(value), values

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v114_{name}.png", full_page=True, animations="disabled")

    for n, name in enumerate(ACTS, 1):
        go(n)
        if n == 1:
            set_values(100, 100, 100, 100)
            expect(metric).to_have_text("150 / 150 pts")
            expect(fault).to_have_count(0)
            set_values(100, 0, 0, 100)
            expect(fault).to_be_visible()
            expect(result).to_contain_text("纯PPT无证据")
        elif n == 2:
            set_values(10, 4, 2000)
            expect(metric).to_have_text("1961.0 元/件")
            expect(fault).to_have_count(0)
            set_values(90, 20, 200)
            expect(metric).to_have_text("205.4 元/件")
            expect(fault).to_be_visible()
            expect(result).to_contain_text("Real-Case")
        elif n == 3:
            set_values(60, 50, 80)
            expect(result).to_have_text("盈利区间")
            set_values(30, 15, 180)
            expect(result).to_have_text("收支平衡")
            expect(fault).to_have_count(0)
            set_values(15, 5, 300)
            expect(fault).to_be_visible()
            expect(result).to_have_text("亏损预警")
        elif n == 4:
            gates = page.locator("#adjust button")
            expect(gates).to_have_count(3)
            for gate in gates.all():
                if gate.get_attribute("aria-pressed") != "true":
                    gate.click()
                expect(gate).to_have_attribute("aria-pressed", "true")
            expect(fault).to_have_count(0)
            for gate, minutes in zip(gates.all(), (15, 40, 25)):
                gate.click()
                expect(fault).to_be_visible()
                expect(result).to_have_text(f"暂缓放行 · 排队 {minutes} 分钟")
                gate.click()
                expect(fault).to_have_count(0)
            gates.nth(1).click()
        else:
            set_values(40, 100, 0)
            expect(metric).to_have_text("565 / 1,000")
            set_values(40, 0, 100)
            expect(metric).to_have_text("685 / 1,000")
            set_values(40, 100, 100)
            expect(metric).to_have_text("925 / 1,000")
        capture(f"T{n:02}_{name}_1440")

    page.set_viewport_size({"width": 390, "height": 844})
    expected = {row["id"]: row["text"] for key in RULES for row in raw[key]}
    for n in range(1, 6):
        go(n)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
            capture("mobile_390")
        check_drawer(page, expected)


def main():
    size = files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        check_acts(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("static_anim114 OK", size)


if __name__ == "__main__":
    main()
