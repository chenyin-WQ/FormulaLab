"""faults: page callbacks. signoff_selectors: field/action IDs to selectors."""
from pathlib import Path

from partflow50 import CHROME, contrast
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def inspect_stage(page):
    pairs = page.locator("#diagram svg").evaluate("""svg => {
      if (/NaN|undefined/.test(svg.outerHTML)) throw Error('Invalid SVG')
      const boxes=[], colors=new Map()
      for(const e of [document.body,...svg.querySelectorAll('text')]){
        const b=e.getBoundingClientRect()
        if(!b.width || !b.height) continue
        if(e!==document.body){
          for(const a of boxes)
            if(a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom)
              throw Error('SVG overlap: '+e.textContent)
          boxes.push(b)
        }
        const s=getComputedStyle(e)
        let bg='rgb(255, 255, 255)'
        for(let p=e;p;p=p.parentElement){
          const c=getComputedStyle(p).backgroundColor
          if(c!=='rgba(0, 0, 0, 0)'){bg=c;break}
        }
        const fg=e===document.body?s.color:s.fill
        colors.set(fg+bg,[fg,bg])
      }
      return [...colors.values()]
    }""")
    for pair in pairs:
        assert contrast(*pair) >= 4.5, pair


def run_standard_lab_qa(cfg):
    assert (ROOT / "方程式工坊.html").stat().st_size < 4_500_000
    tag = cfg["tag"]
    out = Path(cfg.get("out_dir", ROOT / "work" / f"{tag}_check"))
    out.mkdir(parents=True, exist_ok=True)
    n = cfg.get("steps_count", 5)
    shots = cfg.get("shots", ["s0_1440", "s0_fault", "s1", "s2", "s3", "s4_dark_blue", "s0_390"])
    fields = cfg.get("signoff_selectors", {})

    def selector(k):
        return fields.get(k, "#" + k)

    def shot(key):
        if base == ROOT and key in shots:
            page.screenshot(path=out / f"{tag}_{key}.png", full_page=True)

    def step(i):
        tab = page.locator(f'[data-step="{i}"]')
        tab.click()
        assert tab.get_attribute("aria-selected") == "true"

    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME, headless=True)
        for base in (ROOT, ROOT / "site"):
            errors = []
            page = browser.new_page(viewport={"width": 1440, "height": 900},
                                    offline=True, reduced_motion="reduce")
            page.set_default_timeout(6000)
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("request", lambda r: errors.append(r.url)
                    if r.url.startswith(("http:", "https:")) else None)
            page.goto((base / cfg["html_name"]).as_uri())
            presets = cfg.get("preset_selectors") or [
                f'[data-preset="{p.get_attribute("data-preset")}"]'
                for p in page.locator("[data-preset]").all()]
            assert presets
            for preset in presets:
                page.click(preset)
                assert page.get_attribute(preset, "aria-pressed") == "true"
                step(0)
                inspect_stage(page)
            page.click(presets[0])
            shot("s0_1440")
            faults = cfg.get("faults", [])
            for j, fault in enumerate(faults):
                assert fault(page) is not False
                inspect_stage(page)
                if not j:
                    shot("s0_fault")
                page.click(presets[0])
            if not faults:
                for bound in ("min", "max"):
                    page.locator('input[type="range"]').evaluate_all("""(xs,k)=>{
                      for(const x of xs){
                        x.value=x[k]
                        x.dispatchEvent(new Event('input'))
                      }
                    }""", bound)
                    inspect_stage(page)
                    if "红线" in page.inner_text("#status"):
                        break
                shot("s0_fault")
                page.click(presets[0])
            step(n - 1)
            values = dict(owner="D01", reviewer="S02", ownerRole="设计", reviewerRole="复核",
                          ownerNote="<b>QA</b>", reviewerNote="OK")
            for k, v in values.items():
                page.fill(selector(k), v)
            page.click(selector("sign"))
            relay = page.evaluate("JSON.parse(localStorage.fl_lab_relay_v1)")
            report = relay[cfg["relay_key"]]
            assert all(report[k] == v for k, v in values.items())
            for fmt in ("json", "csv"):
                with page.expect_download() as download:
                    page.click(selector(fmt))
                assert download.value.suggested_filename.endswith("." + fmt)
            for theme in ("", "blue", "dark", "dark blue"):
                page.select_option("#theme", theme)
                assert page.locator("body").get_attribute("class") == theme
                for i in range(n):
                    step(i)
                    for w in (320, 360, 390, 768, 980, 981, 1024, 1440):
                        page.set_viewport_size({"width": w, "height": 844})
                        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (theme, i, w)
                        inspect_stage(page)
                        if not theme and not i and w == 390:
                            shot("s0_390")
                    if not theme:
                        shot(f"s{i}")
                    if theme == "dark blue":
                        shot(f"s{i}_dark_blue")
            page.close()
            assert not errors, errors
            print(cfg["name"], base, "PASS")
        browser.close()
