const tiers = ['S级·必看', 'A级·推荐', 'B级·拓展'];
const scoreAxes = [['density','干货密度',40], ['beginner','新手友好度',25], ['practice','工程实操性',20], ['community','社区认可度',15]];
const videoSystems = guides.map(g => g[0]);

function videoButtons(key, label, values, counts) {
  return `<div class="${key === 'view' ? 'switches' : 'filters'} filter-${key}" role="group" aria-label="${label}">
    ${key === 'view' ? '' : `<strong>${label}</strong>`}
    ${values.map((value,i) => {
      const text = key === 'tier' && i ? value[0] + '<span>级</span>' : value;
      const name = counts ? `${value} ${counts[i]} 条` : value;
      return `<button data-filter="${key}" value="${value}" aria-label="${name}" aria-pressed="${videoFilter[key] === value}">${text}${counts ? ` <b>${counts[i]}</b>` : ''}</button>`;
    }).join('')}
  </div>`;
}

function videoStats(v) {
  return `<div class="video-meta">
    <span>UP · ${escapeText(v.uploader)}</span><span>${v.durationText}</span>
    <span>${v.views.toLocaleString('zh-CN')} 播放</span>
    <span>${v.favorites.toLocaleString('zh-CN')} 收藏</span><span>收藏率 ${(v.favRate * 100).toFixed(2)}%</span>
  </div>`;
}

function videoSummary(v, grouped = false) {
  return `<div class="vc-top">
    <span class="rank-stamp">${grouped ? '卷内 ' : ''}#${pad(grouped ? v.chapterRank : v.overallRank)}</span>
    <b class="tier">${v.bv===brakeCourse?'L2 · 片段核验':'旧榜 '+v.tier[0]+' · 候选'}</b>
    <span class="badge">${v.bv===brakeCourse?'已读转录与抽帧 · 整课待核':'元数据参考 · 待内容复核'}</span>
    <strong class="total-score" title="旧版元数据筛选分，非内容质量评价">${v.qualityScore}<small> / 100 · 参考</small></strong>
  </div>`;
}

function videoNote(v) {
  return `<blockquote class="vc-note"><strong>编辑提示</strong>${v.editorNote}</blockquote>`;
}

function videoActions(v) {
  return `<div class="vc-foot">
    <a href="#watch/${v.id}">评分与原书小节 ${icon('arrow-right',14)}</a>
    <a href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">B 站原帖 ${icon('arrow-up-right',14)}</a>
    ${starBtn('watch/' + v.id)}
  </div>`;
}

function podium() {
  return `<div class="podium" aria-label="编辑部总榜前三名">
    ${videos.slice(0,3).map((v,i) => `<article class="video-card podium-card" data-bv="${v.bv}">
      <div class="vc-top">
        <strong class="honor">${['状元','榜眼','探花'][i]} · <b>#${pad(v.overallRank)}</b></strong>
        <span class="total-score" title="旧版元数据筛选分，非内容质量评价">${v.qualityScore}<small> / 100 · 参考</small></span>
      </div>
      <h3><a href="#watch/${v.id}">${escapeText(v.title)}</a></h3>
      <div class="video-meta"><span>UP · ${escapeText(v.uploader)}</span><span>${v.durationText}</span><span>收藏率 ${(v.favRate*100).toFixed(2)}%</span></div>
      ${videoNote(v)}
      ${videoActions(v)}
    </article>`).join('')}
  </div>`;
}

function videoCard(v, grouped) {
  const stage = videoToSeriesStage[v.bv];
  return `<article class="video-card" data-bv="${v.bv}">
    ${videoSummary(v, grouped)}
    ${stage ? `<a class="series-badge" href="#series/${stage.slug}/${stage.id}">全流程 · 阶段 ${stage.code} ↗</a>` : ''}
    ${videoExplainers[v.bv] ? `<a class="diagram-badge" href="#watch/${v.id}">互动动画图解 ↗</a>` : ''}
    <h3><a href="#watch/${v.id}">${escapeText(v.title)}</a></h3>
    ${videoStats(v)}
    <div class="vc-tags"><span class="badge">${v.level}</span><span class="badge">${chapterName(v.chapter)}</span>
      ${v.tags.slice(0,2).map(t => `<span class="badge dashed">${t}</span>`).join('')}
    </div>
    ${videoNote(v)}
    ${videoActions(v)}
  </article>`;
}

