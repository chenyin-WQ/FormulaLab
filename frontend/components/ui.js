// 全局状态、辅助函数与通用 UI 组件
'use strict';
const $ = q => document.querySelector(q);
const $$ = q => [...document.querySelectorAll(q)];
const icon = (name, n = 18) =>
  `<svg class="ico" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ''}</svg>`;
const pad = n => String(n).padStart(2, '0');
const navMap = {
  home: '首页',
  articles: '精读文章',
  library: '原书专题',
  machining: '机加工艺',
  tools: '工程计算',
  videos: '视频课堂',
  exam: '规则备考'
};
const marks = ['car', 'box', 'gauge', 'activity', 'disc-3', 'thermometer', 'settings', 'cpu', 'wind', 'flag'];
const chapterName = n => guides[n - 1][0];
const chapterContents = n => toc.filter(t => parseInt(t[0]) === n);
const refSection = id => toc.find(t => t[0] === id);
const biliUrl = v => 'https://www.bilibili.com/video/' + v.bv + '/';

let toastTimer, currentCalc = 0, latestCsv = null;
let activeArticleCat = '全部';
let activeSiteCat = '全部';
let articleSort = '推荐阅读顺序';
const videoFilter = { view: '阶梯总榜', system: '全部', level: '全部', tier: '全部' };
const videoById = new Map(videos.map(v => [v.id, v]));
const topVideos = videos.filter(v => v.tier.startsWith('S'));
const escapeText = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
let activeNoticeTab = 'rules';
let activeNoticeId = 'rule-01';

function toast(msg) {
  clearTimeout(toastTimer);
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  toastTimer = setTimeout(() => { el.textContent = ''; }, 2400);
}
function storeGet(key, fallback) {
  try { return JSON.parse(localStorage.getItem('flab2.' + key)) ?? fallback; } catch { return fallback; }
}
function storeSet(key, val) {
  try { localStorage.setItem('flab2.' + key, JSON.stringify(val)); return true; } catch { return false; }
}

const saved = new Set(storeGet('saved', []));
const reviews = storeGet('reviews', {});
const noticeSeen = storeGet('noticeSeen', false);

const progressOf = n => guides[n - 1].slice(4).filter(([id]) => reviews[id]?.done).length;

function starBtn(key) {
  const on = saved.has(key);
  return `<button class="star ${on ? 'on' : ''}" data-save="${key}" aria-pressed="${on}" aria-label="${on ? '取消收藏' : '收藏'}" title="${on ? '取消收藏' : '收藏'}">${icon('bookmark', 17)}</button>`;
}

function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  storeSet('theme', mode);
  const btn = $('[data-act="theme"]');
  if (btn) {
    btn.innerHTML = icon(mode === 'dark' ? 'sun' : 'moon', 18);
    btn.title = mode === 'dark' ? '切换为图纸暖纸（浅色）' : '切换为碳纤夜墨（深色）';
    btn.setAttribute('aria-label', btn.title);
  }
  $$('[data-set-theme]').forEach(el => el.setAttribute('aria-pressed', el.dataset.setTheme === mode));
}

function setAccent(accent) {
  document.documentElement.dataset.accent = accent;
  storeSet('accent', accent);
  $$('[data-set-accent]').forEach(el => el.setAttribute('aria-pressed', el.dataset.setAccent === accent));
}

function setMenu(open) {
  const h = $('header');
  if (!h) return;
  h.classList.toggle('open', open);
  const btn = $('.hamburger');
  if (btn) {
    btn.innerHTML = icon(open ? 'x' : 'menu', 19);
    btn.setAttribute('aria-expanded', open);
    btn.setAttribute('aria-label', open ? '关闭菜单' : '展开菜单');
  }
}

function secHead(stamp, eyebrow, title, desc, to = '', moreText = '') {
  return `<div class="sec-head">
    <div class="sec-head-left">
      <span class="vstamp">${stamp}</span>
      <div>
        <div class="eyebrow">${eyebrow}</div>
        <h2>${title}</h2>
        ${desc ? `<p>${desc}</p>` : ''}
      </div>
    </div>
    ${to ? `<a class="more-link" href="#${to}">${moreText} ${icon('arrow-right', 15)}</a>` : ''}
  </div>`;
}

function pageHeader(stamp, eyebrow, title, desc, back = 'home', backLabel = '首页', rightHtml = '') {
  return `<a class="crumb" href="#${back}">${icon('arrow-left', 15)} 返回${backLabel}</a>
  <div class="page-header">
    <div class="page-header-left">
      <span class="vstamp accent">${stamp}</span>
      <div>
        <div class="eyebrow">${eyebrow}</div>
        <h1>${title}</h1>
        <p class="page-lead">${desc}</p>
      </div>
    </div>
    ${rightHtml ? `<div class="page-actions">${rightHtml}</div>` : ''}
  </div>`;
}

function listRow(url, heading, desc, mark) {
  return `<div class="row"><a href="#${url}">${url.startsWith('chapter/') ? `<span class="volume-thumb" style="background-image:var(--img-vol-${pad(url.split('/')[1])})"></span>` : `<span class="mark">${icon(mark, 19)}</span>`}<span><strong>${heading}</strong><small>${desc}</small></span>${icon('chevron-right', 16)}</a>${starBtn(url)}</div>`;
}

