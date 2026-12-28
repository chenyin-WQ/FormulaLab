// 资料中心 / 我的收藏 / 全局搜索弹窗 / 双栏「告示」弹窗
function renderResources() {
  const shown = curatedSites.filter(s => activeSiteCat === '全部' || s.cat === activeSiteCat);
  const catCounts = Object.fromEntries(siteCategories.map(c => [c, curatedSites.filter(s => s.cat === c).length]));
  return `<div class="wrap page-wrap resources-page">
    <div class="dark-banner module-banner-bg resources-banner" style="--photo:var(--img-cover-resources)">
      <div>
        <a class="crumb" href="#home">${icon('arrow-left', 14)} 返回首页</a>
        <div class="banner-pills">
          <span class="bpill accent">全球资料库</span>
          <span class="bpill">${curatedSites.length} 个核验网站</span>
          <span class="bpill">${siteCategories.length} 大工程分类</span>
          <span class="bpill">免费与开源优先</span>
        </div>
        <h1>全球方程式与工程网站库</h1>
        <p>筛选并逐一实测 HTTP 200 可达的权威赛事规则、翼型材料百科、开源仿真仓库、学生免费软件栈与测试安全资料。</p>
      </div>
    </div>

    <div class="mach-options site-cats" role="group" aria-label="网站分类筛选">
      ${['全部', ...siteCategories].map(c => {
        const cnt = c === '全部' ? curatedSites.length : catCounts[c];
        return `<button data-site-cat="${c}" aria-pressed="${activeSiteCat === c}">${c} <b>${cnt}</b></button>`;
      }).join('')}
    </div>

    <div class="site-grid">
      ${shown.map(s => `
        <article class="site-card" id="${s.id}">
          <div class="site-card-top">
            <span class="badge accent">${s.cat}</span>
            <span class="badge dashed">${s.cost}</span>
          </div>
          <h3>${s.name}</h3>
          <div class="site-domain">${s.domain} · 适合：${s.bestFor}</div>
          <p>${s.summary}</p>
          <div class="site-tip"><strong>怎么用：</strong>${s.howToUse}</div>
          <div class="site-foot">
            <a class="primary" href="${s.url}" target="_blank" rel="noopener noreferrer">访问网站 ${icon('arrow-up-right', 14)}</a>
            <span class="site-date">核验 ${s.verifiedDate}</span>
            ${starBtn('resources/' + s.id)}
          </div>
        </article>`).join('')}
    </div>

    <div class="reader-layout resources-bottom">
      <article>
        <h2 class="sub-h2">核心规则与原书索引</h2>
        <div class="row-list">
          ${sources.map(([t, d, url], i) => `
            <div class="row" id="source${i}">
              <a href="${url}" target="_blank" rel="noopener noreferrer">
                <span class="mark">${icon(i < 2 ? 'flag' : 'file-text', 18)}</span>
                <span><strong>${t}</strong><small>${d}</small></span>
                ${icon('arrow-up-right', 16)}
              </a>
              ${starBtn('resources/' + i)}
            </div>`).join('')}
        </div>
        <div class="note">
          本站基于桌面《大学生方程式赛车设计》原书结构与公开权威资料重构升级（核验日期：2026-12-26）。部分赛车及工程插图由 AI 生成，仅供学习认知，不可用于加工。图标采用 Lucide（ISC 许可）。所有收藏、检查记录、主题偏好与告示已读状态均保存在当前浏览器本地存储中。
        </div>
        <h2 class="sub-h2">封面图片与素材来源（共 ${mediaCredits.length} 项）</h2>
        <ul class="media-credits">${mediaCredits.map(m => `<li><code>${m.filename}</code>　${m.sourceType === 'scraped_real'
          ? `<a href="${m.sourceUrl}" target="_blank" rel="noopener noreferrer">${m.credit} ↗</a>`
          : m.credit + '，仅用于认知导览，不可直接用于加工。'}</li>`).join('')}</ul>
      </article>
      <aside>
        <div class="side-card">
          <h3>本地原书关联</h3>
          <p style="font-size:14px;font-weight:600;margin-bottom:6px">《大学生方程式赛车设计》</p>
          <p style="font-size:13px;color:var(--muted);line-height:1.7;margin-bottom:14px">王建、林海英、梁颖华、周文立 编著 · 北京理工大学出版社（367 页扫描版）。<br>关联后点击任意原书页码即可在新标签页自动定位到对应扫描页。</p>
          <button class="primary" data-act="bind" style="width:100%;justify-content:center">${icon('folder-open', 16)} ${book ? '更换本地原书 PDF' : '关联本地原书 PDF'}</button>
        </div>
      </aside>
    </div>
  </div>`;
}

function renderSaved() {
  const entries = [...saved].reverse().map(key => searchIndex.find(r => r[0] === key)).filter(Boolean);
  return `<div class="wrap page-wrap">
    ${pageHeader('我的·收藏', 'BOOKMARKS', '我的收藏', `共收藏 ${entries.length} 项内容，保存在本机当前浏览器中。`, 'home', '首页')}
    ${entries.length
      ? `<div class="row-list">${entries.map(searchResultRow).join('')}</div>`
      : `<div class="empty">${icon('bookmark', 34)}<p>点击任意文章、原书小节、计算器或视频旁的书签即可收藏到此处。</p><a class="primary" href="#articles" style="margin-top:16px">浏览新手精读文章库 ${icon('arrow-right', 15)}</a></div>`
    }
  </div>`;
}

