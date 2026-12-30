"""Offline packaging and five interactive suspension geometry acts."""
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v122_check"
CINEMA = ROOT / "suspension-anim.html"
ACTS = ("camber", "toe", "caster", "mr", "bumpsteer")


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
        page.screenshot(path=OUT / f"v122_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    def set_values(*values):
        expect(sliders).to_have_count(len(values))
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
        assert [float(s.input_value()) for s in sliders.all()] == list(values)

    def check_alert(active, reason=None):
        assert fault.is_visible() == active, result.inner_text()
        if reason:
            expect(result).to_contain_text(reason)
        check_contrast()

    presets = page.locator("#quick button")
    for n, name in enumerate(ACTS, 1):
        go(n)
        presets.first.click()
        expect(presets.first).to_have_attribute("aria-pressed", "true")
        before = page.locator("#view").inner_html()
        presets.last.click()
        expect(presets.last).to_have_attribute("aria-pressed", "true")
        assert page.locator("#view").inner_html() != before, name

        metric = page.locator("#metric")
        if n == 1:
            set_values(-1.5, 3, 0.5)
            check_alert(False, "平贴")
            set_values(-1.5, 4, 0.25)
            expect(metric).to_have_text("弯外轮 +1.500°")
            check_alert(True, "正外倾")
        elif n == 2:
            for sign in (1, -1):
                set_values(sign, 80)
                check_alert(False)
                set_values(sign * 1.1, 80)
                check_alert(True, "磨损")
        elif n == 3:
            set_values(1, 35, 1500)
            check_alert(True, "回正力矩反向")
            # At 1800 N, one millimetre more trail crosses 75 N·m.
            set_values(6, 5, 1800)
            check_alert(False)
            set_values(6, 4, 1800)
            expect(metric).to_have_text("总拖距 42.2 mm")
            check_alert(True, "转向偏重")
        elif n == 4:
            for spring, mr in ((350, 1), (400, 0.75), (350, 0.5)):
                set_values(spring, mr, 60)
                rate = spring * mr**2
                expect(result).to_have_text(f"轮边刚度 {rate:.1f} lb/in")
                expect(metric).to_have_text(f"{rate * 0.175126835:.1f} N/mm")
                expect(page.locator("#note")).to_contain_text("MR²")
                check_alert(False)
        else:
            dial = page.locator("#inset")
            for travel, sign in ((-30, "-"), (30, "+")):
                set_values(0, travel)
                check_alert(False, "前束不变")
                for height, angle in ((9, "0.48"), (10, "0.53")):
                    set_values(height, travel)
                    expect(dial).to_have_attribute("aria-label", f"前束变化量 · {sign}{angle} °")
                    check_alert(height == 10, "超过 ±0.5°" if height == 10 else None)
        capture(f"S{n:02}_{name}_1440")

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
    print("suspension_anim122 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
