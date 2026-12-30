"""Offline packaging and five interactive 4130 TIG welding acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v130_check"
CINEMA = ROOT / "weld-anim.html"
ACTS = ("fitup", "haz", "distort", "fillet", "ndt")


def files():
    for path in (HTML, CINEMA):
        size = path.stat().st_size
        assert 0 < size < 4_500_000, (path, size)
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / CINEMA.name).read_bytes()
    assert site and CINEMA.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(CINEMA.name) == site


def check_acts(page):
    page.goto(CINEMA.as_uri())
    page.evaluate("document.fonts.ready")
    segments = page.locator("#segments button")
    expect(segments).to_have_count(5)
    sliders = page.locator('#adjust input[type="range"]')
    result = page.locator("#result")
    fault = page.locator("#stage.fault")

    def go(n):
        segments.nth(n - 1).click()
        expect(page.locator("#number")).to_have_text(f"{n:02}")
        expect(result).to_be_visible()

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v130_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    reset = page.locator("#reset")

    def dial():
        label = page.locator("#inset").get_attribute("aria-label")
        match = re.search(r"([\d.]+)\s*(?:mm|kJ/mm)$", label)
        assert match, label
        return float(match[1])

    def controls(*values):
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
            assert float(slider.input_value()) == value, slider.get_attribute("aria-label")

    def alert(message):
        expect(fault).to_be_visible()
        expect(result).to_contain_text(message)
        check_contrast()

    for n, name in enumerate(ACTS, 1):
        go(n)
        reset.click()
        expect(sliders).to_have_count(3)
        check_contrast()
        before = page.locator("#view").inner_html()
        presets = page.locator("#quick button[aria-pressed]")
        assert presets.count() >= 2, name
        for button in presets.all():
            button.click()
            expect(button).to_have_attribute("aria-pressed", "true")
            check_contrast()
        reset.click()
        if name == "fitup":
            controls(1, 25, 10)
            assert dial() == 1.0
            expect(fault).to_have_count(0)
            sliders.first.press("ArrowRight")
            assert dial() == 1.1
            alert("间隙过大")
        elif name == "haz":
            # At 80 A and 12 V the 0.8 kJ/mm crossing lies between 46 and 47 mm/min.
            controls(80, 12, 47)
            assert dial() < 0.8
            expect(fault).to_have_count(0)
            controls(80, 12, 46)
            assert dial() > 0.8
            alert("热输入过高")
        elif name == "distort":
            controls(2, 75, 252)
            assert dial() < 1.5
            expect(fault).to_have_count(0)
            controls(0, 75, 250)
            assert dial() == 1.5
            expect(fault).to_have_count(0)
            controls(0, 75, 252)
            assert dial() > 1.5
            alert("基准超差")
        elif name == "fillet":
            controls(0.25, 1.6, 1.6)
            expect(fault).to_have_count(0)
            controls(0.26, 1.6, 1.6)
            alert("咬边超限")
            controls(0.25, 1.5, 1.6)
            alert("喉厚不足")
        else:
            controls(95, 4, 0)
            alert("停留不足")
            controls(95, 5, 0)
            expect(fault).to_have_count(0)
            controls(95, 10, 3)
            alert("有裂纹")
        assert page.locator("#view").inner_html() != before, name
        capture(f"W{n:02}_{name}_1440")

    page.set_viewport_size({"width": 390, "height": 844})
    for n in range(1, 6):
        go(n)
        check_contrast()
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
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
        check_acts(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("weld_anim130 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
