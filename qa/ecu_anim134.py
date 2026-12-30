"""Offline packaging and five interactive ECU calibration acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v134_check"
CINEMA = ROOT / "ecu-anim.html"
ACTS = ("afr", "apps", "choke", "tc", "regen")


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
        page.screenshot(path=OUT / f"v134_{name}.png", full_page=True, animations="disabled")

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

    def status(tripped, pattern):
        expect(fault).to_have_count(int(tripped))
        expect(result).to_contain_text(re.compile(pattern, re.I))

    def preset(label):
        button = page.locator("#quick").get_by_role("button", name=label, exact=True)
        button.click()
        expect(button).to_have_attribute("aria-pressed", "true")

    note = page.locator("#note")

    def flow():
        values = re.findall(r"([\d.]+) g/s", note.inner_text())
        assert len(values) == 2, note.inner_text()
        return tuple(map(float, values))

    def blend(power):
        expect(page.locator("#metric")).to_have_text(f"回充 {power:.1f} kW")
        expect(page.locator("#inset")).to_have_attribute("aria-label", f"充电上限 · {power:.1f} kW")
        demand, regen, hydraulic = map(int, re.findall(r"(\d+) N·m", note.inner_text()))
        assert demand == regen + hydraulic == 640
        assert regen == round(power * 1000 / (60 * .9)), (regen, hydraulic)

    reset = page.locator("#reset")

    for n, name in enumerate(ACTS, 1):
        go(n)
        reset.click()
        check_contrast()
        view = page.locator("#view")
        expect(sliders).to_have_count(3)
        before = view.inner_html()
        for slider in sliders.all():
            slider.press("Home")
            low = slider.input_value()
            low_text = slider.get_attribute("aria-valuetext")
            slider.press("End")
            assert float(slider.input_value()) > float(low), name
            assert slider.get_attribute("aria-valuetext") != low_text, name
        assert view.inner_html() != before, name
        reset.click()

        if name == "afr":
            set_values(.9, 28, 30)
            status(False, "边界内")
            sliders.nth(1).press("ArrowRight")
            status(True, "爆震预警")
        elif name == "apps":
            set_values(55, 10, 200)
            status(False, "计时清零")
            set_values(55, 11, 99)
            status(False, "超差计时中")
            sliders.last.press("ArrowRight")
            expect(sliders.last).to_have_value("100")
            status(True, "扭矩切断.*归零")
        elif name == "choke":
            expect(result).to_contain_text("亚声速")
            low, cap = flow()
            assert 0 < low < cap
            preset("喉口壅塞")
            expect(result).to_contain_text("流量封顶")
            assert flow() == (cap, cap)
            sliders.first.press("End")
            expect(sliders.first).to_have_value("14000")
            assert flow() == (cap, cap)
            expect(page.locator("#inset")).to_have_attribute("aria-label", "喉口马赫数 · 1.00 Ma")
        elif name == "tc":
            preset("回调过冲")
            status(False, "过冲后收敛")
            preset("快速收敛")
            status(False, "平稳收敛")
            expect(note).to_contain_text("末端滑移率 10.0%")
            preset("反复振荡")
            status(True, "持续振荡")
        else:
            status(False, "液压补足")
            blend(30)
            preset("满电停充")
            status(True, "高电量停充")
            blend(0)
            for label in ("低温限充", "高温限充"):
                preset(label)
                status(True, label)
                blend(9)

        check_contrast()
        capture(f"C{n:02}_{name}_1440")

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
    print("ecu_anim134 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
