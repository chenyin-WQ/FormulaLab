"""Offline specialized sign-offs on the study overview and both review builds."""
import json
from pathlib import Path

from playwright.sync_api import sync_playwright

from testing57 import CHROME, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v67_check"
LABS = ("composites", "electronics", "scrut", "workshop", "autonomous", "steering", "iad")
PAYLOAD = "<img src=x onerror=alert(1)>"


def seed(page, data, notify=True):
    page.evaluate("""([data, notify]) => {
        const key = 'fl_lab_relay_v1';
        localStorage.setItem(key, JSON.stringify(data));
        if (notify) dispatchEvent(new StorageEvent('storage', {key}));
    }""", [data, notify])


def clear(page):
    page.evaluate("localStorage.clear(); dispatchEvent(new StorageEvent('storage'))")


def check_study(page):
    count = page.locator(".spechub67-count")
    assert count.inner_text() == "0 / 7 已签核"
    assert page.locator(".labhub59-card").count() == 12
    assert page.locator(".labhub59 + .spechub67 .spechub67-card").count() == 7
    assert page.locator(".learn42 a").count() == 15
    seed(page, {"composites": {"code": "A"}, "scrut": {"x": 1}, "iad": {"code": "B"},
                "electronics": {}, "workshop": None})
    assert count.inner_text() == "3 / 7 已签核"
    clear(page)
    assert count.inner_text() == "0 / 7 已签核"
    labs = {key: {"code": key.upper()} for key in LABS}
    labs["iad"]["code"] = PAYLOAD
    seed(page, labs, notify=False)
    page.reload()
    assert count.inner_text() == "7 / 7 已签核"
    assert page.inner_text(".labhub59-count") == "0 / 11 已保存本机记录"
    assert page.locator(".spechub67-card.done").count() == 7
    assert page.locator(".spechub67 img").count() == 0
    assert page.inner_text('.spechub67-card[href="iad.html"] small') == "已签核 " + PAYLOAD[:20]


def check_review(page):
    count = page.locator("#specHubCount67")
    export = page.locator("#specHubExport67")
    assert count.inner_text() == "0 / 7 已签核"
    assert export.is_disabled()
    assert page.locator(".lab-bar a").count() == 12
    assert page.locator(".ext-hub-card").count() == 7
    assert page.locator("#extHub56 + #specHub67 .spec-hub-card").count() == 7
    seed(page, {"composites": {"code": " "}, "scrut": {"code": 1}, "iad": {"code": "I"}})
    assert count.inner_text() == "1 / 7 已签核"
    clear(page)
    assert count.inner_text() == "0 / 7 已签核" and export.is_disabled()
    labs = {key: {"code": key.upper()} for key in LABS}
    labs["composites"]["code"] = PAYLOAD
    seed(page, {**labs, "layout": {"code": "EXCLUDED"}}, notify=False)
    page.click("#specHubRefresh67")
    assert count.inner_text() == "7 / 7 已签核"
    assert page.inner_text("#extHubCount56") == "0 / 7 已签核"
    assert page.locator(".spec-hub-card.done").count() == 7
    assert page.locator("#specHubGrid67 img").count() == 0
    assert PAYLOAD in page.inner_text("#specHubGrid67")
    assert export.is_enabled()
    with page.expect_download() as download:
        export.click()
    file = download.value
    assert file.suggested_filename == "SPECIALIZED-PRECHECK-BUNDLE.json"
    bundle = json.loads(file.path().read_text("utf-8-sig"))
    assert bundle["schema"] == "FormulaLab/specialized-bundle-v67"
    assert bundle["exportedAt"] and bundle["completed"] == bundle["total"] == 7
    assert bundle["specialized"] == labs


def check_layout(page, study, capture):
    hub = page.locator(".spechub67" if study else "#specHub67")
    widths = (320, 360, 390, 420, 768, 900, 1024, 1440) if study else (
        320, 360, 390, 768, 980, 981, 1024, 1440)
    for theme in ("", "blue", "dark", "dark blue"):
        if study:
            page.evaluate("opts => { Object.assign(document.documentElement.dataset, opts) }",
                          {"theme": "dark" if "dark" in theme else "light",
                           "accent": "indigo" if "blue" in theme else "cinnabar"})
        else:
            page.select_option("#theme", theme)
        colors = hub.evaluate("""hub => [...hub.querySelectorAll('*')]
            .filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()))
            .map(el => {
                let bg = el;
                while (getComputedStyle(bg).backgroundColor === 'rgba(0, 0, 0, 0)')
                    bg = bg.parentElement;
                return [getComputedStyle(el).color, getComputedStyle(bg).backgroundColor];
            })""")
        assert colors and min(contrast(*pair) for pair in colors) >= 4.5, (theme, colors)
        for width in widths:
            page.set_viewport_size({"width": width, "height": 900})
            assert hub.evaluate("""el => document.documentElement.scrollWidth <= innerWidth
                && el.scrollWidth <= el.clientWidth"""), (theme, width)
            if study and not theme and width in (390, 1440):
                hub.screenshot(path=OUT / f"v67_study_{width}.png")
            if capture and theme == "dark blue" and width == 1440:
                hub.screenshot(path=OUT / "v67_review_dark_blue.png")


def main():
    offline = ROOT / "方程式工坊.html"
    assert offline.stat().st_size < 4_500_000
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        for target in (offline, ROOT / "review.html", ROOT / "site/review.html"):
            errors = []
            page = browser.new_page(offline=True, reduced_motion="reduce")
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            study = target == offline
            page.goto(target.as_uri() + ("#study" if study else ""))
            if study:
                check_study(page)
            else:
                check_review(page)
            check_layout(page, study, target == ROOT / "review.html")
            page.close()
            assert not errors, (target, errors)
        browser.close()


if __name__ == "__main__":
    main()
