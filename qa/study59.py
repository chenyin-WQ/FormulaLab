"""Offline study overview, relay updates and responsive theme checks."""
from pathlib import Path

from playwright.sync_api import sync_playwright

from testing57 import CHROME, contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v59_check"


def check_progress(page):
    count = page.locator(".labhub59-count")
    assert count.inner_text() == "0 / 11 已保存本机记录"
    assert page.locator(".labhub59-card").count() == 12
    assert page.locator(".learn42 a").count() == 15
    page.evaluate("""() => {
        const key = 'fl_lab_relay_v1';
        localStorage.setItem(key, JSON.stringify({hard:{x:1},all:{x:1},review:{x:1},wheel:{}}));
        dispatchEvent(new StorageEvent('storage', {key}));
    }""")
    assert count.inner_text() == "2 / 11 已保存本机记录"
    page.evaluate("localStorage.clear(); dispatchEvent(new StorageEvent('storage'))")
    assert count.inner_text() == "0 / 11 已保存本机记录"

    payload = "<img src=x onerror=alert(1)>"
    labs = {key: {"code": key.upper()} for key in
            ("evpack", "aero", "brake", "powertrain", "testing", "static")}
    labs["static"]["code"] = payload
    page.evaluate("data => localStorage.setItem('fl_lab_relay_v1', JSON.stringify(data))", labs)
    page.reload()
    assert count.inner_text() == "6 / 11 已保存本机记录"
    assert page.locator(".labhub59-card.done").count() == 6
    assert page.locator(".labhub59 img").count() == 0
    assert page.inner_text('.labhub59-card[href="static.html"] small') == "已签核 " + payload[:20]


def check_layout(page):
    for theme in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            page.evaluate("opts => { Object.assign(document.documentElement.dataset, opts) }",
                          {"theme": theme, "accent": accent})
            colors = page.locator(".labhub59").evaluate("""hub => {
                const bg = getComputedStyle(hub).backgroundColor;
                return [...hub.querySelectorAll('h2,span,.labhub59-head a,b,strong,small')]
                    .map(el => [getComputedStyle(el).color, bg]);
            }""")
            assert colors and min(contrast(*pair) for pair in colors) >= 4.5, (theme, accent, colors)
            for width in (320, 360, 390, 420, 768, 900, 1024, 1440):
                page.set_viewport_size({"width": width, "height": 900})
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (
                    theme, accent, width)
                if (theme, accent, width) in (("light", "cinnabar", 390),
                                               ("light", "cinnabar", 1440),
                                               ("dark", "indigo", 1440)):
                    name = "dark_blue" if theme == "dark" else str(width)
                    page.locator(".labhub59").screenshot(path=OUT / f"v59_study_{name}.png")


def main():
    target = ROOT / "方程式工坊.html"
    assert target.stat().st_size < 4_500_000
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(offline=True, reduced_motion="reduce")
        page.goto(target.as_uri() + "#study")
        check_progress(page)
        check_layout(page)
        browser.close()


if __name__ == "__main__":
    main()
