"""Offline role tracks, learning modes, saved progress and export."""
import json
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import url2pathname
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright
from class_diff115 import set_theme
from exam52 import HTML, ROOT
from raw_toggle96 import LAYOUT
from testing57 import CHROME

OUT = ROOT / "work/v116_check"
SITE = ROOT / "site"
TRACKS = ROOT / "role-tracks.html"
ROLES = ("车架结构", "悬架操稳", "燃油动力", "电车三电与无人", "空气动力", "车检与静态运营")


def files():
    for path in (HTML, TRACKS):
        size = path.stat().st_size
        assert 0 < size < 4_500_000, (path, size)
    assert 0 < (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    site = (SITE / TRACKS.name).read_bytes()
    assert TRACKS.read_bytes().replace(HTML.name.encode(), b"index.html") == site
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read(TRACKS.name) == site


def capture(page, name):
    page.evaluate("window.scrollTo(0, 0)")
    page.screenshot(path=OUT / name, full_page=True, animations="disabled")


def select_role(page, name):
    page.locator("#roles button").filter(has_text=name).click()
    expect(page.locator("#role")).to_contain_text(name)


def check_links(page):
    links = page.locator("a[href]").evaluate_all("nodes => nodes.map(a => a.href)")
    for href in links:
        url = urlsplit(href)
        if url.path.lower().endswith(".html"):
            assert url.scheme == "file" and not url.netloc, href
            target = Path(url2pathname(url.path)).resolve()
            assert SITE.resolve() in target.parents and target.is_file(), href
    return page.locator("#steps li:visible").evaluate_all(
        "rows => rows.map(row => row.querySelector('a').getAttribute('href'))")


def check_tracks(page):
    capture(page, "v116_tracks_all_1440.png")
    check_links(page)
    tracks = page.evaluate("roleTracks")
    expect(page.locator("#roles button")).to_have_count(6)
    assert sorted(track["name"] for track in tracks) == sorted(ROLES)
    for track in tracks:
        role, steps = track["name"], track["steps"]
        expected = [step["href"] for step in steps]
        assert len(steps) > 3 and sum(step["minutes"] for step in steps[:3]) == 30, role
        assert [step["tier"] for step in steps] == ["速通"] * 3 + ["进阶"] * (len(steps) - 3)
        select_role(page, role)
        page.locator("#full").click()
        full = check_links(page)
        assert full == expected, (role, full)
        page.locator("#quick").click()
        quick = check_links(page)
        assert quick == expected[:3], (role, quick)
        page.locator("#full").click()
        assert check_links(page) == full, role

    select_role(page, "三电")
    for theme in ("", "blue", "dark", "dark blue"):
        set_theme(page, theme)
        issues = page.evaluate(LAYOUT, "body *")
        assert not issues, (theme, issues)
        if theme == "dark":
            capture(page, "v116_tracks_ev_dark.png")
    set_theme(page, "")


def check_progress(page):
    checks = page.locator('#steps input[type=checkbox]')
    assert checks.count() > 0
    expect(checks.first).not_to_be_checked()
    checks.first.click()
    expect(checks.first).to_be_checked()
    page.reload()
    expect(page.locator("#role")).to_have_text("电车三电与无人")
    expect(page.locator("#full")).to_have_attribute("aria-pressed", "true")
    expect(checks.first).to_be_checked()
    expect(page.locator("#summary")).to_contain_text("已完成 1 /")
    with page.expect_download() as download:
        page.locator("#save").click()
    file = download.value
    assert file.suggested_filename == "ROLE-TRACKS-PROGRESS.json"
    report = json.loads(file.path().read_bytes())
    assert report["role"] == "电车三电与无人" and report["quick"] is False
    assert report["completed"] == {
        role: ["ev-anim.html"] if role == "电车三电与无人" else [] for role in ROLES
    }, report


def main():
    files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors, external = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("request", lambda req: external.append(req.url)
                if not req.url.startswith(("file:", "data:", "blob:")) else None)
        page.route("http**://**", lambda route: route.abort())
        page.goto((SITE / TRACKS.name).as_uri())
        page.evaluate("document.fonts.ready")
        check_tracks(page)
        check_progress(page)
        page.set_viewport_size({"width": 390, "height": 844})
        for role in ROLES:
            select_role(page, role)
            assert page.evaluate("Math.max(document.body.scrollWidth, document.documentElement.scrollWidth) <= innerWidth"), role
        capture(page, "v116_tracks_mobile_390.png")
        browser.close()
    assert not external, external
    assert not errors, errors
    print("role_tracks116 OK", TRACKS.stat().st_size)


if __name__ == "__main__":
    main()
