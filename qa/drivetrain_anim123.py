"""Offline packaging and five interactive drivetrain acts."""
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME, contrast
from weldjig89 import CONTRAST

OUT = ROOT / "work/v123_check"
CINEMA = ROOT / "drivetrain-anim.html"
ACTS = ("lsd", "accel", "chain", "shaft", "tv")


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
        page.screenshot(path=OUT / f"v123_{name}.png", full_page=True, animations="disabled")

    def check_contrast():
        issues = page.evaluate(CONTRAST)
        assert not issues, issues
        for selector in ("#title", "#subtitle", "#metric", "#result", "#note"):
            fg = page.locator(selector).evaluate("el => getComputedStyle(el).color")
            assert contrast(fg, "rgb(14, 29, 51)") >= 4.5, (selector, fg)

    presets = page.locator("#quick button")

    def sample():
        readout = page.evaluate("""() => ['metric','result','note'].map(
            id => document.getElementById(id).innerText).join(' ') + ' ' +
            ['inset','view'].map(id => document.getElementById(id).getAttribute('aria-label')).join(' ')""")
        return readout, fault.is_visible()

    def numbers(pattern, states):
        return {float(value.replace("−", "-")) for text, _ in states
                for value in re.findall(pattern, text, re.I)}

    for n, name in enumerate(ACTS, 1):
        go(n)
        assert presets.count() >= 2 and sliders.count() > 0, name
        states = []
        vectors = set()
        for button in presets.all():
            button.click()
            expect(button).to_have_attribute("aria-pressed", "true")
            states.append(sample())
            if name == "tv":
                paths = page.locator("#view path").evaluate_all("nodes => nodes.map(p => p.getAttribute('d'))")
                assert paths, "missing torque vector geometry"
                vectors.add(tuple(paths))
            check_contrast()

        presets.first.click()
        before = page.locator("#view").inner_html()
        baseline = sample()
        initial_count = len(states)
        for slider in sliders.all():
            original = slider.input_value()
            for key in ("Home", "End"):
                slider.press(key)
                states.append(sample())
            slider.fill(original)
            assert sample() == baseline, slider.get_attribute("aria-label")
        assert any(state != baseline for state in states[initial_count:]), name
        presets.last.click()
        assert page.locator("#view").inner_html() != before, name

        if name == "lsd":
            split = numbers(r"(\d+(?:\.\d+)?)\s*(?:%|N[·⋅ ]?m|N\b)", states)
            assert len(split) > 1 and any(re.search("分配|牵引|左右|内轮|外轮|打滑", t)
                                          for t, _ in states), states
        elif name == "accel":
            times = numbers(r"(\d+(?:\.\d+)?)\s*(?:s\b|秒)", states)
            assert any(re.search(r"75\s*(?:m|米)", t) for t, _ in states), states
            assert len({t for t in times if t > 0}) >= 2, states
        elif name == "chain":
            warnings = [t for t, active in states if active]
            assert any(not active for _, active in states), states
            assert any(re.search("松|紧|垂度|跳齿|脱链", t) for t in warnings), states
            assert any(re.search("防护|护罩|挡板", t) for t in warnings), states
        elif name == "shaft":
            sf = r"(?:SF|安全系数)\s*[·=:：约≈]?\s*(\d+(?:\.\d+)?)"
            for active in (False, True):
                factors = numbers(sf, [(t, flag) for t, flag in states if flag == active])
                assert factors and all((v < 1.3) == active for v in factors if v != 1.3), states
                assert any(v < 1.3 if active else v >= 1.3 for v in factors), states
        else:
            assert len(vectors) > 1, "static torque vectors"
            yaw = numbers(r"([+−-]?\d+(?:\.\d+)?)\s*N[·⋅ ]?m", states)
            assert len(yaw) > 1 and any("横摆" in t for t, _ in states), states
        capture(f"D{n:02}_{name}_1440")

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
    print("drivetrain_anim123 OK", CINEMA.stat().st_size)


if __name__ == "__main__":
    main()
