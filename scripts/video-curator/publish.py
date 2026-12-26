"""Join editorial decisions with verified API snapshots, then publish both outputs."""
import json
import math
import re
from collections import Counter
from datetime import datetime
from curate_bilibili import HERE, RAW, TZ, check

ROOT = HERE.parents[1]


def recognition(views, favorites, likes):
    # Smooth rates with 500 additional impressions to damp small samples.
    fav = min(1, favorites / (views + 500) / .06)
    like = min(1, likes / (views + 500) / .04)
    reach = min(1, math.log10(1 + views) / 5)
    return round(8 * fav + 4 * like + 3 * reach)


def tier(score):
    return 'S级·必看' if score >= 84 else 'A级·推荐' if score >= 72 else 'B级·拓展'


def duration(sec):
    hours, rem = divmod(sec, 3600)
    return (f'{hours:02}:' if hours else '') + f'{rem//60:02}:{rem%60:02}'


def main():
    raw = json.loads(RAW.read_text('utf8'))
    old = json.loads((HERE/'original.json').read_text('utf8'))
    searches, views = raw['searches'], raw['views']
    pool = {row['bv'] for s in searches for row in s['rows']} | set(old) | {bv for bv, log in views.items() if log.get("userPick")}
    toc = (ROOT/'content/book-toc/toc.js').read_text('utf8')
    sections = {x[0] for x in json.loads(re.search(r'const toc = (.+);', toc)[1])}
    selected, removed, reviewed = [], {}, set()
    for line in (HERE/'reviews.txt').read_text('utf8').splitlines():
        idx, bv, detail = line.split(' ', 2)
        assert bv in pool and bv not in reviewed and (bv not in old or old[bv] == int(idx))
        reviewed.add(bv)
        log = views[bv]
        d = log['data']
        if log.get('http') != 200 or log.get('code') != 0 or check(d, bv) != 'ok':
            removed[bv] = '详情核验未通过'
            continue
        if not re.match(r'\d+\.\d+(?:\.\d+)? ', detail):
            removed[bv] = detail
            continue
        section, level, density, beginner, practice, tags, start, note = detail.split(' ', 7)
        assert section in sections and level in ('零基础','低门槛','进阶')
        assert d['duration'] >= 60 and (log.get('userPick') or d['desc'].strip(' -\n\r'))
        assert start == '-' or re.search(r'(?m)^' + re.escape(start) + r'\s', d['desc'])
        stat = log.get('publishedStat', d['stat'])
        v, f, l = stat['view'], stat['favorite'], stat['like']
        scores = dict(density=int(density), beginner=int(beginner), practice=int(practice),
                      community=recognition(v, f, l))
        assert all(0 <= n <= cap for n, cap in zip(scores.values(), [40,25,20,15]))
        score = sum(scores.values())
        selected.append(dict(
            id=int(idx), bv=bv, title=d['title'], uploader=d['owner']['name'],
            durationSec=d['duration'], durationText=duration(d['duration']),
            pubDate=datetime.fromtimestamp(d['pubdate'], TZ).date().isoformat(),
            views=v, likes=l, favorites=f, coins=stat['coin'], favRate=round(f/v,8) if v else 0,
            chapter=int(section.split('.')[0]), sectionId=section, tags=tags.split(','),
            verified=True, verifiedDate=log['time'][:10], watchFrom='' if start == '-' else start,
            editorNote=note, scoreBreakdown=scores, qualityScore=score, level=level, tier=tier(score)))
        if log.get('userPick'):
            selected[-1].update(userPick=True, aid=d['aid'])
    assert set(old) <= reviewed and len({v['id'] for v in selected}) == len(selected)
    selected.sort(key=lambda v: (-v['qualityScore'], -v['scoreBreakdown']['density'], v['bv']))
    coverage, tiers = Counter(), Counter()
    for rank, v in enumerate(selected, 1):
        coverage[v['chapter']] += 1
        tiers[v['tier'][0]] += 1
        v.update(overallRank=rank, chapterRank=coverage[v['chapter']])
    assert len(selected) == 38 and [coverage[i] for i in range(1,11)] == [3,9,2,3,4,3,4,4,3,3]
    data = json.dumps(selected, ensure_ascii=False, indent=2).replace('<', r'\u003c')
    (ROOT/'content/videos/videos.js').write_text('// 由 scripts/video-curator/publish.py 生成，id 固定，按总榜排序。\nconst videos = '+data+';\n','utf8')
    report = [
        '# 视频课堂筛选审计', '',
        f"核验日 {min(v['verifiedDate'] for v in selected)} 至 {max(v['verifiedDate'] for v in selected)}（北京时间）。",
        f"搜索返回 {sum(len(s['rows']) for s in searches)} 行，搜索去重 {len({r['bv'] for s in searches for r in s['rows']})} 条，合并原池后 {len(pool)} 条。",
        f"根据题材、时长及教学信号初筛，未送详情 {len(pool)-len(views)} 条（含同名噪声，未判定失效）。",
        f"送检 {len(views)} 条，view 返回 code 0 且核心字段可解析 {sum(r['check']=='ok' for r in views.values())} 条，"
        f"其中简介有实质字符（去除空白和短横线）{sum(bool((r['data']['desc'] or '').strip(' -'+chr(10)+chr(13))) for r in views.values())} 条。",
        f"终选 {len(selected)} 条，原池保留 {sum(v['bv'] in old for v in selected)} 条。S / A / B 各 " + ' / '.join(str(tiers[x]) for x in 'SAB')+' 条。',
        '卷一至卷十依次为 ' + ' / '.join(str(coverage[i]) for i in range(1,11))+' 条。', '',
        '## 核验与评分', '',
        '仅核验公开元数据，不声称播放或通看。搜索 API 返回 HTTP 412 后停用，后续使用免登录公开搜索结果页，未处理验证码。详情均来自 view 接口。原始链接、时间与证据见 raw_candidates.json。',
        '先排除游戏、招新、纯剪辑和无关内容。优先车队培训、实操案例、权威讲解与实测记录。用户指定条目允许空简介。其余简介空白、占位或不足以判断讲解的短片不发布。',
        '前三维为编辑判断，依据标题、简介、分集、时长，逐项分见下表。干货 40 分（流程、参数与限制），新手 25 分（入门定位、语言与前置知识），实操 20 分（建模、验证或测试可复用性）。仅有车载记录的条目作为拓展。',
        '社区分 = round(8 × min(1, 收藏/(播放+500)/0.06) + 4 × min(1, 点赞/(播放+500)/0.04) + 3 × min(1, log10(播放+1)/5))。分母加 500 抑制小样本。展示收藏率用原始收藏/播放。S ≥ 84，A ≥ 72，其余 B。同分按干货降序、BV 升序。',
        '只有简介明确列出对应时间的条目填写起点。原池 ID 不用于新视频。', '',
        '## 搜索记录', '', '|卷|关键词|HTTP|行数|','|---|---|---|---|',
        *[f"|{s['chapter']}|{s['keyword']}|{s.get('http','失败')}|{len(s['rows'])}|" for s in searches],
        '', '## 终榜', '', '|总榜|卷 / 卷内|来源|BV|梯队 / 分数|干货 / 新手 / 实操 / 社区|点评|','|---|---|---|---|---|---|---|']
    for v in selected:
        bv = v['bv']
        report.append(f"|{v['overallRank']}|{v['chapter']} / {v['chapterRank']}|{'原池' if bv in old else '新增'}|[{bv}](https://www.bilibili.com/video/{bv}/)|{v['tier']} {v['qualityScore']}|"+' / '.join(map(str,v['scoreBreakdown'].values()))+f"|{v['editorNote']}|")
    report += ['', '## 未入榜及替换', '']
    report += [f"- {'原池' if bv in old else '新增候选'} {bv} · {views[bv]['data']['title']}。{why}" for bv,why in removed.items()]
    (HERE/'curation_report.md').write_text('\n'.join(report)+'\n','utf8')
    print('\n'.join(report[:8]))


if __name__ == '__main__':
    main()

