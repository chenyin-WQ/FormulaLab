(() => {
  initLabTheme();
  const byId = id => document.getElementById(id);
  const fmt = n => n === null ? '待定' : Number(n.toFixed(2)).toString();
  const groups = {};
  let state;
  const plots = [];
  const colors = ['var(--sub)', 'var(--act)', 'var(--good)', '#af781c', '#6485bc', '#9870ad'];

  function add(parent, tag, text, cls) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (cls) el.className = cls;
    parent.append(el);
    return el;
  }

  function draw(parent, tag, attrs, text) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    parent.append(el);
    return el;
  }

  function slider(parent, obj, key, title, min, max, step, unit = '') {
    const label = add(parent, 'label');
    const row = add(label, 'span', undefined, 'row');
    add(row, 'span', title);
    const value = add(row, 'b', fmt(obj[key]) + unit);
    const input = add(label, 'input');
    Object.assign(input, {type:'range', min, max, step, value:obj[key]});
    input.setAttribute('aria-label', title);
    input.oninput = () => {
      obj[key] = input.valueAsNumber;
      value.textContent = fmt(obj[key]) + unit;
      update();
    };
  }

  function check(parent, title, checked, change) {
    const label = add(parent, 'label');
    const box = add(label, 'input');
    box.type = 'checkbox';
    box.checked = checked;
    label.append(' ' + title);
    box.onchange = () => { change(box.checked); update(); };
  }

  function curve(svg, r, item) {
    svg.replaceChildren();
    const left = Math.min(item.time, r.fastest) * .94;
    const right = Math.max(item.time, item.limit) * 1.05;
    const x = t => 46 + 312 * (t - left) / (right - left);
    const y = score => 119 - 86 * score / r.cap;
    const label = (a, b, text, anchor = 'middle') =>
      draw(svg, 'text', {x:a, y:b, 'text-anchor':anchor}, text);
    for (const score of [r.cap, r.floor]) {
      draw(svg, 'line', {x1:46, x2:358, y1:y(score), y2:y(score), stroke:'var(--line)'});
      label(39, y(score) + 5, score, 'end');
    }
    const path = [[46, y(r.cap)]];
    for (let i = 0; i <= 80; i++) {
      const t = r.fastest + (item.limit - r.fastest) * i / 80;
      path.push([x(t), y(scoringSim.points(r, t))]);
    }
    path.push([358, y(r.floor)]);
    draw(svg, 'polyline', {points:path.join(' '), fill:'none', stroke:'var(--good)', 'stroke-width':3});
    for (const t of [r.fastest, item.limit, item.time]) {
      draw(svg, 'line', {x1:x(t), x2:x(t), y1:23, y2:123,
        stroke:t === item.time ? 'var(--act)' : 'var(--sub)', 'stroke-dasharray':'4 4'});
    }
    label(x(r.fastest), 142, 'Tmin', 'end');
    label(x(item.limit), 142, 'Tmax', 'start');
    label(Math.min(340, x(item.time)), 17, 'Tyour');
    draw(svg, 'circle', {cx:x(item.time), cy:y(item.score), r:6, fill:'var(--act)', stroke:'var(--card)', 'stroke-width':2});
    svg.setAttribute('aria-label', r.name + '，修正 ' + fmt(item.time) + ' 秒，得分 ' + fmt(item.score));
  }

  function raceCard(r, index) {
    const card = add(byId('races'), 'article');
    const heading = add(card, 'div', undefined, 'row');
    add(heading, 'h2', '0' + (index + 1) + '  ' + r.name);
    const score = add(heading, 'strong');
    const svg = draw(card, 'svg', {viewBox:'0 0 400 152', role:'img'});
    const status = add(card, 'p');
    slider(card, r, 'fastest', 'Tmin · 最快修正', r.low, r.high, r.step, ' s');
    slider(card, r, 'raw', r.power === 2 ? '左右计时圈平均' : '本队实测用时', r.low, r.high, r.step, ' s');
    slider(card, r, 'cones', 'DOO · 撞桶', 0, 15, 1, ' 桶');
    if (r.power === 2) check(card, '按 D6.7.2 绕环罚时 +0.25 s/桶', r.penalty === .25,
      on => { r.penalty = on ? .25 : 2; });
    if (index === 3 && state.group === 'FSAC') {
      slider(card, state, 'speed', '实测均速 · 标准 ≥ 1.5 m/s', 0, 20, .1, ' m/s');
      slider(card, state, 'lapPoints', '低速叫停时已完成圈分', 0, 70, 1, ' 分');
      add(card, 'small', '低于 1.5 m/s 时模拟叫停，按已完成圈分 × 实测均速 / 1.5 计。曲线表示正常完赛。');
    }
    const exponent = r.power === 2 ? '²' : '';
    add(card, 'p', 'Tmax = ' + r.ratio.toFixed(2) + ' × Tmin · 得分 = ' + r.floor + ' + ' +
      (r.cap - r.floor) + ' × [(Tmax/Tyour)' + exponent + ' − 1] / [(' + r.ratio + ')' + exponent + ' − 1]');
    plots.push(item => {
      score.textContent = fmt(item.score) + ' / ' + item.cap;
      status.textContent = 'Tyour ' + fmt(item.time) + ' s（+' + fmt(r.cones * r.penalty) +
        ' s） · Tmax ' + fmt(item.limit) + ' s' +
        (item.stopped ? ' · 低速叫停' : item.time >= item.limit ? ' · 完成分' : '') +
        (r.power === 2 ? ' · G = 2.012 × 17.10 m / t² ≈ ' + fmt(2.012 * 17.1 / r.raw ** 2) + ' g' : '');
      curve(svg, r, item);
    });
  }

  function energyPanel(e) {
    const panel = byId('energy');
    const ev = state.group === 'FSEC';
    const heading = add(panel, 'div', undefined, 'row');
    add(heading, 'h2', ev ? '05  耐久效率 · 电能' : '05  耐久效率 · 燃油');
    const score = add(heading, 'strong');
    const status = add(panel, 'p');
    const pair = add(panel, 'div', undefined, 'pair');
    const team = add(pair, 'div');
    const refs = add(pair, 'div');
    if (ev) {
      slider(team, e, 'drive', '驱动支出', .1, 15, .1, ' kWh');
      slider(team, e, 'regen', '回收能量', 0, 8, .1, ' kWh');
      slider(refs, e, 'minimum', '最低净能耗 ENmin', .1, 15, .1, ' kWh');
    } else {
      slider(team, e, 'fuel', '修正油耗', 1, 40, .1, ' L/100 km');
      slider(team, e, 'kFuel', 'Kfuel · 汽油为 1', .2, 2, .01);
      slider(refs, e, 'minimum', '最低修正油耗 Vmin', 1, 26, .1, ' L/100 km');
      slider(refs, e, 'eMin', '最低效率因子 Emin', .01, 1, .01);
    }
    slider(team, e, 'quickest', '完赛车队最快未修正用时', 900, 3600, 1, ' s');
    slider(refs, e, 'tMin', '效率非零车队最快未修正用时', 900, 3600, 1, ' s');
    slider(refs, e, 'eMax', '最高效率因子 Emax', .1, 1, .01);
    check(team, '能够测量消耗', e.measured, on => { e.measured = on; });
    add(panel, 'p', (ev ? 'EN = 支出 − 0.9 × 回收。E = max(0.1, Tmin × ENmin² / (Tteam × EN²))，基准 B = 0.1。'
      : '同距离按百公里油耗比计算，超过 26 L/100 km 为零。E = Tmin × Vmin / (Tteam × Vteam × Kfuel)，基准 B = Emin。') +
      '效率分 = 100 × (B/E − 1) / (B/Emax − 1)。极值取效率非零车队，分母为零时须赛方确认。耐久未完赛、无法测量或未修正用时超过最快完赛用时的 1.333 倍均为零分。');
    plots.push(item => {
      score.textContent = fmt(item.score) + ' / 100';
      status.textContent = '耐久实测 ' + state.races[3].raw + ' s · 门槛 ' + fmt(e.quickest * 1.333) +
        ' s · ' + (ev ? '净能耗 ' : '油耗 ') + fmt(item.used) + (ev ? ' kWh' : ' L/100 km') +
        (item.factor === null ? '' : ' · E = ' + item.factor.toFixed(4)) + ' · ' + item.note;
    });
  }

  function update() {
    const result = scoringSim.calculate(state);
    plots.forEach((render, i) => render(result.events[i]));
    byId('total').textContent = fmt(result.total);
    byId('summary').textContent = '静态 ' + state.staticScore + ' / ' + state.staticCap +
      '　动态 ' + fmt(result.dynamic) + ' / ' + (1000 - state.staticCap) + '　实色为已得分，浅色为可争取分。';
    const bar = byId('budget');
    bar.replaceChildren();
    byId('key').replaceChildren();
    let x = 0;
    [{name:'静态', score:state.staticScore, cap:state.staticCap}, ...result.events].forEach((item, i) => {
      const attrs = {x, y:0, height:24, fill:colors[i]};
      draw(bar, 'rect', {...attrs, width:item.cap, opacity:.18});
      draw(bar, 'rect', {...attrs, width:item.score ?? 0});
      draw(bar, 'line', {x1:x, x2:x, y1:0, y2:24, stroke:'var(--card)', 'stroke-width':3});
      add(byId('key'), 'span', item.name + ' ' + fmt(item.score) + '/' + item.cap).style.borderColor = colors[i];
      x += item.cap;
    });
  }

  function switchGroup() {
    const key = byId('group').value;
    state = groups[key] ??= scoringSim.scenario(key);
    plots.length = 0;
    for (const id of ['static','races','energy']) byId(id).replaceChildren();
    slider(byId('static'), state, 'staticScore', '静态得分 / ' + state.staticCap, 0, state.staticCap, 1);
    state.races.forEach(raceCard);
    if (state.energy) energyPanel(state.energy);
    update();
  }

  byId('group').onchange = switchGroup;
  byId('save').onclick = () => {
    const link = document.createElement('a');
    const json = JSON.stringify({season:2026, inputs:state, ...scoringSim.calculate(state)}, null, 2);
    link.href = URL.createObjectURL(new Blob([json], {type:'application/json'}));
    link.download = 'scoring-2026-' + state.group + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  };
  switchGroup();

  for (const [id, rows] of Object.entries(scoringRawClauses)) {
    const section = add(byId('rules'), 'section');
    add(section, 'h2', id);
    for (const row of Array.isArray(rows) ? rows : [rows]) {
      if (row.id) add(section, 'b', row.id + (row.page ? ' · P' + row.page : ''));
      const p = add(section, 'p');
      for (const part of (row.text ?? row).split(/(必须|不得|严禁|禁止|应当|只能|至少|不允许|\d+(?:\.\d+)*%?)/g)) {
        if (/^\d/.test(part)) add(p, 'mark', part, 'hl-num');
        else if (/^(必须|不得|严禁|禁止|应当|只能|至少|不允许)$/.test(part)) add(p, 'mark', part, 'hl-must');
        else p.append(part);
      }
    }
  }
})();
