;(() => {
  initLabTheme();
  const {fields, presets, events, compare} = lapSim;
  const byId = id => document.getElementById(id);
  const initial = presets.均衡入门;
  let params = {...initial};
  let base = {...initial};

  function element(tag, text = '') {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function signed(value) {
    const n = value.toFixed(2);
    return Number(n) === 0 ? '0.00' : (value > 0 ? '+' : '') + n;
  }

  function difference(node, value) {
    node.textContent = signed(value);
    const n = Number(node.textContent);
    node.className = n > 0 ? 'up' : n < 0 ? 'down' : '';
  }

  const controls = fields.map(([key, name, unit, min, max, step]) => {
    const input = element('input');
    Object.assign(input, {type:'range', id:key, min, max, step});
    const label = element('label', name);
    label.htmlFor = key;
    const output = element('output');
    output.setAttribute('for', key);
    label.append(output);
    byId('inputs').append(label, input);
    input.addEventListener('input', () => {
      params[key] = input.valueAsNumber;
      render();
    });
    const digits = Math.round(-Math.log10(step));
    const format = value => (value.toFixed(digits) + ' ' + unit).trim();
    return () => {
      input.value = params[key];
      output.textContent = format(params[key]);
      return format(base[key]);
    };
  });

  function draw(svg, tag, attrs, text = '') {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    node.textContent = text;
    svg.append(node);
  }

  function caption(svg, x, y, text, anchor = 'middle') {
    draw(svg, 'text', {x, y, 'text-anchor':anchor}, text);
  }

  function bar(svg, start, end, y, value, total = false) {
    const fill = total ? 'var(--act)' : value >= 0 ? 'var(--good)' : 'var(--bad)';
    draw(svg, 'rect', {x:Math.min(start,end), y:y-19, width:Math.abs(end-start), height:38, fill});
  }

  function waterfall(changes, delta) {
    const svg = byId('waterfall');
    svg.replaceChildren();
    const sums = [0];
    for (const change of changes) sums.push(sums[sums.length-1] + change);
    const low = Math.min(...sums, delta);
    const span = Math.max(...sums, delta) - low || 1;
    const x = value => 180 + 535 * (value-low) / span;
    draw(svg, 'line', {x1:x(0), x2:x(0), y1:10, y2:430, stroke:'var(--sub)'});
    ['直线加速','八字绕环','单圈竞速','耐久','总分差'].forEach((name,i) => {
      const y = 44 + i*88;
      const total = i === changes.length;
      const value = total ? delta : changes[i];
      const end = x(total ? delta : sums[i+1]);
      if (!total) {
        draw(svg, 'line', {x1:end, x2:end, y1:y, y2:y+88, stroke:'var(--sub)', 'stroke-dasharray':'6 5'});
      }
      bar(svg, x(total ? 0 : sums[i]), end, y, value, total);
      caption(svg, 12, y+12, name, 'start');
      caption(svg, 906, y+12, signed(value), 'end');
    });
  }

  function tornado(rows) {
    const svg = byId('tornado');
    svg.replaceChildren();
    const peak = Math.max(...rows.flatMap(r => [Math.abs(r.reverseDelta), Math.abs(r.delta)]));
    const scale = 202 / (peak || 1);
    draw(svg, 'line', {x1:520, x2:520, y1:10, y2:430, stroke:'var(--sub)'});
    rows.forEach(({label, reverseDelta, delta}, i) => {
      const y = 44 + i*88;
      caption(svg, 10, y+12, label, 'start');
      caption(svg, 306, y+12, signed(reverseDelta), 'end');
      bar(svg, 520, 520-Math.abs(reverseDelta)*scale, y, reverseDelta);
      bar(svg, 520, 520+Math.abs(delta)*scale, y, delta);
      caption(svg, 906, y+12, signed(delta), 'end');
    });
  }

  function render() {
    byId('base').textContent = '对比基准：' + controls.map(update => update()).join(' · ');
    const {current, baseline, delta, sensitivity} = compare(params, base);
    byId('total').textContent = current.total.toFixed(2);
    difference(byId('delta'), delta);
    const changes = current.scores.map((score,i) => score - baseline.scores[i]);
    byId('events').replaceChildren(...events.map(([name, unit, cap], i) => {
      const row = element('tr');
      const heading = element('th', name);
      heading.scope = 'row';
      heading.append(element('small', unit + ' · 满分 ' + cap));
      const diff = element('td');
      difference(diff, changes[i]);
      row.append(heading, element('td', baseline.times[i].toFixed(3)),
        element('td', current.times[i].toFixed(3)), element('td', current.scores[i].toFixed(2)), diff);
      return row;
    }));
    waterfall(changes, delta);
    tornado(sensitivity);
  }

  function selectPreset(values) {
    params = {...values};
    render();
  }
  for (const [name, values] of Object.entries(presets)) {
    const button = element('button', name);
    button.addEventListener('click', () => selectPreset(values));
    byId('presets').insertBefore(button, byId('print'));
  }
  byId('pin').addEventListener('click', () => {
    base = {...params};
    render();
  });
  byId('reset').addEventListener('click', () => selectPreset(initial));
  byId('print').addEventListener('click', () => window.print());
  byId('save').addEventListener('click', () => {
    const report = {params, base, events, ...compare(params, base)};
    const blob = new Blob([JSON.stringify(report, null, 2)], {type:'application/json'});
    const link = element('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'LAP-SENSITIVITY-2026.json';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  });
  render();
})();
