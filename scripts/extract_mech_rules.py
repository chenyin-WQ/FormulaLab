"""Deterministically extract 100% of mechanical & combustion technical rules
(Chapter 2 T1-T15, Chapter 3 M1-M7, Chapter 4 CV1-CV6) from
原始依据/2026赛事规则_答题版.pdf -> content/knowledge/mech-rules.json
with learning metadata (numbers, severity, tags, 2026 revision flags, deep links)
and official Chapter 2 reference tables (表 2.1-2.4 & T4.4.3).
"""
from __future__ import annotations

import json
import re
import zlib
from collections import Counter
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT / "原始依据/2026赛事规则_答题版.pdf"
OUT_PATH = ROOT / "content/knowledge/mech-rules.json"

HEADER_NOISE_RE = re.compile(
    r"^(?:第\s*\d+\s*页(?:\s*共\s*\d+\s*页)?|2026\s*中国大学生方程式.*|\d+\s*/\s*\d+|\d+)$"
)
PART_LINE_RE = re.compile(r"^第([二三四])章$")
CHAP_HEAD_RE = re.compile(r"^((?:CV|T|M)\s*\d+)\s+(.*)$")
SEC_HEAD_RE = re.compile(r"^((?:CV|T|M)\s*\d+\.\d+)\s+(.*)$")
CLAUSE_RE = re.compile(r"^((?:CV|T|M)\s*\d+\.\d+\.\d+)\b(.*)$")
ANY_REV_ID_RE = re.compile(r"\b((?:CV|T|M)\s*\d+(?:\.\d+){1,2})\b")
BULLET_RE = re.compile(
    r"^(?:[•·▪◦●\-–—]|(?:\d+[.、）)]|[a-zA-Z][.、）)]|[（(][a-zA-Z0-9一二三四五六七八九十]+[）)]|\[备注\]|表\s*\d+\.\d+|图\s*\d+\.\d+))"
)
END_PUNCT = set("。；：:！？!?")

NUM_RE = re.compile(
    r"(?:[≥≤><±]|\d+(?:\.\d+)?(?:\s*[–~-]\s*\d+(?:\.\d+)?))?\s*"
    r"(?:\d+(?:\.\d+)?(?:\s*[–~×*]\s*\d+(?:\.\d+)?)?)"
    r"\s*(?:mm⁴|mm4|mm²|mm2|mm|cm²|cm2|cm|m/s²|m/s|km/h|kN|kW|kΩ|Ω/V|VDC|VAC|MJ|MPa|GPa|ksi|dB\(C\)|dB|cc|kg|Hz|min|bar|inch|Inch|%|°|s|N|g)(?![A-Za-z])"
    r"|\b(?:8\.8|10\.9|12\.9)\s*级"
    r"|\bM\d{1,2}\b"
    r"|[ΦØ]\s*\d+(?:\.\d+)?"
)

RED_RE = re.compile(r"禁止|不得|严禁|不可|不允许|违规|取消|禁用|不予考虑")
MUST_RE = re.compile(r"必须|须|应(?:当|该|在|为|满足|符合|使用|安装|配备|提供|提交|保持|低于|高于|至少|超过)?")
CHECK_RE = re.compile(r"检查|测量|试验|测试|证明|SES|IAD|SRCF|裁判|复检|核验|样本|样件|报告")
MAT_RE = re.compile(r"钢|铝|钛|镁|碳|复材|层压|蜂窝|焊|螺栓|紧固|螺母|管件|管材|壁厚|阻燃|绝缘|材料|夹层|泡沫|热处理|退火|防松|胶")
DIM_RE = re.compile(r"mm|cm|cc|kg|°|%|轴距|轮距|离地|高度|宽度|长度|厚度|直径|半径|间距|夹角|角度|净距|间隙|外径|内径|容积|面积|惯性矩")

PART_NAMES = {
    "T": "第二章 · 通用技术规范（T1–T15）",
    "M": "第三章 · 替代车架规则（M1–M7）",
    "CV": "第四章 · 内燃机车规则（CV1–CV6）",
}

