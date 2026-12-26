function seriesVideo(item, directory = false) {
  const id = videos.find(v => v.bv === item.bv)?.id;
  return `<div class="series-video" data-bv="${item.bv}">
    ${directory ? `<button data-jump-stage="${item.stage}" aria-label="跳到阶段 ${pad(item.stage)}">${pad(item.stage)} ↗</button>` : ''}
    <div><strong>${item.title}</strong><small>${item.role} · UP ${item.uploader} · ${item.durationText}${item.userPick ? ' · 用户投稿' : ''}</small></div>
    <div>${id != null ? `<a href="#watch/${id}">站内详情</a>` : ''}
    <a href="${biliUrl(item)}" target="_blank" rel="noopener noreferrer">B 站原帖 ↗</a></div>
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
    <div class="sheet-scroll" tabindex="0" aria-label="工程图，窄屏可横向滚动">${renderChassisWorkflowSvg(index, mode)}</div>
    <div class="ex-cards">${[['red','规则与交付红线'],['blue','工程师底层逻辑'],['green','小白大白话类比']].map(([key,title]) =>
      `<div><b>${title}</b><p>${s.cards[key]}</p></div>`).join('')}</div>
    <section class="stage-videos"><h3>本阶段配套视频</h3>
      ${wf.videos.filter(v => s.videoBvs.includes(v.bv)).map(v => seriesVideo(v)).join('')}
      <div class="stage-refs">
        ${s.bookRefs.map(([key,label]) => `<a href="#chapter/${key}">原书 ${key.split('/')[1]} · ${label}</a>`).join('')}
        ${s.articleIds.map(id => `<a href="#article/${id}">精读 · ${articles[id].title}</a>`).join('')}
        ${s.id === 8 ? '<button data-jump-stage="1">回到 01 · 规则复核 ↩</button>' : ''}
      </div>
    </section>`;
}

function renderSeriesPage(slug, initialStage = 1) {
  const wf = seriesWorkflows[slug];
  const index = Number.isInteger(initialStage) && wf.stages[initialStage - 1] ? initialStage - 1 : 0;
  const minutes = Math.floor(wf.videos.reduce((n,v) => n + v.durationSec, 0) / 60);
  return `<div class="wrap page-wrap">
    ${pageHeader('系列·专题', 'CHASSIS WORKFLOW / 11 VIDEOS / 8 STAGES', wf.title, wf.subtitle,
      'videos', '视频课堂', starBtn('series/' + slug))}
    <div class="series-meta"><span>${wf.videos.length} 条视频</span><span>${Math.floor(minutes / 60)} 小时 ${minutes % 60} 分</span>
      <span>${wf.stages.length} 个交互阶段</span><span>${wf.checks.length} 项交付自查</span></div>
    <section class="series-studio" data-slug="${slug}">
      <p class="ex-note"><strong>编绘说明　</strong>${wf.notice}</p>
      <div class="series-stepper" role="group" aria-label="设计阶段">${wf.stages.map((s,i) =>
        `<button data-step="${i}" aria-pressed="${i === index}"><b>${s.code}</b>${s.shortTitle}<small>${s.phase}</small></button>`).join('')}</div>
      <div class="ex-controls"><button data-nav="-1">← 上一步</button><button data-play>自动演示</button><button data-nav="1">下一步 →</button></div>
      <div class="series-stage">${seriesStage(wf, index)}</div>
      <section class="series-playlist"><h2>全系列目录 · ${wf.videos.length} 条</h2>
        <p class="ex-note">按设计阶段排序，阶段号与课程编号独立。莞翎系列未收录【04】。观看 B 站原帖需联网。</p>
        ${wf.videos.map(v => seriesVideo(v,true)).join('')}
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
  const wf = seriesWorkflows[root.dataset.slug];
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
    stage.innerHTML = seriesStage(wf, index, mode);
    mark();
    history.replaceState(null, '', '#series/' + wf.slug + '/' + (index + 1));
  }
  mark();
  stop();
  play.disabled = reduced;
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
