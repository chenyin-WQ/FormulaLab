"""Offline scrutineering cinema, failure states and verbatim rule highlights."""
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from testing57 import CHROME
from ux_pack101 import check_contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v104_check"
HTML = ROOT / "scrut-anim.html"


def check_files():
    size = (ROOT / "方程式工坊.html").stat().st_size
    assert 0 < size < 4_500_000, size
    assert (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    root_bytes = HTML.read_bytes()
    site_bytes = (ROOT / "site/scrut-anim.html").read_bytes()
    assert root_bytes and root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("scrut-anim.html") == site_bytes
    return size


def check_acts(page):
    canvas = page.locator("#view")
    segments = page.locator("#segments button")
    result = page.locator("#result")
    fault = page.locator("#stage.fault")
    frames = {}

    def go(number):
        segments.nth(number - 1).click()
        expect(page.locator("#number")).to_have_text(f"{number:02}")

    def capture(label):
        frame = canvas.screenshot()
        assert frame not in frames.values(), (label, "repeated canvas")
        frames[label] = frame
        page.screenshot(path=OUT / f"v104_{label}_1440.png", animations="disabled")

    def violate(name, key, alert):
        expect(fault).to_have_count(0)
        slider = page.locator("#adjust label").filter(has_text=name).locator("input")
        before, normal = canvas.screenshot(), result.inner_text()
        original = slider.input_value()
        slider.press(key)
        assert slider.input_value() != original, name
        expect(result).not_to_have_text(normal)
        expect(fault).to_be_visible()
        expect(result).to_contain_text(alert)
        assert canvas.screenshot() != before, name
        return float(slider.input_value())

    expect(canvas).to_be_visible()
    expect(segments).to_have_count(5)
    expect(page.locator("#number")).to_have_text("01")
    expect(page.locator("#adjust input").first).to_have_value("60")
    capture("S01_tilt60")
    violate("重心高度", "End", "侧翻越界")
    capture("S01_rollover")

    go(2)
    phases = set()
    for phase in ("静态", "快举", "车队举升器"):
        button = page.locator("#quick button").filter(has_text=phase)
        button.click()
        expect(button).to_have_attribute("aria-pressed", "true")
        frame = canvas.screenshot()
        assert frame not in phases, (phase, "unchanged jack geometry")
        phases.add(frame)
        if phase == "快举":
            capture("S02_jack")

    go(3)
    capture("S03_firewall")
    violate("防火墙", "Home", "直视线穿透")

    go(4)
    capture("S04_wheel")
    distance = violate("方向盘水平距", "End", "水平距超过 250 mm")
    assert distance > 250, distance

    go(5)
    expect(page.locator("#note")).to_contain_text("290–345 mm")
    capture("S05_side")
    height, clearance = page.locator("#adjust input").all()
    for slider, cases in ((height, [(289, True), (290, False), (345, False), (346, True)]),
                          (clearance, [(90, False), (91, True)])):
        original = slider.input_value()
        for value, invalid in cases:
            slider.fill(str(value))
            expect(slider).to_have_value(str(value))
            expect(fault).to_have_count(int(invalid))
        slider.fill(original)
        expect(fault).to_have_count(0)

    page.locator("#openRules").click()
    expect(page.locator("#clauses")).to_contain_text("桁架式车架的侧边防撞结构必须由车手")
    check_contrast(page, "#clauses", "", "scrut-anim")
    page.keyboard.press("Escape")
    expect(page.locator("#clauses")).to_be_hidden()

    page.set_viewport_size({"width": 390, "height": 844})
    assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth")
    page.screenshot(path=OUT / "v104_mobile_390.png", full_page=True, animations="disabled")


def main():
    size = check_files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, requests = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 960}, reduced_motion="reduce")
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("request", lambda req: requests.append(req.url) if req.url.startswith(("http://", "https://")) else None)
        page.goto(HTML.as_uri())
        check_acts(page)
        browser.close()
    assert not errors, errors
    assert not requests, requests
    print("scrut_anim104 OK", size, "B")


if __name__ == "__main__":
    main()
