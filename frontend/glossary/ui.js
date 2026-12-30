(() => {
  initLabTheme();
  const byId = id => document.getElementById(id);
  const search = byId('search');
  const quiz = byId('quiz');
  const normalize = text => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  let category = '全部';

  function add(parent, tag, text = '', className = '') {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    parent.append(element);
    return element;
  }

  const categories = new Set(['全部', ...glossaryTerms.map(term => term.cat)]);
  for (const name of categories) {
    const button = add(byId('categories'), 'button', name);
    button.onclick = () => {
      category = name;
      filter();
    };
  }

  const letters = new Map();
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') {
    const button = add(byId('letters'), 'button', letter);
    letters.set(letter, button);
    button.onclick = () => {
      const target = first.get(letter);
      if (target) {
        target.focus({preventScroll:true});
        target.scrollIntoView({block:'start'});
      }
    };
  }

  const first = new Map();
  const cards = [...glossaryTerms].sort((a, b) => a.abbr.localeCompare(b.abbr, 'en')).map(term => {
    const {abbr, en, zh, cat, oneLine, pitfall} = term;
    const card = add(byId('cards'), 'article');
    card.tabIndex = -1;
    const meta = add(card, 'div', '', 'meta');
    add(meta, 'h2', abbr);
    add(meta, 'span', cat);
    add(card, 'p', en, 'en').lang = 'en';
    const answer = add(card, 'div', '', 'answer');
    add(answer, 'h3', zh);
    add(answer, 'p', oneLine);
    const trap = add(answer, 'p', '', 'trap');
    add(trap, 'b', '易错点 · ');
    trap.append(pitfall);
    const reveal = add(card, 'button', '', 'reveal');
    function mask(hidden) {
      answer.hidden = hidden;
      reveal.hidden = !quiz.checked;
      reveal.textContent = hidden ? '查看中文释义' : '重新遮罩';
      reveal.setAttribute('aria-expanded', String(!hidden));
    }
    reveal.onclick = () => mask(!answer.hidden);
    return {card, cat, mask, letter:abbr[0].toUpperCase(), key:normalize([abbr, en, zh, oneLine].join('|'))};
  });

  function filter() {
    const query = normalize(search.value);
    first.clear();
    let count = 0;
    for (const button of byId('categories').children) {
      button.setAttribute('aria-pressed', String(button.textContent === category));
    }
    for (const {card, cat, letter, key} of cards) {
      card.hidden = (category !== '全部' && category !== cat) || !key.includes(query);
      if (card.hidden) continue;
      count++;
      if (!first.has(letter)) first.set(letter, card);
    }
    for (const [letter, button] of letters) button.disabled = !first.has(letter);
    byId('count').textContent = count
      ? category + ' · ' + count + ' / ' + cards.length + ' 条' + (quiz.checked ? ' · 遮罩自测' : '')
      : '没有匹配的术语，请更换关键词或选择全部类别。';
  }

  search.oninput = filter;
  quiz.onchange = () => {
    for (const {mask} of cards) mask(quiz.checked);
    filter();
  };
  quiz.onchange();
  byId('print').onclick = () => window.print();
  byId('save').onclick = () => {
    const data = {terms:glossaryTerms, disclaimer:byId('notice').textContent};
    const blob = new Blob([JSON.stringify(data, null, 2)], {type:'application/json'});
    const link = add(document.body, 'a');
    link.href = URL.createObjectURL(blob);
    link.download = 'FSAE-GLOSSARY-2026.json';
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
})();
