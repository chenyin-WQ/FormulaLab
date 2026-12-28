from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    p=browser.new_page(offline=True)
    p.set_default_timeout(5000)
    p.goto((root/'work/v37/研读.html').as_uri())
    p.wait_for_function('v.readyState>=1')
    p.wait_for_function('v.textTracks[0].cues?.length>0')
    print('duration',p.evaluate('v.duration'),'cues',p.evaluate('v.textTracks[0].cues?.length'))
    assert p.evaluate('[...document.images].every(x=>x.naturalWidth>0)')
    for width in [360,1366]:
        p.set_viewport_size(dict(width=width,height=780))
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    for section in p.locator('section').all():
        a,b=map(float,[section.get_attribute('data-start'),section.get_attribute('data-end')])
        section.locator('[data-play]').click()
        p.wait_for_function('a=>!v.paused && v.currentTime>a && v.currentTime<a+3',arg=a)
        p.evaluate('b=>v.currentTime=b-.2',b)
        p.wait_for_function('v.paused')
        section.locator('[data-at]').first.click()
        p.wait_for_function('!v.seeking')
        assert abs(p.evaluate('v.currentTime')-float(section.locator('[data-at]').first.get_attribute('data-at')))<.1
    print('4 local clips and stills OK')
    browser.close()

