"""Offline vehicle dynamics cinema, live readouts and grip limits."""
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v110_check"
CINEMA = ROOT / "vd-anim.html"
ACTS = ("circle", "transfer", "rollcenter", "ackermann", "brake_bias")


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
    page.evaluate("document.fonts.ready")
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
        for i, value in enumerate(values):
            slider = sliders.nth(i)
            slider.fill(str(value))
            expect(slider).to_have_value(str(value))

    def capture(n, mobile=False):
        # Shared LAYOUT checks visible text at 4.5:1 and horizontal overflow.
        errors = page.evaluate(LAYOUT, "body *")
        assert not errors, (n, mobile, errors)
        page.evaluate("window.scrollTo(0, 0)")
        name = "mobile_390" if mobile else f"V{n:02}_{ACTS[n-1]}_1440"
        page.screenshot(path=OUT / f"v110_{name}.png", full_page=True, animations="disabled")

    go(1)
    # 600-800-1000 triangle lies exactly on the friction circle.
    set_values(600, 800, 1000, 1)
    expect(result).to_contain_text("极限")
    expect(fault).to_have_count(0)
    set_values(800, 800, 1000, 1)
    expect(fault).to_be_visible()
    expect(result).to_contain_text("打滑")
    capture(1)
    set_values(800, 800, 1500, 1.2)
    expect(result).to_contain_text("附着")
    expect(fault).to_have_count(0)

    go(2)
    set_values(0, 0, 220, 1300)
    expect(metric).to_have_text("损失 0.00%")
    set_values(0.6, 1, 320, 1200)
    expect(result).to_contain_text("总抓地下降")
    expect(metric).not_to_have_text("损失 0.00%")
    capture(2)

    go(3)
    set_values(-40, 0, 400, 20)
    expect(metric).to_have_text("420 mm")
    expect(result).to_contain_text("转向过度")
    set_values(60, 100, 300, 70)
    expect(metric).to_have_text("220 mm")
    expect(result).to_contain_text("转向不足")
    capture(3)

    go(4)
    set_values(5, 0)
    expect(result).to_contain_text("平行转向")
    expect(metric).to_have_text("ΔR 1200 mm")
    set_values(30, 100)
    expect(result).to_contain_text("共用瞬心")
    expect(metric).to_have_text("ΔR 0 mm")
    capture(4)

    go(5)
    set_values(80, 0.8)
    expect(fault).to_have_count(0)
    expect(result).to_contain_text("前轮先抱死")
    set_values(70, 1)
    expect(result).to_have_text("前后同时抱死")
    expect(fault).to_have_count(0)
    set_values(45, 1.5)
    expect(fault).to_be_visible()
    expect(result).to_have_text("后轮先抱死 · 甩尾风险")
    capture(5)
    set_values(80, 0.8)
    expect(fault).to_have_count(0)

    page.set_viewport_size({"width": 390, "height": 844})
    for n in range(1, 6):
        go(n)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
            capture(n, mobile=True)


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
    print("vd_anim110 OK", size)


if __name__ == "__main__":
    main()
