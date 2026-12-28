// 原书 10 大系统卷册列表与详情页（暗底横幅 + 快捷切换 + 白话词典 + 原书目录跳转 + 自检记录）
const techPass = '<span class="tech-pass">TECH PASS ✓</span>';

function pitWall(compact = false) {
  const counts = guides.map((_, i) => progressOf(i + 1));
  const total = counts.reduce((sum, n) => sum + n, 0);
  const led = n => `<i class="pit-led ${n === 3 ? 'passed' : n ? 'active' : ''}"></i>`;
  if (compact) return `<a class="pit-mini" href="#library">备赛进度 ${counts.map(led).join('')} <b>${total} / 30</b></a>`;
  return `<section class="pit-wall">
    <div class="pit-heading"><h2>整车备赛进度灯 <small>PIT-WALL READINESS</small></h2>
      <span>${total} / 30 项设计任务　${counts.filter(n => n === 3).length} / 10 卷</span>
    </div>
    <div class="pit-volumes">${counts.map((n,i) => `
      <a href="#chapter/${i+1}" title="${guides[i][0]} · ${n}/3">
        VOL.${pad(i+1)}${led(n)}${n === 3 ? techPass : n + ' / 3'}
      </a>`).join('')}</div>
  </section>`;
}

function renderLibrary() {
  return `<div class="wrap page-wrap">
    ${pageHeader(
      '原书·十卷',
      `DESIGN MONOGRAPH · 10 VOLUMES · ${toc.length} SECTIONS`,
      '原书与 10 大设计专题',
      '对应桌面《大学生方程式赛车设计》（367 页扫描版）完整结构。由于扫描版无法全文检索，每卷额外补充了「必懂 3 个问题 + 白话名词词典 + 自检任务」。',
      'home', '首页', '<a class="ghost-btn" href="#quiz">裁判快问快答 →</a>'
    )}
    ${pitWall()}
    <section class="scrut-sim" aria-label="车检六关通关动画模拟"></section>
    <div class="grid-2">
      ${guides.map(([name, en, d], i) => {
        const meta = chapterMeta[i];
        const done = progressOf(i + 1);
        return `<div class="panel-row">${listRow('chapter/' + (i + 1), `${meta.stamp} · ${name}${done === 3 ? techPass : done ? `（${done}/3）` : ''}`, `${en.toUpperCase()} · ${d}`, marks[i])}</div>`;
      }).join('')}
    </div>
  </div>`;
}

function renderSectionRow([id, name, p]) {
  return `<div class="toc ${id.split('.').length === 2 ? 'parent' : ''}"><span>${id}</span><b>${name}</b>${pdfLink(p)}${starBtn('chapter/' + parseInt(id) + '/' + id)}</div>`;
}

