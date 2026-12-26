// 车检自查和卷册任务分别保存。每关只记录学员确认，不用演示值自动判定实车合格。
const scrutGates = [
  {
    name: '机械逃生', title: '机械车检与 5 秒逃生',
    notes: [
      '头盔到前环与主环顶部连线的净空 ≥50 mm。全装备独立离车须少于 5 秒。',
      '按实际坐姿系紧安全带，双手握住装好的方向盘。检查头盔与防滚架的安全包络。',
      '每位车手都要练。解带、摘方向盘、从侧面离车，双脚落地才停表。'
    ],
    draw: escapeDrawing
  },
  {
    name: '称重倾斜', title: '称重与倾斜测试',
    modes: ['45° 油液不泄漏', '60° 整车不侧翻'],
    notes: [
      '45° 预检油液泄漏。到 60° 仍须无泄漏，四轮始终接触台面。',
      '先用四轮秤记录总重和各轮载荷。平台倾斜时，重力线仍竖直，越过下坡侧支点就会翻车。',
      '按规定加满油液，由最高的车手系紧安全带。先查接头和通气口，再看高侧轮胎有没有离台。'
    ],
    draw: tiltDrawing
  },
  {
    name: '淋雨绝缘', title: '淋雨测试与绝缘监测',
    notes: [
      '仅电车。喷淋 120 秒，再观察 120 秒。绝缘监测器（IMD）不得触发，高压系统须保持激活。',
      'IMD 响应值按最高系统电压设定，至少 500 Ω/V。以 400 V 为例，最低设定值为 200 kΩ。',
      '核对高压箱体、插头和线束入口的 IP 防护。带电喷淋仅限受控车检现场。油车可确认本关不适用。'
    ],
    draw: rainDrawing
  },
  {
    name: '声浪上电', title: '声浪上限 / 高压上电与 TSAL',
    modes: ['油车声浪', '电车绿灯', '电车红闪'],
    notes: [
      '油车怠速上限 103 dB(C)，规定测试转速范围上限 110 dB(C)。电车核对高压状态指示灯（TSAL）。',
      '低压供电时，隔离及预充继电器均断开、车侧电压达标才亮绿灯。直流母线电容电压超限时红灯闪烁。',
      '油车逐个排气口测，取最高读数。电车两灯独立判断，不能只凭绿灯确认可以接触高压部件。'
    ],
    draw: powerDrawing
  },
  {
    name: '四轮抱死', title: '急刹四轮抱死测试',
    modes: ['前轮先抱死', '四轮同步'],
    notes: [
      '最终四轮均须抱死，赛车直线停稳。只有前轮拖印，或后轮先锁导致甩尾，都要复查。',
      '对比同侧拖印长度，前轮先锁时前轮拖印更长。另查制动系统合理性装置（BSPD），重刹与驱动功率异常并存时应切断安全回路。',
      '在指定测试区按裁判指令操作。对照四条胎印和轮速记录，确认没有偏航，再核对互锁测试结果。'
    ],
    draw: brakeDrawing
  },
  {
    name: '贴纸放行', title: '放行贴纸与动态赛项入场',
    notes: [
      '逐项核对车检记录、官方贴纸和复检要求。本站印章只记录模拟自查，不能作为入场凭证。',
      '六盏灯对应上方六关。点击任一关可复查，取消勾选会立即撤销模拟通关印章。',
      '车辆有改动就先找裁判确认是否需要复检。带齐车手装备，确认赛项和发车顺序再去排队。'
    ],
    draw: stickerDrawing
  }
];

const scrutineeringKey = 'fl_scrut_sim';
function readScrutineeringProgress() {
  const done = new Set();
  try {
    const ids = JSON.parse(localStorage.getItem(scrutineeringKey));
    if (Array.isArray(ids)) ids.forEach(id => {
      if (Number.isInteger(id) && id >= 1 && id <= scrutGates.length) done.add(id);
    });
  } catch { /* 存储不可用或记录损坏时仍可在当前页面自查。 */ }
  return done;
}

