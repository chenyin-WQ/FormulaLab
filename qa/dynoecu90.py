"""v90 发动机标定工坊交付验收。"""
import csv
import json
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'work/v90_check'
PAGE = 'dynoecu.html'


def verify_package():
    root_bytes = (ROOT / PAGE).read_bytes()
    site_bytes = (ROOT / 'site' / PAGE).read_bytes()
    assert root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / '方程式工坊-静态网站.zip') as archive:
        entries = [name for name in archive.namelist() if Path(name).name == PAGE]
        assert len(entries) == 1 and archive.read(entries[0]) == site_bytes
    source = ROOT / 'frontend/dynoecu'
    shared_js = ROOT / 'frontend/lab-shared.js'
    html = root_bytes.decode('utf8').replace('\r\n', '\n')
    offset = 0
    for part in [shared_js, "presets.js", "model.js", "view.js", "ui.js"]:
        script = (source / part).read_text(encoding='utf8').strip()
        offset = html.index(script, offset) + len(script)


LAYOUT = """() => {
 const boxes = [...document.querySelectorAll('svg text')].map(t=>t.getBBox());
 const overlaps = boxes.some((a,i)=>boxes.slice(i+1).some(b=>
   a.x<b.x+b.width && b.x<a.x+a.width && a.y<b.y+b.height && b.y<a.y+a.height));
 return boxes.length>0 && !overlaps && document.documentElement.scrollWidth<=innerWidth;
}"""

CONTRAST = r"""() => {
 const lum = rgb => rgb.match(/\d+/g).slice(0,3).reduce((sum,n,i)=>{
   const c=n/255;
   return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
 },0);
 const ratios=[];
 for(const e of document.querySelectorAll('main,main *')){
   if(![...e.childNodes].some(n=>n.nodeType===3 && n.textContent.trim()) &&
      !e.matches('input[type=text],select')) continue;
   let parent=e;
   while(parent && getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)'){
     parent=parent.parentElement;
   }
   const style=getComputedStyle(e);
   const a=lum(e.matches('svg text')?style.fill:style.color);
   const b=lum(getComputedStyle(parent || document.body).backgroundColor);
   ratios.push((Math.max(a,b)+.05)/(Math.min(a,b)+.05));
 }
 return Math.min(...ratios);
}"""


def check_sign(page, preset):
    assert '5 / 5' in page.inner_text('#detail')
    assert page.is_disabled('#sign')
    page.fill('#owner', '张工')
    page.fill('#reviewer', '张工')
    page.fill('#code', 'ECU-90')
    assert page.is_disabled('#sign')
    page.fill('#reviewer', '李工')
    page.fill('#code', '<img src=x onerror=alert(1)>')
    assert all(page.is_disabled('#' + key) for key in ('sign', 'json', 'csv'))
    page.fill('#code', 'ECU-90')
    page.click('#sign')
    report = page.evaluate("JSON.parse(localStorage['fl_lab_relay_v1']).dynoecu")
    assert report['presetId'] == preset and report['stages'] == [True] * 5
    assert (report['code'], report['owner'], report['reviewer']) == ('ECU-90', '张工', '李工')
    for fmt in ('json', 'csv'):
        with page.expect_download() as event:
            page.click('#' + fmt)
        download = event.value
        assert download.suggested_filename.endswith('.' + fmt)
        data = download.path().read_text(encoding='utf-8-sig')
        row = json.loads(data) if fmt == 'json' else next(csv.DictReader(data.splitlines()))
        assert row['code'] == report['code'] and row['presetId'] == preset
        assert float(row['power']) == report['power']


def check_page(page):
    def shot(name):
        page.screenshot(path=OUT / f'v90_{name}.png', full_page=True)

    page.goto((ROOT / 'site' / PAGE).as_uri())
    assert page.evaluate("""() => {
      const p=dynoPresets.single450;
      const check=patch=>evaluateDyno({...p.defaults,...patch},p).allPass;
      return check({low:5000,lambda:.84,egt:860,spark:25,enrich:8,idle:-150})
        && check({lambda:.92,enrich:22,idle:150})
        && [{low:5001},{lambda:.83},{lambda:.93},{egt:861},{spark:25.5},
            {enrich:7},{enrich:23},{idle:-151},{idle:151}].every(v=>!check(v));
    }""")
    for preset in ('single450', 'inline4_600'):
        page.click(f'[data-preset="{preset}"]')
        for step in range(5):
            page.click(f'[data-step="{step}"]')
            before = page.inner_text('#detail')
            assert '通过' in page.inner_text('#status')
            if preset == 'single450' and step in (0, 1):
                shot(('s0_1440', 's1_afr')[step])
            if step == 4:
                check_sign(page, preset)
                continue
            page.click('aside button')
            assert '红线' in page.inner_text('#status') and page.evaluate(LAYOUT)
            if preset == 'single450' and step != 1:
                shot({0: 's0_fault', 2: 's2_knock_fault', 3: 's3_trans_fault'}[step])
            page.click('[data-step="4"]')
            assert page.is_disabled('#sign') and '红线' in page.inner_text('#status')
            page.click(f'[data-step="{step}"]')
            page.click('aside button')
            assert '通过' in page.inner_text('#status') and page.inner_text('#detail') == before

    page.click('[data-preset="single450"]')
    for theme in ('', 'blue', 'dark', 'dark blue'):
        page.select_option('#theme', value=theme)
        for step in range(5):
            page.click(f'[data-step="{step}"]')
            ratio = page.evaluate(CONTRAST)
            assert ratio >= 4.5, (theme, step, ratio)
            if step < 4:
                page.click('aside button')
                assert page.evaluate(CONTRAST) >= 4.5
                page.click('aside button')
    shot('s4_dark_blue')
    page.select_option('#theme', value='')
    for width in (320, 360, 390, 480, 768, 820, 1024, 1440):
        page.set_viewport_size({'width': width, 'height': 960})
        for step in range(5):
            page.click(f'[data-step="{step}"]')
            assert page.evaluate(LAYOUT), (width, step)
            if width == 390 and step == 0:
                shot('s0_390')


def main():
    verify_package()
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        errors = []
        try:
            page = browser.new_page(viewport={'width': 1440, 'height': 960})
            page.on('pageerror', lambda error: errors.append(str(error)))
            check_page(page)
            assert not errors, errors
        finally:
            browser.close()


if __name__ == '__main__':
    main()
