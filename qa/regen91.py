"""v91 电制动工坊离线交付验收。"""
import csv
import json
from pathlib import Path
from zipfile import ZipFile

from playwright.sync_api import sync_playwright
from testing57 import CHROME

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'work' / 'v91_check'
SHOTS = ['v91_s0_fault.png', 'v91_s1_bias.png', 'v91_s2_bspd_fault.png',
         'v91_s3_range_fault.png', 'v91_s4_dark_blue.png']


def delivery():
    root_bytes = (ROOT / 'regen.html').read_bytes()
    site_bytes = (ROOT / 'site' / 'regen.html').read_bytes()
    assert root_bytes.replace('方程式工坊.html'.encode('utf8'), b'index.html') == site_bytes
    with ZipFile(ROOT / '方程式工坊-静态网站.zip') as archive:
        entries = [n for n in archive.namelist() if n.split('/')[-1] == 'regen.html']
        assert len(entries) == 1 and archive.read(entries[0]) == site_bytes


def layout(page):
    assert page.evaluate("""() => {
      if(document.documentElement.scrollWidth>innerWidth) return false;
      const svg=document.querySelector('#diagram svg');
      const boxes=Array.from(svg.querySelectorAll('text'),t=>t.getBBox());
      const v=svg.viewBox.baseVal;
      return boxes.length>0 && boxes.every((a,i)=>a.x>=0 && a.y>=0 &&
        a.x+a.width<=v.width && a.y+a.height<=v.height &&
        boxes.slice(0,i).every(b=>a.x>=b.x+b.width || b.x>=a.x+a.width ||
          a.y>=b.y+b.height || b.y>=a.y+a.height));
    }""")


def contrast(page):
    assert page.evaluate(r"""() => {
      function lum(c){
        const [r,g,b]=c.match(/[\d.]+/g).slice(0,3).map(n=>n/255)
          .map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
        return .2126*r+.7152*g+.0722*b;
      }
      return [...document.querySelectorAll('main *')].every(e=>{
        if(!e.getClientRects().length || ![...e.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())) return true;
        let parent=e;
        while(parent && getComputedStyle(parent).backgroundColor==='rgba(0, 0, 0, 0)') parent=parent.parentElement;
        const a=lum(getComputedStyle(e)[e.matches('text')?'fill':'color']);
        const b=lum(getComputedStyle(parent).backgroundColor);
        return (Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5;
      });
    }""")


def check(page, preset, capture):
    page.select_option('#theme', '')
    page.click(f'[data-preset="{preset}"]')
    for i, shot in enumerate(SHOTS):
        page.click(f'[data-step="{i}"]')
        assert '通过' in page.inner_text('#status')
        if capture and i == 0:
            page.screenshot(path=OUT / 'v91_s0_1440.png', full_page=True)
        if i < 4:
            before = page.inner_text('#detail')
            button = page.locator('aside button')
            button.click()
            assert '红线' in page.inner_text('#status')
            layout(page)
            if capture and i != 1:
                page.screenshot(path=OUT / shot, full_page=True)
            page.click('[data-step="4"]')
            assert '红线' in page.inner_text('#status') and page.is_disabled('#sign')
            page.click(f'[data-step="{i}"]')
            button.click()
            assert '通过' in page.inner_text('#status') and before == page.inner_text('#detail')
            if capture and i == 1:
                page.screenshot(path=OUT / shot, full_page=True)
        for theme in ['', 'blue', 'dark', 'dark blue']:
            page.select_option('#theme', theme)
            contrast(page)
        page.select_option('#theme', '')
        for width in [320, 360, 390, 480, 768, 820, 1024, 1440]:
            page.set_viewport_size({'width': width, 'height': 960})
            layout(page)
            if capture and i == 0 and width == 390:
                page.screenshot(path=OUT / 'v91_s0_390.png', full_page=True)
    assert '5 / 5' in page.inner_text('#detail')
    page.fill('#owner', 'EC01')
    page.fill('#reviewer', 'SAFE02')
    page.fill('#code', '<img onerror=alert(1)>')
    assert page.is_disabled('#sign')
    page.fill('#code', 'V91.1')
    page.fill('#reviewer', 'ec01')
    assert page.is_disabled('#sign')
    page.fill('#reviewer', 'SAFE02')
    page.click('#sign')
    report = page.evaluate("JSON.parse(localStorage['fl_lab_relay_v1']).regen")
    assert report['presetId'] == preset and report['stages'] == [True]*5
    if capture:
        page.select_option('#theme', 'dark blue')
        page.screenshot(path=OUT / SHOTS[4], full_page=True)
    for fmt in ['json', 'csv']:
        with page.expect_download() as download:
            page.click('#' + fmt)
        data = download.value.path().read_text(encoding='utf-8-sig')
        if fmt == 'json':
            assert json.loads(data) == report
        else:
            row = next(csv.DictReader(data.splitlines()))
            assert all(row[k] == report[k] for k in ('presetId', 'code', 'owner', 'reviewer'))


def main():
    delivery()
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page(viewport={'width': 1440, 'height': 960})
        errors = []
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.goto((ROOT / 'regen.html').as_uri())
        check(page, 'rwd15kw', True)
        check(page, 'awd30kw', False)
        assert not errors, errors
        browser.close()


if __name__ == '__main__':
    main()
