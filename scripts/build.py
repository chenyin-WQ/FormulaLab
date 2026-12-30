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
import subprocess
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
    "frontend/styles/study.css",
    "frontend/styles/exam.css",
]

JS_FILES = [
    "content/book-toc/toc.js",
    "content/book-toc/guides.js",
    "content/articles/articles.js",
    "content/articles/user-reading.js",
    "content/knowledge/exam-data.js",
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
    "content/video-notes/catalog.js",
    "content/knowledge/problems.js",
    "frontend/components/study-lab.js",
    "content/video-notes/brake.js",
    "frontend/components/brake-study.js",
    "content/knowledge/centerlines.js",
    "frontend/components/side-design.js",
    "frontend/pages/learning.js",
    "frontend/components/hub-check.js",
    "frontend/pages/study.js",
    "content/knowledge/practice.js",
    "frontend/patches/motion.js",
    "frontend/components/chassis-iso.js",
    "frontend/components/exam-diagrams.js",
    "frontend/components/exam-vehicle-diagrams.js",
    "frontend/components/exam-rush.js",
    "frontend/pages/exam.js",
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
            # Keep quoted data intact. Skip templates, regexes and comments.
            if '/' not in line and '`' not in line:
                line = re.sub(r'''("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|([,;:]) +''',
                              lambda m: m[1] or m[2], line)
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


def editorial(source):
    from knowledge.review import assess
    reviews = json.loads((ROOT / "content/knowledge/editorial.json").read_text("utf8"))
    baseline = json.loads((ROOT / "content/video-notes/structure.review.json").read_text("utf8"))
    reviews["art-05"] = dict(baseline, anchor="§1、3、4")
    import hashlib
    original = hashlib.sha256((ROOT / "content/articles/articles.js").read_bytes()).hexdigest()
    compact = {}
    for key, record in reviews.items():
        for old, new in record.get("changes", []):
            before = json.dumps(old, ensure_ascii=False)
            if source.count(before) != 1:
                raise ValueError((key, old))
            source = source.replace(before, json.dumps(new, ensure_ascii=False))
        raw = ROOT / f"work/v37/sources/article{int(key[-2:])}.raw"
        known = record.get("sha256", baseline["hashes"]["work/v37/sources/article5.raw"])
        if original != baseline["hashes"]["content/articles/articles.js"] or (
                raw.exists() and hashlib.sha256(raw.read_bytes()).hexdigest() != known):
            record = dict(record, conflicts=["旧稿或来源已变更，需重新核验"])
        status = assess(record)
        label = status["grade"] + " · " + str(status["score"]) if status["grade"] else ("未通过" if record.get("veto") else "待核验")
        compact[key] = [label, record["anchor"], [[k,v["points"],v["basis"]] for k,v in record["scores"].items()],
                        record.get("veto") or " ".join(record.get("conflicts", []))]
    return "const articleReview=" + json.dumps(compact, ensure_ascii=False, separators=(",",":")) + ";\n" + source


def compact_css(source):
    # Keep strings intact and preserve selector/operand spacing.
    pattern = r'''("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|/\*.*?\*/|\s*(;\s*}|[{};,])\s*'''
    return re.sub(pattern, lambda m: m[1] or (m[2][-1] if m[2] else " "), source, flags=re.S)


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
        if f == "frontend/pages/instruments.js":
            js_files.extend(plugin_js)
    bundle_js = "\n\n".join((ROOT / f).read_text("utf-8-sig") for f in js_files)
    bundle_js = editorial(bundle_js)
    refs = {r["id"]: dict(title=r["title"], url=r["url"], verifiedDate=r["fetchedDate"])
            for r in AUDIT if r["http"] == 200}
    rules = json.loads((ROOT / "content/videos/import-rules.json").read_text("utf8"))
    exam_raw = json.loads((ROOT / "content/knowledge/exam-raw.json").read_text("utf8"))
    bundle_js = ("'use strict';\nconst mediaCredits = " + json.dumps(MEDIA, ensure_ascii=False, separators=(",", ":"))
                 + ";\nconst importRules = " + json.dumps(rules, ensure_ascii=False, separators=(",", ":"))
                 + ";\nconst machiningSources = " + json.dumps(refs, ensure_ascii=False, separators=(",", ":"))
                 + ";\nconst examRawClauses = " + json.dumps(exam_raw, ensure_ascii=False, separators=(",", ":")) + ";\n" + bundle_js)
    for name in IMAGE_ASSETS:
        bundle_js = bundle_js.replace(f"url({name})", f"var(--img-{Path(name).stem})")
    # Keep a separator but remove redundant indentation before HTML/SVG tags.
    bundle_js = re.sub(r"(?m)^ {2,}(?=</?[A-Za-z])", " ", compact_js(bundle_js))
    bundle_js = re.sub(
        r">\n[ \t]*(?=[A-Za-z0-9\u4e00-\u9fff<])",
        ">",
        bundle_js,
    )
    bundle_css = "\n".join(line.lstrip() for line in bundle_css.split("\n") if line.strip()) + "\n"
    bundle_css = compact_css(bundle_css)
    (SITE / "app.css").write_text(image_css({n: n for n in IMAGE_ASSETS}) + bundle_css, "utf-8")
    (SITE / "app.js").write_text(bundle_js, "utf-8")

    tpl = (ROOT / "frontend/index.template.html").read_text("utf-8")
    html = (
        tpl.replace("<!--STYLES-->", '<link rel="stylesheet" href="app.css">')
        .replace("<!--SCRIPTS-->", '<script src="app.js"></script>')
    )
    (SITE / "index.html").write_text(html, "utf-8")

    shared_js = ROOT / "frontend/lab-shared.js"
    lab = ROOT / "frontend/layout"
    data = [ROOT / "content/knowledge/centerlines.js", lab / "data.js"]
    logic = [lab / name for name in ("layout.js", "render.js", "ui.js")]
    page = (lab / "layout.html").read_text("utf-8-sig")
    for token, paths in (("/*DATA*/", data), ("/*LOGIC*/", [shared_js, *logic])):
        page = page.replace(token, "\n".join(p.read_text("utf-8-sig") for p in paths))
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "layout.html").write_text(page.replace("/*MAIN*/", main), "utf-8", newline="\n")

    wheel = ROOT / "frontend/wheel"
    shared_css = page.split("<style>", 1)[1].split("</style>", 1)[0]
    lesson = (wheel / "wheel.html").read_text("utf-8-sig")
    sources = (shared_js, "model.js", "scene.js", "course.js", "ui.js")
    logic = "\n".join((wheel / name).read_text("utf-8-sig") for name in sources)
    lesson = lesson.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "wheel.html").write_text(lesson.replace("/*MAIN*/", main), "utf-8", newline="\n")

    handoff = ROOT / "frontend/handoff"
    def read_js(folder, names):
        return "\n".join((folder / name).read_text("utf-8-sig") for name in names)

    # Recompute legacy file results with the original engines in private scopes.
    def adapter(name, src, meta):
        return (f"const {name}Engine=(()=>{{\n" + src +
                "\nreturn {fields, stages, evaluate(p){Object.assign(q,p);return solve()},meta:" +
                meta + "};})();\n")

    legacy = adapter("layout", read_js(lab, ["layout.js"]),
        "{units:'mm, °, mm², mm⁴, m（采样长）, kg',status:'仅当前参数，非连续扫掠记录，非认证'}")
    legacy += adapter("wheel", read_js(wheel, ["model.js", "course.js"]),
        "{units:'mm / ° / N / N·m',pathsOrder:'内前、外前、内后、外后',pending:pending.map(item=>({item,status:'待实测',evidence:''}))}")
    src = read_js(handoff, [shared_js, "rows.js", "records.js", "draw.js", "course.js", "ui.js", "io.js"])
    logic = "\n".join(p.read_text("utf-8-sig") for p in data) + "\n" + legacy + src
    template = (handoff / "handoff.html").read_text("utf-8-sig")
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "handoff.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    suspension = ROOT / "frontend/suspension"
    template = (suspension / "suspension.html").read_text("utf-8-sig")
    logic = read_js(suspension, [shared_js, "geometry.js", "view.js", "ui.js", "roll-model.js", "roll.js"])
    template = template.replace("/*ROLL_STYLE*/", (suspension / "roll.css").read_text("utf8"))
    template = template.replace("<!--ROLL-->", (suspension / "roll.html").read_text("utf8"))
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "suspension.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    partflow = ROOT / "frontend/partflow"
    template = (partflow / "partflow.html").read_text("utf-8-sig")
    logic = read_js(partflow, [shared_js, "cases.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "partflow.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    evpack = ROOT / "frontend/evpack"
    template = (evpack / "evpack.html").read_text("utf-8-sig")
    logic = read_js(evpack, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "evpack.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    aero = ROOT / "frontend/aero"
    template = (aero / "aero.html").read_text("utf-8-sig")
    logic = read_js(aero, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "aero.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    brake = ROOT / "frontend/brake"
    template = (brake / "brake.html").read_text("utf-8-sig")
    logic = read_js(brake, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "brake.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    powertrain = ROOT / "frontend/powertrain"
    template = (powertrain / "powertrain.html").read_text("utf-8-sig")
    logic = read_js(powertrain, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "powertrain.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    testing = ROOT / "frontend/testing"
    template = (testing / "testing.html").read_text("utf-8-sig")
    logic = read_js(testing, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "testing.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    static = ROOT / "frontend/static"
    template = (static / "static.html").read_text("utf-8-sig")
    logic = read_js(static, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "static.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    composites = ROOT / "frontend/composites"
    template = (composites / "composites.html").read_text("utf-8-sig")
    logic = read_js(composites, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "composites.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    electronics = ROOT / "frontend/electronics"
    template = (electronics / "electronics.html").read_text("utf-8-sig")
    logic = read_js(electronics, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "electronics.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    scrut = ROOT / "frontend/scrut"
    template = (scrut / "scrut.html").read_text("utf-8-sig")
    logic = read_js(scrut, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "scrut.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    workshop = ROOT / "frontend/workshop"
    template = (workshop / "workshop.html").read_text("utf-8-sig")
    logic = read_js(workshop, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "workshop.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    autonomous = ROOT / "frontend/autonomous"
    template = (autonomous / "autonomous.html").read_text("utf-8-sig")
    logic = read_js(autonomous, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "autonomous.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    steering = ROOT / "frontend/steering"
    template = (steering / "steering.html").read_text("utf-8-sig")
    logic = read_js(steering, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "steering.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    iad = ROOT / "frontend/iad"
    template = (iad / "iad.html").read_text("utf-8-sig")
    logic = read_js(iad, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "iad.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    ergo = ROOT / "frontend/ergo"
    template = (ergo / "ergo.html").read_text("utf-8-sig")
    logic = read_js(ergo, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "ergo.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    tire = ROOT / "frontend/tire"
    template = (tire / "tire.html").read_text("utf-8-sig")
    logic = read_js(tire, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "tire.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    telemetry = ROOT / "frontend/telemetry"
    template = (telemetry / "telemetry.html").read_text("utf-8-sig")
    logic = read_js(telemetry, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "telemetry.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    drivetrain = ROOT / "frontend/drivetrain"
    template = (drivetrain / "drivetrain.html").read_text("utf-8-sig")
    logic = read_js(drivetrain, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "drivetrain.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    stiffness = ROOT / "frontend/stiffness"
    template = (stiffness / "stiffness.html").read_text("utf-8-sig")
    logic = read_js(stiffness, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "stiffness.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    pitops = ROOT / "frontend/pitops"
    template = (pitops / "pitops.html").read_text("utf-8-sig")
    logic = read_js(pitops, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "pitops.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    mastery = ROOT / "frontend/mastery"
    template = (mastery / "mastery.html").read_text("utf-8-sig")
    logic = read_js(mastery, [shared_js, "catalog.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "mastery.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    thermal = ROOT / "frontend/thermal"
    template = (thermal / "thermal.html").read_text("utf-8-sig")
    logic = read_js(thermal, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "thermal.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    intake = ROOT / "frontend/intake"
    template = (intake / "intake.html").read_text("utf-8-sig")
    logic = read_js(intake, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "intake.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    weight = ROOT / "frontend/weight"
    template = (weight / "weight.html").read_text("utf-8-sig")
    logic = read_js(weight, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "weight.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    for lab_name in ("cooling", "harness", "setup", "gearbox", "damper", "costbom", "safety", "weldjig", "dynoecu", "regen", "judge"):
        folder_src = ROOT / "frontend" / lab_name
        template = (folder_src / f"{lab_name}.html").read_text("utf-8-sig")
        logic = read_js(folder_src, [shared_js, "presets.js", "model.js", "view.js", "ui.js"])
        ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
        for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
            (folder / f"{lab_name}.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    labs = ROOT / "frontend/labs"
    template = (labs / "labs.html").read_text("utf-8-sig")
    logic = read_js(labs, [shared_js, "catalog.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "labs.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    atlas = ROOT / "frontend/atlas"
    template = (atlas / "atlas.html").read_text("utf-8-sig")
    atlas_data_src = (atlas / "data.js").read_text("utf-8-sig")
    atlas_rules = set(re.findall(r"plate\(\d+,'([^']+)'", atlas_data_src))
    atlas_raw = {k: exam_raw[k] for k in sorted(atlas_rules) if k in exam_raw}
    atlas_raw_js = "const atlasRawClauses=" + json.dumps(atlas_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    logic = atlas_raw_js + read_js(atlas, [shared_js, "data.js", "render.js", "ui.js"])
    ready = template.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "atlas.html").write_text(ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    template_dir = ROOT / "frontend/template"
    tmpl_html = (template_dir / "template.html").read_text("utf-8-sig")
    tmpl_raw_js = "const templateRawClauses=" + json.dumps(exam_raw["T5.1.1"], ensure_ascii=False, separators=(",", ":")) + ";\n"
    tmpl_logic = tmpl_raw_js + read_js(template_dir, [shared_js, "scenarios.js", "render.js", "ui.js"])
    tmpl_ready = tmpl_html.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", tmpl_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "template.html").write_text(tmpl_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    vatlas = ROOT / "frontend/vehicle-atlas"
    vtpl = (vatlas / "vehicle-atlas.html").read_text("utf-8-sig")
    vdata_src = (vatlas / "data.js").read_text("utf-8-sig")
    vrules = set(re.findall(r"plate\(\d+,'([^']+)'", vdata_src))
    vraw = {k: exam_raw[k] for k in sorted(vrules) if k in exam_raw}
    vraw_js = "const vehicleAtlasRawClauses=" + json.dumps(vraw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    vlogic = vraw_js + read_js(vatlas, [shared_js, "data.js", "render.js", "ui.js"])
    vready = vtpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", vlogic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "vehicle-atlas.html").write_text(vready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    materials = ROOT / "frontend/materials"
    mtpl = (materials / "materials.html").read_text("utf-8-sig")
    mat_keys = ["T1.3.1","T2.6.1","T2.7.1","T4.4.1","T4.5.1","T4.7.1","T4.22.1","T4.24.1","T4.31.1","T6.1.2","T6.4.1","T6.7.1","T11.1.1","M1.1.1","M6.1.1","EV5.1.1"]
    mat_raw = {k: exam_raw[k] for k in mat_keys if k in exam_raw}
    mat_raw_js = "const materialsRawClauses=" + json.dumps(mat_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    mlogic = mat_raw_js + read_js(materials, [shared_js, "data.js", "ui.js"])
    mready = mtpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", mlogic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "materials.html").write_text(mready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    frame_order = ROOT / "frontend/frame-order"
    fo_tpl = (frame_order / "frame-order.html").read_text("utf-8-sig")
    fo_center = (ROOT / "content/knowledge/centerlines.js").read_text("utf-8-sig")
    fo_keys = ["T4.1.1","T4.4.1","T4.10.5","T4.11.1","T4.12.4","T4.13.3","T4.20.1","T4.22.1","T4.27.2","T5.1.1"]
    fo_raw = {k: exam_raw[k] for k in fo_keys if k in exam_raw}
    fo_raw_js = "const frameOrderRawClauses=" + json.dumps(fo_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    fo_logic = fo_center + "\n" + fo_raw_js + read_js(frame_order, [shared_js, "scenes.js", "studio.js", "ui.js"])
    fo_ready = fo_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", fo_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "frame-order.html").write_text(fo_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    scrut_anim = ROOT / "frontend/scrut-anim"
    sa_tpl = (scrut_anim / "scrut-anim.html").read_text("utf-8-sig")
    sa_keys = ["T3.4.1","T3.6.1","T4.12.4","T4.27.2","T5.3.1"]
    sa_raw = {k: exam_raw[k] for k in sa_keys if k in exam_raw}
    sa_raw_js = "const scrutAnimRawClauses=" + json.dumps(sa_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    sa_logic = sa_raw_js + read_js(scrut_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    sa_ready = sa_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", sa_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "scrut-anim.html").write_text(sa_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    tt_atlas = ROOT / "frontend/tt-atlas"
    tt_tpl = (tt_atlas / "tt-atlas.html").read_text("utf-8-sig")
    tt_keys = ["T8.1.1","T8.3.1","T7.1.1","T7.3.1","T12.6.1","T9.1.1","T9.3.1","T11.1.1","T10.1.1","T12.1.1","T12.7.2","T12.11.1","T13.1.2","T14.1.2","T15.1.1","T15.5.1"]
    tt_raw = {k: exam_raw[k] for k in tt_keys if k in exam_raw}
    tt_raw_js = "const ttAtlasRawClauses=" + json.dumps(tt_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    tt_logic = tt_raw_js + read_js(tt_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    tt_ready = tt_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", tt_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "tt-atlas.html").write_text(tt_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    ev_anim = ROOT / "frontend/ev-anim"
    ev_tpl = (ev_anim / "ev-anim.html").read_text("utf-8-sig")
    ev_keys = ["EV5.3.1", "EV4.6.1", "EV6.1.1", "EV6.2.1", "AV1.1.1", "AV2.3.1"]
    ev_raw = {k: exam_raw[k] for k in ev_keys}
    ev_raw_js = "const evAnimRawClauses=" + json.dumps(ev_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    ev_logic = ev_raw_js + read_js(ev_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    ev_ready = ev_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", ev_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "ev-anim.html").write_text(ev_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    cheat = ROOT / "frontend/cheat-sheet"
    cheat_tpl = (cheat / "cheat-sheet.html").read_text("utf-8-sig")
    cheat_data = read_js(cheat, ["data.js"])
    cheat_keys = set(re.findall(r"\b[A-Z]+\d+(?:\.\d+)+\b", cheat_data))
    cheat_raw = {k: items for k, items in exam_raw.items() if k in cheat_keys}
    if not cheat_raw:
        raise ValueError("No exam-raw clauses found in cheat-sheet/data.js")
    cheat_raw_js = "const cheatRawClauses=" + json.dumps(cheat_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    cheat_logic = cheat_raw_js + read_js(cheat, [shared_js, "data.js", "ui.js"])
    cheat_ready = cheat_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", cheat_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "cheat-sheet.html").write_text(cheat_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    cv_anim = ROOT / "frontend/cv-anim"
    cv_tpl = (cv_anim / "cv-anim.html").read_text("utf-8-sig")
    cv_keys = ["CV1.1.1", "CV2.1.1", "CV1.8.1", "T7.1.1", "T12.6.1"]
    cv_raw = {k: exam_raw[k] for k in cv_keys}
    cv_raw_js = "const cvAnimRawClauses=" + json.dumps(cv_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    cv_logic = cv_raw_js + read_js(cv_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    cv_ready = cv_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", cv_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "cv-anim.html").write_text(cv_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    scoring = ROOT / "frontend/scoring-sim"
    scoring_tpl = (scoring / "scoring-sim.html").read_text("utf-8-sig")
    scoring_keys = ["D1.1.1", "D5.2.1", "D6.4.1", "D7.2.1", "D8.18.1", "D9.1.1"]
    scoring_raw = {k: exam_raw[k] for k in scoring_keys}
    scoring_raw_js = "const scoringRawClauses=" + json.dumps(scoring_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    scoring_logic = scoring_raw_js + read_js(scoring, [shared_js, "data.js", "ui.js"])
    scoring_ready = scoring_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", scoring_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "scoring-sim.html").write_text(scoring_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    vd_anim = ROOT / "frontend/vd-anim"
    vd_tpl = (vd_anim / "vd-anim.html").read_text("utf-8-sig")
    vd_logic = read_js(vd_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    vd_ready = vd_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", vd_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "vd-anim.html").write_text(vd_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    ses_atlas = ROOT / "frontend/ses-atlas"
    ses_tpl = (ses_atlas / "ses-atlas.html").read_text("utf-8-sig")
    ses_keys = ["T4.31.1", "M1.1.1", "M2.1.1", "M6.1.1", "T4.5.1", "T4.7.1"]
    ses_raw = {k: exam_raw[k] for k in ses_keys}
    ses_raw_js = "const sesAtlasRawClauses=" + json.dumps(ses_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    ses_logic = ses_raw_js + read_js(ses_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    ses_ready = ses_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", ses_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "ses-atlas.html").write_text(ses_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    aero_anim = ROOT / "frontend/aero-anim"
    aero_tpl = (aero_anim / "aero-anim.html").read_text("utf-8-sig")
    aero_raw = {k: exam_raw[k] for k in ("T8.1.1", "T8.3.1", "T9.1.1", "T9.3.1")}
    aero_raw_js = "const aeroAnimRawClauses=" + json.dumps(aero_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    aero_logic = aero_raw_js + read_js(aero_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    aero_ready = aero_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", aero_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "aero-anim.html").write_text(aero_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    machining_atlas = ROOT / "frontend/machining-atlas"
    machining_tpl = (machining_atlas / "machining-atlas.html").read_text("utf-8-sig")
    machining_logic = read_js(machining_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    machining_ready = machining_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", machining_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "machining-atlas.html").write_text(machining_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    static_anim = ROOT / "frontend/static-anim"
    static_tpl = (static_anim / "static-anim.html").read_text("utf-8-sig")
    static_raw = {k: exam_raw[k] for k in ("S1.1", "S2.2.1", "S3.1.1", "S3.1.2", "S4.3.1", "S6.2.1")}
    static_raw_js = "const staticAnimRawClauses=" + json.dumps(static_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    static_logic = static_raw_js + read_js(static_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    static_ready = static_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", static_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "static-anim.html").write_text(static_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    class_diff = ROOT / "frontend/class-diff"
    diff_tpl = (class_diff / "class-diff.html").read_text("utf-8-sig")
    diff_keys = (
        "CV1.1.1", "CV2.1.1", "CV1.8.1", "EV1.1.1", "EV4.6.1", "EV5.3.1", "EV6.1.1",
        "AV1.1.1", "AV2.3.1", "D1.1.1", "D5.2.1", "D6.4.1", "D7.2.1", "D8.18.1",
        "D9.1.1", "T3.6.1", "T7.1.1", "T12.6.1",
    )
    diff_raw = {k: exam_raw[k] for k in diff_keys}
    diff_raw_js = "const classDiffRawClauses=" + json.dumps(diff_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    diff_logic = diff_raw_js + read_js(class_diff, [shared_js, "data.js", "ui.js"])
    diff_ready = diff_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", diff_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "class-diff.html").write_text(diff_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    tracks = ROOT / "frontend/role-tracks"
    tracks_tpl = (tracks / "role-tracks.html").read_text("utf-8-sig")
    tracks_logic = read_js(tracks, [shared_js, "data.js", "ui.js"])
    tracks_ready = tracks_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", tracks_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "role-tracks.html").write_text(tracks_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    wiring_anim = ROOT / "frontend/wiring-anim"
    wiring_tpl = (wiring_anim / "wiring-anim.html").read_text("utf-8-sig")
    wiring_raw = {k: exam_raw[k] for k in ("EV4.2.1", "EV6.1.1", "T12.6.1")}
    wiring_raw_js = "const wiringAnimRawClauses=" + json.dumps(wiring_raw, ensure_ascii=False, separators=(",", ":")) + ";\n"
    wiring_logic = wiring_raw_js + read_js(wiring_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    wiring_ready = wiring_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", wiring_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "wiring-anim.html").write_text(wiring_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    composites_anim = ROOT / "frontend/composites-anim"
    composites_tpl = (composites_anim / "composites-anim.html").read_text("utf-8-sig")
    composites_logic = read_js(composites_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    composites_ready = composites_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", composites_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "composites-anim.html").write_text(composites_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    formula_sheet = ROOT / "frontend/formula-sheet"
    formula_tpl = (formula_sheet / "formula-sheet.html").read_text("utf-8-sig")
    formula_logic = read_js(formula_sheet, [shared_js, "data.js", "ui.js"])
    formula_ready = formula_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", formula_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "formula-sheet.html").write_text(formula_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    thermal_anim = ROOT / "frontend/thermal-anim"
    thermal_tpl = (thermal_anim / "thermal-anim.html").read_text("utf-8-sig")
    thermal_logic = read_js(thermal_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    thermal_ready = thermal_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", thermal_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "thermal-anim.html").write_text(thermal_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    fatigue_atlas = ROOT / "frontend/fatigue-atlas"
    fatigue_tpl = (fatigue_atlas / "fatigue-atlas.html").read_text("utf-8-sig")
    fatigue_logic = read_js(fatigue_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    fatigue_ready = fatigue_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", fatigue_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "fatigue-atlas.html").write_text(fatigue_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    suspension_anim = ROOT / "frontend/suspension-anim"
    suspension_tpl = (suspension_anim / "suspension-anim.html").read_text("utf-8-sig")
    suspension_logic = read_js(suspension_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    suspension_ready = suspension_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", suspension_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "suspension-anim.html").write_text(suspension_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    drivetrain_anim = ROOT / "frontend/drivetrain-anim"
    drivetrain_tpl = (drivetrain_anim / "drivetrain-anim.html").read_text("utf-8-sig")
    drivetrain_logic = read_js(drivetrain_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    drivetrain_ready = drivetrain_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", drivetrain_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "drivetrain-anim.html").write_text(drivetrain_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    testing_atlas = ROOT / "frontend/testing-atlas"
    testing_tpl = (testing_atlas / "testing-atlas.html").read_text("utf-8-sig")
    testing_logic = read_js(testing_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    testing_ready = testing_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", testing_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "testing-atlas.html").write_text(testing_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    ergo_anim = ROOT / "frontend/ergo-anim"
    ergo_tpl = (ergo_anim / "ergo-anim.html").read_text("utf-8-sig")
    ergo_logic = read_js(ergo_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    ergo_ready = ergo_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", ergo_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "ergo-anim.html").write_text(ergo_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    glossary = ROOT / "frontend/glossary"
    glossary_tpl = (glossary / "glossary.html").read_text("utf-8-sig")
    glossary_logic = read_js(glossary, [shared_js, "data.js", "ui.js"])
    glossary_ready = glossary_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", glossary_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "glossary.html").write_text(glossary_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    brake_anim = ROOT / "frontend/brake-anim"
    brake_tpl = (brake_anim / "brake-anim.html").read_text("utf-8-sig")
    brake_logic = read_js(brake_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    brake_ready = brake_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", brake_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "brake-anim.html").write_text(brake_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    checklist = ROOT / "frontend/scrut-checklist"
    checklist_tpl = (checklist / "scrut-checklist.html").read_text("utf-8-sig")
    checklist_logic = read_js(checklist, [shared_js, "data.js", "ui.js"])
    checklist_ready = checklist_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", checklist_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "scrut-checklist.html").write_text(checklist_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    fsac_anim = ROOT / "frontend/fsac-anim"
    fsac_tpl = (fsac_anim / "fsac-anim.html").read_text("utf-8-sig")
    fsac_logic = read_js(fsac_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    fsac_ready = fsac_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", fsac_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "fsac-anim.html").write_text(fsac_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    weld_anim = ROOT / "frontend/weld-anim"
    weld_tpl = (weld_anim / "weld-anim.html").read_text("utf-8-sig")
    weld_logic = read_js(weld_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    weld_ready = weld_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", weld_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "weld-anim.html").write_text(weld_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    cost_atlas = ROOT / "frontend/cost-atlas"
    cost_tpl = (cost_atlas / "cost-atlas.html").read_text("utf-8-sig")
    cost_logic = read_js(cost_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    cost_ready = cost_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", cost_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "cost-atlas.html").write_text(cost_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    tire_anim = ROOT / "frontend/tire-anim"
    tire_tpl = (tire_anim / "tire-anim.html").read_text("utf-8-sig")
    tire_logic = read_js(tire_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    tire_ready = tire_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", tire_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "tire-anim.html").write_text(tire_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    power_atlas = ROOT / "frontend/power-atlas"
    power_tpl = (power_atlas / "power-atlas.html").read_text("utf-8-sig")
    power_logic = read_js(power_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    power_ready = power_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", power_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "power-atlas.html").write_text(power_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    ecu_anim = ROOT / "frontend/ecu-anim"
    ecu_tpl = (ecu_anim / "ecu-anim.html").read_text("utf-8-sig")
    ecu_logic = read_js(ecu_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    ecu_ready = ecu_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", ecu_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "ecu-anim.html").write_text(ecu_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    design_atlas = ROOT / "frontend/design-atlas"
    design_tpl = (design_atlas / "design-atlas.html").read_text("utf-8-sig")
    design_logic = read_js(design_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    design_ready = design_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", design_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "design-atlas.html").write_text(design_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    lap_sim = ROOT / "frontend/lap-sim"
    lap_tpl = (lap_sim / "lap-sim.html").read_text("utf-8-sig")
    lap_logic = read_js(lap_sim, [shared_js, "data.js", "ui.js"])
    lap_ready = lap_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", lap_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "lap-sim.html").write_text(lap_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    aero_atlas = ROOT / "frontend/aero-atlas"
    aero_tpl = (aero_atlas / "aero-atlas.html").read_text("utf-8-sig")
    aero_logic = read_js(aero_atlas, [shared_js, "data.js", "render.js", "ui.js"])
    aero_ready = aero_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", aero_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "aero-atlas.html").write_text(aero_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    damper_anim = ROOT / "frontend/damper-anim"
    damper_tpl = (damper_anim / "damper-anim.html").read_text("utf-8-sig")
    damper_logic = read_js(damper_anim, [shared_js, "scenes.js", "studio.js", "ui.js"])
    damper_ready = damper_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", damper_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "damper-anim.html").write_text(damper_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    import zlib
    mech_rules = ROOT / "frontend/mech-rules"
    mech_tpl = (mech_rules / "mech-rules.html").read_text("utf-8-sig")
    mech_raw = (ROOT / "content/knowledge/mech-rules.json").read_text("utf-8-sig")
    mech_comp = zlib.compressobj(9, zlib.DEFLATED, -15)
    mech_b64 = base64.b64encode(mech_comp.compress(mech_raw.encode("utf8")) + mech_comp.flush()).decode("ascii")
    mech_inflate = (ROOT / "frontend/patches/inflate.js").read_text("utf-8-sig")
    mech_data_js = mech_inflate + f'\nconst mechRulesData=_unpackB64("{mech_b64}");\n'
    mech_logic = read_js(mech_rules, [shared_js]) + "\n" + mech_data_js + "\n" + read_js(mech_rules, ["ui.js"])
    mech_ready = mech_tpl.replace("/*THEME*/", shared_css).replace("/*LOGIC*/", mech_logic)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "mech-rules.html").write_text(mech_ready.replace("/*MAIN*/", main), "utf-8", newline="\n")

    from review import review_page
    review_html = review_page(ROOT, shared_css, legacy)
    for folder, main in ((SITE, "index.html"), (ROOT, "方程式工坊.html")):
        (folder / "review.html").write_text(review_html.replace("/*MAIN*/", main), "utf-8", newline="\n")

    for name in ("FSC2026_抢车号规则复习.epub", "FSC2026_抢车号规则复习.txt"):
        shutil.copy2(ROOT / name, SITE / name)
    shutil.copy2(ROOT / "原始依据/2026赛事规则_答题版.pdf", SITE / "2026赛事规则_答题版.pdf")
    zip_path = ROOT / "方程式工坊-静态网站.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        for f in sorted(SITE.iterdir()):
            if f.is_file():
                z.write(f, f.name)
    return bundle_css, bundle_js, tpl, zip_path


def _pack_offline_data(inlined_js: str, node: str) -> str:
    """Losslessly pack standalone JSON data constants into RFC 1951 deflate-raw + base64
    decoded synchronously by frontend/patches/inflate.js during single-file startup.
    """
    import zlib

    exam_raw_obj = json.loads((ROOT / "content/knowledge/exam-raw.json").read_text("utf8"))
    raw_exam_book = (ROOT / "content/knowledge/exam-data.js").read_text("utf-8-sig")
    raw_inst = (ROOT / "content/machining/instruments.js").read_text("utf-8-sig")
    raw_videos = (ROOT / "content/videos/videos.js").read_text("utf-8-sig")
    raw_toc = (ROOT / "content/book-toc/toc.js").read_text("utf-8-sig")
    raw_articles_post = editorial((ROOT / "content/articles/articles.js").read_text("utf-8-sig"))
    art_body = raw_articles_post.split(";\n", 1)[1]

    dump_script = "\n".join([
        raw_exam_book,
        raw_inst,
        raw_videos,
        raw_toc,
        art_body,
        "console.log(JSON.stringify({examBook,instruments,gaugeCases,videos,toc,icons,chapterMeta,articles}));",
    ])
    dumped = subprocess.run(
        [node], input=dump_script.encode("utf8"), stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True
    ).stdout.decode("utf8")
    data_map = json.loads(dumped)
    data_map["examRawClauses"] = exam_raw_obj

    names = ["examRawClauses", "examBook", "instruments", "gaugeCases", "videos", "toc", "icons", "chapterMeta", "articles"]
    payload_bytes = json.dumps([data_map[k] for k in names], ensure_ascii=False, separators=(",", ":")).encode("utf8")
    comp = zlib.compressobj(9, zlib.DEFLATED, -15)
    b64 = base64.b64encode(comp.compress(payload_bytes) + comp.flush()).decode("ascii")
    inflate_src = (ROOT / "frontend/patches/inflate.js").read_text("utf-8-sig")
    unpack_block = inflate_src + f"\nconst [{','.join(names)}]=_unpackB64(\"{b64}\");\n"

    def replace_span(text: str, start_pat: str, end_pat: str, replacement: str, label: str) -> str:
        m1 = re.search(start_pat, text, re.M)
        assert m1, f"Missing start marker for {label}"
        m2 = re.search(end_pat, text[m1.start():], re.M)
        assert m2, f"Missing end marker for {label}"
        end_idx = m1.start() + m2.start()
        return text[:m1.start()] + replacement + text[end_idx:]

    out = replace_span(inlined_js, r"^const examRawClauses = ", r"^const articleReview=", unpack_block, "examRawClauses")
    out = replace_span(out, r"^const toc = ", r"^const guides = ", "", "toc")
    out = replace_span(out, r"^const articles = ", r"^const userReading = ", "", "articles")
    out = replace_span(out, r'^const examBook=\{"title":"抢车号', r"^const videos = ", "", "examBook")
    out = replace_span(out, r"^const videos = ", r"^const videoExplainers = ", "", "videos")
    out = replace_span(out, r"^const instruments = ", r"^const siteCategories = ", "", "instruments")
    return out


def build_offline_single_file(bundle_css: str, bundle_js: str, tpl: str):
    uris = {}
    for name in IMAGE_ASSETS:
        data = base64.b64encode((ASSETS / name).read_bytes()).decode("ascii")
        uris[name] = f"data:image/webp;base64,{data}"

    asset_css = image_css(uris)
    # Collapse indentation before markup, retaining at least one space between inline nodes.
    inlined_js = bundle_js
    # Keep quoted CSS strings and significant selector spaces intact.
    bundle_css = re.sub(r"""("[^"\n]*"|'[^'\n]*')| *([{};,>~]) *|(:) +|:0px\b| 0px\b""",
                        lambda m: m[1] or m[2] or m[3] or (":0" if m[0].startswith(":") else " 0"), bundle_css.replace("\n", "")).replace(";}", "}")
    bundle_css = re.sub(r"""("[^"\n]*"|'[^'\n]*')|([: ,\(])0(\.\d+)""",
                        lambda m: m[1] or (m[2] + m[3]), bundle_css)

    pdf = Path.home() / "Desktop" / "大学生方程式赛车设计.pdf"
    if pdf.exists():
        inlined_js = inlined_js.replace(
            "const localBook = '';", f"const localBook = '{pdf.as_uri()}';"
        )

    # Local build only. Reparse both forms before accepting whitespace changes.
    node = shutil.which("node")
    if not node:
        from playwright._impl._driver import compute_driver_executable
        node = compute_driver_executable()[0]
    inlined_js = _pack_offline_data(inlined_js, node)
    inlined_js = subprocess.run(
        [node, "--expose-internals", ROOT / "scripts/compact.cjs"],
        input=inlined_js.encode("utf8"), stdout=subprocess.PIPE, check=True
    ).stdout.decode("utf8")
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
    if size > 4_850_000:
        raise ValueError(f"Offline HTML must be at most 4,850,000 bytes: {size:,} bytes")
    print(f"Built static site: {SITE}")
    print(f"Built zip archive: {zip_path} ({zip_path.stat().st_size / 1024:.1f} KB)")
    print(f"Built offline HTML: {out} ({size:,} bytes)")


if __name__ == "__main__":
    main()

