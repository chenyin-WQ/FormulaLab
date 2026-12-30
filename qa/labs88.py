"""v88 offline labs hub acceptance checks."""
import json
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v88_check"
PAYLOAD = "<img src=x onerror=alert(1)>"
GROUPS = {
    "车架结构": "layout handoff partflow composites iad stiffness weldjig atlas template materials frame-order ses-atlas machining-atlas composites-anim ergo-anim weld-anim fatigue-atlas",
    "底盘操稳": "wheel suspension roll aero brake steering tire setup damper weight vehicle-atlas vd-anim aero-anim suspension-anim brake-anim tire-anim lap-sim aero-atlas damper-anim",
    "动力电控": "evpack powertrain electronics autonomous drivetrain workshop thermal intake cooling harness gearbox safety ev-anim cv-anim wiring-anim thermal-anim drivetrain-anim fsac-anim power-atlas ecu-anim dynoecu regen",
    "车检赛场": "testing static scrut scrut-anim tt-atlas cheat-sheet mech-rules scoring-sim static-anim class-diff role-tracks testing-atlas glossary scrut-checklist cost-atlas design-atlas formula-sheet ergo telemetry pitops costbom judge review mastery",
}

CHECK_LAYOUT = r"""() => {
 const errors=[];
 const labels=[...document.querySelectorAll('#chart text')].map(n=>n.getBoundingClientRect());
 if(labels.length!==11)errors.push('missing labels');
 labels.forEach((a,i)=>{
  if(!a.width||!a.height)errors.push('hidden label');
  for(const b of labels.slice(i+1)){
   if(a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom)
    errors.push('overlapping chart labels '+i);
  }
 });
 if(document.documentElement.scrollWidth>innerWidth)errors.push('horizontal overflow');
 const rgb=color=>color.match(/[\d.]+/g).map(Number);
 function luminance(color){
  const [r,g,b]=rgb(color).map(v=>{
   v/=255;
   return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b;
 }
 for(const el of document.querySelectorAll('main *')){
  if(!el.getClientRects().length)continue;
  if(!el.matches('input,select') && ![...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim()))continue;
  const style=getComputedStyle(el);
  const fg=luminance(el.matches('text')?style.fill:style.color);
  let bg=1;
  for(let p=el;p;p=p.parentElement){
   const color=getComputedStyle(p).backgroundColor;
   if(rgb(color)[3]!==0){bg=luminance(color);break}
  }
  const ratio=(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05);
  if(ratio<4.5)errors.push([el.outerHTML.slice(0,90),ratio]);
 }
 return errors;
}"""


def main():
    base = ROOT if (ROOT / "方程式工坊.html").exists() else ROOT / "dist"
    assert 0 < (base / "方程式工坊.html").stat().st_size < 4_500_000
    hub = base / "labs.html"
    data = hub.read_bytes()
    site_data = (base / "site/labs.html").read_bytes()
    assert data and data.replace("方程式工坊.html".encode("utf8"), b"index.html") == site_data
    archive = "方程式工坊-静态网站.zip"
    with ZipFile(base / archive if (base / archive).exists() else ROOT / archive) as z:
        assert any(Path(n).name == "labs.html" and z.read(n) == site_data for n in z.namelist())

    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("dialog", lambda dialog: (errors.append(dialog.message), dialog.dismiss()))
        page.on("request", lambda req: errors.append(req.url) if req.url.startswith(("http:", "https:")) else None)
        page.route("http**://**", lambda route: route.abort())
        page.goto(hub.as_uri())
        cards = page.locator(".lab-card")
        search = page.locator("#search")

        def select(name):
            page.get_by_role("button", name=name, exact=True).click()

        def record(records):
            page.evaluate("""records=>{
              const key='fl_lab_relay_v1';
              localStorage.setItem(key,JSON.stringify(records));
              window.dispatchEvent(new StorageEvent('storage',{key}));
            }""", records)

        def shot(name):
            page.screenshot(path=OUT / f"v88_labs_{name}.png", full_page=True)

        assert cards.count() == 82 and page.locator(".done").count() == 0
        assert page.locator("#chart svg").get_attribute("viewBox") == "0 0 860 220"
        record({"all": {"code": PAYLOAD}, "hard": {"code": "S-88"}, "wheel": [],
                "layout": {}, "review": {"code": "ignored"}, "mastery": {"code": "ignored"}})
        assert page.locator("#count").inner_text() == "已记录 2 / 39 项"
        assert page.locator("a[href='handoff.html'] code").text_content() == PAYLOAD
        assert page.locator("img").count() == 0
        shot("1440")
        for name, ids in GROUPS.items():
            select(name)
            assert cards.evaluate_all("nodes=>nodes.map(n=>n.getAttribute('href'))") == [
                f"{key}.html" for key in ids.split()]
        select("全部")
        for query, targets in [("焊装", ["weldjig"]), ("SUSPENSION.HTML", ["suspension"]),
                               ("阿克曼", ["steering", "vd-anim"])]:
            search.fill(query)
            assert cards.evaluate_all("nodes=>nodes.map(n=>n.getAttribute('href'))") == [
                f"{key}.html" for key in targets]
        search.fill(PAYLOAD)
        assert cards.count() == 0 and page.locator("img").count() == 0
        search.fill("")
        select("底盘操稳")
        select("仅看已完成")
        assert cards.count() == 1 and cards.get_attribute("href") == "suspension.html"
        shot("filter")
        with page.expect_download() as download:
            page.locator("#export").click()
        file = download.value
        assert file.suggested_filename == "FORMULA-LAB-ALL-LABS-BUNDLE.json"
        bundle = json.loads(file.path().read_bytes())
        assert (bundle["completed"], bundle["total"], len(bundle["items"])) == (2, 39, 82)
        assert bundle["items"][1]["report"]["code"] == PAYLOAD
        assert [d["total"] for d in bundle["domains"]] == [7, 10, 14, 8]
        select("全部")
        for theme in ("", "blue", "dark", "dark blue"):
            page.select_option("#theme", value=theme)
            for width in (1440, 1280, 1024, 768, 560, 414, 390, 320):
                page.set_viewport_size({"width": width, "height": 960})
                issues = page.evaluate(CHECK_LAYOUT)
                assert not issues, (theme, width, issues)
                if theme == "dark blue" and width in (1440, 390):
                    shot("dark_blue" if width == 1440 else "390")
        keys = [item["relayKey"] for item in bundle["items"] if item["relayKey"]]
        assert len(set(keys)) == 39
        record({key: {"code": "OK"} for key in keys})
        assert page.locator(".percent").text_content() == "100%"
        assert not page.evaluate(CHECK_LAYOUT)
        browser.close()
    assert not errors, errors


if __name__ == "__main__":
    main()