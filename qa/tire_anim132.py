"""Offline packaging and five interactive tire mechanics acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v132_check"
CINEMA = ROOT / "tire-anim.html"
ACTS = ("slip", "load", "ellipse", "trail", "cycle")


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
        page.screenshot(path=OUT / f"v132_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    reset = page.locator("#reset")

    def readout():
        return " ".join([page.locator("#inset").get_attribute("aria-label") or "",
                         page.locator("#metric").inner_text(), result.inner_text(),
                         page.locator("#note").inner_text()])

    def preset_alert(pattern):
        for button in page.locator("#quick button[aria-pressed]").all():
            button.click()
            expect(button).to_have_attribute("aria-pressed", "true")
            if fault.count() and re.search(pattern, result.inner_text(), re.I):
                check_contrast()
                return
        raise AssertionError((pattern, readout()))

    def trail():
        text = readout()
        match = re.search(r"([\d.]+)\s*mm\b", text)
        assert match, text
        return float(match[1])

    for n, name in enumerate(ACTS, 1):
        go(n)
        reset.click()
        check_contrast()
        before = page.locator("#view").inner_html()
        assert sliders.count() > 0, name
        for slider in sliders.all():
            slider.press("Home")
            low = slider.input_value()
            low_text = slider.get_attribute("aria-valuetext")
            slider.press("End")
            assert float(slider.input_value()) > float(low), name
            assert slider.get_attribute("aria-valuetext") != low_text, name
        reset.click()

        if name in ("slip", "trail"):
            angle = page.get_by_role("slider", name=re.compile("侧偏|α"))
            if name == "slip":
                angle.fill("10")
                assert float(angle.input_value()) == 10
                expect(fault).to_have_count(0)
                angle.press("ArrowRight")
                assert float(angle.input_value()) > 10
                expect(fault).to_be_visible()
                angle.press("End")
                expect(fault).to_be_visible()
                expect(result).to_contain_text(re.compile("衰减|下降|回落|滑移|峰后|过峰|越峰|掉落|失抓|下滑|跌落|drop", re.I))
            else:
                angle.fill("2")
                initial = trail()
                angle.press("End")
                assert 0 <= trail() < initial, readout()
                expect(result).to_contain_text(re.compile("缩短|收缩|衰减|减小|变短|趋零|消失|回正|下降|塌缩|减弱"))
        elif name == "load":
            transfer = page.get_by_role("slider", name=re.compile("转移|载荷差|偏载"))
            transfer.press("Home")
            baseline = readout()
            transfer.press("End")
            loaded = readout()
            assert re.search("损失|下降|减少|降低|损耗|loss", loaded, re.I), loaded
            def percentages(text):
                return [float(p) for p in re.findall(r"(\d+(?:\.\d+)?)\s*%", text)]

            low, high = percentages(baseline), percentages(loaded)
            assert any(0 < value < 100 and (i >= len(low) or value > low[i])
                       for i, value in enumerate(high)), (baseline, loaded)
        elif name == "ellipse":
            preset_alert("饱和|越界|超限|突破|超出|滑移|打滑|saturat")
        else:
            preset_alert("颗粒|起粒|粒化|撕裂|graining")
            preset_alert("起泡|鼓泡|气泡|blister")

        check_contrast()
        assert page.locator("#view").inner_html() != before, name
        capture(f"T{n:02}_{name}_1440")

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
    print("tire_anim132 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
