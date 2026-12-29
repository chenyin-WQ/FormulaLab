"""Acceptance checks for the built, offline chassis atlas."""
import json
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v94_check"
RULES = set("""
T4.1.1 T4.10.5 T4.11.1 T4.12.4 T4.13.3 T4.4.1 T4.5.1 T4.5.3 T4.7.1
T4.31.1 T4.20.1 T4.22.1 T4.24.1 T4.28.1 T4.27.2 T4.15.2 T5.3.1
T5.1.1 T6.1.2 T6.4.1 T6.7.1
""".split())
GROUPS = {
    "防滚主前环": "T4.11.1", "前隔板与缓冲": "T4.20.1", "侧防撞与附加": "T4.27.2",
    "座舱与检测板": "T5.1.1", "安全带与头枕": "T6.4.1", "管材与SES": "T4.7.1",
}
WIDTHS = (1440, 1280, 1024, 768, 560, 414, 390, 320)

# Exercise the same change handler as the mobile selector at every viewport.
LAYOUT = r"""checkContrast => {
 const errors=[], menu=document.querySelector('#jump'), saved=menu.value;
 const rgb=color=>color.match(/[\d.]+/g).map(Number);
 function luminance(color){
  const [r,g,b]=rgb(color).map(v=>{
   v/=255;
   return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b;
 }
 function contrast(root){
  for(const el of document.querySelectorAll(root)){
   if(!el.getClientRects().length)continue;
   if(!el.matches('input,select')&&!Array.from(el.childNodes).some(n=>n.nodeType===3&&n.textContent.trim()))continue;
   const style=getComputedStyle(el), label=el.matches('text');
   const fg=luminance(label?style.fill:style.color);
   let bg;
   if(label)bg=luminance(style.stroke);
   else for(let parent=el;parent;parent=parent.parentElement){
    const color=getComputedStyle(parent).backgroundColor;
    if(rgb(color)[3]!==0){bg=luminance(color);break}
   }
   const ratio=(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05);
   if(!(ratio>=4.5))errors.push([menu.value,'contrast',el.outerHTML.slice(0,90),ratio]);
  }
 }
 function choose(id){
  menu.value=id;
  menu.dispatchEvent(new Event('change'));
 }
 if(checkContrast)contrast('main *');
 for(const option of menu.options){
  const id=option.value;
  choose(id);
  const svg=document.querySelector('#drawing svg');
  const area=svg.getBoundingClientRect();
  if(!area.width||!area.height||svg.querySelectorAll('circle.datum').length!==2||
     !svg.querySelector('.fault path[stroke-dasharray="12 7"]'))errors.push([id,'incomplete drawing']);
  const labels=[...svg.querySelectorAll('text')].map(n=>n.getBoundingClientRect());
  if(labels.length<4)errors.push([id,'missing labels']);
  labels.forEach((a,i)=>{
   if(!a.width||!a.height||a.left<area.left||a.top<area.top||a.right>area.right||a.bottom>area.bottom)
    errors.push([id,'clipped label',i]);
   for(const b of labels.slice(i+1)){
    if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom)errors.push([id,'overlap',i]);
   }
  });
  if(document.documentElement.scrollWidth>innerWidth||area.right>innerWidth)
   errors.push([id,'horizontal overflow']);
  if(checkContrast)contrast('#sheet *');
 }
 choose(saved);
 return errors;
}"""


def check_files():
    base = ROOT if (ROOT / "方程式工坊.html").exists() else ROOT / "dist"
    assert 0 < (base / "方程式工坊.html").stat().st_size < 4_500_000
    atlas = base / "atlas.html"
    root_bytes = atlas.read_bytes()
    site_bytes = (base / "site/atlas.html").read_bytes()
    assert root_bytes and root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    archive = "方程式工坊-静态网站.zip"
    with ZipFile(base / archive if (base / archive).exists() else ROOT / archive) as z:
        entries = [name for name in z.namelist() if Path(name).name == "atlas.html"]
        assert entries and all(z.read(name) == site_bytes for name in entries)
    return atlas


