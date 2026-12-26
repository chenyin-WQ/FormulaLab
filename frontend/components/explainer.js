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

function renderChassisWorkflowSvg(stageIndex, subMode = 0) {
  const s = seriesWorkflows.chassis.stages[stageIndex];
  const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
  const line = (d,c='blue',w=3,cls='') =>
    `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" ${cls === 'draw' ? 'pathLength="1200"' : ''} class="${cls}"/>`;
  const flow = d => line(d,'red',4,'flow');
  const node = (x,y,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--surface)" stroke="var(--green)" stroke-width="4"/>`;
  const pulse = (x,y) => `<circle class="pulse" cx="${x}" cy="${y}" r="11"/>${node(x,y)}`;
  const tri = 'M110 305V226L310 168L324 305L510 216L540 89L715 207L810 225V305ZM110 226L324 305L310 168M110 305L310 168M510 216L495 305L715 207L810 305M495 305L540 89M310 168L510 216H715V305';
  const space = `<g transform="translate(0 30) skewY(-4)">
    ${line('M104 292L221 214L392 158L551 182L792 219L692 311ZM104 292L285 226L392 158M285 226L441 264L551 182M441 264L692 311M221 214L285 226M441 264L392 158M551 182L692 311','muted',3)}
    ${line('M104 292V235L221 157V214M104 235L285 169L392 101V158M285 169V226L104 235M221 157L392 101L551 182M285 169L441 264L466 90L574 28L551 182M466 90L692 311V248L792 156V219M574 28L792 156L551 182M441 264L692 248','blue',4,'draw')}
    ${[[104,292],[221,214],[441,264],[692,248],[792,156]].map(p=>pulse(...p)).join('')}</g>`;
  const driver = `<g class="driver">
    <path d="M515 180L555 194L512 297Q499 319 462 310L320 266L185 302L176 273L320 232L460 267Z"/>
    <path d="M528 199L452 235L380 184" fill="none" stroke-width="16"/>
    <circle cx="525" cy="141" r="34"/><path d="M492 135H530L516 149H492" fill="var(--surface)"/>
    <path d="M362 212L398 157M380 184L306 204" stroke-width="8"/></g>`;
  let art;
  switch (s.id) {
    case 1:
      art = `<path fill="var(--blue)" opacity=".1" d="M48 321V255L150 232L310 152L330 321ZM568 321L606 56L741 218H850V321Z"/>
        <path fill="var(--green)" opacity=".13" d="M310 152L606 56L568 321H330Z"/>
        ${line('M48 321V255L150 232V321H850V218H741L606 56M150 232L310 152M150 321L310 152M150 232L330 321L582 221L741 218L568 321L850 218M330 321L310 152M320 226H582L741 321','muted',4)}
        ${driver}${line('M330 321L310 152M568 321L606 56','red',6,'draw')}
        ${line('M310 152L606 56','blue',2,'dash')}${line('M525 83V107M516 83H534M516 107H534','green')}
        ${flow('M441 207Q420 12 239 72')}
        ${label(46,55,'5s · 独立离车','red')}${label(244,138,'前环','red')}${label(614,52,'连续冷弯主环','red')}
        ${label(394,52,'头盔净空 ≥50 mm','green')}${label(55,374,'前隔板 · IA / AIP')}${label(377,374,'座舱保护区','green')}${label(692,374,'后部动力舱')}`;
      break;
    case 2:
      art = `<path fill="var(--green)" opacity=".15" d="M507 139L52 56V174Z"/>
        ${line('M52 56L507 139L52 174','green',2)}
        ${line('M120 330H690M437 326H514L585 183M514 326H628M582 326A68 68 0 0 0 545 265','ink',4)}
        ${line('M131 307Q136 209 308 215L410 158Q469 54 543 81Q597 102 562 187L509 318H421L314 284Z','blue',2,'dash')}
        ${driver}${line('M144 257L160 305H211L190 244M349 234A83 83 0 0 1 409 137','green',5)}
        <path fill="var(--blue)" opacity=".2" d="M528 198L831 183V272Z"/>
        ${line('M528 198L831 183M528 198L831 272','blue',2,'dash')}
        ${line('M574 96V186M585 106L722 72L585 169L704 148L722 72M585 106L704 148','red',6,'draw')}
        ${label(59,45,'视线锥','green')}${label(254,85,'方向盘可达弧','green')}${label(548,43,'头枕背板 · 三向三角支撑','red')}
        ${label(660,234,'肩带锚点角度带','blue')}${label(85,372,'踏板行程','green')}${label(277,407,'5%–95% 车手包络','blue')}${label(556,371,'座椅倾角')}`;
      break;
    case 3:
      art = `${label(42,50,'01   冻结悬架 / 动力硬点','green')}${label(42,85,'02   连接空间中心线','red')}
        <g transform="translate(0 60) scale(.86)">${space}</g>
        <circle cx="752" cy="123" r="106" fill="var(--surface)" stroke="var(--blue)" stroke-width="3"/>
        ${line('M678 87L711 130L744 87M711 130V164M682 130H744','green',4)}${node(711,130)}
        ${line('M765 87L789 130H824M813 87V166','red',4)}${pulse(789,130)}
        ${label(687,193,'共点','green')}${label(766,193,'偏心 e','red')}${label(643,263,'M = F × e','red')}
        ${line('M663 196L594 260','blue',2,'dash')}${label(46,409,'硬点坐标 → 杆件交汇 → 偏心检查')}`;
      break;
    case 4:
      art = `${label(55,52,'A   相贯管端 · 鱼嘴口')}${label(514,52,'B   1:1 展开样板示意')}
        <g stroke="var(--blue)" stroke-width="3" fill="var(--surface)">
          <path d="M91 105V281C91 308 223 308 223 281V105Z"/><ellipse cx="157" cy="105" rx="66" ry="19"/>
          <path d="M163 146Q261 196 163 246L350 276V176Z"/><ellipse cx="350" cy="226" rx="25" ry="50"/></g>
        ${line('M163 146Q261 196 163 246','red',6,'draw')}${line('M163 146Q73 196 163 246','blue',2,'dash')}
        <g class="unwrap">${flow('M390 198H494')}</g>${label(404,166,'展开','red')}
        ${line('M522 146V281H862V146M522 99H862M522 89V109M862 89V109','blue')}
        ${[607,692,777].map(x=>line(`M${x} 132V280`,'blue',2,'dash')).join('')}
        ${line('M522 146C550 93 579 93 607 146S664 199 692 146S749 93 777 146S834 199 862 146','red',5,'draw')}
        ${label(620,87,'管周长 πD','blue')}${label(582,254,'沿母线裁开 · 核对比例')}
        ${line('M45 332H875','muted',1)}${label(56,391,'01  点固定位','green')}${label(248,391,'→  02  对称退焊','blue')}${label(466,391,'→  03  焊前 / 点固 / 脱胎三次复测','red')}`;
      break;
    case 5:
      art = `${label(46,45,'1D Beam · 梁单元抽线')}${label(623,45,'合并重合节点','green')}
        ${line('M72 130L193 72L328 130L458 72L590 130L718 72L849 130H72M193 72H718','blue',4)}
        ${[72,193,328,458,590,718,849].map((x,i)=>node(x,i%2?72:130)).join('')}
        ${label(45,185,'第 1 阶弹性振型 · 弯曲示意','red')}
        ${line('M72 254H849','blue',2,'dash')}
        <g class="oscillate">${line('M72 211C286 318 636 318 849 211M72 226C286 333 636 333 849 226','red',5)}</g>
        ${[['muted',45,210],['red',272,268],['green',557,313]].map(([c,x,w])=>line(`M${x} 350h${w}`,c,14)).join('')}
        ${label(45,397,'≈0 Hz · 6 阶刚体模态')}${label(289,397,'路面 / 悬架激振带','red')}${label(570,397,'目标 1 阶弹性模态安全区','green')}`;
      break;
    case 6:
      art = `<g transform="translate(5 42) scale(.69 .8)">${space}</g>
        ${line('M469 222L446 269H492ZM541 146L520 191H562Z','blue',4)}
        <g class="twist">${line('M77 296L158 200','red',7)}${flow('M77 296V170')}${flow('M158 200V330')}</g>
        ${line('M77 296H223M136 296A59 59 0 0 0 115 251','green',3)}
        ${label(45,153,'+F','red')}${label(173,328,'−F','red')}${label(139,278,'θ','green')}${label(45,48,'前减振塔 · 反向力偶')}${label(384,311,'后隔板固定','blue')}
        <rect x="584" y="75" width="308" height="198" rx="8" fill="var(--surface)" stroke="var(--blue)"/>
        ${label(610,116,'扭转刚度','blue')}${label(610,163,'K_t = (F·L) / θ','red')}${label(610,201,'单位  N·m/°')}${label(610,245,'L 为力线间距')}
        ${line('M44 388H400','blue',10)}${line('M481 388H867','green',10)}
        ${label(44,365,'弯曲挠度 δ  ·  同载荷下越小越好','blue')}${label(481,365,'比刚度 K_t / m  ·  越高越好','green')}`;
      break;
    case 7: {
      const load = s.subModes[subMode];
      art = `${label(40,43,load.label,'red')}${label(410,43,load.highlight)}
        ${subMode === 1 ? `<g transform="translate(0 43) scale(1 .96)">${space}</g>
          ${flow('M381 147L257 244')}${flow('M572 170L448 267')}
          ${line('M104 345L285 270L441 296L466 127L574 61M104 292L285 270L285 216L441 296L104 345','red',6)}
          ${flow('M106 403V327')}${flow('M693 403V335')}${label(235,397,'弯外侧 · 轮心反力增大','green')}` :
          `${line(tri,'blue',4)}${[142,779].map(x=>`<circle cx="${x}" cy="282" r="49" fill="none" stroke="var(--muted)" stroke-width="5"/>`).join('')}
          ${subMode === 0 ? `${[220,380,540,700].map(x=>flow(`M${x} 70V159`)).join('')}
            ${flow('M142 405V282')}${flow('M779 405V282')}${flow('M314 171L428 199')}${flow('M608 211L490 214')}
            ${flow('M433 305H229')}${flow('M471 305H675')}${label(334,371,'下弦拉伸 · 上弦压缩','red')}` :
          `${flow('M453 114H158')}${flow('M428 254H202')}${flow('M142 413V282')}${flow('M779 356V282')}
            ${line('M110 305V226L310 168L324 305L110 226','red',6,'draw')}${pulse(110,226)}${pulse(324,305)}
            ${label(227,385,'← 车头 · 前轴载荷转移峰值','red')}`}`}`;
      break;
    }
    case 8:
      art = `${line(tri,'blue',3)}
        ${line('M110 305L310 168L324 305L510 216L540 89L715 207L810 305M110 305H810','red',8,'draw')}
        ${line('M110 226L495 305L810 225M324 305L715 207','muted',5,'dim')}
        ${label(47,48,'主结构 · 锁定规则下限','red')}${label(564,48,'辅助杆件 · 分级降壁厚复算','blue')}
        ${label(612,155,'虚线 · 待验证冗余杆')}
        ${flow('M810 319C888 418 365 428 206 357')}${label(44,396,'01 · 规则 / SES 复核','green')}`;
  }
  return `<svg class="frame-sheet workflow-svg" viewBox="0 0 920 440" data-workflow-stage="${s.id}" data-submode="${subMode}"
    role="img" aria-label="${s.title} · ${s.subModes?.[subMode]?.label || s.deliverable}">
    <defs><pattern id="wf-grid" width="23" height="23" patternUnits="userSpaceOnUse">
      <path d="M23 0H0V23" fill="none" stroke="currentColor" opacity=".19"/></pattern>
      <marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="var(--red)"/></marker></defs>
    <rect width="920" height="440" fill="url(#wf-grid)"/>
    <g stroke-linejoin="round" stroke-linecap="round">${art}</g></svg>`;
}
