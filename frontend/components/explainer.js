function frameDiagram(index) {
  const datum = '<path class="dash" d="M345 155L615 58"/>';
  const hoops = '<path class="draw" d="M365 326L345 155M590 326L615 58"/>';
  const driver = `<g class="driver">
    <path d="M561 186L578 200L528 309Q514 322 486 314L351 277L231 310L222 292L350 247L485 277L521 195Z"/>
    <path d="M543 207L477 245L414 197" fill="none" stroke-width="16"/>
    <circle cx="541" cy="159" r="33"/><path d="M509 151H542L531 165H510" fill="var(--surface)"/>
    <path d="M397 219L428 175M412 197L351 210" fill="none" stroke-width="7"/>
  </g>`;
  const nodes = [[170,235],[170,326],[345,155],[353,226],[365,326],[599,226],[590,326],[615,58],[743,222],[825,312],[825,222]];
  const layers = [
    `<path fill="url(#zoneA)" d="M65 326V254L170 235L345 155L365 326Z"/>
     <path fill="url(#zoneB)" d="M345 155L615 58L590 326H365Z"/>
     <path fill="url(#zoneA)" d="M615 58L743 222H825V312L590 326Z"/>
     <path class="draw" d="M170 326V235L345 155L365 326L599 226L615 58L743 222L590 326H170"/>
     <text x="152" y="380">前隔板区</text><text x="418" y="380">座舱保护区</text><text x="670" y="380">动力舱后部</text>
     <path class="thin" d="M90 150V84M90 150H39" marker-mid="none" marker-end="url(#tip)"/><text x="46" y="181">+X</text><text x="75" y="73">+Z</text>`,
    `${hoops}${datum}<text x="213" y="134">前环</text><path class="thin" d="M270 131L345 155M685 58V326M672 58H698M672 326H698"/>
      <text x="638" y="43">主环</text><text x="706" y="183">主环高度</text><text x="291" y="64">头盔防滚基准线</text>
      <path class="thin" d="M405 77L448 118"/><text x="360" y="385">主环 · 整根连续冷弯管</text>`,
    `<path class="draw" d="M615 58L743 222L590 326L599 226Z"/>
      <path class="flow" d="M623 69L733 210M726 234L607 315M598 242L592 309"/>
      <text x="680" y="95">轴向拉压</text><text x="653" y="383">共点传力</text>
      <path class="dash" d="M365 326L541 226M541 211V241M541 206H600"/>
      <circle class="pulse" cx="541" cy="226" r="10"/><path class="thin" d="M541 215L440 89H196"/>
      <text x="191" y="72">节点偏心 → 附加弯矩</text><text x="560" y="196">e</text>`,
    `<path class="draw" d="M170 235V326M159 230V331"/>
      <path class="flow" d="M25 280H144M180 231L332 161M185 326H350"/>
      <path class="thin" d="M111 249L99 142H47M159 228V99H220M170 332L206 370H288"/>
      <text x="40" y="130">吸能器 IA</text><text x="150" y="84">防侵入板 AIP</text>
      <text x="221" y="400">前隔板</text><text x="385" y="145">上纵梁</text><text x="385" y="378">下纵梁</text>`,
    `<path fill="url(#zoneB)" d="M353 226H599L590 326H365Z"/>
      <path class="draw" d="M353 226H599L365 326H590"/>
      <path class="dash" d="M337 214H613L603 339H350Z"/>
      <text x="386" y="196">上侧撞管</text><text x="399" y="381">下侧撞管</text>
      <path class="thin" d="M478 278L645 159H785"/><text x="657" y="144">对角斜撑</text>
      <text x="79" y="83">左右两侧 · 最低防侵入包络示意</text>`,
    `${datum}${hoops}${driver}
      <path class="thin" d="M509 96L521 129M499 100L519 92M511 133L531 125M514 112L646 110"/>
      <text x="655" y="117">≥ 50 mm</text>
      <path class="flow" d="M480 212Q425 87 289 52"/>
      <text x="66" y="51">5 秒独立离车</text><text x="87" y="162">方向盘快拆</text>
      <path class="thin" d="M192 166L412 197M546 161L675 173M382 233V258M382 246H586M586 233V258"/>
      <text x="685" y="180">Percy 示意</text><text x="370" y="383">座舱开口 · 实测通行</text>`
  ];
  return `<svg class="frame-sheet" viewBox="0 0 920 440" role="img" aria-label="桁架式钢管车架侧视示意，车头向左，非比例图">
    <defs>
      <pattern id="grid9" width="23" height="23" patternUnits="userSpaceOnUse"><path d="M23 0H0V23" fill="none" stroke="currentColor" opacity=".12"/></pattern>
      ${['A','B'].map((id,i)=>`<linearGradient id="zone${id}" x2="0" y2="1"><stop stop-color="var(--${i?'red':'blue'})" stop-opacity=".04"/><stop offset="1" stop-color="var(--${i?'red':'blue'})" stop-opacity=".32"/></linearGradient>`).join('')}
      <marker id="tip" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="var(--red)"/></marker>
    </defs>
    <rect width="920" height="440" fill="url(#grid9)"/>
    <g class="skeleton" opacity="${index===0?1:.48}">
      <path stroke-width="1" stroke-dasharray="12 6" d="M36 347H884"/>
      <path stroke-width="6" d="M170 326V235L345 155L365 326H590L615 58L743 222H825V312L590 326H170L353 226H599L365 326M170 235L365 326M599 226L825 222L743 317L599 226M590 326L743 222L825 312"/>
      <path stroke-width="3" fill="url(#zoneA)" d="M68 255L159 238V324L68 308ZM84 253V310M101 249V313M118 246V317M135 243V320"/>
      ${nodes.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6" fill="var(--surface)" stroke-width="3"/>`).join('')}
    </g>
    ${index<2 ? `<g opacity=".28">${driver}</g>` : ''}
    <g data-layer="${index+1}">${layers[index]}</g>
  </svg>`;
}

const diagramRenderers = {frame:frameDiagram};

function renderExplainer(v) {
  const d = videoExplainers[v.bv];
  const episodes = [v,...d.series];
  const external = (ep,label) => `<a href="${biliUrl(ep)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  return `<section class="explainer" data-bv="${v.bv}">
    <h2>互动动画图解</h2><p class="ex-note">${d.notice}</p>
    <div class="ex-controls">
      <div>${d.steps.map((s,i)=>`<button data-step="${i}" aria-label="${pad(i+1)} · ${s[0]}">${pad(i+1)}</button>`).join('')}</div>
      <div><button data-nav="-1">上一步</button><button data-play>自动演示</button><button data-nav="1">下一步</button></div>
    </div>
    <div class="ex-stage"></div>
    <p class="ex-note">示意图不按比例绘制。具体尺寸与管材规格以当季 FSCC 正式规则为准。</p>
    <h2>车架设计全流程路线图</h2>
    <div class="ex-route">${d.route.map(([name,out,nums,chapter],i)=>`<div>
      <b>${i+1} · ${name}</b><p>${out}</p><div>${nums.map(n=>{
        const ep = episodes.find(e=>e.title.startsWith('【'+n+'】'));
        return ep===v ? '01 当前页' : ep ? external(ep,n) : '';
      }).join(' / ')}　<a href="#chapter/${chapter}">原书</a></div></div>`).join('')}</div>
    <div class="ex-bottom">
      <section class="ex-check"><h2>1 分钟车检自查</h2><output></output>
        <progress max="${d.checks.length}" value="0" aria-label="自查进度"></progress>
        ${d.checks.map(([q,h,id])=>`<div><label><input type="checkbox"> ${q}</label><small>${h} <a href="#chapter/2/${id}">查阅 ${id} →</a></small></div>`).join('')}
        <p class="ex-note">勾选仅记录自查进度，正式车检以裁判判定为准。</p>
      </section>
      <section class="ex-series"><h2>同系列全流程连载（【01】→【08】）</h2>
        <b>正在查看第 01 集 · ${v.durationText}</b>
        ${d.series.map(ep=>external(ep,escapeText(ep.title)+' · '+ep.durationText)).join('')}
      </section>
    </div>
  </section>`;
}

function mountExplainer(signal, reduced) {
  const root = $('.explainer');
  const d = videoExplainers[root.dataset.bv];
  const play = root.querySelector('[data-play]');
  const buttons = [...root.querySelectorAll('[data-step]')];
  let timer, index = Number(root.dataset.index || 0);
  function show(n) {
    index = (n + buttons.length) % buttons.length;
    root.dataset.index = index;
    buttons.forEach((b,i)=>{
      b.setAttribute('aria-pressed',i===index);
      if (i===index) b.classList.add('visited');
    });
    const [title,...copy] = d.steps[index];
    root.querySelector('.ex-stage').innerHTML = `<h3 aria-live="polite">${pad(index+1)} · ${title}</h3>
      ${diagramRenderers[d.diagram](index)}
      <div class="ex-cards">${copy.map((text,i)=>`<div><b>${['规则红线','工程师思维','小白大白话'][i]}</b><p>${text}</p></div>`).join('')}</div>`;
  }
  function pause() {
    clearInterval(timer);
    timer = null;
    play.textContent = '自动演示';
  }
  play.disabled = reduced;
  play.title = reduced ? '减少动效模式下请手动切换' : '';
  root.addEventListener('click', e=>{
    const b = e.target.closest('button');
    if (!b) return;
    if (b===play && !timer && !reduced) {
      timer = setInterval(()=>show(index+1), 8000);
      play.textContent = '暂停';
    } else {
      pause();
      if (b!==play) show(b.dataset.nav ? index+Number(b.dataset.nav) : Number(b.dataset.step));
    }
  },{signal});
  function count() {
    const n = root.querySelectorAll('input:checked').length;
    root.querySelector('progress').value = n;
    root.querySelector('output').textContent = `已自查 ${n} / ${d.checks.length} 项` + (n===d.checks.length ? '　PRE-CHECK PASS ✓' : '');
  }
  root.addEventListener('change', count, {signal});
  signal.addEventListener('abort', pause, {once:true});
  window.addEventListener('pagehide',pause,{signal});
  show(index);
  count();
}
