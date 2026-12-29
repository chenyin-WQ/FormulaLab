"""Offline frame-order cinema, interactive geometry and rule highlights."""
import re
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from testing57 import CHROME
from ux_pack101 import check_contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v103_check"
HTML = ROOT / "frame-order.html"


def check_files():
    size = (ROOT / "方程式工坊.html").stat().st_size
    assert 0 < size < 4_500_000, size
    assert (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    root_bytes = HTML.read_bytes()
    site_bytes = (ROOT / "site/frame-order.html").read_bytes()
    assert root_bytes and root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("frame-order.html") == site_bytes
    return size


def check_acts(page):
    canvas = page.locator("#view")
    slider = page.locator("#slider")
    value = page.locator("#value")
    frames = {}

    def go(number):
        canvas.focus()
        current = int(page.locator("#number").inner_text())
        step = 1 if number > current else -1
        for n in range(current + step, number + step, step):
            page.keyboard.press("ArrowRight" if step > 0 else "ArrowLeft")
            expect(page.locator("#number")).to_have_text(f"{n:02}")
        expect(page.locator("#counter")).to_have_text(re.compile(rf"M\s*{number:02}\s*/\s*10"))

    def capture(number, label):
        png = canvas.screenshot()
        assert png not in frames.values(), (number, "repeated canvas")
        frames[number] = png
        page.screenshot(path=OUT / f"v103_M{number:02}_{label}_1440.png", animations="disabled")

    expect(page.locator("#number")).to_have_text("01")
    expect(page.locator("#segments button")).to_have_count(10)
    capture(1, "collision")
    go(2)
    go(1)
    go(4)
    expect(page.locator("#quantity")).to_contain_text("前环")
    original = slider.input_value()
    before = value.inner_text()
    pov = page.locator("#inset")
    old_view, old_pov = canvas.screenshot(), pov.screenshot()
    slider.press("End")
    expect(value).not_to_have_text(before)
    assert canvas.screenshot() != old_view and pov.screenshot() != old_pov
    capture(4, "pov")
    slider.fill(original)

    go(5)
    expect(page.locator("#quantity")).to_contain_text("主环")
    result = page.locator("#result")
    original, normal = slider.input_value(), result.inner_text()
    slider.scroll_into_view_if_needed()
    box = slider.bounding_box()
    fraction = slider.evaluate("s => (s.valueAsNumber - Number(s.min)) / (s.max - s.min)")
    y = box["y"] + box["height"] / 2
    page.mouse.move(box["x"] + box["width"] * fraction, y)
    page.mouse.down()
    page.mouse.move(box["x"] + 1, y, steps=12)
    page.mouse.up()
    assert float(slider.input_value()) < float(original)
    expect(result).not_to_have_text(normal)
    expect(result).to_have_text(re.compile(r"[<＜]\s*50\s*mm", re.I))
    red, green, blue = map(int, re.findall(r"\d+", result.evaluate("el => getComputedStyle(el).color"))[:3])
    assert red > max(green, blue) * 1.4, (red, green, blue)
    capture(5, "helmet")
    slider.fill(original)
    expect(result).to_have_text(normal)
    page.locator("#openRules").click()
    expect(page.locator("#rules")).to_be_visible()
    check_contrast(page, "#clauses", "", "cinema")
    page.keyboard.press("Escape")
    expect(page.locator("#rules")).to_be_hidden()

    go(7)
    capture(7, "split")
    # The disconnected joint is red on the left, the shared wireframe cyan on the right.
    assert canvas.evaluate("""c => {
        const {width:w, height:h} = c;
        const pixels = c.getContext('2d').getImageData(0, 0, w, h).data;
        let left = 0, right = 0;
        for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i], g = pixels[i+1], b = pixels[i+2];
            if ((i/4)%w < w/2) left += r > 175 && r > 1.4*Math.max(g,b);
            else right += b > 175 && g > 140 && b > 1.5*r;
        }
        return left > 50 && right > 50;
    }""")

    go(9)
    slider.fill("65")
    expect(slider).to_have_value("65")
    tube = page.locator("#tube")
    expect(tube.locator("option")).to_have_count(4)
    data = page.locator("#sectionData")

    def section():
        text = data.inner_text()
        numbers = re.findall(r"([IA])\s*[=:：≈]?\s*([\d,.]+)", text)
        assert set(dict(numbers)) == {"I", "A"}, text
        return dict(numbers)

    previous = section()
    ring = pov.screenshot()
    tube.select_option(index=(tube.evaluate("s => s.selectedIndex") + 1) % 4)
    updated = section()
    assert all(previous[key] != updated[key] for key in ("I", "A")), (previous, updated)
    assert pov.screenshot() != ring
    capture(9, "extrude")

    go(10)
    expect(page.locator("#title")).to_contain_text(re.compile(r"59\s*根"))
    assert page.evaluate("frameLines.length === 59 && new Set(frameOrder.members.map(m => m.id)).size === 59")
    tabs = page.locator("#steps.complete button")
    expect(tabs).to_have_count(5)
    assert tabs.evaluate_all("""buttons => buttons.every(button => {
        const line = getComputedStyle(button, '::after');
        return button.offsetWidth && line.content !== 'none' && parseFloat(line.height) > 0;
    })""")
    capture(10, "final")

    page.set_viewport_size({"width": 390, "height": 844})
    go(5)
    assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth")
    page.screenshot(path=OUT / "v103_mobile_390.png", full_page=True, animations="disabled")


def main():
    size = check_files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, requests = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 960}, reduced_motion="reduce")
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("request", lambda req: requests.append(req.url) if req.url.startswith(("http://", "https://")) else None)
        page.goto(HTML.as_uri())
        check_acts(page)
        browser.close()
    assert not errors, errors
    assert not requests, requests
    print("frame_order103 OK", size, "B")


if __name__ == "__main__":
    main()
