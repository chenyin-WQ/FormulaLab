"""Offline cockpit template playback, layout and entry points."""
import json
import re
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "work/v97_check"
WIDTHS = (1440, 1280, 1024, 768, 560, 414, 390, 320)
FAIL = r"碰撞|干涉|卡住|卡阻|受阻|不通过|未通过|失败|不合格|不满足|冲突|阻挡"
WARN = FAIL + r"|警告|错误|违规|不得|禁止|不允许|不可"
PASS = r"(?<![未不])(?<!无法)(?<!不能)通过"

LAYOUT = r"""() => {
 const errors=[];
 if(document.documentElement.scrollWidth>innerWidth)errors.push(['overflow',document.documentElement.scrollWidth]);
 const visible=el=>el.getClientRects().length && el.checkVisibility({checkOpacity:true,checkVisibilityCSS:true});
 for(const svg of document.querySelectorAll('main svg')){
  if(!visible(svg))continue;
  const box=svg.getBoundingClientRect(), labels=[];
  for(const text of svg.querySelectorAll('text')){
   if(!visible(text))continue;
   const b=text.getBBox(), r=text.getBoundingClientRect(), name=text.textContent;
   if(!(b.width>0 && b.height>0))errors.push(['empty',name]);
   if(r.left<box.left-2 || r.right>box.right+2 || r.top<box.top-2 || r.bottom>box.bottom+2)
    errors.push(['outside',name,r,box]);
   for(const [other,q] of labels){
    if(Math.min(r.right,q.right)-Math.max(r.left,q.left)>2 &&
       Math.min(r.bottom,q.bottom)-Math.max(r.top,q.top)>2)errors.push(['overlap',name,other]);
   }
   labels.push([name,r]);
  }
 }
 function luminance(color){
  const [r,g,b]=(color.match(/[\d.]+/g)||[]).map(n=>{
   const v=n/255;
   return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b;
 }
 for(const el of document.querySelectorAll('main *')){
  if(!visible(el) || el.matches('input[type=range],input[type=checkbox],input[type=radio]'))continue;
  if(!el.matches('input,select,text') && !Array.from(el.childNodes).some(n=>n.nodeType===3 && n.textContent.trim()))continue;
  const style=getComputedStyle(el), label=el.matches('text,tspan');
  const fg=luminance(label?style.fill:style.color);
  let bg;
  if(label && style.stroke!=='none')bg=luminance(style.stroke);
  else for(let p=el;p;p=p.parentElement){
   const color=getComputedStyle(p).backgroundColor;
   if(color!=='rgba(0, 0, 0, 0)'){bg=luminance(color);break}
  }
  const ratio=(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05);
  if(!(ratio>=4.5))errors.push(['contrast',el.outerHTML.slice(0,100),ratio]);
 }
 return errors;
}"""


