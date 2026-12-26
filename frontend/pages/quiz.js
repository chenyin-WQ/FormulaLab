const quizSystems = {
  chassis:'车架', suspension:'悬架', aero:'空动', braking:'制动',
  ev:'电车', powertrain:'动力散热', machining:'机加工', testing:'测试与答辩'
};

// 每题用固定 id 保存最近一次选择。stage 与 calc 分别指向专题阶段和计算器。
const judgeQuestions = [
  {
    id:'twist', system:'chassis', calc:1,
    ask:'车架台架上，左右各施加 500 N 反向力，间距 1.2 m，净扭角 0.6°。你们怎么算扭转刚度？',
    options:['用两倍单侧力乘间距，再除以扭角','用单侧力乘完整间距，再除以扭角','用单侧力乘半间距，再除以扭角'], answer:1,
    point:'能否画清力偶，解释台架读数代表哪两个截面的相对转角。',
    model:'两侧各贡献 300 N·m，合计 600 N·m。扣除夹具变形后，前后截面转角差为 0.6°，刚度为 600 ÷ 0.6 = 1,000 N·m/°。再用多档载荷核对线性段斜率。'
  },
  {
    id:'mount', system:'chassis', stage:3,
    ask:'悬架组把上叉臂安装点向前移了 35 mm，支耳落在一根长管中部。冻结车架前，你先查什么？',
    options:['沿叉臂力方向追到相邻节点，比较局部弯曲和硬点位移','用原来的整车扭转刚度估算支耳位移','保持焊缝总长度，沿用原支耳强度报告'], answer:0,
    point:'硬点一动，载荷传递路径和管件受力方式会怎样改变。',
    model:'把同一轮端工况换算到新硬点。长管跨中承受横向力会产生弯矩，我会对比移到节点和增设斜撑两版的位移、应力与增重，再和悬架组定坐标。'
  },
  {
    id:'bench', system:'chassis', stage:6,
    ask:'仿真扭转刚度比台架高 25%。你只能补做一次试验，怎样判断差距是否来自夹具？',
    options:['把载荷加倍，检查刚度差距是否缩小','增加网格密度，重算相同约束下的扭角','同步测夹具转角和车架前后截面转角'], answer:2,
    point:'能否分离串联柔度，避免用材料参数掩盖边界条件错误。',
    model:'在同一载荷步记录台架总转角、夹具转角和车架两端转角。用车架自身的相对转角重算刚度，再按实测支承位置更新仿真，报告剩余偏差。'
  },
  {
    id:'rocker', system:'suspension', calc:2,
    ask:'轮心上跳 10 mm，弹簧压缩 8 mm。静态附近运动比恒定，弹簧刚度 50 N/mm，为什么轮心刚度不是 40 N/mm？',
    options:['运动比要取倒数，约为 78 N/mm','轮心和弹簧受力相同，仍为 50 N/mm','力和位移各换算一次，得到 32 N/mm'], answer:2,
    point:'能否先定义运动比，再用虚功说明为什么要平方。',
    model:'取弹簧行程除以轮跳，运动比为 0.8。轮跳 1 mm 时弹簧力增加 40 N，按虚功折回轮端再乘 0.8，得到 32 N/mm。实车还要测全行程的运动比。'
  },
  {
    id:'camber', system:'suspension', stage:3,
    ask:'外侧前轮在定圆时相对车身增加了 1° 负外倾，车身却向外侧倾 2°。和直行相比，轮胎相对路面的外倾怎么变？',
    options:['负外倾增加 3°','向正外倾方向变化 1°','负外倾增加 1°'], answer:1,
    point:'能否把悬架几何输出和轮胎实际接地姿态放到同一参考系。',
    model:'先忽略柔度和转向影响。车身侧倾给外轮带来 +2°，轮跳补偿 −1°，净变化为 +1°。还要叠加静态值，再对照轮跳、侧倾和胎温记录。'
  },
  {
    id:'grip', system:'suspension', stage:1,
    ask:'同一弯道，同样的入弯速度和转角，带刹车的那一圈前轴先推头。你会先拿哪组数据解释？',
    options:['按距离对齐制动压力、纵横向加速度和前轮滑移率','比较两圈的最高横向加速度和最高车速','用静态前轴荷与轮胎峰值摩擦系数相乘'], answer:0,
    point:'能否用联合滑移解释制动与转弯同时发生时的抓地限制。',
    model:'前轮同时承担纵向制动力和侧向力。把推头位置与制动释放、轮速和横向响应对齐，再以相近入弯速度提前释放部分制动复测，区分联合滑移与几何问题。'
  },
  {
    id:'wing', system:'aero', calc:6,
    ask:'报告说尾翼在 80 km/h 能产生 200 N 下压力。裁判指着一个 40 km/h 的慢弯问，这里还能有多少？',
    options:['约 100 N，速度减半','约 50 N，动压降到四分之一','仍有 200 N，翼型和攻角都没变'], answer:1,
    point:'能否把设计点换算到赛道工况，并说出换算的前提。',
    model:'相同空气密度、参考面积和系数下，下压力随相对风速的平方变化，200 × (40/80)² = 50 N。车高和偏航会改变系数，所以还要核对慢弯姿态。'
  },
  {
    id:'balance', system:'aero', stage:5,
    ask:'同速下前后轴原有气动下压力 180 N 和 220 N。改尾翼后，前轴不变、后轴增至 320 N。压力中心往哪走？',
    options:['向前，前轴分担比例增加','位置不变，前翼没有改动','向后，前轴分担比例降到 36%'], answer:2,
    point:'能否区分下压力总量和前后轴气动平衡。',
    model:'前轴份额从 180/400 = 45% 降到 180/500 = 36%。等效压力中心从前轴后方 55% 轴距移到 64%。我会再查不同车高下的平衡和高速弯转向响应。'
  },
  {
    id:'bias', system:'braking', calc:3,
    ask:'静态前轴占 46%，质心高 280 mm，轴距 1,600 mm。平路以 1.2 g 减速，忽略空动，准静态前轴荷占比是多少？',
    options:['约 67%，还需按制动器参数换算管压','约 63.5%，由质心高度与轴距之比决定','约 67%，所以前回路管压占比也应为 67%'], answer:0,
    point:'能否区分动态轴荷、目标制动力和液压回路压力。',
    model:'前移份额为 1.2 × 280/1,600 = 21%，加上 46% 得 67%。从目标轮胎力反推管压还要考虑轮胎半径、盘有效半径、活塞面积与摩擦片系数。'
  },
  {
    id:'lock', system:'braking', stage:6,
    ask:'车检时四轮最终都抱死，但车手说车尾先甩。你用什么证据复核制动偏置？',
    options:['停车后的四条拖印长度之和','同一时间轴上的四轮轮速、参考车速和前后管压','踏板最大行程和两只主缸的标称直径'], answer:1,
    point:'能否识别抱死先后顺序和后轴先失去侧向能力的风险。',
    model:'对齐各轮滑移率突增时刻与管压曲线，核对左右差异和传感器零点。若后轴持续先锁，检查实际力矩分配，调整后在受控场地逐级复测。'
  },
  {
    id:'rotor', system:'braking', calc:8,
    ask:'换轻量化刹车盘后，单盘质量降低 20%。同材质、单次吸收热量相同且忽略散热，平均温升怎么变？',
    options:['增加 20%','降低 20%','增加 25%'], answer:2,
    point:'能否把一次制动的热容量估算与连续制动的散热问题分开。',
    model:'由 ΔT = Q/(mc)，质量变成 0.8 倍，温升变成 1/0.8 = 1.25 倍。连续制动还要测初温、峰值和两次制动间的冷却曲线，不能把单次温升当最高盘温。'
  },
  {
    id:'precharge', system:'ev', stage:3,
    ask:'预充日志里，电池包电压稳定，直流母线电压却一直停在包电压的一半。你会怎样解释禁止进入驱动就绪状态的原因？',
    options:['母线与电池仍有较大压差，主接触器闭合可能产生浪涌','已经充入一半能量，剩余能量只影响续航','预充只影响仪表读数，判断依据应是电机转速'], answer:0,
    point:'能否把电容充电曲线、接触器保护和故障退出条件联系起来。',
    model:'预充用于限制母线电容的充电电流。电压平台异常时应保持禁止就绪并记录故障，用隔离台架数据排查采样、预充支路和异常负载，复核超时保护。'
  },
  {
    id:'shutdown', system:'ev', stage:2,
    ask:'安全回路断开后，日志里的扭矩请求已经归零。裁判追问，这能证明高压已经隔离吗？',
    options:['能，零扭矩意味着母线没有电压','不能，还要核对接触器反馈和母线电压衰减','能，只需再确认车轮转速为零'], answer:1,
    point:'软件命令、触点物理状态和母线残余能量是三件事。',
    model:'我会展示同一次故障注入的回路状态、线圈命令、辅助触点反馈和母线电压曲线。命令归零不能排除触点粘连或电容残压，判据按当季规则和安全规程核对。'
  },
  {
    id:'cooling', system:'powertrain', stage:3,
    ask:'散热器要向空气排出 12 kW 热量。允许空气升温 15 K，空气比热取 1 kJ/(kg·K)。稳态下至少需要多少空气穿过芯体？',
    options:['0.18 kg/s','1.25 kg/s','0.80 kg/s'], answer:2,
    point:'是否分清空气侧温升、冷却液温降和风扇标称流量。',
    model:'按热平衡，12 kJ/s 除以每千克空气带走的 15 kJ，得到 0.80 kg/s。再用密度换算体积流量，对照风扇与风道阻力曲线核查实际穿芯流量。'
  },
  {
    id:'duct', system:'powertrain', stage:4,
    ask:'仿真穿芯风量比台架高三成，模型把散热器画成了一个空窗口。第一项边界修正是什么？',
    options:['用芯体压降与迎面风速的实测曲线标定阻力','将入口风速统一下调三成，使流量对齐','把出口温度固定为台架实测值'], answer:0,
    point:'模型有没有包含决定流量的主要阻力，标定后能否独立验证。',
    model:'在多个流量点测芯体前后静压差，把压降曲线写入多孔介质模型。保留一组未参与拟合的风速验证，再查密封间隙和旁通流量。'
  },
  {
    id:'bore', system:'machining', stage:3,
    ask:'图纸要求常温间隙配合。孔径为 20.000～20.021 mm，轴径为 19.980～19.993 mm。最小直径间隙是多少？',
    options:['0.041 mm','0.007 mm','0.020 mm'], answer:1,
    point:'能否从尺寸极限找出最紧装配状态，并区分直径与半径间隙。',
    model:'用最小孔减最大轴，20.000 − 19.993 = 0.007 mm，即 7 μm。最大间隙是 41 μm。还要检查形位误差、表面处理和工作温差会不会吃掉余量。'
  },
  {
    id:'pocket', system:'machining', stage:2,
    ask:'外协说立柱减重腔的内角太贵。腔深 24 mm，平面内角 R1，配对件不接触这里。你先改哪里？',
    options:['放宽腔底粗糙度，保留 R1','改用更长的同直径刀具，保持切深','检查壁厚与应力后放大内角半径，允许更粗的刀具'], answer:2,
    point:'能否把图纸上的圆角要求翻译成刀具直径和伸出量约束。',
    model:'常规立铣刀清到 R1，直径最多约 2 mm，24 mm 深腔意味着很大的长径比。放大非配合圆角后可选更粗的刀，再核对质量、干涉和加工报价。'
  },
  {
    id:'paired', system:'testing', stage:1,
    ask:'换防倾杆后快了 0.3 秒，但新设定只在下午跑，赛道也更热了。明天只有四组测试，怎么排？',
    options:['按 A–B–B–A 排列，控制车手、胎况和起始载荷','先连跑两组 A，再连跑两组 B，比较最快圈','四组都跑 B，和昨天上午的 A 比平均圈速'], answer:0,
    point:'能否降低车手熟悉度和赛道随时间变化造成的混淆。',
    model:'把基准 A 放在首尾，减小近似线性时间漂移的影响。统一暖胎和有效圈标准，记录胎压与地温，比较同一弯段的时间差及离散度。若差异落在波动内，暂不判定哪组更快。'
  },
  {
    id:'sector', system:'testing', stage:3,
    ask:'两圈总用时相同。车手说新设定改善了出弯，你会在答辩屏幕上叠哪两条曲线？',
    options:['按时间叠加整圈发动机转速和水温','按距离叠加车速和累计时间差，标出弯心到下一制动点','按圈次叠加最高车速和最大横向加速度'], answer:1,
    point:'能否定位时间的得失，避免让整圈平均值掩盖局部变化。',
    model:'把两圈对齐到同一赛道位置，比较弯心至下一制动点的用时和出口车速，再找哪里丢回了这段收益。用油门和制动通道交叉检查车手操作差异。'
  },
  {
    id:'decision', system:'testing', stage:5,
    ask:'新支架轻了 160 g，台架位移却从 0.8 mm 增至 1.3 mm。原定同载荷位移上限为 1.0 mm。你会怎样答辩？',
    options:['按减重比例换算积分，支持新件直接上车','说明强度安全系数合格，用它替代位移验收','保留达标基线，说明超限原因和改版复测条件'], answer:2,
    point:'当优化收益和设计约束冲突时，能否用事先约定的指标决策。',
    model:'同载荷下新件超限 0.3 mm。先核查夹具和测量重复性，确认后保留原件，沿载荷路径改筋。下一版在相同边界下复测位移和质量，并记录放行依据。'
  }
];

