"""Rule highlights, raw-text search, quiz excerpts and atlas backlinks."""
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from raw_toggle96 import LAYOUT
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v101_check"
HTML = ROOT / "方程式工坊.html"
CARD = '[id="eb-T4.20.1"]'


def check_files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        for name in ("atlas.html", "vehicle-atlas.html"):
            root_bytes = (ROOT / name).read_bytes()
            site_bytes = (ROOT / "site" / name).read_bytes()
            assert root_bytes and root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes, name
            entries = [entry for entry in archive.infolist() if Path(entry.filename).name == name]
            assert entries and all(archive.read(entry) == site_bytes for entry in entries), name
    return size


def check_contrast(page, panel, prefix, theme):
    page.evaluate("""async () => {
        await document.fonts.ready;
        document.documentElement.getBoundingClientRect();
        await Promise.all(document.getAnimations().filter(anim => anim instanceof CSSTransition)
            .map(anim => anim.finished.catch(() => {})));
    }""")
    for kind in ("must", "num"):
        selector = f"{panel} .{prefix}hl-{kind}"
        marks = page.locator(selector)
        assert marks.first.is_visible() and marks.first.inner_text().strip(), (theme, selector)
        errors = page.evaluate(LAYOUT, selector)
        assert not errors, (theme, selector, errors)


def capture(page, target, name):
    target.evaluate("el => el.scrollIntoView({block:'center', behavior:'instant'})")
    page.screenshot(path=OUT / name)


def check_exam(page):
    page.goto(HTML.as_uri() + "#exam/TS/T4.20.1")
    page.locator(f"{CARD} .eb-raw-toggle").click()
    panel = f"{CARD} .eb-raw-panel"
    page.locator(panel).wait_for()
    assert "必须" in page.locator(f"{panel} .eb-hl-must").all_text_contents()
    numbers = page.locator(f"{panel} .eb-hl-num").all_text_contents()
    assert {"50 mm", "25 mm"}.issubset(numbers), numbers
    for theme in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            page.evaluate("([mode, accent]) => {setTheme(mode); setAccent(accent)}", [theme, accent])
            check_contrast(page, panel, "eb-", (theme, accent))
            if accent == "cinnabar":
                capture(page, page.locator(f"{panel} .eb-hl-num").first, f"v101_exam_highlight_{theme}.png")

    page.evaluate("() => {setTheme('light'); setAccent('cinnabar')}")
    page.goto(HTML.as_uri() + "#exam/search")
    page.locator("#eb-results").wait_for(state="attached")
    search = page.locator("#eb-search")
    for term, code in (("内窥镜", "T2.5.1"), ("热传导", "T5.3.1")):
        search.fill(term)
        search.press("Enter")
        result = page.locator(f'#eb-results .eb-searchresult:has(a[href$="/{code}"])')
        snippet = result.locator(".eb-search-raw")
        snippet.wait_for()
        assert code in result.inner_text(), code
        assert "命中原文" in snippet.inner_text() and term in snippet.inner_text(), term
        if term == "内窥镜":
            capture(page, snippet, "v101_exam_raw_search_1440.png")

    page.goto(HTML.as_uri() + "#exam/quiz")
    question = page.locator("#eb-q0")
    question.locator('input[name="eb-q0"]').first.check()
    question.locator('[data-eb-check="0"]').click()
    button = question.locator(".eb-qraw-btn")
    raw = question.locator(".eb-qraw-panel")
    button.wait_for()
    assert button.get_attribute("aria-expanded") == "false" and not raw.is_visible()
    button.click()
    raw.wait_for()
    assert button.get_attribute("aria-expanded") == "true"
    raw.locator(".eb-raw-clause :is(.eb-hl-must,.eb-hl-num)").first.wait_for()
    expected = page.evaluate("examRawClauses[examBook.quiz[0].card].map(item => item.text)")
    assert raw.locator(".eb-raw-clause .eb-raw-text").all_text_contents() == expected
    capture(page, button, "v101_quiz_inline_raw_1440.png")
    button.click()
    raw.wait_for(state="hidden")
    assert button.get_attribute("aria-expanded") == "false"


def check_atlas(page, name, chapter, code):
    page.goto((ROOT / name).as_uri())
    page.locator(f'#index button[data-id="{code}"]').click()
    link = page.locator("#card-link")
    link.wait_for()
    href = link.get_attribute("href")
    assert HTML.name in href and href.endswith(f"#exam/{chapter}/{code}"), href
    page.locator("#raw-toggle").click()
    page.locator("#raw-box").wait_for()
    mobile = name == "vehicle-atlas.html"
    for width in ((1440, 390) if mobile else (1440,)):
        page.set_viewport_size({"width": width, "height": 844 if width == 390 else 1000})
        for theme in ("", "blue", "dark", "dark blue"):
            page.select_option("#theme", value=theme)
            check_contrast(page, "#raw-box", "", (name, width, theme))
            if width == 390:
                assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), theme
                if not theme:
                    capture(page, page.locator("#raw-toggle"), "v101_vatlas_highlight_390.png")
            elif not mobile and not theme:
                capture(page, link, "v101_atlas_highlight_link_1440.png")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    size = check_files()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 1000})
        page.on("pageerror", lambda error: errors.append(str(error)))
        check_exam(page)
        check_atlas(page, "atlas.html", "TS", "T4.20.1")
        check_atlas(page, "vehicle-atlas.html", "TL", "T2.1.1")
        browser.close()
    assert not errors, errors
    print(f"ux_pack101 OK bundle={size}")


if __name__ == "__main__":
    main()