def main():
    bundle = ROOT / "方程式工坊.html"
    size = bundle.stat().st_size
    assert 0 < size < 4_500_000, size
    assert (ROOT / "frontend/components/exam-diagrams.js").stat().st_size <= 26_000
    template = ROOT / "template.html"
    root_bytes = template.read_bytes()
    site_bytes = (ROOT / "site/template.html").read_bytes()
    assert root_bytes and root_bytes.replace("方程式工坊.html".encode("utf8"), b"index.html") == site_bytes
    with ZipFile(ROOT / "方程式工坊-静态网站.zip") as archive:
        assert archive.read("template.html") == site_bytes
    for path in (template, bundle):
        assert not re.search(r"\bfetch\s*\(|^\s*(?:import|export)\b", path.read_text("utf8"), re.M), path

    OUT.mkdir(parents=True, exist_ok=True)
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={"width": 1440, "height": 960})
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(template.as_uri())
        page.select_option("#theme", value="")

        def state(mode, scenario, progress):
            page.evaluate("s=>window.__templateApi.setState(s)", {
                "mode": mode, "scenario": scenario, "progress": progress, "playing": False,
            })

        def shot(name):
            page.screenshot(path=OUT / f"v97_{name}.png", full_page=True)

        def status():
            return " ".join(page.locator("#phase-badge:visible, #metrics:visible").all_inner_texts())

        state("opening", "jam_fix", 0)
        progress = page.locator("#progress")
        initial = float(progress.input_value())
        page.click("#play")
        page.wait_for_timeout(450)
        assert float(progress.input_value()) > initial
        page.click("#play")

        state("opening", "jam_fix", 0.30)
        assert re.search(FAIL, status()), status()
        shot("opening_jam_1440")
        state("opening", "jam_fix", 1)
        sheet_text = page.locator("#sheet").inner_text()
        assert re.search(PASS, status()) and "25" in sheet_text, sheet_text
        shot("opening_pass_1440")
        state("opening", "monocoque", 1)
        assert "320" in page.locator("main").inner_text()
        state("opening", "wrong", 0.85)
        assert re.search(WARN, status()), status()
        state("internal", "lift_fix", 0.32)
        assert re.search(FAIL, status()), status()
        state("internal", "lift_fix", 1)
        sheet_text = page.locator("#sheet").inner_text()
        assert re.search(PASS, status()) and "100" in sheet_text, sheet_text
        state("internal", "av_200", 0.55)
        sheet_text = page.locator("#sheet").inner_text()
        assert "50" in sheet_text and "200" in sheet_text, sheet_text
        shot("internal_av_1440")
        page.select_option("#theme", value="dark")
        state("internal", "pass", 1)
        shot("internal_dark_1440")
        page.select_option("#theme", value="")
        state("internal", "wrong", 0.80)
        assert "不得拆除座椅" in page.locator("main").inner_text() or re.search(FAIL, status()), status()
        state("egress", "pass", 1)
        compare = page.locator("#egress-compare")
        sheet_text = page.locator("#sheet").inner_text()
        assert compare.is_visible() and "4.6" in sheet_text and "不得拆除座椅" in compare.inner_text()
        shot("egress_1440")
        state("egress", "fail", 1)
        assert "5.4" in page.locator("#sheet").inner_text()

        state("opening", "jam_fix", 0.30)
        toggle = page.locator("#raw-toggle")
        panel = page.locator("#" + (toggle.get_attribute("aria-controls") or "raw-box"))
        assert toggle.get_attribute("aria-expanded") == "false" and panel.is_hidden()
        toggle.click()
        assert toggle.get_attribute("aria-expanded") == "true" and panel.is_visible()
        raw = panel.inner_text()
        assert all(term in raw for term in ("图2.13", "320 mm", "不得拆除座椅")), raw
        toggle.click()
        assert toggle.get_attribute("aria-expanded") == "false" and panel.is_hidden()
        with page.expect_download() as download:
            page.click("#export")
        file = download.value
        assert file.suggested_filename == "COCKPIT-TEMPLATE-CHECK.json"
        json.loads(file.path().read_bytes())

        for theme in ("", "blue", "dark", "dark blue"):
            page.select_option("#theme", value=theme)
            assert page.locator("body").get_attribute("class") == theme
            for width in WIDTHS:
                page.set_viewport_size({"width": width, "height": 960})
                for case in (("opening", "jam_fix", 0.30), ("opening", "jam_fix", 1),
                             ("internal", "av_200", 0.55), ("egress", "pass", 1)):
                    state(*case)
                    issues = page.evaluate(LAYOUT)
                    assert not issues, (theme, width, case, issues[:5])
                    if not theme and width == 390 and case == ("opening", "jam_fix", 1):
                        shot("mobile_390")

        page.set_viewport_size({"width": 1440, "height": 960})
        page.goto(bundle.as_uri() + "#exam/TS/T5.1.1")
        page.locator('[id="eb-T5.1.1"] a[href="template.html"]').first.wait_for(state="attached")
        page.goto((ROOT / "atlas.html").as_uri())
        link = page.locator("#anim-link")
        for plate, mode in (("T5.1.1", "opening"), ("T5.2.1", "internal")):
            page.locator(f'#index button[data-id="{plate}"]').click()
            assert link.is_visible() and link.get_attribute("href") == "template.html#" + mode
        page.locator('#index button[data-id="T4.27.2"]').click()
        assert link.is_hidden()
        browser.close()
    assert not errors, errors
    print("template97 OK", size, "B")


if __name__ == "__main__":
    main()
