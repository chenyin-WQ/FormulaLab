"""Offline checks for both workshop builds and their packaged copy."""
import csv
import io
import json
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from testing57 import CHROME, check_svg, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v63_check"


def check_signoff(page, preset):
    def disabled(expected):
        for button in ("#sign", "#json", "#csv"):
            assert page.is_disabled(button) == expected, button

    disabled(True)
    code = "WS-2026-R1"
    page.fill("#owner", "W01")
    page.fill("#reviewer", "Q02")
    page.fill("#code", "bad/code")
    disabled(True)
    page.fill("#code", "车" * 49)
    disabled(True)
    page.fill("#code", "车" * 48)
    disabled(False)
    page.fill("#reviewer", "W01")
    page.fill("#code", code)
    disabled(True)
    page.fill("#reviewer", "Q02")
    disabled(False)
    page.click("#sign")
    relay = page.evaluate("JSON.parse(localStorage.getItem('fl_lab_relay_v1') || '{}')")
    assert relay["workshop"]["code"] == code
    assert relay["workshop"]["presetId"] == preset
    assert relay["workshop"]["allPass"]
    expected = {
        "lugSteel": (36.608, 22.500, 1.250, .090, .181, 115.250, 11904.762),
        "uprightAl": (20.123, 15.556, 2.333, .080, .110, 120.226, 6344.688),
    }
    metrics = ("As", "preloadKN", "ldRatio", "wcMin", "rssTol", "weldTauMPa", "l10h")
    for key, value in zip(metrics, expected[preset]):
        assert abs(relay["workshop"][key] - value) < .001, (preset, key, relay["workshop"][key])
    for fmt in ("json", "csv"):
        with page.expect_download() as download:
            page.click("#" + fmt)
        file = download.value
        assert file.suggested_filename == f"WORKSHOP-CHECK-{code}.{fmt}"
        data = file.path().read_bytes()
        assert data.startswith(b"\xef\xbb\xbf")
        content = data.decode("utf-8-sig")
        if fmt == "json":
            report = json.loads(content)
            assert report["stages"] == [True] * 5
        else:
            report, = csv.DictReader(io.StringIO(content))
        assert float(report["preloadKN"]) == relay["workshop"]["preloadKN"]
        assert report["presetId"] == preset and report["code"] == code
        assert report["owner"] == "W01" and report["reviewer"] == "Q02"


def check_pack(page, preset, capture):
    def shot(name):
        if capture:
            page.screenshot(path=OUT / f"v63_{name}.png", full_page=True)

    def status(*words):
        message = page.inner_text("#status")
        assert all(word in message for word in words), (preset, words, message)
        check_svg(page)

    page.click(f'[data-preset="{preset}"]')
    assert page.is_disabled("#prev")
    for step, button in enumerate(("#demoBoltFault", "#demoThreadFault", "#demoStackFault", "#demoFatigueFault")):
        page.click(f'[data-step="{step}"]')
        status("通过")
        if preset == "lugSteel" and step == 0:
            shot("s0_1440")
        if preset == "uprightAl" and step == 2:
            shot("s2_stack")
        page.click(button)
        status("红线")
        if preset == "lugSteel" and step in (0, 1, 3):
            shot({0: "s0_fault", 1: "s1_thread_fault", 3: "s3_fatigue"}[step])
        page.click('[data-step="4"]')
        status("红线")
        assert "未通过" in page.locator("#summary div").nth(step).inner_text()
        assert page.is_disabled("#sign")
        page.click(f'[data-step="{step}"]')
        page.click(button)
        status("通过")

    page.click("#next")
    assert page.is_disabled("#next")
    assert page.locator("#summary div").count() == 5
    status("通过")
    check_signoff(page, preset)
    if capture and preset == "lugSteel":
        page.select_option("#theme", "dark blue")
        shot("s4_dark_blue")
        page.select_option("#theme", "")
    page.click("#prev")
    status("通过")
    page.click('[data-step="0"]')
    page.uncheck("#lockedVisually")
    status("红线")
    page.click('[data-step="4"]')
    status("红线")
    assert all(page.is_disabled(button) for button in ("#sign", "#json", "#csv"))


def check_layout(page, capture):
    page.click('[data-preset="lugSteel"]')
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
            check_svg(page)
            for width in (320, 360, 390, 768, 980, 981, 1024, 1440):
                page.set_viewport_size({"width": width, "height": 844})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (theme, step, width)
                if capture and not theme and step == 0 and width == 390:
                    page.screenshot(path=OUT / "v63_s0_390.png", full_page=True)


def main():
    root, site = ROOT / "workshop.html", ROOT / "site/workshop.html"
    size = (ROOT / "方程式工坊.html").stat().st_size
    print(f"方程式工坊.html {size} bytes")
    assert size < 4_500_000
    assert root.read_text("utf8").replace("方程式工坊.html", "index.html") == site.read_text("utf8")
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("workshop.html") == site.read_bytes()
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
            assert page.locator(".lab-bar a").count() == 5
            for preset in ("lugSteel", "uprightAl"):
                check_pack(page, preset, target == root)
            check_layout(page, target == root)
            ctx.close()
            assert not errors, (target, errors)
            print(f"{target.relative_to(ROOT)} PASS: 2 packs, 5 stages, signoff, 4 themes, 8 widths")
        browser.close()


if __name__ == "__main__":
    main()
