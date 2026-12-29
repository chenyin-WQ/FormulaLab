"""Offline aero cinema, stall thresholds and rule envelope."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v112_check"
CINEMA = ROOT / "aero-anim.html"
ACTS = ("ld", "cop", "diffuser", "envelope", "drs")
RULES = ("T8.1.1", "T8.3.1", "T9.1.1", "T9.3.1")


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


def check_acts(page):
    page.goto(CINEMA.as_uri())
    page.evaluate("document.fonts.ready")
    raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    assert page.evaluate("aeroAnimRawClauses") == {key: raw[key] for key in RULES}
    segments = page.locator("#segments button")
    expect(segments).to_have_count(5)
    sliders = page.locator('#adjust input[type="range"]')
    result = page.locator("#result")
    fault = page.locator("#stage.fault")
    data = page.locator("#data")

    def go(n):
        segments.nth(n - 1).click()
        expect(page.locator("#number")).to_have_text(f"{n:02}")
        expect(result).to_be_visible()

    def set_values(*values):
        expect(sliders).to_have_count(len(values))
        for i, value in enumerate(values):
            slider = sliders.nth(i)
            slider.fill(str(value))
            assert float(slider.input_value()) == value, (i, values)

    def changed(*values):
        before = data.inner_text()
        set_values(*values)
        assert data.inner_text() != before, values

    def capture(n, mobile=False):
        page.evaluate("window.scrollTo(0, 0)")
        name = "mobile_390" if mobile else f"A{n:02}_{ACTS[n-1]}_1440"
        page.screenshot(path=OUT / f"v112_{name}.png", full_page=True, animations="disabled")

    go(1)
    set_values(40, 2, 1)
    expect(result).to_contain_text("+151 N")
    set_values(80, 2, 1)
    expect(result).to_contain_text("+605 N")
    set_values(80, 3, 1)
    expect(page.locator("#metric")).to_have_text("L/D 3.00")
    set_values(80, 3, 1.5)
    expect(page.locator("#metric")).to_have_text("L/D 2.00")
    capture(1)

    go(2)
    set_values(0.5, 2, 50)
    expect(fault).to_have_count(0)
    expect(data).to_contain_text("转向不足")
    set_values(1, 1, 50)
    expect(result).to_contain_text("中性")
    set_values(1, 1, 45)
    expect(fault).to_be_visible()
    expect(data).to_contain_text("转向过度")
    capture(2)

    go(3)
    set_values(22, 14, 60)
    changed(22, 14, 100)
    expect(fault).to_have_count(0)
    for height, angle in ((22, 15), (21, 14)):
        set_values(height, angle, 100)
        expect(fault).to_be_visible()
        expect(result).to_contain_text("气流分离")
        if angle == 15:
            capture(3)
        set_values(22, 14, 100)
        expect(fault).to_have_count(0)

    go(4)
    limits = (700, 1200, 250, 75)
    set_values(*limits)
    expect(fault).to_have_count(0)
    for i, breach in enumerate((701, 1201, 251, 74)):
        values = list(limits)
        values[i] = breach
        set_values(*values)
        expect(fault).to_be_visible()
        expect(result).to_contain_text("1 项越界")
        if i == 0:
            capture(4)
        set_values(*limits)
        expect(fault).to_have_count(0)

    go(5)
    drs = page.locator("#quick button.drs")
    if drs.get_attribute("aria-pressed") == "true":
        drs.click()
    set_values(16, 60)
    changed(16, 100)
    expect(fault).to_have_count(0)
    set_values(17, 100)
    expect(fault).to_be_visible()
    expect(result).to_contain_text("失速")
    set_values(12, 100)
    expect(fault).to_have_count(0)
    closed = data.inner_text()
    drs.click()
    expect(drs).to_have_attribute("aria-pressed", "true")
    assert data.inner_text() != closed
    capture(5)
    drs.click()
    expect(drs).to_have_attribute("aria-pressed", "false")

    page.set_viewport_size({"width": 390, "height": 844})
    for n in range(1, 6):
        go(n)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
            capture(n, mobile=True)
        if n == 4:
            page.click("#openRules")
            expect(page.locator("#rules")).to_be_visible()
            page.click("#clauses summary")
            expected = {}
            for key in ("T9.3.1", "T9.1.1", "T8.1.1", "T8.3.1"):
                for entry in raw[key]:
                    expected.setdefault(entry["id"], entry["text"])
            # The first paragraph explains the current act.
            assert page.locator("#clauses p").all_text_contents()[1:] == list(expected.values())
            for kind in ("must", "num"):
                expect(page.locator(f"#clauses mark.hl-{kind}").first).to_be_visible()
            errors = page.evaluate(LAYOUT, "#clauses *")
            assert not errors, errors
            page.click("#closeRules")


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
    print("aero_anim112 OK", size)


if __name__ == "__main__":
    main()
