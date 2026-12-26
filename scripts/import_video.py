"""Resolve Bilibili video and season metadata for Formula Lab."""
import argparse
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re
import sys
from urllib.parse import urlsplit
from urllib.request import Request, HTTPRedirectHandler, build_opener

ROOT = Path(__file__).resolve().parents[1]
RULES = json.loads((ROOT / "content/videos/import-rules.json").read_text("utf-8"))
TOKEN = re.compile(RULES["token"], re.I | re.ASCII)


def classify(title, uploader=""):
    episode = re.search(RULES["episode"], title, re.I)
    episode = episode[0] if episode else ""
    group = next((name for pattern, name in RULES["groups"]
                  if re.search(pattern, title + " " + uploader, re.I)), "本地导入")
    tags = []
    target, stage, chapter = "standalone", 0, 1
    for slug, n, pattern in RULES["stages"]:
        found = re.findall(pattern, title, re.I)
        if found and not tags:
            target, stage, chapter = slug, n, RULES["stageChapters"][slug][n - 1]
        tags.extend(found)
    if not tags:
        for n, pattern in RULES["chapters"]:
            tags = re.findall(pattern, title, re.I)
            if tags:
                chapter = n
                break
    if "赛博算命" in title and episode:
        number = int(re.search("[0-9]+", episode)[0])
        if 1 <= number <= len(RULES["seasonStages"]):
            stage = RULES["seasonStages"][number - 1]
            target, chapter = "aero", 9
    return dict(episode=episode, targetSeries=target, chapter=chapter, stage=stage,
                tags=list(dict.fromkeys(tags)), seriesGroup=group)


def parse_inputs(raw):
    pending = ""
    for line in raw.splitlines():
        matches = list(TOKEN.finditer(line))
        if not matches:
            pending = line.strip() or pending
            continue
        start = 0
        for match in matches:
            prefix = line[start:match.start()].strip() or pending
            pending = ""
            title = re.search(r"【(.+)】", prefix)
            title = re.sub(r"\s*[-–—]?\s*哔哩哔哩\s*$", "", title[1] if title else
                           (prefix if not re.search(r"[?&=/]", prefix) else "")).strip()
            bv, aid, code = match.groups()
            bv = "BV" + bv[2:] if bv else ""
            short = "https://b23.tv/" + code if code else ""
            canonical = short or "https://www.bilibili.com/video/" + (bv or "av" + aid)
            yield dict(title=title, bv=bv, aid=int(aid) if aid else None, shortUrl=short,
                       canonicalUrl=canonical, **classify(title))
            start = match.end()


class BiliRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        url = urlsplit(newurl)
        if url.scheme != "https" or not url.hostname or not (
                url.hostname in ("b23.tv", "bilibili.com") or url.hostname.endswith(".bilibili.com")):
            raise ValueError("重定向离开 B 站，已停止")
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def request(url):
    req = Request(url, headers={"User-Agent": "Mozilla/5.0", "Referer": "https://www.bilibili.com/"})
    return build_opener(BiliRedirect()).open(req, timeout=12)


def duration(seconds):
    if seconds is None:
        return ""
    h, rem = divmod(seconds, 3600)
    m, s = divmod(rem, 60)
    return (f"{h:02}:" if h else "") + f"{m:02}:{s:02}"


def metadata(data):
    owner = data["owner"]["name"]
    stat = data.get("stat", {})
    result = dict(title=data["title"], bv=data["bvid"], aid=data["aid"], uploader=owner,
                  canonicalUrl="https://www.bilibili.com/video/" + data["bvid"],
                  durationSec=data["duration"], durationText=duration(data["duration"]),
                  pubDate=datetime.fromtimestamp(data["pubdate"], timezone(timedelta(hours=8))).date().isoformat(),
                  views=stat.get("view"), favorites=stat.get("favorite"), likes=stat.get("like"),
                  coins=stat.get("coin"), **classify(data["title"], owner))
    season = data.get("ugc_season") or {}
    episodes = []
    for section in season.get("sections", []):
        for ep in section.get("episodes", []):
            arc = ep.get("arc") or {}
            title = arc.get("title") or ep.get("title", "")
            seconds = arc.get("duration", ep.get("duration"))
            episodes.append(dict(section=section.get("title"), bv=ep.get("bvid") or arc.get("bvid"),
                                 aid=ep.get("aid") or arc.get("aid"), title=title,
                                 durationSec=seconds, durationText=duration(seconds), **classify(title, owner)))
    result["ugc_season"] = dict(id=season.get("id"), title=season.get("title"),
                                episodes=episodes) if season else None
    return result