function mountScrutineering() {
  const root = $('.scrut-sim');
  const done = readScrutineeringProgress();
  const total = scrutGates.length;
  let current = scrutGates.findIndex((_, i) => !done.has(i + 1));
  if (current < 0) current = total - 1;
  let mode = 0;
  root.innerHTML = `
    <div class="scrut-head">
      <h2>车检六关通关动画模拟</h2>
      <div><progress max="${total}" aria-label="车检自查进度"></progress>
        <strong role="status"></strong><button data-scrut-reset>重置自查</button>
      </div>
    </div>
    <div class="scrut-gates" role="group" aria-label="选择车检关卡">
      ${scrutGates.map((g, i) => `<button data-scrut-gate="${i+1}"><span>${pad(i+1)}</span>${g.name}<i aria-hidden="true"></i></button>`).join('')}
    </div>
    <div class="scrut-panel">
      <div class="scrut-tools"><h3 aria-live="polite"></h3><div class="scrut-modes" role="group" aria-label="切换演示工况"></div></div>
      <div class="scrut-workbench">
        <div class="scrut-figure"></div>
        <div class="scrut-side">
          <div class="scrut-notes"></div>
          <div class="scrut-actions"><label><input type="checkbox">本关已自查</label><button data-scrut-next></button></div>
        </div>
      </div>
    </div>
    <p class="scrut-ref">赛前自查示意 · 参考 FS Rules 2026 v1.1。流程、限值及放行资格以当季赛事规则和现场裁判为准。</p>`;

  const tabs = [...root.querySelectorAll('[data-scrut-gate]')];
  const modes = root.querySelector('.scrut-modes');
  const check = root.querySelector('input');
  const next = root.querySelector('[data-scrut-next]');
  function progress() {
    root.querySelector('progress').value = done.size;
    root.querySelector('[role=status]').textContent = `${done.size} / ${total} ${done.size === total ? '已通关' : '已自查'}`;
    tabs.forEach((tab, i) => {
      const passed = done.has(i + 1);
      tab.classList.toggle('passed', passed);
      tab.querySelector('i').textContent = passed ? '✓' : '';
      tab.setAttribute('aria-label', `${pad(i+1)} ${scrutGates[i].name} · ${passed ? '已自查' : '待自查'}`);
    });
    check.checked = done.has(current + 1);
  }
  function draw(previous = mode) {
    const gate = scrutGates[current];
    [...modes.children].forEach((b, i) => b.setAttribute('aria-pressed', i === mode));
    root.querySelector('.scrut-figure').innerHTML = `<svg class="scrut-svg" viewBox="0 0 920 380" role="img"
      aria-label="${gate.title} ${gate.modes?.[mode] || ''}" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
      ${gate.draw(mode, previous, done)}
    </svg>`;
  }
  function show(index) {
    current = index;
    mode = 0;
    const gate = scrutGates[index];
    tabs.forEach((b, i) => b.setAttribute('aria-pressed', i === index));
    root.querySelector('h3').textContent = `${pad(index+1)}　${gate.title}`;
    modes.innerHTML = (gate.modes || []).map((name,i) => `<button data-scrut-mode="${i}">${name}</button>`).join('');
    const labels = ['规则红线', '工程逻辑', '现场自查'];
    root.querySelector('.scrut-notes').innerHTML = gate.notes.map((note, i) =>
      `<p><b>${labels[i]}</b>${note}</p>`).join('');
    next.textContent = index === total - 1 ? '回顾首关 ↺' : '下一关 →';
    progress();
    draw(-1);
  }
  function save() {
    try {
      if (done.size) localStorage.setItem(scrutineeringKey, JSON.stringify([...done]));
      else localStorage.removeItem(scrutineeringKey);
    } catch { toast('本地存储不可用，本次修改仅在当前页面生效'); }
  }
  tabs.forEach((tab, i) => tab.onclick = () => show(i));
  modes.onclick = e => {
    const button = e.target.closest('button');
    if (!button) return;
    const previous = mode;
    mode = Number(button.dataset.scrutMode);
    draw(previous);
  };
  check.onchange = () => {
    if (check.checked) done.add(current + 1);
    else done.delete(current + 1);
    save();
    progress();
    if (done.size === total && current !== total - 1) show(total - 1);
    else if (current === total - 1) draw();
  };
  next.onclick = () => {
    show((current + 1) % total);
    root.querySelector('.scrut-gates').scrollIntoView({block:'nearest'});
  };
  root.querySelector('[data-scrut-reset]').onclick = () => {
    done.clear();
    save();
    show(0);
  };
  show(current);
}

