from pathlib import Path
from playwright.sync_api import sync_playwright
import tempfile,zipfile
root=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as td, sync_playwright() as pw:
    with zipfile.ZipFile(root/'方程式工坊-制动研读-仅本地.zip') as z:z.extractall(td)
    browser=pw.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe')
    for d,n in [(root/'work/v38/制动研读',51),(Path(td),50)]:
        page=browser.new_page(offline=True,viewport=dict(width=390,height=840))
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.goto((d/'index.html').as_uri())
        assert not errors,errors
        assert page.locator('.brake38 img').count()==n
        page.evaluate("document.querySelectorAll('.brake38 details').forEach(e=>e.open=true);document.querySelectorAll('.brake38 img').forEach(e=>e.loading='eager')")
        page.wait_for_function("[...document.querySelectorAll('.brake38 img')].every(e=>e.naturalWidth>0)",timeout=5000)
        assert page.evaluate("localBrake.flatMap(e=>e.cues).length===352&&innerWidth>=document.documentElement.scrollWidth")
        print(n,'frames + 352 cues OK')
        page.close()
    browser.close()
