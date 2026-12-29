function workflowWithImports(slug) {
  const wf = seriesWorkflows[slug];
  const local = getImportedVideos().filter(v => v.targetSeries === slug);
  const videos = [...wf.videos, ...local];
  if (!['testing','chassis'].includes(slug)) videos.sort((a,b) => a.stage - b.stage);
  return {...wf, videos};
}

const seriesProgressKey = 'fl_series_progress';
function readSeriesProgress() {
  let raw;
  try { raw = JSON.parse(localStorage.getItem(seriesProgressKey)); } catch { return {}; }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  return raw;
}

function progressFor(wf, records = readSeriesProgress()) {
  const row = records[wf.slug] || {};
  const valid = (items,min,n) => Array.isArray(items)
    ? [...new Set(items.filter(i=>Number.isInteger(i) && i>=min && i<min+n))] : [];
  const visited = valid(row.visited,1,wf.stages.length);
  return {lastStage:visited.includes(row.lastStage) ? row.lastStage : visited.at(-1) || 1,
    visited, checks:valid(row.checks,0,wf.checks.length)};
}

function seriesComplete(wf, {visited, checks}) {
  return visited.length === wf.stages.length && checks.length === wf.checks.length;
}

function mountSeriesHub() {
  const map = $('.coupling-map');
  function selectSystem(node) {
    const slug = node.dataset.coupleNode;
    const neighbors = new Set();
    for (const edge of map.querySelectorAll('[data-couple-link]')) {
      const ends = edge.dataset.coupleLink.split(' ');
      const active = ends.includes(slug);
      edge.classList.toggle('connected', active);
      if (active) ends.forEach(end=>neighbors.add(end));
    }
    for (const other of map.querySelectorAll('[data-couple-node]')) {
      other.setAttribute('aria-pressed', other === node);
      other.classList.toggle('connected', neighbors.has(other.dataset.coupleNode));
    }
    map.querySelector('.coupling-panel').innerHTML = couplingPanel(slug);
  }
  selectSystem(map.querySelector('[aria-pressed=true]'));
  map.onclick = e => {
    const node = e.target.closest('[data-couple-node]');
    if (node) selectSystem(node);
    if (e.target.matches('.sheet-toggle')) {
      toggleSheet(e.target);
      const active = map.querySelector('[data-couple-node][aria-pressed=true]');
      const {left,width} = active.getBoundingClientRect();
      sheet.scrollLeft += left + width/2 - sheet.getBoundingClientRect().left - sheet.clientWidth/2;
    }
  };
  map.onkeydown = e => {
    if (e.target.matches('[data-couple-node]') && ['Enter',' '].includes(e.key)) {
      e.preventDefault();
      selectSystem(e.target);
    }
  };
  const sheet = map.querySelector('.sheet-scroll');
  if (sheet.scrollWidth > sheet.clientWidth) toggleSheet(map.querySelector('.sheet-toggle'));
  const reset = $('[data-reset-series]');
  const confirm = $('[data-confirm-series]');
  reset.onclick = () => {
    confirm.hidden = !confirm.hidden;
    reset.setAttribute('aria-expanded', !confirm.hidden);
  };
  confirm.onclick = () => {
    try { localStorage.removeItem(seriesProgressKey); }
    catch { confirm.textContent = '无法清除，请检查浏览器存储权限'; return; }
    render();
    $('[data-reset-series]').focus();
  };
}

