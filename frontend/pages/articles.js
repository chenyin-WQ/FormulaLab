// 精读文章库列表与详情阅读页（天工开物 /docs 级体验）
// 保留原数组下标作为路由与收藏键。只按原稿复核结果排阅读顺序。
const reviewRank=a=>({S:1,A:2,B:3,C:4})[articleReview[a.id][0][0]] ?? 5;
const inReadingPath=a=>reviewRank(a)<=3;
const byReview=(a,b)=>reviewRank(a)-reviewRank(b)||a.id.localeCompare(b.id);
const readingOrder=articles.filter(inReadingPath).sort(byReview).map(a=>articles.indexOf(a));
function renderArticles() {
  const cats = ['全部', ...new Set(articles.map(a => a.category))];
  const filtered = articles.filter(a => activeArticleCat === '全部' || a.category === activeArticleCat);
  filtered.sort((a,b) => {
    if (articleSort === '系统分类') return a.linkedChapter - b.linkedChapter || byReview(a,b);
    if (inReadingPath(a)!==inReadingPath(b)) return inReadingPath(a)?-1:1;
    if (inReadingPath(a) && articleSort === '零基础优先') return Number(b.level === '零基础') - Number(a.level === '零基础') || byReview(a,b);
    return byReview(a,b);
  });
  return `<div class="wrap page-wrap">
    ${moduleBanner('cover-articles','READING ROOM','新手精读文章库', articles.length + ' 篇中文精读 · 按原稿复核等级排序，校订稿未重评。星越少越易读。', `<a class="btn-pill solid" href="#article/${readingOrder[0]}">从推荐路线第一篇开始 →</a>`)}
    ${studyEntry}
    <div class="catalog-bar">
      <div class="switches" role="group" aria-label="文章排序">
        ${['推荐阅读顺序','零基础优先','系统分类'].map(label => `<button data-art-sort="${label}" aria-pressed="${articleSort === label}">${label}</button>`).join('')}
      </div>
      <span aria-live="polite">共 ${filtered.length} 篇</span>
    </div>
    <div class="filters art-cats">
      ${cats.map(c => `<button data-art-cat="${c}" aria-pressed="${activeArticleCat === c}">${c}</button>`).join('')}
    </div>
    <div class="article-grid">
      ${filtered.map(a => {
        const idx = articles.indexOf(a);
        return `<a class="article-card" href="#article/${idx}">
          <div class="ac-meta">
            <strong class="step">${inReadingPath(a)?'原编号 '+a.id.slice(-2):'仅供查阅'}</strong>
            <span class="badge">${a.level === '零基础' ? '★☆☆' : '★★☆'} ${a.level}</span>
            <span class="badge dashed">${a.category}</span>
            <span class="tabular">${icon('clock', 13)} ${a.readMin} 分钟</span>
          </div>
          <h3>${a.title}</h3>
          <p>${a.reason}</p>
          <div class="ac-foot">
            <span><strong>${a.sourceKind ? "观点型精读" : "原稿 " + articleReview[a.id][0]}</strong> · ${a.sourceKind ? "原文已读" : chapterName(a.linkedChapter)}</span>
            <span>精读全文 →</span>
          </div>
        </a>`;
      }).join('')}
    </div>
  </div>`;
}

function citedText(text) {
  return escapeText(text).replace(/\s*\[([12])\]/g, (_, n) =>
    `<sup><button class="citation" data-jump="ref-${n}" aria-label="查看参考出处 ${n}">[${n}]</button></sup>`);
}

function updateReadingProgress() {
  const bar = $('.reading-progress');
  if (!bar) return;
  const end = $('.article-page article').getBoundingClientRect().bottom + scrollY - innerHeight;
  const fraction = Math.min(1, scrollY / Math.max(1, end));
  bar.style.transform = `scaleX(${fraction})`;
  bar.setAttribute('aria-valuenow', Math.round(fraction * 100));
}

function reviewDetails(a){
  const [grade,section,axes,reason]=articleReview[a.id];
  return `<details class="knotes"><summary>原稿八维复核 · ${grade}　查看依据</summary>
    <p>按 [1] ${section} 对照旧稿。校订稿未重新评级。${reason?reason+'，分项只作诊断，不计总分。':''}</p>
    ${axes.map(([key,n,b],i)=>`<div><b>${key} ${n}/${[25,20,15,15,10,5,5,5][i]}</b>　${b}</div>`).join('')}</details>`;
}

