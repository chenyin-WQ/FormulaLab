// 每次替换页面时一次性释放观察器、帧回调和全局监听。
const motion = (() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  let choice = storeGet('motion', 'full');
  let controller;
  const reduced = () => root.dataset.motion === 'reduced';

  function sync() {
    root.dataset.motion = system.matches || choice === 'reduced' ? 'reduced' : 'full';
    $$('[data-set-motion]').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.setMotion === root.dataset.motion);
      b.disabled = system.matches && b.dataset.setMotion === 'full';
      b.title = b.disabled ? '系统已启用减少动态效果' : '';
    });
    if (controller) mount(false);
  }
  system.addEventListener('change', sync);
  $$('[data-set-motion]').forEach(b => b.addEventListener('click', () => {
    choice = b.dataset.setMotion;
    storeSet('motion', choice);
    sync();
  }));
  sync();

  function mount(route = true) {
    controller?.abort();
    controller = new AbortController();
    const {signal} = controller;
    if ($(".explainer")) mountExplainer(signal, reduced());
    if ($('.watch-mini-diagram')) mountMiniDiagrams(signal, reduced());
    if ($('.series-studio')) mountSeriesStudio(signal, reduced());
    if ($('.instrument-lab')) mountInstrumentsLab(signal, reduced());
    if ($('#importInput')) mountImporter(signal);
    const hero = $('.studio-hero');
    if (hero) {
      attachBulletins(signal);
      bindHotspots(signal);
      windTunnel(hero, signal);
      if (route && !reduced()) countUp(signal);
    }
    const main = $('main');
    main.classList.remove('route-in');
    if (reduced()) {
      $$('.reveal').forEach(el => el.classList.add('is-visible'));
      return;
    }
    if (route) {
      void main.offsetWidth;
      main.classList.add('route-in');
    }
    reveal(signal);
    if (fine.matches) $$('.pillar,.podium-card').forEach(el => tilt(el, signal));
  }

  function reveal(signal) {
    const cards = $$('.sec-head,.bulletin-stage,.anatomy-card,.route-card,.article-card,.video-card,.topic-card,.grid-2 > .panel-row');
    if (!cards.length) return;
    // 默认可见。只为实际进入视口的卡片播放一次入场，观察器失效也不会隐藏正文。
    const observer = new IntersectionObserver(entries => {
      const groups = new Map();
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting || signal.aborted) continue;
        observer.unobserve(target);
        const group = target.parentElement;
        const order = groups.get(group) || 0;
        groups.set(group, order+1);
        target.style.setProperty('--delay', Math.min(order,6)*55+'ms');
        target.classList.add('is-visible','entering');
        setTimeout(() => target.classList.remove('entering'), 800);
      }
    });
    for (const el of cards) {
      el.classList.add('reveal');
      const box = el.getBoundingClientRect();
      if (box.top < innerHeight && box.bottom > 0) el.classList.add('is-visible');
      else observer.observe(el);
    }
    signal.addEventListener('abort', () => {
      observer.disconnect();
      cards.forEach(el => el.classList.remove('entering'));
    });
  }

  function tilt(el, signal) {
    const reset = () => el.classList.remove('is-tilted');
    el.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      const ratio = n => Math.max(0, Math.min(1, n));
      const x = ratio((e.clientX-r.left)/r.width), y = ratio((e.clientY-r.top)/r.height);
      el.style.setProperty('--mx', x*100+'%');
      el.style.setProperty('--my', y*100+'%');
      el.style.setProperty('--rx', (0.5-y)*5+'deg');
      el.style.setProperty('--ry', (x-0.5)*5+'deg');
      el.classList.add('is-tilted');
    }, {signal});
    el.addEventListener('pointerleave', reset, {signal});
    signal.addEventListener('abort', reset);
  }

  function countUp(signal) {
    const numbers = $$('.studio-stats [data-count]');
    const start = performance.now();
    let frame;
    function update(now) {
      const t = Math.min(1, Math.max(0, (now-start)/750));
      for (const el of numbers) {
        const n = t === 1 ? el.dataset.count : String(Math.floor(el.dataset.count * (1-2**(-10*t))));
        if (el.textContent !== n) el.textContent = n;
      }
      if (t < 1) frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    signal.addEventListener('abort', () => {
      cancelAnimationFrame(frame);
      numbers.forEach(el => el.textContent = el.dataset.count);
    });
  }

  function bindHotspots(signal) {
    const dots = $$('.stage .tag'), rows = $$('.hotspot-list a');
    // 轮边与制动共用一个点，前后翼共用一行。
    const links = [[0],[1],[2,3],[4],[4]];
    const set = (active, fromDot) => {
      dots.forEach((dot,i) => dot.classList.toggle('is-linked', fromDot ? i === active : links[i].includes(active)));
      rows.forEach((row,i) => row.classList.toggle('is-linked', fromDot ? links[active].includes(i) : i === active));
    };
    for (const group of [dots, rows]) group.forEach((el,i) => {
      for (const type of ['pointerenter','focus']) el.addEventListener(type, () => set(i, group === dots), {signal});
      for (const type of ['pointerleave','blur']) el.addEventListener(type, () => set(-1, false), {signal});
    });
  }

  function windTunnel(hero, signal) {
    const canvas = $('#windTunnelCanvas'), ctx = canvas.getContext('2d');
    if (!ctx) return;
    const bg = $('.studio-bg');
    let width, height, dpr, frame, last, time = 0, visible = true;
    let px = 0, py = 0, tx = 0, ty = 0, near = 0, inside = false;
    const still = reduced();
    const bell = x => Math.exp(-x*x);
    function draw() {
      ctx.clearRect(0,0,width,height);
      const cool = root.dataset.accent === 'indigo';
      const h = Math.min(height, 830);
      const mx = width*(px+1)/2, my = height*(py+1)/2;
      const dye = ctx.createLinearGradient(0,0,width,0);
      dye.addColorStop(0,cool ? '#7bc4ff' : '#ff8a65');
      dye.addColorStop(1,cool ? '#a6d8ff' : '#e8c48d');
      // Draw two tapered washes first, sharing the telemetry lines' airflow.
      for (let layer=-2; layer<16; layer++) {
        const brush = layer < 0;
        const i = brush ? (layer === -2 ? 5.5 : 11.5) : layer;
        const accent = i === 4 || i === 9 || i === 13;
        const y0 = h*(.115 + i*.046);
        const lift = h*(.025 + .17*bell((i-8)/5));
        const yAt = x => {
          const u = x/width;
          const profile = .32*bell((u-.43)/.15) + bell((u-.74)/.21);
          const wave = Math.sin(u*10 - time*1.2 + i*.42)*3 + Math.sin(u*18-time*1.8+i)*1.4;
          const y = y0 - lift*profile + (brush ? 3*Math.sin(u*7-time*.7+i) : wave);
          const dy = (y-my)/60;
          return y + near*25*dy*bell(dy)*bell((x-mx)/125);
        };
        if (brush) {
          ctx.fillStyle = dye;
          ctx.globalAlpha = .11;
          ctx.beginPath();
          const edge = [];
          for (let x=0; x<width+12; x+=12) {
            const u = x/width, y = yAt(x);
            const r = 1.25-.35*u+2.5*bell((u-.5-.16*Math.sin(time*.6+i))/.21);
            ctx.lineTo(x,y-r);
            edge.push(y+r);
          }
          for (let j=edge.length-1; j>=0; j--) ctx.lineTo(j*12,edge[j]);
          ctx.fill();
          continue;
        }
        ctx.strokeStyle = accent ? (cool ? '#70bbff' : i === 9 ? '#ff684b' : '#ffc478') : '#f0f5ff';
        ctx.lineWidth = accent ? 1.25 : .85;
        ctx.globalAlpha = accent ? .39 : .12 + (i%3)*.034;
        ctx.beginPath();
        for (let x=0; x<width+8; x+=8) ctx.lineTo(x,yAt(x));
        ctx.stroke();
        // 两束长度不一的烟迹沿同一条流线前进。
        for (let k=0; k<2; k++) {
          const x = ((time*(.11+i%5*.018) + i*.381 + k*.496)%1)*(width+100);
          const len = k ? 14 : 55;
          for (let j=0; j<5; j++) {
            const a = x-len+j*len/5, b = a+len/5;
            ctx.globalAlpha = (j+1)*(accent ? .11 : .075);
            ctx.beginPath();
            ctx.moveTo(a,yAt(a));
            ctx.lineTo(b,yAt(b));
            ctx.stroke();
          }
        }
      }
    }

    function tick(now) {
      const dt = Math.min((now-last)/1000, .05);
      last = now;
      time += dt;
      const ease = 1 - Math.exp(-7*dt);
      px += (tx-px)*ease;
      py += (ty-py)*ease;
      near += (Number(inside)-near)*ease;
      bg.style.translate = `${-px*10}px ${-py*10}px`;
      draw();
      frame = requestAnimationFrame(tick);
    }
    function resume() {
      cancelAnimationFrame(frame);
      const run = !still && visible && !document.hidden;
      hero.classList.toggle('is-paused', !run);
      if (run) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function resize() {
      const scale = Math.min(2, devicePixelRatio || 1);
      if (signal.aborted || !canvas.clientWidth || !canvas.clientHeight) return;
      if (width === canvas.clientWidth && height === canvas.clientHeight && dpr === scale) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      dpr = scale;
      canvas.width = Math.round(width*dpr);
      canvas.height = Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      draw();
    }
    resize();
    const size = new ResizeObserver(resize);
    size.observe(hero);
    window.addEventListener('resize', resize, {signal});
    const viewport = new IntersectionObserver(([entry]) => {
      if (signal.aborted) return;
      visible = entry.isIntersecting;
      resume();
    });
    viewport.observe(hero);
    const color = new MutationObserver(draw);
    color.observe(root,{attributes:true,attributeFilter:['data-accent']});
    document.addEventListener('visibilitychange', resume, {signal});
    if (!still && fine.matches) {
      hero.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const rect = hero.getBoundingClientRect();
        tx = 2*(e.clientX-rect.left)/width-1;
        ty = 2*(e.clientY-rect.top)/height-1;
        inside = true;
      }, {signal});
      hero.addEventListener('pointerleave', () => { inside = false; tx = ty = 0; }, {signal});
    }
    resume();
    signal.addEventListener('abort', () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      viewport.disconnect();
      color.disconnect();
      bg.style.removeProperty('translate');
    });
  }

  return {mount, reduced};
})();
