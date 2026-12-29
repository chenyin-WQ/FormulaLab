"""Offline dynamic scoring, penalties, rule highlights and plan export."""
import json
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from exam52 import HTML, ROOT
from testing57 import CHROME
from ux_pack101 import check_contrast

OUT = ROOT / "work/v109_check"
SIM = ROOT / "scoring-sim.html"
RULES = ("D1.1.1", "D5.2.1", "D6.4.1", "D7.2.1", "D8.18.1", "D9.1.1")


def files():
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000, size
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (ROOT / "site" / SIM.name).read_bytes()
    assert site and SIM.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(SIM.name) == site
    return size


def check_sim(page):
    page.goto(SIM.as_uri())
    source = json.loads((ROOT / "content/knowledge/exam-raw.json").read_bytes())
    assert page.evaluate("scoringRawClauses") == {key: source[key] for key in RULES}
    page.evaluate("document.fonts.ready")

    def shot(name):
        page.evaluate("window.scrollTo(0, 0)")
        page.screenshot(path=OUT / f"v109_scoring_{name}.png", full_page=True, animations="disabled")

    def select(group):
        page.select_option("#group", value=group)
        expect(page.locator("#races article")).to_have_count(4)
        expect(page.locator("#races")).to_contain_text("高速循迹" if group == "FSAC" else "耐久测试")
        expect(page.locator("#energy")).to_be_visible(visible=group != "FSAC")

    races = page.locator("#races article")
    accel = races.first
    cones = accel.get_by_role("slider", name="DOO · 撞桶")
    raw = accel.get_by_role("slider", name="本队实测用时")
    endurance = races.last.get_by_role("slider", name="本队实测用时")
    efficiency = page.locator("#energy strong")

    page.select_option("#theme", value="")
    for group, energy in (("FSCC", "燃油"), ("FSEC", "电能")):
        select(group)
        expect(page.locator("#energy h2")).to_contain_text(energy)
        if group == "FSEC":
            shot("ev_1440")
        endurance.fill("1999")
        assert float(efficiency.inner_text().split("/")[0]) > 0
        endurance.fill("2000")
        expect(efficiency).to_have_text("0 / 100")
        expect(page.locator("#energy p").first).to_contain_text("超过 1.333 倍")
        endurance.fill("1650")

    accel.get_by_role("slider", name="Tmin · 最快修正").fill("5")
    raw.fill("5")
    expect(accel.locator("strong")).to_have_text("75 / 75")
    cones.fill("1")
    expect(accel.locator("p").first).to_contain_text("Tyour 7 s（+2 s）")
    expect(accel.locator("strong")).to_have_text("13.71 / 75")
    with page.expect_download() as download:
        page.click("#save")
    plan = json.loads(download.value.path().read_bytes().decode("utf-8-sig"))
    assert plan["season"] == 2026 and plan["inputs"]["group"] == "FSEC"
    assert plan["inputs"]["races"][0]["cones"] == 1 and plan["events"][0]["time"] == 7
    assert abs(plan["total"] - float(page.locator("#total").inner_text())) <= .005
    cones.fill("0")
    for time in ("7.5", "8"):
        raw.fill(time)
        expect(accel.locator("strong")).to_have_text("3.5 / 75")

    select("FSAC")
    page.select_option("#theme", value="dark")
    shot("av_dark")
    endurance.fill("601")
    expect(races.last.locator("strong")).to_have_text("70 / 325")

    toggle = page.locator("main > details > summary")
    toggle.click()
    rules = page.locator("#rules")
    expect(rules).to_be_visible()
    assert rules.locator("h2").all_text_contents() == list(RULES)
    assert rules.locator("p").all_text_contents() == [
        row["text"] for key in RULES for row in source[key]
    ]
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", value=theme)
        check_contrast(page, "#rules", "", theme)

    page.select_option("#theme", value="")
    page.set_viewport_size({"width": 390, "height": 844})
    for group in ("FSCC", "FSAC", "FSEC"):
        select(group)
        assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), group
    toggle.click()
    shot("mobile_390")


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
        page.route("http**://**", lambda route: route.abort())
        check_sim(page)
        browser.close()
    assert not external, external
    assert not errors, errors
    print("scoring_sim109 OK", size)


if __name__ == "__main__":
    main()
