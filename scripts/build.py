"""Build modular FormulaLab v11 into:
1. Deployable static directory: site/
2. Portable archive: 方程式工坊-静态网站.zip
3. Single-file offline bundle: 方程式工坊.html (with desktop PDF auto-linked if present)
"""
from pathlib import Path
import base64
import json
import re
import shutil
import zipfile

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
ASSETS = ROOT / "assets"

CSS_FILES = [
    "frontend/tokens/theme.css",
    "frontend/styles/layout.css",
    "frontend/styles/catalog.css",
    "frontend/styles/responsive.css",
    "frontend/styles/bulletins.css",
    "frontend/styles/motion.css",
    "frontend/styles/machining.css",
    "frontend/styles/ink-wash.css",
    "frontend/styles/explainer.css",
    "frontend/styles/onboarding.css",
    "frontend/styles/quiz.css",
    "frontend/styles/scrutineering.css",
    "frontend/styles/instruments.css",
]

JS_FILES = [
    "content/book-toc/toc.js",
    "content/book-toc/guides.js",
    "content/articles/articles.js",
    "content/videos/videos.js",
    "content/videos/explainers.js",
    "content/notices/notices.js",
    "content/bulletins/bulletins.js",
    "calculators/core/tools.js",
    "calculators/charts/charts.js",
    "frontend/patches/media-pdf.js",
    "content/machining/machining.js",
    "content/machining/instruments.js",
    "content/resources/sites.js",
    "frontend/components/ui.js",
    "frontend/components/calc-visuals.js",
    "frontend/components/explainer.js",
    "frontend/components/article-visuals.js",
    "frontend/pages/onboarding.js",
    "frontend/pages/quiz.js",
    "frontend/pages/series.js",
    "frontend/pages/importer.js",
    "frontend/pages/machining.js",
    "frontend/components/cad3d.js",
    "frontend/components/instruments-3d.js",
    "frontend/pages/instruments.js",
    "frontend/components/bulletins.js",
    "frontend/pages/home.js",
    "frontend/pages/articles.js",
    "frontend/components/scrutineering.js",
    "frontend/pages/topics.js",
    "frontend/pages/tools.js",
    "frontend/pages/videos.js",
    "frontend/pages/misc.js",
    "frontend/patches/motion.js",
    "frontend/app.js",
]

MEDIA = json.loads((ASSETS / "media_manifest.json").read_text("utf8"))
AUDIT = json.loads((ROOT / "scripts/machining-curator/sources_audit.json").read_text("utf8"))
IMAGE_ASSETS = [
    *(item["filename"] for item in MEDIA),
    "car.webp",
    "parts.webp",
    "garage.webp",
    "lessons.webp",
    "bulletin-1.webp",
    "bulletin-2.webp",
    "bulletin-3.webp",
    "bulletin-4.webp",
    "bulletin-5.webp",
]


def image_css(urls):
    rules = [f"--img-{Path(name).stem}:url('{url}');" for name, url in urls.items()]
    return ":root{\n" + "\n".join(rules) + "\n}\n"


def compact_js(source: str) -> str:
    """Keep template lines verbatim, including nested templates in interpolations."""
    lines = []
    # In a template, zero means literal text, positive depth means ${...}.
    depths = []
    tokens = re.compile(r"""//|(?:[=(,:!]|return)\s*/(?![/*])(?:\\.|\[(?:\\.|[^\]\\])*\]|[^/\\\n])+/[dgimsuvy]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[`{}]""")
    literal = re.compile(r"\\.|\$\{|`")
    for line in source.split("\n"):
        if not depths:
            line = line.lstrip()
            if not line or line.startswith("//"):
                continue
        lines.append(line)
        pos = 0
        while pos < len(line):
            raw = depths and depths[-1] == 0
            match = (literal if raw else tokens).search(line, pos)
            if not match:
                break
            pos = match.end()
            token = match[0]
            if raw:
                if token == "`":
                    depths.pop()
                elif token == "${":
                    depths[-1] = 1
            elif token == "//":
                break
            elif token == "`":
                depths.append(0)
            elif depths and token in ("{", "}"):
                depths[-1] += 1 if token == "{" else -1
    if depths:
        raise ValueError("Unbalanced template during JS compression")
    return "\n".join(lines) + "\n"


