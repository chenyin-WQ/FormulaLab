"""Formula Lab v7 curator:
Job A: Verify live HTTP-200 status & titles for curated FSAE / motorsport engineering websites.
Job B: Scrape clean landscape real photo candidates for 8 new visual slots & build v7_sheet.jpg.
"""
import html
import io
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(r"D:\gpt工作区\科普视频\FormulaLab")
AUDIT_DIR = ROOT / "scripts/resource-curator"
AUDIT_DIR.mkdir(parents=True, exist_ok=True)
CAND_DIR = ROOT / "work/v7_media_candidates"
RAW_DIR = CAND_DIR / "raw"
RAW_DIR.mkdir(parents=True, exist_ok=True)

HDR = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept-Language": "en-US,en;q=0.9,zh-CN;q=0.8",
}

SITE_CANDIDATES = [
    # 1. 赛事官网与规则
    ("site-01", "赛事官网与规则", "https://www.formulastudent.cn/"),
    ("site-02", "赛事官网与规则", "https://www.formulastudent.de/"),
    ("site-03", "赛事官网与规则", "https://www.formulastudent.de/academy/"),
    ("site-04", "赛事官网与规则", "https://www.fsaeonline.com/"),
    ("site-05", "赛事官网与规则", "https://www.sae-china.org/"),
    # 2. 工程百科与翼型材料库
    ("site-06", "工程百科与翼型材料库", "http://airfoiltools.com/"),
    ("site-07", "工程百科与翼型材料库", "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/"),
    ("site-08", "工程百科与翼型材料库", "https://www.engineeringtoolbox.com/"),
    ("site-09", "工程百科与翼型材料库", "https://www.azom.com/"),
    ("site-10", "工程百科与翼型材料库", "https://www.hubs.com/guides/cnc-machining/"),
    ("site-11", "工程百科与翼型材料库", "https://www.noramark.com/resources/charts/preferred-fits-chart/"),
    # 3. 开源仿真与车队代码
    ("site-12", "开源仿真与车队代码", "https://github.com/BITFSAE/.github"),
    ("site-13", "开源仿真与车队代码", "https://fsae.mit.edu/"),
    ("site-14", "开源仿真与车队代码", "https://fs-driverless.github.io/Formula-Student-Driverless-Simulator/"),
    ("site-15", "开源仿真与车队代码", "https://www.openfoam.com/"),
    ("site-16", "开源仿真与车队代码", "https://www.freecad.org/"),
    ("site-17", "开源仿真与车队代码", "https://openvsp.org/"),
    ("site-18", "开源仿真与车队代码", "https://github.com/topics/formula-student"),
    # 4. 免费 CAD·CAE·PCB 栈
    ("site-19", "免费 CAD·CAE·PCB 栈", "https://www.ansys.com/academic/students"),
    ("site-20", "免费 CAD·CAE·PCB 栈", "https://www.simscale.com/"),
    ("site-21", "免费 CAD·CAE·PCB 栈", "https://www.kicad.org/"),
    ("site-22", "免费 CAD·CAE·PCB 栈", "https://www.mathworks.com/academia/student-competitions/formula-student.html"),
    ("site-23", "免费 CAD·CAE·PCB 栈", "https://www.onshape.com/en/education/"),
    # 5. 数采·轴承·测试工具
    ("site-24", "数采·轴承·测试工具", "https://www.aim-sportline.com/"),
    ("site-25", "数采·轴承·测试工具", "https://www.nsk.com/tools-resources/abc-bearings/fits-and-internal-clearance/"),
    ("site-26", "数采·轴承·测试工具", "https://www.keyence.com/products/3d-measure/cmm/"),
    ("site-27", "数采·轴承·测试工具", "https://maker-hub.georgefox.edu/wiki/Lathe"),
]

BAD_DOMAINS = (
    "shutterstock", "gettyimages", "alamy", "istockphoto", "dreamstime", "123rf",
    "vecteezy", "depositphotos", "bigstock", "stock.adobe", "watermark",
    "vectorstock", "canstock", "freepik", "agefotostock", "pond5", "dissolve",
    "plus.unsplash", "media.istockphoto", "static.vecteezy", "pinimg.com",
    "facebook.com", "fbsbx.com", "instagram.com", "cdninstagram", "tiktokcdn",
    "aliexpress", "alibaba", "ebayimg", "amazon.com", "taobao", "alicdn",
    "made-in-china", "dhgate", "etsy", "redbubble", "zazzle", "teespring",
)

