// 应用入口：路由分发、事件委托、主题/点缀色初始化
function initChrome() {
  $('nav').innerHTML = Object.entries(navMap).map(([k, lbl]) => `<a href="#${k}">${lbl}</a>`).join('');
  $('[data-act="search"]').innerHTML = icon('search', 18);
  $('.notice-btn').innerHTML = `${icon('bell', 15)}<span>告示</span>${noticeSeen ? '' : '<i class="dot-unread" aria-hidden="true"></i>'}`;
  $('.save-link').innerHTML = `${icon('bookmark', 15)}<span>收藏</span>`;
  setMenu(false);
  setTheme(storeGet('theme', 'light'));
  setAccent(storeGet('accent', 'cinnabar'));
  bindLocalPdfInput();
  const seenInst = new Set(searchIndex.filter(x => x[0].startsWith('instruments/')).map(x => x[0]));
  searchIndex[0][3] = `${instruments.length} 大仪器 · 10:1 量具选型`;
  for (const t of instruments) if (!seenInst.has('instruments/' + t.id))
    searchIndex.push(['instruments/' + t.id, t.name, t.kind === 'machine' ? '车间加工' : '量具动画', t.task, t.keywords, t.id.replaceAll('-', ' ')]);
}

function render() {
  setMenu(false);
  examReadObserver?.disconnect();
  $('#finder')?.close();
  $('#reader')?.close();
  $('#noticeModal')?.close();

  const [key, num, id] = location.hash.slice(1).split('/');
  const i = Number(num);
  const valid = Number.isInteger(i) && i >= 0;
  const main = $('main');
  let tab = key || 'home';
  let focusSel = '';

  if (key === 'exam') {
    main.innerHTML = renderExam(num,id);
    mountExam(num,id);
    tab = 'exam';
  } else if (key === 'study') {
    main.innerHTML = renderStudy(num);
    mountStudy(num);
    if(num==='sections'){
      mountSide();
      if(id==='design') focusSel='#sideDesign h2';
    }
    tab = 'articles';
  } else if (key === 'machining') {
    const guide = machiningGuides.find(g => g.id === num);
    main.innerHTML = guide ? machiningDetail(guide) : renderMachining(num);
    if (/^table[0-2]$/.test(num)) focusSel = '#mach-tables';
  } else if (key === 'instruments') {
    main.innerHTML = renderInstrumentsPage(num);
    tab = 'machining';
  } else if (key === 'articles') {
    main.innerHTML = renderArticles();
    tab = 'articles';
  } else if (key === 'article' && valid && articles[i]) {
    main.innerHTML = renderArticleDetail(i);
    mountArticleVisual(i);
    tab = 'articles';
  } else if (key === 'library') {
    main.innerHTML = renderLibrary();
    mountScrutineering();
    if (num === 'scrut') focusSel = '.scrut-gates';
    tab = 'library';
  } else if (key === 'chapter' && valid && guides[i - 1]) {
    const sel = id && parseInt(id) === i && refSection(id) ? id : '';
    main.innerHTML = renderChapter(i, sel);
    attachChapterReview(i);
    tab = 'library';
  } else if (key === 'tools') {
    main.innerHTML = renderTools();
    attachCharts();
    tab = 'tools';
  } else if (key === 'calc' && valid && tools[i]) {
    currentCalc = i;
    main.innerHTML = renderCalculator(i);
    attachCalcEvents();
    tab = 'tools';
  } else if (key === 'videos') {
    main.innerHTML = renderVideos();
    tab = 'videos';
  } else if (key === 'import') {
    main.innerHTML = renderImporter();
    tab = 'videos';
  } else if (key === 'onboarding') {
    main.innerHTML = renderOnboarding();
    mountOnboarding();
    if (valid && onboardingDays[i-1]) focusSel = '.rookie-day:nth-of-type(' + i + ')';
  } else if (key === 'quiz') {
    main.innerHTML = renderQuiz();
    mountQuiz();
  } else if (key === 'series' && (!num || Object.hasOwn(seriesWorkflows, num))) {
    main.innerHTML = num ? renderSeriesPage(num, id == null ? undefined : Number(id)) : renderSeriesHub();
    if (!num) mountSeriesHub();
    tab = 'videos';
  } else if (key === 'watch' && num === preloadVideo.bv) {
    main.innerHTML = renderPreloadLesson();
    tab = 'videos';
  } else if (key === 'watch' && videoToSeriesStage[num]?.slug === 'powertrain') {
    main.innerHTML = renderPowertrainLesson(num);
    tab = 'videos';
  } else if (key === 'watch' && valid && videoById.has(i)) {
    main.innerHTML = renderWatch(i);
    if (videoById.get(i).bv===brakeCourse) mountStudy('hydraulic');
    tab = 'videos';
  } else if (key === 'resources') {
    main.innerHTML = renderResources();
    if (valid && sources[i]) focusSel = '#source' + i;
    else if (num && curatedSites.some(s => s.id === num)) focusSel = '#' + num;
    tab = 'resources';
  } else if (key === 'saved') {
    main.innerHTML = renderSaved();
    tab = 'saved';
  } else {
    main.innerHTML = renderHome();
    tab = 'home';
  }

  const back=examRuleReturn(location.hash.slice(1));
  if(back&&key!=='exam'){const first=main.querySelector('.page-header');if(first)first.insertAdjacentHTML('afterend',back);else main.insertAdjacentHTML('beforeend','<div class="wrap">'+back+'</div>');}
  $$('nav a, .save-link').forEach(a => {
    if (a.hash === '#' + tab) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const h1 = $('h1');
  document.title = (tab === 'home' ? '大学生方程式赛车设计' : (h1 ? h1.innerText : '方程式工坊')) + ' · 方程式工坊';
  window.scrollTo({top:0, behavior:'instant'});
  if (key === 'article') {
    $('.article-toc')?.addEventListener('toggle', updateReadingProgress);
    updateReadingProgress();
  }
  if(location.hash==='#series/braking/4/check')focusSel='.hub42 summary';
  if(key==='watch'&&i===41&&id==='check'){
    $('.brakeSolve').open=true;
    focusSel='.brakeSolve summary';
  }
  if(key==='watch'&&i===41&&/^c\d+$/.test(id)&&brakeCues[+id.slice(1)]){
    $('.brake38 details').open=true;
    focusSel='.brake38 details:first-of-type p:nth-of-type('+(1+Number(id.slice(1)))+')';
  }
  if (focusSel && $(focusSel)) {
    $(focusSel).classList.add('highlight');
    $(focusSel).scrollIntoView({ block: 'center' });
  }
  motion.mount();
}

document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (a?.dataset.act === 'close-go') {
    a.closest('dialog')?.close();
    return;
  }
  if (a?.getAttribute('href') === '#main') {
    e.preventDefault();
    $('main').focus();
    return;
  }
  if (a && a.getAttribute('href')?.startsWith('#')) {
    setMenu(false);
    $('#finder')?.close();
    if (a.hash === location.hash && a.hash !== '#home') render();
    return;
  }

  const b = e.target.closest('button');
  if (!b) {
    if (e.target.tagName === 'DIALOG') e.target.close();
    return;
  }

  if (b.dataset.jump) {
    const target = document.getElementById(b.dataset.jump);
    if (!target) return;
    const behavior = motion.reduced() ? 'instant' : 'smooth';
    const references = target.closest('.references');
    if (references) {
      target.focus({preventScroll:true});
      references.scrollIntoView({behavior, block:matchMedia('(min-width:1121px)').matches ? 'nearest' : 'center'});
    } else target.scrollIntoView({behavior, block:'start'});
    return;
  }
  if (b.dataset.siteCat) {
    activeSiteCat = b.dataset.siteCat;
    $('main').innerHTML = renderResources();
    motion.mount(false);
    $(`[data-site-cat="${activeSiteCat}"]`)?.focus({preventScroll:true});
    return;
  }
  if (b.dataset.artCat || b.dataset.artSort) {
    if (b.dataset.artSort) articleSort = b.dataset.artSort;
    else activeArticleCat = b.dataset.artCat;
    $('main').innerHTML = renderArticles();
    motion.mount(false);
    $(b.dataset.artSort ? `[data-art-sort="${articleSort}"]` : `[data-art-cat="${activeArticleCat}"]`).focus({preventScroll:true});
    return;
  }
  if (b.dataset.act === 'clear-query') {
    const input = $('#videoQuery');
    input.value = '';
    input.dispatchEvent(new Event('input', {bubbles:true}));
    input.focus({preventScroll:true});
    return;
  }
  if (b.dataset.filter || b.dataset.act === 'clear-video') {
    if (b.dataset.filter) videoFilter[b.dataset.filter] = b.value;
    else Object.assign(videoFilter, {system:'全部', level:'全部', tier:'全部'});
    const left = $('.filter-system').scrollLeft;
    if (!b.dataset.filter) $('#videoQuery').value = '';
    $('#videoBoard').innerHTML = videoBoard($('#videoQuery').value);
    motion.mount(false);
    const rail = $('.filter-system');
    if (b.dataset.filter) rail.scrollTo({left, behavior:'instant'});
    const selected = b.dataset.filter || 'view';
    $(`[data-filter="${selected}"][aria-pressed="true"]`).focus({preventScroll:true});
    if (selected === 'system') rail.querySelector('[aria-pressed=true]').scrollIntoView({block:'nearest', inline:'nearest'});
    return;
  }
  if (b.dataset.nmTab !== undefined) {
    activeNoticeTab = b.dataset.nmTab;
    renderNoticeModalContent();
    return;
  }
  if (b.dataset.nmItem !== undefined) {
    activeNoticeId = b.dataset.nmItem;
    renderNoticeModalContent();
    return;
  }
  if (b.dataset.setTheme) {
    setTheme(b.dataset.setTheme);
    toast(b.dataset.setTheme === 'dark' ? '已切换为碳纤夜墨' : '已切换为图纸暖纸');
    return;
  }
  if (b.dataset.setAccent) {
    setAccent(b.dataset.setAccent);
    toast(b.dataset.setAccent === 'indigo' ? '已切换点缀色：风洞靛青' : '已切换点缀色：赛红朱砂');
    return;
  }
  if (b.dataset.save) {
    const key = b.dataset.save;
    saved.has(key) ? saved.delete(key) : saved.add(key);
    storeSet('saved', [...saved]);
    toast(saved.has(key) ? '已加入我的收藏' : '已取消收藏');
    $$('[data-save]').filter(el => el.dataset.save === key).forEach(el => { el.outerHTML = starBtn(key); });
    if (location.hash === '#saved') $('main').innerHTML = renderSaved();
    return;
  }

  const act = b.dataset.act;
  if (act === 'search') openSearch();
  else if (act === 'notice') openNoticeModal();
  else if (act === 'notice-ack') {
    storeSet('noticeSeen', true);
    $('.dot-unread')?.remove();
    b.closest('dialog')?.close();
    toast('告示已标记为已读');
  } else if (act === 'theme') {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  } else if (act === 'menu') {
    setMenu(!$('header').classList.contains('open'));
  } else if (act === 'tags') {
    const stage = $('#anatomyStage');
    if (stage) b.setAttribute('aria-pressed', String(!stage.classList.toggle('plain')));
  } else if (act === 'zoom') {
    const reader = $('#reader');
    reader.innerHTML = `<img src="car.webp" alt="赛车概念透视图"><button class="icon-btn" data-act="close" aria-label="关闭大图">${icon('x', 18)}</button>`;
    reader.showModal();
  } else if (act === 'close') {
    b.closest('dialog')?.close();
  } else if (act === 'top') {
    window.scrollTo({ top: 0, behavior: motion.reduced() ? 'instant' : 'smooth' });
  } else if (act === 'download') {
    downloadCsv();
  } else if (act === 'copy-md') {
    const art = articles[Number(b.dataset.art)];
    if (art) {
      copyTextSafe(articleToMarkdown(art)).then(ok => toast(ok ? '已复制本页 Markdown 到剪贴板' : '复制失败，请手动选中复制'));
    }
  } else if (act === 'bind') {
    const inp = $('#pdfFile');
    inp.dataset.page = b.dataset.page || '';
    inp.click();
  }
});

window.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (!$('dialog[open]')) openSearch();
  }
  if (e.key === 'Escape') setMenu(false);
});
window.addEventListener('hashchange', render);
document.addEventListener('input', e => {
  if (e.target.id === 'videoQuery') {
    $('#videoBoard').innerHTML = videoBoard(e.target.value);
    motion.mount(false);
  }
});
window.addEventListener('scroll', updateReadingProgress, {passive:true});
window.addEventListener('resize', updateReadingProgress);

initChrome();
render();
