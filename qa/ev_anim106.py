"""Offline EV and autonomous safety cinema, interlocks and rule drawer."""
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import ROOT, HTML
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v106_check"
CINEMA = ROOT / "ev-anim.html"
ACTS = ("precharge", "tsal", "sdc", "assi", "ebs")
RULES = ("EV5.3.1", "EV4.6.1", "EV6.1.1", "EV6.2.1", "AV1.1.1", "AV2.3.1")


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
    segments = page.locator("#segments button")
    expect(segments).to_have_count(5)
    assert page.evaluate("keys => keys.every(k => evAnimRawClauses[k]?.length)", list(RULES))
    result = page.locator("#result")
    metric = page.locator("#metric")
    sliders = page.locator('#adjust input[type="range"]')

    def go(n):
        segments.nth(n - 1).click()
        expect(page.locator("#number")).to_have_text(f"{n:02}")

    def shot(n):
        page.screenshot(path=OUT / f"v106_E{n:02}_{ACTS[n-1]}_1440.png", animations="disabled")

    def button(name):
        return page.locator("#quick").get_by_role("button", name=name, exact=True)

    def set_value(slider, value):
        slider.fill(str(value))
        expect(slider).to_have_value(str(value))

    go(1)
    expect(sliders).to_have_count(4)
    set_value(sliders.last, 94)
    expect(result).to_contain_text("AIR ② 待闭合")
    shot(1)
    set_value(sliders.last, 95)
    expect(result).to_contain_text("AIR ② 闭合")

    go(2)
    set_value(sliders.first, 400)
    expect(result).to_have_text("红闪 · SDC 闭合")
    button("断开 SDC").click()
    expect(result).to_have_text("红闪 · 放电中")
    shot(2)
    expect(result).to_have_text("绿灯常亮 · 计时结束", timeout=7000)
    assert 0 <= float(metric.inner_text().split()[0]) < 60
    button("SDC 闭合").click()
    expect(result).to_have_text("红闪 · SDC 闭合")

    go(3)
    expect(metric).to_have_text("SDC 导通")
    button("IMD").click()
    expect(metric).to_have_text("SDC 断开")
    expect(result).to_contain_text("故障锁存")
    button("IMD").click()
    expect(result).to_contain_text("锁存保持")
    expect(metric).to_have_text("SDC 断开")
    shot(3)
    button("非车手手动复位").click()
    expect(metric).to_have_text("SDC 导通")
    expect(result).to_contain_text("线圈得电")

    go(4)
    for state, lamp in (("AS Off", "手动 / 熄灭"), ("Ready", "黄色常亮"),
                        ("Driving", "黄色闪烁"), ("Emergency", "蓝色闪烁"), ("Finished", "蓝色常亮")):
        button(state).click()
        expect(metric).to_have_text(lamp)
        expect(result).to_contain_text(state)
        if state == "Driving":
            shot(4)

    go(5)
    delay = sliders.first
    set_value(delay, 200)
    button("触发 EBS").click()
    expect(result).to_have_text("已停车 · 三项满足")
    set_value(delay, 201)
    button("触发 EBS").click()
    expect(result).to_contain_text("响应超时")
    expect(page.locator("#stage.fault")).to_be_visible()
    shot(5)

    page.click("#openRules")
    drawer = page.locator("#rules")
    expect(drawer).to_be_visible()
    for kind in ("must", "num"):
        expect(drawer.locator(f".hl-{kind}").first).to_be_visible()
    page.evaluate("document.fonts.ready")
    errors = page.evaluate(LAYOUT, "#rules, #rules *")
    assert not errors, errors
    page.keyboard.press("Escape")
    expect(drawer).to_be_hidden()

    page.set_viewport_size({"width": 390, "height": 844})
    for n in range(1, 6):
        go(n)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), n
        if n == 1:
            page.screenshot(path=OUT / "v106_mobile_390.png", full_page=True, animations="disabled")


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
    print("ev_anim106 OK", size)


if __name__ == "__main__":
    main()
