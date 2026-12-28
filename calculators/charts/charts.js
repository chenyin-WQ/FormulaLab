// 零依赖纯 SVG 工程权衡交互图（借鉴天工开物帕累托前沿思路，专为大学生方程式设计）
// 1. 轮胎载荷敏感性交互曲线  2. 空套下压力 vs 阻力速度包络图

function renderChartsSection() {
  return `
  <section class="charts-stack" aria-label="工程权衡可视化">
    <div class="chart-card" id="chart-tire">
      <div class="chart-head">
        <div>
          <span class="mini-tag">INTERACTIVE CURVE · 01</span>
          <h3>轮胎载荷敏感性：为什么载荷转移越多越“亏”？</h3>
          <p>拖动滑块模拟单轴过弯时的左右载荷转移。因为抓地力曲线向下弯曲（斜率递减），在本例的凹形教学曲线、单轴总载荷固定时，外轮增加的抓地力小于内轮损失；实际需测量轮胎曲线。</p>
        </div>
        <a class="chip-link" href="#article/2">配套精读·其三 →</a>
      </div>
      <div class="chart-body">
        <div class="chart-controls">
          <label class="slider-row">
            <span>整车总质量（含车手，假设单轴50%）</span>
            <strong id="ct-mass-val">300 kg</strong>
            <input type="range" id="ct-mass" min="200" max="360" step="10" value="300">
          </label>
          <label class="slider-row">
            <span>转移量 / 单轮初始载荷</span>
            <strong id="ct-xfer-val">67%</strong>
            <input type="range" id="ct-xfer" min="0" max="88" step="1" value="67">
          </label>
          <div class="chart-kpis" id="ct-kpis"></div>
        </div>
        <div class="chart-canvas" id="ct-svg-wrap"></div>
      </div>
    </div>

    <div class="chart-card" id="chart-aero">
      <div class="chart-head">
        <div>
          <span class="mini-tag">PARETO ENVELOPE · 02</span>
          <h3>空套速度权衡：下压力、阻力与增重的量级</h3>
          <p>固定气动系数时，下压力、空气阻力随相对风速平方增长。用增重重力作量级对照；二者相等并不意味着圈速回本，新增惯性和阻力仍须计算。</p>
        </div>
        <a class="chip-link" href="#article/7">配套精读·其八 →</a>
      </div>
      <div class="chart-body">
        <div class="chart-controls">
          <label class="slider-row">
            <span>有效下压力面积 Cl·A</span>
            <strong id="ca-cla-val">2.4 m²</strong>
            <input type="range" id="ca-cla" min="0.5" max="4.5" step="0.1" value="2.4">
          </label>
          <label class="slider-row">
            <span>有效阻力面积 Cd·A</span>
            <strong id="ca-cda-val">1.1 m²</strong>
            <input type="range" id="ca-cda" min="0.4" max="2.0" step="0.05" value="1.1">
          </label>
          <label class="slider-row">
            <span>空套总增重（含支架）</span>
            <strong id="ca-wt-val">12 kg</strong>
            <input type="range" id="ca-wt" min="5" max="25" step="1" value="12">
          </label>
          <div class="chart-kpis" id="ca-kpis"></div>
        </div>
        <div class="chart-canvas" id="ca-svg-wrap"></div>
      </div>
    </div>
  </section>`;
}

// 精读卡片与权衡图共用教学模型，Fz 以 N 计，车速以 km/h 计。
const tireGrip = fz => Math.max(0, fz * (1.85 - 0.00028 * fz));
const aeroForce = (v, area) => 0.5 * 1.225 * (v / 3.6) ** 2 * area;
const aeroCrossSpeed = (weight, area) => Math.sqrt(weight / aeroForce(1, area));

