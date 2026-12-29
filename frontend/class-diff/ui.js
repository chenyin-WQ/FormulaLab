(() => {
  initLabTheme();
  const byId = id => document.getElementById(id);
  const tabs = byId('tabs'), query = byId('query'), onlyDiff = byId('onlyDiff');
  const matrix = byId('matrix'), save = byId('save');
  let selected = '全部', visible = [];

  function append(parent, tag, text = '', style = '') {
    const el = document.createElement(tag);
    el.className = style;
    el.textContent = text;
    parent.append(el);
    return el;
  }

  function highlight(parent, text) {
    const pattern = /必须|不得|禁止|严禁|不允许|应当|至少|仅允许|[≥≤<>±]?\d+(?:\.\d+)?%?/g;
    let start = 0;
    for (const match of text.matchAll(pattern)) {
      parent.append(document.createTextNode(text.slice(start, match.index)));
      append(parent, 'mark', match[0], /\d/.test(match[0]) ? 'hl-num' : 'hl-must');
      start = match.index + match[0].length;
    }
    parent.append(document.createTextNode(text.slice(start)));
  }

  function drawRow(row) {
    const article = append(matrix, 'article');
    const heading = append(article, 'div', '', 'heading');
    append(heading, 'small', String(row.id).padStart(2, '0'));
    append(heading, 'h3', row.title);
    append(heading, 'span', row.shared ? '三组共用' : '有差异', row.shared ? 'tag same' : 'tag');
    const cols = append(article, 'div', '', 'cols');
    row.values.forEach((value, i) => {
      const cell = append(cols, 'div', '', 'cell');
      append(cell, 'b', classDiffClasses[i]);
      append(cell, 'span', value);
    });
    const clauses = row.sources.flatMap(key => classDiffRawClauses[key] || []);
    const refs = row.sources.join(' · ');
    if (!clauses.length) {
      append(article, 'div', '查阅规则 ' + refs, 'ref');
      return;
    }
    const details = append(article, 'details');
    append(details, 'summary', '相关原文 · ' + refs);
    for (const clause of clauses) {
      append(details, 'h4', clause.id + ' · 第 ' + clause.page + ' 页');
      highlight(append(details, 'p'), clause.text);
    }
  }

  function render() {
    for (const tab of tabs.children) {
      if (tab.textContent === selected) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    }
    const keyword = query.value.trim().toLowerCase();
    visible = classDiffRows.filter(row =>
      (selected === '全部' || row.category === selected) &&
      (!onlyDiff.checked || !row.shared) &&
      [row.category, row.title, ...row.values, ...row.sources].some(s => s.toLowerCase().includes(keyword)));
    matrix.replaceChildren();
    const common = visible.filter(row => row.shared).length;
    byId('count').textContent = visible.length
      ? '当前 ' + visible.length + ' / ' + classDiffRows.length + ' 项 · ' + (visible.length - common) + ' 项差异 · ' + common + ' 项共用 · 导出当前结果'
      : '没有匹配项，请更换关键词或放宽筛选。';
    save.disabled = !visible.length;
    let last;
    for (const row of visible) {
      if (last !== row.category) append(matrix, 'h2', row.category);
      last = row.category;
      drawRow(row);
    }
  }

  for (const label of ['全部', ...classDiffCategories]) {
    append(tabs, 'button', label).onclick = () => {
      selected = label;
      render();
    };
  }
  classDiffClasses.forEach(label => append(byId('classes'), 'strong', label));
  query.oninput = onlyDiff.onchange = render;
  save.onclick = () => {
    const report = {season: 2026, classes: classDiffClasses, rows: visible};
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], {type:'application/json'}));
    link.download = 'CLASS-DIFF-2026.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  render();
})();