// 蓝图中的图形按工况更新，标注留在固定坐标，减弱动态时直接呈现判读位置。
function escapeDrawing() {
  return `
    <path class="s-faint" d="M42 312H876M54 325H855" stroke-width="3"/>
    <path class="s-blue" d="M70 242H145L292 62L345 276H525L585 157L699 226L840 264V279H76Z" fill="var(--surface)"/>
    <path class="s-blue" d="M165 273L292 62L303 269M585 157V270M303 269L407 214L490 271L585 157M92 224V156H57V172H138V156H92M808 276H873V288H791"/>
    <path d="M315 179L377 252L450 216L567 247M488 192L510 226M46 287H860" stroke-width="9"/>
    <path d="M354 187L407 231L460 209M374 197L420 206L495 201" class="s-blue" stroke-width="17"/>
    <path class="s-blue" fill="var(--surface)" d="M333 176A36 36 0 1 1 401 157L408 180L371 186Z"/>
    <path class="s-blue" d="M373 151H400L402 162H374Z" fill="currentColor"/>
    ${[182,711].map(x=>`<g transform="translate(${x} 252)">
      <circle r="60" fill="var(--surface)" stroke-width="10"/><circle r="39"/><circle r="12" class="s-blue"/>
      <path d="M0 -38V-12M36 -12L12 -4M23 31L8 11M-23 31L-8 11M-36 -12L-12 -4"/></g>`).join('')}
    <g class="s-red">
      <path stroke-dasharray="12 9" d="M145 242L292 62L585 157"/>
      <path d="M364 85L354 116M352 81L376 89M342 112L366 120M369 103L424 48H471" stroke-width="4"/>
      <text x="480" y="60">≥50 mm</text>
    </g>
    <g class="s-green">
      <path class="s-trace" pathLength="1" d="M446 172Q531 66 663 110"/>
      <path d="M642 86L668 112L633 124"/>
      <text x="688" y="122">&lt; 5 s</text>
    </g>
    <text x="50" y="64">安全包络</text>
    <text x="460" y="363" text-anchor="middle">全装备离车 · 双脚落地</text>`;
}

