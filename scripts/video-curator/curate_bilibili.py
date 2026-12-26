"""Anonymous Bilibili search & metadata audit. Run before publish.py."""
import html
import json
import re
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

HERE = Path(__file__).resolve().parent
RAW = HERE / 'raw_candidates.json'
TZ = timezone(timedelta(hours=8))
BV = re.compile(r'BV[0-9A-Za-z]{10}')
QUERIES = [
    ['FSAE 总体布置', '大学生方程式 整车设计', 'FSAE 人机工程'],
    ['FSAE 车架设计', '大学生方程式 车架焊接', 'SES 车架'],
    ['FSAE 轮胎', '赛车载荷转移', '车辆动力学 入门'],
    ['FSAE 悬架设计', '双叉臂 悬架几何', 'Adams 悬架'],
    ['FSAE 制动设计', '方程式 刹车 踏板', '赛车 制动力分配'],
    ['FSAE 进气 稳压腔', '大学生方程式 动力 冷却', 'CBR600 FSAE'],
    ['FSAE 轮边', '差速器 链传动', '立柱 轮毂 设计'],
    ['FSAE 数采', '大学生方程式 电控', '遥测 CAN'],
    ['FSAE 空气动力学', 'FSAE CFD Fluent', 'STAR-CCM+ 赛车'],
    ['大学生方程式 八字绕环', 'FSAE 耐久', '赛车测试 调校']
]


def query(endpoint, **params):
    base = 'https://search.bilibili.com/' if endpoint == 'all' else 'https://api.bilibili.com/x/web-interface/'
    url = base + endpoint + '?' + urlencode(params)
    log = dict(url=url, time=datetime.now(TZ).isoformat(timespec='seconds'))
    headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Safari/537.36',
               'Referer': 'https://www.bilibili.com/'}
    time.sleep(3.5)
    try:
        with urlopen(Request(url, headers=headers), timeout=14) as response:
            log.update(http=response.status, serverDate=response.headers.get('Date'))
            body = response.read()
            if endpoint == 'all':
                from bs4 import BeautifulSoup
                soup = BeautifulSoup(body.decode('utf8'), 'html.parser')
                rows = []
                for card in soup.select('.bili-video-card'):
                    link = card.select_one('a[href*="/video/BV"]')
                    if link and (match := BV.search(link['href'])) and card.h3:
                        author = card.select_one('.bili-video-card__info--author')
                        duration = card.find(string=re.compile(r'^\d+(?::\d\d){1,2}$'))
                        rows.append(dict(bvid=match[0], title=card.h3.get_text(strip=True),
                                         author=author.get_text(strip=True) if author else '',
                                         duration=str(duration or '')))
                log.update(message=soup.title.get_text() if soup.title else '无标题')
                return log, dict(result=rows)
            result = json.loads(body)
            log.update(code=result.get('code'), message=result.get('message'))
            if log['code'] == 0 and isinstance(result.get('data'), dict):
                return log, result['data']
    except HTTPError as e:
        log.update(http=e.code, error=e.read(180).decode('utf8', 'replace'))
    except (OSError, ValueError) as e:
        log.update(error=str(e))
    return log, {}


def check(data, bv):
    if data.get('bvid') != bv or not BV.fullmatch(bv):
        return 'BV 不匹配或无详情'
    for field in [data.get('title'), (data.get('owner') or {}).get('name')]:
        if not isinstance(field, str) or not field.strip():
            return '标题或作者为空'
    if not isinstance(data.get('desc'), str):
        return '无简介字段'
    if any(type(data.get(k)) != int or data[k] <= 0 for k in ['duration', 'pubdate']):
        return '时间缺失'
    if any(type((data.get('stat') or {}).get(k)) != int or data['stat'][k] < 0
           for k in ['view', 'like', 'favorite', 'coin']):
        return '互动数据不全'
    return 'ok'


def save(audit):
    tmp = RAW.with_suffix('.tmp')
    tmp.write_text(json.dumps(audit, ensure_ascii=False, indent=2), 'utf8')
    tmp.replace(RAW)


def main(args):
    if args[0] not in ('search','extra','refresh','view'):
        raise SystemExit("use search | extra CHAPTER KEYWORD... | view [BV...] | refresh [BV...]")
    audit = json.loads(RAW.read_text('utf8')) if RAW.exists() else dict(searches=[], views={})
    old = json.loads((HERE / 'original.json').read_text('utf8'))
    views = audit['views']
    searches = audit['searches']
    if args[0] in ('search', 'extra'):
        done = {s['keyword'] for s in searches if s['rows']}
        queue = [(i, words) for i, words in enumerate(QUERIES, 1)] if args[0] == 'search' else [(int(args[1]), args[2:])]
        for i, words in queue:
            for keyword in words:
                if keyword in done:
                    continue
                log, data = query('all', keyword=keyword)
                rows = []
                for item in data.get('result') or []:
                    if BV.fullmatch(item.get('bvid', '')):
                        rows.append(dict(bv=item['bvid'], title=html.unescape(re.sub('<[^>]*>', '', item['title'])),
                                         uploader=item['author'], duration=item['duration'], desc=item.get('description', '')))
                searches.append(dict(log, chapter=i, keyword=keyword, rows=rows))
                save(audit)
                print(keyword, len(rows), log.get('message', log.get('error')), flush=True)
                if not rows or log.get('http') in [412, 429] or log.get('code') in [-352, -412]:
                    return
        return
    known = {r['bv'] for s in searches for r in s['rows']} | set(old)
    targets = args[1:] or (list(views) if args[0] == 'refresh' else list(old))
    for bv in dict.fromkeys(targets):
        if bv not in known:
            raise ValueError(bv)
        if bv in views and views[bv]['check'] == 'ok' and args[0] != 'refresh':
            continue
        log, data = query('view', bvid=bv)
        fields = {k: data.get(k) for k in ['bvid','title','desc','owner','duration','pubdate','stat']}
        fields['parts'] = [p['part'] for p in data.get('pages', [])]
        views[bv] = dict(log, data=fields, check=check(data, bv))
        save(audit)
        print(bv, log.get('code'), fields['title'], flush=True)
        if log.get('http') in [412, 429] or log.get('code') in [-352, -412]:
            return


if __name__ == '__main__':
    main(sys.argv[1:] or ['view'])
