function workflowWithImports(slug) {
  const wf = seriesWorkflows[slug];
  const local = getImportedVideos().filter(v => v.targetSeries === slug);
  return {...wf, videos:[...wf.videos, ...local].sort((a,b) => a.stage - b.stage)};
}

function renderSeriesHub() {
  return `<div class="wrap page-wrap">
    ${pageHeader('系列·专题','DESIGN WORKFLOWS','全流程专题合集','按设计阶段看图解，按原合集追课，完成交付自查。','videos','视频课堂')}
    <div class="series-switch"><a href="#import">＋ 快速导入分析视频</a></div>
    <div class="series-hub">${Object.keys(seriesWorkflows).map(slug => {
      const wf = workflowWithImports(slug);
      return `<article class="series-card">
        <strong>${slug.toUpperCase()} · ${wf.highlight}</strong>
        <h2>${wf.title}</h2>
        <p>${wf.videos.length} 条视频 · ${seriesDuration(wf.videos)} · ${wf.stages.length} 阶段</p>
        <div>${wf.stages.slice(0,4).map(s=>`<a href="#series/${slug}/${s.id}">${s.code} ${s.shortTitle}</a>`).join('')}</div>
        <a href="#series/${slug}">进入${wf.shortName}工作室 →</a>
      </article>`;
    }).join('')}</div></div>`;
}

function seriesSwitch(slug) {
  const local = getImportedVideos();
  return `<div class="series-switch"><a href="#series">全部专题</a>${Object.values(seriesWorkflows).map(wf =>
    `<a href="#series/${wf.slug}" ${slug === wf.slug ? 'aria-current="page"' : ''}>${wf.shortName || wf.title}全流程
    （${wf.videos.length + local.filter(v=>v.targetSeries===wf.slug).length}）</a>`).join('')}
    <a href="#import">＋ 导入视频</a></div>`;
}

function seriesDuration(items) {
  const sec = items.reduce((n,v) => n + (v.durationSec || 0), 0);
  const unknown = items.filter(v => !v.durationSec).length;
  return `${pad(Math.floor(sec/3600))}:${pad(Math.floor(sec/60)%60)}:${pad(sec%60)}${unknown ? ' · '+unknown+' 条时长待补' : ''}`;
}

function playlistRows(wf, view) {
  if (view !== 'group') return wf.videos.map(v => seriesVideo(v,true)).join('');
  const groups = new Map();
  for (const v of wf.videos) {
    if (!groups.has(v.seriesGroup)) groups.set(v.seriesGroup, []);
    groups.get(v.seriesGroup).push(v);
  }
  const episodePattern = new RegExp(importRules.episode);
  // The suspension syllabus mixes numbered lessons, seminars and years in titles.
  const episode = v => wf.slug === 'ev'
    ? Number(v.title.match(/第(\d+)[课讲]/)?.[1] ?? 999)
    : wf.slug === 'suspension'
    ? (suspensionVideos.indexOf(v) + 1 || 999)
    : Number(v.title.match(episodePattern)?.[0].match(/\d+/)[0] || 999);
  return [...groups].map(([name,items]) =>
    `<section class="playlist-group"><h3>${escapeText(name)}<small>${items.length} 条 · ${seriesDuration(items)}</small></h3>
    ${items.sort((a,b)=>episode(a)-episode(b)).map(v => seriesVideo(v,true)).join('')}</section>`).join('');
}

function seriesVideo(item, directory = false) {
  const id = videos.find(v => v.bv === item.bv)?.id;
  const local = !!item.canonicalUrl;
  return `<div class="series-video" data-bv="${item.bv}">
    ${directory ? `<button data-jump-stage="${item.stage}" aria-label="跳到阶段 ${pad(item.stage)}">${pad(item.stage)} ↗</button>` : ''}
    <div><strong>${escapeText(item.title)}</strong>${item.apiTitle ? `<small>B 站现题 · ${escapeText(item.apiTitle)}</small>` : ''}<small>${local ? '<b class="series-badge">本地导入</b>' : item.role} · UP ${escapeText(item.uploader || '待补')} · ${escapeText(item.durationText || '时长待补')}${item.userPick ? ' · 用户投稿' : ''}</small></div>
    <div>${id != null ? `<a href="#watch/${id}">站内详情</a>` : ''}
    <a href="${item.canonicalUrl || biliUrl(item)}" target="_blank" rel="noopener noreferrer">B 站原帖 ↗</a>
    ${local ? removeImportButton(item) : ''}</div>
  </div>`;
}

