(() => {
  initLabTheme();
  const byId = id => document.getElementById(id);
  const baseHref = document.querySelector('header a')?.getAttribute('href') || 'index.html';
  const key = 'fl_cheat_done_v1';
  const done = new Set();
  const search = byId('search');
  const mask = byId('mask');
  const pending = byId('pending');
  let car = 'ALL', topic = '全部';

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.append(document.createTextNode(text));
    return node;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) {
      for (const [id] of cheatCards) if (saved.includes(id)) done.add(id);
    }
  } catch {
    // A damaged entry can be replaced on the next successful save.
  }

  const lessons = {
    'T3.4.1': 'scrut-anim', 'T3.6.1': 'scrut-anim',
    'T4.11.1': 'frame-order', 'T4.20.1': 'frame-order',
    'T4.12.4': 'scrut-anim', 'T4.27.2': 'scrut-anim',
    'T5.1.1': 'template'
  };
  const chapters = {TL: 'vehicle-atlas', TS: 'atlas', TT: 'tt-atlas', EV: 'ev-anim', AV: 'ev-anim'};
  const classes = {CV: ['FSCC'], EV: ['FSEC', 'FSAC'], AV: ['FSAC']};

  function highlight(node, text) {
    const pattern = /必须|不得|禁止|不允许|不能|严禁|至少|不超过|须|应当|\d+(?:\.\d+)?(?:[ \t]*(?:mm|cm|km\/h|kW|kg|cc|MPa|N|V|A|m|s|°|%))?/gi;
    let start = 0;
    for (const match of text.matchAll(pattern)) {
      node.append(document.createTextNode(text.slice(start, match.index)));
      node.append(element('mark', /^\d/.test(match[0]) ? 'hl-num' : 'hl-must', match[0]));
      start = match.index + match[0].length;
    }
    node.append(document.createTextNode(text.slice(start)));
  }

  function makeCard([id, ch, dimension, prompt, answer, trap, extra = []]) {
    const ids = [id, ...extra];
    const clauses = (cheatRawClauses[id] || [])
      .filter(item => !extra.length || ids.includes(item.id));
    const article = element('article');
    article.dataset.id = id;
    const meta = element('div', 'meta');
    const label = element('label');
    const box = element('input');
    box.type = 'checkbox';
    box.checked = done.has(id);
    box.setAttribute('aria-label', id + ' 已掌握');
    box.onchange = () => {
      if (box.checked) done.add(id);
      else done.delete(id);
      try {
        localStorage.setItem(key, JSON.stringify([...done]));
        byId('warning').hidden = true;
      } catch {
        byId('warning').hidden = false;
      }
      update();
    };
    label.append(box, '已掌握');
    meta.append(element('b', '', id), dimension, label);
    const result = element('div', 'answer', answer);
    const reveal = element('button', 'masked', '点击揭晓');
    reveal.setAttribute('aria-label', '揭晓 ' + id + ' 的答案');
    const answerText = document.createTextNode(answer);
    reveal.onclick = () => result.replaceChildren(answerText);
    const note = element('p', 'trap');
    note.append(element('b', '', '易错点 · '), document.createTextNode(trap));
    const end = element('div', 'end');
    const details = element('details');
    if (clauses.length) {
      const raw = element('div', 'raw');
      for (const item of clauses) {
        raw.append(element('b', '', item.id + ' · 第 ' + item.page + ' 页'), '\n');
        highlight(raw, item.text);
        raw.append('\n');
      }
      details.append(element('summary', '', '规则原文'), raw);
      end.append(details);
    }
    const lesson = lessons[id] || (dimension === '材料要求' && ch !== 'CV' && ch !== 'EV'
      ? 'materials' : chapters[ch]);
    const link = element('a', '', lesson ? '查看图解 →' : '查看考点 →');
    link.href = lesson ? lesson + '.html' : baseHref + '#exam/' + ch + '/' + id;
    end.append(link);
    article.append(meta, element('h2', '', prompt), result, note, end);
    byId('cards').append(article);
    const keywords = [id, ch, dimension, prompt, answer, trap, ...extra, ...clauses.map(c => c.text)]
      .join(' ').toLowerCase();
    return {
      id, ch, dimension, prompt, answer, trap, article, keywords,
      conceal(active) {
        if (active) details.open = false;
        result.replaceChildren(active ? reveal : answerText);
      },
      printAnswer(printing) {
        if (result.contains(reveal)) {
          if (printing) result.append(answerText);
          else answerText.remove();
        }
      }
    };
  }

  const cards = cheatCards.map(makeCard);
  function update() {
    const query = search.value.trim().toLowerCase();
    let total = 0, mastered = 0, visible = 0;
    for (const card of cards) {
      const allowed = classes[card.ch];
      const match = (car === 'ALL' || !allowed || allowed.includes(car))
        && (topic === '全部' || card.dimension === topic)
        && card.keywords.includes(query);
      const checked = done.has(card.id);
      const show = match && !(pending.checked && checked);
      card.article.style.display = show ? '' : 'none';
      if (match) total++;
      if (match && checked) mastered++;
      if (show) visible++;
    }
    byId('progress').textContent = `已掌握 ${mastered} / ${total}`;
    byId('scope').textContent = visible
      ? `${car} · ${topic} · 显示 ${visible} 条。速记仅供复习，具体要求以规则原文为准。`
      : total ? '当前筛选下的规则均已掌握。' : '没有匹配的规则，请调整筛选或搜索词。';
  }

  function filters(group, select) {
    const buttons = byId(group).querySelectorAll('button');
    for (const button of buttons) {
      const value = button.value || button.textContent;
      if (value === '车检动作') button.textContent += ' · 流程';
      if (value === '计分红线') button.textContent += ' · 评分';
      button.setAttribute('aria-pressed', button === buttons[0]);
      button.onclick = () => {
        for (const other of buttons) other.setAttribute('aria-pressed', other === button);
        select(value);
        update();
      };
    }
  }
  filters('cars', value => car = value);
  filters('topics', value => topic = value);
  search.oninput = update;

  // Keep the toolbar switches distinct from the individual mastery checkboxes.
  for (const input of [mask, pending]) {
    const label = input.closest('label');
    const button = element('button', '', label.textContent);
    label.before(button);
    label.style.display = 'none';
    button.setAttribute('aria-pressed', input.checked);
    button.onclick = () => input.click();
    input.onchange = () => {
      button.setAttribute('aria-pressed', input.checked);
      if (input === mask) cards.forEach(card => card.conceal(mask.checked));
      update();
    };
  }
  window.addEventListener('beforeprint', () => cards.forEach(card => card.printAnswer(true)));
  window.addEventListener('afterprint', () => cards.forEach(card => card.printAnswer(false)));
  byId('print').onclick = () => window.print();
  byId('save').onclick = () => {
    const items = cards.filter(card => card.article.style.display !== 'none')
      .map(({id, ch, dimension, prompt, answer, trap}) =>
        ({id, ch, dimension, prompt, answer, trap, mastered: done.has(id)}));
    const report = {car, topic, search: search.value, pending: pending.checked, items};
    const link = element('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], {type: 'application/json'}));
    link.download = 'cheat-sheet-' + car + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  update();
})();