PHOTO_SLOTS = {
    "route-1": ("Formula Student students building race car workshop", "formulastudent,workshop"),
    "route-2": ("Formula Student chassis suspension mechanical assembly wrench", "fsae,suspension"),
    "route-3": ("Formula Student design judging aerodynamics engineering team", "formulastudent,judging"),
    "cover-resources": ("Formula Student paddock grid race cars lined up competition", "formulastudent,paddock"),
    "insp-tilt": ("Formula Student tilt table test 60 degrees", "formulastudent,tilt"),
    "insp-brake": ("Formula Student brake test track lockup cones", "formulastudent,brake"),
    "insp-egress": ("Formula Student driver cockpit egress helmet test", "formulastudent,egress"),
    "insp-scrut": ("Formula Student technical inspection scrutineering", "formulastudent,inspection"),
}


def fetch_url(url: str, timeout: int = 12, max_bytes: int = 12_000_000) -> tuple[int, str, bytes]:
    req = urllib.request.Request(url, headers=HDR)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read(max_bytes)
        return r.status, r.geturl(), data


def audit_sites() -> list[dict]:
    print("=== JOB A: Auditing Curated Websites ===")
    results = []
    for sid, cat, url in SITE_CANDIDATES:
        try:
            code, final_url, body = fetch_url(url, timeout=12, max_bytes=250_000)
            text = body.decode("utf-8", errors="ignore")
            m = re.search(r"<title[^>]*>(.*?)</title>", text, re.I | re.S)
            title = html.unescape(re.sub(r"\s+", " ", m.group(1)).strip())[:100] if m else ""
            rec = {
                "id": sid,
                "category": cat,
                "requestedUrl": url,
                "url": final_url,
                "domain": urllib.parse.urlparse(final_url).netloc,
                "http": code,
                "title": title,
                "verifiedDate": "2026-12-26",
            }
            print(f"  OK  {code} {sid} {rec['domain']:36s} {title[:40]}")
        except Exception as exc:
            rec = {
                "id": sid,
                "category": cat,
                "requestedUrl": url,
                "url": url,
                "domain": urllib.parse.urlparse(url).netloc,
                "http": 0,
                "title": "",
                "error": str(exc)[:120],
                "verifiedDate": "2026-12-26",
            }
            print(f"  ERR --- {sid} {rec['domain']:36s} {rec['error'][:45]}")
        results.append(rec)
    out = AUDIT_DIR / "sites_audit.json"
    out.write_text(json.dumps(results, ensure_ascii=False, indent=2), "utf-8")
    ok_count = sum(1 for r in results if r["http"] == 200)
    print(f"Saved {out}: {ok_count}/{len(results)} HTTP 200\n")
    return results


def bing_candidates(query: str) -> list[dict]:
    url = "https://www.bing.com/images/search?" + urllib.parse.urlencode({
        "q": query,
        "qft": "+filterui:aspect-wide+filterui:imagesize-large+filterui:photo-photo",
        "form": "HDRSC2",
    })
    try:
        _, _, body = fetch_url(url, 15)
        raw_html = body.decode("utf-8", errors="ignore")
    except Exception as exc:
        print(f"  bing err ({query}): {exc}")
        return []
    out, seen = [], set()
    for m in re.findall(r'm="(\{[^"]+\})"', raw_html):
        try:
            obj = json.loads(html.unescape(m))
        except Exception:
            continue
        murl = obj.get("murl", "")
        if not murl.startswith(("http://", "https://")) or murl in seen:
            continue
        if any(bd in murl.lower() for bd in BAD_DOMAINS):
            continue
        if any(ext in murl.lower() for ext in (".svg", ".gif", ".ico", ".bmp")):
            continue
        seen.add(murl)
        out.append({
            "imgUrl": murl,
            "pageUrl": obj.get("purl", murl),
            "title": obj.get("t", "")[:80],
            "host": urllib.parse.urlparse(murl).netloc.lower(),
            "via": "bing",
        })
    return out


