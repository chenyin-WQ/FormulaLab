// 只绘制已校验的输入和 tools 返回的读数。图形压缩大跨度数值，标尺保留实际单位。
const calcVisuals = (() => {
  const fmt = (n, digits = 1) => n >= 1e5 || (n > 0 && n < 10 ** -digits)
    ? n.toExponential(1) : +n.toFixed(digits);
  const path = (d, color = 'blue', width = 3, fill = 'none') =>
    `<path d="${d}" stroke="var(--${color})" stroke-width="${width}" fill="${fill}" stroke-linejoin="round"/>`;
  const box = (x,y,w,h,color,opacity = 1) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--${color})" opacity="${opacity}"/>`;
  const dot = (x,y,r,color,fill = 'bg') =>
    `<circle cx="${x}" cy="${y}" r="${r}" stroke="var(--${color})" stroke-width="4" fill="var(--${fill})"/>`;
  const label = (x,y,text,color = 'ink',anchor = 'middle') =>
    `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="var(--${color})">${text}</text>`;
  function arrow(x,y,angle,length,color = 'red') {
    if (!length) return '';
    const head = Math.min(14,length);
    return `<g transform="translate(${x} ${y}) rotate(${angle})">
      ${box(0,-3,length-head,6,color)}
      ${path(`M${length} 0l-${head} -8v16Z`,color,1,`var(--${color})`)}
    </g>`;
  }
  // 分段色带与读数共用同一坐标系，越界时指针停在端点。
  function ruler(x,y,w,value,lo,hi,segments) {
    const pos = n => x + w * Math.max(0, Math.min(1, (n-lo)/(hi-lo)));
    const mark = pos(value);
    return segments.map(([end,c],i) => {
      const start = pos(i ? segments[i-1][0] : lo);
      return box(start,y,pos(end)-start,14,c);
    }).join('') + path(`M${mark-9} ${y-17}h18l-9 13Z`,'ink',2,'var(--ink)') +
      path(`M${mark} ${y}v20`,'ink',3);
  }

  function axles([,L], [reading,front,rear], braking = false) {
    const lift = front == null;
    const wheelbase = 270 + 80 * Math.tanh((L-1600)/480);
    const a = 205 - wheelbase/2, b = a + wheelbase;
    const wheel = x => dot(x,132,26,'ink','surface') + dot(x,132,13,'blue') + dot(x,132,3,'blue','blue');
    const car = `<g transform="rotate(${lift ? -6 : 0} ${a} 132)">
      ${path(`M${a-43} 137l9-15 130-24 25 3 22 13h28l20-30 34 12L${b+12} 121v16Z`,
        'blue',3,'var(--surface)')}
      ${path(`M${a-46} 139h36M${a+46} 133l48-26 39 26 41-15 22 15H${a+46}M${a+169} 109l11-41 12 22M${b} 119l12-38h22m-38 0h39v10h-39Z`)}
      ${wheel(a)}${wheel(b)}</g>`;
    const bar = (x,load,name,c) => {
      const pct = 100*load/(front+rear);
      const share = pct>0 && pct<.1 ? '&lt;0.1' : +pct.toFixed(1);
      const h = 124*load/Math.max(3000,front,rear);
      return box(x-24,48,48,124,c,.11) + box(x-24,172-h,48,h,c) +
        label(x,33,`${load>0 && load<1 ? '&lt;1' : Math.round(load)} N`,c) + label(x,212,`${name} ${share}%`,c);
    };
    const base = path('M14 159H398','muted',2) + car +
      path(`M${a} 169v25m0-12H${b}m0-13v25`,'blue',2) + label(205,222,`轴距 ${fmt(L)} mm`,'blue');
    if (lift) return base + label(205,34,'后轮离地风险','red') +
      label(520,101,'后轴 ≤ 0 N','red') + label(520,146,'模型失效','red');
    const loads = bar(465,front,'前','blue') + bar(579,rear,'后','green');
    if (braking) return base + loads + arrow(349,55,180,285*reading/(reading+400)) +
      label(205,32,`前移 ΔF  ${fmt(reading)} N`,'red');
    const cog = a + wheelbase * reading/L;
    return base + loads + path(`M${cog} 50V159`,'red',2) + dot(cog,92,15,'red') +
      path(`M${cog-23} 92h46M${cog} 69v46`,'red') + label(Math.max(118,Math.min(289,cog)),34,`CoG  ${fmt(reading)} mm`,'red');
  }

  function torsion([F,d,angle],[k]) {
    const x = 165, half = 97 + 26*Math.tanh((d-1200)/600);
    const rotation = 13*angle/(angle+1.5), len = 62*F/(F+400);
    const frame = `M${x-half} 126l40-51H${x+half-40}l40 51-37 38H${x-half+37}Z`;
    return label(x,32,`θ ${fmt(angle,3)}° · 形变示意`) +
      `<g stroke-dasharray="7 6">${path(frame,'muted',2)}</g>
      <g transform="rotate(${rotation} 165 126)">
        ${path(frame,'blue',5)}${path(`M${x-half+40} 75l${2*half-77} 89M${x+half-40} 75l-${2*half-77} 89`)}
        ${dot(x,126,7,'blue')}${dot(x-half,126,5,'red')}${dot(x+half,126,5,'red')}
      </g>` +
      arrow(x-half,126-half*Math.sin(rotation*Math.PI/180),-90,len) +
      arrow(x+half,126+half*Math.sin(rotation*Math.PI/180),90,len) +
      label(24,78,'+F','red') + label(307,185,'−F','red') + label(x,222,`±${fmt(F)} N`,'red') +
      label(485,60,'扭转刚度') + label(485,100,`${fmt(k)} N·m/°`,'blue') +
      ruler(360,143,248,k,0,3000,[[800,'warn'],[2200,'green'],[3000,'blue']]) +
      label(360,193,'0','ink','start') + label(608,193,'3000+','ink','end');
  }

  function suspension([m],[f,k]) {
    const top = 72 + 75*m*9.81/(m*9.81+25*k);
    let coil = `M104 ${top}v7`;
    for (let i=0;i<13;i++) coil += `L${i%2 ? 133 : 75} ${top+8+(175-top)*i/12}`;
    return box(36,top-45,136,45,'blue',.14) +
      path(`M36 ${top}h136v-45H36Z`) + label(104,top-15,`${fmt(m)} kg`,'blue') +
      path(coil+'L104 191v7','red',4) + path('M32 199H176m-132 0-13 15m40-15-13 15m40-15-13 15m40-15-13 15m40-15-13 15m37-15-13 15') +
      label(420,40,`偏频  ${fmt(f,2)} Hz`,'blue') +
      label(420,76,`轮心刚度  ${fmt(k,2)} N/mm`) +
      ruler(216,121,400,f,1,5,[[1.8,'warn'],[3,'green'],[4.5,'blue'],[5,'red']]) +
      label(255,174,'偏软','warn') + label(356,174,'无空套合理','green') +
      label(490,174,'强空套','blue') + label(587,174,'过硬','red') +
      [1.8,3,4.5].map(n=>label(216+100*(n-1),217,n)).join('');
  }

  function speed([rpm,...gear],[v]) {
    const maxN = Math.max(15000,rpm);
    // 即使当前为零转速，也用同一计算器求曲线端点。
    const end = tools[4][7](maxN,...gear)[0][1];
    const maxV = Math.max(160, v*1.15);
    const y = n => 192 - 142*n/maxV;
    const px = 54 + 340*rpm/maxN, py = y(v);
    return box(54,y(130),340,y(95)-y(130),'green',.21) +
      path('M54 43V192H400','ink',2) +
      path(`M54 192L${54+340*Math.min(1,maxV/end)} ${y(Math.min(maxV,end))}`,'blue',5) +
      `<g stroke-dasharray="6 5">${path(`M54 ${py}H${px}V192`,'red',2)}</g>` + dot(px,py,8,'red','surface') +
      label(24,29,`v · ${fmt(maxV,0)} km/h`,'ink','start') + label(38,222,'0') +
      label(397,222,`n · ${maxN} rpm`,'ink','end') +
      label(516,57,`${fmt(rpm)} rpm`,'red') + label(516,94,`${fmt(v,2)} km/h`,'blue') +
      label(516,159,'常用极速','green') + label(516,196,'95–130 km/h','green');
  }

  function logging(values,[mb,rate]) {
    const c = mb < 5 ? 'muted' : mb <= 50 ? 'green' : mb <= 150 ? 'blue' : 'red';
    const fill = 106*Math.min(1,mb/1000);
    return path('M42 21H148L182 55V217H42Z','blue',4,'var(--surface)') +
      [56,76,96,116,136].map(x=>box(x,33,12,27,'warn')).join('') +
      box(54,98,116,106,c,.1) + box(54,204-fill,116,fill,c,.6) +
      label(112,90,'SD · 1 GB','blue') + label(112,144,`${fmt(mb/10,2)}%`,c) +
      label(112,184,mb>1000 ? '超容量' : '已占用',c) +
      label(419,36,`写入  ${fmt(rate,2)} kB/s`,'blue') +
      box(228,55,380,13,'blue',.14) + box(228,55,380*rate/(rate+32),13,'blue') +
      label(419,110,`记录  ${fmt(mb,2)} MB`,c) +
      ruler(228,146,380,mb,0,200,[[5,'muted'],[50,'green'],[150,'blue'],[200,'red']]) +
      label(276,200,'5–50','green') + label(418,200,'50–150','blue') + label(560,200,'>150','red');
  }

  function aero(values,[down,drag]) {
    const ld = drag > 0 ? down/drag : null;
    const length = force => 123*force/(force+320);
    return path('M24 64Q53 44 142 65L286 47Q221 85 112 94Q35 100 24 64Z','blue',4,'var(--surface)') +
      path('M35 69Q91 94 260 56','muted',1.5) + arrow(135,73,90,length(down)) +
      arrow(135,73,0,length(drag),'blue') + dot(135,73,4,'ink','ink') +
      label(161,31,`阻力  ${fmt(drag)} N`,'blue') + label(161,225,`下压力  ${fmt(down)} N`,'red') +
      `<g stroke-dasharray="6 4">${path(`M29 ${73+length(118)}H310`,'green',2)}</g>` +
      label(229,139,'12 kg 自重','green') + label(229,171,'≈ 118 N','green') +
      label(477,60,'气动效率') + label(477,102,ld == null ? 'L/D  —' : `L/D  ${fmt(ld,2)}`,'blue') +
      (ld == null ? label(477,166,'阻力为零','warn') :
        ruler(347,146,260,ld,0,4,[[1.8,'warn'],[3,'green'],[4,'blue']]) +
        label(347,194,'0') + label(464,194,'1.8') + label(542,194,'3') + label(607,194,'4+'));
  }

  function skidpad([radius],[g,speed]) {
    const r = 46 + 45*radius/(radius+10);
    const x = 121 + r;
    return `<circle cx="121" cy="115" r="${r}" fill="none" stroke="var(--line)" stroke-width="28"/>
      <circle cx="121" cy="115" r="${r}" fill="none" stroke="var(--muted)" stroke-width="2" stroke-dasharray="9 7"/>` +
      path('M110 115h22M121 104v22','ink',2) +
      box(x-10,94,20,42,'blue') + box(x-7,100,14,8,'surface') +
      arrow(x,94,-90,85*speed/(speed+24),'blue') + arrow(x,115,180,r*g/(g+.55)) +
      label(121,226,`R ${fmt(radius,2)} m`) + label(435,42,`切向速度  ${fmt(speed)} km/h`,'blue') +
      label(435,83,`向心加速度  ${fmt(g,2)} g`,'red') +
      ruler(264,126,346,g,.5,2.2,[[1.1,'warn'],[1.2,'muted'],[1.7,'green'],[2.2,'blue']]) +
      label(319,184,'磨合','warn') + label(473,184,'常见热熔胎','green') + label(473,218,'1.2–1.7 g','green');
  }

  const diagrams = [
    ['suspension',2,axles], ['chassis',6,torsion], ['suspension',5,suspension],
    ['braking',1,(v,r)=>axles(v,r,true)], ['braking',5,speed],
    ['ev',6,logging], ['aero',1,aero], ['suspension',6,skidpad]
  ];
  function card(i) {
    if (!diagrams[i]) return '';
    const [slug,stage] = diagrams[i];
    const wf = seriesWorkflows[slug];
    return `<figure class="calc-visual">
      <svg viewBox="0 0 640 240" data-calc-visual="${i}" role="img" aria-label="${tools[i][1]}示意图"></svg>
      <figcaption><span>${wf.shortName} · ${wf.stages[stage-1].shortTitle}</span>
        <a class="chip-link" href="#series/${slug}/${stage}">配套全流程动画专题 →</a>
      </figcaption></figure>`;
  }
  function update(i,values,rows,validFields) {
    const svg = $('[data-calc-visual]');
    if (!svg) return;
    // 制动模型在后轴卸载时抛错，此时只画警示，不外推轴荷。
    svg.innerHTML = rows || (i === 3 && validFields)
      ? diagrams[i][2](values, rows ? rows.map(row=>row[1]) : [])
      : label(320,128,'请检查输入参数','red');
  }
  return {card,update};
})();
