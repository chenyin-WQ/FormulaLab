"""Offline glossary packaging, bilingual lookup, self-test and export."""
import json
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v126_check"
GLOSSARY = ROOT / "glossary.html"
QUERIES = ("TSAL", "下压力", "Ackermann")


def files():
    for path in (HTML, GLOSSARY):
        size = path.stat().st_size
        assert 0 < size < 4_500_000, (path, size)
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / GLOSSARY.name).read_bytes()
    assert site and GLOSSARY.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(GLOSSARY.name) == site


def check_glossary(page):
    page.goto(GLOSSARY.as_uri())
    page.evaluate("document.fonts.ready")
    cards = page.locator("article:visible, tbody tr:visible")
    search = page.locator("#search")

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v126_glossary_{name}.png", animations="disabled")

    def layout(theme):
        page.select_option("#theme", value=theme)
        expect(page.locator("body")).to_have_class(theme)
        issues = page.evaluate(LAYOUT, "body *")
        assert not issues, (theme, issues[:5])

    entries = cards.all_inner_texts()
    total = len(entries)
    terms = cards.evaluate_all("""cards => cards.map(card =>
        (card.querySelector('.term, .abbr, h2, h3, th, td') || card).innerText.trim()
    )""")
    keys = {re.sub(r"^\d+\s*[/·.]\s*", "", term).casefold() for term in terms}
    assert total >= 84 and "" not in keys and len(keys) == total, (total, len(keys))
    for theme in ("", "blue", "dark blue", "dark"):
        layout(theme)
        if not theme:
            capture("all_1440")

    page.get_by_role("button", name=re.compile(r"三电|EV|电车|电动|高压")).first.click()
    ev = cards.all_inner_texts()
    assert 0 < len(ev) < total and any("TSAL" in text for text in ev), ev
    assert not any("Ackermann" in text for text in ev)
    capture("ev_dark")
    page.get_by_role("button", name=re.compile("^全部")).first.click()
    expect(cards).to_have_count(total)
    layout("")

    for query in QUERIES:
        search.fill(query)
        results = cards.all_inner_texts()
        assert 0 < len(results) < total, (query, len(results))
        assert any(query.casefold() in text.casefold() for text in results), query
    search.fill("no-such-term-126")
    expect(cards).to_have_count(0)
    search.clear()
    expect(cards).to_have_count(total)

    quiz = page.locator("#quiz, #mask, #toggleQuiz, #selfTest").first

    def visible_answer():
        return cards.first.evaluate("""card => {
            function read(node) {
                if (node.nodeType === 3) return node.textContent.trim();
                if (node.nodeType !== 1 || node.matches('button, label')) return '';
                const s = getComputedStyle(node);
                if (s.display === 'none' || s.visibility === 'hidden' ||
                    s.opacity === '0' || s.filter.includes('blur(')) return '';
                return [...node.childNodes].map(read).join('');
            }
            return read(card);
        }""")

    before = visible_answer()
    quiz.click()
    masked = visible_answer()
    assert len(masked) < len(before), (before, masked)
    quiz.click()
    assert visible_answer() == before

    with page.expect_download() as download:
        page.locator("#export, #save").first.click()
    file = download.value
    assert file.suggested_filename.lower().endswith(".json")
    data = json.loads(file.path().read_bytes())
    rows = data if isinstance(data, list) else next(
        value for value in data.values() if isinstance(value, list) and len(value) == total)
    records = {json.dumps(row, sort_keys=True, ensure_ascii=False) for row in rows}
    assert len(rows) == len(records) == total
    for query in QUERIES:
        assert any(query.casefold() in row.casefold() for row in records), query

    page.set_viewport_size({"width": 390, "height": 844})
    layout("")
    assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth")
    capture("mobile_390")
    return total


def main():
    files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960}, reduced_motion="reduce")
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        total = check_glossary(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("glossary126 OK", total, GLOSSARY.stat().st_size)


if __name__ == "__main__":
    main()
