"""Offline acceptance checks for the assembled v89 workshop."""
import csv
import io
import json
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'work/v89_check'
PAGE = ROOT / 'weldjig.html'

LAYOUT = """() => {
 const root=document.documentElement;
 if(root.scrollWidth>root.clientWidth) return 'horizontal overflow';
 const nodes=[...document.querySelectorAll('#diagram svg text')];
 if(!nodes.length) return 'missing SVG text';
 for(const [i,node] of nodes.entries()){
  const a=node.getBoundingClientRect();
  for(const other of nodes.slice(i+1)){
   const b=other.getBoundingClientRect();
   if(a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom)
    return node.textContent+' / '+other.textContent;
  }
 }
 return '';
}"""

CONTRAST = r"""() => {
 const rgba=c=>c.match(/[\d.]+/g).map(Number);
 const lum=rgb=>rgb.slice(0,3).reduce((sum,v,i)=>{
  v/=255;
  return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
 },0);
 const errors=[];
 for(const n of document.querySelectorAll('main,main *')){
  if(!n.getClientRects().length || ![...n.childNodes].some(t=>t.nodeType===3 && t.textContent.trim())) continue;
  const style=getComputedStyle(n);
  const fg=rgba(n.localName==='text'?style.fill:style.color);
  let bg=[0,0,0],left=1;
  for(let p=n;p && left>0;p=p.parentElement){
   const c=rgba(getComputedStyle(p).backgroundColor),alpha=c[3]??1;
   bg=bg.map((v,i)=>v+left*alpha*c[i]);
   left*=1-alpha;
  }
  const a=lum(fg)+.05,b=lum(bg.map(v=>v+left*255))+.05;
  if(Math.max(a/b,b/a)<4.5) errors.push([n.textContent.slice(0,32),a,b]);
 }
 return errors;
}"""


def check(page):
    def stage(i):
        page.locator(f'[data-step="{i}"]').click()

    def shot(name):
        page.screenshot(path=OUT / f'v89_{name}.png', full_page=True)

    def verify(ok):
        assert page.inner_text('#status').startswith('通过' if ok else '红线')
        issue = page.evaluate(LAYOUT)
        assert not issue, issue

    def slide(key, value):
        page.eval_on_selector('#' + key, """(e,v)=>{
          e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));
        }""", value)

    page.goto(PAGE.as_uri())
    page.select_option('#theme', value='')
    for preset, heat, temp in [('chromoly4130', .65, 200), ('mild1020', .78, 250)]:
        page.click(f'[data-preset="{preset}"]')
        stage(4)
        verify(True)
        assert '5 / 5' in page.inner_text('#detail')
        assert page.locator('#summary div').count() == 5
        assert page.is_disabled('#sign')
        for i, fault in enumerate(['Gap', 'Jig', 'Heat', 'Warp']):
            stage(i)
            verify(True)
            before = page.inner_text('#detail')
            if i == 2:
                assert f'{heat:.4f}' in before
            if preset == 'chromoly4130' and i in (0, 1):
                shot(['s0_1440', 's1_jig'][i])
            button = '#demo' + fault + 'Fault'
            page.click(button)
            verify(False)
            if preset == 'chromoly4130' and i != 1:
                shot({0: 's0_fault', 2: 's2_heat_fault', 3: 's3_warp_fault'}[i])
            stage(4)
            verify(False)
            assert page.is_disabled('#sign')
            stage(i)
            page.click(button)
            verify(True)
            assert page.inner_text('#detail') == before

        for i, key, limit, outside in [
            (0, 'gapMm', .50, .51), (0, 'coveragePct', 85, 84),
            (1, 'flatness', .50, .51), (1, 'tacks', 4, 2),
            (1, 'clampN', 10, 0), (2, 'interpassC', temp, temp + 1),
            (3, 'offsetMm', -1, -1.01), (3, 'offsetMm', 1, 1.01),
            (3, 'diagonalMm', 2, 2.1)
        ]:
            stage(i)
            slide(key, limit)
            verify(True)
            slide(key, outside)
            verify(False)
            slide(key, limit)
            verify(True)

        page.click(f'[data-preset="{preset}"]')
        stage(4)
        page.fill('#code', 'JIG-89')
        page.fill('#welder', 'W01')
        page.fill('#inspector', 'w01')
        assert page.is_disabled('#sign')
        page.fill('#inspector', 'Q02')
        for field in ['code', 'welder', 'inspector']:
            old = page.input_value('#' + field)
            for bad in ['', '<img src=x onerror=alert(1)>', '=1+1', 'A' * 49]:
                page.fill('#' + field, bad)
                assert all(page.is_disabled('#' + k) for k in ['sign', 'json', 'csv'])
            page.fill('#' + field, old)
        page.click('#sign')
        relay = page.evaluate("JSON.parse(localStorage.getItem('fl_lab_relay_v1')).weldjig")
        assert relay['presetId'] == preset and relay['stages'] == [True] * 5
        assert [relay[k] for k in ('code', 'welder', 'inspector')] == ['JIG-89', 'W01', 'Q02']
        for fmt in ('json', 'csv'):
            with page.expect_download() as event:
                page.click('#' + fmt)
            download = event.value
            assert download.suggested_filename.endswith('.' + fmt)
            data = download.path().read_text(encoding='utf-8-sig')
            row = json.loads(data) if fmt == 'json' else next(csv.DictReader(io.StringIO(data)))
            assert row['code'] == 'JIG-89' and row['presetId'] == preset
            assert abs(float(row['heat']) - heat) < 1e-9

    page.click('[data-preset="chromoly4130"]')
    for theme in ['', 'blue', 'dark', 'dark blue']:
        page.select_option('#theme', value=theme)
        for i in range(5):
            stage(i)
            verify(True)
            errors = page.evaluate(CONTRAST)
            assert not errors, (theme, i, errors)
            if i < 4:
                page.click('aside button')
                verify(False)
                errors = page.evaluate(CONTRAST)
                assert not errors, (theme, i, errors)
                page.click('aside button')
        if theme == 'dark blue':
            shot('s4_dark_blue')
    page.select_option('#theme', value='')
    for width in [320, 360, 390, 430, 768, 820, 1024, 1440]:
        page.set_viewport_size({'width': width, 'height': 960})
        for i in range(5):
            stage(i)
            verify(True)
            if width == 390 and i == 0:
                shot('s0_390')


def main():
    assert (ROOT / '方程式工坊.html').stat().st_size < 4_500_000
    content = PAGE.read_bytes()
    site_content = (ROOT / 'site/weldjig.html').read_bytes()
    assert content.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_content
    with ZipFile(ROOT / '方程式工坊-静态网站.zip') as archive:
        assert any(Path(n).name == PAGE.name and archive.read(n) == site_content
                   for n in archive.namelist())
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={'width': 1440, 'height': 960}, accept_downloads=True)
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        check(page)
        assert not errors, errors
        browser.close()


if __name__ == '__main__':
    main()
