"""Offline illustrated exam cards and chassis connection diagrams."""
from playwright.sync_api import sync_playwright
from testing57 import CHROME
from exam52 import HTML, ROOT, check_svg
from raw_toggle96 import exam_theme, layout

OUT = ROOT / "work/v98_check"
DESKTOP = {"width": 1440, "height": 960}
TS = HTML.as_uri() + "#exam/TS"


def shot(page, target, name, block="center"):
    target.evaluate("(e,block)=>e.scrollIntoView({block,behavior:'instant'})", block)
    page.screenshot(path=OUT / f"v98_{name}.png")


def check_cards(page):
    cards = page.locator(".eb-lesson")
    first = page.locator('[id="eb-T4.12.4"]')
    other = page.locator('[id="eb-T4.20.1"]')

    def state(*opened):
        assert cards.count() == 21
        assert page.locator("[data-eb-card-toggle]").count() == 21
        assert page.locator(".eb-lesson-body").count() == 21
        errors = cards.evaluate_all("""(cards,ids)=>cards.filter(card=>{
            const btn=card.querySelector('[data-eb-card-toggle]');
            const body=card.querySelector('.eb-lesson-body');
            const open=ids.includes(card.id.slice(3));
            return !btn || !body || btn.getAttribute('aria-controls')!==body.id ||
                btn.getAttribute('aria-expanded')!==String(open) ||
                btn.textContent!==(open?'收起详解':'展开详解') ||
                body.hidden===open || !!body.getClientRects().length!==open;
        }).map(c=>c.id)""", list(opened))
        assert not errors, errors

    page.goto(TS)
    bar = page.locator(".eb-collapse-bar")
    bar.wait_for()
    exam_theme(page, "light", "cinnabar")
    assert bar.locator("b").inner_text() == "21"
    assert cards.locator(".eb-illustrated-badge").count() == 21
    assert cards.filter(has=page.locator(".eb-illustrated-badge", has_text="已用图解释")).count() == 21
    state()
    shot(page, bar, "exam_ts_collapsed_1440")

    first.locator("[data-eb-card-toggle]").click()
    state("T4.12.4")
    assert other.locator(".eb-lesson-body").is_hidden()
    figures = first.locator(".eb-dim-figure")
    assert figures.count() > 0
    for figure in figures.all():
        check_svg(figure.locator("svg"))
    shot(page, figures.first, "T4124_fixed_light")
    exam_theme(page, "dark", "cinnabar")
    shot(page, figures.first, "T4124_fixed_dark")
    exam_theme(page, "light", "cinnabar")

    page.click('[data-eb-expand-all="1"]')
    assert page.locator('[data-eb-card-toggle][aria-expanded="true"]').count() == 21
    state(*cards.locator(".eb-clause-id").all_inner_texts())
    page.click('[data-eb-expand-all="0"]')
    state()
    page.goto(TS + "/T4.20.1")
    other.locator(".eb-lesson-body").wait_for()
    state("T4.20.1")
    page.goto(HTML.as_uri() + "#exam/A")
    page.locator('.eb-desktop-toc a[href="#exam/A"][aria-current=page]').wait_for()
    assert not page.locator("[data-eb-card-toggle]").count()
    assert cards.count() > 0
    assert cards.locator(".eb-lesson-body:visible").count() == cards.count()

    page.goto(TS)
    first.locator("[data-eb-card-toggle]").click()
    state("T4.12.4")
    selector = ".eb-collapse-bar *, .eb-lesson-top *"
    for mode in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            exam_theme(page, mode, accent)
            for width in (1440, 1024, 768, 390, 320):
                layout(page, width, (mode, accent), selector)
                if (mode, accent, width) == ("light", "cinnabar", 390):
                    shot(page, first, "exam_ts_expanded_390", "start")


def check_atlas(page):
    page.set_viewport_size(DESKTOP)
    page.goto((ROOT / "atlas.html").as_uri())
    svg = page.locator("#drawing svg")
    for clause in ("T4.13.4", "T4.13.3"):
        page.click(f'#index button[data-id="{clause}"]')
        assert page.input_value("#jump") == clause
        assert svg.locator("circle.datum").count() == 2
        assert svg.locator("text").count() >= 4
        errors = svg.evaluate("""svg=>{
            const area=svg.getBoundingClientRect();
            const labels=[...svg.querySelectorAll('text')];
            const boxes=labels.map(t=>t.getBoundingClientRect());
            return labels.filter((t,i)=>{
                const a=boxes[i];
                return !a.width || !a.height || a.left<area.left || a.right>area.right ||
                    a.top<area.top || a.bottom>area.bottom || boxes.slice(i+1).some(b=>
                        a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom);
            }).map(t=>t.textContent);
        }""")
        assert not errors, (clause, errors)
        shot(page, svg, "atlas_" + clause.replace(".", "") + "_fixed")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    bundle = HTML.stat().st_size
    diagrams = (ROOT / "frontend/components/exam-diagrams.js").stat().st_size
    assert 0 < bundle < 4_500_000, bundle
    assert 0 < diagrams <= 26_000, diagrams
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport=DESKTOP)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        check_cards(page)
        check_atlas(page)
        assert not errors, errors
        browser.close()
    print(f"collapse_conn98 OK 方程式工坊.html={bundle} exam-diagrams.js={diagrams}")


if __name__ == "__main__":
    main()