def build_static_site():
    assert len(set(IMAGE_ASSETS)) == len(IMAGE_ASSETS) == 34
    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir(parents=True, exist_ok=True)
    for img in IMAGE_ASSETS:
        shutil.copy2(ASSETS / img, SITE / img)

    bundle_css = "\n\n".join((ROOT / f).read_text("utf-8-sig") for f in CSS_FILES)
    plugin_js = [p.relative_to(ROOT).as_posix() for p in sorted((ROOT / "frontend/components/machines").glob("*.js"))]
    js_files = []
    for f in JS_FILES:
        js_files.append(f)
        if f == "frontend/components/instruments-3d.js":
            js_files.extend(plugin_js)
    bundle_js = "\n\n".join((ROOT / f).read_text("utf-8-sig") for f in js_files)
    refs = {r["id"]: dict(title=r["title"], url=r["url"], verifiedDate=r["fetchedDate"])
            for r in AUDIT if r["http"] == 200}
    rules = json.loads((ROOT / "content/videos/import-rules.json").read_text("utf8"))
    bundle_js = ("'use strict';\nconst mediaCredits = " + json.dumps(MEDIA, ensure_ascii=False)
                 + ";\nconst importRules = " + json.dumps(rules, ensure_ascii=False)
                 + ";\nconst machiningSources = " + json.dumps(refs, ensure_ascii=False) + ";\n" + bundle_js)
    for name in IMAGE_ASSETS:
        bundle_js = bundle_js.replace(f"url({name})", f"var(--img-{Path(name).stem})")
    bundle_js = compact_js(bundle_js)
    bundle_css = "\n".join(line.lstrip() for line in bundle_css.split("\n") if line.strip()) + "\n"
    (SITE / "app.css").write_text(image_css({n: n for n in IMAGE_ASSETS}) + bundle_css, "utf-8")
    (SITE / "app.js").write_text(bundle_js, "utf-8")

    tpl = (ROOT / "frontend/index.template.html").read_text("utf-8")
    html = (
        tpl.replace("<!--STYLES-->", '<link rel="stylesheet" href="app.css">')
        .replace("<!--SCRIPTS-->", '<script src="app.js"></script>')
    )
    (SITE / "index.html").write_text(html, "utf-8")

    zip_path = ROOT / "方程式工坊-静态网站.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(SITE.iterdir()):
            if f.is_file():
                z.write(f, f.name)
    return bundle_css, bundle_js, tpl, zip_path


def build_offline_single_file(bundle_css: str, bundle_js: str, tpl: str):
    uris = {}
    for name in IMAGE_ASSETS:
        data = base64.b64encode((ASSETS / name).read_bytes()).decode("ascii")
        uris[name] = f"data:image/webp;base64,{data}"

    asset_css = image_css(uris)
    inlined_js = bundle_js

    pdf = Path.home() / "Desktop" / "大学生方程式赛车设计.pdf"
    if pdf.exists():
        inlined_js = inlined_js.replace(
            "const localBook = '';", f"const localBook = '{pdf.as_uri()}';"
        )

    offline_html = (
        tpl.replace("<!--STYLES-->", f"<style>\n{asset_css}\n{bundle_css}\n</style>")
        .replace("<!--SCRIPTS-->", f"<script>\n{inlined_js}\n</script>")
    )
    out = ROOT / "方程式工坊.html"
    out.write_text(offline_html, "utf-8", newline="\n")
    return out


def main():
    bundle_css, bundle_js, tpl, zip_path = build_static_site()
    out = build_offline_single_file(bundle_css, bundle_js, tpl)
    size = out.stat().st_size
    if size > 4_160_000:
        raise ValueError(f"Offline HTML must be at most 4,160,000 bytes: {size:,} bytes")
    print(f"Built static site: {SITE}")
    print(f"Built zip archive: {zip_path} ({zip_path.stat().st_size / 1024:.1f} KB)")
    print(f"Built offline HTML: {out} ({size:,} bytes)")


if __name__ == "__main__":
    main()