function renderQuiz() {
  return `<div class="wrap page-wrap quiz">
    ${pageHeader('自测','DESIGN REVIEW / 20 QUESTIONS','静态设计答辩 <span><i>· </i>裁判快问快答</span>',
      '先口述你的判断，再选出最有依据的回答。模拟题仅供练习，规则以当季官方文件为准。','series/testing/5','设计答辩专题')}
    <div class="quiz-layout">
      <section aria-label="答题区">
        <div class="quiz-toolbar">
          <select aria-label="按系统筛选">
            <option value="all">全部系统</option>
            ${Object.entries(quizSystems).map(([slug,name])=>`<option value="${slug}">${name}</option>`).join('')}
            <option value="wrong" hidden>仅看错题</option>
          </select>
          <button class="ghost-btn" data-retry></button>
        </div>
        <div class="quiz-sheet"></div>
      </section>
      <aside aria-label="薄弱系统统计">
        <div class="quiz-totals"></div>
        <div class="quiz-legend">各系统错题 <span>错题 / 题量</span></div>
        <div class="quiz-bars"></div>
        <div class="quiz-key"><span>答对</span><span>答错</span><span>未答</span></div>
        <div class="quiz-reset">
          <small>按最近一次作答统计 · 本机保存</small>
          <button data-reset-quiz aria-expanded="false">重置记录</button>
          <button data-clear-quiz hidden>确认清空答题记录</button>
        </div>
      </aside>
    </div>
  </div>`;
}

