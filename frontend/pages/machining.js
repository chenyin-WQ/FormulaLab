const layerKeys = Object.keys(machLayers);
const layerCover = key => 'mach-' + key.toLowerCase();

function moduleBanner(cover, label, title, description, action = '', back = 'home') {
  return `<section class="dark-banner module-banner-bg" style="--photo:var(--img-${cover})">
    <div><a class="crumb" href="#${back}">${icon('arrow-left',14)} ${back === 'home' ? '首页' : '机加工艺'}</a>
      <div class="mach-label">${label}</div><h1>${title}</h1><p>${description}</p>${action}</div>
  </section>`;
}

function machiningStrip() {
  return `<section class="wrap mach-strip">
    <div class="mach-cover" style="background-image:var(--img-mach-l1)"><b>WORKSHOP　/　01—04</b></div>
    <div><h2>车间·机加工艺</h2><div class="mach-options">${layerKeys.map((k,i) =>
      `<a href="#machining/${k}">${k} · ${['选工艺','做设计','挑材料','进车间'][i]}</a>`).join('')}<a href="#instruments">量具动画实验室 · ${instruments.length} 大仪器 →</a></div></div>
    <a class="primary" href="#machining">进入机加工艺模块 →</a></section>`;
}

function machTable(columns, rows) {
  return `<div class="mach-scroll" tabindex="0"><table><thead><tr>${columns.map(c=>`<th>${c}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function machRefs(refs) {
  return refs.map(r=>`<a href="${r.url}" target="_blank" rel="noopener noreferrer">${escapeText(r.title)} ↗</a>`).join('');
}

function quickTable(i) {
  const t = machTables[i];
  return `<div class="mach-options">${machTables.map((item,j)=>`<button data-table="${j}" aria-pressed="${i===j}">${item.title}</button>`).join('')}</div>
    <p>${t.note}</p>${machTable(t.columns,t.rows)}
    <details><summary>查阅数据来源</summary>${machRefs(t.refs.map(id=>machiningSources[id]))}</details>`;
}

function renderMachining(route) {
  const layer = layerKeys.includes(route) ? route : '';
  return `<div class="wrap page-wrap mach">
    ${moduleBanner('mach-l1','WORKSHOP　/　FSAE','机加工艺',`4 层　/　${machiningGuides.length} 篇指南　/　3 张速查表　/　<span style="white-space:nowrap">${Object.keys(machiningSources).length} 个核验来源</span>`,
      '<button class="btn-pill solid" data-jump="mach-tables">工程速查表 ↓</button>')}
    <div class="mach-branches"><button data-jump="mach-list">机加工艺指南 · ${machiningGuides.length} 篇 ↓</button>
      <a href="#instruments">测量仪器与量具动画实验室 · ${instruments.length} 大仪器 →</a></div>
    <div class="mach-options"><a href="#series/machining">制造全流程 · 6 阶段动画与视频 →</a></div>
    <div class="mach-layers">${layerKeys.map(k=>`<button data-layer="${k}" aria-pressed="${k===layer}">
      <span class="mach-cover" style="background-image:var(--img-${layerCover(k)})"><b>${k}　/　${machiningGuides.filter(g=>g.layer===k).length} 篇</b></span>
      <strong>${machLayers[k]}</strong></button>`).join('')}</div>
    <section id="mach-list"><h2>工艺指南</h2>
      <div class="mach-options">${['',...layerKeys].map(k=>`<button data-layer="${k}" aria-pressed="${k===layer}">${k||'全部'}</button>`).join('')}</div>
      <div class="mach-grid">${machiningGuides.map(g=>`<a href="#machining/${g.id}" data-level="${g.layer}" ${layer && g.layer!==layer?'hidden':''}>
        <small>${g.layer}　/　${pad(g.order)}　·　${g.difficulty}　↗</small><h3>${g.title}</h3><p>${g.summary}</p></a>`).join('')}</div>
    </section>
    <section id="mach-tables"><h2>工程速查表</h2><div id="quick-sheet">${quickTable(/^table[0-2]$/.test(route) ? Number(route.at(-1)) : 0)}</div></section>
  </div>`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('button[data-layer],button[data-table]');
  if (!b) return;
  if (b.hasAttribute('data-table')) {
    $('#quick-sheet').innerHTML = quickTable(Number(b.dataset.table));
    $('#quick-sheet [aria-pressed="true"]').focus({preventScroll:true});
    return;
  }
  const k = b.dataset.layer;
  $$('[data-layer]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.layer===k));
  $$('[data-level]').forEach(el=>el.hidden=!!k && el.dataset.level!==k);
  if (b.closest('.mach-layers')) $('#mach-list').scrollIntoView();
});

function machiningDetail(g) {
  const related = instruments.filter(t=>t.guide===g.id);
  const wf = seriesWorkflows.machining;
  const stages = wf.stages.filter(s=>s.machiningRefs.includes(g.id));
  const first = stages[0];
  return `<div class="wrap page-wrap mach">
    ${moduleBanner(layerCover(g.layer),g.layer+'　/　'+g.layerTitle,g.title,g.subtitle,
      `<div class="mach-actions">${starBtn('machining/'+g.id)} ${g.difficulty} · 约 ${g.readMin} 分钟</div>`,'machining')}
    <section class="mach-preview watch-mini-diagram mini-stage" data-slug="machining">
      <div class="mini-art">${stageDiagram(wf, first.id-1, 0, 'mini-mode')}</div>
      <div class="mach-overview">
        <small>制造图解　/　${first.code} · ${first.phase}</small>
        <h2>${first.title}</h2>
        <p>${g.summary}</p>
        <div class="mach-options">${stages.map(s=>`<a href="#series/machining/${s.id}">制造动画 · ${s.code} ${s.shortTitle} →</a>`).join('')}</div>
      </div>
    </section>
    <article class="mach-detail">
      ${related.length ? `<div class="mach-options">车间实操
        ${related.map(t=>`<a href="#instruments/${t.id}">${t.short} →</a>`).join('')}</div>` : ''}
      <h2>工程规则</h2><div class="mach-rules">${machTable(['检查对象','判定依据','加工与验证'],g.rules.map(r=>[r.metric,r.value,r.note]))}</div>
      <h2>常见误区</h2><div class="mach-pitfalls">${g.pitfalls.map(p=>`<div><b>别这么做</b>${p.bad}</div><div><b>应该这么做</b>${p.good}</div>`).join('')}</div>
      <h2>车间自检</h2><div class="mach-checklist">${g.checklist.map(t=>`<label><input type="checkbox"> ${t}</label>`).join('')}</div>
      <a class="primary" href="#chapter/${g.linkedChapter}">原书 · ${chapterName(g.linkedChapter)} →</a>
      <h2>参考来源</h2>${machRefs(g.sources)}
    </article></div>`;
}