function videoMatches(v, query) {
  const synonyms = {刹车:'制动', 悬挂:'悬架', 空动:'空气动力学', 重心:'质心', 头枕:'座舱'};
  const text = [v.title,v.bv,v.aid ? 'av'+v.aid : '',v.uploader,...v.tags,v.editorNote,chapterName(v.chapter)].join(' ').toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every(q =>
    text.includes(q) || text.includes(q.replace(/刹车|悬挂|空动|重心|头枕/g, word => synonyms[word])));
}

function videoBoard(query = '') {
  const {view, system, level, tier} = videoFilter;
  const grouped = view === '按系统分组';
  const pool = videos.filter(v => videoMatches(v, query) && (level === '全部' || level === v.level) && (tier === '全部' || tier === v.tier));
  const counts = [pool.length, ...videoSystems.map((_,i) => pool.filter(v => v.chapter === i+1).length)];
  const shown = pool.filter(v => system === '全部' || chapterName(v.chapter) === system);
  const featured = !grouped && shown.length === videos.length;
  const remaining = featured ? shown.slice(3) : shown;
  const groups = grouped ? videoSystems : tiers;
  return `<div class="catalog-bar video-toolbar">
      ${videoButtons('view','展示方式',['阶梯总榜','按系统分组'])}
      <div class="video-filters">
        ${videoButtons('level','门槛',['全部','零基础','低门槛','进阶'])}
        ${videoButtons('tier','梯队',['全部', ...tiers])}
      </div>
      <span aria-live="polite">已选 ${shown.length} / ${videos.length} 条</span>
      <button data-act="clear-video">清除筛选</button>
    </div>
    ${videoButtons('system','系统',['全部', ...videoSystems],counts)}
    ${featured ? podium() : ''}
    ${shown.length ? groups.map((name, i) => {
      const rows = remaining.filter(v => (grouped ? chapterName(v.chapter) : v.tier) === name);
      if (!rows.length) return '';
      return `<section class="rank-group">
        <h2><em>${grouped ? chapterMeta[i].stamp : ['84–100','72–83','0–71'][i]}</em>${name}<small>${rows.length} 条</small></h2>
        <div class="video-grid">${rows.map(v => videoCard(v, grouped)).join('')}</div>
      </section>`;
    }).join('') : `<div class="empty">没有符合这组条件的视频。<button data-act="clear-video">清除筛选</button></div>`}`;
}

function renderVideos() {
  return `<div class="wrap page-wrap">
    <div class="dark-banner video-banner" style="--garage:var(--img-cover-videos)">
      <div>
        <a class="crumb" href="#home">${icon('arrow-left',14)} 返回首页</a>
        <div class="banner-pills">
          <span class="bpill accent">视频课堂</span><span class="bpill">${videos.length} 条视频目录</span>
          <span class="bpill">${topVideos.length} 条旧版 S 级候选</span>
        </div>
        <h1>车队实操与技术视频</h1>
        <p>旧榜只按元数据初筛，内容待核验。播放需联网。<a href="#study">工程问题与片段拆解 →</a></p>
      </div>
      <div class="collage" aria-hidden="true">
        ${[0,1,2,3].map(i => `<div class="collage-cell c${i}" style="background-image:url(lessons.webp)"></div>`).join('')}
      </div>
    </div>
    <div class="videos-hub-bar">
      <span><a href="#series"><span>8 大专题 · </span>车架${seriesWorkflows.chassis.videos.length} / 空动11 / 悬架14 / 电车15 / 制动9 / 加工12 / 测试${seriesWorkflows.testing.videos.length} / 动力6</a></span>
      <a href="#import">＋ 导入视频</a>
    </div>
    ${importStrip()}
    <div class="video-search"><input type="search" id="videoQuery" aria-label="搜索视频" placeholder="搜标题、BV号、av号、UP主、车队或标签（如 莞翎 / CATIA / av41331573）"><button data-act="clear-query">清空</button></div>
    <div id="videoBoard">${videoBoard()}</div>
  </div>`;
}

function relatedVideos(v) {
  return videos.filter(x => x !== v).map(x => {
    let score = 0;
    const reasons = [];
    function add(points, reason) { score += points; reasons.push(reason); }
    if (videoExplainers[v.bv]?.series.some(e=>e.bv===x.bv) || videoExplainers[x.bv]?.series.some(e=>e.bv===v.bv)) add(25,'同系列');
    else if (v.uploader === x.uploader) add(25,'同 UP 主');
    if (x.chapter === v.chapter) add(40,'同系统·'+chapterName(v.chapter));
    for (const tag of x.tags) if (v.tags.includes(tag)) add(18,'共享标签·'+tag);
    if ((v.level==='零基础' && x.level!=='零基础') || (v.level==='低门槛' && x.level==='进阶')) add(8,'进阶衔接');
    if (videoExplainers[x.bv]) add(10,'互动图解');
    return {x, score, reasons};
  }).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,4);
}

