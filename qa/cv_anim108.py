"""Offline ICE, noise and braking cinema, interlocks and rule drawer."""
import json
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import ROOT, HTML
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v108_check"
CINEMA = ROOT / "cv-anim.html"
ACTS = ("restrictor", "noise", "fuel", "brake", "bspd")
RULES = ("CV1.1.1", "CV2.1.1", "CV1.8.1", "T7.1.1", "T12.6.1")


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / CINEMA.name).read_bytes()
    assert site and CINEMA.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(CINEMA.name) == site
    return size


def check_acts(page):
    page.goto(CINEMA.as_uri())
    source = json.loads((ROOT / "content/knowledge/exam-raw.json").read_text("utf8"))
    assert page.evaluate("cvAnimRawClauses") == {key: source[key] for key in RULES}
    segments = page.locator("#segments button")
    expect(segments).to_have_count(5)
    stage = page.locator("#stage")
    drawer = page.locator("#rules")
    page.evaluate("document.fonts.ready")

    def go(n):
        segments.nth(n - 1).click()
        expect(page.locator("#number")).to_have_text(f"{n:02}")

    def shot(n):
        page.screenshot(path=OUT / f"v108_C{n:02}_{ACTS[n-1]}_1440.png", animations="disabled")
        page.click("#openRules")
        expect(drawer).to_be_visible()
        for row in source[RULES[n-1]]:
            expect(drawer).to_contain_text(row["text"], use_inner_text=True)
        errors = page.evaluate(LAYOUT, "#rules, #rules *")
        assert not errors, (n, errors)
        page.keyboard.press("Escape")
        expect(drawer).to_be_hidden()

    sliders = page.locator('#adjust input[type="range"]')
    result = page.locator("#result")

    def set_value(index, value):
        slider = sliders.nth(index)
        slider.fill(str(value))
        expect(slider).to_have_value(str(value))

    def button(label):
        page.locator("#quick").get_by_role("button", name=re.compile(label)).click()

    def redline(fault):
        pattern = re.compile(r"\bfault\b")
        if fault:
            expect(stage).to_have_class(pattern)
        else:
            expect(stage).not_to_have_class(pattern)

    go(1)
    set_value(0, 709)
    set_value(1, 20)
    redline(False)
    set_value(1, 20.1)
    redline(True)
    shot(1)
    set_value(1, 20)
    redline(False)
    set_value(0, 710)
    redline(True)
    expect(result).to_have_text("排量超限")

    go(2)
    button("怠速")
    set_value(0, 103)
    redline(False)
    set_value(0, 104)
    redline(True)
    button("指定转速")
    redline(False)
    set_value(0, 110)
    redline(False)
    set_value(0, 111)
    redline(True)
    shot(2)

    go(3)
    set_value(0, 35)
    set_value(1, 125)
    set_value(2, 30)
    redline(False)
    set_value(0, 34)
    redline(True)
    set_value(0, 35)
    redline(False)
    set_value(1, 124)
    redline(True)
    set_value(1, 125)
    redline(False)
    set_value(2, 31)
    redline(True)
    shot(3)

    go(4)
    button("正常双回路")
    set_value(0, 1990)
    redline(True)
    set_value(0, 2000)
    redline(False)
    for failed, surviving in (("前", "后"), ("后", "前")):
        button(f"{failed}回路")
        redline(True)
        expect(result).to_contain_text(f"{failed}路失压，{surviving}轮抱死")
        if failed == "前":
            shot(4)
    button("正常双回路")
    redline(False)

    go(5)
    set_value(0, 499)
    set_value(1, 10)
    set_value(2, 101)
    redline(False)
    set_value(0, 500)
    redline(True)
    expect(result).to_have_text("熄火电路断开")
    set_value(0, 0)
    redline(False)
    set_value(2, 100)
    set_value(1, 11)
    redline(False)
    set_value(2, 101)
    redline(True)
    expect(result).to_have_text("电子节气门全闭")
    set_value(0, 500)
    expect(result).to_have_text("熄火电路断开，节气门全闭")
    shot(5)

    page.set_viewport_size({"width": 390, "height": 844})
    for n in range(1, 6):
        go(n)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
            page.screenshot(path=OUT / "v108_mobile_390.png", full_page=True, animations="disabled")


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
        check_acts(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("cv_anim108 OK", size)


if __name__ == "__main__":
    main()
