(() => {
  if (typeof mechRulesData === 'undefined' || !mechRulesData?.clauses?.length) return;
  initLabTheme();
  const {meta, parts, chapters, clauses, tables} = mechRulesData;
  const byId = id => document.getElementById(id);
  const pdfBase = document.querySelector('.lab-bar a')?.getAttribute('href') === 'index.html' ? '' : '原始依据/';
  const pdfHref = p => pdfBase + '2026赛事规则_答题版.pdf#page=' + p;
  const mainHref = document.querySelector('.lab-bar a').getAttribute('href');
  const storageKey = 'fl_mech_rules_v1';
  const chapterById = new Map(chapters.map(ch => [ch.id, ch]));
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const index = new Map(clauses.map(c => [c.id, normalize(
    [c.id, chapterById.get(c.chap).title, c.sec, ...c.nums, c.text].join('|')
  )]));
  const severity = {red:'红线', must:'强制', check:'检验', info:'说明'};
  const filters = {
    '全部': () => true,
    '红线禁止': c => c.sev === 'red',
    '强制要求': c => c.sev === 'must',
    '含关键数值': c => c.nums.length > 0,
    '材料与工艺': c => c.tags.includes('材料与工艺'),
    '车检与证明': c => c.tags.includes('车检与证明'),
    '2026修订': c => c.rev,
    '未掌握': c => !mastered.has(c.id)
  };
  let part = '', chapter = '', filter = '全部', mode = 'list';
  let matches = [], question = null;
  const mastered = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    for (const id of saved) if (index.has(id)) mastered.add(id);
  } catch {
    byId('warning').hidden = false;
  }

  function add(parent, tag, text = '', className = '') {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    parent.append(el);
    return el;
  }

  function link(parent, href, label) {
    const a = add(parent, 'a', label + ' ↗');
    a.href = href.startsWith('#') ? mainHref + href : href;
    a.target = '_blank';
    a.rel = 'noopener';
  }

  function pdf(parent, page) {
    link(parent, pdfHref(page), 'PDF p.' + page);
  }

  function selectButton(group, active) {
    for (const button of group.children) button.setAttribute('aria-pressed', button === active);
  }

  function coverage() {
    const counts = new Map();
    for (const c of clauses) {
      if (mastered.has(c.id)) counts.set(c.chap, (counts.get(c.chap) || 0) + 1);
    }
    return chapters.map(ch => ({id:ch.id, title:ch.title, total:ch.count, mastered:counts.get(ch.id) || 0}));
  }

  function saveProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...mastered]));
      byId('warning').hidden = true;
    } catch {
      byId('warning').hidden = false;
    }
    updateProgress();
    if (filter === '未掌握') render();
    else for (const button of document.querySelectorAll('.master')) updateMaster(button);
  }

  function updateMaster(button) {
    const done = mastered.has(button.dataset.id);
    button.textContent = done ? '✓ 已掌握' : '标记掌握';
    button.setAttribute('aria-pressed', done);
    button.setAttribute('aria-label', button.textContent + ' ' + button.dataset.id);
  }

  function masterButton(parent, c) {
    const button = add(parent, 'button', '', 'master');
    button.dataset.id = c.id;
    updateMaster(button);
    button.onclick = () => {
      if (mastered.has(c.id)) mastered.delete(c.id);
      else mastered.add(c.id);
      saveProgress();
    };
    return button;
  }

  const jump = byId('chap-jump');
  const sidebar = byId('chapters');
  function updateProgress() {
    byId('mastered').textContent = mastered.size + ' / ' + meta.total;
    byId('progress').value = mastered.size;
    const rows = coverage().filter(row => !part || chapterById.get(row.id).part === part);
    const total = rows.reduce((sum, row) => sum + row.total, 0);
    const done = rows.reduce((sum, row) => sum + row.mastered, 0);
    rows.unshift({id:'', title:'全部章节', total, mastered:done});
    rows.forEach((row, i) => {
      const score = row.mastered + '/' + row.total;
      const button = sidebar.children[i];
      button.lastElementChild.textContent = score;
      button.setAttribute('aria-pressed', chapter === row.id);
      jump.children[i].textContent = button.firstElementChild.textContent + '　' + score;
    });
    jump.value = chapter;
  }

  function chooseChapter(id) {
    chapter = id;
    updateProgress();
    render();
    if (byId('desk').getBoundingClientRect().top < 0) byId('desk').scrollIntoView();
  }

  function buildChapters() {
    sidebar.replaceChildren();
    jump.replaceChildren();
    const available = chapters.filter(ch => !part || ch.part === part);
    for (const ch of [{id:'', title:'全部章节'}, ...available]) {
      const button = add(sidebar, 'button');
      add(button, 'span', (ch.id ? ch.id + ' · ' : '') + ch.title.split('（')[0]);
      add(button, 'b');
      button.onclick = () => chooseChapter(ch.id);
      add(jump, 'option').value = ch.id;
    }
    sidebar.scrollTop = 0;
    updateProgress();
  }

  // Match complete measurements in the source, including values beyond the six indexed pills.
  const token = /[≥≤><±]?\s*\d+(?:,\d{3})*(?:\.\d+)?(?:\s*[–~×*-]\s*\d+(?:\.\d+)?)?\s*(?:mm[²⁴24]?|cm[²2]?|m\/s²?|km\/h|kN|kW|kΩ|Ω\/V|VDC|VAC|MJ|MPa|GPa|ksi|dB\(C\)|dB|cc|kg|Hz|min|bar|inch|Inch|%|°|s|N|g)(?![A-Za-z])|禁止|不得|严禁|不可|不允许|违规|取消|禁用|不予考虑|必须|须|应(?!力|变|用|急|对|答|响)|至少|不应|不低于|不超过/g;
  const redWord = /^(禁止|不得|严禁|不可|不允许|违规|取消|禁用|不予考虑)$/;
  function setMask(span, shown) {
    span.textContent = shown ? span.dataset.answer : '•••';
    span.setAttribute('aria-pressed', shown);
    span.setAttribute('aria-label', shown ? span.dataset.answer + '，点击遮罩' : '点击揭晓');
  }

  function verbatim(parent, c, masked = false) {
    const p = add(parent, 'p', '', 'verbatim');
    let from = 0;
    for (const match of c.text.matchAll(token)) {
      const word = match[0].trimStart();
      const end = match.index + match[0].length;
      p.append(c.text.slice(from, end - word.length));
      const style = /\d/.test(word) ? 'num' : redWord.test(word) ? 'red' : 'must';
      if (masked) {
        const span = add(p, 'span', '', 'mask ' + style);
        span.dataset.answer = word;
        span.tabIndex = 0;
        span.setAttribute('role', 'button');
        setMask(span, false);
      } else {
        add(p, 'mark', word, style);
      }
      from = end;
    }
    p.append(c.text.slice(from));
  }

  function badges(parent, c) {
    add(parent, 'span', severity[c.sev], 'badge ' + (c.sev === 'check' ? 'inspect' : c.sev));
    if (c.rev) add(parent, 'span', '2026修订', 'badge rev');
  }

  function numbers(parent, c) {
    if (!c.nums.length) return;
    const pills = add(parent, 'div', '', 'pills');
    for (const value of c.nums) {
      // The index drops the thousands prefix in two ksi measurements.
      const full = value === '000 ksi' ? c.text.match(/\d+,000 ksi/)?.[0] : value;
      if (full) add(pills, 'span', full, 'pill num');
    }
  }

  function renderList(root, rows) {
    let currentChapter, currentSection, group;
    for (const c of rows) {
      if (currentChapter !== c.chap) {
        const ch = chapterById.get(c.chap);
        const heading = add(root, 'div', '', 'chapter');
        add(heading, 'small', parts[ch.part]);
        add(heading, 'h2', ch.id + ' · ' + ch.title);
        const links = add(heading, 'div', '', 'links');
        for (const [href, label] of ch.links) link(links, href, label);
        currentChapter = c.chap;
        currentSection = null;
      }
      if (currentSection !== c.sec) {
        group = add(root, 'details', '', 'sec-group');
        group.open = true;
        add(group, 'summary', c.sec);
        currentSection = c.sec;
      }
      const card = add(group, 'article', '', 'clause');
      card.dataset.id = c.id;
      const top = add(card, 'div', '', 'clause-top');
      add(top, 'strong', c.id, 'code');
      badges(top, c);
      pdf(top, c.page);
      masterButton(top, c);
      if (mode === 'list') numbers(card, c);
      verbatim(card, c, mode === 'recall');
    }
  }

  function tableBody(parent, headers, label, className = '') {
    const wrap = add(parent, 'div', '', 'tbl-wrap');
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', label);
    const table = add(wrap, 'table', '', className);
    const tr = add(add(table, 'thead'), 'tr');
    for (const title of headers) add(tr, 'th', title).scope = 'col';
    return add(table, 'tbody');
  }

  function renderQuick(root, rows, printing = false) {
    if (chapter === 'T4' || (!chapter && (!part || part === 'T'))) {
      let specs = root;
      if (!printing) {
        const ref = add(root, 'details', '', 'reference');
        ref.open = !search.value.trim() && rows.length > 0;
        add(ref, 'summary', 'T4 钢管规格与性能 · 表 2.1–2.4 及 T4.4.3');
        specs = add(ref, 'div');
      }
      for (const t of tables) {
        const box = add(specs, 'section', '', 'spec');
        add(box, 'h3', t.title);
        const body = tableBody(box, t.headers, t.title);
        for (const row of t.rows) {
          const tr = add(body, 'tr');
          for (const value of row) add(tr, 'td', value);
        }
        add(box, 'p', t.note, 'hint');
      }
    }
    if (!rows.length) return;
    const headers = ['条款', '必背数值与红线', '适用条件与原文要点', '页码与图解'];
    const body = tableBody(root, headers, '红线速查表', 'quick');
    for (const c of rows) {
      const row = add(body, 'tr');
      add(row, 'td', c.id, 'code');
      const key = add(row, 'td');
      badges(key, c);
      numbers(key, c);
      const content = add(row, 'td');
      add(content, 'b', c.sec);
      verbatim(content, c);
      const refs = add(row, 'td');
      pdf(refs, c.page);
      const diagram = chapterById.get(c.chap).links[0];
      if (diagram) link(refs, ...diagram);
    }
  }

  const quiz = byId('quiz');
  function drawQuestion() {
    const pool = matches.length > 1 ? matches.filter(c => c !== question) : matches;
    question = pool[Math.floor(Math.random() * pool.length)];
    const c = question;
    quiz.replaceChildren();
    const title = add(quiz, 'div', '', 'line');
    add(title, 'h2', '随机抽 1 条考自己');
    add(title, 'strong', c.id, 'code');
    add(quiz, 'h3', c.sec);
    add(quiz, 'p', '试着说出这条规则的适用条件、具体要求和数值限制。', 'hint');
    const answer = add(quiz, 'div');
    answer.id = 'answer';
    answer.hidden = true;
    verbatim(answer, c);
    pdf(answer, c.page);
    const actions = add(quiz, 'div', '', 'tools');
    const reveal = add(actions, 'button', '揭晓答案', 'primary');
    const next = add(actions, 'button', '换一条');
    next.disabled = matches.length === 1;
    next.onclick = drawQuestion;
    const mark = masterButton(actions, c);
    mark.hidden = true;
    reveal.onclick = () => {
      answer.hidden = mark.hidden = false;
      reveal.hidden = true;
      mark.focus();
    };
  }

  const results = byId('results');
  const search = byId('search');
  const quickRows = () => matches.filter(c => c.sev === 'red' || c.nums.length);
  function scopeLabel(count) {
    const name = chapter ? chapter + ' ' + chapterById.get(chapter).title : parts[part] || '全部机械';
    return name + ' · ' + count + ' 条';
  }

  function render() {
    const query = normalize(search.value);
    matches = clauses.filter(c => (!part || c.part === part) && (!chapter || c.chap === chapter)
      && filters[filter](c) && index.get(c.id).includes(query));
    // An exact clause lookup takes priority over cross-references, including the M7 excerpts.
    if (/^(t|m|cv)\d+\.\d+\.\d+$/.test(query)) {
      const direct = matches.filter(c => normalize(c.id.split('(')[0]) === query);
      if (direct.length) matches = direct;
    }
    const rows = mode === 'quick' ? quickRows() : matches;
    byId('scope').textContent = scopeLabel(rows.length) + (mode === 'quick' ? '（红线或含数值）' : '');
    byId('empty').hidden = rows.length > 0;
    byId('expand-tools').hidden = mode !== 'list' || !rows.length;
    byId('mask-tools').hidden = mode !== 'recall' || !rows.length;
    quiz.hidden = mode !== 'recall' || !rows.length;
    if (!quiz.hidden) drawQuestion();
    else quiz.replaceChildren();
    const content = document.createDocumentFragment();
    if (mode === 'quick') renderQuick(content, rows);
    else renderList(content, rows);
    results.replaceChildren(content);
  }

  function maskAll(shown) {
    for (const span of results.querySelectorAll('.mask')) setMask(span, shown);
  }
  results.onclick = event => {
    const span = event.target.closest('.mask');
    if (span) setMask(span, span.getAttribute('aria-pressed') !== 'true');
  };
  results.onkeydown = event => {
    if (event.target.matches('.mask') && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      event.target.click();
    }
  };
  byId('mask-all').onclick = () => maskAll(false);
  byId('show-all').onclick = () => maskAll(true);
  function expandAll(open) {
    for (const group of results.querySelectorAll('.sec-group')) group.open = open;
  }
  byId('expand').onclick = () => expandAll(true);
  byId('collapse').onclick = () => expandAll(false);

  const tabs = byId('parts');
  for (const [id, label] of Object.entries({'':'全部机械', T:'第二章 T1–T15', M:'第三章 M1–M7', CV:'第四章 CV1–CV6'})) {
    const button = add(tabs, 'button', label);
    button.dataset.part = id;
    button.onclick = () => {
      part = id;
      chapter = '';
      selectButton(tabs, button);
      buildChapters();
      render();
    };
  }
  const chips = byId('filters');
  for (const label of Object.keys(filters)) {
    const button = add(chips, 'button', label);
    button.onclick = () => {
      filter = label;
      selectButton(chips, button);
      render();
    };
  }
  const modes = byId('mode-bar');
  for (const button of modes.children) {
    button.onclick = () => {
      mode = button.dataset.mode;
      selectButton(modes, button);
      render();
    };
  }
  jump.onchange = () => chooseChapter(jump.value);
  search.oninput = render;
  byId('clear').onclick = () => {
    search.value = '';
    filter = '全部';
    selectButton(chips, chips.firstElementChild);
    tabs.firstElementChild.click();
    search.focus();
  };

  byId('save').onclick = () => {
    const audit = {
      timestamp:new Date().toISOString(), source:meta.source, total:meta.total,
      chapters:coverage(), mastered:[...mastered]
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(audit, null, 2)], {type:'application/json'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MECH-RULES-AUDIT-2026.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const reset = byId('reset');
  let resetTimer;
  function cancelReset() {
    clearTimeout(resetTimer);
    resetTimer = null;
    reset.textContent = '重置掌握进度';
  }
  reset.onclick = () => {
    if (!resetTimer) {
      reset.textContent = '确认重置?';
      resetTimer = setTimeout(cancelReset, 3500);
      return;
    }
    cancelReset();
    mastered.clear();
    saveProgress();
  };
  reset.onblur = cancelReset;

  const paper = byId('paper');
  window.addEventListener('beforeprint', () => {
    const rows = quickRows();
    paper.replaceChildren();
    add(paper, 'h1', '2026 FSAE 机械规则 · 红线速查表');
    add(paper, 'p', [scopeLabel(rows.length), filter, search.value.trim()].filter(Boolean).join(' · '));
    renderQuick(paper, rows, true);
  });
  window.addEventListener('afterprint', () => paper.replaceChildren());
  byId('print').onclick = () => window.print();

  byId('total').textContent = meta.total;
  byId('red').textContent = meta.red;
  byId('revised').textContent = meta.rev2026;
  byId('numeric').textContent = meta.withNums;
  byId('progress').max = meta.total;
  for (const group of [tabs, chips, modes]) selectButton(group, group.firstElementChild);
  const qs = new URLSearchParams(location.search);
  const reqChap = qs.get('chap');
  const reqPart = qs.get('part');
  const matchedChap = reqChap && chapterById.get(reqChap);
  if (matchedChap) {
    part = matchedChap.part;
    chapter = matchedChap.id;
  } else if (reqPart && parts[reqPart]) {
    part = reqPart;
  }
  const activeTab = [...tabs.children].find(b => b.dataset.part === part);
  if (activeTab) selectButton(tabs, activeTab);
  buildChapters();
  render();
  byId('notice').hidden = true;
  byId('hub').hidden = false;
})();