function toolRow(i) {
  const [n, name, g, , fields] = tools[i];
  return `<div class="panel-row">${listRow('calc/' + i, name, chapterName(n) + ' · ' + fields.map(x => x[0].split('（')[0]).join(' / '), g)}</div>`;
}

// 构建全局搜索索引（覆盖 6 大内容池）
const searchIndex = [
  ['instruments','测量仪器与量具动画实验室','机加工艺',`${instruments.length} 大仪器 · 10:1 量具选型`,'计量 公差 量具选型 10:1'],
  ...instruments.map(t=>['instruments/'+t.id,t.name,t.kind==='machine'?'车间加工':'量具动画',t.task,t.keywords,t.id.replaceAll('-',' ')]),
  ["exam","抢车号规则复习手册","规则备考",examBook.chapters.length+"章 · "+examBook.chapters.flatMap(g=>g.cards).length+"知识点 · "+examBook.quiz.length+"原创模拟题","抢车号 规则 备考 电子书 微信读书"],
  ...examBook.chapters.flatMap(g=>g.cards.map(c=>["exam/"+g.id+"/"+c.id,c.title,"规则备考",c.key,c.refs.map(r=>r.id).join(" ")+" "+c.why+" "+c.trap+" "+(c.detail||"")])),
  ['quiz','静态设计答辩 · 裁判快问快答','答辩自测','8 大系统 · 20 道模拟题 · 错题重做','quiz 快问快答 静态答辩 模拟答辩 错题本 刷题'],
  ['onboarding','新队员 7 天零基础入队通关路线图','学习路线','每天三步，完成自检后打卡','7天 七天 新人 萌新 打卡'],
  ['series','全流程专题合集','视频课堂','车架 · 空动 · 悬架 · 电车 · 制动与轮边 · 机加工艺','全部专题 系列动画 工作室'],
  ['import','快速导入与分析 B 站视频','视频课堂','离线解析 · 本地合集','导入分析 粘贴链接 b23.tv 分享文案 BV av'],
  ...Object.values(seriesWorkflows).flatMap(wf => [
    ['series/' + wf.slug, wf.title, '系列专题', `${wf.videos.length} 条视频 · ${wf.stages.length} 阶段交互动画`,
      ['braking','machining','testing','powertrain'].includes(wf.slug) ? wf.stages.map(s=>s.keywords).join(' ') :
      wf.slug === 'ev' ? '电车三电 安全回路 SDC TSAL 预充电 AIR BMS IMD BSPD APPS VCU DBC Fury 淋雨测试' :
      wf.slug === 'suspension' ? '悬架 轮胎 双叉臂 OptimumG 开赛车的工程师 Pat Clarke ADAMS' : wf.slug === 'aero' ? '空动全流程 赛博算命 战术二狗子' : '车架全流程 系列合集 莞翎'],
    ...wf.stages.map(s => ['series/' + wf.slug + '/' + s.id, s.title, '系列专题', s.code + ' · ' + s.phase,
      [s.keywords, ...wf.videos.filter(v => v.stage === s.id).map(v => [v.bv,v.uploader,v.title,v.role].join(' '))].join(' ')])
  ]),
  ...machiningGuides.map(g => ['machining/' + g.id, g.title, '机加工艺', g.layer + ' · ' + g.layerTitle,
    [g.subtitle, g.summary, ...g.fsaeParts, ...g.rules.flatMap(Object.values)].join(' ')]),
  ...machTables.map((t,i) => ['machining/table' + i, t.title, '工程速查', '机加工艺', t.rows.flat().join(' ')]),
  ...articles.map((a, i) => ['article/' + i, a.title, '精读文章', `${a.category} · ${a.level} · ${a.readMin} 分钟`, a.subtitle + ' ' + a.tags.join(' ') + ' ' + a.summary]),
  ...guides.map(([name, en, desc, kw, ...tasks], i) => ['chapter/' + (i + 1), name, '原书专题', `${chapterMeta[i].stamp} · ${desc}`, kw + ' ' + en + ' ' + tasks.flat().join(' ')]),
  ...tools.map(([n, name, , id, , formula, desc], i) => ['calc/' + i, name, '工程计算', chapterName(n) + ' · ' + id, desc + ' ' + formula]),
  ...videos.map(v => ['watch/' + v.id, escapeText(v.title), ({BV19BuC6BEHE:'L2 片段',BV1tf4y1F7RL:'待逐段核验',BV1VH4y1P72u:'待逐段核验'})[v.bv]||'视频索引', `旧档 ${v.tier} · ${chapterName(v.chapter)} · ${escapeText(v.uploader)}`, [v.bv, v.aid ? 'av'+v.aid : '', v.userPick ? '用户推荐' : '', videoExplainers[v.bv] ? '互动图解 互动动画图解' : '', v.level, v.tags.join(' '), v.editorNote].join(' ')]),
  ...toc.map(([id, name, p]) => ['chapter/' + parseInt(id) + '/' + id, name, '原书目录', `${id} · PDF 第 ${p} 页`, chapterName(parseInt(id))]),
  ...sources.map(([t, d], i) => ['resources/' + i, t, '参考资料', d, '']),
  ...curatedSites.map(s => ['resources/' + s.id, s.name, '全球网站', `${s.cat} · ${s.cost} · ${s.domain}`, `${s.bestFor} ${s.summary} ${s.howToUse}`])
];
