"""Offline checks for both testing precheck builds and their packaged copy."""
import csv
import io
import json
import re
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v57_check"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def contrast(fg, bg):
    def luminance(color):
        rgb = [int(v) / 255 for v in re.findall(r"\d+", color)[:3]]
        assert len(rgb) == 3, color
        return sum(w * (v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4)
                   for w, v in zip((.2126, .7152, .0722), rgb))
    low, high = sorted(map(luminance, (fg, bg)))
    return (high + .05) / (low + .05)


def check_svg(page):
    svg = page.locator("#diagram svg")
    assert svg.count() == 1 and svg.get_attribute("viewBox") == "0 0 860 360"
    boxes = svg.evaluate("""svg => Array.from(svg.querySelectorAll('text'), t => {
        const {x,y,width,height} = t.getBBox();
        return [t.textContent,x,y,x+width,y+height];
    })""")
    assert boxes
    for i, (name, x, y, right, bottom) in enumerate(boxes):
        assert 12 <= x < right <= 848 and 24 <= y < bottom <= 344, boxes[i]
        for other, a, b, c, d in boxes[:i]:
            ox = min(right, c) - max(x, a)
            oy = min(bottom, d) - max(y, b)
            assert not (ox > 0 and oy > 0), (name, other, ox, oy)


def check_signoff(page, preset):
    def disabled(expected):
        for button in ("#sign", "#json", "#csv"):
            assert page.is_disabled(button) == expected, button

    disabled(True)
    code = "TST-2026-R1"
    page.fill("#owner", "T01")
    page.fill("#reviewer", "Q02")
    page.fill("#code", "bad/code")
    disabled(True)
    page.fill("#reviewer", "T01")
    page.fill("#code", code)
    disabled(True)
    page.fill("#reviewer", "Q02")
    disabled(False)
    page.click("#sign")
    relay = page.evaluate("JSON.parse(localStorage.getItem('fl_lab_relay_v1') || '{}')")
    assert relay["testing"]["code"] == code
    assert relay["testing"]["dynamicTotal"] > 300
    for fmt in ("json", "csv"):
        with page.expect_download() as download:
            page.click("#" + fmt)
        file = download.value
        assert file.suggested_filename == f"TEST-PLAN-{code}.{fmt}"
        data = file.path().read_bytes()
        assert data.startswith(b"\xef\xbb\xbf")
        content = data.decode("utf-8-sig")
        if fmt == "json":
            report = json.loads(content)
            assert report["stages"] == [True] * 5
        else:
            report, = csv.DictReader(io.StringIO(content))
        assert float(report["dynamicTotal"]) == relay["testing"]["dynamicTotal"]
        assert report["presetId"] == preset and report["code"] == code
        assert report["owner"] == "T01" and report["reviewer"] == "Q02"


def check_pack(page, preset, capture):
    def shot(name):
        if capture:
            page.screenshot(path=OUT / f"v57_{name}.png", full_page=True)

    def status(*words):
        message = page.inner_text("#status")
        assert all(word in message for word in words), (preset, words, message)
        check_svg(page)

    page.click(f'[data-preset="{preset}"]')
    assert page.is_disabled("#prev")
    for step, button in enumerate(("#demoConeFault", "#demoGgFault", "#demoEffFault", "#demoTempFault")):
        page.click(f'[data-step="{step}"]')
        status("通过")
        if step in (0, 1, 3):
            shot({0: "s0_1440", 1: "s1_gg", 3: "s3_temp"}[step])
        page.click(button)
        status("红线")
        if step == 0:
            shot("s0_cones")
        elif step == 2:
            shot("s2_eff_fault")
        page.click('[data-step="4"]')
        status("红线")
        assert page.is_disabled("#sign")
        page.click(f'[data-step="{step}"]')
        page.click(button)
        status("通过")

    page.click("#next")
    assert page.is_disabled("#next")
    assert page.locator("#summary div").count() == 5
    status("通过")
    check_signoff(page, preset)
    if capture:
        page.select_option("#theme", "dark blue")
        shot("s4_dark_blue")
        page.select_option("#theme", "")
    page.click("#prev")
    status("通过")


def check_layout(page, capture):
    page.click('[data-preset="trackCvEv"]')
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", theme)
        colors = page.evaluate("""() => [document.body,
            document.querySelector('.lab-bar a[aria-current="page"]')].map(e => {
                const style = getComputedStyle(e);
                return [style.color,style.backgroundColor];
            })""")
        for pair in colors:
            assert contrast(*pair) >= 4.5, (theme, pair)
        for step in range(5):
            page.click(f'[data-step="{step}"]')
            for width in (320, 360, 390, 768, 980, 981, 1024, 1440):
                page.set_viewport_size({"width": width, "height": 844})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (theme, step, width)
                if capture and not theme and step == 0 and width == 390:
                    page.screenshot(path=OUT / "v57_s0_390.png", full_page=True)


def main():
    root, site = ROOT / "testing.html", ROOT / "site/testing.html"
    size = (ROOT / "方程式工坊.html").stat().st_size
    print(f"方程式工坊.html {size} bytes")
    assert size <= 4_850_000
    assert root.read_text("utf8").replace("方程式工坊.html", "index.html") == site.read_text("utf8")
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("testing.html") == site.read_bytes()
    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        for target in (root, site):
            ctx = browser.new_context(viewport={"width": 1440, "height": 900},
                                      offline=True, reduced_motion="reduce")
            page = ctx.new_page()
            page.set_default_timeout(6000)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(target.as_uri())
            assert page.locator(".lab-bar a").count() == 12
            for preset in ("trackCvEv", "trackAv"):
                check_pack(page, preset, target == root and preset == "trackCvEv")
            check_layout(page, target == root)
            ctx.close()
            assert not errors, (target, errors)
            print(f"{target.relative_to(ROOT)} PASS: 2 packs, 5 stages, signoff, 4 themes, 8 widths")
        browser.close()


if __name__ == "__main__":
    main()