const quizKey = 'fl_judge_quiz';
function readQuizProgress() {
  const answers = {};
  let saved;
  try { saved = JSON.parse(localStorage.getItem(quizKey)); } catch { saved = null; }
  for (const q of judgeQuestions) {
    const value = saved?.[q.id];
    if (Number.isInteger(value) && value >= 0 && value < q.options.length) answers[q.id] = value;
  }
  return answers;
}

function mountQuiz() {
  const root = $('.quiz');
  const sheet = $('.quiz-sheet');
  const filter = $('.quiz select');
  const retry = $('.quiz [data-retry]');
  const reset = $('[data-reset-quiz]');
  const clear = $('[data-clear-quiz]');
  const answers = readQuizProgress();
  let round, index;
  const unanswered = q => answers[q.id] === undefined;
  const wrong = q => !unanswered(q) && answers[q.id] !== q.answer;

  function confirmReset(open) {
    clear.hidden = !open;
    reset.setAttribute('aria-expanded', String(open));
    reset.textContent = open ? '取消重置' : '重置记录';
  }

  function stats() {
    const count = Object.keys(answers).length;
    const errors = judgeQuestions.filter(wrong).length;
    $('.quiz-totals').innerHTML = `<h2>答题记录</h2><span>已答 <b>${count}</b> / ${judgeQuestions.length}</span>`;
    $('.quiz-bars').innerHTML = Object.entries(quizSystems).map(([slug,name]) => {
      const group = judgeQuestions.filter(q=>q.system===slug);
      const misses = group.filter(wrong).length;
      return `<button data-system="${slug}" aria-pressed="${filter.value===slug}" aria-label="${name}，共 ${group.length} 题，答错 ${misses} 题，未答 ${group.filter(unanswered).length} 题">
        ${name}<span>${group.map(q=>`<i class="${unanswered(q)?'':wrong(q)?'miss':'hit'}"></i>`).join('')}</span>
        <b class="${misses?'miss':''}">${misses} / ${group.length}</b></button>`;
    }).join('');
    retry.textContent = `重做错题（${errors}）`;
    retry.disabled = !errors;
    reset.disabled = !count;
    confirmReset(false);
  }

  function start(mode, focus = true) {
    filter.value = mode;
    const pool = judgeQuestions.filter(q=>mode==='all' || q.system===mode);
    // 固定本轮题目，订正后统计立即减少，但不会跳过下一道错题。
    round = mode==='wrong' ? judgeQuestions.filter(wrong) : pool.filter(unanswered);
    if (!round.length) round = pool;
    index = 0;
    stats();
    showQuestion(focus);
  }

  function showQuestion(focus) {
    const q = round[index];
    if (!q) {
      const correct = round.length - round.filter(wrong).length;
      sheet.innerHTML = `<h2 tabindex="-1">本轮完成 · 答对 ${correct} / ${round.length} 题</h2>
        <p>${correct===round.length?'试着合上解析，把设计依据和验证方法讲给队友听。':'重做错题时，先说出上次判断漏掉的条件。'}</p>
        <button class="primary" data-again>${filter.value==='wrong'?'返回全部系统':'再练一轮'} →</button>`;
    } else {
      sheet.innerHTML = `<div class="quiz-meta"><strong>${quizSystems[q.system]}</strong>单选
          <span>本轮 ${pad(index+1)} / ${pad(round.length)}</span></div>
        <h2 tabindex="-1">${q.ask}</h2>
        <div class="quiz-options">${q.options.map((s,i)=>`<button data-choice="${i}"><b>${'ABC'[i]}</b>${s}</button>`).join('')}</div>
        <div class="quiz-feedback"></div>`;
    }
    if (focus) {
      sheet.querySelector('h2').focus({preventScroll:true});
      sheet.scrollIntoView({block:'nearest',behavior:'instant'});
    }
  }

  function answer(choice) {
    const q = round[index];
    answers[q.id] = choice;
    try { localStorage.setItem(quizKey, JSON.stringify(answers)); }
    catch { toast('本机存储不可用，答题记录仅在当前页面有效'); }
    stats();
    $$('.quiz-options button').forEach((b,i) => {
      b.disabled = true;
      if (i === q.answer || i === choice) {
        b.className = i===q.answer ? 'hit' : 'miss';
        b.insertAdjacentHTML('beforeend', `<strong>${i===q.answer?'✓':'✕'}</strong>`);
      }
    });
    const link = q.stage ? 'series/'+q.system+'/'+q.stage : 'calc/'+q.calc;
    const title = q.stage ? '动画专题 · '+seriesWorkflows[q.system].stages[q.stage-1].shortTitle : '计算器 · '+tools[q.calc][1];
    const feedback = $('.quiz-feedback');
    feedback.innerHTML = `<h3 tabindex="-1" class="${wrong(q)?'miss':'hit'}">${wrong(q)?'答错了':'回答正确'} · 正确答案 ${'ABC'[q.answer]}</h3>
      <p><b>裁判考什么</b>${q.point}</p>
      <p><b>工程高分答法</b>${q.model}</p>
      <div><a href="#${link}">直达${title} →</a>
        <button class="primary" data-next>${index+1===round.length?'查看本轮结果':'下一题'} →</button></div>`;
    feedback.querySelector('h3').focus({preventScroll:true});
    feedback.scrollIntoView({block:'nearest',behavior:'instant'});
  }

  filter.onchange = () => start(filter.value);
  retry.onclick = () => start('wrong');
  reset.onclick = () => confirmReset(clear.hidden);
  clear.onclick = () => {
    try { localStorage.removeItem(quizKey); }
    catch { toast('无法清空本机答题记录'); return; }
    for (const id of Object.keys(answers)) delete answers[id];
    start('all');
  };
  root.onclick = e => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    if (b.dataset.system) start(b.dataset.system);
    if (b.dataset.choice !== undefined) answer(Number(b.dataset.choice));
    if (b.hasAttribute('data-next')) { index++; showQuestion(true); }
    if (b.hasAttribute('data-again')) start(filter.value==='wrong'?'all':filter.value);
  };
  start('all', false);
}
