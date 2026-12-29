"""Offline rule checklist, recall, mastery and verbatim excerpts."""
import json
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME
from ux_pack101 import check_contrast

OUT = ROOT / "work/v107_check"
SHEET = ROOT / "cheat-sheet.html"


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / SHEET.name).read_bytes()
    assert site and SHEET.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(SHEET.name) == site
    return size


def checklist(page):
    page.goto(SHEET.as_uri())
    raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    clauses = page.evaluate("cheatRawClauses")
    assert clauses and all(items and items == raw[key] for key, items in clauses.items())

    def shot(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v107_cheatsheet_{name}.png", animations="disabled")

    def control(pattern):
        return page.locator("button:visible, [role=tab]:visible, summary:visible").filter(
            has_text=re.compile(pattern, re.I)).first

    boxes = page.locator('input[type=checkbox]:visible')
    expect(boxes.first).to_be_visible()
    page.select_option("#theme", value="")
    shot("all_1440")

    def results():
        return boxes.evaluate_all("""nodes => nodes.map(n =>
            n.closest('article,li,tr,[data-id]')?.innerText || n.outerHTML)""")

    initial = results()
    for patterns in (("FSCC|油车", "FSEC|电车", "FSAC|无人车"),
                     ("尺寸|几何", "材料|材质", "流程|程序|工艺", "分值|得分|评分|积分")):
        seen = set()
        for pattern in patterns:
            control(pattern).click()
            rows = results()
            assert rows and rows != initial and tuple(rows) not in seen, pattern
            seen.add(tuple(rows))
        page.reload()
        assert results() == initial

    boxes.first.check()
    page.reload()
    expect(boxes.first).to_be_checked()
    with page.expect_download() as download:
        control("导出|JSON").click()
    report = json.loads(download.value.path().read_bytes().decode("utf-8-sig"))
    assert isinstance(report, (dict, list)) and report
    boxes.first.uncheck()
    page.reload()
    expect(boxes.first).not_to_be_checked()

    control("原文").click()
    expect(page.locator(".hl-must:visible").first).to_be_visible()
    text = page.locator("body").inner_text()
    assert any(item["text"] in text for items in clauses.values() for item in items)
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", value=theme)
        check_contrast(page, "body", "", theme)

    page.reload()
    page.select_option("#theme", value="dark")
    control("FSEC|电车").click()
    mask = control("遮罩|背诵|取消遮罩|退出背诵")
    hidden = page.locator(".masked:visible, .is-masked:visible, [data-masked=true]:visible")
    expect(hidden).to_have_count(0)
    mask.click()
    expect(hidden.first).to_be_visible()
    count = hidden.count()
    shot("ev_mask_dark")
    hidden.first.tap()
    expect(hidden).to_have_count(count - 1)
    mask.click()
    expect(hidden).to_have_count(0)

    page.set_viewport_size({"width": 390, "height": 844})
    page.reload()
    page.select_option("#theme", value="")
    page.evaluate("document.fonts.ready")
    assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth")
    shot("mobile_390")


def main():
    size = files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960}, has_touch=True)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        checklist(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("cheat_sheet107 OK", size)


if __name__ == "__main__":
    main()
