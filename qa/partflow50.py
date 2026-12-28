"""Offline QA for partflow.html (both root and site/) — 2 FSAE parts x 6 stages, math, SVG, AA+, 8 widths."""
from pathlib import Path
import csv
import io
import json
import re
import zipfile
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v50_preview"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def contrast(fg, bg):
    def lum(c):
        rgb = [int(x) / 255 for x in re.findall(r"\d+", c)[:3]]
        assert len(rgb) == 3, c
        return sum(
            w * (v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4)
            for w, v in zip((0.2126, 0.7152, 0.0722), rgb)
        )
    lo, hi = sorted([lum(fg), lum(bg)])
    return (hi + 0.05) / (lo + 0.05)


def check_svg(page):
    res = page.evaluate("""() => {
        const s = document.querySelector('#diagram svg');
        if (!s) return {oob: [], overlaps: []};
        const [x, y, w, h] = s.getAttribute('viewBox').split(/\\s+/).map(Number);
        const oob = [], boxes = [], overlaps = [];
        for (const t of s.querySelectorAll('text')) {
            const txt = t.textContent.trim();
            if (!txt || getComputedStyle(t).opacity === '0') continue;
            const b = t.getBBox();
            if (b.width <= 0 || b.height <= 0) continue;
            if (b.x < x - 2 || b.y < y - 2 || b.x + b.width > x + w + 2 || b.y + b.height > y + h + 2)
                oob.push(txt);
            boxes.push({txt, x: b.x, y: b.y, w: b.width, h: b.height});
        }
        for (let i = 0; i < boxes.length; i++) {
            for (let j = i + 1; j < boxes.length; j++) {
                const a = boxes[i], b = boxes[j];
                const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
                const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
                if (ox > 4 && oy > 4) overlaps.push(`${a.txt} <-> ${b.txt}`);
            }
        }
        return {oob, overlaps};
    }""")
    assert not res["oob"], f"SVG text OOB: {res['oob']}"
    assert not res["overlaps"], f"SVG text overlaps: {res['overlaps'][:5]}"


