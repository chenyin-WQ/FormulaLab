(() => {
  initLabTheme();
  const byId = id => document.getElementById(id);
  const search = byId('search');
  const tabs = byId('domains');
  const entries = [];
  let active = '全部';

  function add(parent, tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (className) node.className = className;
    parent.append(node);
    return node;
  }

  function update(entry) {
    const { formula, inputs, output } = entry;
    const values = inputs.map(input => input.valueAsNumber);
    let error = '';
    formula.fields.forEach(({ label, min }, i) => {
      const value = values[i];
      const invalid = !Number.isFinite(value) || (min === null ? value <= 0 : value < min);
      inputs[i].setAttribute('aria-invalid', String(invalid));
      if (invalid && !error) {
        error = !Number.isFinite(value) ? '请填写' + label : label + (min === null ? '须大于 0' : '不能为负');
      }
    });
    const result = error ? null : formula.calculate(...values);
    if (!error && !Number.isFinite(result)) error = '数值超出计算范围';
    output.textContent = error || Number(result.toPrecision(6)) + ' ' + formula.unit;
    output.classList.toggle('invalid', Boolean(error));
    return { values, result: error ? null : result, error };
  }

  for (const [domain, formulas] of Object.entries(formulaSheet)) {
    for (const formula of formulas) {
      const { name, equation, fields, intuition, pitfall, unit } = formula;
      const card = add(byId('cards'), 'article');
      const index = String(entries.length + 1).padStart(2, '0');
      add(card, 'small', index + '  /  ' + domain);
      add(card, 'h2', name);
      add(card, 'div', equation, 'equation');
      add(card, 'p', intuition);
      const row = add(card, 'div', undefined, 'fields');
      const inputs = fields.map(field => {
        const label = add(row, 'label', field.label);
        add(label, 'span', field.unit === '1' ? '无量纲' : field.unit);
        const input = add(label, 'input');
        input.type = 'number';
        input.step = 'any';
        if (field.min !== -Infinity) input.min = '0';
        input.value = field.value;
        input.required = true;
        return input;
      });
      const line = add(card, 'div', '结果', 'result');
      const output = add(line, 'output');
      output.setAttribute('aria-label', name);
      add(card, 'p', '易错点 · ' + pitfall, 'note');
      const keywords = [domain, name, equation, intuition, pitfall, unit,
        ...fields.map(f => f.label + ' ' + f.unit)].join(' ').toLowerCase();
      const entry = { domain, formula, card, inputs, output, keywords };
      entries.push(entry);
      row.addEventListener('input', () => update(entry));
      update(entry);
    }
  }

  function filter() {
    const query = search.value.trim().toLowerCase();
    let count = 0;
    for (const { domain, card, keywords } of entries) {
      card.hidden = (active !== '全部' && domain !== active) || !keywords.includes(query);
      if (!card.hidden) count++;
    }
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', String(tab.textContent === active));
    byId('count').textContent = count ? count + ' / ' + entries.length + ' 条公式' : '未找到公式，请换个关键词或选择全部领域。';
  }

  for (const domain of ['全部', ...Object.keys(formulaSheet)]) {
    add(tabs, 'button', domain).onclick = () => {
      active = domain;
      filter();
    };
  }
  search.addEventListener('input', filter);
  filter();
  byId('print').onclick = () => window.print();
  byId('save').onclick = () => {
    const formulas = entries.map(entry => {
      const { domain, formula } = entry;
      const { name, equation, intuition, pitfall, unit, fields } = formula;
      const { values, result, error } = update(entry);
      const inputs = fields.map(({ label, unit }, i) => ({ label, unit, value: values[i] }));
      return { domain, name, equation, intuition, inputs, result, unit, error, pitfall };
    });
    const data = { gravity_m_s2: 9.81, formulas, disclaimer: byId('notice').textContent };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = add(document.body, 'a');
    link.href = URL.createObjectURL(blob);
    link.download = 'FSAE-FORMULAS-2026.json';
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
})();