CHAP_LINKS: dict[str, list[list[str]]] = {
    "T1": [["scrut-anim.html", "车检动画演练"], ["scrut-checklist.html", "五站车检清单"], ["#exam/TL/T1.1.1", "题解精读"]],
    "T2": [["vehicle-atlas.html", "整车尺寸图谱"], ["wheel.html", "车轮边界实训"], ["tire-anim.html", "轮胎力学影院"]],
    "T3": [["vehicle-atlas.html", "整车尺寸图谱"], ["suspension-anim.html", "悬架运动影院"], ["steering.html", "转向几何实训"]],
    "T4": [["atlas.html", "车架35图版图谱"], ["materials.html", "材料与等效专馆"], ["frame-order.html", "车架设计顺序"], ["ses-atlas.html", "SES结构等效图谱"]],
    "T5": [["template.html", "检测板动画演练"], ["atlas.html", "座舱与防火墙图谱"], ["ergo-anim.html", "人机逃生影院"]],
    "T6": [["atlas.html", "安全带与头枕图谱"], ["ergo-anim.html", "人机逃生影院"], ["#exam/TS/T6.1.2", "题解精读"]],
    "T7": [["tt-atlas.html", "制动空套紧固图谱"], ["brake-anim.html", "制动液压影院"], ["brake.html", "制动计算实训"]],
    "T8": [["tt-atlas.html", "制动空套紧固图谱"], ["drivetrain-anim.html", "传动系统影院"], ["thermal-anim.html", "热管理影院"]],
    "T9": [["aero-atlas.html", "空动地效12图版"], ["aero-anim.html", "空动包络影院"], ["tt-atlas.html", "制动空套紧固图谱"]],
    "T10": [["tt-atlas.html", "制动空套紧固图谱"], ["#exam/TT/T10.1.1", "题解精读"]],
    "T11": [["tt-atlas.html", "制动空套紧固图谱"], ["workshop.html", "车间紧固实训"], ["weld-anim.html", "焊缝夹具影院"]],
    "T12": [["ecu-anim.html", "电控与APPS影院"], ["wiring-anim.html", "线束规范影院"], ["brake-anim.html", "BSPD安全回路"]],
    "T13": [["testing-atlas.html", "赛道测试图谱"], ["#exam/TT/T13.1.2", "题解精读"]],
    "T14": [["tt-atlas.html", "车号标签图谱"], ["#exam/TT/T14.1.2", "题解精读"]],
    "T15": [["scrut-checklist.html", "五站车检清单"], ["scrut-anim.html", "车检动画演练"], ["#exam/TT/T15.1.1", "题解精读"]],
    "M1": [["ses-atlas.html", "SES结构等效图谱"], ["composites-anim.html", "复材夹层影院"], ["#exam/M/M1.1.1", "题解精读"]],
    "M2": [["ses-atlas.html", "SES结构等效图谱"], ["#exam/M/M2.1.1", "题解精读"]],
    "M3": [["ses-atlas.html", "SES结构等效图谱"], ["composites-anim.html", "复材夹层影院"]],
    "M4": [["ses-atlas.html", "SES结构等效图谱"], ["composites.html", "复材计算实训"], ["materials.html", "材料与等效专馆"]],
    "M5": [["ses-atlas.html", "SES结构等效图谱"], ["fatigue-atlas.html", "疲劳与应力图谱"]],
    "M6": [["composites-anim.html", "复材夹层影院"], ["#exam/M/M6.1.1", "题解精读"]],
    "M7": [["atlas.html", "对照原T4图谱"], ["#exam/M/M6.1.1", "不适用条款说明"]],
    "CV1": [["cv-anim.html", "油车动力5幕影院"], ["ecu-anim.html", "限流阀壅塞影院"], ["intake.html", "进气限流实训"]],
    "CV2": [["cv-anim.html", "油车动力5幕影院"], ["powertrain.html", "动力冷却实训"], ["#exam/CV/CV1.8.1", "题解精读"]],
    "CV3": [["cv-anim.html", "油车动力5幕影院"], ["#exam/CV/CV3.1.1", "噪声测量精读"]],
    "CV4": [["cv-anim.html", "油车动力5幕影院"], ["#exam/CV/CV4.1.1", "熄火系统精读"]],
    "CV5": [["cv-anim.html", "油车动力5幕影院"], ["#exam/CV/CV5.1.1", "混动边界精读"]],
    "CV6": [["cv-anim.html", "油车动力5幕影院"], ["#exam/CV/CV6.1.1", "甲醇安全精读"]],
}

