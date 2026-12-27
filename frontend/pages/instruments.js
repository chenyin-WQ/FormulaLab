// 图纸保留静态几何。交互只移动机构和刻线，数值与位置来自同一组读数。
const instrumentDrawings = (() => {
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const line = (d,c='') => `<path d="${d}" class="${c}"/>`;
  const circle = (x,y,r,c='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const label = (x,y,value,c='') => `<text x="${x}" y="${y}" class="${c}">${value}</text>`;
  const part = (name,html) => `<g class="${name}">${html}</g>`;
  const node = name => $('.instrument-sheet .'+name);
  const move = (name,x,y=0) => node(name).style.transform = `translate(${x}px,${y}px)`;
  const write = (name,value) => node(name).textContent = value;
  const spin = (name,angle) => node(name).style.transform = `rotate(${angle}deg)`;
  const show = (name,on) => node(name).style.opacity = on ? 1 : 0;
  const rad = angle => angle*Math.PI/180;
  const mm = n => n.toFixed(2)+' mm';

  function caliper() {
    const html = line('M112 85H664V136H112Z','steel') +
      repeat(111,i=>line(`M${112+i*4.8} 85v${i%5 ? 10 : 20}`,'fine')) +
      line('M112 45L93 62V85H74V151L96 218H112Z','steel') +
      part('depth',line('M420 111H664V120H420Z','moving')) +
      part('jaw',line('M112 45L131 62V81H198V151H150L128 218H112Z','moving') +
        line('M116 109H193M157 80V67H180V80')+circle(174,130,10,'paper')+
        repeat(16,i=>line(`M${117+i*5} 109v${i%5 ? -9 : -17}`,'fine'))) +
      line('M67 40H87L103 54M66 175H88M757 76V107H664','leader') +
      part('step-leader',line('M198 142V175H510','leader'))+
      label(64,32,'内径爪')+label(65,247,'外径爪')+label(507,202,'台阶面')+label(757,55,'深度尺')+
      line('M38 264H882V399H38Z','paper')+
      label(86,303,'主尺','small')+label(86,377,'游标','small')+
      line('M143 330H866','fine')+
      repeat(51,i=>line(`M${150+14*i} 329v${i%5 ? -16 : -28}`,'fine')+
        (i%5 ? '' : label(150+14*i,292,'0','major-'+i+' small'))) +
      line('M150 299V330','reference')+
      part('vernier',repeat(51,i=>line(`M${150+14*49*i/50} 333v${i%5 ? 15 : 27}`,'fine')+
        (i%5 ? '' : label(150+14*49*i/50,387,i,'small'))))+
      part('match',line('M150 301V360','focus')+line('M142 297L150 306L158 297Z','solid'))+
      label(393,242,'放大读数窗  /  50 格 = 49 mm','small')+
      label(764,242,'','align accent');
    return {html, update(v) {
      const ticks = Math.round(v*50), whole = Math.floor(ticks/50), k = ticks%50;
      move('jaw',v*4.8);
      node('step-leader').style.transformOrigin = '510px 175px';
      node('step-leader').style.transform = `scaleX(${1-v*4.8/312})`;
      move('depth',v*4.8);
      move('vernier',k*14/50);
      move('match',k*14);
      for (let i=0;i<=50;i+=5) write('major-'+i,whole+i);
      write('align',`第 ${k} 格重合`);
      return [mm(v),`主尺 ${whole} + ${k} × 0.02 = ${mm(v)}`];
    }};
  }

  function micrometer() {
    const html = line('M49 98H91V168C91 244 269 244 269 165V98H313V165C313 304 49 304 49 165Z','steel')+
      line('M104 218Q180 256 258 218L270 249Q180 295 92 249Z','grip')+
      line('M90 103H120V131H90Z','steel')+
      part('spindle',line('M120 105H345V129H120Z','moving'))+
      line('M294 85H505V149H294Z','steel')+line('M326 70H355V161H326Z','paper')+
      line('M356 117H505')+repeat(51,i=>line(`M${360+i*2.9} 117v${i%2 ? 17 : -19}`,'fine'))+
      part('drum',line('M360 80L416 65H496V169H416L360 154Z','moving')+
        repeat(9,i=>line(`M${424+i*8} 67V167`,'fine'))+
        line('M496 95H511V139H496Z','steel')+
        part('ratchet',line('M511 85H567V149H511Z','grip')+repeat(6,i=>line(`M${516+i*9} 90V144`,'knurl')))+
        part('drumTicks',repeat(11,i=>line(`M362 ${87+i*6}h${i%5 ? 19 : 36}`,'fine'))))+
      label(139,46,'测砧与测微螺杆')+line('M118 55V98','leader')+
      label(441,46,'固定套筒')+label(765,46,'棘轮测力','accent')+
      label(645,216,'咔哒三声停手 · 约 5–10 N','accent')+
      label(645,254,'','pressure small')+
      line('M37 296H883V402H37Z','paper')+
      label(123,335,'套筒','small')+label(123,378,'半格 ↓','small')+
      line('M208 350H590','reference')+
      repeat(7,i=>line(`M${250+50*i} 350v${i%2 ? 28 : -23}`,'fine'))+
      label(440,322,'','base small')+label(344,394,'下排 0.5','micro')+
      part('edge',line('M450 302H575V398H450Z','moving')+
        repeat(5,i=>line(`M450 ${310+i*20}h${i===2 ? 48 : 24}`,i===2 ? 'focus':'fine')+
          (i%2 ? '' : label(540,317+i*20,'0','ring-'+i+' micro'))))+
      label(788,335,'微分筒 · 50 格','small')+label(788,380,'','division accent');
    return {html, update(v,mode,force) {
      const ticks = Math.round(v*100) - (force ? 2 : 0);
      const whole = Math.floor(ticks/100), half = ticks%100>=50, k = ticks%50, value = ticks/100;
      move('spindle',value*5.8);
      move('drum',value*5.8);
      move('drumTicks',0,(k%5>2 ? k%5-5 : k%5)*6);
      move('edge',ticks%100);
      write('base',whole);
      for (let i=0;i<5;i+=2) write('ring-'+i,pad((k+52-i)%50));
      write('division',`第 ${k} 格`);
      write('pressure',force ? '薄壁件受压 · 假设缩小 0.02 mm' : '恒力接触 · 避免过压');
      return [mm(value),`${whole} + ${half ? '0.5' : '0'} + ${k} × 0.01 = ${mm(value)}`];
    }};
  }

  // 两种表共用 100 格长针与 10 圈计数盘。局部原点就是各自的转轴。
  function dial() {
    return `<g transform="translate(695 194)">`+circle(0,0,157,'steel')+circle(0,0,146,'paper')+
      repeat(100,i=>`<path transform="rotate(${i*3.6})" d="M0 -144v${i%5 ? 11 : 21}" class="fine"/>`)+
      repeat(10,i=>label(106*Math.sin(rad(i*36)),7-106*Math.cos(rad(i*36)),i*10,'small'))+
      label(0,-46,'0.01 mm','small')+
      `<g transform="translate(0 54)">`+circle(0,0,29,'steel')+
      repeat(10,i=>`<path transform="rotate(${i*36})" d="M0 -28v7"/>`)+
      part('counter',line('M0 4V-22','reference'))+'</g>'+
      part('needle',line('M-4 24L0 -136L4 24Z','solid'))+circle(0,0,9,'solid')+'</g>'+
      label(695,395,'','dial-value accent');
  }
  function point(ticks) {
    spin('needle',ticks*3.6);
    spin('counter',ticks*0.36);
  }

  function indicator() {
    const html = label(243,40,'制动盘 · 手转一圈')+
      `<g transform="translate(218 212)">`+part('rotor',
        circle(0,0,137,'steel')+circle(0,0,119)+circle(0,0,83)+circle(0,0,43,'paper')+
        repeat(6,i=>circle(63*Math.cos(rad(i*60)),63*Math.sin(rad(i*60)),10,'paper'))+
        repeat(18,i=>circle(102*Math.cos(rad(i*20)),102*Math.sin(rad(i*20)),4,'grip'))+
        line('M0 -86V-136','focus'))+'</g>'+
      line('M411 78V346','guide')+
      part('face',line('M411 78H432V346H411Z','steel'))+
      part('tip',circle(440,212,8,'solid')+part('lever',line('M440 212V114','reference'))+
        part('plunger',line('M444 212H513','reference')))+
      label(249,392,'','phase')+dial();
    return {html, update(angle,mode) {
      const tilt = mode===2, span = [3,14,14][mode];
      const delta = Math.round(span*(1-Math.cos(rad(angle)))/2);
      spin('rotor',angle);
      move('face',delta*2); move('tip',delta*2);
      show('plunger',!tilt); show('lever',tilt);
      node('lever').setAttribute('transform','rotate(30 440 212)');
      point(98+delta);
      write('phase',`${angle}° · ${tilt ? '杠杆偏转 30°' : '直杆法向接触'}`);
      write('dial-value',`当前 ${mm((98+delta)/100)}`);
      const tir = span/100;
      return ['TIR '+mm(tir),`整圈 Max − Min = ${(0.98+tir).toFixed(2)} − 0.98 = ${mm(tir)}。`+
        (tilt ? `真实值 = 读数 × cos 30° ≈ ${mm(tir*Math.cos(rad(30)))}` :
          `按 0.05 mm 示例限值，${mode ? '超差' : '未超限'}。侧视位移放大。`)];
    }};
  }

  function bore() {
    const html = label(262,39,'立柱轴承孔 · 轴向剖面')+
      line('M45 122H112V347H45ZM412 122H479V347H412Z','steel')+
      repeat(8,i=>line(`M45 ${152+i*26}l30 -30M449 ${152+i*26}l30 -30`,'fine'))+
      line('M262 63V365M112 242H412','guide')+
      `<g transform="translate(262 242)">`+part('rock',
        line('M-11 -172H11V10H-11Z','steel')+line('M-25 -174H25V-109H-25Z','grip')+
        repeat(5,i=>line(`M-22 ${-166+i*11}h44`,'knurl'))+
        part('bridge',line('M-150 0H150','reference'))+
        part('left-ball',circle(0,0,8,'solid'))+part('right-ball',circle(0,0,8,'solid'))+
        line('M-89 -14H89V14H-89Z','moving')+circle(0,0,8,'paper'))+'</g>'+
      label(262,309,'','tilt accent')+label(262,394,'Ø42 H7  /  0 ~ +0.025 mm')+dial();
    return {html, update(angle) {
      const scale = 1/Math.cos(rad(angle)), ticks = Math.round(4201*scale);
      spin('rock',angle);
      node('bridge').style.transform = `scaleX(${scale})`;
      move('left-ball',-150*scale); move('right-ball',150*scale);
      point(ticks-4200);
      write('tilt',angle ? angle+'° · 斜跨孔壁' : '0° · 最小值拐点');
      write('dial-value',`相对 Ø42  +${mm((ticks-4200)/100)}`);
      return [mm(ticks/100),`42.01 ÷ cos(${angle}°) ≈ ${mm(ticks/100)}。`+
        (angle ? '摆向 0°，观察指针回转。' : '拐点命中，真实孔径示例为 42.01 mm。')];
    }};
  }

  function height() {
    const html = line('M42 348H876V380H42Z','grip')+
      line('M90 314H286V348H90ZM148 36H213V314H148Z','steel')+
      repeat(51,i=>line(`M148 ${45+i*5}h${i%5 ? 13 : 29}`,'fine'))+
      part('fixture',line('M356 238H400L471 309L542 238H586V347H356Z','steel')+
        circle(471,224,60,'paper')+line('M380 224H562M471 153V300','guide')+
        label(471,231,'Ø20','small')+label(471,339,'V 型块','small'))+
      part('slider travel',line('M127 265H237V324H127Z','moving')+
        line('M237 306H482L471 348L457 320H237Z','moving')+
        label(182,303,'','height small'))+
      label(450,46,'沿立柱升降')+label(737,141,'','height-caption')+
      label(737,202,'','height-result accent')+
      label(737,315,'00 级检验平台')+label(460,409,'基准面  /  0.00 mm','small');
    return {html, update(_,mode) {
      const h = [0,39,30.67][mode];
      show('fixture',mode>0);
      move('slider',0,-h*6);
      write('height',h.toFixed(2));
      write('height-caption',['平台归零','抬针让位','销顶 − 半径'][mode]);
      write('height-result',['0.00 mm','V 型块支稳','中心高 20.67'][mode]);
      return [mm(h),['擦净平台和底座，轻触基准面归零。','测头抬至 39.00 mm 留出间隙，装稳芯轴。','中心高 = 30.67 − 20.00 ÷ 2 = 20.67 mm。台阶高差取两次读数之差。'][mode]];
    }};
  }

  function limits() {
    const html = label(448,44,'光面孔剖视 · 两端分别试入')+
      ['通端  GO','止端  NO-GO'].map((name,i)=>{
        const y = 147+i*165;
        return `<g transform="translate(0 ${y})">`+
          part('plug-'+i,line('M40 -24H226V24H40Z','grip')+
            repeat(14,j=>line(`M${50+j*12} -21l-8 42`,'knurl'))+
            line(`M207 -${i?36:28}H384L390 -20V20L384 ${i?36:28}H207Z`,i?'steel':'moving'))+
          part('upper-'+i,line('M397 -36H568V0H397Z','steel'))+
          part('lower-'+i,line('M397 0H568V36H397Z','steel'))+
          label(132,-53,name,'small')+label(737,8,'','test-'+i+' accent')+'</g>';
      }).join('');
    return {html, update(_,mode) {
      const gap = [32,24,41][mode];
      for (let i=0;i<2;i++) {
        const pass = gap>(i ? 36 : 28);
        move('upper-'+i,0,-gap); move('lower-'+i,0,gap);
        move('plug-'+i,pass ? 194 : 7);
        write('test-'+i,pass ? '穿过孔口' : '止于入口');
      }
      return [['PASS','REWORK','SCRAP'][mode],['通端通过，止端止于入口。光面孔判定合格。','通端卡住，孔偏小。确认余量与图纸后再安排铰修。','止端也能进入，孔偏大。隔离并提交报废评审。'][mode]];
    }};
  }

  function cmm() {
    // 平面三点、轴承孔双截面投影、卡钳孔周向采点。坐标是图上触点，非机床程序。
    const ring = (x,y,r,n) => Array.from({length:n},(_,i)=>[x+r*Math.cos(rad(i*360/n)),y+r*Math.sin(rad(i*360/n))]);
    const paths = [[[95,130],[438,103],[137,310]],ring(231,221,92,8),ring(442,293,34,12)];
    const dx = 0.012, dy = 0.016, radius = 0.025;
    const x = 714+100*dx/radius, y = 216-100*dy/radius;
    const html = label(257,39,'立柱俯视 · 红宝石测球')+
      line('M63 111L118 83L447 66Q497 68 496 121V302L449 355H120L63 294Z','steel')+
      circle(231,221,92,'paper')+circle(442,293,34,'paper')+
      line('M111 221H351M231 102V337M391 293H493M442 242V344','guide')+
      paths.map((pts,i)=>part('points-'+i,pts.map(([x,y])=>circle(x,y,5,'dot')).join(''))).join('')+
      label(231,231,'B')+label(383,151,'面 A')+label(258,399,'','sequence small')+
      part('ruby',line('M0 -10V-41','reference')+circle(0,0,11,'ruby-ball')+circle(-3,-3,3,'paper'))+
      label(714,55,'Ø0.05 | A | B')+circle(714,216,119,'paper')+
      line('M569 216H859M714 75V353','guide')+
      part('zone',circle(714,216,100,'tolerance')+
        line(`M714 216L${x} ${y}`,'reference')+circle(x,y,8,'solid'))+
      label(714,384,'','zone-label accent');
    return {html, update(_,mode) {
      paths.forEach((pts,i)=>show('points-'+i,i<=mode));
      show('zone',mode===2);
      const pts = paths[mode];
      move('ruby',...pts.at(-1));
      write('sequence',['分散取点 · 约束平面','双截面采圆 · 轴向投影','沿孔壁采点 · 拟合孔心'][mode]);
      write('zone-label',['先建立基准面','确定轴线原点','位置度 Ø0.040'][mode]);
      return [['基准面 A','轴线 B','Ø'+(2*Math.hypot(dx,dy)).toFixed(3)+' mm'][mode],
        ['分散触测三个不共线点，建立平面 A。实测宜增加采点。','在主轴承孔两个深度采圆，拟合轴线 B。图中两圈投影重合。','2 × √(0.012² + 0.016²) = 0.040 mm ≤ Ø0.05 mm，示例截面在带内。'][mode],
        pts.map(([x,y])=>({transform:`translate(${x}px,${y}px)`}))];
    }};
  }

  return {caliper,micrometer,'dial-indicator':indicator,'bore-gauge':bore,
    'height-gauge':height,'go-nogo':limits,cmm};
})();

function gaugeAdvice(index) {
  const [,width,id,resolution,name,risk] = gaugeCases[index];
  return `<div><small>总公差 ÷ 10</small><strong>${width} ÷ 10 = ${+(width/10).toFixed(4)} mm</strong></div>
    <div><small>推荐 · 分辨力 ${resolution} mm</small><a href="#instruments/${id}">${name} · 看原理 →</a></div>
    <div><small>高风险选法</small><p>${risk}</p></div>`;
}

function renderInstrumentsPage(activeId) {
  const t = instruments.find(item=>item.id===activeId) || instruments[0];
  const [name,min,max,step,start] = t.range || [];
  const guide = machiningGuides.find(g=>g.id===t.guide);
  return `<div class="wrap page-wrap instrument-lab" data-tool="${t.id}">
    <div class="il-heading"><a href="#machining">← 机加工艺</a>
      <h1>测量仪器与量具动画实验室</h1><button data-jump="gauge-picker">10:1 量具选型 ↓</button></div>
    <div class="il-tabs">${instruments.map((item,i)=>`<a href="#instruments/${item.id}" ${item===t ? 'aria-current="page"' : ''}><small>${pad(i+1)}</small>${item.short}</a>`).join('')}</div>
    <div class="il-work">
      <section class="il-board">
        <div class="il-head"><h2>${t.name}</h2><button class="il-zoom" aria-pressed="false">放大图纸 ＋</button></div>
        <div class="il-scroll" tabindex="0" aria-label="测量原理图，放大后可横向滚动">
          <svg class="instrument-sheet" role="img" viewBox="0 0 920 420" aria-labelledby="il-title il-desc">
            <title id="il-title">${t.name} · ${t.task}</title><desc id="il-desc">${t.notes[1]}</desc><g class="il-art"></g>
          </svg>
        </div>
        <div class="il-control">
          ${t.modes ? `<div class="il-switch">${t.modes.map((m,i)=>`<button data-mode="${i}" aria-pressed="${i===0}">${m}</button>`).join('')}</div>` : ''}
          ${t.range ? `<label class="il-range">${name}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}" aria-label="${name}"><b></b></label>` : ''}
          ${t.id==='micrometer' ? '<button class="il-force" aria-pressed="false">模拟过力 · 薄壁件压缩 0.02 mm</button>' : ''}
        </div>
      </section>
      <aside class="il-plate"><small>${t.task}</small>
        <output aria-live="polite"><strong></strong><span></span></output>
        <h3>技术铭牌 <small>教学示例 · 20 °C</small></h3>
        <dl>${t.plate.map((val,i)=>`<div><dt>${['分度 / 分辨力','示值误差 MPE','总公差初筛','测力要求'][i]}</dt><dd>${val}</dd></div>`).join('')}</dl>
        <a href="#machining/${t.guide}">${guide.title} →</a>
      </aside>
    </div>
    <div class="ex-cards">${t.notes.map((text,i)=>`<div><b>${['操作红线','工程逻辑','大白话'][i]}</b><p>${text}</p></div>`).join('')}</div>
    <section class="il-sop"><h2>车间操作 · SOP</h2><ol>${t.sop.map((s,i)=>`<li><b>${pad(i+1)}　${['清擦对零','夹持测力','读数判定','保养归位'][i]}</b>${s}</li>`).join('')}</ol></section>
    <section id="gauge-picker"><h2>10:1 量具选型决策器</h2>
      <p>分辨力 ≤ 总公差 / 10。双边公差先取上下限之差，跳动用允许峰谷差，位置度用公差带直径。</p>
      <div class="il-switch">${gaugeCases.map(([title],i)=>`<button data-case="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}</div>
      <div class="il-advice" aria-live="polite">${gaugeAdvice(0)}</div>
    </section>
    <p class="il-note">本实验室按 ISO 13385、ISO 3611、ISO 286 等 ISO / GB 概念教学。分度、分辨力、最大允许误差（MPE）、测力及 20 °C 参考温度均为教学参考，图中位移可放大。10:1 仅作初筛，正式验收须依据图纸、量具校准证书及最新适用国标或国际标准，评估测量不确定度。</p>
  </div>`;
}

function mountInstrumentsLab(signal, reduced) {
  const lab = $('.instrument-lab');
  const tool = instruments.find(t=>t.id===lab.dataset.tool);
  const drawing = instrumentDrawings[tool.id]();
  $('.il-art').innerHTML = drawing.html;
  const input = $('.il-range input'), force = $('.il-force');
  let mode = Number($('[data-mode][aria-pressed="true"]')?.dataset.mode || 0);
  const play = (selector,frames,duration) => {
    const target = lab.querySelector(selector);
    target.getAnimations().forEach(a=>a.cancel());
    target.animate(frames,{duration,easing:'ease-out'});
  };
  function update(animate=false) {
    const v = Number(input?.value || 0);
    if (input) {
      const value = v.toFixed(tool.range[5]==='mm' ? 2 : Number(!Number.isInteger(v)))+' '+tool.range[5];
      $('.il-range b').textContent = value;
      input.setAttribute('aria-valuetext',value);
    }
    if (force) {
      force.disabled = v<0.02;
      if (force.disabled) force.setAttribute('aria-pressed','false');
    }
    const pressure = force?.getAttribute('aria-pressed')==='true';
    const [reading,formula,frames] = drawing.update(v,mode,pressure);
    $('.il-plate strong').textContent = reading;
    if (tool.id==='go-nogo') lab.dataset.verdict = reading;
    $('.il-plate output span').textContent = formula;
    if (!animate || reduced) return;
    if (frames) play('.ruby',frames,frames.length*120);
    if (tool.id==='go-nogo') {
      for (const i of [0,1]) {
        const target = '.plug-'+i;
        play(target,[{transform:'translateX(-24px)'},{transform:$(target).style.transform}],480);
      }
    }
    if (force && !pressure) play('.ratchet',Array.from({length:7},(_,i)=>({transform:`translateY(${i%2 ? -5 : 0}px)`})),540);
  }
  update();
  input?.addEventListener('input',()=>update(),{signal});
  input?.addEventListener('change',()=>update(true),{signal});
  lab.addEventListener('click',e=>{
    const b = e.target.closest('button');
    if (!b) return;
    if (b.matches('[data-case],[data-mode]')) {
      for (const sibling of b.parentElement.children) sibling.setAttribute('aria-pressed',sibling===b);
      if (b.hasAttribute('data-case')) $('.il-advice').innerHTML = gaugeAdvice(+b.dataset.case);
      else { mode = +b.dataset.mode; update(true); }
    } else if (b===force || b.matches('.il-zoom')) {
      const on = b.getAttribute('aria-pressed')!=='true';
      b.setAttribute('aria-pressed',on);
      if (b===force) update(true);
      else {
        $('.il-scroll').classList.toggle('enlarged',on);
        b.textContent = on ? '恢复全图 −' : '放大图纸 ＋';
      }
    }
  },{signal});
  signal.addEventListener('abort',()=>lab.getAnimations({subtree:true}).forEach(a=>a.cancel()),{once:true});
}