function renderSeriesHub() {
  const workflows = Object.values(seriesWorkflows);
  const entries = workflows.flatMap(wf=>wf.videos);
  return `<div class="wrap page-wrap">
    ${pageHeader('系列·专题','DESIGN WORKFLOWS','全流程专题合集','按设计阶段看图解，按原合集追课，完成交付自查。','videos','视频课堂')}
    <div class="series-switch series-summary">
      <strong>${workflows.length} 大专题 · ${entries.length} 条视频条目（去重后 ${new Set(entries.map(v=>v.bv)).size} 条）</strong>
      <a href="#onboarding">新队员 7 天入队路线图 →</a>
      <a href="#import">＋ 快速导入分析视频</a>
      <button data-reset-series aria-expanded="false">重置学习进度</button>
      <button data-confirm-series hidden>确认清空全部专题进度</button>
    </div>
    ${renderSystemsCouplingMap()}
    <div class="series-hub">${Object.keys(seriesWorkflows).map(slug => {
      const wf = workflowWithImports(slug);
      const {lastStage,visited,checks} = progressFor(wf);
      const done = seriesComplete(wf, {visited,checks});
      return `<article class="series-card" data-slug="${slug}">
        <strong>${slug.toUpperCase()} · ${wf.highlight}</strong>
        <h2>${wf.title}</h2>
        <p>${wf.videos.length} 条视频 · ${seriesDuration(wf.videos)} · ${wf.stages.length} 阶段</p>
        <div>${wf.stages.slice(0,4).map(s=>`<a href="#series/${slug}/${s.id}">${s.code} ${s.shortTitle}</a>`).join('')}</div>
        <div class="series-metrics">
          <label>已阅阶段 ${visited.length} / ${wf.stages.length}<progress value="${visited.length}" max="${wf.stages.length}"></progress></label>
          <label>自查完成 ${checks.length} / ${wf.checks.length}<progress value="${checks.length}" max="${wf.checks.length}"></progress></label>
        </div>
        <a href="#series/${slug}/${lastStage}">${done ? '✓ 已完成复习' : visited.length ? '继续第 '+pad(lastStage)+' 阶段 →' : '开始学习 →'}</a>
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
  if (view !== 'group') {
    const ordered = ['testing','chassis'].includes(wf.slug) ? [...wf.videos].sort((a,b)=>a.stage-b.stage) : wf.videos;
    return ordered.map(v => seriesVideo(v,true)).join('');
  }
  const groups = new Map();
  for (const v of wf.videos) {
    if (!groups.has(v.seriesGroup)) groups.set(v.seriesGroup, []);
    groups.get(v.seriesGroup).push(v);
  }
  const episodePattern = new RegExp(importRules.episode);
  // The suspension syllabus mixes numbered lessons, seminars and years in titles.
  const episode = v => wf.slug === 'testing' ? 0 : wf.slug === 'ev'
    ? Number(v.title.match(/第(\d+)[课讲]/)?.[1] ?? 999)
    : wf.slug === 'suspension'
    ? (suspensionVideos.indexOf(v) + 1 || 999)
    : Number(v.title.match(episodePattern)?.[0].match(/\d+/)[0] || 999);
  return [...groups].map(([name,items]) =>
    `<section class="playlist-group"><h3>${escapeText(name)}<small>${items.length} 条 · ${seriesDuration(items)}</small></h3>
    ${items.sort((a,b)=>episode(a)-episode(b)).map(v => seriesVideo(v,true)).join('')}</section>`).join('');
}

function seriesVideo(item, directory = false) {
  const id = item.bv === preloadVideo.bv ? item.bv : videos.find(v => v.bv === item.bv)?.id ??
    (videoToSeriesStage[item.bv]?.slug === 'powertrain' ? item.bv : null);
  const local = !!item.canonicalUrl;
  return `<div class="series-video" data-bv="${item.bv}">
    ${directory ? `<button data-jump-stage="${item.stage}" aria-label="跳到阶段 ${pad(item.stage)}">${pad(item.stage)} ↗</button>` : ''}
    <div><strong>${escapeText(item.title)}</strong>${item.apiTitle ? `<small>B 站现题 · ${escapeText(item.apiTitle)}</small>` : ''}<small>${local ? '<b class="series-badge">本地导入</b>' : item.role} · UP ${escapeText(item.uploader || '待补')} · ${escapeText(item.durationText || '时长待补')}${item.userPick ? ' · 用户投稿' : ''}</small></div>
    <div>${id != null ? `<a href="#watch/${id}">站内详情</a>` : ''}
    <a href="${item.canonicalUrl || biliUrl(item) + (item.part ? '?p='+item.part : '')}" target="_blank" rel="noopener noreferrer">B 站原帖 ↗</a>
    ${local ? removeImportButton(item) : ''}</div>
  </div>`;
}

