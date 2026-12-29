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
      <path class="thin" d="M405 77L448 118"/><text x="360" y="385">主环 · 整根连续钢管</text>`,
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
    `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" ${cls === 'draw' ? `pathLength="1200" style="stroke:var(--${c});stroke-width:${w}"` : ''} class="${cls}"/>`;
  const flow = d => line(d,'red',4,'flow');
  const node = (x,y,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--surface)" stroke="var(--green)" stroke-width="4"/>`;
  const pulse = (x,y) => `<circle class="pulse" cx="${x}" cy="${y}" r="11"/>${node(x,y)}`;
  const tri = 'M110 305V226L310 168V305H110L310 216H520V89L715 216H810V305H310L520 216H715V305L810 216M520 216V305L715 216M110 226L310 216';
  function space(ox,oy,k,mode) {
    const iso = (x,y,z) => [ox+k*(x*.92+z*.36),oy-k*(y*.88+x*.14-z*.24)].map(v=>Math.round(v*10)/10);
    // Each pair runs from the far side to the near side.
    const pair = (x,y,w) => [iso(x,y,-w),iso(x,y,w)];
    const nose=pair(0,0,62), tower=pair(0,86,62), front=pair(180,0,88), rail=pair(180,88,88),
      shoulder=pair(180,121,88), brow=pair(180,145,60), main=pair(410,0,88),
      hip=pair(410,88,88), crown=pair(410,190,88), top=pair(410,210,62),
      rear=pair(560,0,74), deck=pair(560,88,74);
    const link = (...points) => 'M'+points.join('L');
    const side = i => link(nose[i],tower[i],shoulder[i])+link(tower[i],front[i],nose[i])+
      link(front[i],main[i],rear[i],deck[i],hip[i],rail[i],front[i],hip[i])+
      link(main[i],deck[i],crown[i]);
    const hoop = (base,bend,roof) => link(base[0],bend[0],roof[0],roof[1],bend[1],base[1]);
    let svg=line(side(0)+[nose,tower,front,main,rear,deck].map(p=>link(...p)).join(''),'muted',2.8)+
      line(side(1)+hoop(front,shoulder,brow)+hoop(main,crown,top),'blue',4,'draw');
    if(mode==='turn'){
      svg+=line(link(nose[1],front[1],hip[1],rail[1],front[1],main[1],deck[1],rear[1]),'red',5);
      for(const [x,y] of [brow[1],top[1]]) svg+=flow(`M${x} ${y}l105 70`);
      for(const [x,y] of [nose[1],rear[1]]) svg+=flow(`M${x} 412V${y}`);
    }
    if(mode==='torsion'){
      svg+=tower.map(([x,y],i)=>flow(`M${x} ${y}v${i?86:-102}`)+label(x+13,y+(i?89:-108),i?'−F':'+F','red')).join('');
      for(const [x,y] of rear) svg+=line(`M${x} ${y}l-15 27h30Z`,'blue');
      svg+=line(`M${deck[0]}l-12 -22h24ZM${deck[1]}l22 -12v24Z`,'blue');
    }
    return svg+[...tower,front[1],hip[1],...rear].map(p=>pulse(...p)).join('');
  }
  const driver = `<g class="driver">
    <path d="M515 180L555 194L512 297Q499 319 462 310L320 266L185 302L176 273L320 232L460 267Z"/>
    <path d="M528 199L452 235L380 184" fill="none" stroke-width="16"/>
    <circle cx="525" cy="141" r="34"/><path d="M492 135H530L516 149H492" fill="var(--surface)"/>
    <path d="M362 212L398 157M380 184L306 204" stroke-width="8"/></g>`;
  let art;
  switch (s.id) {
    case 1:
      art = `<path fill="var(--blue)" opacity=".1" d="M48 321V255L150 232L310 152V321ZM580 321V56L741 218H850V321Z"/>
        <path fill="var(--green)" opacity=".13" d="M310 152L580 56V321H310Z"/>
        ${line('M48 321H150V232L48 255ZM150 321H850V218H580L310 321M150 232L310 152M150 321L310 218L150 232M580 56L741 218L580 321M741 218V321L850 218','muted',4)}
        ${driver}${line('M310 321V152M580 321V56','red',6,'draw')}
        ${line('M310 218H580','blue',5)}${line('M310 152L580 56','blue',2,'dash')}
        ${line('M517 79L526 107M509 82L525 76M518 110L534 104','green')}
        ${flow('M441 207Q420 12 239 72')}
        ${label(46,55,'5s · 独立离车','red')}${label(244,138,'前环','red')}${label(605,54,'连续钢管主环','red')}
        ${label(365,40,'头盔净空 ≥50 mm','green')}${label(55,374,'前隔板 · IA / AIP')}${label(377,374,'座舱保护区','green')}${label(692,374,'后部动力舱')}`;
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
        ${space(60,346,1)}
        <circle cx="752" cy="123" r="106" fill="var(--surface)" stroke="var(--blue)" stroke-width="3"/>
        ${line('M678 87L711 130L744 87M711 130V164M682 130H744','green',4)}${node(711,130)}
        ${line('M765 87L789 130H824M813 87V166','red',4)}${pulse(789,130)}
        ${label(690,180,'共点','green')}${label(765,180,'偏心 e','red')}${label(693,275,'M = F × e','red')}
        ${line('M670 190L602 285','blue',2,'dash')}${label(46,409,'硬点坐标 → 杆件交汇 → 偏心检查')}`;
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
      art = `${space(58,272,.86,'torsion')}
        ${line('M160 330H290M160 330L256 296M222 330A62 62 0 0 0 218 309','green',3)}
        ${label(238,323,'θ','green')}${label(45,48,'前减振塔 · 反向力偶')}${label(396,314,'后隔板固定','blue')}
        <rect x="584" y="75" width="308" height="198" rx="8" fill="var(--surface)" stroke="var(--blue)"/>
        ${label(610,116,'扭转刚度','blue')}${label(610,163,'K_t = (F·L) / θ','red')}${label(610,201,'单位  N·m/°')}${label(610,245,'L 为力线间距')}
        ${line('M44 388H400','blue',10)}${line('M481 388H867','green',10)}
        ${label(44,365,'弯曲挠度 δ  ·  同载荷下越小越好','blue')}${label(481,365,'比刚度 K_t / m  ·  越高越好','green')}`;
      break;
    case 7: {
      const load = s.subModes[subMode];
      art = `${label(40,43,load.label,'red')}${label(410,43,load.highlight)}
        ${subMode === 1 ? `${space(145,343,1.1,'turn')}
          ${label(704,125,'横向惯性力','red')}${label(292,407,'弯外侧 · 轮心反力增大','green')}` :
          `${line(tri,'blue',4)}${[142,779].map(x=>`<circle cx="${x}" cy="282" r="49" fill="none" stroke="var(--muted)" stroke-width="5"/>`).join('')}
          ${subMode === 0 ? `${[[220,194],[380,216],[480,216],[700,206]].map(([x,y])=>flow(`M${x} 70V${y}`)).join('')}
            ${flow('M142 405V282')}${flow('M779 405V282')}${flow('M314 216H400')}${flow('M516 216H430')}
            ${flow('M433 305H229')}${flow('M471 305H675')}${label(334,371,'下弦拉伸 · 上弦压缩','red')}` :
          `${flow('M453 114H158')}${flow('M428 254H202')}${flow('M142 413V282')}${flow('M779 356V282')}
            ${line('M110 305V226L310 168V305H110L310 216','red',6,'draw')}${pulse(110,226)}${pulse(310,305)}
            ${label(227,385,'← 车头 · 前轴载荷转移峰值','red')}`}`}`;
      break;
    }
    case 8:
      art = `${line(tri,'blue',3)}
        ${line('M110 305V226L310 168V305L520 216V89L715 216M110 305H520V216H310','red',8,'draw')}
        ${line('M110 226L310 305M715 216L810 305','muted',5,'dim')}
        ${label(47,48,'主结构 · 锁定规则下限','red')}${label(564,48,'辅助杆件 · 分级降壁厚复算','blue')}
        ${line('M759 108V168L719 211','muted',2)}${label(615,95,'虚线 · 待验证冗余杆')}
        ${flow('M810 319C888 418 365 428 206 357')}${label(44,396,'01 · 规则 / SES 复核','green')}`;
  }
  return workflowSheet(s,subMode,art);
}

function blueprintGrid(id, height) {
  return `<defs><pattern id="${id}" width="23" height="23" patternUnits="userSpaceOnUse">
    <path d="M23 0H0V23" fill="none" stroke="currentColor" opacity=".19"/></pattern></defs>
    <rect width="920" height="${height}" fill="url(#${id})"/>`;
}

function workflowSheet(s,subMode,art) {
  return `<svg class="frame-sheet workflow-svg" viewBox="0 0 920 440" data-workflow-stage="${s.id}" data-submode="${subMode}"
    role="img" aria-label="${s.title} · ${s.subModes?.[subMode]?.label || s.deliverable}">
    ${blueprintGrid('wf-grid',440)}
    <defs><marker id="tip" markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="var(--red)"/></marker></defs>
    <g stroke-linejoin="round" stroke-linecap="round">${art}</g></svg>`;
}

function renderAeroWorkflowSvg(stageIndex, subMode = 0) {
  const s = seriesWorkflows.aero.stages[stageIndex];
  const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
  const line = (d,c='blue',w=3) => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}"/>`;
  const flow = d => `<path d="${d}" class="flow"/>`;
  const panel = (d,c='blue') => `<path d="${d}" fill="var(--${c})" fill-opacity=".12" stroke="var(--${c})" stroke-width="3"/>`;
  const band = (x,y,w,h,c='blue') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" stroke="var(--${c})" stroke-width="2" fill="var(--${c})" fill-opacity=".08"/>`;
  const wheel = x => `<g transform="translate(${x} 289) scale(${s.id === 5 ? .85 : 1} 1)" stroke="var(--ink)" fill="var(--bg)">
    <circle r="58" stroke-width="9"/><circle r="40" stroke-width="2"/><circle r="12" stroke-width="5"/>
    ${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -39V-13M0 13V39" stroke-width="5"/>`).join('')}</g>`;
  const car = `${line('M34 353H886','muted',2)}
    ${panel('M91 297L150 265L345 209L394 210L438 246L504 246L552 165L595 178L676 222L769 245L774 311L628 330H310L245 308Z')}
    ${line('M320 332H638L737 298M517 239L555 133H570L625 213M760 261L810 130M753 263L797 197','ink',5)}
    ${panel('M361 270L438 247H622L675 296L565 320H340Z','green')}
    ${panel('M70 310L139 291L153 322H65ZM757 121L850 99L865 153L764 166Z')}
    ${line('M72 319L148 304M765 137L854 117M772 150L856 132','blue')}
    ${wheel(233)}${wheel(687)}`;
  let art;
  switch (s.id) {
    case 1:
      art = `<g transform="translate(0 63) scale(.7)">${car}</g>
        ${[[28,239,85,77],[211,191,218,125],[517,103,104,114]].map(([x,y,w,h])=>
          `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="var(--red)" stroke-width="3" stroke-dasharray="9 6"/>`).join('')}
        ${label(35,52,'01 / 侧视限界 · 示意比例','blue')}
        ${label(31,221,'前翼区','red')}${label(241,175,'侧箱区','red')}${label(527,87,'尾翼区','red')}
        ${flow('M46 145H174')}${label(46,122,'来流')}
        ${line('M160 329V344H480V329','green')}${label(219,383,'复核安装点与强度','green')}
        ${band(648,40,244,360)}
        ${label(672,80,'|CL| / CD · 权衡')}
        ${[['下压力','blue',166],['阻力','red',112],['增重','green',72]].map(([name,c,w],i)=>
          label(674,132+76*i,name,c)+line(`M679 ${155+i*76}h182`,'line',10)+line(`M679 ${155+i*76}h${w}`,c,10)).join('')}
        ${label(673,369,'相对示意 · 非实测')}`;
      break;
    case 2:
      art = `${label(44,54,'三段倒置翼 / 来流 →','blue')}
        ${panel('M91 252C95 210 228 274 398 218C298 295 86 322 91 252Z')}
        ${panel('M421 247C412 209 534 226 603 141C591 210 440 287 421 247Z')}
        ${panel('M629 173C604 149 732 123 793 49C771 116 649 200 629 173Z')}
        ${flow('M43 206Q220 246 349 216Q396 202 412 249C435 292 557 232 606 180')}
        ${flow('M309 166Q470 229 578 150Q607 122 621 173Q655 207 774 106')}
        ${flow('M47 295C243 365 487 294 597 223Q732 197 832 66')}
        ${line('M391 112V174L408 225M588 82V119L614 154','green',2)}
        ${label(316,98,'Slot Gap · 缝隙','green')}${label(527,66,'二级襟翼','blue')}
        ${label(144,278,'主翼','blue')}${label(458,238,'一级襟翼','blue')}
        ${line('M709 175Q776 202 828 138M747 186C812 235 885 161 853 141Q828 127 831 163','red',2)}
        <circle class="pulse" cx="747" cy="186" r="10"/>
        ${line('M753 205L784 250','red',2)}${label(650,281,'偏转过大 · 分离风险','red')}
        ${line('M504 283L464 350H161','green',2)}
        ${label(161,387,'气流穿过缝隙，补充下表面近壁流动的动量','green')}`;
      break;
    case 3:
      art = `${label(31,44,'俯视 / 前翼外洗','blue')}
        ${panel('M150 191L362 179L631 140L868 150V290L631 300L362 261L150 249Z')}
        ${panel('M568 164L865 180V260L568 276L645 220Z','green')}
        ${line('M331 103L497 184L409 112M331 337L497 256L409 328','ink',5)}
        ${[61,303].map(y=>`<g transform="translate(306 ${y})">${band(0,0,145,76,'ink')}
          ${[14,38,62].map(t=>line(`M10 ${t}H135`,'muted',4)).join('')}</g>`).join('')}
        ${[0,1,2].map(i=>panel(`M${88+36*i} 91l26 -9v276l-26 -9Q${110+36*i} 220 ${88+36*i} 91Z`)).join('')}
        ${line('M74 96L208 60M74 344L208 380','green',9)}
        ${[0,1].map(i=>`<g transform="${i?'translate(0 440) scale(1 -1)':''}">
          ${flow('M33 158Q158 171 230 83C275 21 368 25 479 35S654 85 785 51')}
          ${flow('M33 188Q172 193 254 147Q275 139 285 151T271 164Q239 163 283 111Q295 65 320 48')}
          ${line('M464 86C559 28 579 149 666 83S819 114 877 67M464 110Q525 78 573 109T692 101T878 104','muted',2)}
          ${line('M212 205Q401 146 534 176L819 200','blue',3)}</g>`).join('')}
        ${label(325,106,'前轮')}${label(325,348,'前轮')}
        ${label(614,142,'轮后低总压区')}${label(590,227,'底板入口 · 洁净区','green')}
        ${label(33,408,'外倾端板','green')}${label(610,408,'外洗 · 绕开前轮','red')}`;
      break;
    case 4:
      art = `${label(36,46,'上路 / 侧箱散热','blue')}
        ${panel('M80 119L290 75L547 91L796 49V95L562 181H292L80 167Z')}
        ${panel('M353 80L407 83L456 181H402Z','green')}
        ${Array.from({length:7},(_,i)=>line(`M${358+i*7} 85l45 91`,'green',2)).join('')}
        ${[116,144].map((y,i)=>flow(`M33 ${y+14}L273 ${y}H534Q609 ${y} 833 ${60+i*24}`)).join('')}
        ${label(355,56,'散热器芯体','green')}${label(89,202,'进风口')}${label(730,144,'热风出口')}
        <defs><linearGradient id="pressure"><stop stop-color="var(--blue)" stop-opacity=".26"/><stop offset="1" stop-color="var(--green)" stop-opacity=".04"/></linearGradient></defs>
        <path fill="url(#pressure)" d="M75 265Q199 325 331 325H480Q643 318 852 234V365H75Z"/>
        ${line('M75 265Q199 325 331 325H480Q643 318 852 234','ink',6)}
        ${line('M40 365H880','muted',4)}
        ${[0,1,2].map(i=>flow(`M36 ${293+27*i}Q200 ${334+10*i} 331 ${334+10*i}H480Q635 ${334+10*i} 868 ${261+43*i}`)).join('')}
        ${label(35,247,'下路 / 底板','blue')}${label(288,260,'喉道 · 低压','blue')}
        ${[335,391,447].map(x=>flow(`M${x} 275v39`)).join('')}
        ${label(597,232,'扩散段 · 压力恢复','green')}
        ${label(201,408,'收缩加速 →')}${label(520,408,'扩压减速 →','green')}`;
      break;
    case 5: {
      const front = [50,65,35][subMode];
      const x = 810 - 700*front/100;
      const vector = (cx,base,load) => `${line(`M${cx} ${base-load*2}V${base-14}`,'blue',9)}
        <path fill="var(--blue)" d="M${cx-16} ${base-24}h32l-16 26Z"/>`;
      art = `<g transform="translate(0 60) scale(1 .85)">${car}</g>
        ${vector(110,303,front)}${vector(810,141,100-front)}
        ${label(39,153,`前翼 ${front}%`,'blue')}${label(628,47,`尾翼 ${100-front}%`,'blue')}
        ${line('M460 154V362','green',3)}<circle cx="460" cy="286" r="15" fill="var(--bg)" stroke="var(--green)" stroke-width="4"/>
        ${line('M442 286H478M460 268V304','green')}
        ${label(481,305,'CoG · 质心','green')}
        <g class="cop-marker" data-x="${x}">${flow(`M${x} 107V255`)}
          <circle cx="${x}" cy="266" r="8" fill="var(--red)"/>
          ${label(x-60,91,'CoP · 合力','red')}</g>
        ${label(38,48,'两翼载荷占比 / 示意')}
        ${label(382,406,['中性平衡','偏前易过转','偏后易推头'][subMode],subMode?'red':'green')}`;
      break;
    }
    case 6:
      art = `${label(36,51,'06 / 以赛道数据检验设计假设','blue')}
        ${[35,350,665].map((x,i)=>band(x,86,220,204,['blue','blue','green'][i])).join('')}
        ${Array.from({length:7},(_,i)=>line(`M99 ${115+i*14}h93M${99+i*15.5} 115v84`,'blue',1.5)).join('')}
        ${panel('M74 172Q72 125 220 149Q167 155 85 182Z','green')}
        ${[0,1,2].map(i=>panel(`M387 ${133+i*31}q15 -24 ${133+i*7} -12l-123 23Z`)).join('')}
        ${line('M702 128Q745 103 848 126M702 159Q745 134 848 157M702 190Q745 165 848 188','green',4)}
        ${[128,159,190].map(y=>`<circle cx="702" cy="${y}" r="6" fill="var(--green)"/>`).join('')}
        ${flow('M268 185H336')}${flow('M583 185H651')}
        ${label(68,252,'网格 / y+ 复核')}${label(367,252,'多队方案对照评审')}${label(674,252,'毛线贴片 / 滑行标定')}
        ${flow('M774 304C770 409 559 373 328 373')}
        ${label(54,380,'01 · 规则盒与目标复核','green')}`;
  }
  return workflowSheet(s,subMode,art);
}

function renderSuspensionWorkflowSvg(index, subMode = 0) {
  const s = seriesWorkflows.suspension.stages[index];
  const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
  const line = (d,c='blue',w=3,attrs='') =>
    `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}" ${attrs}/>`;
  const dash = d => line(d,'red',2,'stroke-dasharray="8 7"');
  const arrow = d => line(d,'red',4,'marker-end="url(#tip)"');
  const flow = d => `<path class="flow" d="${d}"/>`;
  const dot = (x,y,c='green',r=7) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${c})"/>`;
  const box = (x,y,w,h,c='blue') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9"
    fill="var(--${c})" fill-opacity=".09" stroke="var(--${c})" stroke-width="3"/>`;
  let art;
  if (index === 0) {
    art = `${label(56,44,'联合滑移 · 摩擦圆','blue')}${label(508,44,'同一胎压与温度 · 峰值 μ','blue')}
      ${line('M55 219H395M225 68V370','muted',2)}
      <circle cx="225" cy="219" r="134" stroke="var(--red)" stroke-width="3" stroke-dasharray="9 7" fill="none"/>
      <g class="tire-force">${arrow('M225 219L310 134')}</g>${dot(225,219)}
      ${label(374,249,'Fy')}${label(238,83,'Fx')}${label(60,406,'纵向用力越多，侧向余量越小','red')}
      ${line('M510 85V337H872','muted',2)}${line('M532 117Q668 139 841 232','blue',5)}
      ${[0,.5,1].map(t=>dot(532+272*t+37*t*t,117+44*t+71*t*t)).join('')}
      ${label(528,94,'μ')}${label(751,369,'垂向载荷 Fz')}
      ${label(505,406,'载荷越不均，双胎总抓地力越低','green')}`;
  } else if (index === 1) {
    art = `${label(46,45,'前视 · 左侧为内轮','blue')}${label(608,45,'横向惯性力 →','red')}
      ${box(305,85,310,134)}${box(182,155,70,130,'ink')}${box(668,155,70,130,'ink')}
      ${line('M252 185L305 153M252 236L305 210M615 153L668 185M615 210L668 236','blue',6)}
      ${dash('M460 75V285M355 137H460M355 246H460')}${line('M365 137V246M356 137H374M356 246H374','green')}
      <g class="lateral-force">${arrow('M460 137H800')}</g>
      ${dot(460,137,'red')}${dot(460,246)}${label(425,118,'CoG')}${label(482,256,'RC','green')}
      ${label(380,195,'h_CG − h_RC')}${line('M90 286H830M90 391H830','muted',2)}
      <g class="inner-load">${box(163,351,108,40,'green')}</g>
      <g class="outer-load">${box(649,301,108,90,'red')}</g>
      ${dash('M125 326H795')}${label(335,319,'静载基准')}${label(288,378,'内轮 −ΔFz','green')}${label(514,378,'外轮 +ΔFz','red')}`;
  } else if (index === 2) {
    // Fixed link lengths. Intersect circles about the upper pivot and lower ball joint.
    const jump = [0,40,50][subMode], roll = [0,0,4][subMode];
    const lx = 460 + Math.sqrt(264**2-jump**2), ly = 285-jump;
    const dx = lx-520, dy = ly-205, d = Math.hypot(dx,dy);
    const a = (200**2+55**2-135**2-4**2+d*d)/(2*d);
    const b = Math.sqrt(200**2+55**2-a*a);
    const ux = 520+(a*dx+b*dy)/d, uy = 205+(a*dy-b*dx)/d;
    const top = (uy-205)/(ux-520), bottom = (ly-285)/(lx-460);
    const ix = (80+520*top-460*bottom)/(top-bottom), iy = 285+bottom*(ix-460);
    const camber = Math.atan2(ux-lx,ly-uy)*180/Math.PI;
    const rad = roll*Math.PI/180;
    const x = 460+(ix-460)*Math.cos(rad)-(iy-285)*Math.sin(rad);
    const y = 285+(ix-460)*Math.sin(rad)+(iy-285)*Math.cos(rad);
    art = `${label(40,44,s.subModes[subMode].label,'blue')}
      ${label(330,44,'路面外倾 γ = '+(camber+roll).toFixed(1)+'°','red')}
      ${label(597,44,'车身侧倾 '+roll+'°')}
      <g transform="rotate(${roll} 460 285)">
        ${line('M460 285L520 205V109M434 285H460','muted',9)}
        ${dash(`M520 205L${ix} ${iy}L460 285`)}
        ${line(`M520 205L${ux} ${uy}M460 285L${lx} ${ly}`,'blue',9)}
        <g transform="translate(${lx} ${ly}) rotate(${camber})">
          ${box(34,-194,76,252,'ink')}${line('M0 -135V0M0 -68H73','green',10)}
          ${line('M72 -180V44','blue',3)}
        </g>
        ${dot(520,205)}${dot(460,285)}${dot(ux,uy)}${dot(lx,ly)}
      </g>
      <circle class="pulse" cx="${x}" cy="${y}" r="12"/>${dot(x,y,'red')}
      ${label(44,398,`瞬心 IC  (${x.toFixed(1)}, ${y.toFixed(1)})`,'red')}
      ${label(555,101,'上 A 臂','blue')}${label(549,323,'下 A 臂','blue')}
      ${label(655,202,'立柱','green')}${label(485,398,'虚线为摆臂延长线 · 图纸坐标')}`;
  } else if (index === 3) {
    art = `${label(38,45,'俯视 · 低速纯滚动','blue')}${label(518,45,'侧视 · 车头朝右 →','blue')}
      ${line('M245 146H409V333H245ZM245 146L275 208H379L409 146','blue',4)}
      ${dash('M409 146L55 333H456M245 146L55 333')}
      ${[[245,146,-44.54],[409,146,-27.84],[245,333,0],[409,333,0]].map(([x,y,r])=>
        `<g transform="translate(${x} ${y}) rotate(${r})">${box(-14,-39,28,78,'ink')}</g>`).join('')}
      ${dot(55,333)}${label(34,236,'转弯中心','green')}${label(143,101,'内轮')}${label(363,91,'外轮')}
      ${label(100,403,'内轮转角 ＞ 外轮转角','red')}
      <circle cx="686" cy="226" r="107" fill="none" stroke="var(--ink)" stroke-width="9"/>
      ${line('M520 338H882M686 226V338','muted',2)}${dash('M686 79V226')}
      ${line('M624 78L733 338','blue',5)}${dot(686,226)}${dot(733,338,'red')}
      ${line('M663 171Q675 166 686 166','green')}${label(705,110,'主销后倾角','green')}
      ${flow('M614 246Q664 305 749 257')}${label(494,284,'回正力矩','red')}
      ${line('M686 345V371M733 345V371M686 361H733','green')}
      ${label(632,403,'机械拖距','green')}`;
  } else if (index === 4) {
    art = `${label(40,46,'轮跳输入 → 摇臂 → 弹簧压缩','blue')}
      <g class="push-link">${box(58,251,73,131,'ink')}${line('M96 330L264 170','blue',9)}${dot(96,330)}</g>
      ${flow('M37 343V239')}${label(143,328,'推杆')}${label(149,367,'轮跳 Δz','red')}
      <g class="rocker-link">${line('M264 170L350 120L330 200Z','blue',8)}${dot(264,170)}${dot(350,120)}</g>
      ${dot(330,200,'green',11)}${label(283,248,'摇臂支点','green')}
      <g class="spring-link">${line('M350 120H534','muted',8)}
      ${line('M362 120L372 93L387 147L402 93L417 147L432 93L447 147L462 93L477 147L492 93L506 120','red',4)}</g>
      ${line('M534 84V156','ink',7)}${arrow('M391 178H480')}${label(380,211,'压缩 Δs','red')}
      ${box(570,64,310,162)}${label(608,110,'MR = Δs / Δz')}
      ${label(608,166,'K_w = K_s × MR²','blue')}${label(608,202,'局部线性近似')}
      ${label(420,290,'目标偏频 · 相同簧上质量','green')}
      ${['blue','green','red'].map((c,i)=>box(420+155*i,315,142,21,c)+label(465+155*i,374,['偏软','常用','偏硬'][i],c)).join('')}`;
  } else {
    art = `${box(34,52,239,219)}${box(337,52,246,219,'green')}${box(647,52,239,219)}
      ${label(54,91,'K&amp;C 运动学复核','blue')}${line('M67 123V229H245','muted',2)}
      ${line('M79 141Q144 151 229 215','blue',4)}${dash('M79 151L229 199')}
      ${label(90,253,'轮跳 / 外倾')}${flow('M283 158H325')}${flow('M593 158H635')}
      ${label(365,91,'胎面温度 · 示意','green')}
      ${['内','中','外'].map((t,i)=>box(368+69*i,124+i*15,45,85-i*15,['red','green','blue'][i])+label(380+69*i,248,t)).join('')}
      ${label(677,91,'单变量微调','blue')}
      ${['阻尼','胎压'].map((t,i)=>`<g transform="translate(0 ${i*60})">${label(669,152,t)}${line('M737 145H860')}${dot(774+i*51,145,'red',10)}</g>`).join('')}
      ${flow('M767 284C767 393 154 393 154 286')}${label(298,407,'01 · 轮胎目标与外倾复核','red')}`;
  }
  return workflowSheet(s,subMode,art);
}

function renderEvWorkflowSvg(index, subMode = 0) {
  const s = seriesWorkflows.ev.stages[index];
  const text = (x,y,t,c='ink') => `<text text-anchor="middle" x="${x}" y="${y}" style="fill:var(--${c})">${t}</text>`;
  const line = (d,c='blue',attrs='') => `<path d="${d}" fill="none" stroke-width="3" stroke="var(--${c})" ${attrs}/>`;
  const box = (x,y,w,h,c='blue') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"
    fill="var(--${c})" fill-opacity=".07" stroke="var(--${c})" stroke-width="2"/>`;
  const dot = (x,y,c,r=6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--${c})"/>`;
  const flow = (d,c='blue') => line(d,c,`class="flow" style="stroke:var(--${c});marker-end:none"`);
  const arrow = (x,y,w,c='blue') => flow(`M${x} ${y}h${w}`,c)+line(`M${x+w-10} ${y-8}l10 8-10 8`,c);
  const dash = 'stroke-dasharray="7 7"';
  let art;
  if (index === 0) {
    art = box(32,28,416,94,'green') + dot(68,75,'green',14) +
      text(262,66,'TSAL 绿常亮 · 低压已开启','green') + text(262,101,'AIR 与预充均开，箱侧电压低') +
      box(472,28,416,94,'red') + `<circle class="ev-flash" cx="510" cy="75" r="14" fill="var(--red)"/>` +
      text(702,66,'TSAL 红闪烁 · 低压已开启','red') + text(702,101,'任一母线电容电压超限') +
      box(32,154,390,248,'red') + box(498,154,390,248) +
      line('M454 151V407M466 151V407','ink',dash) + text(460,258,'隔')+text(460,290,'离') +
      text(227,194,'TS 高压域','red') + text(693,194,'LV 低压域','blue') +
      box(54,220,154,60,'red') + text(131,257,'TS 电池箱') + arrow(212,250,44,'red') +
      box(262,220,136,60,'red') + text(330,257,'HVD','red') +
      line('M330 280V302H131V318','red') + text(227,343,'逆变器  →  电机') +
      text(227,381,'母线放电 · 主动 / 被动','red') +
      ['LV 电池','GLVMS','VCU'].map((t,i)=>box(518+i*124,239,102,64)+text(569+i*124,278,t)).join('') +
      flow('M620 271H642M744 271H766') + text(693,363,'控制信号跨域需隔离','blue');
  } else if (index === 1) {
    const fault = [-1,1,4][subMode], state = subMode ? 'red' : 'green';
    const xs = [94,246,390,514,674];
    const gap = xs[fault];
    const downstream = 'H802q5-34 15 0t15 0t15 0t15 0H884V272H38V229';
    const chain = 'M38 218V185' + downstream;
    art = text(460,54,'SDC  ·  低压串联链路','blue') +
      (subMode ? line(`M38 218V185H${gap-26}`)+line(`M${gap+26} 185`+downstream,'muted',dash)
        : line(chain,'green') + `<g class="ev-current">${flow(chain,'green')}</g>`) +
      xs.map((x,i)=>{
        const c = fault===i ? 'red' : !subMode ? 'green' : i>fault ? 'muted' : 'blue';
        return text(x,104,['GLVMS','急停 / 过行程','互锁','惯性开关','锁存继电器'][i]) +
          (fault===i ? `<circle class="pulse" cx="${x}" cy="185" r="42"/>` + line(`M${x-26} 185l45-34`,c) : '') +
          dot(x-26,185,c,7)+dot(x+26,185,c,7);
      }).join('') + text(246,249,'E-Stop / BOTS',fault===1?'red':'ink') +
      text(674,249,'IMD / BMS / BSPD',fault===4?'red':'ink') +
      text(832,104,'AIR 线圈') +
      text(832,232,subMode?'失电':'得电',state) +
      line('M26 218H50M32 229H44','blue') + text(90,232,'LV','blue') +
      box(112,304,696,104,state) + dot(172,356,state,12) +
      text(475,345,subMode?'AIR 释放 · 高压切断':'AIR 吸合 · 高压就绪',state) +
      text(475,383,['已完成预充 · 全链导通','整链电流为零 · 母线仍可能带电','需人工排查复位，禁止自动重合'][subMode]);
  } else if (index === 2) {
    const curve = Array.from({length:81},(_,i)=>`${i?'L':'M'}${90+i*5} ${382-140*(1-Math.exp(-i/20))}`).join('');
    art = text(112,101,'TS 电池箱','red') + line('M111 73V48H309M361 48H796V95M796 111V166H361M309 166H111V121','red') +
      line('M212 48V107H309M361 107H447l10-12 18 24 18-24 18 24 10-12H640V48','blue') +
      text(335,87,'预充继电器','blue') + text(490,81,'限流电阻') +
      line('M309 166H361','green') +
      line('M309 48H361','green','class="ev-main"') +
      line('M309 107l46.33 23.61','blue','class="ev-bypass"') +
      [48,107,166].map(y=>dot(309,y,'blue')+dot(361,y,'blue')).join('') +
      text(253,36,'AIR+') + text(335,151,'AIR−') + line('M765 95H827M765 111H827','red') +
      text(689,147,'逆变器母线电容') + line('M90 216V382H505','ink') +
      text(193,222,'母线 / 包电压') + text(53,264,'90%','green') +
      line('M90 256H490M320 256V382','green',dash) +
      line(curve,'blue','class="ev-curve"') + dot(320,256,'green',8) +
      text(320,412,'2.3 RC') + text(477,412,'时间') +
      box(540,210,348,195) + text(714,246,'≥90% 后切换 · 绿条为闭合','green') +
      line('M782 256V394','green',dash) +
      ['AIR−','Precharge','AIR+'].map((t,i)=>text(612,287+i*46,t) +
        line(`M682 ${280+i*46}H858`,'muted') +
        line(['M682 280H858','M682 326H798','M782 372H858'][i],'green','style="stroke-width:10"')).join('');
  } else if (index === 3) {
    art = box(36,36,526,362,'red') + text(299,76,'TS 电池箱 · 串联模组','red') +
      line('M66 150H530','red') + Array.from({length:6},(_,i)=>{
        const x=98+80*i;
        return box(x-29,108,58,84,'red')+text(x,139,`C${i+1}`)+dot(x,175,'blue',4)+
          flow(`M${x} 192V253`)+dot(x,253,'blue',4);
      }).join('') + box(66,253,466,65) + text(299,294,'BMS 从板 · 单体电压 / 温度采样','blue') +
      text(299,366,'通道编号与电芯位置一一对应') + arrow(533,285,82) +
      box(620,245,260,132) + text(750,284,'BMS 主板','blue') + text(750,322,'极值判断 · 均衡控制') +
      text(750,356,'异常 → 断开 SDC','red') +
      line('M530 150H638M577 150V165l-9 6 18 12-18 12 9 6V216H758V166','red') +
      box(638,52,242,114) + text(759,94,'IMD 绝缘监测','blue') + text(759,133,'TS 对车架电阻') +
      line('M758 216v7m-19 0h38m-31 7h24m-17 7h10','ink');
  } else if (index === 4) {
    art = text(460,53,'踏板行程一致性 · 软件限扭','blue') +
      ['APPS 1','APPS 2','急刹信号','大功率信号'].map((t,i)=>{
        const y=[82,152,270,340][i];
        return box(42,y,166,50)+text(125,y+33,t)+arrow(211,y+25,66);
      }).join('') + box(282,82,300,120) + text(432,120,'标定为同一行程尺度') +
      text(432,160,'偏差 >10% 且持续超限','red') + arrow(586,141,64) +
      box(656,82,222,120) + text(767,122,'VCU 扭矩限制','blue') + text(767,165,'请求归零','red') +
      text(460,244,'制动与驱动冲突 · 独立硬件保护','red') +
      box(282,270,300,120,'red') + text(432,314,'BSPD 独立判断','red') +
      text(432,357,'两条件同时持续成立') + arrow(586,330,64,'red') +
      box(656,270,222,120,'red') + text(767,315,'断开 SDC','red') + text(767,357,'AIR 释放');
  } else {
    art = ['CAN 总线帧','DBC 解码遥测','淋雨绝缘复测'].map((t,i)=>{
      const x=156+i*304;
      return box(x-122,44,244,116,i===2?'green':'blue')+text(x,89,t,i===2?'green':'blue')+
        text(x,132,['ID · 数据 · 时间戳','字节序 · 比例 · 单位','复核前后绝缘记录'][i]);
    }).join('') + arrow(282,102,52)+arrow(586,102,52) +
      line('M230 211L460 323L690 211','blue') + dot(460,323,'blue') +
      text(218,199,'需求分解') + text(702,199,'整车验证','green') +
      text(460,254,'V 型开发') + text(460,297,'实现与单测','blue') +
      flow('M844 162Q893 377 617 377','green') + line('M630 366l-14 11 14 11','green') +
      box(254,350,350,54,'green') + text(429,385,'01 · 高低压架构与规则复核','green') +
      line('M254 377Q87 377 87 178M76 191l11-14 11 14','green');
  }
  return workflowSheet(s,subMode,art);
}

