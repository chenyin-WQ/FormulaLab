"""Offline rule excerpts in the exam bank and chassis atlas."""
import re
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v96_check"
HTML = ROOT / "方程式工坊.html"
CARD = '[id="eb-T4.20.1"]'
QUOTE = "前隔板必须由截面形状封闭的管件构成"

LAYOUT = r"""selector => {
 const errors=[];
 if(document.documentElement.scrollWidth>innerWidth)errors.push('horizontal overflow');
 const rgba=color=>color.match(/[\d.]+/g).map(Number);
 function over([r,g,b,a=1],base){
  return [r,g,b].map((v,i)=>v*a+base[i]*(1-a));
 }
 function luminance(rgb){
  const [r,g,b]=rgb.map(v=>{
   v/=255;
   return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b;
 }
 for(const el of document.querySelectorAll(selector)){
  if(!el.getClientRects().length||getComputedStyle(el).visibility!=='visible')continue;
  if(![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))continue;
  const layers=[];
  for(let node=el;node;node=node.parentElement){
   const layer=rgba(getComputedStyle(node).backgroundColor);
   layers.push(layer);
   if(layer.length===3||layer[3]===1)break;
  }
  const bg=layers.reduceRight((base,layer)=>over(layer,base),[255,255,255]);
  const a=luminance(bg),b=luminance(over(rgba(getComputedStyle(el).color),bg));
  const ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
  if(!(ratio>=4.5))errors.push([el.outerHTML.slice(0,100),ratio]);
 }
 return errors;
}"""


def check_files():
    assert HTML.is_file()
    size = HTML.stat().st_size
    assert 0 < size < 4_500_000
    assert (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    assert not re.search(r"\bfetch\s*\(|^\s*(?:import|export)\s", HTML.read_text("utf8"), re.M)
    root_bytes = (ROOT / "atlas.html").read_bytes()
    site_bytes = (ROOT / "site/atlas.html").read_bytes()
    assert root_bytes and root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        entries = [name for name in archive.namelist() if Path(name).name == "atlas.html"]
        assert entries and all(archive.read(name) == site_bytes for name in entries)
    return size


def state(button, panel, expanded):
    panel.wait_for(state="visible" if expanded else "hidden")
    assert panel.count() == 1
    assert button.get_attribute("aria-expanded") == str(expanded).lower()
    assert button.inner_text().strip() == ("收起规则原文" if expanded else "查看规则原文")


def capture(page, target, name):
    target.evaluate("el => el.scrollIntoView({block:'center',behavior:'instant'})")
    page.screenshot(path=OUT / f"v96_{name}.png")


def layout(page, width, theme, selector):
    page.set_viewport_size({"width": width, "height": 960})
    page.mouse.move(0, 0)
    errors = page.evaluate(LAYOUT, selector)
    assert not errors, (width, theme, errors)


def exam_theme(page, mode, accent):
    page.evaluate("""prefs => {
        Object.assign(document.documentElement.dataset, prefs);
        return Promise.all(document.getAnimations()
            .filter(a => a instanceof CSSTransition).map(a => a.finished.catch(() => {})));
    }""", {"theme": mode, "accent": accent})


def check_exam(page):
    page.goto(HTML.as_uri() + "#exam/TS")
    card = page.locator(CARD)
    card.wait_for()
    toggle_card = card.locator("[data-eb-card-toggle]")
    if toggle_card.count() and toggle_card.get_attribute("aria-expanded") == "false":
        toggle_card.click()
    assert page.evaluate("[examAll.length, Object.keys(examRawClauses).length]") == [111, 111]
    assert page.evaluate("""Object.values(examRawClauses).every(items =>
        items.length && items.every(item => item.text.trim()))""")
    count = page.evaluate("Object.values(examRawClauses).flat().length")
    wrap = card.locator(".eb-raw-wrap")
    button = card.locator(".eb-raw-toggle")
    panel = card.locator(".eb-raw-panel")
    state(button, panel, False)
    capture(page, wrap, "exam_collapsed_1440")
    button.click()
    state(button, panel, True)
    assert QUOTE in panel.inner_text() and "PDF 第 39 页" in panel.inner_text()
    capture(page, wrap, "exam_expanded_1440")
    button.click()
    state(button, panel, False)
    card.locator(".eb-fig-raw").first.click()
    state(button, panel, True)
    selector = f"{CARD} :is(.eb-raw-wrap,.eb-fig-raw), {CARD} :is(.eb-raw-wrap,.eb-fig-raw) *"
    for mode in ("light", "dark"):
        for accent in ("cinnabar", "indigo"):
            exam_theme(page, mode, accent)
            for width in (1440, 1024, 768, 390, 320):
                layout(page, width, (mode, accent), selector)
                state(button, panel, True)
                if (mode, accent, width) == ("dark", "cinnabar", 1440):
                    capture(page, wrap, "exam_expanded_dark")
                if (mode, accent, width) == ("light", "cinnabar", 390):
                    capture(page, wrap, "exam_expanded_390")
    exam_theme(page, "light", "cinnabar")
    return count


def check_atlas(page):
    page.set_viewport_size({"width": 1440, "height": 960})
    page.goto((ROOT / "atlas.html").as_uri())
    button = page.locator("#raw-toggle")
    button.wait_for()
    panel = page.locator("#raw-box")
    state(button, panel, False)

    def choose(plate):
        page.locator("#jump").evaluate("""(menu,id) => {
            menu.value=id;
            menu.dispatchEvent(new Event('change'));
        }""", plate)

    choose("T4.20.1")
    button.click()
    state(button, panel, True)
    assert QUOTE in panel.inner_text()
    capture(page, panel, "atlas_expanded_1440")
    choose("T4.27.2")
    assert "侧边防撞结构" in panel.inner_text() and "T4.27.2" in panel.inner_text()
    for theme in ("", "blue", "dark", "dark blue"):
        page.select_option("#theme", value=theme)
        for width in (1440, 768, 390, 320):
            layout(page, width, theme, "#raw-toggle, #raw-box *")
            state(button, panel, True)
            if theme == "dark" and width == 1440:
                capture(page, panel, "atlas_expanded_dark")
    assert page.evaluate("[plates.length, new Set(plates.map(p=>p.rule)).size]") == [35, 21]
    for plate in page.evaluate("plates.map(p=>p.id)"):
        choose(plate)
        assert panel.evaluate("""box => {
            const items=atlasRawClauses[selected.rule];
            const rows=box.querySelectorAll('.raw-clause');
            return items.length>0 && rows.length===items.length && items.every((item,i)=>
                rows[i].querySelector('b').textContent===item.id &&
                rows[i].querySelector('.raw-text').textContent===item.text &&
                rows[i].querySelector('a').getAttribute('href')===
                    '原始依据/2026赛事规则_答题版.pdf#page='+item.page);
        }"""), plate
    button.click()
    state(button, panel, False)


def main():
    size = check_files()
    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        count = check_exam(page)
        check_atlas(page)
        browser.close()
    assert not errors, errors
    print("raw_toggle96 OK", size, "bytes", count, "clauses")


if __name__ == "__main__":
    main()