function renderChapter(n, selectedId = '') {
  const [name, en, d, , ...tasks] = guides[n - 1];
  const meta = chapterMeta[n - 1];
  const pick=readingOrder.find(i=>articles[i].linkedChapter===n);
  const relArts = articles.map((a, i) => [a, i]).filter(([a]) => a.linkedChapter === n);
  const relTools = tools.map((t, i) => [t[0], i]).filter(([c]) => c === (n === 10 ? 3 : n));
  const relVids = videos.filter(v => v.chapter === n);
  const secs = chapterContents(n);
  const done = progressOf(n);

  return `<div class="wrap page-wrap">
    <div class="dark-banner volume-banner" style="--garage:var(--img-vol-${pad(n)})">
      <div>
        <a class="crumb" href="#library">${icon('arrow-left', 14)} 返回全部 10 卷专题</a>
        <div class="banner-pills">
          <span class="bpill accent">${meta.stamp}</span>
          <span class="bpill">CHAPTER ${pad(n)}</span>
          <select class="sibling-select" id="chapterSwitcher" aria-label="切换其他系统专题">
            ${guides.map(([gn], i) => `<option value="${i + 1}" ${i + 1 === n ? 'selected' : ''}>切换：${chapterMeta[i].stamp} · ${gn}</option>`).join('')}
          </select>
        </div>
        <h1>${name}</h1>
        <p>${d}</p>
        <div class="banner-ctas">
          <button class="btn-pill solid" data-jump="ch-glossary">白话词典 ↓</button>
          <button class="btn-pill" data-jump="ch-contents">原书目录 (${secs.length}) ↓</button>
          ${starBtn('chapter/' + n)}
        </div>
      </div>
      <div class="volume-panel">
        <span class="volume-mark" aria-hidden="true">VOL.${pad(n)}</span>
        ${n <= 4 ? `<div class="blueprint p${n-1}" aria-hidden="true" style="background-image:url(parts.webp)"></div>` :
          `<div class="telemetry">
            <div><strong>原书 ${secs.length} 节</strong><span>设计自检 <b id="volumeDone">${done} / 3</b></span></div>
            <progress aria-label="本卷设计自检" max="3" value="${done}"></progress>
            <div>
              ${pick!=null ? `<a href="#article/${pick}">推荐精读 ${icon('arrow-right',14)}</a>` : `<button data-jump="ch-contents">本卷目录 ↓</button>`}
              <a href="#watch/${relVids[0].id}">本卷视频 #01 ${icon('play',14)}</a>
            </div>
          </div>`}
      </div>
    </div>

    <div class="kpi-strip tabular">
      <div><small>原书小节数</small><b>${secs.length} 节</b></div>
      <div><small>配套精读文章</small><b>${relArts.length} 篇</b></div>
      <div><small>关联计算器</small><b>${relTools.length} 个</b></div>
      <div><small>设计自检进度</small><b id="progressTop">${done} / 3</b></div>
    </div>

    <div class="sticky-subnav">
      <div class="subnav-links">
        <button data-jump="ch-glossary"><b>01</b>必懂问题与词典</button>
        <button data-jump="ch-tasks"><b>02</b>设计任务 <span id="taskCount">(${done}/3)</span></button>
        <button data-jump="ch-contents"><b>03</b>原书目录跳转</button>
        <button data-jump="ch-practice"><b>04</b>配套练习</button>
      </div>
      <div class="subnav-right">
        <button class="ghost-btn" data-act="top">${icon('arrow-up', 14)} 顶部</button>
      </div>
    </div>

    <div class="reader-layout">
      <article>
        ${selectedId ? `<section class="doc-block"><h2><em>定位</em>当前跳转小节</h2>${renderSectionRow(refSection(selectedId))}</section>` : ''}

        <section class="doc-block" id="ch-glossary">
          <h2><em>01</em>本章必懂 3 个问题 & 白话名词词典</h2>
          <ol class="q-list">
            ${meta.questions.map(q => `<li>${q}</li>`).join('')}
          </ol>
          <div class="glossary-grid">
            ${meta.glossary.map(([term, def]) => `<div class="gloss-item"><strong>${term}</strong><span>${def}</span></div>`).join('')}
          </div>
        </section>

        <section class="doc-block" id="ch-tasks">
          <h2><em>02</em>设计检查任务</h2>
          ${tasks.map(([r, h, p]) => `
            <div class="task">
              <h3><label class="done"><input type="checkbox" data-done="${r}" ${reviews[r]?.done ? 'checked' : ''}>${h}</label></h3>
              <p>${p}</p>
              <div class="source"><span>${r} · ${refSection(r)[1]}</span>${pdfLink(refSection(r)[2])}</div>
              <details>
                <summary>${reviews[r]?.note ? '查看记录' : '添加记录'}</summary>
                <textarea maxlength="2000" rows="3" data-note="${r}" aria-label="任务记录" placeholder="记录方案、实测数据和下一步要验证的问题"></textarea>
              </details>
            </div>`).join('')}
        </section>

        <section class="doc-block" id="ch-contents">
          <h2><em>03</em>原书目录（共 ${secs.length} 节）</h2>
          ${secs.map(renderSectionRow).join('')}
          <div style="margin-top:24px;display:flex;justify-content:flex-end">
            <a class="primary" href="#chapter/${n % 10 + 1}">下一卷：${chapterMeta[n % 10].stamp} · ${chapterName(n % 10 + 1)} ${icon('arrow-right', 14)}</a>
          </div>
        </section>
      </article>

      <aside id="ch-practice">
        <div class="review-bar">
          <strong id="progress">${done} / 3 已完成</strong>
          <button id="exportReview">${icon('download', 14)} 导出记录</button>
        </div>

        ${relArts.length ? `<div class="side-card"><h3>相关精读文章</h3><div class="row-list">${relArts.map(([a, i]) => listRow('article/' + i, a.title, `${a.level} · ${a.readMin} 分钟`, 'file-text')).join('')}</div></div>` : ''}

        ${relTools.length ? `<div class="side-card"><h3>相关工程计算</h3><div class="row-list">${relTools.map(([, i]) => listRow('calc/' + i, tools[i][1], '含 FSC 经验标尺', tools[i][2])).join('')}</div></div>` : ''}

        ${relVids.length ? `<div class="side-card"><h3>本卷精选视频</h3><div class="row-list">${relVids.map(v => listRow('watch/' + v.id, escapeText(v.title), v.tags.join(' / '), 'circle-play')).join('')}</div></div>` : ''}

        <div class="note">
          导读依据《大学生方程式赛车设计》整理。PDF 页码从文件首页计数，正文印刷页码需减 16。勾选和记录仅保存在本机浏览器。
          <div style="margin-top:10px"><button data-act="bind">${icon('folder-open', 14)} ${book ? '更换本地原书 PDF' : '关联本地原书 PDF'}</button></div>
        </div>
      </aside>
    </div>
  </div>`;
}

