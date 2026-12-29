"""Offline handbook readability and class-specific rush records."""
import json
import re

from playwright.sync_api import sync_playwright
from exam52 import CHROME, HTML, ROOT, check_svg, layout

OUT = ROOT / "work/v77_check"
BANDS = {"FSCC": "07–80", "FSEC": "E07–E90", "FSAC": "A04–A40"}
EXCLUDED = {"FSCC": ["EV", "AV"], "FSEC": ["CV", "AV"], "FSAC": ["CV"]}


def shot(page, name, selector, width=1440):
    page.set_viewport_size({"width": width, "height": 900})
    page.locator(selector).first.evaluate("e=>e.scrollIntoView({behavior:'instant',block:'start'})")
    page.screenshot(path=OUT / f"v77_{name}.png")


def handbook(page):
    page.goto(HTML.as_uri() + "#exam/TS")
    atlas = page.locator("details.eb-atlas")
    atlas.wait_for()
    links = atlas.locator(".eb-atlas-links a")
    assert links.count() == 19 and not links.first.is_visible()
    for opened in (True, False):
        atlas.locator("summary").click()
        assert atlas.evaluate("e=>e.open") == opened == links.first.is_visible()
    page.click('[data-eb-expand-all="1"]')
    cards = page.locator(".eb-lesson")
    assert cards.count() == 21
    for card in cards.all():
        assert card.locator(".eb-clause-id").inner_text() == card.get_attribute("id")[3:]
        labels = ["必背红线", "工程逻辑", "高频易错"]
        if card.locator(".eb-apply").count():
            labels.append("判断衔接")
        assert card.locator(".eb-label").all_inner_texts() == labels
    layout(page, [".eb-clause-id", ".eb-why", ".eb-label", ".eb-trap", ".eb-label-why",
                  ".eb-label-trap", ".eb-label-apply", ".eb-atlas summary"])
    shot(page, "exam_ts_1440", ".eb-lesson")
    page.evaluate("setTheme('dark')")
    shot(page, "exam_ts_dark", ".eb-lesson")
    page.evaluate("setTheme('light')")
    shot(page, "exam_ts_390", ".eb-lesson", 390)


def win(page, cls, pattern):
    page.click(f'[data-rush-cls="{cls}"] strong')
    assert json.loads(page.evaluate("localStorage['flab2.exam52.cls']")) == cls
    page.reload()
    page.wait_for_selector(f'[data-rush-cls="{cls}"][aria-pressed=true]')
    page.click('[data-rush-mode="fast"]')
    page.click("#rush-start")
    assert BANDS[cls] in page.inner_text(".rush-cls-pill")
    layout(page, [".rush-cls-pill", "#rush-timer", "#rush-submit"])
    if cls == "FSCC":
        shot(page, "rush_arena_1440", ".rush-bar")
    questions = page.evaluate("""rushState.indices.map(i=>{
        const q=examBook.quiz[i];return [examChapterOf(q.card).id,q.correct]
    })""")
    assert len(questions) == 10
    for i, (chapter, answers) in enumerate(questions):
        assert chapter not in EXCLUDED[cls]
        for answer in answers:
            page.check(f'input[name="rush{i}"][value="{answer}"]')
    page.click("#rush-submit")
    plate = page.locator("svg.rush-plate")
    check_svg(plate)
    number = plate.locator("text").nth(1).text_content()
    assert re.fullmatch(pattern, number), number
    record = page.evaluate("storeGet('exam52.records',[])[0]")
    assert (record["carNo"], record["cls"]) == (number, cls)
    note = page.inner_text(".rush-rank-note")
    assert cls in note and "第 1 / 1 局" in note and BANDS[cls] in note
    layout(page, [".rush-rank-note", "#rush-restart"])
    page.click("#rush-restart")
    assert page.locator(".rush-cls-badge").all_inner_texts() == [cls]


def rush(page):
    page.goto(HTML.as_uri() + "#exam/rush")
    page.wait_for_selector("#rush-start")
    assert page.locator(".rush-cls-card").count() == 3
    counts = set()
    for cls, band in BANDS.items():
        card = page.locator(f'[data-rush-cls="{cls}"]')
        assert band in card.inner_text()
        count = page.evaluate("""skip=>examBook.quiz.filter(q=>
            !skip.includes(examChapterOf(q.card).id)).length""", EXCLUDED[cls])
        assert card.locator("small").inner_text().startswith(f"{count} 题")
        counts.add(count)
    assert len(counts) == 3
    layout(page, [".rush-cls-card", ".rush-cls-card[aria-pressed=true]", ".rush-cls-band",
                  ".rush-cls-card small", "#rush-team", "#rush-start"])
    shot(page, "rush_lobby_1440", ".eb-reader")
    shot(page, "rush_390", ".rush-classes", 390)
    win(page, "FSCC", r"(0[7-9]|[1-7]\d|80)")
    win(page, "FSAC", r"A(0[4-9]|[1-3]\d|40)")
    assert page.locator(".rush-bests > div").count() == 3
    assert page.locator(".rush-board-tabs button").count() == 4
    assert page.locator(".eb-reader th").first.inner_text() == "组别"
    for tab in ("FSCC", "FSAC", "FSEC", "ALL"):
        page.click(f'[data-rush-board="{tab}"]')
        badges = page.locator(".rush-cls-badge").all_inner_texts()
        if tab == "FSEC":
            assert not badges and "本组别尚无成绩" in page.inner_text(".eb-reader tbody")
        elif tab == "ALL":
            assert sorted(badges) == ["FSAC", "FSCC"]
        else:
            assert badges == [tab]
    layout(page, [".rush-bests", ".rush-board-tabs [aria-pressed=true]",
                  ".rush-cls-FSCC", ".rush-cls-FSAC"])
    shot(page, "rush_records_1440", ".rush-bests")


if __name__ == "__main__":
    assert HTML.stat().st_size < 4_500_000
    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(offline=True, reduced_motion="reduce",
                                viewport={"width": 1440, "height": 900})
        page.on("pageerror", lambda error: errors.append(str(error)))
        handbook(page)
        rush(page)
        browser.close()
    assert not errors, errors