TABLES = [
    {
        "id": "T2.1",
        "title": "表 2.1 · 基准钢铁材料最低要求（PDF p.29，四项同时满足）",
        "headers": ["部件或用途", "最小外径/宽", "最小壁厚", "最小惯性矩 I", "最小截面积 A"],
        "rows": [
            ["前环、主环、肩带安装杆", "25.0 mm", "2.0 mm", "11320 mm⁴", "173 mm²"],
            ["前环支撑、前隔板、侧边防撞结构、主环斜撑、安全带固定装置；[EV/AV] 动力电池保护及安装结构", "25.0 mm", "1.2 mm", "8509 mm⁴", "114 mm²"],
            ["前隔板支撑、主环斜撑支撑、肩带安装杆支撑、结构保护件、结构管件；[EV/AV] 传动系统部件", "25.0 mm", "1.2 mm", "6695 mm⁴", "91 mm²"],
            ["弯曲或多段的侧边防撞结构顶部管件", "35.0 mm", "1.2 mm", "18015 mm⁴", "126 mm²"],
        ],
        "note": "含碳量≥0.1%的低碳钢或合金钢；外径<25.0 mm 或壁厚<1.2 mm 的钢管不计作结构件（T4.4.4）。",
    },
    {
        "id": "T2.2-2.3",
        "title": "表 2.2 / 2.3 · 替代钢管最小壁厚（PDF p.31，物理测试路径可进一步减薄）",
        "headers": ["部件或用途", "表 2.2 常规替代最小壁厚", "表 2.3 通过物理测试最小壁厚"],
        "rows": [
            ["前环、主环、肩带安装杆", "2.0 mm (0.079 in)", "1.6 mm (0.065 in)"],
            ["防滚架斜撑、主环斜撑支撑、前隔板和侧边防撞结构、前隔板支撑、安全带固定杆（不含上行）、HV 电池/驱动保护", "1.2 mm (0.047 in)", "0.9 mm (0.035 in)"],
        ],
        "note": "所有钢材同等处理（不允许以 4130 为由低于低碳钢最小壁厚）；减薄壁厚须增大外径保 EI 与截面积。",
    },
    {
        "id": "T2.4",
        "title": "表 2.4 · H 形拉伸测试样件对照（PDF p.32，每组基准/替换各至少 2 件）",
        "headers": ["基准连接处（公制 mm）", "替换管连接处（公制 mm）", "基准（英制 in）", "替换（英制 in）"],
        "rows": [
            ["25.4×2.4 ~ 25.4×1.2", "25.4×2.4 ~ 34.9×0.9", "1.0×0.095 ~ 1.0×0.049", "1.0×0.095 ~ 1.375×0.035"],
            ["25.4×1.6 ~ 25.4×1.2", "25.4×1.6 ~ 34.9×0.9", "1.0×0.063 ~ 1.0×0.049", "1.0×0.063 ~ 1.375×0.035"],
            ["25.4×1.2 ~ 25.4×1.2", "25.4×1.2 ~ 34.9×0.9", "1.0×0.049 ~ 1.0×0.049", "1.0×0.049 ~ 1.375×0.035"],
            ["25.4×1.2 ~ 25.4×1.2", "34.9×0.9 ~ 34.9×0.9", "1.0×0.049 ~ 1.0×0.049", "1.375×0.035 ~ 1.375×0.035"],
        ],
        "note": "两平行长管 203 mm、中心距 38 mm、垂直短管距端各 50 mm；不磨焊缝；替换最小失效载荷 ≥ 基准的 95%（T4.6.7）。",
    },
    {
        "id": "T4.4.3",
        "title": "T4.4.3 · SES 钢材计算性能上限（PDF p.29，与材料文件取较低值）",
        "headers": ["参数", "普通钢材", "焊接连接点 / 焊点"],
        "rows": [
            ["杨氏模量 E", "200 GPa (29,000 ksi)", "200 GPa（通用 E）"],
            ["屈服强度 Sy", "305 MPa (44.2 ksi)", "180 MPa (26 ksi)"],
            ["极限强度 Su", "365 MPa (52.9 ksi)", "300 MPa (43.5 ksi)"],
        ],
        "note": "焊接插管补强时，插管壁厚须大于原始管件、外径须小于原始管件（T4.4.5）。",
    },
]


