"""Deterministically extract verbatim Chinese rule clauses from 原始依据/2026赛事规则_答题版.pdf
for every card in content/knowledge/exam-data.js -> content/knowledge/exam-raw.json.
"""
from pathlib import Path
import json
import re
import shutil
import subprocess
import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT / "原始依据/2026赛事规则_答题版.pdf"
EXAM_DATA = ROOT / "content/knowledge/exam-data.js"
OUT_PATH = ROOT / "content/knowledge/exam-raw.json"

HEADER_NOISE_RE = re.compile(
    r"^(?:第\s*\d+\s*页(?:\s*共\s*\d+\s*页)?|2026\s*中国大学生方程式.*|\d+\s*/\s*\d+|\d+)$"
)
CLAUSE_RE = re.compile(r"^((?:CV|EV|AV|A|T|M|S|D)\s*\d+(?:\.\d+){1,2})\b(.*)$")
BULLET_RE = re.compile(r"^(?:[•·▪◦●\-–—]|(?:\d+[.、）)]|[a-zA-Z][.、）)]|[（(][a-zA-Z0-9一二三四五六七八九十]+[）)]))")
END_PUNCT = set("。；：:！？!?")


def find_node() -> str:
    node = shutil.which("node")
    if node:
        return node
    from playwright._impl._driver import compute_driver_executable
    return compute_driver_executable()[0]


def norm_id(s: str) -> str:
    return re.sub(r"\s+", "", s)


def clean_lines(raw_lines: list[str]) -> str:
    """Join wrapped PDF lines while preserving bullets, sub-items, and real paragraph breaks."""
    out: list[str] = []
    for line in raw_lines:
        s = re.sub(r"[ \t]+", " ", line).strip()
        if not s:
            continue
        if not out:
            out.append(s)
            continue
        prev = out[-1]
        starts_new_item = bool(BULLET_RE.match(s))
        prev_ended = prev[-1] in END_PUNCT
        # Keep tables / short standalone label lines separated if prev looks like a short heading or item break
        if starts_new_item or prev_ended or len(prev) <= 10 and not re.search(r"[,，、]$", prev):
            out.append(s)
        else:
            # Join wrapped continuation without inserting space between CJK characters
            if re.match(r"^[A-Za-z0-9]", s) and re.search(r"[A-Za-z0-9]$", prev):
                out[-1] = prev + " " + s
            else:
                out[-1] = prev + s
    return "\n".join(out).strip()


def load_cards() -> list[dict]:
    node = find_node()
    js = EXAM_DATA.read_text("utf-8")
    script = (
        js
        + "\nconsole.log(JSON.stringify(examBook.chapters.flatMap(g=>g.cards.map(c=>({id:c.id,title:c.title,refs:c.refs})))));"
    )
    proc = subprocess.run(
        [node],
        input=script.encode("utf-8"),
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        check=True,
    )
    return json.loads(proc.stdout.decode("utf-8"))


def parse_pdf_clauses() -> dict[str, list[tuple[int, str]]]:
    doc = pymupdf.open(PDF_PATH)
    full_lines: list[tuple[int, str]] = []
    for pno in range(len(doc)):
        txt = doc[pno].get_text("text")
        for line in txt.splitlines():
            s = line.strip()
            if not s or HEADER_NOISE_RE.match(s):
                continue
            full_lines.append((pno + 1, s))

    clauses: dict[str, list[tuple[int, str]]] = {}
    cur_id: str | None = None
    cur_page = 1
    cur_buf: list[str] = []

    def flush():
        if cur_id:
            cleaned = clean_lines(cur_buf)
            if cleaned:
                clauses.setdefault(cur_id, []).append((cur_page, cleaned))

    for pno, line in full_lines:
        m = CLAUSE_RE.match(line)
        # Avoid false positives like "T 4.4.1 200 mm..."? Require rest empty or non-digit-start (allow punctuation/CJK/letters)
        if m and not re.match(r"^\d", m.group(2).strip()):
            # Also avoid matching TOC entries with dotted leaders "..... 39"
            rest = m.group(2).strip()
            if re.search(r"\.{4,}|…{2,}", rest):
                continue
            flush()
            cur_id = norm_id(m.group(1))
            cur_page = pno
            cur_buf = [rest] if rest else []
        elif cur_id:
            cur_buf.append(line)
    flush()
    return clauses


