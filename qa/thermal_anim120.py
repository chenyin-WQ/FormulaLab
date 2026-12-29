"""Offline packaging and five interactive thermal management acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v120_check"
CINEMA = ROOT / "thermal-anim.html"
ACTS = ("radiator", "brake", "battery", "tire", "cap")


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
        page.screenshot(path=OUT / f"v120_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    def temperature():
        dial = page.locator("#inset").get_attribute("aria-label")
        match = re.search(r"(\d+(?:\.\d+)?)\s*°C$", dial)
        assert match, dial
        return float(match[1])

    def set_values(*values):
        expect(sliders).to_have_count(len(values))
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
        assert [float(s.input_value()) for s in sliders.all()] == list(values)

    def check(active, reason):
        assert fault.is_visible() == active, result.inner_text()
        expect(result).to_contain_text(reason)
        check_contrast()

    # Adjacent slider steps on either side of each temperature limit.
    cases = (
        (105, (47, 0.09, 30), (46, 0.09, 30), "沸腾"),
        (650, (6, 4, 30), (7, 4, 30), "热衰退"),
        (60, (92, 20, 6), (93, 20, 6), "热切断"),
    )
    presets = page.locator("#quick button")
    for n, name in enumerate(ACTS, 1):
        go(n)
        presets.first.click()
        expect(presets.first).to_have_attribute("aria-pressed", "true")
        if n <= 3:
            limit, safe, hot, reason = cases[n - 1]
            set_values(*safe)
            assert temperature() < limit, name
            check(False, f"{limit} °C" if n == 2 else ("低于" if n == 1 else "未触及"))
            set_values(*hot)
            assert temperature() > limit, name
            check(True, reason)
            expect(result).to_contain_text(f"{limit} °C")
        elif n == 4:
            check(False, "三点均匀")
            for pressure, camber, reason in (
                (135, -1.5, "胎压偏高"), (65, -1.5, "胎压偏低"),
                (100, 0.5, "外侧热"), (100, -4, "负外倾过大"),
            ):
                set_values(pressure, camber, 35)
                check(True, reason)
        else:
            set_values(0, 0, 0)
            low = temperature()
            check(True, "沸腾")
            set_values(1.1, 0, 0)
            high = temperature()
            assert low < 110 < high, (low, high)
            check(False, "高于蒸气压")
        capture(f"H{n:02}_{name}_1440")

    page.set_viewport_size({"width": 390, "height": 844})
    for n in range(1, 6):
        go(n)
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
    print("thermal_anim120 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
