"""Offline packaging and five interactive ergo acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v125_check"
CINEMA = ROOT / "ergo-anim.html"
ACTS = ("95th", "pedal", "sight", "egress", "firewall")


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
        page.screenshot(path=OUT / f"v125_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    presets = page.locator("#quick button")

    def sample():
        text = page.evaluate("""() => [
            ...['metric','result','note'].map(id => document.getElementById(id).innerText),
            ...['inset','view'].map(id => document.getElementById(id).getAttribute('aria-label'))
        ].join(' ')""")
        return text, fault.is_visible()

    for n, name in enumerate(ACTS, 1):
        go(n)
        assert presets.count() >= 2 and sliders.count() > 0, name
        states = []
        for button in presets.all():
            button.click()
            expect(button).to_have_attribute("aria-pressed", "true")
            states.append(sample())
            check_contrast()

        # Exercise each control independently from a passing configuration.
        good = next((i for i, (_, alert) in enumerate(states) if not alert), None)
        assert good is not None, (name, states)
        presets.nth(good).click()
        baseline = sample()
        before = page.locator("#view").inner_html()
        for slider in sliders.all():
            label = slider.get_attribute("aria-label")
            original = slider.input_value()
            extremes = []
            for key in ("Home", "End"):
                slider.press(key)
                extremes.append(sample())
                check_contrast()
            assert extremes[0] != extremes[1], (name, label, extremes)
            states.extend(extremes)
            if name == "firewall" and re.search("肩带|肩部|带角", label):
                assert any(alert and "°" in text for text, alert in extremes), extremes
            slider.fill(original)
            assert sample() == baseline, label

        presets.nth((good + 1) % presets.count()).click()
        assert page.locator("#view").inner_html() != before, name
        check_rules(name, states)
        capture(f"E{n:02}_{name}_1440")

    page.set_viewport_size({"width": 390, "height": 844})
    for n in range(1, 6):
        go(n)
        check_contrast()
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
            capture("mobile_390")


def check_rules(name, states):
    def readings(unit, alert, topic):
        return {float(value.replace("−", "-")) for text, active in states
                if active == alert and re.search(topic, text, re.I)
                for value in re.findall(r"([+−-]?\d+(?:\.\d+)?)\s*(?:" + unit + ")", text, re.I)}

    if name == "sight":
        blind = r"盲区|盲距|盲带|盲点"
        values = {value for text, _ in states for value in re.findall(
            rf"(?:{blind})[^\d]{{0,16}}(\d+(?:\.\d+)?)", text)}
        assert len(values) >= 2, states
    elif name == "egress":
        assert any(0 < t <= 5 for t in readings("s|秒", False, "逃生|离车|用时|总时")), states
        assert any(t > 5 for t in readings("s|秒", True, "FAIL")), states
    else:
        topic, limit = {
            "95th": ("头盔|头部|净空", 50),
            "pedal": ("踏板|髋|R\\s*=", 915),
            "firewall": ("防火墙|隔板", 100),
        }[name]
        passing = readings("mm|毫米", False, topic)
        failing = readings("mm|毫米", True, topic)
        assert any(v >= limit for v in passing), states
        assert any(v < limit for v in failing - passing), states
        if name == "firewall":
            angles = readings("°|度", True, "肩带|安全带")
            assert any(a < -20 or a > 10 for a in angles), states
            assert any(-20 <= a <= 10 for a in readings("°|度", False, "肩带|安全带")), states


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
    print("ergo_anim125 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
