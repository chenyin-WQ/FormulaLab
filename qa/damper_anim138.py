"""Offline packaging and five interactive damper valving acts."""
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v138_check"
CINEMA = ROOT / "damper-anim.html"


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
        expect(page.locator("#code")).to_contain_text(f"M{n:02}")
        expect(result).to_be_visible()

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v138_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    def set_values(*values):
        assert len(values) == sliders.count(), values
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
            assert float(slider.input_value()) == value, (slider.get_attribute("aria-label"), value)

    def alert(message):
        expect(fault).to_have_count(1)
        expect(result).to_contain_text(message)

    cases = {
        "step": ((.4, 35, 65), (.2, 35, 65), "超调预警"),
        "ls": ((4, 4, .1), (1, 10, .3), "Jacking-down"),
        "hs": ((4, 4, .3), (10, 5, .8), "压缩尖峰预警"),
        "cav": ((20, 2, 25), (4, 12, 110), "空化预警"),
        "hist": ((50, 0, 0), (50, 0, 15), "触底风险"),
    }
    for n, (name, (normal, warning, message)) in enumerate(cases.items(), 1):
        go(n)
        expect(sliders).to_have_count(3)
        defaults = [slider.input_value() for slider in sliders.all()]
        for preset in page.locator("#quick button").all():
            preset.click()
            expect(preset).to_have_attribute("aria-pressed", "true")
        for slider in sliders.all():
            slider.press("Home")
            low = slider.get_attribute("aria-valuetext")
            slider.press("End")
            assert slider.get_attribute("aria-valuetext") != low, name

        page.locator("#reset").click()
        assert [slider.input_value() for slider in sliders.all()] == defaults, name
        set_values(*normal)
        expect(fault).to_have_count(0)
        check_contrast()
        before = page.locator("#view").inner_html()
        if name == "hist":
            set_values(50, -12, 0)
            alert("回弹偏多")
            set_values(50, 12, 0)
            alert("压缩偏多")
            set_values(*normal)
            expect(fault).to_have_count(0)
        set_values(*warning)
        alert(message)
        assert page.locator("#view").inner_html() != before, name
        check_contrast()
        capture(f"M{n:02}_{name}_1440")
        set_values(*normal)
        expect(fault).to_have_count(0)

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
    print("damper_anim138 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