def norm_id(s: str) -> str:
    return re.sub(r"\s+", "", s)


def clean_lines(raw_lines: list[str]) -> str:
    out: list[str] = []
    for line in raw_lines:
        s = re.sub(r"[ \t]+", " ", line).strip()
        if not s:
            continue
        if not out:
            out.append(s)
            continue
        prev = out[-1]
        starts_new = bool(BULLET_RE.match(s))
        prev_ended = prev[-1] in END_PUNCT
        if starts_new or prev_ended or (len(prev) <= 10 and not re.search(r"[,，、]$", prev)):
            out.append(s)
        elif re.match(r"^[A-Za-z0-9]", s) and re.search(r"[A-Za-z0-9]$", prev):
            out[-1] = prev + " " + s
        else:
            out[-1] = prev + s
    return "\n".join(out).strip()


def extract_nums(text: str) -> list[str]:
    seen = set()
    res = []
    for m in NUM_RE.finditer(text):
        tok = re.sub(r"\s+", " ", m.group(0)).strip()
        tok = tok.replace("mm4", "mm⁴").replace("mm2", "mm²").replace("cm2", "cm²")
        if len(tok) < 2 or tok in seen:
            continue
        # avoid capturing bare clause numbers or diagram indices
        if re.match(r"^\d+\.\d+$", tok):
            continue
        seen.add(tok)
        res.append(tok)
        if len(res) >= 6:
            break
    return res


def classify(cid: str, sec_id: str, text: str, nums: list[str], rev_ids: set[str]) -> tuple[str, list[str], bool]:
    rev = cid in rev_ids or sec_id in rev_ids or re.sub(r"\(p\.\d+\)$", "", cid) in rev_ids
    if RED_RE.search(text):
        sev = "red"
    elif MUST_RE.search(text):
        sev = "must"
    elif CHECK_RE.search(text):
        sev = "check"
    else:
        sev = "info"
    tags = []
    if nums or DIM_RE.search(text):
        tags.append("尺寸约束")
    if MAT_RE.search(text):
        tags.append("材料与工艺")
    if sev == "red":
        tags.append("安全红线")
    if CHECK_RE.search(text):
        tags.append("车检与证明")
    if rev:
        tags.append("2026修订")
    return sev, tags, rev


def parse_rev_ids(doc: pymupdf.Document) -> set[str]:
    rev_ids: set[str] = set()
    for pno in (7, 8):
        txt = doc[pno - 1].get_text("text")
        for m in ANY_REV_ID_RE.finditer(txt):
            rev_ids.add(norm_id(m.group(1)))
    return rev_ids