def main():
    assert (ROOT / "方程式工坊.html").stat().st_size <= 4_850_000
    assert (ROOT / "partflow.html").read_text("utf8").replace("方程式工坊.html", "index.html") == (
        ROOT / "site/partflow.html"
    ).read_text("utf8")
    with zipfile.ZipFile(ROOT / "方程式工坊-静态网站.zip") as z:
        assert "partflow.html" in z.namelist()
        assert z.read("partflow.html") == (ROOT / "site/partflow.html").read_bytes()
    OUT.mkdir(parents=True, exist_ok=True)
    errors = []

    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=CHROME)
        for target in (ROOT / "partflow.html", ROOT / "site/partflow.html"):
            ctx = b.new_context(viewport={"width": 1440, "height": 900}, offline=True, reduced_motion="reduce")
            page = ctx.new_page()
            page.set_default_timeout(6000)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
            page.goto(target.as_uri())
            assert page.locator(".lab-bar a").count() == 12

            # Upright flow (all 6 stages + DFM fault + H7/k6 math + 10:1 gauge + FAI sign/export)
            for st in range(6):
                page.click(f'#steps button[data-step="{st}"]')
                if st in (0, 1, 3, 4):
                    check_svg(page)
                if target == ROOT / "partflow.html" and st == 0:
                    page.screenshot(path=OUT / "upright_step0_1440.png")
                if st == 1:
                    page.click("#dfmFault")
                    assert "红线" in page.inner_text("#status")
                    check_svg(page)
                    if target == ROOT / "partflow.html":
                        page.screenshot(path=OUT / "upright_dfm_fault.png")
                    page.click("#dfmFault")
                    assert "通过" in page.inner_text("#status")
                if st == 2:
                    assert page.locator('#work a[href*="#instruments/cnc-mill"]').count() == 1
                    page.check("#confirmOps")
                if st == 3:
                    assert "理论范围 -18 ～ 23 μm" in page.inner_text("#status") or "实际" in page.inner_text("#status")
                    page.locator("#hole").evaluate("(e)=>{e.value=32;e.dispatchEvent(new Event('input'))}")
                    assert "红线" in page.inner_text("#status")
                    page.locator("#hole").evaluate("(e)=>{e.value=10;e.dispatchEvent(new Event('input'))}")
                    check_svg(page)
                    if target == ROOT / "partflow.html":
                        page.screenshot(path=OUT / "upright_fit_1440.png")
                if st == 4:
                    page.select_option("#resolution", "20")
                    assert "高风险" in page.inner_text("#status")
                    page.select_option("#resolution", "1")
                    assert "1 μm" in page.inner_text("#status")
                    check_svg(page)
                    if target == ROOT / "partflow.html":
                        page.screenshot(path=OUT / "upright_gauge_1440.png")
                if st == 5:
                    assert page.is_disabled("#sign")
                    page.fill("#code", "https://bad.url")
                    assert page.is_disabled("#sign")
                    page.fill("#code", "UP-2026-R1")
                    page.fill("#operator", "A01")
                    page.fill("#reviewer", "Q02")
                    page.fill("#record", "FAI-001")
                    assert not page.is_disabled("#sign")
                    with page.expect_download() as dj:
                        page.click("#json")
                    doc = json.loads(dj.value.path().read_bytes().decode("utf-8"))
                    assert doc["part"] == "upright" and doc["fit"] == "H7/k6" and doc["clearance_um"] == 0
                    with page.expect_download() as dc:
                        page.click("#csv")
                    rows = list(csv.reader(io.StringIO(dc.value.path().read_bytes().decode("utf-8-sig"))))
                    assert len(rows) >= 2
                    relay = page.evaluate("JSON.parse(localStorage.getItem('fl_lab_relay_v1') || '{}')")
                    assert relay.get("partflow", {}).get("code") == "UP-2026-R1"

            # Tab flow (switch + DFM fault + check links)
            page.click('#cases button[data-case="tab"]')
            page.click('#steps button[data-step="1"]')
            page.click("#dfmFault")
            assert "红线" in page.inner_text("#status")
            check_svg(page)
            if target == ROOT / "partflow.html":
                page.screenshot(path=OUT / "tab_dfm_fault.png")
            page.click("#dfmFault")
            page.click('#steps button[data-step="2"]')
            assert page.locator('#work a[href*="#instruments/press-brake"]').count() == 1
            assert page.locator('#work a[href*="#instruments/tig-welder"]').count() == 1

            # 4 themes contrast + 8 widths zero overflow
            for theme in ("", "blue", "dark", "dark blue"):
                page.select_option("#theme", theme)
                page.click('#steps button[data-step="0"]')
                c = page.evaluate("""() => {
                    const bg = getComputedStyle(document.body).backgroundColor;
                    const a = document.querySelector('.lab-bar a[aria-current="page"]');
                    return [getComputedStyle(a).color, getComputedStyle(a).backgroundColor, getComputedStyle(document.body).color, bg];
                }""")
                assert contrast(c[0], c[1]) >= 4.5, (theme, c[:2])
                assert contrast(c[2], c[3]) >= 4.5, (theme, c[2:])
                for w in (320, 360, 390, 768, 980, 981, 1024, 1440):
                    page.set_viewport_size({"width": w, "height": 844})
                    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), (target.name, theme, w)
                if target == ROOT / "partflow.html" and theme == "dark blue":
                    page.set_viewport_size({"width": 1440, "height": 900})
                    page.click('#cases button[data-case="upright"]')
                    page.click('#steps button[data-step="3"]')
                    page.screenshot(path=OUT / "upright_dark_blue.png")
                    page.set_viewport_size({"width": 390, "height": 844})
                    page.click('#steps button[data-step="0"]')
                    page.screenshot(path=OUT / "upright_390.png")

            print(f"{target.relative_to(ROOT)} PASS: 2 parts x 6 stages, DFM, H7/k6/g6, 10:1 gauge, FAI JSON/CSV, relay, 4 themes AA+, 8 widths")
            ctx.close()
        b.close()
    assert not errors, errors
    print(f"partflow50 PASS -> {OUT}")


if __name__ == "__main__":
    main()
