// 工程计算台（9 个带滑块的计算器 + 2 张交互 SVG 权衡图）
const calcDrafts = {};

function renderTools() {
  return `<div class="wrap page-wrap">
    ${moduleBanner('cover-tools','ENGINEERING TOOLS','工程计算与权衡看板','9 个离线试算器 · 2 张交互曲线，拖动滑块比较设计方案。')}
    ${renderChartsSection()}
    ${secHead('参数试算', 'PARAMETRIC CALCULATORS', '全部 9 个离线工程计算器', '修改参数实时出数，支持导出 UTF-8 CSV 归档进车队设计报告。')}
    <div class="grid-2">
      ${tools.map((_, i) => toolRow(i)).join('')}
    </div>
  </div>`;
}

function renderCalculator(i) {
  const [n, name, , id, fields, formula, desc] = tools[i];
  return `<div class="wrap page-wrap">
    ${pageHeader(
      `算筹·${pad(i + 1)}`,
      `ENGINEERING CALCULATOR　/　${chapterMeta[n - 1].stamp}`,
      name,
      '支持直接键入数值或拖动滑块实时试算。输入限值仅用于防误填，不代表规则极限。',
      'tools', '工程计算台',
      starBtn('calc/' + i)
    )}

    ${studyProblems.some(p=>p.calc===i)?`<div class="kentry">${studyProblems.filter(p=>p.calc===i).map(studyLink).join('')}</div>`:''}
    <div class="calc-grid">
      <form class="calc-panel" id="calcInputs">
        <div class="calc-sub"><span>输入参数</span><button type="reset">${icon('rotate-ccw', 14)} 恢复示例</button></div>
        ${fields.map(([label, u, val, min, max, step, smin, smax], j) => `
          <div class="calc-field">
            <div class="calc-field-top">
              <label for="ci-${j}">${label}</label>
              <b><input id="ci-${j}" data-idx="${j}" aria-label="${label}" type="number" required step="any" min="${min}" max="${max}" value="${val}"><span>${u}</span></b>
            </div>
            <input type="range" data-range="${j}" min="${smin}" max="${smax}" step="${step}" value="${Math.min(smax, Math.max(smin, val))}" aria-label="${label}滑块">
          </div>`).join('')}
        ${calcVisuals.card(i)}
      </form>

      <div class="calc-panel">
        <div class="calc-sub"><span>计算结果 · 教学参考（非规则）</span><button data-act="download">${icon('download', 14)} 导出 CSV</button></div>
        <div id="results" aria-live="polite"></div>
        <div id="benchmarkBox"></div>
        <code class="formula">${formula}</code>
        <p style="font-size:13px;color:var(--muted);line-height:1.7">${desc}</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="panel-row">${listRow('chapter/' + n + '/' + id, '查阅原书 · ' + refSection(id)[1], `${chapterName(n)} · PDF 第 ${refSection(id)[2]} 页`, 'book-open')}</div>
      <div class="panel-row">${listRow('tools', '返回全部计算器与权衡图', '查看轮胎载荷敏感性与空套速度曲线', 'sliders')}</div>
    </div>
    <div class="note">工具仅供概念设计与教学估算，实车设计必须按当季规则完成工程复核与试验验证。</div>
  </div>`;
}

function runCalc() {
  const form = $('#calcInputs');
  if (!form) return;
  const [, , , , fields, formula, desc, run, bench] = tools[currentCalc];
  const inputs = $$('#calcInputs input[type="number"]');
  const values = inputs.map(el => el.valueAsNumber);
  calcDrafts[currentCalc] = inputs.map(el => el.value);
  const bad = inputs.findIndex(el => !el.validity.valid || !Number.isFinite(el.valueAsNumber));
  inputs.forEach((el, j) => el.setAttribute('aria-invalid', bad === j));
  latestCsv = null;
  let rows;
  try {
    if (bad >= 0) {
      const [nm, u, , min, max] = fields[bad];
      throw Error(`请填写${nm}，允许范围 ${min} 至 ${max} ${u}。`);
    }
    rows = run(...values);
    const fmt = x => x !== 0 && Math.abs(x) < 0.01 ? x.toPrecision(3) : Number(x.toFixed(3)).toLocaleString('zh-CN');
    $('#results').innerHTML = '<div class="fl-table-wrap"><table class="fl-data-table fl-calc-table"><caption>实时试算结果</caption><thead><tr><th scope="col">项目</th><th scope="col">数值</th><th scope="col">单位</th></tr></thead><tbody>'+rows.map(([nm,x,u])=>`<tr><th scope="row">${escapeText(String(nm))}</th><td><b>${fmt(x)}</b></td><td>${escapeText(String(u))}</td></tr>`).join('')+'</tbody></table></div>';
    if (bench) {
      const bm = bench(rows, values);
      const badgeCls = bm.zone === 'ok' ? 'ok' : (bm.zone === 'low' ? 'warn' : 'accent');
      $('#benchmarkBox').innerHTML = `
        <div class="benchmark">
          <div class="bm-head">
            <span class="badge ${badgeCls}">${bm.label}</span>
            <span style="color:var(--muted);font-family:var(--mono);font-size:11.5px">${bm.rangeText}</span>
          </div>
          <div class="bm-track"><div class="bm-fill ${bm.zone}" style="width:${bm.percent.toFixed(1)}%"></div></div>
          <div class="bm-advice">${bm.advice}</div>
        </div>`;
    }
    latestCsv = [['项目', '数值', '单位'], ...fields.map(([nm, u], j) => [nm, values[j], u]), ...rows, ['公式', formula], ['假设', desc]];
  } catch (e) {
    $('#results').innerHTML = `<p class="error">${e.message}</p>`;
    if ($('#benchmarkBox')) $('#benchmarkBox').innerHTML = '';
  }
  calcVisuals.update(currentCalc, values, rows, bad < 0);
  const dl = $('[data-act="download"]');
  if (dl) dl.disabled = !latestCsv;
}

function attachCalcEvents() {
  const form = $('#calcInputs');
  if (!form) return;
  if (calcDrafts[currentCalc]) {
    $$('#calcInputs input[type="number"]').forEach((el, j) => {
      el.value = calcDrafts[currentCalc][j];
      const rng = form.querySelector(`[data-range="${j}"]`);
      if (rng) rng.value = Math.min(Number(rng.max), Math.max(Number(rng.min), Number(el.value)));
    });
  }
  form.oninput = e => {
    const t = e.target;
    if (t.dataset.range !== undefined) {
      const num = form.querySelector(`[data-idx="${t.dataset.range}"]`);
      if (num) num.value = t.value;
    } else if (t.dataset.idx !== undefined) {
      const rng = form.querySelector(`[data-range="${t.dataset.idx}"]`);
      if (rng && Number.isFinite(t.valueAsNumber)) {
        rng.value = Math.min(Number(rng.max), Math.max(Number(rng.min), t.valueAsNumber));
      }
    }
    runCalc();
  };
  form.onreset = () => setTimeout(runCalc, 0);
  form.onsubmit = e => e.preventDefault();
  runCalc();
}

function downloadCsv() {
  if (!latestCsv) return;
  const csv = latestCsv.map(r => r.map(x => '"' + String(x).replaceAll('"', '""') + '"').join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  a.download = '方程式工坊-' + tools[currentCalc][1] + '.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