function searchResultRow([key, title, type, desc]) {
  if(key.includes('.html'))return `<div class="result"><a ${dest42(key)}><em>${type}</em><span><strong>${title} ↗</strong><small>${desc}</small></span></a></div>`;
  return `<div class="result"><a href="#${key}"><em>${type}</em><span><strong>${title}</strong><small>${desc}</small></span>${icon('arrow-right', 15)}</a>${key.startsWith('watch/41/c')?'':starBtn(key)}</div>`;
}

function openSearch(q = '') {
  setMenu(false);
  const finder = $('#finder');
  finder.innerHTML = `<div class="searchbox">${icon('search', 19)}<input aria-label="搜索全站" placeholder="搜车架、选管、轮边、T4.6.7 或 BV 号" maxlength="80"><button class="icon-btn" data-act="close" aria-label="关闭搜索">${icon('x', 18)}</button></div><div class="matches"></div>`;
  finder.showModal();
  const input = finder.querySelector('input');
  input.value = q;
  input.focus();
  const runMatch = val => {
    const norm=s=>examNorm(s);
    const term = norm(val).replace('刹车', '制动').replace('悬挂', '悬架').replace('空动', '空气动力学').replace('重心', '质心');
    const found = term
      ? searchIndex.filter(r => norm(r.slice(1).join(' ')).includes(term))
          .sort((a, b) => Number(norm(b[1]).includes(term)) - Number(norm(a[1]).includes(term)))
      : readingOrder.map(i=>searchIndex.find(r=>r[0]==='article/'+i));
    if (term) {rankStudy(found, term, norm);suggest42(found,term,norm)}const seen=new Set();const dedup=found.filter(r=>r&&!seen.has(r[0])&&seen.add(r[0]));
    finder.querySelector('.matches').innerHTML =
      `<div class="total">${term ? '匹配到 ' + dedup.length + ' 项资料' : '推荐浏览（精读文章）'}</div>` +
      (dedup.length ? dedup.map(searchResultRow).join('') : '<p class="empty">没有找到匹配项，试试“载荷敏感性”“车架刚度”“偏频”或“2.3.3”。</p>');
  };
  input.oninput = () => runMatch(input.value);
  input.onkeydown = e => {
    if (e.key === 'Enter') finder.querySelector('.matches a')?.click();
    if (e.key === 'ArrowDown') { e.preventDefault(); finder.querySelector('.matches a')?.focus(); }
  };
  runMatch(q);
}

// 双栏「告示」弹窗（借鉴天工开物）
function renderNoticeModalContent() {
  const tabMeta = [
    ['rules', `规则红线 (${notices.rules.length})`],
    ['timeline', `备赛节点 (${notices.timeline.length})`],
    ['perks', `免费资源 (${notices.perks.length})`]
  ];
  const list = notices[activeNoticeTab] || notices.rules;
  if (!list.some(x => x.id === activeNoticeId)) activeNoticeId = list[0].id;
  const cur = list.find(x => x.id === activeNoticeId) || list[0];

  $('#noticeModal').innerHTML = `
    <div class="nm-head">
      <div class="nm-tabs" role="tablist">
        ${tabMeta.map(([k, lbl]) => `<button role="tab" data-nm-tab="${k}" aria-selected="${activeNoticeTab === k}">${lbl}</button>`).join('')}
      </div>
      <button class="icon-btn" data-act="close" aria-label="关闭告示">${icon('x', 18)}</button>
    </div>
    <div class="nm-body">
      <div class="nm-list">
        ${list.map(item => `
          <button class="nm-item" data-nm-item="${item.id}" aria-selected="${item.id === cur.id}">
            <div class="nm-item-top">
              <span class="badge ${item.urgency === '高危' ? 'accent' : 'dashed'}">${item.urgency}</span>
              <span>${item.meta.split('·')[0].trim()}</span>
            </div>
            <strong>${item.title}</strong>
          </button>`).join('')}
      </div>
      <div class="nm-detail">
        <div class="ac-meta"><span class="badge accent">${cur.tag}</span><span>${cur.meta}</span></div>
        <h3>${cur.title}</h3>
        <p style="font-size:14px;color:var(--muted);line-height:1.7">${cur.summary}</p>
        <div class="nm-points">
          ${cur.points.map(([h, b]) => `<div class="nm-pt"><b>${h}</b><span>${b}</span></div>`).join('')}
        </div>
        <div style="margin-top:8px">
          <a class="primary" href="${cur.link}" data-act="close-go">${cur.linkText}</a>
        </div>
      </div>
    </div>
    <div class="nm-foot">
      <span style="font-size:12px;color:var(--muted)">核验日期：2026-12-26 · 具体条款请核对当季官方规则书</span>
      <div style="display:flex;gap:8px">
        <button class="ghost-btn" data-act="close">稍后再看</button>
        <button class="primary" data-act="notice-ack">知道了</button>
      </div>
    </div>`;
}

function openNoticeModal() {
  setMenu(false);
  renderNoticeModalContent();
  $('#noticeModal').showModal();
}
