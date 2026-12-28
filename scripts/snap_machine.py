"""Fast targeted build + 3D/2D/contrast/mobile verifier for workshop machines.

Usage:
  python scripts/snap_machine.py --ids press-brake surface-grinder --out work/v35_preview --prefix v35
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "方程式工坊.html"
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def contrast(fg, bg):
    def lum(c):
        rgb = [int(x) / 255 for x in re.findall(r"\d+", c)[:3]]
        assert len(rgb) == 3, c
        return sum(w * (v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4)
                   for w, v in zip((0.2126, 0.7152, 0.0722), rgb))
    lo, hi = sorted([lum(fg), lum(bg)])
    return (hi + 0.05) / (lo + 0.05)


def pixel_stats(page):
    return page.evaluate("""() => {
        const c = document.querySelector('.cad3d-canvas');
        const g = document.createElement('canvas');
        g.width = 160; g.height = 90;
        const ctx = g.getContext('2d');
        ctx.drawImage(c, 0, 0, 160, 90);
        const d = ctx.getImageData(0, 0, 160, 90).data;
        const cols = new Set();
        const sig = [];
        let opaque = 0, total = 0;
        let x0 = 160, y0 = 90, x1 = -1, y1 = -1;
        for (let py = 0; py < 90; py++) {
            for (let px = 0; px < 160; px += 4) {
                const i = (py * 160 + px) * 4;
                total++;
                if (d[i+3] > 20) {
                    opaque++;
                    cols.add((d[i]>>4)*256 + (d[i+1]>>4)*16 + (d[i+2]>>4));
                    if (px < x0) x0 = px;
                    if (px > x1) x1 = px;
                    if (py < y0) y0 = py;
                    if (py > y1) y1 = py;
                }
                sig.push(d[i], d[i+1], d[i+2], d[i+3]);
            }
        }
        const bbox = x1 >= 0 ? {x0: x0/160, y0: y0/90, x1: (x1+4)/160, y1: (y1+1)/90} : null;
        return {colors: cols.size, fill: total ? opaque / total : 0, bbox, sig};
    }""")


def make_sheet(out, prefix, mid):
    sheet = Image.new("RGB", (1200, 640), (22, 26, 32))
    draw = ImageDraw.Draw(sheet)
    cells = [
        ("iso", (0, 0), "1. ISO 3D"),
        ("action", (480, 0), "2. ACTION"),
        ("fault", (0, 320), "3. FAULT"),
        ("2d", (480, 320), "4. 2D"),
    ]
    for key, (ox, oy), title in cells:
        img = Image.open(out / f"{prefix}_{mid}_{key}.png").convert("RGB")
        img = img.resize((480, 320), Image.Resampling.LANCZOS)
        sheet.paste(img, (ox, oy))
        draw.rectangle([ox + 8, oy + 8, ox + 104, oy + 28], fill=(16, 20, 26))
        draw.text((ox + 15, oy + 12), title, fill=(240, 244, 248))
    mob = Image.open(out / f"{prefix}_{mid}_mobile.png").convert("RGB")
    mob = mob.resize((224, 485), Image.Resampling.LANCZOS)
    mx, my = 960 + (240 - 224) // 2, (640 - 485) // 2
    sheet.paste(mob, (mx, my))
    draw.rectangle([968, 8, 1086, 28], fill=(16, 20, 26))
    draw.text((975, 12), "5. MOBILE 390px", fill=(240, 244, 248))
    path = out / f"{prefix}_{mid}_sheet.png"
    sheet.save(path)
    return path


def diff_pixels(a, b):
    return sum(1 for i in range(0, len(a), 4)
               if abs(a[i]-b[i]) + abs(a[i+1]-b[i+1]) + abs(a[i+2]-b[i+2]) + abs(a[i+3]-b[i+3]) > 24)


def verify_sheet(page):
    bad = page.evaluate("""() => {
        const s = document.querySelector('.instrument-sheet');
        if (!s) return {oob: ['missing svg'], overlaps: []};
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
                if (ox > 4 && oy > 4) overlaps.push(`${a.txt} <-> ${b.txt} (${Math.round(ox)}x${Math.round(oy)})`);
            }
        }
        return {oob, overlaps};
    }""")
    assert not bad["oob"], f"SVG text outside viewBox: {bad['oob']}"
    assert not bad["overlaps"], f"SVG text overlaps: {bad['overlaps'][:6]}"


def check_themes(page, mid):
    for theme in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            page.evaluate("([t,a])=>{document.documentElement.dataset.theme=t;document.documentElement.dataset.accent=a;}", [theme, accent])
            page.wait_for_timeout(40)
            pairs = page.locator('.instrument-lab :is(text,button,a,small,dt,dd,b,strong,span,p)').evaluate_all("""els=>els.filter(e=>{
                const r=e.getBoundingClientRect(); return r.width>0 && r.height>0 && getComputedStyle(e).opacity!=='0';
            }).map(e=>{
                if(e.matches('text')) return [getComputedStyle(e).fill, getComputedStyle(e.ownerSVGElement).backgroundColor, e.textContent.trim()];
                let bg=e;
                while(bg && getComputedStyle(bg).backgroundColor==='rgba(0, 0, 0, 0)') bg=bg.parentElement;
                return [getComputedStyle(e).color, bg ? getComputedStyle(bg).backgroundColor : 'rgb(255,255,255)', e.textContent.trim()];
            })""")
            fails = [(txt[:20], contrast(fg, bg)) for fg, bg, txt in pairs if contrast(fg, bg) < 4.5]
            assert not fails, f"Contrast fail {mid} {theme}/{accent}: {fails[:5]}"
    page.evaluate("()=>{document.documentElement.dataset.theme='light';document.documentElement.dataset.accent='cinnabar';}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--ids", nargs="+", required=True)
    ap.add_argument("--out", default="work/snap_preview")
    ap.add_argument("--prefix", default="snap")
    ap.add_argument("--no-build", action="store_true")
    args = ap.parse_args()

    if not args.no_build:
        subprocess.run([sys.executable, str(ROOT / "scripts/build.py")], check=True)
    size = HTML.stat().st_size
    print(f"HTML size: {size:,} bytes (limit 4,850,000, headroom {4850000 - size:,})")
    assert size < 4_850_000, f"Bundle too large: {size}"

    out = ROOT / args.out
    out.mkdir(parents=True, exist_ok=True)
    errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=CHROME)
        ctx = browser.new_context(viewport={"width": 1440, "height": 960}, reduced_motion="reduce", offline=True)
        page = ctx.new_page()
        page.set_default_timeout(7000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
        page.goto(HTML.as_uri())

        for mid in args.ids:
            page.set_viewport_size({"width": 1440, "height": 960})
            page.evaluate(f"() => {{ history.replaceState(null,'','#instruments/{mid}'); render(); }}")
            page.wait_for_selector(".cad3d-canvas")
            page.wait_for_timeout(140)
            page.locator(".il-board").evaluate("e=>window.scrollTo({top:e.getBoundingClientRect().top+scrollY-84,behavior:'instant'})")

            mesh_count = page.evaluate("id => buildInstrument3D(id).groups.reduce((s,g)=>s+g.items.length,0)", mid)
            assert mesh_count >= 100, f"{mid}: 3D mesh too simple ({mesh_count} < 100)"
            s0 = pixel_stats(page)
            assert s0["colors"] >= 100, f"{mid}: WebGL2 shading too flat ({s0['colors']} < 100 colors)"
            assert 0.08 <= s0["fill"] <= 0.88, f"{mid}: bad 3D framing fill={s0['fill']:.2f}"
            bb = s0["bbox"]
            assert bb and bb["x0"] < 0.45 and bb["x1"] > 0.55 and bb["y0"] < 0.45 and bb["y1"] > 0.55, f"{mid}: 3D model off-center bbox={bb}"
            page.screenshot(path=out / f"{args.prefix}_{mid}_iso.png")

            page.click('[data-cad-view="front"]')
            page.wait_for_timeout(80)
            s_front = pixel_stats(page)
            front_diff = diff_pixels(s0["sig"], s_front["sig"])
            assert front_diff > 20, f"{mid}: front view nearly identical to iso ({front_diff} px)"
            page.click('[data-cad-view="iso"]')
            page.wait_for_timeout(80)

            # Drag orbit + explode check
            box = page.locator(".cad3d-canvas").bounding_box()
            page.mouse.move(box["x"] + box["width"] * 0.5, box["y"] + box["height"] * 0.5)
            page.mouse.down()
            page.mouse.move(box["x"] + box["width"] * 0.64, box["y"] + box["height"] * 0.44, steps=5)
            page.mouse.up()
            page.wait_for_timeout(80)
            s_drag = pixel_stats(page)
            assert diff_pixels(s0["sig"], s_drag["sig"]) > 15, f"{mid}: drag orbit did not change pixels"

            page.click('[data-cad-view="iso"]')
            page.click('[data-explode]')
            page.wait_for_timeout(100)
            s_exp = pixel_stats(page)
            assert diff_pixels(s0["sig"], s_exp["sig"]) > 15, f"{mid}: explode did not change pixels"
            page.click('[data-explode]')

            # Process animation + fault + verified video card
            page.click('[data-edm-view="process"]')
            page.wait_for_selector(".edm-scrubber")
            tool_meta = page.evaluate("id => instruments.find(t=>t.id===id)", mid)
            assert tool_meta.get("video", {}).get("bv"), f"{mid}: missing verified video"
            card_href = page.get_attribute('.edm-video-card a', 'href')
            assert card_href == tool_meta["video"]["url"], f"{mid}: bad video href {card_href}"

            fault_step = tool_meta["fault"][0]
            action_pct = int(round(tool_meta["previews"][min(4, len(tool_meta["previews"]) - 1)] * 100))
            page.locator(".edm-scrubber").evaluate("(s,v)=>{s.value=v;s.dispatchEvent(new Event('input'))}", action_pct)
            page.wait_for_timeout(100)
            s_act = pixel_stats(page)
            page.screenshot(path=out / f"{args.prefix}_{mid}_action.png")

            fault_pct = int(round(tool_meta["previews"][fault_step] * 100))
            page.locator(".edm-scrubber").evaluate("(s,v)=>{s.value=v;s.dispatchEvent(new Event('input'))}", fault_pct)
            page.wait_for_timeout(90)
            s_ok = pixel_stats(page)
            page.click('[data-edm-fault="1"]')
            page.wait_for_timeout(100)
            s_flt = pixel_stats(page)
            chg = diff_pixels(s_ok["sig"], s_flt["sig"])
            assert chg > 15, f"{mid}: fault toggle did not visibly change 3D canvas ({chg} px)"
            page.screenshot(path=out / f"{args.prefix}_{mid}_fault.png")
            page.click('[data-edm-fault="0"]')

            # Search index check
            page.keyboard.press("Control+k")
            page.fill("#finder input", tool_meta["short"])
            assert page.locator(f'.matches a[href="#instruments/{mid}"]').count() > 0, f"{mid}: missing Ctrl+K match"
            page.keyboard.press("Escape")

            # 2D blueprint check + 4-theme contrast check
            page.click('[data-il-view="2d"]')
            page.click('[data-edm-view="machine"]')
            page.wait_for_timeout(80)
            verify_sheet(page)
            check_themes(page, mid)
            page.screenshot(path=out / f"{args.prefix}_{mid}_2d.png")

            # Mobile 390px overflow + screenshot
            page.set_viewport_size({"width": 390, "height": 844})
            page.click('[data-il-view="3d"]')
            page.click('[data-edm-view="process"]')
            page.locator(".edm-scrubber").evaluate("(s,v)=>{s.value=v;s.dispatchEvent(new Event('input'))}", action_pct)
            page.wait_for_timeout(120)
            ov = page.evaluate("Math.max(document.body.scrollWidth,document.documentElement.scrollWidth)<=innerWidth")
            assert ov, f"{mid}: horizontal overflow at 390px"
            page.screenshot(path=out / f"{args.prefix}_{mid}_mobile.png")
            act_diff = diff_pixels(s0["sig"], s_act["sig"])
            assert act_diff > 25, f"{mid}: process action barely moved vs iso ({act_diff} px)"
            sheet_path = make_sheet(out, args.prefix, mid)
            print(f"OK {mid}: meshes={mesh_count}, colors={s0['colors']}, fill={s0['fill']:.2f}, bbox=({bb['x0']:.2f},{bb['y0']:.2f})-({bb['x1']:.2f},{bb['y1']:.2f}), front_px={front_diff}, fault_px={chg}, act_vs_iso={act_diff}, svg_clean, 4 themes AA+, 390px zero overflow, sheet={sheet_path.name}")

        browser.close()
    assert not errors, f"Console/page errors: {errors}"
    print(f"SNAP PASSED -> {out}")


if __name__ == "__main__":
    main()