function fabricationMarks() {
  const label = (x,y,t,c='ink') => `<text x="${x}" y="${y}" text-anchor="middle" style="fill:var(--${c})">${t}</text>`;
  const path = (d,c='blue',w=3) => `<path d="${d}" fill="none" stroke="var(--${c})" stroke-width="${w}"/>`;
  const flow = d => `<path d="${d}" class="flow"/>`;
  const box = (x,y,w,h,c='blue',r=8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke="var(--${c})" stroke-width="3" fill="var(--${c})" fill-opacity=".1"/>`;
  const ring = (x,y,r,c='blue',w=3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--${c})" stroke-width="${w}"/>`;
  const strip = (t,c='green') => box(40,351,840,60,c)+label(460,389,t,c);
  return {label,path,flow,box,ring,strip};
}

function renderBrakingDriveSvg(index, subMode = 0) {
  const s = seriesWorkflows.braking.stages[index];
  const {label,path,flow,box,ring,strip} = fabricationMarks();
  let art;
  if (index === 0) {
    art = label(222,49,'急刹 · 载荷向前轴转移','blue') +
      path('M40 290H428M44 244L60 222L182 194L241 190L265 144H286L321 198L386 207V246H44Z') +
      path('M352 205V173H407V187H352M45 251H96M213 189L228 171L241 190','blue',5) +
      [116,348].map(x=>ring(x,249,36,'ink',9)+ring(x,249,16)).join('') +
      flow('M332 110H129') + flow('M116 281V145') + flow('M348 281V218') +
      label(116,325,'前轴 ↑','green') + label(348,325,'后轴 ↓') +
      path('M492 74V306H881','ink') + label(539,47,'后制动力') + label(823,337,'前制动力') +
      path('M492 306Q619 104 869 113','blue',5) + path('M492 306L867 144','green',4) +
      label(774,93,'理想 I 曲线','blue') + label(798,218,'实际分配线','green') +
      label(609,116,'后轮先抱死甩尾区','red') + label(736,281,'前轮先抱死稳定区','green') +
      strip('前轮先锁时仍会失去转向能力 · 车检还需确认四轮均能抱死');
  } else if (index === 1) {
    const front = [70,60,50][subMode];
    const pivot = 230 + 4.6*(100-front);
    art = label(139,57,'平衡杆 · 俯视','blue') + label(731,57,'等径主缸 · 相对管压') +
      label(pivot,47,'踏板力 F_p','red') + flow(`M${pivot} 62V118`) +
      path('M230 128H690','blue',13) + ring(pivot,128,13,'red',7) +
      label(pivot,181,'支点','red') +
      [front,100-front].map((p,i)=>{
        const x = i ? 690 : 230;
        return path(`M${x} 138V217`,'ink',7) + box(x-98,205,196,52) +
          label(x,239,i?'后主缸 · P_r':'前主缸 · P_f','blue') +
          flow(`M${x} 259V288`) + box(x-163,292,326,37,'ink') +
          `<rect x="${x-160}" y="295" width="${3.2*p}" height="31" rx="5" fill="var(--blue)" opacity=".65"/>` +
          label(x+122,318,p+'%');
      }).join('') + strip(['前轴先抱死 · 方向可控（直线姿态，转向受限）','四轮接近同步临界','后轴先抱死 · 易甩尾失稳'][subMode],subMode===2?'red':'green');
  } else if (index === 2) {
    art = label(223,47,'对置活塞 · 制动盘剖面','blue') +
      box(208,84,30,225,'red',2) + path('M84 211V68H362V211','blue',12) +
      box(82,137,91,70) + box(274,137,91,70) + box(177,116,20,112,'ink') + box(249,116,20,112,'ink') +
      flow('M101 172H172') + flow('M346 172H275') +
      [0,1,2].map(i=>path(`M${183-i*23} 245q-28 31 0 62M${263+i*23} 245q28 31 0 62`,'red')).join('') +
      label(222,337,'热扩散 · ΔT = Q / (mc)','red') + label(676,47,'踏板盒 · 固定点反力','blue') +
      box(493,270,373,25) + path('M560 267L644 92M610 171H768M766 132V267','blue',10) +
      box(634,75,66,32) + box(681,146,81,50) + ring(560,264,13,'green',6) +
      flow('M506 92H625') + [525,825].map(x=>ring(x,282,7,'green')+flow(`M${x} 337V298`)).join('') +
      label(674,331,'底板反力锚点','green') + strip('脚感发软或有绵感时，检查底板挠度、油路排气和软管膨胀');
  } else if (index === 3) {
    art = label(159,47,'立柱 Upright','blue') + label(437,47,'背靠背角接触轴承') + label(764,47,'轮毂 Hub','blue') +
      path('M158 61L286 105M763 60L641 109') +
      box(269,98,278,47) + box(269,269,278,47) + box(71,191,565,32,'ink') +
      path('M297 180H615V96H642V316H615V235H297','blue',10) +
      [342,474].map((x,i)=>[158,256].map(y=>ring(x,y,18,'green',5)+
        path(`M${x-30} ${y+(i?1:-1)*(y<200?30:-30)}L${x+30} ${y-(i?1:-1)*(y<200?30:-30)}`,'green',2)).join('')).join('') +
      box(568,71,16,103,'red',2) + box(568,241,16,97,'red',2) +
      label(134,170,'半轴')+label(173,305,'制动盘','red')+path('M224 299L252 331H565','red',2) +
      flow('M851 206H656') + label(763,181,'过弯轴向力 F_a','red') +
      flow('M695 330V239') + label(796,313,'径向载荷 F_r','red') +
      flow('M231 237A75 75 0 0 1 264 137') + label(134,102,'偏置力矩','red') +
      strip('装配复核 · 定位肩 → 套圈配合 → 预紧与端跳');
  } else if (index === 4) {
    art = label(155,50,'内轮 · 短弧') + label(765,50,'外轮 · 长弧') + label(460,50,'摩擦片式 LSD','blue') +
      flow('M82 273Q43 185 128 103') + flow('M840 312Q914 155 759 79') +
      path('M160 203H760','blue',13) + box(307,112,306,182) +
      [161,759].map(x=>box(x-37,130,74,146,'ink',20)+
        [152,178,228,254].map(y=>path(`M${x-24} ${y}h48`,'ink',4)).join('')).join('') +
      [361,530].map(x=>[0,1,2,3].map(i=>box(x+i*12,141,7,124,i%2?'green':'blue',2)).join('')).join('') +
      path('M410 204l10 -27 16 54 16 -54 16 54 16 -54 16 54 16 -54 11 27','ink') +
      flow('M288 162H351')+flow('M632 162H578')+label(460,327,'预载弹簧与摩擦片组','green') +
      box(35,353,414,57,'red') + label(242,390,'低预载 · 出弯内轮易滑转','red') +
      box(471,353,414,57) + label(678,390,'高预载 · 直线及入弯锁止趋势','blue');
  } else {
    art = label(258,48,'直线急刹 · 对齐四路轮速','blue') + box(40,80,441,177) +
      path('M54 168H459','ink',2) + box(293,124,144,89) +
      [286,414].map(x=>[105,206].map(y=>box(x,y,38,25,'ink')+path(`M${x-101} ${y+12}h95`,'red',6)).join('')).join('') +
      flow('M75 168H237') + label(261,297,'同步或前轴先锁 → 确认四轮抱死','green') +
      label(693,48,'踏板自由行程与脚感','blue') + box(538,81,339,176) +
      path('M576 231H837M616 224L679 114','blue',9) + ring(616,223,10,'green',6) +
      path('M616 224L736 114','green',4) + flow('M688 100Q721 92 750 108') +
      label(789,184,'接触点','green') + label(705,297,'复测行程、回位与刚度') +
      flow('M844 320Q844 386 760 386H589') + box(80,355,500,59,'green') +
      label(330,393,'01 · 制动分配与目标复核','green');
  }
  return workflowSheet(s,subMode,art);
}

function renderMachiningWorkflowSvg(index, subMode = 0) {
  const s = seriesWorkflows.machining.stages[index];
  const {label,path,flow,box,ring,strip} = fabricationMarks();
  let art;
  if (index === 0) {
    art = label(167,66,'立柱 · 摇臂 · 支架','blue') +
      box(54,105,226,205) + path('M94 154L218 131L250 261L139 285Z') +
      ring(165,207,43) + ring(119,172,10) + ring(220,245,10) +
      label(167,362,'毛坯形状与余量') + flow('M286 210H350') + path('M353 41V395');
    ['车削｜回转轴肩','铣钻｜立柱型腔与孔系','激光｜薄板轮廓','水刀｜厚板冷切割','线切割｜导电材料窄缝','折弯｜板件成角','切管｜桁架下料'].forEach((t,i)=>{
      const y=41+i*59;
      art += flow(`M355 ${y}H441`) + box(454,y-22,410,44,i<2?'blue':'green') + label(659,y+7,t);
    });
  } else if (index === 1) {
    art = label(225,43,'× 尖内角 · 过深盲槽','red') + label(690,43,'✓ 圆角 · 倒角让位','green') +
      path('M38 130H177V293H273V130H409V320H38Z','red',4) +
      path('M504 130H584L600 146V190Q600 242 652 242H728Q780 242 780 190V146L796 130H878V320H504Z','green',4) +
      box(150,76,150,100,'red') + box(205,176,40,93) + box(616,66,148,50) + box(661,116,58,123) +
      ring(176,150,27,'red') + ring(274,150,27,'red') + flow('M112 182V267') + flow('M690 135V216') +
      label(225,116,'刀柄干涉','red') + label(690,289,'合理悬伸 · R ≥ 腔深/3','green') +
      strip('初筛建议 · 孔深 ≤ 4D，薄壁留支撑，复查刀柄扫掠范围');
  } else if (index === 2) {
    const [shaft,lo,hi,part] = [['g6',-20,-7,'踏板滑动导向轴'],['k6',2,15,'摇臂定位销'],['p6',22,35,'支架压入衬套']][subMode];
    const signed = n => n>0 ? '+'+n : String(n);
    const y = n => 230-5*n;
    art = label(280,33,'ISO 286 · Ø25 mm · 偏差 / μm') +
      path('M88 48V335M88 230H535','ink',2) +
      [-20,0,20,35].map(n=>label(48,y(n)+7,signed(n))+path(`M80 ${y(n)}h16`,'ink')).join('') +
      box(128,y(21),166,105,'blue',2) + label(211,168,'基准孔 H7','blue') + label(211,201,'0 … +21') +
      `<g class="mach-shaft" style="--shift:${hi*5}px" transform="translate(0 ${y(hi)})">` +
      box(336,0,176,65,'red',2) + label(424,22,'轴 '+shaft,'red') + label(424,55,signed(lo)+' … '+signed(hi)) + '</g>' +
      box(566,74,318,213,'green') + label(725,118,s.subModes[subMode].label,'green') +
      label(725,171,'孔 − 轴 / μm') + label(725,211,signed(-hi)+' … '+signed(21-lo),'green') +
      label(725,259,'示例 · '+part) + strip(['始终有间隙 · 最小 7 μm','可能松也可能紧 · 逐件复核','始终过盈 · 压入前校核环向应力'][subMode]);
  } else if (index === 3) {
    art = label(120,48,'材料状态') + label(371,48,'屈服强度 / MPa') + label(648,48,'可焊性') + label(811,48,'零件');
    [['6061-T6',200,400,'较好','支架'],['7075-T6',400,600,'慎用熔焊','立柱'],['4130 铬钼钢',460,460,'工艺评定','车架管']].forEach(([name,l,h,w,part],i)=>{
      const y=123+i*87;
      art += label(120,y+7,name,'blue') + path(`M216 ${y}h310`,'ink',1) +
        box(216+l/2,y-13,Math.max(5,(h-l)/2),26,'blue',1) +
        label(370,y-25,l===h?'460 样本':l+' – '+h) + label(648,y+7,w) + label(811,y+7,part,'green');
    });
    art += flow('M216 323H520') + strip('喷砂与阳极氧化前 · 标明配合孔、螺纹和接地面的遮蔽范围');
  } else if (index === 4) {
    art = label(224,46,'3–2–1 · 定位基准','blue') + label(690,46,'对称退焊 · 分段控热','blue') +
      box(66,154,300,154) + path('M66 154L140 98H440L366 154M440 98V252L366 308') +
      [[110,310],[296,262],[322,310],[172,96],[363,96],[402,227]].map(([x,y],i)=>ring(x,y,15,'green',4)+label(x,y+7,i+1)).join('') +
      flow('M105 206H318') + label(179,256,'进刀方向') +
      box(508,102,360,86) + box(508,204,360,86) + path('M508 196H868','red',4) +
      flow('M670 162H542') + flow('M706 162H834') + label(606,136,'①') + label(770,136,'②') +
      label(688,255,'交替施焊 · 脱胎复测') + strip('底面 3 点支承 · 侧面 2 点导向 · 端面 1 点止推');
  } else {
    art = label(460,43,'外协报价 · 材料、装夹、加工、表处和检测分列') +
      box(28,83,260,204) + box(343,83,232,204) + box(630,83,260,204,'green') +
      label(158,122,'首件检验','blue') + label(459,122,'试装复核','blue') + label(760,122,'安全防护','green') +
      path('M77 154V211L96 192V169H240M177 154V210L158 192V169M115 154h125') +
      ring(459,184,41) + ring(459,184,25,'green') + path('M694 158H826L813 201H778L760 180L742 201H707Z','green') +
      label(158,260,'卡尺 / 千分尺 / 三坐标') + label(459,260,'孔位与间隙') + label(760,260,'护目镜与集尘') +
      flow('M293 184H336') + flow('M581 184H624') + flow('M760 294Q760 382 669 382H557') +
      box(64,349,479,65,'green') + label(303,390,'01 · 工艺路线与图纸更新','green');
  }
  return workflowSheet(s,subMode,art);
}

function renderTestingWorkflowSvg(index, subMode = 0) {
  const s = seriesWorkflows.testing.stages[index];
  const {label,path,flow,box,ring,strip} = fabricationMarks();
  let art;
  if (index === 0) {
    art = path('M148 178L365 136H546L710 158V242L546 264H365L148 222Z', 'blue', 5) +
      box(119,107,26,186) + box(718,116,28,168) + box(365,160,128,80,'blue',35) +
      path('M246 110V290M634 110V290M350 167V233M300 181V219') +
      flow('M254 200H450') + flow('M628 200H485');
    for (const x of [246,634]) for (const y of [110,290]) {
      art += box(x-45,y-22,90,44,'blue',12) + ring(x,y,9,'green');
    }
    for (const [x,y,tx,ty,t] of [[246,110,190,53,'轮速'],[350,168,390,53,'转向角'],
      [634,88,680,53,'胎温'],[300,215,381,315,'踏板压力'],[461,200,520,315,'IMU']]) {
      art += ring(x,y,6,'red') + path(`M${x} ${y}L${tx} ${ty+(ty<100?12:-25)}`,'green') + label(tx,ty,t);
    }
    art += strip('车头朝左　｜　统一时间戳，核对零点和信号方向');
  } else if (index === 1) {
    const [track,metric,unit,focus] = [
      ['M295 187a109 109 0 1 0 -218 0a109 109 0 1 0 218 0a109 109 0 1 1 218 0a109 109 0 1 1 -218 0',
        '稳态侧向加速度','|aᵧ| = v² / R','固定半径 R，对照左环与右环的稳定车速'],
      ['M54 280H119C210 280 148 85 241 85S292 287 382 287S431 97 532 97',
        '横摆响应延迟','Δt = t响应 − t转向','用同一触发判据，比较转向输入与横摆响应的时间差'],
      ['M97 271Q26 246 98 136L146 83Q190 42 260 110T392 110C496 22 579 179 495 261Q468 290 410 264L327 225Q286 206 237 260Q185 315 97 271Z',
        '单位里程能耗','e = ΔE / Δs','分段累计能量消耗，结合圈速和温升检查后程衰减']
    ][subMode];
    art = `<g opacity=".18">${path(track,'blue',32)}</g>` + path(track,'blue',7) + flow(track) +
      box(572,57,307,250) + label(725,111,s.subModes[subMode].label,'blue') +
      label(725,182,metric) + label(725,248,unit,'red') + strip(focus);
    if (!subMode) art += label(186,195,'左环') + label(404,195,'右环');
    if (subMode===1) for (const [x,y] of [[130,224],[240,135],[381,238],[489,144]]) {
      art += path(`M${x} ${y-12}l-10 22h20Z`,'red');
    }
    if (subMode===2) art += ring(97,271,15,'green',5) + label(300,181,'重复圈 · 22 km');
  } else if (index === 2) {
    art = label(235,48,'纵向加速度 / g') + label(408,148,'侧向 / g') +
      path('M60 192H450M235 67V327','ink',2) + ring(235,192,120) +
      flow('M146 250Q209 304 283 274T337 166') +
      label(660,53,'分段耗时 − 基准圈（示例）','blue');
    for (const [i,dt] of [0.08,0.35,0.12].entries()) {
      const y=108+i*86, c=i===1?'red':'blue';
      art += label(502,y+7,'S'+(i+1)) + box(544,y-16,dt*625,32,c) + label(826,y+7,'+'+dt.toFixed(2)+' s',c);
    }
    art += strip('蓝圈为参考包络　｜　回查 S2 红色点迹对应的松刹车位置');
  } else if (index === 3) {
    art = label(202,52,'车手 A') + label(460,52,'换车手','red') + label(714,52,'车手 B') +
      box(68,77,348,28) + box(416,77,88,28,'red') + box(504,77,348,28,'green') +
      path('M68 145V293H852M460 108V293','blue',2) + label(186,156,'温升趋势（示意）') +
      flow('M69 276C214 210 311 230 420 179Q466 117 503 150T618 192T850 158') +
      label(78,327,'0 km') + label(460,327,'约 11 km') + label(823,327,'22 km') +
      strip('紧固件点检　｜　出车前核对扭矩记录，收车后检查防松标记');
  } else if (index === 4) {
    art = label(460,53,'车架扭转刚度　/　从设计目标到台架复测','blue');
    ['目标','计算 / 仿真','试制','实测','改进'].forEach((t,i)=>{
      const x=112+i*174, c=i>2?'green':'blue';
      art += ring(x,157,61,c,4) + label(x,164,t,c) +
        label(x,265,['刚度门槛','预测扭角','样件图号','扭矩与扭角','修订杆件'][i]);
      if (i<4) art += flow(`M${x+66} 157h40`);
    });
    art += flow('M808 287V319H112V287') + strip('回到目标　｜　相同约束下复测，记录偏差和版本号');
  } else {
    art = label(246,46,'失效可能性 ↑') + label(271,326,'后果由轻到重 →');
    ['加强监测','优先验证','沿用基线','准备回退'].forEach((t,i)=>{
      const x=58+i%2*186, y=i<2?74:189, c=['blue','red','green','blue'][i];
      art += box(x,y,178,106,c) + label(x+89,y+60,t,c);
    });
    art += flow('M441 184H520') + box(541,74,320,221,'green') +
      label(701,125,'知识留任 · 交接包','green') + label(701,190,'标定文件 + 失效记录') +
      label(701,247,'新人独立复现基准圈') + strip('回流 01　｜　把未解决的风险写成下一季首测问题');
  }
  return workflowSheet(s,subMode,art);
}

function renderPowertrainWorkflowSvg(index, subMode = 0) {
  const s = seriesWorkflows.powertrain.stages[index];
  const {label,path,flow,box,ring,strip} = fabricationMarks();
  const core = x => box(x,85,92,220) + Array.from({length:14},(_,i)=>
    path(`M${x+6} ${96+i*15}h80`,'blue',2)).join('');
  let art;
  if (index === 0) {
    art = label(460,44,'后车架俯视 · 动力总成定位') +
      path('M118 70L276 103H653L803 144V246L653 287H276L118 320ZM118 70L276 287V103L118 320M653 103V287L803 144M653 103L803 246','blue',5) +
      box(326,126,266,138,'blue',26) + box(592,166,104,58) +
      ring(459,195,36) + path('M403 195H515M459 145V245','red') +
      label(459,325,'发动机 / 电机中心','red') + path('M677 166L742 86','green') + label(766,70,'输出轴');
    for (const x of [276,653]) for (const y of [103,287]) {
      art += flow(`M${x<400?350:568} ${y<200?146:244}L${x} ${y}`) + ring(x,y,13,'green',6);
    }
    art += strip('四处悬置 → 车架节点　｜　复测输出轴与链轮基准');
  } else if (index === 1) {
    art = core(735) + label(804,34,'散热水箱') + box(98,93,174,100) + label(185,150,'缸体水套') +
      ring(185,270,43) + label(185,277,'水泵') + box(367,111,124,64) + label(429,150,'节温器') +
      flow('M185 227V194') + flow('M272 143H367') + flow('M491 143H733') +
      flow('M781 159V256') + flow('M735 270H230') +
      path('M429 175V238H222','blue',4) + label(365,221,'冷机旁通','blue') +
      box(542,30,124,58,'green') + label(604,66,'副水箱','green') + path('M666 59H748V85','green') +
      label(493,312,'散热后回泵') + strip('暖机后主循环　｜　水泵 → 缸体 → 节温器 → 水箱 → 水泵');
  } else if (index === 2) {
    const [heat,air,reach,driver] = [[2,2,235,'风扇主导'],[5,3,135,'高热低风速'],[6,6,46,'迎风压差主导']][subMode];
    art = label(460,42,s.subModes[subMode].label+' · '+driver,'blue') +
      path('M59 124L348 85H440L618 116M59 266L348 305H440L618 274','blue',4) +
      core(348) + ring(529,195,72) + ring(529,195,13,'green',5);
    for (let a=0;a<360;a+=60) {
      art += `<g transform="rotate(${a} 529 195)">${path('M529 181Q495 133 534 132Q551 149 534 181Z','blue',4)}</g>`;
    }
    for (let i=0;i<air;i++) {
      const y = 195+(i-(air-1)/2)*23;
      art += flow(`M${reach} ${y}H341`) + flow(`M444 ${y}H${620+air*9}`);
    }
    art += label(157,83,'穿芯气流') + label(395,332,'散热芯') + label(537,332,'风扇') +
      label(779,109,'排热需求','red') + label(779,232,'穿芯风量','green');
    for (let i=0;i<6;i++) {
      art += box(704+i*26,134,17,40,i<heat?'red':'muted',2) + box(704+i*26,254,17,40,i<air?'green':'muted',2);
    }
    art += strip(['检查开扇后的抽风方向与热风回吸','来流偏弱，关注连续绕桩后的水温斜率','核对出口背压与芯体前后压差'][subMode]+'　·　相对示意');
  } else if (index === 3) {
    art = core(437) + path('M67 145H181L437 85M67 245H181L437 305M529 85L752 142H866M529 305L752 248H866','blue',5) +
      label(121,113,'进风口') + label(305,76,'导风罩') + label(483,50,'多孔介质芯体') + label(765,107,'出风负压区') +
      ring(397,113,9,'green') + ring(569,113,9,'green') + label(397,324,'静压 P₁','green') + label(569,324,'静压 P₂','green') +
      strip('用实测 Δp = P₁ − P₂ 与面速度曲线校准阻力');
    for (const d of [-1,0,1]) art += flow(`M63 ${195+32*d}H178L437 ${195+65*d}H529L753 ${195+30*d}H858`);
  } else if (index === 4) {
    art = label(138,53,'节气门') + label(346,53,'固定喉道 · Ø20 mm','red') + label(720,53,'稳压腔') +
      path('M53 85H220L322 122H368L553 85H847V193H553L368 156H322L220 193H53','blue',5) +
      path('M114 98L160 180','green',7) + ring(137,139,8) + flow('M59 139H803') +
      path('M345 75V121M345 158V201','red') + label(143,278,'等长支管') +
      path('M215 232H332Q366 232 396 271M215 310H332Q366 310 396 271M396 271H840','blue',8) +
      flow('M220 232H330Q365 232 396 271H832') + flow('M220 310H330Q365 310 396 271') +
      path('M485 247V226H817V247M485 295V316H817V295','green',5) + label(652,305,'隔热板','green') +
      strip('汽油机尺寸示例　｜　核对当季规则与热态间隙');
  } else {
    art = label(228,47,'耐久水温 / 圈次') + path('M67 82V296H417') +
      path('M67 111H417','red') + label(312,96,'报警阈值','red') +
      path('M74 271C176 265 162 162 266 162S340 156 406 157','green',5) +
      flow('M74 271C176 265 162 162 266 162S340 156 406 157') +
      label(302,213,'趋稳后查余量','green') + label(675,47,'链轮与松边挠度') +
      ring(553,185,45) + ring(774,185,83) + ring(553,185,13) + ring(774,185,22) +
      path('M545 141L760 103A83 83 0 1 1 760 267Q633 273 545 229A45 45 0 0 1 545 141Z','blue',5) +
      flow('M545 141L760 103') + path('M545 229L760 267','green') + flow('M643 207V259') +
      label(647,314,'停机断能后点检') + strip('温升或链线异常 → 回到 01 复核安装与风道空间');
  }
  return workflowSheet(s,subMode,art);
}


const workflowDiagramRenderers = {
  powertrain:renderPowertrainWorkflowSvg,
  testing:renderTestingWorkflowSvg,
  machining:renderMachiningWorkflowSvg,
  braking:renderBrakingDriveSvg,
  ev:renderEvWorkflowSvg,
  frame:renderChassisWorkflowSvg, aero:renderAeroWorkflowSvg, suspension:renderSuspensionWorkflowSvg
};

function couplingPanel(slug) {
  const {name,notes} = systemCouplings.nodes[slug];
  return `<h3>${name} · 接口约束</h3>
    ${notes.map(note=>`<p>${note}</p>`).join('')}
    <a href="#series/${slug}">进入${name}动画工作室 →</a>`;
}

function renderSystemsCouplingMap(activeSlug = 'chassis') {
  const {nodes,links} = systemCouplings;
  const svg = `<svg class="frame-sheet coupling-svg" viewBox="0 0 920 340" role="group"
    aria-label="整车系统耦合，选择节点查看接口约束" text-anchor="middle">
    ${blueprintGrid('coupling-grid',340)}
    ${links.map(([from,to,label,dy=0])=>{
      const a = nodes[from], b = nodes[to];
      return `<g data-couple-link="${from} ${to}">
        <path d="M${a.x} ${a.y+dy}L${b.x} ${b.y+dy}"/>
        <text x="${(a.x+b.x)/2}" y="${(a.y+b.y)/2+dy+6}">${label}</text></g>`;
    }).join('')}
    ${Object.entries(nodes).map(([slug,{x,y,name}])=>`<g transform="translate(${x} ${y})"
      role="button" tabindex="0" data-couple-node="${slug}" aria-pressed="${slug===activeSlug}">
      <rect x="-90" y="-43" width="180" height="86" rx="9"/>
      <text y="-6">${name}</text><text y="28">${seriesWorkflows[slug].videos.length} 条视频</text>
    </g>`).join('')}</svg>`;
  return `<section class="coupling-map">
    <div><h2>整车系统耦合图 <small>选择系统，查看相互影响</small></h2>${scrollableSheet(svg)}</div>
    <div class="coupling-panel" aria-live="polite">${couplingPanel(activeSlug)}</div>
  </section>`;
}
