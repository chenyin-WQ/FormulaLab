"""Offline checks for both intake builds and their packaged copy."""
import csv
import io
import json
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from testing57 import CHROME, check_svg, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v78_check"


def check_geometry(page):
    check_svg(page)
    box = page.locator("#diagram svg").evaluate("""svg => {
        const {x,y,width,height} = svg.getBBox();
        return [x,y,x+width,y+height];
    }""")
    assert 0 <= box[0] < box[2] <= 860 and 0 <= box[1] < box[3] <= 360, box


def check_signoff(page, preset):
    def disabled(expected):
        for button in ("#sign", "#json", "#csv"):
            assert page.is_disabled(button) == expected, button

    disabled(True)
    code = "INT-2026-R1"
    page.fill("#owner", "C01")
    page.fill("#reviewer", "P02")
    page.fill("#code", "bad/code")
    disabled(True)
    page.fill("#code", "车" * 49)
    disabled(True)
    page.fill("#code", "车" * 48)
    disabled(False)
    page.fill("#owner", "bad/owner")
    disabled(True)
    page.fill("#owner", "C01")
    page.fill("#reviewer", "C01")
    page.fill("#code", code)
    disabled(True)
    page.fill("#reviewer", "P02")
    disabled(False)
    page.click("#sign")
    relay = page.evaluate("JSON.parse(localStorage.getItem('fl_lab_relay_v1') || '{}')")
    assert relay["intake"]["code"] == code
    assert relay["intake"]["presetId"] == preset
    assert relay["intake"]["allPass"]
    expected = {"single450": (.07003553, 51.670013, 436.027024, 83.851351, 3.19),
                "inline4_600": (.07078059, 62.481561, 445.730731, 53.063182, 4.004)}
    metrics = ("mdotMaxKgS", "helmHz", "fuelCcMin", "dutyPct", "enduranceL")
    for key, value in zip(metrics, expected[preset]):
        assert abs(relay["intake"][key] - value) < .001, (preset, key, relay["intake"][key])
    for fmt in ("json", "csv"):
        with page.expect_download() as download:
            page.click("#" + fmt)
        file = download.value
        assert file.suggested_filename == f"INT-CHECK-{code}.{fmt}"
        data = file.path().read_bytes()
        assert data.startswith(b"\xef\xbb\xbf")
        content = data.decode("utf-8-sig")
        if fmt == "json":
            report = json.loads(content)
            assert report["stages"] == [True] * 5
        else:
            report, = csv.DictReader(io.StringIO(content))
        for key in metrics:
            assert float(report[key]) == relay["intake"][key]
        assert report["presetId"] == preset and report["code"] == code
        assert report["owner"] == "C01" and report["reviewer"] == "P02"


def check_intake(page, preset, capture):
    def shot(name):
        if capture:
            page.screenshot(path=OUT / f"v78_{name}.png", full_page=True)

    def status(*words):
        message = page.inner_text("#status")
        assert all(word in message for word in words), (preset, words, message)
        check_geometry(page)

    def reset():
        page.click(f'[data-preset="{preset}"]')

        if preset == "single450":
            # Stock 340 cc/min is undersized at choked flow. Size it before fault tests.
            page.click('[data-step="2"]')
            assert page.input_value("#injCcMin") == "340"
            status("红线")
            page.click('[data-step="4"]')
            status("红线")
            page.click('[data-step="2"]')
            page.locator("#injCcMin").evaluate("""e => {
                e.value = 520;
                e.dispatchEvent(new Event('input'));
            }""")
            status("通过")
            page.click('[data-step="0"]')

    reset()
    assert page.is_disabled("#prev")
    for step, button in enumerate(("#demoRestrFault", "#demoPlenumFault", "#demoInjFault", "#demoFuelFault")):
        page.click(f'[data-step="{step}"]')
        status("通过")
        if preset == "single450" and step in (0, 1):
            shot("s0_1440" if step == 0 else "s1_helm")
        controls = page.locator("#work aside input")
        original = controls.evaluate_all("els => els.map(e => e.value)")
        page.click(button)
        status("红线", ("限流", "稳压腔", "占空比", "油耗")[step])
        if preset == "single450" and step != 1:
            shot(("s0_fault", None, "s2_inj_fault", "s3_fuel_fault")[step])
        page.click('[data-step="4"]')
        status("红线")
        assert "未通过" in page.locator("#summary div").nth(step).inner_text()
        assert page.is_disabled("#sign")
        page.click(f'[data-step="{step}"]')
        page.click(button)
        status("通过")

        assert controls.evaluate_all("els => els.map(e => e.value)") == original
        for bound in ("min", "max"):
            page.locator('input[type="range"]').evaluate_all("""(inputs, bound) => {
                for (const e of inputs) {
                    e.value = e[bound];
                    e.dispatchEvent(new Event('input'));
                }
            }""", bound)
            check_geometry(page)
        reset()
        page.click(f'[data-step="{step}"]')

    page.click("#next")
    assert page.is_disabled("#next")
    assert page.locator("#summary div").count() == 5
    status("通过")
    check_signoff(page, preset)
    if capture and preset == "single450":
        page.select_option("#theme", "dark blue")
        shot("s4_dark_blue")
        page.select_option("#theme", "")
    page.click("#prev")
    status("通过")
    page.click("#demoFuelFault")
    page.click('[data-step="4"]')
    status("红线")
    assert all(page.is_disabled(button) for button in ("#sign", "#json", "#csv"))


def check_layout(page, capture):
    page.click('[data-preset="single450"]')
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
            check_geometry(page)
            for width in (320, 360, 390, 768, 980, 981, 1024, 1440):
                page.set_viewport_size({"width": width, "height": 844})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (theme, step, width)
                if capture and not theme and step == 0 and width == 390:
                    page.screenshot(path=OUT / "v78_s0_390.png", full_page=True)


def main():
    root, site = ROOT / "intake.html", ROOT / "site/intake.html"
    size = (ROOT / "方程式工坊.html").stat().st_size
    print(f"方程式工坊.html {size} bytes")
    assert size < 4_500_000
    assert root.read_text("utf8").replace("方程式工坊.html", "index.html") == site.read_text("utf8")
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("intake.html") == site.read_bytes()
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
            for preset in ("single450", "inline4_600"):
                check_intake(page, preset, target == root)
            check_layout(page, target == root)
            ctx.close()
            assert not errors, (target, errors)
            print(f"{target.relative_to(ROOT)} PASS: 2 presets, 5 stages, signoff, 4 themes, 8 widths")
        browser.close()


if __name__ == "__main__":
    main()
