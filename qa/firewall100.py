"""T5.5.1 (2026 p.55) observation band on both T5.3.1 diagrams."""
from pathlib import Path

from playwright.sync_api import sync_playwright
from testing57 import CHROME
from exam52 import check_svg
from partflow50 import contrast

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v100_check"


def check_labels(svg):
    svg.evaluate("""async s => {
        await document.fonts.ready;
        s.getBoundingClientRect();
        await Promise.all(document.getAnimations().filter(a => a instanceof CSSTransition)
            .map(a => a.finished.catch(() => {})));
    }""")
    check_svg(svg)
    labels = svg.evaluate("""s => [...s.querySelectorAll('text')].map(t => {
        const b=t.getBBox(), style=getComputedStyle(t);
        return [t.textContent, style.fill, style.stroke, b.x, b.y, b.x+b.width, b.y+b.height];
    })""")
    for i, (name, fg, bg, x, y, right, bottom) in enumerate(labels):
        assert contrast(fg, bg) >= 4.5, (name, fg, bg)
        for other, _, _, l, t, r, b in labels[:i]:
            assert right <= l or r <= x or bottom <= t or b <= y, (name, other)


def band_ratio(svg, selector):
    x, y, width, height = svg.locator(selector).evaluate("""p => {
        const b=p.getBBox();
        return [b.x,b.y,b.width,b.height];
    }""")
    cy, radius = svg.locator("circle").evaluate_all("""nodes => {
        const helmet=nodes.sort((a,b) => b.r.baseVal.value-a.r.baseVal.value)[0];
        return [helmet.cy.baseVal.value, helmet.r.baseVal.value];
    }""")
    assert width == 0 and y + height == cy + radius, (x, y, width, height, cy, radius)
    ratio = height / (2 * radius)
    assert 0.28 <= ratio <= 0.40, ratio
    return ratio


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    bundle = ROOT / "方程式工坊.html"
    size = bundle.stat().st_size
    source = (ROOT / "frontend/components/exam-diagrams.js").stat().st_size
    assert 0 < size < 4_500_000, size
    assert source <= 26_000, source
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 1000})
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(bundle.as_uri() + "#exam/TS/T5.3.1")
        figure = page.locator('[id="eb-T5.3.1"] .eb-dim-figure')
        svg = figure.locator("svg")
        svg.wait_for()
        text = svg.text_content()
        assert "100 mm" in text and "≥100 mm" not in text, text
        exam = band_ratio(svg, "path[marker-end]")
        figure.evaluate("f => f.scrollIntoView({block:'center', behavior:'instant'})")
        for theme in ("light", "dark"):
            for accent in ("cinnabar", "indigo"):
                page.evaluate("([t,a]) => {setTheme(t); setAccent(a)}", [theme, accent])
                check_labels(svg)
                if accent == "cinnabar":
                    figure.screenshot(path=OUT / f"v100_exam_T531_{theme}.png")

        page.goto((ROOT / "atlas.html").as_uri())
        page.locator('#index button[data-id="T5.3.1"]').click()
        svg = page.locator("#drawing svg")
        svg.get_by_text("100 mm", exact=True).wait_for()
        assert svg.locator("circle.datum").count() == 2
        atlas = band_ratio(svg, 'path[d^="M374 "][stroke="var(--good)"]')
        for theme in ("", "blue", "dark", "dark blue"):
            page.select_option("#theme", value=theme)
            check_labels(svg)
            if not theme:
                svg.screenshot(path=OUT / "v100_atlas_T531_light.png")
        browser.close()
    assert not errors, errors
    print(f"firewall100 OK bundle={size} exam-diagrams.js={source} exam={exam:.4f} atlas={atlas:.4f}")


if __name__ == "__main__":
    main()