function attachChapterReview(n) {
  const sw = $('#chapterSwitcher');
  if (sw) sw.onchange = () => { location.hash = 'chapter/' + sw.value; };
  for (const area of $$('textarea[data-note]')) {
    const id = area.dataset.note;
    area.value = reviews[id]?.note || '';
    area.oninput = () => {
      (reviews[id] ??= {}).note = area.value;
      area.previousElementSibling.textContent = area.value ? '查看记录' : '添加记录';
      storeSet('reviews', reviews);
    };
  }
  for (const box of $$('[data-done]')) {
    box.onchange = () => {
      (reviews[box.dataset.done] ??= {}).done = box.checked;
      storeSet('reviews', reviews);
      const d = progressOf(n);
      if ($('#progress')) $('#progress').textContent = d + ' / 3 已完成';
      if ($('#progressTop')) $('#progressTop').textContent = d + ' / 3';
      $('#taskCount').textContent = `(${d}/3)`;
      if ($('#volumeDone')) {
        $('#volumeDone').textContent = d + ' / 3';
        $('.telemetry progress').value = d;
      }
    };
  }
  const exp = $('#exportReview');
  if (exp) exp.onclick = exportAllReviews;
}

function exportAllReviews() {
  const body = guides.map(([name, , , , ...tasks], i) => {
    const list = tasks.map(([id, title, tip]) => {
      const r = reviews[id];
      return `[${r?.done ? '✓' : ' '}] ${title}　${id} · PDF 第 ${refSection(id)[2]} 页\n${tip}\n记录：${r?.note || '待补充'}`;
    });
    return `${pad(i + 1)}　${chapterMeta[i].stamp} ${name}（${progressOf(i + 1)}/3）\n${list.join('\n\n')}`;
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff方程式工坊　设计检查记录\n\n' + body.join('\n\n\n')], { type: 'text/plain;charset=utf-8' }));
  a.download = '方程式工坊-设计检查记录.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