def resolve_ref_candidates(ref_id: str, pno: int, clauses: dict[str, list[tuple[int, str]]]) -> list[str]:
    rid = norm_id(ref_id)
    if rid in clauses:
        return [rid]

    cands: list[str] = []
    # Range like T4.20.1–T4.20.4 or T4.20.1-4
    m_rng = re.match(r"^([A-Z]+\d+\.\d+)\.(\d+)[–\-~](?:[A-Z]+\d+\.\d+\.)?(\d+)$", rid)
    if m_rng:
        base, a, b_num = m_rng.group(1), int(m_rng.group(2)), int(m_rng.group(3))
        for k in range(a, min(b_num + 1, a + 12)):
            key = f"{base}.{k}"
            if key in clauses:
                cands.append(key)
        if cands:
            return cands

    # Two-level range like T4.20–T4.21
    m_rng2 = re.match(r"^([A-Z]+)(\d+)\.(\d+)[–\-~](?:[A-Z]+\d+\.)?(\d+)$", rid)
    if m_rng2:
        prefix, maj, a, b_num = m_rng2.group(1), m_rng2.group(2), int(m_rng2.group(3)), int(m_rng2.group(4))
        for k in range(a, min(b_num + 1, a + 6)):
            base = f"{prefix}{maj}.{k}"
            if base in clauses:
                cands.append(base)
            for sub in range(1, 7):
                sk = f"{base}.{sub}"
                if sk in clauses:
                    cands.append(sk)
        if cands:
            return cands[:6]

    # Prefix / split match near ref page
    parts = [p for p in re.split(r"[–\-~、,/；;]", rid) if p]
    for p in parts:
        if p in clauses and p not in cands:
            cands.append(p)
        for k in sorted(clauses.keys()):
            if k.startswith(p + ".") and k not in cands:
                if any(abs(pg - pno) <= 2 for pg, _ in clauses[k]):
                    cands.append(k)
        if len(cands) >= 6:
            break
    return cands[:6]


def main():
    cards = load_cards()
    clauses = parse_pdf_clauses()
    result: dict[str, list[dict]] = {}
    missing: list[tuple[str, list]] = []

    for c in cards:
        items: list[dict] = []
        seen: set[str] = set()
        for ref in c["refs"]:
            pno = int(ref["page"])
            cands = resolve_ref_candidates(ref["id"], pno, clauses)
            for cid in cands[:6]:
                if cid in seen:
                    continue
                entries = clauses[cid]
                best_page, best_text = min(entries, key=lambda x: abs(x[0] - pno))
                if not best_text:
                    continue
                seen.add(cid)
                items.append({"id": cid, "page": best_page, "text": best_text})
        if not items:
            missing.append((c["id"], c["refs"]))
        result[c["id"]] = items

    assert len(result) == 111, f"Expected 111 cards, got {len(result)}"
    assert not missing, f"Missing verbatim clauses for: {missing}"
    assert all(len(v) >= 1 and all(x["text"].strip() for x in v) for v in result.values())

    OUT_PATH.write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")), encoding="utf-8", newline="\n")
    raw_bytes = OUT_PATH.stat().st_size
    total_clauses = sum(len(v) for v in result.values())
    print(f"Wrote {OUT_PATH} ({raw_bytes:,} B): {len(result)} cards, {total_clauses} verbatim clauses")

    for sid in ("T4.20.1", "T4.10.5", "T4.27.2", "EV5.3.1", "D8.18.1"):
        items = result[sid]
        print(f"\n=== {sid} ({len(items)} clauses) ===")
        for it in items[:2]:
            preview = it["text"].replace("\n", " / ")
            if len(preview) > 180:
                preview = preview[:180] + "…"
            print(f"  [{it['id']} · PDF {it['page']}页] {preview}")


if __name__ == "__main__":
    main()