function attachCharts() {
  if (!$('#chart-tire')) return;
  const updateTire = () => {
    const m = Number($('#ct-mass').value);
    const xfer = Number($('#ct-xfer').value) / 100;
    $('#ct-mass-val').textContent = m + ' kg';
    $('#ct-xfer-val').textContent = Math.round(xfer * 100) + '%';

    // 简化教学载荷敏感性模型：μ(Fz) = 1.85 - 0.00028 * Fz（N），体现典型的单调递减特征
    const fy = tireGrip;
    const axleFz = m * 9.81 * 0.5;
    const f0 = axleFz * 0.5;
    const dF = f0 * xfer;
    const fIn = f0 - dF;
    const fOut = f0 + dF;
    const gIn = fy(fIn), gOut = fy(fOut), g0 = fy(f0);
    const totalEqual = 2 * g0;
    const totalNow = gIn + gOut;
    const loss = totalEqual - totalNow;
    const lossPct = totalEqual > 0 ? (loss / totalEqual * 100) : 0;

    $('#ct-kpis').innerHTML = `
      <div class="ckpi"><span>内 / 外轮等效静载</span><b>${Math.round(fIn / 9.81)} / ${Math.round(fOut / 9.81)} kg</b></div>
      <div class="ckpi"><span>理论总抓地力（转移后）</span><b>${Math.round(totalNow)} N</b></div>
      <div class="ckpi accent"><span>相比均载损失抓地力</span><b>${Math.round(loss)} N（${lossPct.toFixed(1)}%）</b></div>
    `;

    const W = 560, H = 260, pl = 70, pr = 20, pt = 20, pb = 38;
    const maxFz = 2800, maxFy = 3100;
    const sx = x => pl + (x / maxFz) * (W - pl - pr);
    const sy = y => H - pb - (y / maxFy) * (H - pt - pb);

    let curveD = '';
    for (let x = 0; x <= maxFz; x += 40) {
      curveD += (x === 0 ? 'M' : 'L') + sx(x).toFixed(1) + ',' + sy(fy(x)).toFixed(1) + ' ';
    }
    const linD = `M${sx(0).toFixed(1)},${sy(0).toFixed(1)} L${sx(maxFz).toFixed(1)},${sy(maxFz * 1.85).toFixed(1)}`;
    const avgY = (gIn + gOut) / 2;
    const chordD = `M${sx(fIn).toFixed(1)},${sy(gIn).toFixed(1)} L${sx(fOut).toFixed(1)},${sy(gOut).toFixed(1)}`;

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const yVal = i * 750;
      const yy = sy(yVal);
      grid += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="svg-grid"/>`;
      grid += `<text x="${pl - 8}" y="${yy + 4}" text-anchor="end" class="svg-axis">${yVal}</text>`;
    }
    for (let i = 0; i <= 4; i++) {
      const xVal = i * 700;
      const xx = sx(xVal);
      grid += `<text x="${xx}" y="${H - pb + 18}" text-anchor="middle" class="svg-axis">${xVal}</text>`;
    }

    $('#ct-svg-wrap').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="trade-svg" role="img" aria-label="轮胎载荷敏感性抓地力曲线">
        ${grid}
        <text x="${(pl + W - pr) / 2}" y="${H - 4}" text-anchor="middle" class="svg-label">单轮垂向载荷 Fz (N)</text>
        <text x="14" y="${(pt + H - pb) / 2}" text-anchor="middle" transform="rotate(-90 14 ${(pt + H - pb) / 2})" class="svg-label">侧向抓地力 Fy (N)</text>
        <clipPath id="ct-clip"><rect x="${pl}" y="${pt}" width="${W - pl - pr}" height="${H - pt - pb}"/></clipPath>
        <g clip-path="url(#ct-clip)">
          <path d="${linD}" class="svg-ref" stroke-dasharray="5 5"/>
          <path d="${curveD}" class="svg-curve"/>
          <path d="${chordD}" class="svg-chord"/>
          <line x1="${sx(f0)}" x2="${sx(f0)}" y1="${sy(avgY)}" y2="${sy(g0)}" class="svg-loss"/>
          <circle cx="${sx(fIn)}" cy="${sy(gIn)}" r="5.5" class="svg-dot-muted"/>
          <circle cx="${sx(fOut)}" cy="${sy(gOut)}" r="5.5" class="svg-dot-muted"/>
          <circle cx="${sx(f0)}" cy="${sy(g0)}" r="6" class="svg-dot-ideal"/>
          <circle cx="${sx(f0)}" cy="${sy(avgY)}" r="5.5" class="svg-dot-accent"/>
        </g>
        <text x="${pl + 8}" y="${pt + 14}" class="svg-legend">虚线：理想恒定 μ（无损失）</text>
        <text x="${sx(fOut) - 4}" y="${Math.max(pt + 28, sy(gOut) - 12)}" text-anchor="end" class="svg-note">外轮</text>
        <text x="${sx(fIn) - 2}" y="${Math.max(pt + 28, sy(gIn) - 12)}" text-anchor="middle" class="svg-note">内轮</text>
      </svg>`;
  };

  const updateAero = () => {
    const cla = Number($('#ca-cla').value);
    const cda = Number($('#ca-cda').value);
    const wt = Number($('#ca-wt').value);
    $('#ca-cla-val').textContent = cla.toFixed(1) + ' m²';
    $('#ca-cda-val').textContent = cda.toFixed(2) + ' m²';
    $('#ca-wt-val').textContent = wt + ' kg';

    const wtN = wt * 9.81;
    const df = v => aeroForce(v, cla);
    const dr = v => aeroForce(v, cda);
    const vCross = aeroCrossSpeed(wtN, cla);
    const df80 = df(80), ld = cla / cda;

    $('#ca-kpis').innerHTML = `
      <div class="ckpi"><span>升阻比效率 L/D</span><b>${ld.toFixed(2)}</b></div>
      <div class="ckpi"><span>80 km/h 下压力</span><b>${Math.round(df80)} N（${(df80 / 9.81).toFixed(1)} kg）</b></div>
      <div class="ckpi accent"><span>下压力等于增重重力的车速</span><b>${vCross.toFixed(1)} km/h</b></div>
    `;

    const W = 560, H = 260, pl = 70, pr = 20, pt = 20, pb = 38;
    const vMin = 20, vMax = 120, maxY = Math.max(400, Math.ceil(Math.max(df(vMax),dr(vMax),wtN)/400)*400);
    const sx = v => pl + ((v - vMin) / (vMax - vMin)) * (W - pl - pr);
    const sy = y => H - pb - (y / maxY) * (H - pt - pb);

    let dfD = '', drD = '';
    for (let v = vMin; v <= vMax; v += 2) {
      dfD += (v === vMin ? 'M' : 'L') + sx(v).toFixed(1) + ',' + sy(df(v)).toFixed(1) + ' ';
      drD += (v === vMin ? 'M' : 'L') + sx(v).toFixed(1) + ',' + sy(dr(v)).toFixed(1) + ' ';
    }

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const yVal = i * maxY/4;
      const yy = sy(yVal);
      grid += `<line x1="${pl}" x2="${W - pr}" y1="${yy}" y2="${yy}" class="svg-grid"/>`;
      grid += `<text x="${pl - 8}" y="${yy + 4}" text-anchor="end" class="svg-axis">${yVal}</text>`;
    }
    for (let v = 20; v <= 120; v += 20) {
      grid += `<text x="${sx(v)}" y="${H - pb + 18}" text-anchor="middle" class="svg-axis">${v}</text>`;
    }

    const crossX = vCross >= vMin && vCross <= vMax ? sx(vCross) : -1;
    $('#ca-svg-wrap').innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" class="trade-svg" role="img" aria-label="空气动力学下压力与阻力速度曲线">
        <rect x="${sx(35)}" y="${pt}" width="${sx(65) - sx(35)}" height="${H - pt - pb}" class="svg-band"/>
        <text x="${(sx(35) + sx(65)) / 2}" y="${pt + 14}" text-anchor="middle" class="svg-band-label">示例低速区间</text>
        ${grid}
        <text x="${(pl + W - pr) / 2}" y="${H - 4}" text-anchor="middle" class="svg-label">相对风速 (km/h)</text>
        <text x="14" y="${(pt + H - pb) / 2}" text-anchor="middle" transform="rotate(-90 14 ${(pt + H - pb) / 2})" class="svg-label">气动力 (N)</text>
        <line x1="${pl}" x2="${W - pr}" y1="${sy(wtN)}" y2="${sy(wtN)}" class="svg-ref" stroke-dasharray="6 4"/>
        <text x="${W - pr - 4}" y="${sy(wtN) - 6}" text-anchor="end" class="svg-note">增重重力 ${Math.round(wtN)} N</text>
        <path d="${dfD}" class="svg-curve"/>
        <path d="${drD}" class="svg-curve-alt"/>
        ${crossX > 0 ? `<circle cx="${crossX}" cy="${sy(wtN)}" r="6" class="svg-dot-accent"/><line x1="${crossX}" x2="${crossX}" y1="${sy(wtN)}" y2="${H - pb}" class="svg-loss" stroke-dasharray="3 3"/>` : ''}
        <text x="${pl + 8}" y="${pt + 32}" class="svg-legend">主线：下压力　｜　灰线：空气阻力</text>
      </svg>`;
  };

  $('#ct-mass').oninput = updateTire;
  $('#ct-xfer').oninput = updateTire;
  $('#ca-cla').oninput = updateAero;
  $('#ca-cda').oninput = updateAero;
  $('#ca-wt').oninput = updateAero;
  updateTire();
  updateAero();
}