function renderArticleDetail(idx) {
  const a = articles[idx];
  const pos=readingOrder.indexOf(idx);
  const prevIdx=readingOrder.at(pos<=0?-1:pos-1);
  const nextIdx=readingOrder[(pos+1)%readingOrder.length];
  const linkedTool = tools[a.linkedTool];
  const extraSource = a.warnings.find(w => w.startsWith('附加参考出处：'));
  return `<div class="wrap page-wrap article-page">
    ${pageHeader(
      a.stamp,
      `原编号 ${a.id.slice(-2)}${inReadingPath(a)?'':' · 不作推荐'}　/　${a.category}　/　原收录 ${a.verifiedDate}`,
      a.title,
      a.subtitle,
      'articles', '精读文章库',
      `<button class="ghost-btn" data-act="copy-md" data-art="${idx}">${icon('copy', 15)} 复制为 Markdown</button>${starBtn('article/' + idx)}`
    )}

    <div class="meta-strip">
      <div><small>适用对象</small><strong>${a.audience}</strong></div>
      <div><small>阅读门槛与时长</small><strong>${a.level} · 约 ${a.readMin} 分钟</strong></div>
      <div><small>${a.sourceKind ? "内容性质" : "对应原书系统"}</small><strong>${a.sourceKind ? "工程素养延伸 · 非技术规则" : `<a href="#chapter/${a.linkedChapter}">${chapterMeta[a.linkedChapter - 1].stamp} · ${chapterName(a.linkedChapter)} →</a>`}</strong></div>
    </div>

    ${a.sourceKind ? `<p class="doc-lead">${a.sourceKind} · ${a.sourceEvidence}</p>` : reviewDetails(a)}
    ${a.sourceKind ? "" : studyRelated(idx)}
    <details class="article-toc">
      <summary>本页目录</summary>
      <div>
        <button data-jump="sec-summary">一句话结论与类比</button>
        ${a.takeaways.map((t,i) => `<button data-jump="point-${i}">${pad(i+1)}　${escapeText(t.heading)}</button>`).join('')}
        <button data-jump="sec-warn">新手高频踩坑与红线</button>
        <button data-jump="sec-links">延伸阅读与原书页码</button>
        <button data-jump="ref-1">参考原文出处</button>
      </div>
    </details>
    <div class="sticky-subnav">
      <div class="subnav-links">
        <button data-jump="sec-summary"><b>01</b>一句话结论</button>
        <button data-jump="sec-body"><b>02</b>核心干货</button>
        <button data-jump="sec-warn"><b>03</b>避坑红线</button>
        <button data-jump="sec-links"><b>04</b>延伸阅读</button>
      </div>
      <div class="subnav-right">
        <button class="ghost-btn" data-act="top">${icon('arrow-up', 14)} 顶部</button>
      </div>
      <div class="reading-progress" role="progressbar" aria-label="阅读进度" aria-valuenow="0"></div>
    </div>

    <div class="reader-layout">
      <article>
        <section class="doc-block reading-guide" id="sec-summary">
          <h2><em>01</em>一句话先说结论</h2>
          <div class="doc-lead">${citedText(a.summary)}</div>
          <div class="doc-analogy"><strong>大白话类比</strong>${citedText(a.analogy)}</div>
        </section>

        <section class="doc-block" id="sec-body">
          <h2><em>02</em>原文核心干货拆解</h2>
          ${a.takeaways.map((t, i) => `
            <div class="takeaway" id="point-${i}">
              <h3>${pad(i + 1)}. ${t.heading}</h3>
              <p>${citedText(t.body)}</p>
            </div>`).join('')}
        </section>

        <section class="doc-block" id="sec-warn">
          <div class="warning-box">
            <h2><em>03</em>${icon('alert-triangle',20)} 新手高频踩坑与红线</h2>
            <ul style="margin:0;padding-left:20px">
              ${a.warnings.filter(w => w !== extraSource).map(w => `<li>${citedText(w)}</li>`).join('')}
            </ul>
          </div>
        </section>

        <section class="doc-block" id="sec-links">
          <h2><em>04</em>${a.sourceKind ? "延伸实践" : "延伸阅读与原书页码"}</h2>
          ${a.sourceKind ? "<p>本文属于工程素养延伸，不直接对应教材章节。请结合整车设计评审模块实践。</p>" : ""}
          <div class="row-list">
            ${a.linkedPages.map(([id, name, p]) =>
              listRow(`chapter/${parseInt(id)}/${id}`, `${id} ${name}`, `《大学生方程式赛车设计》 · PDF 第 ${p} 页`, 'book-open')
            ).join('')}
          </div>
          <div style="display:flex;justify-content:space-between;gap:12px;margin-top:26px;flex-wrap:wrap">
            <a class="ghost-btn" href="#article/${prevIdx}">${icon('arrow-left', 14)} 上一篇：${articles[prevIdx].title.slice(0, 14)}…</a>
            <a class="primary" href="#article/${nextIdx}">下一篇：${articles[nextIdx].title.slice(0, 14)}… ${icon('arrow-right', 14)}</a>
          </div>
        </section>
      </article>

      <aside>
        <div class="side-card">
          <h3>${a.sourceKind ? "工程实践" : "配套工程试算器"}</h3>
          ${a.sourceKind ? `<a class="primary" href="${a.relatedRoute}" target="_blank" rel="noopener">${a.relatedLabel} →</a>` : listRow('calc/' + a.linkedTool, linkedTool[1], 'FSC 经验标尺 · CSV 导出', linkedTool[2])}
        </div>
        <div class="side-card references">
          <h3>参考原文出处</h3>
          <div class="source-cite">
            <strong id="ref-1" tabindex="-1">[1] ${a.sourceTitle}</strong><br>
            作者：${a.sourceAuthor}<br>
            原收录日期：${a.verifiedDate}<br><br>
            <a class="primary" href="${a.sourceUrl}" target="_blank" rel="noopener noreferrer" style="width:100%;justify-content:center">${a.sourceKind ? "查看原文" : "查看英文原文"} ${icon('arrow-up-right', 15)}</a>
            ${extraSource ? `<p id="ref-2" tabindex="-1">${escapeText(extraSource.split('：')[1]).replace(/https:\/\/[\w./-]+/, '<a href="$&" target="_blank" rel="noopener noreferrer">$&</a>')}</p>` : ''}
          </div>
        </div>
        <div class="side-card">
          <h3>本文标签</h3>
          <div class="vc-tags">
            ${a.tags.map(t => `<span class="badge">${t}</span>`).join('')}
          </div>
        </div>
      </aside>
    </div>
  </div>`;
}
