"""v92 设计答辩工坊发布验收。"""
import csv
import json
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'work/v92_check'


def check_release():
    root_bytes = (ROOT / 'judge.html').read_bytes()
    site_bytes = (ROOT / 'site/judge.html').read_bytes()
    assert root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / '方程式工坊-静态网站.zip') as archive:
        assert archive.read('judge.html') == site_bytes
    folder = ROOT / 'frontend/judge'
    shared_js = folder.parent / 'lab-shared.js'
    offset = 0
    for src in [shared_js, "presets.js", "model.js", "view.js", "ui.js"]:
        script = (folder / src).read_text(encoding='utf8').strip()
        source = root_bytes.decode('utf8').replace('\r\n', '\n')
        offset = source.index(script, offset) + len(script)


LAYOUT = """() => {
 const boxes = [...document.querySelectorAll('svg text')].map(t=>t.getBoundingClientRect());
 const svg = document.querySelector('svg').getBoundingClientRect();
 return document.documentElement.scrollWidth <= innerWidth && boxes.length>0 &&
  boxes.every((a,i)=>a.left>=svg.left && a.right<=svg.right && a.top>=svg.top && a.bottom<=svg.bottom &&
   boxes.slice(i+1).every(b=>a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top));
}"""

CONTRAST = """() => {
 function luminance(rgb){
  const [r,g,b]=rgb.match(/[0-9.]+/g).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b;
 }
 const probe=document.createElement('span');
 document.body.append(probe);
 function lum(key){
  probe.style.color='var(--'+key+')';
  return luminance(getComputedStyle(probe).color);
 }
 const ratios=['bg','card'].flatMap(bg=>['ink','sub','act','good','bad'].map(fg=>{
  const a=lum(bg),b=lum(fg);
  return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
 }));
 probe.remove();
 return Math.min(...ratios);
}"""


def exercise(page):
    def stage(i):
        page.click(f'[data-step="{i}"]')

    def shot(name):
        page.screenshot(path=OUT / f'v92_{name}.png', full_page=True)

    def green():
        assert '通过 · 5/5' in page.inner_text('#status')

    for preset, total in [('rookie115', 117), ('finalist138', 139)]:
        page.click(f'[data-preset="{preset}"]')
        assert f'{total}/150' in page.inner_text('#detail')
        for i, fault in enumerate(('Score', 'Chain', 'Drill', 'Time')):
            stage(i)
            green()
            button = f'#demo{fault}Fault'
            if preset == 'rookie115' and i in (0, 1):
                shot(['s0_1440', 's1_chain'][i])
            page.click(button)
            assert '红线' in page.inner_text('#status')
            assert page.evaluate(LAYOUT)
            if preset == 'rookie115' and i != 1:
                shot({0: 's0_fault', 2: 's2_drill_fault', 3: 's3_time_fault'}[i])
            stage(4)
            assert '红线' in page.inner_text('#status')
            stage(i)
            page.click(button)
            green()
        stage(4)
        green()
        assert page.is_disabled('#sign')
        page.fill('#round', '2')
        page.fill('#owner', '甲')
        for bad in ('甲', '<img src=x onerror=alert(1)>', '=1+1'):
            page.fill('#reviewer', bad)
            assert page.is_disabled('#sign')
            stage(0)
            stage(4)
            assert not page.locator('img').count()
        page.fill('#reviewer', '乙')
        for bad in ('0', '-1', '1.2'):
            page.fill('#round', bad)
            assert page.is_disabled('#sign')
        page.fill('#round', '1')
        page.click('#sign')
        report = page.evaluate("JSON.parse(localStorage.getItem('fl_lab_relay_v1')).judge")
        assert report['presetId'] == preset and report['stages'] == [True] * 5
        assert (report['owner'], report['reviewer']) == ('甲', '乙')
        for fmt in ('json', 'csv'):
            with page.expect_download() as event:
                page.click('#' + fmt)
            data = event.value.path().read_text(encoding='utf-8-sig')
            row = json.loads(data) if fmt == 'json' else next(csv.DictReader(data.splitlines()))
            assert int(row['total']) == total and row['reviewer'] == '乙'

    assert page.evaluate("""() => {
      const p=judgePresets.rookie115;
      const base={...p.defaults,architecture:19,claim:75,validation:5,questions:4,proposal:5};
      const test=patch=>evaluateJudge({...base,...patch},p).stages;
      return test({}).every(Boolean) && !test({architecture:18})[0] &&
        !test({claim:74})[1] && !test({bench:0,claim:100,simulation:100,track:100})[1] &&
        !test({feedback:5})[2] && !test({questions:3.5})[3] &&
        !test({proposal:5.5})[3] && !test({attachments:89})[3] && !test({pages:0})[3];
    }""")
    for theme in ('', 'blue', 'dark', 'dark blue'):
        page.select_option('#theme', value=theme)
        assert page.evaluate(CONTRAST) >= 4.5, theme
    shot('s4_dark_blue')
    page.select_option('#theme', value='')
    page.click('[data-preset="rookie115"]')
    for width in (320, 360, 390, 430, 768, 1024, 1280, 1440):
        page.set_viewport_size({'width': width, 'height': 960})
        for i in range(5):
            stage(i)
            assert page.evaluate(LAYOUT), (width, i)
            if width == 390 and i == 0:
                shot('s0_390')


def main():
    check_release()
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={'width': 1440, 'height': 960}, accept_downloads=True)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto((ROOT / 'judge.html').as_uri())
        exercise(page)
        assert not errors, errors
        browser.close()


if __name__ == '__main__':
    main()