function seriesStage(wf, index, mode = 0) {
  const s = wf.stages[index];
  const load = s.subModes?.[mode];
  return `<div class="series-heading">
    <h2 aria-live="polite">${s.code} · ${s.title}${load ? ' / ' + load.label : ''}</h2>
    <span>交付物 · ${s.deliverable}</span></div>
    ${load ? `<div class="stage-submodes">${s.subModes.map((m,i) =>
      `<button data-loadcase="${i}" aria-pressed="${i === mode}">${m.label}</button>`).join('')}</div>
      <p>${load.desc}重点看${load.highlight}。</p>` : ''}
    <button class="sheet-toggle" aria-pressed="false">查看全图 · 当前可左右滑动 ↔</button>
    <div class="sheet-scroll" tabindex="0" aria-label="工程图，窄屏可横向滚动">${workflowDiagramRenderers[wf.diagram](index, mode)}</div>
    <div class="ex-cards">${[['red','规则与交付红线'],['blue','工程师底层逻辑'],['green','小白大白话类比']].map(([key,title]) =>
      `<div><b>${title}</b><p>${s.cards[key]}</p></div>`).join('')}</div>
    <section class="stage-videos"><h3>本阶段配套视频</h3>
      ${wf.videos.filter(v => v.stage === s.id).map(v => seriesVideo(v)).join('')}
      <div class="stage-refs">
        ${s.bookRefs.map(([key,label]) => `<a href="#chapter/${key}">原书 ${key.split('/')[1]} · ${label}</a>`).join('')}
        ${s.articleIds.map(id => `<a href="#article/${id}">精读 · ${articles[id].title}</a>`).join('')}
        ${(s.calcIds || []).map(i=>i === 'tools' ? '<a href="#tools">工具 · 轮胎曲线</a>' :
          `<a href="#calc/${i}">计算 · ${tools[i][1]}</a>`).join('')}
        ${s.id === wf.stages.length ? `<button data-jump-stage="1">回到 01 · ${wf.slug === 'suspension' ? '轮胎目标与外倾复核' : '规则复核'} ↩</button>` : ''}
      </div>
    </section>`;
}

function renderSeriesPage(slug, initialStage = 1) {
  const wf = workflowWithImports(slug);
  const index = Number.isInteger(initialStage) && wf.stages[initialStage - 1] ? initialStage - 1 : 0;
  return `<div class="wrap page-wrap">
    ${pageHeader('系列·专题', `${slug.toUpperCase()} WORKFLOW / ${wf.videos.length} VIDEOS / ${wf.stages.length} STAGES`, wf.title, wf.subtitle,
      'videos', '视频课堂', starBtn('series/' + slug))}
    ${seriesSwitch(slug)}
    <div class="series-meta"><span>${wf.videos.length} 条视频</span><span>${seriesDuration(wf.videos)}</span>
      <span>${wf.stages.length} 个交互阶段</span><span>${wf.checks.length} 项交付自查</span></div>
    <section class="series-studio" data-slug="${slug}">
      <p class="ex-note"><strong>编绘说明　</strong>${wf.notice}</p>
      <div class="series-stepper" style="--steps:${wf.stages.length}" role="group" aria-label="设计阶段">${wf.stages.map((s,i) =>
        `<button data-step="${i}" aria-pressed="${i === index}"><b>${s.code}</b>${s.shortTitle}<small>${s.phase}</small></button>`).join('')}</div>
      <div class="ex-controls"><button data-nav="-1">← 上一步</button><button data-play>自动演示</button><button data-nav="1">下一步 →</button></div>
      <div class="series-stage">${seriesStage(wf, index)}</div>
      <section class="series-playlist"><h2>全系列目录 · ${wf.videos.length} 条</h2>
        <div class="playlist-switch" role="group" aria-label="目录排序">
          <button data-playlist-view="stage" aria-pressed="true">按设计阶段 01→${pad(wf.stages.length)}</button>
          <button data-playlist-view="group" aria-pressed="false">按同系列合集分组</button>
        </div>
        <p class="ex-note">阶段号与课程编号独立。${slug==='chassis'?'莞翎系列未收录【04】。':''}观看 B 站原帖需联网。</p>
        <div class="playlist-rows">${playlistRows(wf, 'stage')}</div>
      </section>
      <section class="series-check ex-check"><h2>全流程交付自查</h2><output>0 / 6</output>
        <progress aria-label="自查进度" value="0" max="6"></progress>
        ${wf.checks.map(([q,note,ref]) => `<div><label><input type="checkbox">${q}</label>
          <small>${note} <a href="#chapter/${parseInt(ref)}/${ref}">原书 ${ref} ↗</a></small></div>`).join('')}
      </section>
    </section></div>`;
}