const sheetToggleLabel = '查看全图 · 当前可左右滑动 ↔';
function scrollableSheet(svg) {
  return `<button class="sheet-toggle" aria-pressed="false">${sheetToggleLabel}</button>
    <div class="sheet-scroll" tabindex="0" aria-label="工程图，窄屏可横向滚动">${svg}</div>`;
}

function toggleSheet(button) {
  const fit = button.nextElementSibling.classList.toggle('overview');
  button.setAttribute('aria-pressed', fit);
  button.textContent = fit ? '放大图纸 ↗' : sheetToggleLabel;
}

function stageDiagram(wf, index, mode, control) {
  const s = wf.stages[index];
  const load = s.subModes?.[mode];
  return `${load ? `<div class="stage-submodes">${s.subModes.map((m,i) =>
    `<button data-${control}="${i}" aria-pressed="${i === mode}">${m.label}</button>`).join('')}</div>
    <p aria-live="polite">${load.desc}重点看${load.highlight}。</p>` : ''}
    ${scrollableSheet(workflowDiagramRenderers[wf.diagram](index, mode))}`;
}

function replaceDiagram(container, html, sameStage, reduced) {
  const sheet = container.querySelector('.sheet-scroll');
  const left = sameStage ? sheet.scrollLeft : 0;
  const fit = sheet.classList.contains('overview');
  const previous = sheet.querySelector('.cop-marker')?.dataset.x;
  container.innerHTML = html;
  if (fit) toggleSheet(container.querySelector('.sheet-toggle'));
  container.querySelector('.sheet-scroll').scrollLeft = left;
  const marker = container.querySelector('.cop-marker');
  if (sameStage && marker && previous && !reduced) {
    marker.animate([{transform:`translateX(${previous - marker.dataset.x}px)`},{transform:'none'}], {duration:420,easing:'ease-out'});
  }
}

function seriesStage(wf, index, mode = 0) {
  const s = wf.stages[index];
  const load = s.subModes?.[mode];
  return `<div class="series-heading">
    <h2 aria-live="polite">${s.code} · ${s.title}${load ? ' / ' + load.label : ''}</h2>
    <span>交付物 · ${s.deliverable}</span></div>
    ${stageDiagram(wf,index,mode,'loadcase')}
    <div class="ex-cards">${[['red','规则与交付红线'],['blue','工程师底层逻辑'],['green','小白大白话类比']].map(([key,title]) =>
      `<div><b>${title}</b><p>${s.cards[key]}</p></div>`).join('')}</div>
    ${wf.slug==='braking'&&s.id===4?hubCheck():''}
    ${wf.slug==='suspension'&&[3,5].includes(s.id)?'<div class="kentry"><a href="suspension.html" target="_blank" rel="noopener">双叉臂硬点与轮跳实训 ↗</a>　站内 r = 弹簧压缩 / 轮跳，原书 PDF 153 用倒数。</div>':''}
    ${wf.slug==='suspension'&&[2,5].includes(s.id)?'<div class="kentry"><a href="suspension.html#roll" target="_blank" rel="noopener">选簧、侧倾与轮载 ↗</a></div>':''}
    <section class="stage-videos"><h3>本阶段配套视频 · 索引不代表全片核验</h3>
      ${wf.videos.filter(v => v.stage === s.id).map(v => seriesVideo(v)).join('')}
      <div class="stage-refs">
        ${wf.slug==='machining' && [3,6].includes(s.id) ? '<a href="#instruments">量具动画实验室 · 读数与选型 →</a>' : ''}
        ${(s.machiningRefs || []).map(id=>`<a href="#machining/${id}">指南 · ${machiningGuides.find(g=>g.id===id).title}</a>`).join('')}
        ${wf.slug==='machining' && s.id===5 ? '<a href="#watch/7">车架焊接夹具搭建</a><a href="#series/chassis/4">钢管坡口展开与焊接视频</a>' : ''}
        ${s.bookRefs.map(([key,label]) => `<a href="#chapter/${key}">原书 ${key.split('/')[1]} · ${label}</a>`).join('')}
        ${s.articleIds.map(id => `<a href="#article/${id}">精读 · ${articles[id].title}</a>`).join('')}
        ${(s.calcIds || []).map(i=>i === 'tools' ? '<a href="#tools">工具 · 轮胎曲线</a>' :
          `<a href="#calc/${i}">计算 · ${tools[i][1]}</a>`).join('')}
        ${s.id === wf.stages.length ? `<button data-jump-stage="1">回到 01 · ${wf.slug === 'powertrain' ? '复核悬置与链线' : wf.slug === 'testing' ? '更新测试计划' : wf.slug === 'machining' ? '工艺路线与图纸更新' : wf.slug === 'braking' ? '制动分配与目标复核' : wf.slug === 'suspension' ? '轮胎目标与外倾复核' : '规则复核'} ↩</button>` : ''}
      </div>
    </section>`;
}

