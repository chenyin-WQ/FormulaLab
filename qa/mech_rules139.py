"""Offline mechanical rules coverage, study modes and mastery audit."""
import json
import re
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME
from weldjig89 import CONTRAST

OUT = ROOT / "work/v139_mech_check"
RULES = ROOT / "mech-rules.html"


def files():
    assert 0 < HTML.stat().st_size < 4_500_000
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / RULES.name).read_bytes()
    assert site and RULES.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(RULES.name) == site


def check_rules(page):
    page.goto(RULES.as_uri())
    page.evaluate("document.fonts.ready")
    data = page.evaluate("mechRulesData")
    assert data == json.loads((ROOT / "content/knowledge/mech-rules.json").read_text("utf-8-sig"))
    chapters = [f"{part}{i}" for part, count in (("T", 15), ("M", 7), ("CV", 6))
                for i in range(1, count + 1)]
    assert [chapter["id"] for chapter in data["chapters"]] == chapters
    clauses = {row["id"]: row for row in data["clauses"]}
    assert data["meta"]["total"] == len(data["clauses"]) == len(clauses) == 757
    for i in range(1, 16):
        assert clauses[f"M7.1.{i}"]["text"].strip(), i
    for i in range(1, 4):
        assert clauses[f"T4.23.{i}(p.42)"]["page"] == 42, i
    assert "T12.10.4" in clauses

    def capture(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v139_mech_{name}.png", animations="disabled")

    def mode(label):
        page.locator("#mode-bar button").filter(has_text=label).click()

    def theme(value):
        page.select_option("#theme", value=value)
        expect(page.locator("body")).to_have_class(value)
        issues = page.evaluate(CONTRAST)
        assert not issues, (value, issues[:5])

    search = page.locator("#search")
    groups = page.locator("#results .sec-group")
    marks = groups.locator('.master[aria-pressed="false"]')
    expect(page.locator("body")).to_have_class("")
    expect(groups.first).to_be_visible()
    capture("light_1440")
    mode("精学清单")
    expect(marks).to_have_count(757)
    for query, clause in (("T4.13.4", "T4.13.4"), ("防侵板", "T4.23.1"), ("710cc", "CV1.1.1")):
        search.fill(query)
        expect(groups.locator(f'.clause[data-id="{clause}"]')).to_be_visible()
        assert 0 < marks.count() < 757, query
    search.fill("no-such-clause-139")
    expect(marks).to_have_count(0)
    search.clear()
    expect(marks).to_have_count(757)
    for label, count in (("红线禁止", 142), ("2026修订", 63)):
        page.locator("#filters button").filter(has_text=label).click()
        expect(marks).to_have_count(count)
        badge = ".red" if label == "红线禁止" else ".rev"
        expect(groups.locator(".clause").filter(has=page.locator(badge))).to_have_count(count)
        page.locator("#filters button").filter(has_text="全部").click()
        expect(marks).to_have_count(757)

    search.fill("T4.13.4")
    # M7.1.4 also cites T4.13.4 in its text.
    target = groups.locator('.master[data-id="T4.13.4"]')
    target.click()
    expect(target).to_have_attribute("aria-pressed", "true")
    state = page.evaluate("localStorage.getItem('fl_mech_rules_v1')")
    assert state and "T4.13.4" in state
    page.reload()
    search.fill("T4.13.4")
    expect(target).to_have_attribute("aria-pressed", "true")
    with page.expect_download() as download:
        page.locator("#save").click()
    file = download.value
    assert file.suggested_filename == "MECH-RULES-AUDIT-2026.json"
    audit = json.loads(file.path().read_bytes())
    assert audit["mastered"] == ["T4.13.4"] and audit["total"] == 757
    assert len(audit["chapters"]) == 28 and audit["timestamp"]
    target.click()
    expect(target).to_have_attribute("aria-pressed", "false")

    search.fill("T4.13")
    mode("遮罩抽背")
    mask = page.locator("#results .mask").first
    expect(mask).to_have_attribute("aria-pressed", "false")
    mask.click()
    expect(mask).to_have_attribute("aria-pressed", "true")
    expect(mask).to_have_text(mask.get_attribute("data-answer"))
    quiz = page.locator("#quiz")
    question = quiz.locator(".code").inner_text()
    expect(quiz.locator("#answer")).to_be_hidden()
    reveal = quiz.locator("button").filter(has_text="揭晓答案")
    reveal.click()
    expect(quiz.locator("#answer")).to_be_visible()
    expect(quiz.locator("#answer .verbatim")).to_have_text(clauses[question]["text"])
    quiz.locator("button").filter(has_text="换一条").click()
    expect(quiz.locator(".code")).not_to_have_text(question)
    expect(reveal).to_be_visible()
    expect(quiz.locator("#answer")).to_be_hidden()
    mode("精学清单")
    search.clear()
    expect(marks).to_have_count(757)
    page.locator("#chapters button").filter(has_text=re.compile(r"^T4(?!\d)")).click()
    expect(marks).to_have_count(204)
    mode("红线速查表")
    reference = page.locator("#results .reference .spec").first
    table = reference.locator("h3")
    expect(table).to_be_visible()
    expect(table).to_contain_text("表 2.1")
    expect(reference.locator("tbody tr")).to_have_count(len(data["tables"][0]["rows"]))
    expect(page.locator("#results .quick tr").nth(1)).to_be_visible()
    for value in ("", "blue", "dark blue", "dark"):
        theme(value)
    table.evaluate("el => el.scrollIntoView({block:'center'})")
    page.screenshot(path=OUT / "v139_mech_dark_1440.png", animations="disabled")

    page.set_viewport_size({"width": 390, "height": 844})
    theme("")
    for label in ("红线速查表", "遮罩抽背", "精学清单"):
        mode(label)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), label
    capture("mobile_390")
    page.set_viewport_size({"width": 1440, "height": 960})
    page.goto(HTML.as_uri() + "#exam")
    assert page.locator("header nav a").count() == 7
    expect(page.locator('.eb-cover a[href="mech-rules.html"]')).to_be_visible()
    expect(page.locator('.eb-desktop-toc .eb-toc a[href="mech-rules.html"]')).to_be_visible()
    page.screenshot(path=OUT / "v139_exam_entry_1440.png", animations="disabled")
    page.goto(HTML.as_uri() + "#exam/index")
    expect(page.locator('.eb-mod-banner a[href="mech-rules.html"]')).to_be_visible()
    page.goto(HTML.as_uri() + "#exam/TS")
    expect(page.locator('.eb-mod-banner a[href="mech-rules.html?chap=T4"]')).to_be_visible()
    page.goto(RULES.as_uri() + "?chap=T4")
    expect(page.locator("#results .sec-group .master")).to_have_count(204)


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
        check_rules(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("mech_rules139 OK", RULES.stat().st_size)


if __name__ == "__main__":
    main()
