"""Offline checks for both static strategy builds and their packaged copy."""
import csv
import io
import json
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from testing57 import CHROME, check_svg, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v58_check"


def check_signoff(page, preset):
    def disabled(expected):
        for button in ("#sign", "#json", "#csv"):
            assert page.is_disabled(button) == expected, button

    disabled(True)
    code = "STA-2026-R1"
    page.fill("#owner", "S01")
    page.fill("#reviewer", "Q02")
    page.fill("#code", "bad/code")
    disabled(True)
    page.fill("#reviewer", "S01")
    page.fill("#code", code)
    disabled(True)
    page.fill("#reviewer", "Q02")
    disabled(False)
    page.click("#sign")
    relay = page.evaluate("JSON.parse(localStorage.getItem('fl_lab_relay_v1') || '{}')")
    assert relay["static"]["code"] == code
    assert relay["static"]["seasonTotal"] == (586 if preset == "seasonRookie" else 830)
    for fmt in ("json", "csv"):
        with page.expect_download() as download:
            page.click("#" + fmt)
        file = download.value
        assert file.suggested_filename == f"STATIC-PLAN-{code}.{fmt}"
        data = file.path().read_bytes()
        assert data.startswith(b"\xef\xbb\xbf")
        content = data.decode("utf-8-sig")
        if fmt == "json":
            report = json.loads(content)
            assert report["stages"] == [True] * 5
        else:
            report, = csv.DictReader(io.StringIO(content))
        assert float(report["seasonTotal"]) == relay["static"]["seasonTotal"]
        assert report["presetId"] == preset and report["code"] == code
        assert report["owner"] == "S01" and report["reviewer"] == "Q02"


def check_pack(page, preset, capture):
    def shot(name):
        if capture:
            page.screenshot(path=OUT / f"v58_{name}.png", full_page=True)

    def status(*words):
        message = page.inner_text("#status")
        assert all(word in message for word in words), (preset, words, message)
        check_svg(page)

    page.click(f'[data-preset="{preset}"]')
    assert page.is_disabled("#prev")
    for step, button in enumerate(("#demoDesignFault", "#demoLateFault", "#demoBizFault", "#demoScoreFault")):
        page.click(f'[data-step="{step}"]')
        status("通过")
        if step in (0, 2, 3):
            shot({0: "s0_1440", 2: "s2_be", 3: "s3_1000"}[step])
        if step == 3:
            page.click("#syncTestingPts")
            assert float(page.input_value("#dynamicPts")) == 412.5
            assert "412.5" in page.inner_text("#detail")
            status("通过")
        page.click(button)
        status("红线")
        if step == 1:
            shot("s1_dq")
        elif step == 3:
            shot("s3_fault")
        page.click('[data-step="4"]')
        status("红线")
        assert page.is_disabled("#sign")
        page.click(f'[data-step="{step}"]')
        page.click(button)
        status("通过")

    page.click("#next")
    assert page.is_disabled("#next")
    assert page.locator("#summary div").count() == 5
    status("红线")
    for doc in ("Ses", "Iad", "Esf", "Cost", "Design", "Bpp"):
        page.check("#doc" + doc)
        status("通过" if doc == "Bpp" else "红线")
    check_signoff(page, preset)
    if capture:
        page.select_option("#theme", "dark blue")
        shot("s4_dark_blue")
        page.select_option("#theme", "")
    page.click("#prev")
    status("通过")


def check_layout(page, capture):
    page.click('[data-preset="seasonRookie"]')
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
                    page.screenshot(path=OUT / "v58_s0_390.png", full_page=True)


def main():
    root, site = ROOT / "static.html", ROOT / "site/static.html"
    size = (ROOT / "方程式工坊.html").stat().st_size
    print(f"方程式工坊.html {size} bytes")
    assert size <= 4_850_000
    assert root.read_text("utf8").replace("方程式工坊.html", "index.html") == site.read_text("utf8")
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("static.html") == site.read_bytes()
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
            page.evaluate("""localStorage.setItem('fl_lab_relay_v1',
                JSON.stringify({testing: {dynamicTotal: 412.5}}))""")
            for preset in ("seasonRookie", "seasonTop"):
                check_pack(page, preset, target == root and preset == "seasonRookie")
            check_layout(page, target == root)
            ctx.close()
            assert not errors, (target, errors)
            print(f"{target.relative_to(ROOT)} PASS: 2 packs, 5 stages, signoff, 4 themes, 8 widths")
        browser.close()


if __name__ == "__main__":
    main()
