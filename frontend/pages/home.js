// 首页：暗底工作室 Hero（4 张倾斜玻璃态支柱卡）+ 新手 3 路分流 + 赛车结构透视台 + 10 大系统卷册
function renderHome() {
  const verifiedArtCount = articles.length;
  const count = n => `<b data-count="${n}" style="min-width:${String(n).length}ch">${n}</b>`;
  return `
  <section class="studio-hero" aria-label="方程式工坊主视觉">
    <div class="studio-bg" style="background-image:url(garage.webp)"></div>
    <canvas id="windTunnelCanvas" aria-hidden="true"></canvas>
    <div class="studio-grid"></div>
    <div class="wrap studio-inner">
      <div class="studio-pill"><b>FORMULA LAB</b><span>大学生方程式赛车设计 · 新手百科手账</span></div>
      <h1 class="studio-title">方程式工坊 <em>Formula Lab</em></h1>
      <p class="studio-sub">从总布置到赛道测试，<a style="color:inherit;text-decoration:underline" href="#study">按设计任务入门 →</a></p>
      <div class="studio-stats tabular">
        <span><i></i>原书 ${count(guides.length)} 章 · ${count(toc.length)} 节目录</span>
        <span><i></i>中文精读 ${count(verifiedArtCount)} 篇</span>
        <span><i></i>${tools.length} 个试算器 · 2 张交互图</span>
        <span><i></i>视频 ${count(videos.length)} 条 · 旧版 S 级候选 ${count(topVideos.length)} 条</span>
      </div>
      <button class="studio-search" data-act="search">
        ${icon('search', 18)}
        <span>搜设计任务、规则条号或 BV 号</span>
        <kbd>Ctrl K</kbd>
        <b>${icon('arrow-right', 18)}</b>
      </button>

      <div class="pillars">
        <a class="pillar" href="#articles">
          <div class="pillar-top"><span class="pillar-num">壹 · 精读</span><small>${verifiedArtCount} 篇含原稿复核</small></div>
          <h3>小白入门精读</h3>
          <ul class="pillar-mini">
            <li><span>整车设计 10 大优先级</span><span class="mini-badge soft">零基础</span></li>
            <li><span>速度翻倍与尾翼下压力</span><span class="mini-badge">算例</span></li>
            <li><span>新手该不该装尾翼？</span><span class="mini-badge soft">空动</span></li>
          </ul>
          <span class="pillar-foot">进入精读文章库 ${icon('arrow-right', 14)}</span>
        </a>

        <a class="pillar" href="#tools">
          <div class="pillar-top"><span class="pillar-num">贰 · 试算</span><small>9 工具 + 2 图</small></div>
          <h3>工程计算与权衡</h3>
          <ul class="pillar-mini">
            <li><span>轮胎载荷敏感性交互图</span><span class="mini-badge">交互</span></li>
            <li><span>悬架偏频与轮心刚度</span><span class="mini-badge soft">标尺</span></li>
            <li><span>空套下压力与增重量级</span><span class="mini-badge soft">权衡</span></li>
          </ul>
          <span class="pillar-foot">打开工程计算台 ${icon('arrow-right', 14)}</span>
        </a>

        <a class="pillar" href="#library">
          <div class="pillar-top"><span class="pillar-num">叁 · 卷册</span><small>10 卷 ${toc.length} 节</small></div>
          <h3>原书与设计专题</h3>
          <ul class="pillar-mini">
            <li><span>卷壹 · 总布与人机样架</span><span class="mini-badge soft">1.1–1.5</span></li>
            <li><span>卷贰 · 车架刚度与焊接</span><span class="mini-badge soft">2.1–2.5</span></li>
            <li><span>卷肆 · 悬架几何与转向</span><span class="mini-badge soft">4.1–4.7</span></li>
          </ul>
          <span class="pillar-foot">翻阅原书 10 大专题 ${icon('arrow-right', 14)}</span>
        </a>

        <a class="pillar" href="#videos">
          <div class="pillar-top"><span class="pillar-num">肆 · 视频</span><small>${videos.length} 条 · S 级 ${topVideos.length} 条</small></div>
          <h3>车队视频阶梯榜</h3>
          <ul class="pillar-mini">
            ${topVideos.slice(0,3).map(v => `<li><span>#${pad(v.overallRank)}　${v.tags[0]}</span><span class="mini-badge">${v.qualityScore} 分</span></li>`).join('')}
          </ul>
          <span class="pillar-foot">查看全部视频 ${icon('arrow-right',14)}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="wrap prep-dashboard" aria-label="我的 FSAE 备赛控制台">
    <h2>我的 FSAE 备赛控制台</h2>
    <div aria-live="polite">${prepLinks()}</div>
  </section>

  ${renderBulletins()}

  <section class="wrap sec">
    ${secHead('先选路线', 'QUICK START ROUTES', '刚进车队不知道从哪下手？按你的阶段选一条路线', '从车架开始，沿车轮、选管和制造走到交付。也可单独查制动和轮边。', 'study', '按设计任务入门')}
    <div class="route-grid">
      <div class="route-card">
        <div class="route-cover" style="background-image:var(--img-route-1);background-position:center 36%"><span>ROUTE 01</span></div>
        <span class="route-tag">其一 · 零基础萌新</span>
        <h3>还没分专业组 / 刚入队第 1 周</h3>
        <p>先搞懂比赛怎么赢、车队怎么运转、为什么读规则比画图更重要，建立整车大局观。</p>
        <div class="route-links">
          <a href="#exam"><span>抢车号 · 2026规则复习手册</span>${icon('arrow-right', 14)}</a>
          <a href="#onboarding"><span>新队员 7 天零基础入队路线图</span>${icon('arrow-right', 14)}</a>
          <a href="#article/0"><span>${pad(articles[0].order)}. 整车设计的 10 大优先级</span>${icon('arrow-right', 14)}</a>
          <a href="#article/1"><span>${pad(articles[1].order)}. 新队伍怎么活过第一年？</span>${icon('arrow-right', 14)}</a>
          <a href="#import"><span>＋ 快速导入分析视频</span>${icon('arrow-right', 14)}</a>
          <a href="#chapter/1"><span>原书卷壹 · 整车总布置与人机</span>${icon('arrow-right', 14)}</a>
          <a href="ergo.html" target="_blank" rel="noopener"><span>专项 · 人机座舱、安全带与头枕 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="tire.html" target="_blank" rel="noopener"><span>专项 · 轮胎特性与胎压窗口 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="telemetry.html" target="_blank" rel="noopener"><span>专项 · 赛道遥测与数采分析 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="drivetrain.html" target="_blank" rel="noopener"><span>专项 · 驱动传动与半轴校核 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="stiffness.html" target="_blank" rel="noopener"><span>专项 · 车架扭刚与焊缝疲劳 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="pitops.html" target="_blank" rel="noopener"><span>专项 · P 房运维与耐久换手 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="mastery.html" target="_blank" rel="noopener"><span>总控 · 整车工程 24 项全景矩阵 ↗</span>${icon('arrow-right', 14)}</a>
        </div>
      </div>
      <div class="route-card">
        <div class="route-cover" style="background-image:var(--img-route-2);background-position:center 50%"><span>ROUTE 02</span></div>
        <span class="route-tag">其二 · 机械与底盘组</span>
        <h3>车架 / 悬架 / 轮胎 / 制动</h3>
        <p>先定车手与踏板，再查车轮扫掠。空间留够后，复算杆件并交接加工图。</p>
        <div class="route-links">
          <a href="#study"><span>五项设计任务 · 从依据到验收</span>${icon('arrow-right', 14)}</a>
          <a href="layout.html"  target="_blank" rel="noopener"><span>实训 · 车架总布置 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="suspension.html" target="_blank" rel="noopener"><span>双叉臂硬点与选簧 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="review.html" target="_blank" rel="noopener"><span>跨组设计评审与交接 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="partflow.html" target="_blank" rel="noopener">实训 · 真实零件设计到加工全流程 ↗</a>
          <a href="#study/sections/design"><span>实训 · 侧防撞直杆选型与校核</span>${icon('arrow-right', 14)}</a>
          <a href="#study/brake"><span>实训 · 制动时前轴增载多少</span>${icon('arrow-right', 14)}</a>
          <a href="#series/suspension"><span>专题：轮胎与双叉臂悬架（14 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#series"><span>${Object.keys(seriesWorkflows).length} 大专题 · 查看学习进度</span>${icon('arrow-right', 14)}</a>
          <a href="#series/chassis"><span>专题：车架设计全流程（${seriesWorkflows.chassis.videos.length} 视频 · 8 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#calc/2"><span>工具：悬架偏频 + 经验标尺</span>${icon('arrow-right', 14)}</a>
          <a href="composites.html" target="_blank" rel="noopener"><span>专项 · 复材夹层 SES 与工艺 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="electronics.html" target="_blank" rel="noopener"><span>专项 · 低压线束、CAN 与数采 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="scrut.html" target="_blank" rel="noopener"><span>专项 · 赛场车检六关记录表 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="workshop.html" target="_blank" rel="noopener"><span>专项 · 紧固件、公差与焊缝轴承 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="autonomous.html" target="_blank" rel="noopener"><span>专项 · 无人驾驶感知、EBS 与 ASSI ↗</span>${icon('arrow-right', 14)}</a>
          <a href="steering.html" target="_blank" rel="noopener"><span>专项 · 阿克曼转向与跳动转向 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="iad.html" target="_blank" rel="noopener"><span>专项 · 缓冲吸能与防侵板（IAD） ↗</span>${icon('arrow-right', 14)}</a>
        </div>
      </div>
      <div class="route-card">
        <div class="route-cover" style="background-image:var(--img-route-3);background-position:center 35%"><span>ROUTE 03</span></div>
        <span class="route-tag">其三 · 空动 / 电控 / 答辩</span>
        <h3>套件验证 / 测试数采 / 静态答辩</h3>
        <p>比较尾翼下压力、阻力及增重，学会核算采样率与记录容量，并掌握裁判的提问逻辑。</p>
        <div class="route-links">
          <a href="#series/braking"><span>专题：制动与轮边（9 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#series/ev"><span>专题：电车三电与电气车检（15 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#series/aero"><span>专题：空动套件全流程（11 视频 · 6 阶段动画）</span>${icon('arrow-right', 14)}</a>
          <a href="#article/7"><span>${pad(articles[7].order)}. 新手到底该不该装尾翼？</span>${icon('arrow-right', 14)}</a>
          <a href="#study/logger"><span>实训 · 采样率与记录容量</span>${icon('arrow-right', 14)}</a>
          <a href="#series/testing/5"><span>设计答辩 · 用证据解释方案</span>${icon('arrow-right', 14)}</a>
          <a href="evpack.html" target="_blank" rel="noopener"><span>实训 · 电车三电与高压安全回路 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="aero.html" target="_blank" rel="noopener"><span>实训 · 空气动力学与规则包络 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="brake.html" target="_blank" rel="noopener"><span>实训 · 制动液压与抱死车检 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="powertrain.html" target="_blank" rel="noopener"><span>实训 · 动力齿比与冷却热平衡 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="testing.html" target="_blank" rel="noopener"><span>实训 · 赛道动态计分与胎温诊断 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="static.html" target="_blank" rel="noopener"><span>实训 · 静态三赛与千分策略 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="thermal.html" target="_blank" rel="noopener"><span>专项 · 电池包热管理与 60 °C 红线 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="intake.html" target="_blank" rel="noopener"><span>专项 · 进气限流与喷油标定 ↗</span>${icon('arrow-right', 14)}</a>
          <a href="weight.html" target="_blank" rel="noopener"><span>专项 · 整车称重与角重配平 ↗</span>${icon('arrow-right', 14)}</a>
        </div>
      </div>
    </div>
  </section>

  <section class="wrap sec">
    ${secHead('整车透视', 'INTERACTIVE ANATOMY', '点选车身关键部位，直达对应系统与工具', '图版固定在档案亮纸底上，深浅模式下均保持真实车身涂装质感。')}
    <div class="anatomy-card">
      <div class="plate">
        <div class="plate-grid"></div>
        <div class="stage" id="anatomyStage">
          <img class="car" src="${getComputedStyle(document.documentElement).getPropertyValue('--img-car').trim().slice(5,-2)}" width="1672" height="941" alt="红白涂装 27 号大学生方程式赛车透视图">
          <svg class="lines" viewBox="0 0 1000 563" aria-hidden="true">
            <path d="M512 127 L434 56 H292 M210 308 L142 222 H42 M643 389 L772 478 H925 M105 426 L68 486 H18 M780 96 L832 54 H960"/>
          </svg>
          ${[
            [2, '车架结构', 51.2, 22.56, 29.2, 9.8],
            [4, '悬架系统', 21.0, 54.7, 4.2, 39.2],
            [7, '轮边与制动', 64.3, 69.1, 77.2, 84.8],
            [9, '前翼与空动', 10.5, 75.7, 1.8, 86.4],
            [9, '尾翼与扩散', 78.0, 17.0, 83.2, 9.6]
          ].map(([num, label, x, y, l, t]) =>
            `<a class="tag" href="#chapter/${num}" style="--x:${x}%;--y:${y}%;--l:${l}%;--t:${t}%"><span>${label} ${icon('arrow-up-right', 12)}</span><i></i></a>`
          ).join('')}
        </div>
        <div class="plate-key">
          <svg viewBox="0 0 72 54" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M34 5v24L11 42m7 0h-7l3-7M30 11l4-6 4 6M34 29l24 12-3-7m3 7-8 1"/>
            <g fill="currentColor" stroke="none"><text x="0" y="52">+X</text><text x="55" y="52">+Y</text><text x="40" y="10">+Z</text></g>
          </svg>
          <b>SAE J670 · +X 前进 / +Y 左 / +Z 上</b>
          <span>FS SPEC · WB 1550–1600mm · TRACK ~1200mm · CGz ~280mm</span>
        </div>
        <div class="plate-tools">
          <button data-act="tags" aria-pressed="true">${icon('crosshair', 14)} 标注</button>
          <button data-act="zoom" aria-label="查看大图">${icon('expand', 14)} 大图</button>
        </div>
      </div>
      <div class="anatomy-side">
        <div class="eyebrow">CHASSIS EXPLORER</div>
        <h3>五大高频设计核心区</h3>
        <p>点击图中红点或下方索引，直接跳转对应卷册的名词词典、原书页码与设计任务。</p>
        <div class="hotspot-list">
          <a href="#chapter/2"><span><em>02</em>车架结构与 SES 合规</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/4"><span><em>04</em>双叉臂悬架与转向几何</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/5"><span><em>05</em>制动载荷转移与双回路</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/7"><span><em>07</em>传动链、差速器与轮边</span>${icon('arrow-up-right', 15)}</a>
          <a href="#chapter/9"><span><em>09</em>前翼、尾翼与扩散器空动</span>${icon('arrow-up-right', 15)}</a>
        </div>
        <div class="anatomy-tip">提示：赛车示意图由 AI 生成，仅用于系统认知与结构导览，不可直接用于下料或加工。</div>
      </div>
    </div>
  </section>

  <section class="wrap sec home-picks">
    ${secHead('编辑精选', 'VIDEO CLASSROOM', '旧版筛选候选 Top 3', '旧版元数据筛选，不代表内容质量已验证。', 'videos', '查看视频总榜')}
    ${podium()}
  </section>

  <section class="wrap sec">
    ${secHead('十卷全览', 'DESIGN MONOGRAPH · VOL 01–10', '全书 10 大系统卷册', '对应桌面《大学生方程式赛车设计》全部 186 个小节，附每章白话词典与检查表。', 'library', '完整目录')}
    ${pitWall(true)}
    <div class="topic-grid">
      ${guides.map(([name, en], i) => {
        const meta = chapterMeta[i];
        const secCount = chapterContents(i + 1).length;
        const done = progressOf(i + 1);
        return `<a class="topic-card" href="#chapter/${i + 1}">
          <div class="topic-cover" style="background-image:var(--img-vol-${pad(i+1)})"><span class="volume-number">${pad(i+1)}</span></div>
          <div class="topic-card-top">
            <span class="topic-stamp">${meta.stamp}</span>
            ${done === 3 ? techPass : icon('arrow-up-right', 15)}
          </div>
          <h3>${name}</h3>
          <small>${en.toUpperCase()}</small>
          <div class="topic-meta tabular">${secCount} 节${done ? ` · 已完成 ${done}/3` : ''}</div>
        </a>`;
      }).join('')}
    </div>
  </section>

  <section class="wrap sec scrut-section" aria-label="车检实景与准入红线">
    ${secHead('车检·实景', 'TECH SCRUTINEERING', '先过这四关，再谈上赛道刷圈速', '四张真实国内外方程式赛事车检与动态测试现场，点开直达规则红线与全球工具库。', 'resources', '全球核验网站库')}
    <div class="scrut-grid">
      ${scrutineeringGallery.map(s => `
        <article class="scrut-card">
          <div class="scrut-cover" style="background-image:var(--img-${s.img.replace('.webp','')});background-position:${s.pos}">
            <span>${s.badge}</span>
          </div>
          <div class="scrut-body">
            <h3>${s.title}</h3>
            <p>${s.desc}</p>
            ${s.notice
              ? `<button class="scrut-link" data-act="notice">${s.action} ${icon('arrow-right', 14)}</button>`
              : `<a class="scrut-link" href="#${s.route}">${s.action}</a>`}
          </div>
        </article>`).join('')}
    </div>
  </section>

  ${machiningStrip()}
  <section class="wrap sec resonance" aria-label="车房共鸣">
    <span class="vstamp accent">车房·共鸣</span>
    ${[
      ['车检铁律', '没过车检的车，跑得再快也进不了赛道。', '先读规则红线与安全结构等效，再画第一个零件。', 'chapter/2'],
      ['轮胎本质', '你设计的不是悬架和车架，你是在帮四块巴掌大的橡胶干活。', '一切载荷转移与几何设定，最终都回到轮胎附着椭圆。', 'study/circle'],
      ['工程传承', '赛场上的 0.1 秒，藏在上一届留在仓库里的那本测试笔记里。', '把每次调校、每次失误和实测数采沉淀下来。', 'library']
    ].map(([label, quote, note, route], i) => `
      <a href="#${route}"><h3>${pad(i+1)} · ${label} ${icon('arrow-up-right',14)}</h3>
        <blockquote>「${quote}」</blockquote><p>${note}</p></a>`).join('')}
  </section>`;
}

function prepLinks() {
  const records = readSeriesProgress();
  const workflows = Object.values(seriesWorkflows);
  const complete = workflows.filter(wf => seriesComplete(wf, progressFor(wf, records))).length;
  const slug = Object.keys(records).reverse().find(k =>
    Object.hasOwn(seriesWorkflows, k) && progressFor(seriesWorkflows[k], records).visited.length);
  const stage = slug && progressFor(seriesWorkflows[slug], records).lastStage;
  const gates = readScrutineeringProgress();
  const nextGate = scrutGates.findIndex((_, i) => !gates.has(i+1)) + 1;
  const days = readOnboardingProgress();
  const nextDay = days.indexOf(false) + 1;
  const answered = Object.keys(readQuizProgress()).length;
  const link = (route, label, count, total, action) =>
    `<a href="#${route}"><strong>${label}</strong><b>${count}/${total}</b>
      <progress aria-label="${label}" value="${count}" max="${total}"></progress>
      <small>${action} →</small></a>`;
  return [
    link(slug ? `series/${slug}/${stage}` : 'series', '全流程专题', complete, workflows.length,
      slug ? `${seriesWorkflows[slug].shortName} · 阶段 ${pad(stage)}` : '选择专题'),
    link('library/scrut', '车检模拟', gates.size, scrutGates.length, nextGate ? `第 ${nextGate} 关` : '复查六关'),
    link(nextDay ? 'onboarding/'+nextDay : 'onboarding', '入队打卡', days.filter(Boolean).length, days.length,
      nextDay ? `第 ${nextDay} 天` : '回顾路线'),
    link('quiz', '裁判快问快答', answered, judgeQuestions.length, answered === judgeQuestions.length ? '回顾答题' : answered ? '继续答题' : '开始答题'),link('exam', '抢车号规则备考', examDone.size, examAll.length, '从规则到设计与自测')
  ].join('');
}

window.addEventListener('storage', event => {
  const panel = $('.prep-dashboard > div');
  if (panel && [null, seriesProgressKey, scrutineeringKey, onboardingKey, quizKey,'flab2.exam48.done'].includes(event.key)) {
    panel.innerHTML = prepLinks();
  }
});
