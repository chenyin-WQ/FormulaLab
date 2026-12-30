"""Offline packaging and five interactive brake acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v127_check"
CINEMA = ROOT / "brake-anim.html"
ACTS = ("pedal", "bias", "caliper", "bspd", "stop")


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
        page.screenshot(path=OUT / f"v127_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    presets = page.locator("#quick button")

    dial = page.locator("#inset")
    metric = page.locator("#metric")
    note = page.locator("#note")
    reset = page.locator("#reset")

    def reading(unit):
        label = dial.get_attribute("aria-label")
        match = re.search(r"(\d+(?:\.\d+)?)\s*" + unit + "$", label)
        assert match, label
        return float(match[1])

    for n, name in enumerate(ACTS, 1):
        go(n)
        expect(sliders).to_have_count(3)
        expect(presets).to_have_count(3)
        for button in presets.all():
            reset.click()
            button.click()
            expect(button).to_have_attribute("aria-pressed", "true")
            check_contrast()

        reset.click()
        if name == "bspd":
            pressure, power, duration = sliders.all()
            power.fill("5")
            duration.fill("0.5")
            expect(metric).to_have_text("SDC CLOSED")
            duration.fill("0.49")
            power.fill("5.1")
            expect(result).to_contain_text("计时")
            expect(fault).to_have_count(0)
            pressure.fill("2.9")
            duration.fill("0.5")
            expect(metric).to_have_text("SDC CLOSED")
            pressure.fill("3")
            expect(fault).to_be_visible()
            expect(result).to_contain_text("锁存")
            expect(metric).to_have_text("SDC OPEN")
            check_contrast()
            capture("B04_bspd_1440")
            for slider in sliders.all():
                slider.press("Home")
                expect(metric).to_have_text("SDC OPEN")
                expect(fault).to_be_visible()
            reset.click()
            expect(metric).to_have_text("SDC CLOSED")
            expect(fault).to_have_count(0)
            continue

        for slider in sliders.all():
            original = slider.input_value()
            slider.press("Home")
            low = (metric.inner_text(), dial.get_attribute("aria-label"))
            check_contrast()
            slider.press("End")
            high = (metric.inner_text(), dial.get_attribute("aria-label"))
            assert low != high, (name, slider.get_attribute("aria-label"), low)
            check_contrast()
            slider.fill(original)

        before = page.locator("#view").inner_html()
        if name == "pedal":
            baseline = reading("MPa")
            presets.nth(1).click()
            assert baseline < reading("MPa") < 12
            presets.nth(2).click()
            assert reading("MPa") > 12
            expect(fault).to_be_visible()
            expect(note).to_contain_text("密封")
        elif name == "bias":
            presets.nth(1).click()
            expect(result).to_contain_text("同时达限")
            presets.nth(2).click()
            expect(fault).to_be_visible()
            expect(result).to_contain_text("后轮先锁")
            expect(note).to_contain_text("甩尾")
        elif name == "caliper":
            expect(dial).to_have_attribute("aria-label", re.compile("夹紧力"))
            single = reading("kN")
            presets.nth(1).click()
            assert single > 0 and abs(reading("kN") - 2 * single) < 0.02
        else:
            dry = reading("m")
            presets.nth(1).click()
            wet = reading("m")
            assert wet > dry > 0
            expect(metric).to_have_text(f"湿地 {wet:.1f} m")
        assert page.locator("#view").inner_html() != before, name
        check_contrast()
        capture(f"B{n:02}_{name}_1440")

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
    print("brake_anim127 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