function mountSeriesStudio(signal, reduced) {
  const root = $('.series-studio');
  let wf = workflowWithImports(root.dataset.slug);
  let view = $('.playlist-switch [aria-pressed=true]').dataset.playlistView;
  const steps = $$('.series-stepper button');
  const play = $('.series-studio [data-play]');
  const stage = $('.series-stage');
  let index = Number($('.workflow-svg').dataset.workflowStage) - 1;
  let timer;
  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = '自动演示';
    play.setAttribute('aria-pressed', false);
  }
  function mark() {
    steps.forEach((b,i) => b.setAttribute('aria-pressed', i === index));
    const active = steps[index];
    active.classList.add('visited');
    const strip = active.parentElement;
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }
  function show(next, mode = 0) {
    index = (next + steps.length) % steps.length;
    const sheet = stage.querySelector('.sheet-scroll');
    const same = Number($('.workflow-svg').dataset.workflowStage) === index + 1;
    const left = same ? sheet.scrollLeft : 0;
    const fit = sheet.classList.contains('overview');
    const previous = stage.querySelector('.cop-marker')?.dataset.x;
    stage.innerHTML = seriesStage(wf, index, mode);
    if (fit) {
      $('.sheet-scroll').classList.add('overview');
      $('.sheet-toggle').setAttribute('aria-pressed', true);
      $('.sheet-toggle').textContent = '放大图纸 ↗';
    }
    $('.sheet-scroll').scrollLeft = left;
    const marker = stage.querySelector('.cop-marker');
    if (same && marker && previous && !reduced) {
      marker.animate([{transform:`translateX(${previous - marker.dataset.x}px)`},{transform:'none'}], {duration:420,easing:'ease-out'});
    }
    mark();
    history.replaceState(null, '', '#series/' + wf.slug + '/' + (index + 1));
  }
  mark();
  stop();
  play.disabled = reduced;
  if (reduced) stage.querySelector('.cop-marker')?.getAnimations().forEach(a=>a.cancel());
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b === play) {
      if (timer || reduced) return stop();
      play.textContent = '暂停演示';
      play.setAttribute('aria-pressed', true);
      timer = setInterval(() => show(index + 1), 7500);
      return;
    }
    stop();
    if (b.matches('.sheet-toggle')) {
      const fit = stage.querySelector('.sheet-scroll').classList.toggle('overview');
      b.setAttribute('aria-pressed', fit);
      b.textContent = fit ? '放大图纸 ↗' : '查看全图 · 当前可左右滑动 ↔';
      return;
    }
    const d = b.dataset;
    if (d.playlistView) {
      view = d.playlistView;
      $$('.playlist-switch button').forEach(el => el.setAttribute('aria-pressed', el === b));
      $('.playlist-rows').innerHTML = playlistRows(wf, view);
      b.focus({preventScroll:true});
    }
    if (d.removeImport && removeImport(d.removeImport)) {
      wf = workflowWithImports(wf.slug);
      const fresh = document.createElement('div');
      fresh.innerHTML = renderSeriesPage(wf.slug,index+1);
      for (const selector of ['.page-header .eyebrow','.series-switch','.series-meta','.series-playlist h2','.stage-videos']) {
        $(selector).replaceWith(fresh.querySelector(selector));
      }
      $('.playlist-rows').innerHTML = playlistRows(wf, view);
      $('.playlist-switch [aria-pressed=true]').focus({preventScroll:true});
    }
    if (d.step != null) show(+d.step);
    if (d.nav) show(index + Number(d.nav));
    if (d.loadcase != null) {
      show(index, +d.loadcase);
      $(`[data-loadcase="${d.loadcase}"]`).focus({preventScroll:true});
    }
    if (d.jumpStage) {
      show(Number(d.jumpStage) - 1);
      steps[index].focus({preventScroll:true});
      $('.series-stepper').scrollIntoView({behavior:reduced ? 'instant' : 'smooth'});
    }
  }, {signal});
  $('.series-check').addEventListener('change', () => {
    const n = $$('.series-check input:checked').length;
    $('.series-check progress').value = n;
    $('.series-check output').value = `${n} / ${wf.checks.length}${n === wf.checks.length ? ' · PRE-CHECK PASS ✓' : ''}`;
  }, {signal});
  signal.addEventListener('abort', stop, {once:true});
  window.addEventListener('pagehide', stop, {signal});
}