function tiltDrawing(mode, previous) {
  const angle = mode ? 60 : 45;
  return `
    <path class="s-faint" d="M58 342H860M196 355H630"/>
    <g transform="translate(240 342)" style="--angle:${angle}deg;--from:${previous < 0 ? 0 : previous ? 60 : 45}deg">
      <path class="s-blue" d="M0 0H168A168 168 0 0 0 ${mode ? '84 -145.49' : '118.79 -118.79'}Z" fill="currentColor" opacity=".12"/>
      <path class="s-blue" d="M168 0A168 168 0 0 0 ${mode ? '84 -145.49' : '118.79 -118.79'}"/>
      <g class="s-platform">
        <path stroke-width="12" d="M0 0H340"/>
        <path class="s-blue" d="M54 -34L121 -72H209L276 -34L220 -18H110ZM54 -34L118 -18M276 -34L212 -18M114 -71L137 -137Q165 -157 193 -137L216 -71" fill="var(--surface)"/>
        <path d="M133 -72L144 -111H186L197 -72M144 -93H186"/>
        ${[26,266].map(x=>`<rect x="${x}" y="-74" width="38" height="69" rx="9" fill="var(--ink)"/>`).join('')}
        <path d="M103 -56H227L209 -18H121Z" class="s-blue" fill="var(--surface)"/>
        <g transform="translate(165 -54)" class="s-red">
          <circle r="10" fill="currentColor"/>
          <g class="s-gravity"><path d="M0 0V129M-12 112L0 129L12 112" stroke-width="7"/></g>
        </g>
      </g>
      <circle r="12" fill="var(--surface)"/>
    </g>
    <text class="s-blue" x="427" y="315">${angle}°</text>
    <g transform="translate(552 0)">
      <text y="78" class="s-green">${mode ? '四轮保持接地' : '油液无泄漏'}</text>
      <path d="M0 106H304" class="s-faint"/>
      <path class="s-red" d="M12 145V188M3 178L12 188L21 178"/>
      <text x="48" y="181" class="s-red">重力竖直向下</text>
      <path d="M0 240H36M4 240V220H32V240" class="s-blue"/>
      <text x="48" y="245" class="s-blue">称重核对轮荷</text>
    </g>`;
}

function rainDrawing() {
  return `
    <g class="s-blue">
      <path d="M64 60H469M88 60V76H445V60" stroke-width="9"/>
      <path class="s-rain" stroke-dasharray="12 22" d="${Array.from({length:12},(_,i)=>`M${88+i*32} 94l${(i-5.5)*7} 82`).join(' ')}"/>
      <rect x="108" y="193" width="321" height="116" rx="14" fill="var(--surface)"/>
      <rect x="119" y="204" width="299" height="94" rx="9"/>
      <path d="M429 226H454V275H429M108 233H84V269H108M84 251H48V313M25 313H71M34 325H62M43 337H53"/>
      <text x="268" y="265" text-anchor="middle">IP 防护</text>
    </g>
    <path stroke-dasharray="8 9" d="M454 251H532V177H598"/>
    <g transform="translate(722 196)">
      <path class="s-red" d="M-133 0A133 133 0 0 1 0 -133" stroke-width="19"/>
      <path class="s-green" d="M0 -133A133 133 0 0 1 133 0" stroke-width="19"/>
      <path d="M0 -157V-110M-112 -64L-94 -54M112 -64L94 -54"/>
      <path class="s-needle" d="M0 0L65 -82" stroke-width="9"/><circle r="11" fill="currentColor"/>
      <text y="57" text-anchor="middle">IMD 门槛</text>
      <text y="121" class="s-green" text-anchor="middle">≥500 Ω/V</text>
    </g>`;
}