def parse_mech_rules() -> dict:
    doc = pymupdf.open(PDF_PATH)
    rev_ids = parse_rev_ids(doc)

    chapters: list[dict] = []
    chap_map: dict[str, dict] = {}
    clauses: list[dict] = []
    seen_ids: Counter[str] = Counter()

    cur_part = "T"
    cur_chap = ""
    cur_sec_id = ""
    cur_sec_title = ""
    cur_clause_id: str | None = None
    cur_clause_page = 22
    cur_buf: list[str] = []
    skip_until_clause = False

    def ensure_chap(cid: str, title: str, page: int):
        nonlocal chap_map
        if cid not in chap_map:
            part = re.match(r"^(CV|T|M)", cid).group(1)
            entry = {"id": cid, "part": part, "title": title.strip(), "page": page, "count": 0}
            chap_map[cid] = entry
            chapters.append(entry)
        elif not chap_map[cid]["title"] and title.strip():
            chap_map[cid]["title"] = title.strip()

    def flush_clause():
        nonlocal cur_clause_id, cur_buf
        if not cur_clause_id:
            return
        text = clean_lines(cur_buf)
        if not text:
            cur_clause_id = None
            cur_buf = []
            return
        cid = cur_clause_id
        seen_ids[cid] += 1
        final_id = cid if seen_ids[cid] == 1 else f"{cid}(p.{cur_clause_page})"
        chap = re.match(r"^((?:CV|T|M)\d+)", cid).group(1)
        part = re.match(r"^(CV|T|M)", cid).group(1)
        nums = extract_nums(text)
        sev, tags, rev = classify(final_id, cur_sec_id, text, nums, rev_ids)
        clauses.append({
            "id": final_id,
            "part": part,
            "chap": chap,
            "sec": (cur_sec_id + " " + cur_sec_title).strip(),
            "page": cur_clause_page,
            "sev": sev,
            "nums": nums,
            "tags": tags,
            "rev": rev,
            "text": text,
        })
        ensure_chap(chap, "", cur_clause_page)
        chap_map[chap]["count"] += 1
        cur_clause_id = None
        cur_buf = []

    for pno in range(22, 105):
        lines = doc[pno - 1].get_text("text").splitlines()
        i = 0
        while i < len(lines):
            s = lines[i].strip()
            i += 1
            if not s or HEADER_NOISE_RE.match(s):
                continue
            pm = PART_LINE_RE.match(s)
            if pm:
                flush_clause()
                # skip next line chapter name ("通用技术规范", "替代车架规则", "内燃机车规则")
                cur_part = {"二": "T", "三": "M", "四": "CV"}[pm.group(1)]
                skip_until_clause = True
                continue
            if skip_until_clause:
                # resume on first chapter heading matching cur_part
                cm_bare = re.match(rf"^({cur_part}\s*\d+)$", s)
                cm_full = CHAP_HEAD_RE.match(s)
                if cm_bare or (cm_full and norm_id(cm_full.group(1)).startswith(cur_part)):
                    skip_until_clause = False
                else:
                    continue

            # Bare chapter ID on its own line (e.g. "T 1" followed by title line "赛车的要求和限制")
            bare_chap = re.match(r"^((?:CV|T|M)\s*\d+)$", s)
            if bare_chap:
                nid = norm_id(bare_chap.group(1))
                # Inside M7, never let quoted T lines create a new chapter!
                if cur_chap == "M7" and nid.startswith("T"):
                    if cur_clause_id:
                        cur_buf.append(s)
                    continue
                if nid.startswith(cur_part):
                    flush_clause()
                    title = ""
                    while i < len(lines):
                        nxt = lines[i].strip()
                        if not nxt or HEADER_NOISE_RE.match(nxt):
                            i += 1
                            continue
                        if not (SEC_HEAD_RE.match(nxt) or CLAUSE_RE.match(nxt) or re.match(r"^((?:CV|T|M)\s*\d+\.\d+)$", nxt)):
                            title = nxt
                            i += 1
                        break
                    cur_chap = nid
                    cur_sec_id = ""
                    cur_sec_title = ""
                    ensure_chap(nid, title, pno)
                    continue

            # Bare section ID on its own line (e.g. "T 1.1" followed by "技术检查")
            bare_sec = re.match(r"^((?:CV|T|M)\s*\d+\.\d+)$", s)
            if bare_sec:
                nid = norm_id(bare_sec.group(1))
                if cur_chap == "M7" and nid.startswith("T"):
                    if cur_clause_id:
                        cur_buf.append(s)
                    continue
                if nid.startswith(cur_part):
                    flush_clause()
                    title = ""
                    while i < len(lines):
                        nxt = lines[i].strip()
                        if not nxt or HEADER_NOISE_RE.match(nxt):
                            i += 1
                            continue
                        if not (CLAUSE_RE.match(nxt) or re.match(r"^((?:CV|T|M)\s*\d+\.\d+\.\d+)$", nxt)):
                            title = nxt
                            i += 1
                        break
                    cur_sec_id = nid
                    cur_sec_title = title
                    continue

            # Leaf clause ID (X.Y.Z)
            cl = CLAUSE_RE.match(s)
            if cl and not re.match(r"^\d", cl.group(2).strip()):
                nid = norm_id(cl.group(1))
                rest = cl.group(2).strip()
                # CRITICAL: keep quoted T4.x.y inside M7.1.1-M7.1.15!
                if cur_chap == "M7" and nid.startswith("T"):
                    if cur_clause_id:
                        cur_buf.append(s)
                    continue
                if re.search(r"\.{4,}|…{2,}", rest):
                    continue
                # Guard against body cross-references starting a line (e.g. "T 4.10.5 的要求..." / "T 12.10.1 提到的...")
                if not nid.startswith(cur_part):
                    if cur_clause_id:
                        cur_buf.append(s)
                    continue
                if cur_clause_id and re.match(r"^(?:的|中|和|及|所|与|规定|要求|见|列|提到|所述|指|定义|允许|不得|必须|适用|描述|引用)", rest):
                    cur_buf.append(s)
                    continue
                expected_chap = re.match(r"^((?:CV|T|M)\d+)", nid).group(1)
                flush_clause()
                cur_chap = expected_chap
                sec_guess = ".".join(nid.split(".")[:2])
                if sec_guess != cur_sec_id:
                    cur_sec_id = sec_guess
                    cur_sec_title = ""
                cur_clause_id = nid
                cur_clause_page = pno
                cur_buf = [rest] if rest else []
                continue

            # Inline section heading (e.g. "T 1.1 技术检查")
            sm = SEC_HEAD_RE.match(s)
            if sm and not re.match(r"^\d", sm.group(2).strip()):
                nid = norm_id(sm.group(1))
                if cur_chap == "M7" and nid.startswith("T"):
                    if cur_clause_id:
                        cur_buf.append(s)
                    continue
                rest = sm.group(2).strip()
                if nid.startswith(cur_part) and len(rest) <= 30 and not re.search(r"[。；]", rest):
                    flush_clause()
                    cur_sec_id = nid
                    cur_sec_title = rest
                    continue

            # Inline chapter heading (e.g. "T 1 赛车的要求和限制")
            cm = CHAP_HEAD_RE.match(s)
            if cm:
                nid = norm_id(cm.group(1))
                if cur_chap == "M7" and nid.startswith("T"):
                    if cur_clause_id:
                        cur_buf.append(s)
                    continue
                rest = cm.group(2).strip()
                if nid.startswith(cur_part) and len(rest) <= 30 and not re.search(r"[。；]", rest):
                    flush_clause()
                    cur_chap = nid
                    cur_sec_id = ""
                    cur_sec_title = ""
                    ensure_chap(nid, rest, pno)
                    continue

            if cur_clause_id:
                cur_buf.append(s)

    flush_clause()

    # Keep only valid T1..T15, M1..M7, CV1..CV6 chapters in natural order
    def chap_key(ch):
        p = {"T": 0, "M": 1, "CV": 2}[ch["part"]]
        n = int(re.sub(r"^(?:CV|T|M)", "", ch["id"]))
        return (p, n)

    chapters.sort(key=chap_key)
    for ch in chapters:
        ch["links"] = CHAP_LINKS.get(ch["id"], [])

    sev_counts = Counter(c["sev"] for c in clauses)
    payload = {
        "meta": {
            "source": "2026赛事规则_答题版.pdf（p.22–104，含 p.7–8 修订记录）",
            "total": len(clauses),
            "chapters": len(chapters),
            "red": sev_counts["red"],
            "must": sev_counts["must"],
            "check": sev_counts["check"],
            "rev2026": sum(1 for c in clauses if c["rev"]),
            "withNums": sum(1 for c in clauses if c["nums"]),
        },
        "parts": PART_NAMES,
        "chapters": chapters,
        "tables": TABLES,
        "clauses": clauses,
    }
    return payload


def main():
    data = parse_mech_rules()
    raw_json = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    OUT_PATH.write_text(raw_json, encoding="utf-8")
    raw_bytes = raw_json.encode("utf-8")
    comp = zlib.compressobj(9, zlib.DEFLATED, -15)
    zbytes = comp.compress(raw_bytes) + comp.flush()
    print(f"WROTE {OUT_PATH} | raw={len(raw_bytes):,} B | deflate={len(zbytes):,} B")
    print("META:", data["meta"])
    print(f"CHAPTERS ({len(data['chapters'])}):")
    for ch in data["chapters"]:
        print(f"  {ch['id']:4s} (p.{ch['page']:3d}) [{ch['count']:3d}] {ch['title']}")
    m7 = [c for c in data["clauses"] if c["chap"] == "M7"]
    print(f"M7 clauses ({len(m7)}):", [c["id"] for c in m7])
    dups = [c["id"] for c in data["clauses"] if "(p." in c["id"]]
    print(f"Duplicate-ID preserved ({len(dups)}):", dups)
    empty = [c["id"] for c in data["clauses"] if not c["text"].strip()]
    print(f"Empty clauses: {empty}")


if __name__ == "__main__":
    main()