def main():
    atlas = check_files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("dialog", lambda dialog: (errors.append(dialog.message), dialog.dismiss()))
        page.on("request", lambda req: errors.append(req.url)
                if req.url.startswith(("http:", "https:", "ws:", "wss:")) else None)
        page.route("http**://**", lambda route: route.abort())
        page.goto(atlas.as_uri())
        cards = page.locator("#index button")
        search = page.locator("#search")
        field = page.locator("#value")
        result = page.locator("#result")
        mode = page.locator("#mode")

        def shot(name):
            page.screenshot(path=OUT / f"v94_atlas_{name}.png", full_page=True)

        def filter_by(name):
            page.locator("#filters").get_by_role("button", name=name, exact=True).click()

        def ids():
            return cards.evaluate_all("nodes=>nodes.map(n=>n.dataset.id)")

        def select(code):
            page.locator(f'#index button[data-id="{code}"]').click()
            assert page.locator("#code").text_content().startswith(code + " ")

        def measure(value, expected, margin=None):
            field.fill(str(value))
            message = result.inner_text()
            assert message.startswith(expected), (value, message)
            if margin is not None:
                assert f"余量 {margin} " in message, message

        all_ids = ids()
        assert len(all_ids) == len(set(all_ids)) >= 24
        assert set(cards.evaluate_all("nodes=>nodes.map(n=>n.dataset.rule)")) == RULES
        assert {"T4.7.1", "T4.15.2", "T4.21.2", "T4.10.5b", "T4.11.2", "T4.4.1b"} <= set(all_ids)
        shot("1440")
        select("T4.20.1")
        measure(45, "通过", "+5")
        shot("t4201")
        fault = page.locator("#drawing .fault")
        assert not fault.is_visible() and not page.locator("#warning").is_visible()
        mode.click()
        assert fault.is_visible() and page.locator("#warning").is_visible()
        assert page.locator("#drawing .datum").count() == 2
        measure(51, "红线", "-1")
        shot("wrong_mode")
        mode.click()
        assert not fault.is_visible()
        measure(50, "通过", "0")
        measure(-1, "输入无效")
        measure("", "未测")
        measure(45, "通过", "+5")
        select("T4.1.1")
        measure(25, "红线", "0")
        measure(24.9, "通过", "+0.1")
        select("T4.21.2")
        measure(100, "通过", "0")
        measure(101, "红线", "-1")
        assert "三角补强" in result.inner_text()
        select("T6.4.1b")
        measure(-20, "通过", "0")
        measure(10.1, "红线", "-0.1")
        select("T4.27.2")
        for value, status in [(289, "红线"), (290, "通过"), (345, "通过"), (346, "红线")]:
            measure(value, status)
        seen = set()
        for name, example in GROUPS.items():
            filter_by(name)
            subset = set(ids())
            assert example in subset and not seen.intersection(subset)
            seen.update(subset)
        assert seen == set(all_ids)
        filter_by("全部")
        for query, target in [("t4.10.5B", "T4.10.5b"), ("铝管", "T4.7.1"), ("腿部折线", "T4.10.6")]:
            search.fill(query)
            assert target in ids() and cards.count() < len(all_ids)
        search.fill("<img src=x onerror=alert(1)>")
        assert not cards.count() and not page.locator("img").count()
        assert page.locator("#empty").is_visible()
        search.fill("前隔板")
        filter_by("前隔板与缓冲")
        assert "T4.20.1" in ids() and "T4.4.1b" not in ids()
        select("T4.20.1")
        assert field.input_value() == "45"
        shot("filter")
        with page.expect_download() as download:
            page.locator("#export").click()
        file = download.value
        assert file.suggested_filename == "CHASSIS-RULES-AUDIT.json"
        audit = json.loads(file.path().read_bytes())
        items = {item["id"]: item for item in audit["items"]}
        assert audit["total"] == len(audit["items"]) == len(all_ids)
        assert set(items) == set(all_ids) and audit["rules"] == 21
        assert items["T4.20.1"]["margin"] == 5 and items["T4.27.2"]["status"] == "红线"
        assert items["T4.7.1"]["value"] is None

        search.fill("")
        filter_by("全部")
        select("T4.27.2")
        # Simulate an incoming theme change, then check outgoing preferences.
        page.evaluate("""()=>{
          localStorage.setItem('flab2.theme',JSON.stringify('dark'));
          localStorage.setItem('flab2.accent',JSON.stringify('indigo'));
          window.dispatchEvent(new StorageEvent('storage',{key:'flab2.theme'}));
        }""")
        assert page.locator("#theme").input_value() == "dark blue"
        for theme in ("", "blue", "dark", "dark blue"):
            page.select_option("#theme", value=theme)
            assert page.locator("body").get_attribute("class") == theme
            prefs = page.evaluate("['theme','accent'].map(k=>JSON.parse(localStorage.getItem('flab2.'+k)))")
            assert prefs == ["dark" if "dark" in theme else "light", "indigo" if "blue" in theme else "cinnabar"]
            for width in WIDTHS:
                page.set_viewport_size({"width": width, "height": 960})
                issues = page.evaluate(LAYOUT, True)
                assert not issues, (theme, width, issues[:5])
                if theme == "dark blue" and width in (1440, 390):
                    shot("dark_blue" if width == 1440 else "390")
            mode.click()
            measure(320, "通过", "+25")
            issues = page.evaluate(LAYOUT, True)
            assert not issues, (theme, "wrong", issues[:5])
            mode.click()
            measure(346, "红线", "-1")
        browser.close()
    assert not errors, errors


if __name__ == "__main__":
    main()
