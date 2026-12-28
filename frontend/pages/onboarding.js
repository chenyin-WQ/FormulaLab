const onboardingDays = [
  ['看懂比赛与造车优先级', 25, '给第一辆车排出三件最先要做的事。',
    [['article/0','读设计优先级'], ['article/1','看新队第一年'], ['exam/A','查规则与报名']],
    '能向队友解释，为什么先把车安全地跑完，再谈圈速。'],
  ['车架保护笼与 5 秒逃生', 35, '找出保护车手的结构，梳理离开座舱的动作。',
    [['series/chassis/1','认保护笼'], ['watch/50','看座舱安全讲解'], ['exam/TS/T5.1.1','查检测板与逃生']],
    '能指着车架说出哪里保护头部，并讲清 5 秒内怎么脱身。'],
  ['轮胎抓地与载荷转移', 25, '分清静止时的轴荷和刹车时的载荷变化。',
    [['study/brake','复算制动前轴增载'], ['series/suspension/1','看摩擦圆'], ['calc/0','移动质心']],
    '能说出刹车时哪根轴更吃力，为什么猛刹时更难转弯。'],
  ['双叉臂几何、摇臂与偏频', 30, '沿着车轮、摇臂和弹簧追踪一次悬架压缩。',
    [['series/suspension/3','找瞬心'], ['series/suspension/5','看摇臂杠杆比'], ['calc/2','试算偏频']],
    '能画出车轮上跳时摇臂怎么转，并解释弹簧变硬后偏频怎么变。'],
  ['制动安全红线与轮边传动', 30, '把前后制动力分配和轮边零件的装配要求联系起来。',
    [['series/braking/2','看液压分配'], ['calc/3','算制动载荷转移'], ['series/machining/3','查轮边配合公差']],
    '能解释后轮先抱死的风险，并指出轮边图纸上一处要标公差的配合。'],
  ['空套取舍与电车安全回路', 25, '判断尾翼值不值得装，找出安全回路的断开点。',
    [['exam/TT/T9.3.1','查空套尺寸红线'], ['series/aero/5','看压力中心'], ['series/ev/2','电/无人车专项：追踪安全回路']],
    '能说出尾翼增加的两项成本，并解释串联回路断一处会怎样。'],
  ['动力散热、车检通关与答辩思维', 40, '用一次模拟车检和一组散热数据练习答辩。',
    [['series/powertrain/3','估算散热风量'], ['library','练车检模拟器'], ['series/testing/5','练设计答辩']],
    '能说出一项车检失败后的整改办法，再用数据解释散热器为什么选这么大。']
];

function renderOnboarding() {
  return `<div class="wrap page-wrap rookie">
    ${pageHeader('入队','ROOKIE ROADMAP','新队员 7 天<span>零基础</span>入队通关路线图','每天完成三个动作，合上资料讲给队友听。能讲清楚就打卡，进度保存在本机。','series','全部专题')}
    <div class="rookie-summary">
      <output aria-live="polite"></output>
      <progress max="7" aria-label="入队打卡进度"></progress>
      <button type="button" data-reset-rookie aria-expanded="false">重置打卡</button>
      <button type="button" data-clear-rookie hidden>确认清空打卡</button>
    </div>
    ${onboardingDays.map(([title, minutes, goal, links, check], i) => `
      <section class="rookie-day">
        <div><strong>DAY ${pad(i+1)}</strong><small>约 ${minutes} 分钟</small></div>
        <div><h2>${title}</h2><p>${goal}</p>
          <div class="rookie-links">${links.map(([route,label]) => `<a href="#${route}">${label} →</a>`).join('')}</div>
          <p><b>自检</b> ${check}</p>
        </div>
        <label><input type="checkbox" aria-label="第 ${i+1} 天打卡">打卡</label>
      </section>`).join('')}
    <div class="rookie-links"><a href="#quiz">静态设计答辩 · 裁判快问快答（20 题）→</a></div>
    <details><summary>拓展练习 · 9 个实时计算器</summary>
      ${tools.map(([,name],i)=>`<a href="#calc/${i}">${name}</a>`).join('')}
    </details>
    <details><summary>延伸阅读 · ${readingOrder.length} 篇</summary>
      ${readingOrder.map(i=>`<a href="#article/${i}">${escapeText(articles[i].title)}</a>`).join('')}
    </details>
  </div>`;
}

const onboardingKey = 'fl_onboarding';
function readOnboardingProgress() {
  let saved;
  try { saved = JSON.parse(localStorage.getItem(onboardingKey)); } catch { saved = null; }
  return onboardingDays.map((_, i) => Array.isArray(saved) && saved[i] === true);
}

function mountOnboarding() {
  const boxes = $$('.rookie-day input');
  const reset = $('[data-reset-rookie]');
  const clear = $('[data-clear-rookie]');
  const saved = readOnboardingProgress();
  function update() {
    const count = boxes.filter(box => box.checked).length;
    $('.rookie progress').value = count;
    $('.rookie output').textContent = count + ' / 7 ' + (count === 7 ? 'ROOKIE READY ✓' : '已打卡');
    clear.hidden = true;
    reset.setAttribute('aria-expanded', 'false');
    reset.disabled = !count;
  }
  boxes.forEach((box, i) => {
    box.checked = saved[i];
    box.onchange = () => {
      update();
      try { localStorage.setItem(onboardingKey, JSON.stringify(boxes.map(b => b.checked))); }
      catch { toast('本机存储不可用，本次打卡仅在当前页面有效'); }
    };
  });
  reset.onclick = () => {
    clear.hidden = !clear.hidden;
    reset.setAttribute('aria-expanded', String(!clear.hidden));
  };
  clear.onclick = () => {
    try { localStorage.removeItem(onboardingKey); }
    catch { toast('无法清空本机打卡记录'); return; }
    boxes.forEach(box => box.checked = false);
    update();
    boxes[0].focus();
  };
  update();
}
