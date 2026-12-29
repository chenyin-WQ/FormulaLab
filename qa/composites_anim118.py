"""Offline packaging and five interactive composite manufacturing fault cases."""
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v118_check"
CINEMA = ROOT / "composites-anim.html"
ACTS = ("layup", "sandwich", "vacbag", "vari", "insert")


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

    def set_values(*values):
        expect(sliders).to_have_count(len(values))
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
        assert [float(s.input_value()) for s in sliders.all()] == list(values), values

    def alert(reason=None):
        expect(result).not_to_be_empty()
        if reason:
            expect(fault).to_be_visible()
            expect(result).to_contain_text(reason)
        else:
            expect(fault).to_have_count(0)
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        # Also test against the lightest stop of the studio's radial gradient.
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v118_{name}.png", full_page=True, animations="disabled")

    for n, name in enumerate(ACTS, 1):
        go(n)
        if n == 1:
            set_values(100, 0, 0)
            alert()
            set_values(100, 0, 45)
            alert("基体开裂")
            set_values(25, 50, 45)
            alert()
        elif n == 2:
            set_values(24, 6, 200)
            alert()
            set_values(4, 1, 2000)
            alert("芯材剪切")
        elif n == 3:
            layer = page.locator("#adjust select")
            expect(layer.locator("option")).to_have_count(8)
            for i, material in enumerate(("模具", "脱模剂", "碳布", "脱模布", "穿孔隔离膜", "导流网", "吸胶毡", "真空袋")):
                layer.select_option(index=i)
                expect(page.locator("#note")).to_contain_text(material)
            leak = page.locator("#adjust button")
            expect(leak).to_have_count(1)
            if leak.get_attribute("aria-pressed") == "true":
                leak.click()
            expect(leak).to_have_attribute("aria-pressed", "false")
            set_values(-0.85)
            alert()
            set_values(-0.84)
            alert("失压")
            set_values(-0.95)
            alert()
            leak.click()
            expect(leak).to_have_attribute("aria-pressed", "true")
            alert("失压")
        elif n == 4:
            set_values(1, 100, 300)
            alert()
            set_values(0.2, 600, 900)
            alert("干斑")
        else:
            set_values(16, 3, 12)
            alert("粘接超限")
            set_values(48, 2, 1)
            alert()
            set_values(48, 1.9, 1)
            alert("边距不足")
        capture(f"C{n:02}_{name}_1440")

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
    print("composites_anim118 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