def flickr_candidates(tags: str) -> list[dict]:
    url = f"https://www.flickr.com/services/feeds/photos_public.gne?format=json&nojsoncallback=1&tags={urllib.parse.quote(tags)}"
    try:
        _, _, body = fetch_url(url, 12)
        data = json.loads(body.decode("utf-8", errors="ignore"))
    except Exception:
        return []
    out = []
    for item in data.get("items", []):
        murl = item.get("media", {}).get("m", "")
        if not murl:
            continue
        out.append({
            "imgUrl": murl.replace("_m.", "_b."),
            "pageUrl": item.get("link", murl),
            "title": item.get("title", "")[:80],
            "host": "live.staticflickr.com",
            "via": "flickr",
        })
    return out


def try_download(slot: str, cand: dict, idx: int) -> dict | None:
    try:
        _, _, blob = fetch_url(cand["imgUrl"], 12)
        if len(blob) < 18000 or len(blob) > 12_000_000:
            return None
        im = Image.open(io.BytesIO(blob))
        im.load()
        if (im.format or "").upper() not in ("JPEG", "PNG", "WEBP"):
            return None
        w, h = im.size
        if w < 720 or h < 400:
            return None
        ratio = w / max(1, h)
        if not (1.28 <= ratio <= 2.15):
            return None
        out_path = RAW_DIR / f"{slot}_{idx}.jpg"
        im.convert("RGB").save(out_path, "JPEG", quality=90)
        return {
            "slot": slot,
            "idx": idx,
            "file": str(out_path),
            "width": w,
            "height": h,
            "ratio": round(ratio, 2),
            "bytes": len(blob),
            "host": cand["host"],
            "via": cand["via"],
            "title": cand["title"],
            "imgUrl": cand["imgUrl"],
            "pageUrl": cand["pageUrl"],
        }
    except Exception:
        return None


def scrape_photos():
    print("=== JOB B: Scraping 8 Real Photo Slots ===")
    meta, flat = {}, []
    for slot, (bq, fq) in PHOTO_SLOTS.items():
        print(f"[{slot}]")
        picked, tried = [], 0
        for c in bing_candidates(bq):
            if len(picked) >= 3 or tried >= 16:
                break
            tried += 1
            res = try_download(slot, c, len(picked) + 1)
            if res:
                picked.append(res)
                print(f"  OK #{res['idx']} {res['width']}x{res['height']} {res['host']} {res['title'][:36]}")
        if len(picked) < 2:
            for c in flickr_candidates(fq):
                if len(picked) >= 3 or tried >= 22:
                    break
                tried += 1
                res = try_download(slot, c, len(picked) + 1)
                if res:
                    picked.append(res)
                    print(f"  OK(flickr) #{res['idx']} {res['width']}x{res['height']} {res['title'][:36]}")
        meta[slot] = picked
        flat.extend(picked)
        time.sleep(0.25)

    (CAND_DIR / "v7_meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), "utf-8")
    if flat:
        tw, th, cols = 460, 259, 3
        rows = (len(flat) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * tw, rows * (th + 28)), (18, 20, 24))
        dr = ImageDraw.Draw(sheet)
        for i, it in enumerate(flat):
            im = Image.open(it["file"]).convert("RGB")
            im.thumbnail((tw - 10, th - 8))
            x = (i % cols) * tw + 5
            y = (i // cols) * (th + 28) + 24
            sheet.paste(im, (x, y))
            dr.text((x + 2, y - 18), f"{it['slot']}_{it['idx']} ({it['width']}x{it['height']}) {it['host'][:28]}", fill=(255, 220, 120))
        sp = CAND_DIR / "v7_sheet.jpg"
        sheet.save(sp, "JPEG", quality=88)
        print(f"Saved sheet: {sp} ({len(flat)} items)")
    print("PHOTO SUMMARY:", {k: len(v) for k, v in meta.items()})


def main():
    audit_sites()
    scrape_photos()


if __name__ == "__main__":
    main()
