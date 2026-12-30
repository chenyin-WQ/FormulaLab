"""Offline lap simulator, sensitivity ranking, presets and JSON export."""
import json
from math import isclose
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME, contrast

OUT = ROOT / "work/v136_check"
LAP = ROOT / "lap-sim.html"


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    diagrams = (ROOT / "frontend/components/exam-diagrams.js").stat().st_size
    assert 0 < diagrams <= 26_000, diagrams
    site = (ROOT / "site" / LAP.name).read_bytes()
    assert site and LAP.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(LAP.name) == site
    return size


def layouts(page):
    for width, height in ((1440, 960), (390, 844)):
        page.set_viewport_size({"width": width, "height": height})
        for theme in ("", "blue", "dark", "dark blue"):
            page.select_option("#theme", value=theme)
            expect(page.locator("body")).to_have_class(theme)
            page.evaluate("""async () => {
                document.documentElement.getBoundingClientRect();
                await Promise.allSettled(document.getAnimations()
                    .filter(a => a instanceof CSSTransition).map(a => a.finished));
            }""")
            issues = page.evaluate(LAYOUT, "main *:not(svg *, option)")
            assert not issues, (width, theme, issues)
            colors = page.locator("svg text, #theme").evaluate_all("""els => els.map(el => {
                const s = getComputedStyle(el);
                return el.id === 'theme' ? [el.value, s.color, s.backgroundColor]
                    : [el.textContent, s.fill, s.stroke];
            })""")
            for label, fg, bg in colors:
                ratio = contrast(fg, bg)
                assert ratio >= 4.5, (width, theme, label, ratio)
            if not theme or (width == 1440 and theme == "dark"):
                mode = "mobile" if width == 390 else theme or "light"
                page.screenshot(path=OUT / f"v136_lap_{mode}_{width}.png",
                                full_page=True, animations="disabled")


def readings(page, params):
    actual = page.locator("#inputs input").evaluate_all(
        "els => Object.fromEntries(els.map(el => [el.id, el.valueAsNumber]))")
    assert actual == params, (actual, params)
    result = page.evaluate("p => lapSim.compare(p, p)", params)
    times = page.locator("#events td:nth-child(3)").all_text_contents()
    assert times == [f"{t:.3f}" for t in result["current"]["times"]], (params, times)

    labels = page.locator("#tornado text").all_text_contents()
    widths = page.locator("#tornado rect").evaluate_all(
        "bars => bars.map(b => b.width.baseVal.value)")
    assert len(labels) == 15 and len(widths) == 10, (params, labels, widths)
    gains = list(map(float, labels[2::3]))
    assert gains == sorted(gains, reverse=True), (params, gains)
    rows = result["sensitivity"]
    peak = max(abs(row[k]) for row in rows for k in ("reverseDelta", "delta")) or 1
    for i, row in enumerate(rows):
        assert labels[3*i] == row["label"], (params, labels)
        for j, key in enumerate(("reverseDelta", "delta")):
            value = row[key]
            assert float(labels[3*i+1+j]) == round(value, 2), (params, row, labels)
            assert isclose(widths[2*i+j], 202 * abs(value) / peak, abs_tol=0.001), (params, widths)
    return float(times[2]), labels


def simulator(page):
    page.goto(LAP.as_uri())
    page.evaluate("document.fonts.ready")
    presets = page.evaluate("lapSim.presets")
    initial = presets["均衡入门"]
    for name in ("轻量化极客", "大下压力电车", "均衡入门"):
        page.get_by_role("button", name=name, exact=True).click()
        readings(page, presets[name])

    # Sweep from worse to better. Score caps can flatten individual sensitivities.
    for key in ("m", "P", "ClA", "CdA", "mu"):
        page.click("#reset")
        slider = page.locator(f"#{key}")
        bounds = [float(slider.get_attribute(attr)) for attr in ("min", "max")]
        if key in ("m", "CdA"):
            bounds.reverse()
        samples = []
        for value in (bounds[0], initial[key], bounds[1]):
            slider.fill(str(value))
            samples.append(readings(page, {**initial, key: value}))
        for (before, chart), (after, updated) in zip(samples, samples[1:]):
            assert before > after and chart != updated, (key, samples)

    page.click("#reset")
    page.locator("#mu").fill("1.8")
    base = {**initial, "mu": 1.8}
    readings(page, base)
    assert float(page.inner_text("#delta")) > 0
    page.click("#pin")
    expect(page.locator("#delta")).to_have_text("0.00")
    assert page.locator("#events td:nth-child(2)").all_text_contents() == (
        page.locator("#events td:nth-child(3)").all_text_contents())
    page.click("#reset")
    readings(page, initial)
    assert float(page.inner_text("#delta")) < 0
    with page.expect_download() as download:
        page.click("#save")
    file = download.value
    assert file.suggested_filename == "LAP-SENSITIVITY-2026.json"
    report = json.loads(file.path().read_bytes())
    expected = page.evaluate("""([params, base]) => ({
        params, base, events: lapSim.events, ...lapSim.compare(params, base)
    })""", [initial, base])
    assert report == expected, report
    layouts(page)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    size = files()
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        simulator(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("lap_sim136 OK", size)


if __name__ == "__main__":
    main()