def resolve(item):
    if item["shortUrl"]:
        with request(item["shortUrl"]) as response:
            url = response.geturl().split("?")[0]
        item_id = next(parse_inputs(url), None)
        if not item_id or item_id["shortUrl"]:
            raise ValueError("短链未指向 BV 或 av 视频")
    else:
        item_id = item
    query = "bvid=" + item_id["bv"] if item_id["bv"] else "aid=" + str(item_id["aid"])
    with request("https://api.bilibili.com/x/web-interface/view?" + query) as response:
        body = json.load(response)
    if body.get("code") != 0 or not body.get("data"):
        raise ValueError(f"B 站 API {body.get('code')} · {body.get('message')}")
    return dict(metadata(body["data"]), shortUrl=item["shortUrl"])


def markdown(rows):
    for item in rows:
        print(f"## {item['title'] or item['canonicalUrl']}\n\n{item['canonicalUrl']}")
        if "error" in item:
            print("解析失败", item["error"])
            continue
        print(f"\n第 {item['chapter']} 章 · {item['targetSeries']} / {item['stage']:02} · {item['seriesGroup']}")
        if "uploader" in item:
            print(f"\n{item['uploader']} · {item['durationText']} · {item['pubDate']}  ")
            print(f"播放 {item['views']} · 收藏 {item['favorites']} · 点赞 {item['likes']} · 投币 {item['coins']}")
        season = item.get("ugc_season")
        if season:
            print(f"\n### {season['title']} · {len(season['episodes'])} 集\n")
            for ep in season["episodes"]:
                print(f"- {ep['section']} · {ep['bv'] or ep['aid']} · {ep['title']} · {ep['durationText']}")
        print()


def main():
    parser = argparse.ArgumentParser(description="解析 B 站分享文案、短链、BV 或 av 号，列出官方合集与 FSAE 建议阶段。")
    parser.add_argument("inputs", nargs="+", help="支持多条，带空格的分享文案请加引号")
    fmt = parser.add_mutually_exclusive_group()
    fmt.add_argument("--json", action="store_true", help="输出 JSON 数组")
    fmt.add_argument("--md", action="store_true", help="输出 Markdown（默认）")
    parser.add_argument("--save-json", type=Path, metavar="PATH", help="另存为新的 JSON 文件")
    parser.add_argument("--dry-run", action="store_true", help="只做离线提取和分类，跳过重定向及 API")
    args = parser.parse_args()
    rows, seen = [], set()
    failed = False
    for raw in args.inputs:
        items = list(parse_inputs(raw))
        if not items:
            print("未识别 B 站视频标识", raw, file=sys.stderr)
            failed = True
        for item in items:
            if item["canonicalUrl"] in seen:
                continue
            seen.add(item["canonicalUrl"])
            try:
                rows.append(item if args.dry_run else resolve(item))
            except (OSError, ValueError, KeyError, TypeError) as exc:
                failed = True
                rows.append(dict(item, error=str(exc)))
    payload = json.dumps(rows, ensure_ascii=False, indent=2)
    if args.save_json:
        if args.save_json.suffix.lower() != ".json":
            parser.error("输出路径须以 .json 结尾")
        try:
            with args.save_json.open("x", encoding="utf-8") as out:
                out.write(payload + "\n")
        except OSError as exc:
            parser.error(str(exc))
    if args.json:
        print(payload)
    else:
        markdown(rows)
    return int(failed)


if __name__ == "__main__":
    sys.exit(main())
