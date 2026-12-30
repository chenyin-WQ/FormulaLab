"""Offline packaging and five interactive FSAC acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v129_check"
CINEMA = ROOT / "fsac-anim.html"
ACTS = ("cone", "pursuit", "ebs", "assi", "plan")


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
        page.screenshot(path=OUT / f"v129_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    def set_controls(*values):
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
            assert float(slider.input_value()) == value, (slider.get_attribute("aria-label"), value)
        check_contrast()

    metric = page.locator("#metric")
    dial = page.locator("#inset")

    def alert(message):
        expect(fault).to_be_visible()
        expect(result).to_contain_text(message)

    def distance():
        label = dial.get_attribute("aria-label")
        match = re.search(r"(\d+(?:\.\d+)?)\s*m$", label)
        assert match, label
        return float(match[1])

    for n, name in enumerate(ACTS, 1):
        go(n)
        expect(sliders).to_have_count(3)
        reset = page.locator("#reset")
        presets = page.locator("#quick button")
        assert presets.count() >= 2, name
        for button in presets.all():
            reset.click()
            button.click()
            if button.inner_text().strip() != "逐步回放":
                expect(button).to_have_attribute("aria-pressed", "true")
            check_contrast()
        reset.click()
        before = page.locator("#view").inner_html()
        if name == "cone":
            set_controls(12, 0, 30)
            assert distance() == 12
            expect(fault).to_have_count(0)
            sliders.first.press("ArrowLeft")
            alert("前视不足")
            set_controls(25, 0, 30)
            expect(fault).to_have_count(0)
            clear = metric.inner_text()
            set_controls(25, 0, 10)
            expect(metric).not_to_have_text(clear)
            set_controls(25, 60, 10)
            assert distance() == 10
            alert("前视不足")
        elif name == "pursuit":
            expect(fault).to_have_count(0)
            set_controls(2.5, 80, 25)
            alert("震荡")
            set_controls(8, 30, 8)
            alert("切弯")
        elif name == "ebs":
            set_controls(8.5, 30, 0.1)
            expect(fault).to_have_count(0)
            short = distance()
            assert 0 < short < 10, short
            set_controls(4.4, 30, 0.1)
            alert("预检失败")
            assert short < distance() < 10
            set_controls(8.5, 90, 0.1)
            fast = distance()
            set_controls(8.5, 90, 0.4)
            assert distance() > fast >= 10
            alert("停车 ≥ 10 m")
        elif name == "assi":
            states = ("AS Off", "Ready", "Driving", "Emergency", "Finished")
            lamps = ("熄灭", "黄灯常亮", "黄灯闪烁", "蓝灯闪烁", "蓝灯常亮")
            for stage, (state, lamp) in enumerate(zip(states, lamps)):
                set_controls(stage, 0, 100)
                expect(metric).to_have_text(state)
                expect(result).to_contain_text(lamp)
                expect(fault).to_have_count(int(stage == 3))
            set_controls(2, 0, 0)
            alert("EBS 急停")
            expect(page.locator("#note")).to_contain_text("RES 信号丢失")
            set_controls(2, 500, 100)
            expect(metric).to_have_text("Driving")
            expect(fault).to_have_count(0)
            set_controls(2, 501, 100)
            alert("看门狗触发")
            expect(metric).to_have_text("Emergency")
            expect(page.locator("#note")).to_contain_text("蓝灯闪烁")
        else:
            lap = dial.get_attribute("aria-label")
            sprint = metric.inner_text()
            set_controls(1, 0.8, 0.2)
            assert dial.get_attribute("aria-label") != lap and metric.inner_text() != sprint
            expect(fault).to_have_count(0)
            set_controls(1, 0.8, 0.21)
            alert("碰桶风险")
        assert page.locator("#view").inner_html() != before, name
        check_contrast()
        capture(f"A{n:02}_{name}_1440")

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
    print("fsac_anim129 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
