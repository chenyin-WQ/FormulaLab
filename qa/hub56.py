"""Offline sign-off hub checks for both review builds and the packaged copy."""
import json
import zipfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from aero53 import CHROME, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v56_check"
LABS = ("partflow", "evpack", "aero", "brake", "powertrain", "testing", "static")


def check_hub(page):
    assert page.locator(".lab-bar a").count() == 12
    assert page.inner_text("#extHubCount56") == "0 / 7 已签核"
    assert page.is_disabled("#extHubExport56")
    assert page.locator(".ext-hub-card").count() == 7

    payload = "<img src=x onerror=alert(1)>"
    labs = {key: {"code": key.upper(), "owner": "A01", "reviewer": "Q02"} for key in LABS}
    labs["partflow"] = {"code": payload, "operator": "P01", "reviewer": "Q02"}
    page.evaluate("data => localStorage.setItem('fl_lab_relay_v1', JSON.stringify(data))",
                  {**labs, "layout": {"code": "EXCLUDED"}})
    page.click("#extHubRefresh56")
    assert page.inner_text("#extHubCount56") == "7 / 7 已签核"
    assert page.is_enabled("#extHubExport56")
    assert page.locator(".ext-hub-card.done").count() == 7
    assert page.locator("#extHubGrid56 img").count() == 0
    text = page.inner_text("#extHubGrid56")
    assert payload in text and "P01/Q02" in text and "A01/Q02" in text
    with page.expect_download() as download:
        page.click("#extHubExport56")
    file = download.value
    assert file.suggested_filename == "VEHICLE-PRECHECK-BUNDLE.json"
    bundle = json.loads(file.path().read_text("utf-8-sig"))
    assert bundle["schema"] == "FormulaLab/precheck-bundle-v56"
    assert bundle["completed"] == bundle["total"] == 7
    assert bundle["labs"] == labs


def check_layout(page, capture):
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", theme)
        colors = page.evaluate("""() => [
            'body', '.lab-bar a[aria-current="page"]', '.ext-hub-count',
            '.ext-hub-note', '.ext-hub-card', '.ext-hub-card a', '.ext-hub-badge'
        ].map(selector => {
            const el = document.querySelector(selector);
            let bg = el;
            while (getComputedStyle(bg).backgroundColor === 'rgba(0, 0, 0, 0)')
                bg = bg.parentElement;
            return [selector, getComputedStyle(el).color, getComputedStyle(bg).backgroundColor];
        })""")
        for selector, fg, bg in colors:
            assert contrast(fg, bg) >= 4.5, (theme, selector, fg, bg)
        for width in (320, 360, 390, 768, 980, 981, 1024, 1440):
            page.set_viewport_size({"width": width, "height": 844})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (theme, width)
            if capture and (theme, width) in (("", 390), ("", 1440), ("dark blue", 1440)):
                name = "dark_blue" if theme else str(width)
                page.screenshot(path=OUT / f"v56_hub_{name}.png", full_page=True)


def main():
    root, site = ROOT / "review.html", ROOT / "site/review.html"
    assert (ROOT / "方程式工坊.html").stat().st_size <= 4_850_000
    assert root.read_text("utf8").replace("方程式工坊.html", "index.html") == site.read_text("utf8")
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("review.html") == site.read_bytes()
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        for target in (root, site):
            errors = []
            ctx = browser.new_context(viewport={"width": 1440, "height": 900},
                                      offline=True, reduced_motion="reduce")
            page = ctx.new_page()
            page.set_default_timeout(6000)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(target.as_uri())
            check_hub(page)
            check_layout(page, target == root)
            ctx.close()
            assert not errors, (target, errors)
            print(f"{target.relative_to(ROOT)} PASS: sign-offs, bundle, 4 themes, 8 widths")
        browser.close()


if __name__ == "__main__":
    main()