function renderPowertrainLesson(bv) {
  const v = seriesWorkflows.powertrain.videos.find(item=>item.bv===bv);
  const stage = videoToSeriesStage[bv];
  return `<div class="wrap page-wrap watch-page">
    ${pageHeader('系列补充课','POWERTRAIN / '+stage.code,escapeText(v.title),`UP ${escapeText(v.uploader)} · ${v.durationText} · ${bv}`,'series/powertrain/'+stage.id,'返回动力与冷却')}
    <div class="series-jump-banner">${watchStageLink(stage)}</div>
    ${watchMiniDiagram(bv)}
    <div class="watch-actions"><a class="primary" href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">前往 B 站观看 ↗</a></div></div>`;
}

function renderPreloadLesson() {
  const v = preloadVideo;
  return `<div class="wrap page-wrap watch-page">
    ${pageHeader('系列补充课','OPTIMUM G / 04',v.title,`UP ${v.uploader} · ${v.durationText} · ${v.bv}`,'series/braking/5','返回差速器阶段')}
    <div class="series-jump-banner"><span>观察预载变化对弯中轮速差和出弯牵引力的影响。</span>
      <a href="#series/braking/5">进入阶段 05 →</a></div>
    ${watchMiniDiagram(v.bv)}
    <div class="watch-actions"><a class="primary" href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">前往 B 站观看 ↗</a>
      <a href="#chapter/7/7.3.3">原书 7.3.3 · 摩擦片式限滑差速器</a></div></div>`;
}

function watchStageLink(stage) {
  const wf = seriesWorkflows[stage.slug];
  return `<span>已整合进《${wf.title} · ${wf.stages.length} 阶段交互动画专题》 · 当前对应阶段 ${stage.code} · ${stage.title}</span>
    <a href="#series/${stage.slug}/${stage.id}">进入阶段 ${stage.code} →</a>`;
}

function watchMiniDiagram(bv) {
  const stages = stagesByVideo[bv];
  if (!stages) return '';
  const first = stages[0];
  return `<section class="watch-mini-diagram" data-bv="${bv}" data-slug="${first.slug}">
    ${stages.length > 1 ? `<div class="stage-submodes mini-switch" role="group" aria-label="切换专题图解">
      ${stages.map(s=>`<button data-mini-series="${s.slug}" aria-pressed="${s===first}">${seriesWorkflows[s.slug].shortName}</button>`).join('')}
    </div>` : ''}
    <div class="mini-stage">${miniStage(first)}</div>
    <p class="ex-note"><strong>编绘说明　</strong>图解依据公开标题、合集结构、FSCC / FS Rules 与原书提炼，未逐帧听写原视频音频。尺寸与验收要求以当季官方规则为准。</p>
  </section>`;
}

function miniStage(s) {
  const wf = seriesWorkflows[s.slug];
  const calc = s.calcIds?.[0];
  const [key,label] = s.bookRefs[0];
  const ref = calc === 'tools' ? '<a href="#tools">工具 · 轮胎曲线</a>' :
    calc != null ? `<a href="#calc/${calc}">计算器 · ${tools[calc][1]}</a>` :
    `<a href="#chapter/${key}">原书 ${key.split('/')[1]} · ${label}</a>`;
  return `<h2 aria-live="polite">10 秒看懂核心机理 <small>· 对应${wf.shortName}阶段 ${s.code}「${s.title}」</small></h2>
    <div class="mini-art">${stageDiagram(wf,s.id-1,0,'mini-mode')}</div>
    <div class="mini-summary">
      ${[['red','红线'],['blue','逻辑'],['green','类比']].map(([key,name])=>
        `<p><b>${name}</b>${key === 'green' ? s.cards[key] : s.cards[key].replace(/。.*$/, '。')}</p>`).join('')}
      <div class="mini-links"><a href="#series/${s.slug}/${s.id}">打开完整全流程专题 →</a>${ref}</div>
    </div>`;
}

