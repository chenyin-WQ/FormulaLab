"""Offline wiring cinema, electrical faults and verbatim rules."""
import json
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v117_check"
CINEMA = ROOT / "wiring-anim.html"
ACTS = ("awg", "can", "emi", "fuse", "nyquist")
RULES = ("EV4.2.1", "EV6.1.1", "T12.6.1")


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert 0 < CINEMA.stat().st_size < 4_500_000
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / CINEMA.name).read_bytes()
    assert site and CINEMA.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(CINEMA.name) == site
    return size


def check_drawer(page, raw):
    page.click("#openRules")
    expect(page.locator("#rules")).to_be_visible()
    rows = page.locator("#clauses h3 + p").evaluate_all(
        "ps => ps.slice(1).map(p => [p.previousElementSibling.textContent.split(' ')[0], p.textContent])"
    )
    assert len(rows) == len(raw) and dict(rows) == raw
    issues = page.evaluate(LAYOUT, "#clauses mark")
    assert not issues, issues
    for kind in ("must", "num"):
        expect(page.locator(f"#clauses mark.hl-{kind}").first).to_be_visible()
    page.click("#closeRules")


def check_acts(page):
    page.goto(CINEMA.as_uri())
    page.evaluate("document.fonts.ready")
    raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    assert page.evaluate("wiringAnimRawClauses") == {key: raw[key] for key in RULES}
    segments = page.locator("#segments button")
    expect(segments).to_have_count(5)
    sliders = page.locator('#adjust input[type="range"]')
    result = page.locator("#result")
    metric = page.locator("#metric")
    fault = page.locator("#stage.fault")

    def go(n):
        segments.nth(n - 1).click()
        expect(page.locator("#number")).to_have_text(f"{n:02}")
        expect(result).to_be_visible()

    def set_values(*values):
        expect(sliders).to_have_count(len(values))
        for slider, value in zip(sliders.all(), values):
            slider.fill(str(value))
            assert float(slider.input_value()) == float(value), values

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v117_{name}.png", full_page=True, animations="disabled")

    switches = page.locator("#adjust button")

    def alert(active, reason=None):
        if active:
            expect(fault).to_be_visible()
        else:
            expect(fault).to_have_count(0)
        expect(result).not_to_be_empty()
        if reason:
            expect(result).to_contain_text(reason)

    def toggle(index):
        switch = switches.nth(index)
        before = switch.get_attribute("aria-pressed")
        assert before in ("true", "false")
        switch.click()
        expect(switch).to_have_attribute("aria-pressed", "false" if before == "true" else "true")

    for n, name in enumerate(ACTS, 1):
        go(n)
        if n == 1:
            set_values(10, 1, 0.5)
            alert(False)
            # Thin wire, short run: exceed ampacity independently of voltage drop.
            set_values(18, 20, 0.5)
            alert(True, "超载流量")
            # Same safe current, longer run: exceed 5% drop on a 12 V circuit.
            set_values(22, 4, 0.5)
            alert(False)
            set_values(22, 4, 5)
            alert(True, "压降 > 5%")
        elif n == 2:
            expect(switches).to_have_count(2)
            for i in range(2):
                if switches.nth(i).get_attribute("aria-pressed") == "false":
                    toggle(i)
            set_values(0.1)
            alert(False)
            expect(metric).to_have_text("120 Ω ∥ 120 Ω")
            expect(page.locator("#inset")).to_have_attribute("aria-label", re.compile(r"60 Ω$"))
            set_values(1.5)
            alert(False, "支线反射增强")
            set_values(0.1)
            for i, side in enumerate(("左", "右")):
                toggle(i)
                alert(True, side + "端缺终端")
                toggle(i)
                alert(False)
            toggle(1)
            alert(True, "右端缺终端")
        elif n == 3:
            expect(switches).to_have_count(2)
            # The initial preset has both faults. Clear each, then isolate them.
            alert(True, "地环路")
            toggle(0)
            alert(True, "地环路")
            toggle(1)
            alert(False, "环路断开")
            toggle(0)
            alert(True, "平行段耦合增强")
            toggle(0)
            alert(False)
            toggle(1)
            alert(True, "地环路")
        elif n == 4:
            set_values(5, 200)
            alert(False)
            set_values(5, 100)
            alert(False)
            # At fixed short-circuit current the larger fuse protects too late.
            set_values(40, 100)
            alert(True, "绝缘先损伤")
        else:
            set_values(5, 200)
            alert(False)
            set_values(40, 80)
            alert(False, "临界")
            set_values(40, 70)
            alert(True, "混叠")
            set_values(40, 90)
            alert(False)
            set_values(80, 50)
            alert(True, "混叠")
            expect(page.locator("#note")).to_contain_text("80 Hz 被误读为 20 Hz")
        capture(f"W{n:02}_{name}_1440")

    page.set_viewport_size({"width": 390, "height": 844})
    expected = {key: next(row["text"] for row in raw[key] if row["id"] == key) for key in RULES}
    for n in range(1, 6):
        go(n)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
            capture("mobile_390")
        check_drawer(page, expected)


def main():
    size = files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        check_acts(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("wiring_anim117 OK", size)


if __name__ == "__main__":
    main()
