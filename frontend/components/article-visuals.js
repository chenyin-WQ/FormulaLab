function mountArticleVisual(id) {
  const priorities = [
    ['安全与完赛','chassis','先验证车架防护和车手逃生，再用耐久测试找出会让赛车退赛的故障。'],
    ['规则与可靠','braking','按当季规则核查制动双回路，模拟单路失效，记录剩余制动能力。'],
    ['车手信心','testing','让同一位车手重复跑同一路段。圈速离散大时，先查制动脚感和转向响应。'],
    ['机械抓地','suspension','固定胎压和轮胎温度，比较不同侧倾刚度下的定圆速度与转向平衡。'],
    ['轻量化','machining','先称重，再核对载荷路径。减掉材料后，复查刚度、强度和加工余量。'],
    ['空套与高阶电控','aero','保留基准车设定，逐项试装空套或启用控制策略，用分段计时验证收益。']
  ];
  const temperatures = [
    ['理想均匀',[76,75,74],'三点温度接近。记录热胎压和圈速，保留这组设定作对照。'],
    ['胎压过高',[69,86,68],'中间比两肩热。先核对热胎压，若偏高，在厂商允许范围内小幅降压复测。'],
    ['胎压过低',[84,66,83],'两肩比中间热。先核对热胎压，若偏低，在厂商允许范围内小幅升压复测。'],
    ['负外倾过大',[88,76,64],'从内到外逐渐变冷。核对前束和外倾角，试着减小负外倾，再跑同一路段。']
  ];
  const cards = {
    0: {title:'造车先解决哪一层？', note:'从上往下选一层，查看下一步要验证的事。'},
    1: {draw:team, title:'新队第一年，缺什么就先找谁？', slug:'chassis', modes:['缺人手','缺预算','缺加工'],
        note:'把最小可行的样车定为首年目标。每周碰头时，核对负责人、费用和下一次交付日期。'},
    2: {draw:grip, title:'外轮多抓的，能补回内轮丢的吗？', slug:'suspension', range:['载荷转移 ΔFz',0,90,5,60,'%'],
        note:'教学模型取整车 300 kg、前后轴均载。转移量按单轮静载的百分比计算，轴荷不变。'},
    3: {title:'双叉臂的瞬心 IC 在哪里？', slug:'suspension', stage:2, modes:['静平衡','压缩','侧倾'],
        note:'沿上下摆臂的虚线找交点。图中坐标仅用于比较姿态。'},
    4: {title:'换个工况，力沿哪些杆件传递？', slug:'chassis', stage:6, modes:['垂向弯曲','急转弯','紧急制动'],
        note:'先给强度、允许变形和质量定目标，再比较三种构型。沿受力路径检查接头偏心，最后用台架实测核对仿真。'},
    5: {draw:section, title:'钢材用量不变，增大外径有什么用？', slug:'chassis', range:['外径 D',20,40,1,30,' mm'],
        note:'与直径 20 mm 的实心棒等长、同材、等截面积。答辩可比较抗弯刚度，车检还要按当季规则复核壁厚、材料与等效裕量。'},
    6: {title:'移动平衡杆支点，哪一轴先抱死？', slug:'braking', stage:1, modes:['前压 70%','前压 60%','前压 50%'],
        note:'假设动态轴荷前后比为 60∶40，主缸等径，两轴制动增益和附着系数相同。实车要结合管压、轮速和温升复测。'},
    7: {draw:aero, title:'尾翼要跑多快才能抵平自重？', slug:'aero', range:['车速 v',20,120,1,60,' km/h'],
        note:'假设无风，ρ = 1.225 kg/m³，CₗA = 2.4 m²。下压力等于套件重力只比较力的大小，圈速还受增重、阻力和赛道影响。'},
    8: {draw:thermal, title:'从三点胎温看调校方向', slug:'testing', modes:temperatures.map(t=>t[0]),
        note:'示例温度仅供比较。每次按相同顺序尽快测温，一次只改一项，用多圈数据验证。'},
    9: {title:'裁判继续追问，你能拿出什么证据？', slug:'testing', modes:['慢在哪','怎么验证','如何交接'],
        stages:[2,4,5], answers:[
          'S2 慢了 0.35 秒。先按距离对齐两圈，再对照制动压力、松刹车位置和出弯速度，找出损失原因。',
          '车架够刚吗？给出目标和实测值，再用相同约束下的扭矩与扭角解释仿真偏差。',
          '新人能复现基准圈吗？把标定版本、测试条件和失效记录一起交接，让下一位队员独立复测。'],
        note:'试着连问五次“为什么”。请队友从报告里的结论追问到原始数据和物理依据。'},
    10: {draw:downforce, title:'车速翻倍，尾翼下压力变成几倍？', slug:'aero', range:['来流速度',18,90,9,72,' km/h'],
         note:'按文中算例取 ρ = 1.2 kg/m³、A = 0.5 m²、|Cₗ| = 1。动压 q = ρV²/2，下压力大小为 q × |Cₗ| × A。'},
    11: {draw:drag, title:'甲的 Cd 更小，阻力也更小吗？', slug:'aero', range:['甲的参考面积',0.9,1.5,0.025,1.2,' m²'],
         note:'动压固定为 200 Pa，两方案的 Cd 各自固定。滑块模拟改变甲的设计。若只换同一份报告的面积定义，须同步换算 Cd，阻力不变。'},
    12: {draw:pitot, title:'皮托管两路压力相减，风速是多少？', slug:'testing', range:['压差 q',0,240,5,60,' Pa'],
         note:'低速不可压缩流动，ρ = 1.2 kg/m³。读数是探头处的相对风速。若压差为负，先检查接管、零点和来流方向。'}
  };
  const card = cards[id];
  if (!card) return;

  const calc = articles[id].linkedTool;
  const [name,min,max,step,start,unit] = card.range || [];
  const controls = card.range ? `<label class="av-range">${name}<output></output>
      <input type="range" aria-label="${name}" min="${min}" max="${max}" step="${step}" value="${start}"></label>`
    : card.modes ? `<div class="switches" role="group" aria-label="${card.title}">
      ${card.modes.map((m,i)=>`<button data-av-mode="${i}">${m}</button>`).join('')}</div>` : '';
  $('.reading-guide').insertAdjacentHTML('afterend', `<section class="article-visual" aria-labelledby="av-title">
    <span class="mini-tag">交互图解　/　FIG. ${pad(articles[id].order)}</span>
    <h2 id="av-title">${card.title}</h2>${controls}
    ${scrollableSheet(`<svg class="frame-sheet av-sheet" viewBox="0 0 840 340" role="${id===0?'group':'img'}"
      aria-label="${card.title}"></svg>`)}
    <p class="av-result" aria-live="polite"></p>
    <p class="av-note">${card.note}</p>
    <div class="av-links"><a class="ghost-btn"></a>
      <a class="ghost-btn" href="#calc/${calc}">试算 · ${tools[calc][1]} →</a>
      <a class="ghost-btn" href="#quiz">裁判快问快答 →</a>
      <a class="ghost-btn" href="#onboarding">7 天入队路线 →</a></div>
  </section>`);
  const root = $('.article-visual');
  const svg = root.querySelector('.av-sheet');
  const slider = root.querySelector('input');
  const zoom = root.querySelector('.sheet-toggle');
  toggleSheet(zoom);
  zoom.onclick = () => toggleSheet(zoom);

  function label(x,y,value,color='ink',size=26) {
    return `<text x="${x}" y="${y}" text-anchor="middle" style="fill:var(--${color});font-size:${size}px">${value}</text>`;
  }
  function line(d,color='blue',width=3,dashed=false) {
    return `<path d="${d}" fill="none" stroke="var(--${color})" stroke-width="${width}" ${dashed?'stroke-dasharray="8 7"':''}/>`;
  }
  function point(x,y,color) {
    return `<circle cx="${x}" cy="${y}" r="9" fill="var(--${color})" stroke="var(--bg)" stroke-width="3"/>`;
  }
  function team(mode) {
    const [source,action,output,advice] = [
      ['校内社团','排每周工时','分工表','找 5–10 个能稳定出席的骨干。把样车拆成每周能交付的小任务，逐项写明负责人。'],
      ['经管同学','核算现金缺口','预算表','先列免费场地和借用设备，再给必须采购的零件询价。按账上的钱安排首批采购。'],
      ['本地加工厂','带图纸询价','试制件','初访先问清材料、工艺和交期。拿到试制件后拍下装车效果，回访时再谈下一批支持。']
    ][mode];
    const {box} = fabricationMarks();
    const art = [source,action,output].map((text,i)=>{
      const x = 142+i*278, c = ['blue','ink','green'][i];
      return label(x,67,['找谁','一起做什么','本周交付'][i],c)
        + box(x-108,112,216,110,c) + label(x,177,text,c,29)
        + (i<2 ? line(`M${x+117} 167h44l-13 -12m13 12-13 12`,'blue',4) : '');
    }).join('') + line('M698 234v43H142v-43l-10 13m10-13 10 13','green')
      + label(420,314,'下周复盘 · 更新计划','green');
    return [art,advice];
  }
  function section(diameter) {
    const inner = Math.sqrt(diameter**2-20**2);
    const ratio = 2*(diameter/20)**2-1; // 等面积时，I / I₀ = (D² + d²) / D₀²
    const art = [20,diameter].map((d,i)=>{
      const x = 210+420*i, r = 2.5*d, hole = i ? 2.5*inner : 0;
      return label(x,41,i?'等质量方案':'实心基准','blue')
        + `<circle cx="${x}" cy="162" r="${(r+hole)/2}" stroke-width="${r-hole}" stroke="var(--blue)" fill="none"/>`
        + line(`M${x-118} 162h236`,'red',2,true)
        + label(x,310,i ? `抗弯刚度 × ${ratio.toFixed(2)}` : '抗弯刚度 × 1.00','green',29);
    }).join('');
    return [art,inner ? `内径 ${inner.toFixed(2)} mm，壁厚 ${((diameter-inner)/2).toFixed(2)} mm。材料离中性轴越远，截面惯性矩越大。模量不变时，抗弯刚度增至基准的 ${ratio.toFixed(2)} 倍。`
      : '内径为零，两根都是实心棒。增大右侧外径，观察同样多的钢材怎样分布到截面外围。'];
  }
  function funnel() {
    return priorities.map(([title],i)=>{
      const x = 26+i*18, y = 15+i*52;
      return `<g role="button" tabindex="0" data-av-mode="${i}" aria-label="${title}">
        <path d="M${x} ${y}H${600-x}l-16 45H${x+16}Z"/>
        ${label(x+55,y+32,pad(i+1),'blue',24)}${label(300,y+32,title)}</g>`;
    }).join('') + ['守住底线','跑得稳定','提高上限'].map((text,i)=>{
      const y = 23+i*104;
      return line(`M604 ${y}h12v80h-12M616 ${y+40}h32`,'muted',2) + label(733,y+49,text,'blue',27);
    }).join('');
  }
  function grip(percent) {
    const f0 = 300*9.81/4, delta = f0*percent/100;
    const loss = tireGrip(f0)-tireGrip(f0-delta), gain = tireGrip(f0+delta)-tireGrip(f0);
    const total = 2*tireGrip(f0)+gain-loss;
    const wheels = [f0-delta,f0+delta].map((load,i)=>{
      const x = i ? 308 : 106, color = i ? 'green' : 'red';
      const height = 66*load/f0, head = Math.min(21,height*.65);
      return `${label(x,46,i?'外轮':'内轮',color,28)}
        <rect x="${x-48}" y="69" width="96" height="152" rx="22" fill="var(--subtle)" stroke="var(--ink)" stroke-width="4"/>
        ${line(`M${x-28} 78v132m56 0V78`,'muted',2,true)}
        <path d="M-10 -${height}h20V-${head}h12L0 0l-22 -${head}h12Z" fill="var(--${color})" transform="translate(${x} 210)"/>
        ${label(x,262,`Fz ${load.toFixed(0)} N`, 'ink',24)}
        ${label(x,310,percent ? `${i?'+':'−'}${(i?gain:loss).toFixed(1)} N` : '0 N',color)}`;
    }).join('');
    const ratio = percent/90;
    const art = wheels + line('M28 224H386M414 24V316','muted',2)
      + label(622,46,'双胎总抓地力','blue') + label(622,96,`${total.toFixed(1)} N`,'ink',36)
      + line('M458 120V264H792','muted',2) + line('M458 132Q625 132 792 251','blue',6)
      + line(`M${458+334*ratio} 264V${132+119*ratio**2}`,'red',3,true)
      + point(458+334*ratio,132+119*ratio**2,'red')
      + label(464,308,'0%') + label(625,308,'ΔFz') + label(786,308,'90%');
    const result = percent ? `外轮增加 ${gain.toFixed(1)} N < 内轮损失 ${loss.toFixed(1)} N，合计少了 ${(loss-gain).toFixed(1)} N。`
      : '内外轮均载，双胎总抓地力达到本模型的最大值。';
    return [art,result];
  }

  function aero(speed) {
    const weight = 12*9.81, area = 2.4;
    const force = aeroForce(speed,area), cross = aeroCrossSpeed(weight,area);
    const x = v => 383+3.5*v, y = f => 264-195*f/aeroForce(120,area);
    const color = force < weight ? 'red' : 'green';
    const art = label(182,39,'下压力 F<tspan dy="5" font-size="19">down</tspan>','blue') + label(182,99,`${force.toFixed(1)} N`,color,40)
      + [0,14,28].map(offset=>line(`M32 ${163-offset}Q172 ${169-offset} 328 ${130-offset*.6}`,'blue',2)).join('')
      + `<path d="M49 177Q151 186 315 133Q175 214 60 204C25 202 23 175 49 177Z" fill="var(--blue)"/>
        <path d="M169 211h22v${force/36}h12l-23 22-23-22h12Z" fill="var(--${color})"/>`
      + label(182,314,'12 kg 增重重力 ≈ 118 N','red',25) + line('M357 24V316','muted',2)
      + label(535,39,'下压力＝增重重力','green') + label(535,99,`${cross.toFixed(1)} km/h`,'green',40)
      + line('M383 65V264H804','muted',2)
      + line(`M383 ${y(weight)}H803`,'red',3,true)
      + line('M383 264Q593 264 803 69','blue',6)
      + line(`M${x(cross)} ${y(weight)}V123h78`,'green',3)
      + point(x(cross),y(weight),'green')
      + line(`M${x(speed)} 264V${y(force)}`,color,3,true) + point(x(speed),y(force),color)
      + label(388,311,'0') + label(592,311,'车速 / km/h') + label(798,311,'120');
    return [art,`${speed} km/h 时，下压力比空套自重${force<weight?'小':'大'} ${Math.abs(force-weight).toFixed(1)} N。`];
  }
  function thermal(mode) {
    const [title,temps,advice] = temperatures[mode];
    const bands = temps.map((temp,i)=>{
      const x = 210+i*210, color = temp>80?'red':temp<70?'blue':'green';
      return label(x,43,['内侧','中部','外侧'][i]) + label(x,98,`${temp} °C`,color,42)
        + line(`M${x} 113v37`,color,3)
        + `<rect x="${x-103}" y="151" width="206" height="64" rx="8" fill="var(--${color})" opacity=".84"/>
          ${point(x,151,color)}`;
    }).join('');
    const art = `<path d="M134 316C32 310 22 140 123 140H717C818 140 808 310 706 316L699 285C748 276 754 223 706 223H134C86 223 92 276 141 285Z"
      fill="var(--subtle)" stroke="var(--ink)" stroke-width="4"/>`
      + line('M106 300C42 263 59 154 111 156M734 300C798 263 781 154 729 156','muted',3,true)
      + bands + line('M121 205H719M128 212H712','bg',2,true)
      + label(420,288,`最大温差 ${Math.max(...temps)-Math.min(...temps)} °C`,'ink',30);
    return [art,`${title} · ${advice}`];
  }

  function forceBars(rows,scale) {
    return rows.map(([name,detail,force],i)=>{
      const y = 46+164*i, color = i ? 'green' : 'blue';
      return label(150,y,name,color,29) + label(548,y,detail)
        + line(`M54 ${y+61}H639`,'line',32)
        + line(`M54 ${y+61}h${force*scale}`,color,32)
        + label(730,y+72,`${force} N`,color,34);
    }).join('');
  }
  function downforce(speed) {
    const q = .6*(speed/3.6)**2, factor = speed/36;
    const art = forceBars([['36 km/h','10 m/s　·　动压 60 Pa',30],
      [speed+' km/h',`${speed/3.6} m/s　·　动压 ${q} Pa`,q*.5]],3);
    return [art,`来流速度是基准的 ${factor} 倍，动压和下压力都是基准的 ${factor**2} 倍。`];
  }
  function drag(area) {
    const force = Math.round(200*.8*area);
    const art = forceBars([['甲　Cd 0.8',`A = ${area} m²　·　CdA = ${force/200} m²`,force],
      ['乙　Cd 0.9','A = 1 m²　·　CdA = 0.9 m²',180]],2.4);
    return [art,force===180 ? '两者的 CdA 都是 0.9 m²，阻力相等。'
      : `甲的阻力比乙${force>180?'大':'小'} ${Math.abs(force-180)} N。同一动压下，比较 CdA 就能判断阻力大小。`];
  }
  function pitot(q) {
    const speed = Math.sqrt(q/.6);
    const art = label(152,56,'迎风孔 · 总压','red') + label(347,302,'侧孔 · 静压','blue')
      + (q ? line(`M${111-5*speed} 158H132l-15-12m15 12-15 12`,'ink',5) : '') + label(80,123,'来流')
      + line('M156 145Q170 97 223 97H456M156 171Q170 219 223 219H456','ink',5)
      + line('M155 158H400V117H512','red',6) + line('M302 219V198H512','blue',6)
      + line('M152 71V133','red') + line('M302 230V268','blue')
      + point(155,158,'red') + point(302,219,'blue')
      + fabricationMarks().box(508,69,306,186,'green')
      + label(661,111,'总压 − 静压') + label(661,167,`${q} Pa`,'blue',34)
      + label(661,226,`${speed.toFixed(2)} m/s`,'green',40)
      + label(661,302,'V = √(2q / ρ)');
    return [art,q ? `若零点偏高 1 Pa，压差读数就会偏高 ${(100/q).toFixed(1)}%。把压差从 60 Pa 调到 15 Pa，观察低速时的误差占比。`
      : '两路压力相等，推算风速为零。静止时先记下零点，再检查软管是否夹扁、孔口是否堵塞。'];
  }

  function update(value) {
    let art, result, slug = card.slug;
    const stage = card.stages ? card.stages[value] : card.stage;
    if (id === 0) {
      const [title,series,detail] = priorities[value];
      slug = series;
      result = `${pad(value+1)} ${title} · ${detail}`;
    } else if (stage !== undefined) {
      const workflow = seriesWorkflows[slug];
      art = workflowDiagramRenderers[workflow.diagram](stage, card.stages ? 0 : value);
      result = card.answers?.[value] ?? workflow.stages[stage].subModes[value].desc;
      svg.innerHTML = art;
    } else {
      [art,result] = card.draw(value);
      svg.innerHTML = blueprintGrid('av-grid',340) + art;
    }
    if (slider) root.querySelector('output').textContent = value+unit;
    root.querySelectorAll('[data-av-mode]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.avMode===value));
    root.querySelector('.av-result').textContent = result;
    const link = root.querySelector('.av-links a');
    link.href = '#series/'+slug;
    link.textContent = `动画专题 · ${seriesWorkflows[slug].shortName} →`;
  }

  if (id === 0) {
    svg.innerHTML = blueprintGrid('av-grid',340) + funnel();
    svg.onkeydown = e => {
      if (e.key==='Enter' || e.key===' ') {
        e.preventDefault();
        update(+e.target.dataset.avMode);
      }
    };
  }
  root.onclick = e => {
    const button = e.target.closest('[data-av-mode]');
    if (button) update(+button.dataset.avMode);
  };
  if (slider) slider.oninput = () => update(slider.valueAsNumber);
  update(start ?? 0);
}