function mountMiniDiagrams(signal, reduced) {
  const root = $('.watch-mini-diagram');
  if (root.matches('.mach-preview') && !root.querySelector('.overview')) toggleSheet(root.querySelector('.sheet-toggle'));
  if (reduced) root.getAnimations({subtree:true}).forEach(a=>a.cancel());
  root.addEventListener('click', e=>{
    const b = e.target.closest('button');
    if (!b) return;
    if (b.matches('.sheet-toggle')) return toggleSheet(b);
    const {miniSeries,miniMode} = b.dataset;
    if (miniSeries) {
      const s = stagesByVideo[root.dataset.bv].find(stage=>stage.slug === miniSeries);
      root.dataset.slug = s.slug;
      root.querySelectorAll('[data-mini-series]').forEach(el=>el.setAttribute('aria-pressed', el===b));
      $('.series-jump-banner').innerHTML = watchStageLink(s);
      replaceDiagram(root.querySelector('.mini-stage'), miniStage(s), false, reduced);
    } else if (miniMode != null) {
      const art = root.querySelector('.mini-art');
      const index = Number(art.querySelector('.workflow-svg').dataset.workflowStage) - 1;
      replaceDiagram(art, stageDiagram(seriesWorkflows[root.dataset.slug],index,+miniMode,'mini-mode'), true, reduced);
      art.querySelector('[aria-pressed=true][data-mini-mode]').focus({preventScroll:true});
    }
  }, {signal});
}

function renderWatch(i) {
  const v = videoById.get(i);
  const stage = videoToSeriesStage[v.bv];
  const reading = articles.filter(a => a.linkedChapter === v.chapter);
  const related = relatedVideos(v);
  const [id, section, page] = refSection(v.sectionId);
  return `<div class="wrap page-wrap watch-page">
    ${pageHeader('视频·详情', `BILIBILI　/　${v.bv}　/　${chapterMeta[v.chapter-1].stamp}`,
      escapeText(v.title), `${chapterName(v.chapter)} · 卷内第 ${v.chapterRank} 名 · 发布于 ${v.pubDate}`,
      'videos', '视频课堂', starBtn('watch/' + i))}
    ${v.bv===brakeCourse?brakeStudy():''}${renderEvidence(v)}
    ${stage ? `<div class="series-jump-banner">${watchStageLink(stage)}</div>` : ''}
    ${videoExplainers[v.bv] ? renderExplainer(v) : watchMiniDiagram(v.bv)}
    <div class="reader-layout">
      <article>
        <div class="side-card watch-card">
          ${videoSummary(v)}
          ${videoStats(v)}
          <div class="vc-tags">${[...new Set([v.level,chapterName(v.chapter),...v.tags])].map(t => `<span class="badge">${t}</span>`).join('')}</div>
          ${videoNote(v)}
          <div class="score-bars">
            ${scoreAxes.map(([key, label, max]) => {
              const n = v.scoreBreakdown[key];
              return `<div><span>${label}</span><span class="track"><i style="width:${100*n/max}%"></i></span><b>${n} / ${max}</b></div>`;
            }).join('')}
          </div>
          <p class="source-cite">${v.verifiedDate} 元数据登记 · ${v.likes.toLocaleString('zh-CN')} 点赞 · ${v.coins.toLocaleString('zh-CN')} 投币</p>
          <details class="score-guide"><summary>历史筛选分依据与证据边界</summary>
            <p>前三项由编辑根据标题、简介、分集和时长评估，未逐条完整观影，不是工程质量或教学效果的验证。社区分包括收藏率 8 分、点赞率 4 分、播放规模 3 分。</p>
            <p>为减小样本量的影响，评分时两项比率均以播放量加 500 为分母，分别在 6% 和 4% 封顶。播放规模按 log₁₀(1 + 播放量) / 5 折算，最高 3 分。三项相加后取整。卡片展示原始收藏率。</p>
          </details>
          <div class="watch-actions"><a class="primary" href="${biliUrl(v)}" target="_blank" rel="noopener noreferrer">${icon('play',16)} 前往 B 站观看 ${icon('arrow-up-right',15)}</a>
          ${v.watchFrom ? `<span class="start-at">简介标注起点（未核验实片） ${v.watchFrom}</span>` : ''}</div>
        </div>
      </article>
      <aside>
        <div class="side-card">
          <h3>原书配套小节</h3>
          <a href="#chapter/${v.chapter}/${id}">${id}　${section} →</a>
          <div class="watch-pdf">${pdfLink(page)}</div>
        </div>
        ${reading.length ? `<div class="side-card watch-reading"><h3>同卷精读文章</h3>
          <div class="row-list">${reading.map(a => listRow('article/' + articles.indexOf(a), a.title, `${a.level} · ${a.readMin} 分钟`, 'file-text')).join('')}</div>
        </div>` : ''}
        <div class="side-card"><h3>${chapterName(v.chapter)} · 相关视频</h3>
          <div class="row-list">${related.map(({x,reasons}) => listRow('watch/' + x.id, escapeText(x.title), `<span class="match-reason">${reasons.join(' / ')}</span>`, 'circle-play')).join('')}</div>
        </div>
      </aside>
    </div>
  </div>`;
}