function renderSeriesPage(slug, initialStage = progressFor(seriesWorkflows[slug]).lastStage) {
  const wf = workflowWithImports(slug);
  const index = Number.isInteger(initialStage) && wf.stages[initialStage - 1] ? initialStage - 1 : 0;
  return `<div class="wrap page-wrap">
    ${pageHeader('系列·专题', `${slug.toUpperCase()} WORKFLOW / ${wf.videos.length} VIDEOS / ${wf.stages.length} STAGES`, wf.title, wf.subtitle,
      'videos', '视频课堂', starBtn('series/' + slug))}
    ${seriesSwitch(slug)}
    <div class="series-meta"><span>${wf.videos.length} 条视频</span><span>${seriesDuration(wf.videos)}</span>
      <span>${wf.stages.length} 个交互阶段</span><span>${wf.checks.length} 项交付自查</span>
      ${slug==='chassis'?'<a class="btn-pill" href="frame-order.html">车架设计顺序 3D 影院 →</a>':''}
      ${slug === 'testing' ? '<a href="#quiz">裁判快问快答 →</a>' : ''}</div>
    ${slug==='chassis'?studyEntry:''}
    <section class="series-studio" data-slug="${slug}">
      <p class="ex-note"><strong>编绘说明　</strong>${wf.notice}</p>
      <div class="series-stepper" style="--steps:${wf.stages.length}" role="group" aria-label="设计阶段">${wf.stages.map((s,i) =>
        `<button data-step="${i}" aria-pressed="${i === index}"><b>${s.code}</b>${s.shortTitle}<small>${s.phase}</small></button>`).join('')}</div>
      <div class="series-player">
        <div class="ex-controls">
          <div><button data-nav="-1">← 上一步</button><button data-play>自动演示</button><button data-nav="1">下一步 →</button></div>
          <small class="series-keys"><kbd>←</kbd> <kbd>→</kbd> 阶段　<span><kbd>空格</kbd> 播放 / 暂停　</span><kbd>1–3</kbd> 工况</small>
          <button data-present aria-haspopup="dialog">投影演示模式</button>
          <button data-act="close">退出演示 · Esc</button>
        </div>
        <div class="series-stage">${seriesStage(wf, index)}</div>
      </div>
      <dialog class="series-present" aria-label="${wf.shortName}投影演示模式"></dialog>
      <section class="series-playlist"><h2>全系列目录 · ${wf.videos.length} 条</h2>
        <div class="playlist-switch" role="group" aria-label="目录排序">
          <button data-playlist-view="stage" aria-pressed="true">按设计阶段 01→${pad(wf.stages.length)}</button>
          <button data-playlist-view="group" aria-pressed="false">按同系列合集分组</button>
        </div>
        <p class="ex-note">阶段号与课程编号独立。${slug==='chassis'?'莞翎系列已收录【01–08】。':''}观看 B 站原帖需联网。</p>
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
  const player = $('.series-player');
  const dialog = $('.series-present');
  const present = $('[data-present]');
  let index = Number($('.workflow-svg').dataset.workflowStage) - 1;
  let timer;
  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = '自动演示';
    play.setAttribute('aria-pressed', false);
  }
  const progress = progressFor(wf);
  function persist() {
    const all = readSeriesProgress();
    // 最近保存的专题排在末尾，旧记录仍可直接读取。
    delete all[wf.slug];
    all[wf.slug] = progress;
    try { localStorage.setItem(seriesProgressKey, JSON.stringify(all)); }
    catch { root.querySelector('.ex-note strong').textContent = '进度无法保存 · 编绘说明　'; }
  }
  function mark() {
    progress.lastStage = index + 1;
    if (!progress.visited.includes(index+1)) progress.visited.push(index+1);
    persist();
    steps.forEach((b,i) => b.setAttribute('aria-pressed', i === index));
    const active = steps[index];
    steps.forEach((b,i) => b.classList.toggle('visited',progress.visited.includes(i+1)));
    const strip = active.parentElement;
    strip.scrollLeft = active.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2;
  }
  function show(next, mode = 0) {
    index = (next + steps.length) % steps.length;
    const same = Number($('.workflow-svg').dataset.workflowStage) === index + 1;
    replaceDiagram(stage, seriesStage(wf,index,mode), same, reduced);
    mark();
    history.replaceState(null, '', '#series/' + wf.slug + '/' + (index + 1));
  }
  mark();
  stop();
  play.disabled = reduced;
  if (reduced) stage.querySelector('.cop-marker')?.getAnimations().forEach(a=>a.cancel());
  // Move the live player so the SVG IDs, playback timer and progress stay unique.
  present.addEventListener('click', () => {
    dialog.append(player);
    dialog.showModal();
    if (matchMedia('(max-width:800px)').matches && !stage.querySelector('.overview')) {
      toggleSheet(stage.querySelector('.sheet-toggle'));
    }
    dialog.scrollTop = 0;
  }, {signal});
  dialog.addEventListener('close', () => {
    stop();
    dialog.before(player);
    present.focus({preventScroll:true});
  }, {signal});
  window.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey ||
        e.target.isContentEditable || e.target.closest?.('input, textarea, select, button[dialog]') ||
        $('dialog[open]:not(.series-present)')) return;
    let button;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      button = player.querySelector(`[data-nav="${e.key === 'ArrowLeft' ? -1 : 1}"]`);
    } else if (e.key === ' ') {
      button = play;
    } else if (/^[123]$/.test(e.key)) {
      button = stage.querySelector(`[data-loadcase="${Number(e.key)-1}"]`);
    }
    if (!button) return;
    e.preventDefault();
    if (!e.repeat && !button.disabled) button.click();
  }, {signal});
  root.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b || b === present) return;
    if (b === play) {
      if (timer || reduced) return stop();
      play.textContent = '暂停演示';
      play.setAttribute('aria-pressed', true);
      timer = setInterval(() => show(index + 1), 7500);
      return;
    }
    stop();
    if (b.matches('.sheet-toggle')) return toggleSheet(b);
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
  const boxes = $$('.series-check input');
  boxes.forEach((box,i)=>box.checked = progress.checks.includes(i));
  function updateChecks() {
    const n = progress.checks.length;
    $('.series-check progress').value = n;
    $('.series-check output').value = `${n} / ${wf.checks.length}${n === wf.checks.length ? ' · PRE-CHECK PASS ✓' : ''}`;
  }
  updateChecks();
  $('.series-check').addEventListener('change', () => {
    progress.checks = boxes.flatMap((box,i)=>box.checked ? [i] : []);
    updateChecks();
    persist();
  }, {signal});
  signal.addEventListener('abort', stop, {once:true});
  window.addEventListener('pagehide', stop, {signal});
}