function powerDrawing(mode) {
  if (!mode) return `
    <path d="M45 204H90V154H293V225H90V204M292 174H400V207H292M112 154V225M269 154V225"/>
    <path d="M426 171Q447 190 426 210M449 145Q489 190 449 235M475 117Q536 190 475 263" class="s-blue s-trace" pathLength="1"/>
    <path class="s-blue" d="M398 222V290H540V222M398 273L411 290L398 307M540 273L527 290L540 307"/>
    <text x="468" y="347" text-anchor="middle" class="s-blue">0.5 m</text>
    <text x="184" y="111" text-anchor="middle">排气口</text>
    <path d="M548 190H609" stroke-width="22"/><circle cx="550" cy="190" r="24" fill="var(--ink)"/>
    <rect x="613" y="50" width="257" height="280" rx="22" fill="var(--surface)"/>
    <text x="742" y="113" text-anchor="middle">dB(C)</text>
    <path d="M636 140H846" class="s-faint"/>
    <g class="s-red" text-anchor="middle"><text x="742" y="207">怠速 ≤103</text><text x="742" y="280">测试 ≤110</text></g>`;
  const red = mode === 2;
  return `
    <g class="s-blue">
      <path d="M104 263V115H214M298 115H440V175M440 211V263H104"/>
      <path d="M77 173H131M91 196H117M104 155V209" stroke="var(--surface)" stroke-width="13"/>
      <path d="M104 155V173M77 173H131M91 196H117M104 196V209M414 175H466M414 211H466"/>
      <path d="M214 115L298 ${red ? 115 : 67}" stroke-width="9"/>
      <circle cx="214" cy="115" r="7"/><circle cx="298" cy="115" r="7"/>
      <text x="256" y="331" text-anchor="middle">${red ? '母线电容超阈值' : '继电器均断开'}</text>
    </g>
    <text x="263" y="205" text-anchor="middle">直流示意</text>
    <g class="${red ? 's-red' : 's-green'}" transform="translate(694 149)">
      <circle r="94" stroke-width="8"/><circle r="68" fill="currentColor" class="${red ? 's-flash' : 's-light'}"/>
      <text y="177" text-anchor="middle">${red ? '红闪 2–5 Hz' : '车侧 ≤60 V'}</text>
    </g>
    <text x="694" y="163" text-anchor="middle">TSAL</text>`;
}

function brakeDrawing(mode) {
  return `
    <path d="M47 190H851" class="s-faint" stroke-dasharray="36 24"/>
    <g stroke-width="19" stroke-linecap="butt">
      ${[85,295].map(y=>`<path class="s-blue s-skid" pathLength="1" d="M${mode ? 90 : 180} ${y}H445"/>`).join('')}
      ${[118,262].map(y=>`<path class="s-red s-skid" pathLength="1" d="M355 ${y}H710"/>`).join('')}
    </g>
    <path class="s-blue" d="M382 121V260M445 85V295M710 118V262M823 110V270" stroke-width="12"/>
    <path d="M395 168L509 125H630L704 163L831 179V201L704 217L630 255H509L395 212Z" fill="var(--surface)"/>
    <path class="s-blue" d="M494 136V244M589 146Q693 190 589 234H550V146ZM710 118L761 190L710 262M823 190H878L856 169M878 190L856 211"/>
    <circle cx="585" cy="190" r="26" fill="var(--ink)"/>
    ${[[445,85],[445,295],[710,118],[710,262]].map(([x,y])=>`<rect x="${x-49}" y="${y-22}" width="98" height="44" rx="10" fill="var(--ink)"/>`).join('')}
    <text class="s-blue" x="63" y="52">${mode ? '后轮同步' : '后轮稍后'}</text>
    <text class="s-red" x="63" y="245">${mode ? '前轮同步' : '前轮先锁'}</text>
    <text x="773" y="54" text-anchor="middle">直线停稳</text>
    <text x="671" y="358" text-anchor="middle" class="s-green">另查 BSPD 互锁</text>`;
}

function stickerDrawing(mode, previous, done) {
  const passed = done.size === scrutGates.length;
  return `
    <g class="${passed ? 's-green s-stamp' : 's-blue'}">
      <rect x="54" y="41" width="812" height="298" rx="22" stroke-width="8" fill="var(--surface)"/>
      <path d="M78 132H842M78 244H842" stroke-dasharray="14 10" stroke-width="3"/>
      <text x="460" y="103" text-anchor="middle">模拟车检 · ${done.size} / 6</text>
      <text x="460" y="207" text-anchor="middle" class="s-verdict">${passed ? 'SCRUTINEERING PASSED ✓' : '待完成全部自查'}</text>
    </g>
    ${scrutGates.map((g, i) => `<g class="${done.has(i+1) ? 's-green' : 's-faint'}" transform="translate(${150+i*124} 290)">
      <circle r="28"/>${done.has(i+1) ? '<path d="M-14 0L-4 10L15 -12" stroke-width="8"/>' : '<path d="M-11 0H11"/>'}</g>`).join('')}`;
}
