// build.py embeds the same JSON used by scripts/import_video.py.
const importedKey = 'fl_imported_videos';
const importCatalog = [...Object.values(seriesWorkflows).flatMap(wf=>wf.videos),
  ...videos.filter(v=>!videoToSeriesStage[v.bv]).map(v=>({...v,aid:v.aid || importRules.catalogAids[v.bv]}))];
const importAttr = value => escapeText(String(value ?? '')).replaceAll('"','&quot;');

function importIdentity(bv, aid, shortUrl) {
  if (/^BV[A-Za-z0-9]{10}$/.test(bv)) return 'https://www.bilibili.com/video/' + bv;
  if (Number.isSafeInteger(aid) && aid > 0) return 'https://www.bilibili.com/video/av' + aid;
  return /^https:\/\/b23\.tv\/[A-Za-z0-9_-]+$/.test(shortUrl) ? shortUrl : '';
}

function getImportedVideos() {
  try {
    const items = JSON.parse(localStorage.getItem(importedKey) || '[]');
    return items.filter(v => v && ['title','bv','shortUrl','uploader','seriesGroup','durationText'].every(k=>typeof v[k]==='string') &&
      (!v.bv || /^BV[A-Za-z0-9]{10}$/.test(v.bv)) && v.canonicalUrl &&
      v.canonicalUrl === importIdentity(v.bv,v.aid,v.shortUrl) &&
      Number.isInteger(v.stage) && (v.targetSeries === 'standalone' ? v.stage === 0 :
        Object.hasOwn(seriesWorkflows,v.targetSeries) && seriesWorkflows[v.targetSeries].stages[v.stage-1]) &&
      (v.durationSec === null || Number.isSafeInteger(v.durationSec)));
  } catch { return []; }
}

function writeImports(items) {
  try {
    if (items.length) localStorage.setItem(importedKey, JSON.stringify(items));
    else localStorage.removeItem(importedKey);
    return true;
  } catch {
    toast('本机存储不可用，请导出 JSON 保存。');
    return false;
  }
}

function removeImport(url) {
  return writeImports(getImportedVideos().filter(v=>v.canonicalUrl !== url));
}

function removeImportButton(v) {
  return `<button data-remove-import="${v.canonicalUrl}" aria-label="删除 ${importAttr(v.title)}">删除</button>`;
}

function classifyVideo(title, uploader = '') {
  const episode = title.match(new RegExp(importRules.episode,'i'))?.[0] || '';
  const seriesGroup = importRules.groups.find(([pattern]) => new RegExp(pattern,'i').test(title+' '+uploader))?.[1] || '本地导入';
  let targetSeries = 'standalone', stage = 0, chapter = 1;
  const tags = new Set();
  for (const [slug,n,pattern] of importRules.stages) {
    const found = title.match(new RegExp(pattern,'gi')) || [];
    if (found.length && !tags.size) {
      targetSeries = slug;
      stage = n;
      chapter = importRules.stageChapters[slug][n-1];
    }
    found.forEach(tag=>tags.add(tag));
  }
  if (!tags.size) {
    for (const [n,pattern] of importRules.chapters) {
      const found = title.match(new RegExp(pattern,'gi'));
      if (found) {
        chapter = n;
        found.forEach(tag=>tags.add(tag));
        break;
      }
    }
  }
  const seasonStage = importRules.seasonStages[Number(episode.match(/\d+/)?.[0])-1];
  if (title.includes('赛博算命') && seasonStage) {
    targetSeries = 'aero';
    chapter = 9;
    stage = seasonStage;
  }
  return {episode,seriesGroup,targetSeries,stage,chapter,tags:[...tags]};
}

function analyzeVideoInput(raw) {
  const catalog = [...importCatalog,...getImportedVideos()];
  const results = new Map();
  let pending = '';
  for (const line of raw.split(/\r?\n/)) {
    let start = 0;
    for (const match of line.matchAll(new RegExp(importRules.token,'gi'))) {
      const prefix = line.slice(start,match.index).trim() || pending;
      pending = '';
      start = match.index + match[0].length;
      const caption = (prefix.match(/【(.+)】/)?.[1] ?? (/[?&=/]/.test(prefix) ? '' : prefix))
        .replace(/\s*[-–—]?\s*哔哩哔哩\s*$/,'').trim();
      let bv = match[1] ? 'BV'+match[1].slice(2) : '';
      let aid = Number(match[2]) || null;
      const shortUrl = match[3] ? 'https://b23.tv/'+match[3] : '';
      const known = catalog.find(v => (bv && bv===v.bv) || (aid && aid===v.aid) ||
        (shortUrl && (shortUrl===v.shortUrl || (caption && caption===v.title))));
      bv = known?.bv || bv;
      aid = known?.aid || aid;
      const canonicalUrl = importIdentity(bv,aid,shortUrl);
      if (results.has(canonicalUrl)) continue;
      const title = known?.title || caption;
      const uploader = known?.uploader || '';
      const info = classifyVideo(title,uploader);
      const wfStage = videoToSeriesStage[bv];
      const targetSeries = wfStage?.slug || known?.targetSeries || info.targetSeries;
      results.set(canonicalUrl, {...info,bv,aid,shortUrl,canonicalUrl,title,uploader,targetSeries,
        chapter:known?.chapter || (wfStage ? importRules.stageChapters[targetSeries][wfStage.id-1] : info.chapter),
        stage:wfStage?.id ?? known?.stage ?? info.stage, seriesGroup:known?.seriesGroup || info.seriesGroup,
        durationText:known?.durationText || '', durationSec:known?.durationSec || null, notes:known?.notes || '',
        existing:!!known});
    }
    if (!start && line.trim()) pending = line.trim();
  }
  return [...results.values()];
}

function importSuggestions(v) {
  const score = x => (x.chapter===v.chapter ? 10 : 0) +
    (videoToSeriesStage[x.bv]?.slug===v.targetSeries && videoToSeriesStage[x.bv]?.id===v.stage ? 6 : 0) +
    v.tags.filter(t=>[x.title,...x.tags,x.editorNote].join(' ').toLowerCase().includes(t.toLowerCase())).length*3;
  const related = videos.filter(x=>x.bv!==v.bv).sort((a,b)=>score(b)-score(a)).slice(0,3);
  return `<p>${v.episode ? '集数 '+escapeText(v.episode)+' · ' : ''}${v.tags.length ? escapeText(v.tags.join(' / ')) : '关键词不足，请补充标题或手动选择'}
    · <a href="#chapter/${v.chapter}">原书第 ${v.chapter} 章 · ${chapterName(v.chapter)} ↗</a></p>
    <div class="related-imports">${related.map(x=>`<a href="#watch/${x.id}">${escapeText(x.title)} ↗</a>`).join('')}</div>`;
}

function importStages(slug, stage) {
  return seriesWorkflows[slug]?.stages.map(s=>`<option value="${s.id}" ${s.id===stage?'selected':''}>${s.code} · ${s.title}</option>`).join('') ||
    '<option value="0">独立视频</option>';
}

function importCard(v,i) {
  const field = (name,label,placeholder='',wide=false) =>
    `<label class="${wide?'wide':''}">${label}<input name="${name}" value="${importAttr(v[name])}" placeholder="${placeholder}" maxlength="300"></label>`;
  return `<form class="import-preview" data-source="${importAttr(JSON.stringify(v))}">
    <h3>${pad(i+1)} · <span>${v.existing?'站内已有':'全新待导入'}</span> <small>${v.shortUrl || v.bv || 'av'+v.aid}</small></h3>
    <div class="import-fields">
      ${field('title','视频标题','填写标题以自动推荐专题',true)}
      ${field('uploader','UP 主','待补') }${field('durationText','时长','分:秒 或 时:分:秒')}
      <label>目标专题<select name="targetSeries">${[...Object.values(seriesWorkflows).map(w=>[w.slug,w.shortName]),['standalone','独立视频']].map(([val,label])=>
        `<option value="${val}" ${val===v.targetSeries?'selected':''}>${label}</option>`).join('')}</select></label>
      <label>对应阶段<select name="stage">${importStages(v.targetSeries,v.stage)}</select></label>
      ${field('seriesGroup','合集名称')}${field('notes','备注','例如，复查模型边界条件')}
    </div>
    <div class="import-suggestions">${importSuggestions(v)}</div>
    <div class="import-actions"><button class="primary" type="submit" ${v.existing?'disabled':''}>保存到本地合集</button>
      <button type="button" data-export-one>导出 JSON</button>
      <button type="button" data-cli>复制 CLI 解析命令</button></div>
  </form>`;
}

function importDestination(v) {
  return v.targetSeries==='standalone' ? '#import' : `#series/${v.targetSeries}/${v.stage}`;
}

function importStrip() {
  const items = getImportedVideos();
  return items.length ? `<div class="import-strip"><a href="#import">我的本地导入 (${items.length})</a>
    ${items.map(v=>`<a href="${importDestination(v)}">${escapeText(v.title)}</a>`).join('')}</div>` : '';
}

function importLibrary() {
  const items = getImportedVideos();
  return `<h2>我的本地导入库 · ${items.length}</h2>${items.length ?
    `<div class="import-actions"><button data-export-all>导出全部 JSON</button><button data-clear-imports>清空本地导入</button></div>
    ${items.map(v=>`<div class="series-video"><div><strong>${escapeText(v.title)}</strong>
      <small>${escapeText([v.seriesGroup,v.uploader,v.durationText,v.notes].filter(Boolean).join(' · '))}</small></div>
      <div>${v.stage ? `<a href="${importDestination(v)}">${seriesWorkflows[v.targetSeries].shortName} · 阶段 ${pad(v.stage)} ↗</a>` : ''}
      <a href="${v.canonicalUrl}" target="_blank" rel="noopener noreferrer">B 站原帖 ↗</a>${removeImportButton(v)}</div></div>`).join('')}` :
    '<p>还没有本地视频。保存后可从这里跳转到对应专题，也可以导出备份。</p>'}`;
}

function renderImporter() {
  return `<div class="wrap page-wrap importer">
    ${pageHeader('视频·导入','LINK IMPORTER / OFFLINE ANALYZER','快速导入与分析 B 站视频',
      '粘贴分享文案或视频编号，按标题匹配原书章节和设计阶段。记录仅保存在当前浏览器。','videos','视频课堂')}
    <section class="import-box">
      <label for="importInput">分享文案或链接 <small>可一次粘贴多条，建议每行一条</small></label>
      <textarea id="importInput" rows="4" placeholder="【视频标题-哔哩哔哩】 https://b23.tv/…&#10;也支持 BV 号、av 号和完整视频链接"></textarea>
      <div class="import-actions"><button class="primary" data-analyze>立即分析</button><button data-example>填入示例</button><button data-reset-input>清空</button>
      <output id="importStatus" aria-live="polite"></output></div>
      <p>离线模式不会访问 B 站。短链只保留地址，真实时长、UP 主与官方合集可用 CLI 联网查询。</p>
    </section>
    <div id="importResults"></div>
    <section class="imported-library">${importLibrary()}</section></div>`;
}

function exportImports(data) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  a.download = 'formula-lab-videos.json';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}

function readImportCard(form) {
  const v = JSON.parse(form.dataset.source);
  const fields = Object.fromEntries([...new FormData(form)].map(([k,s])=>[k,s.trim()]));
  const {title,uploader,durationText,targetSeries} = fields;
  if (durationText && !/^(?:\d{1,3}:)?[0-5]?\d:[0-5]\d$/.test(durationText)) {
    toast('请按 12:34 或 01:02:03 填写时长');
    form.elements.durationText.focus();
    return;
  }
  const durationSec = durationText ? durationText.split(':').reduce((n,s)=>60*n+Number(s),0) : null;
  const info = classifyVideo(title,uploader);
  const chapter = targetSeries==='standalone' ? (title===v.title ? v.chapter : info.chapter) : importRules.stageChapters[targetSeries][Number(fields.stage)-1];
  return {...v,...fields,title:title || v.bv || v.shortUrl || 'av'+v.aid,seriesGroup:fields.seriesGroup || '本地导入',
    stage:Number(fields.stage),chapter,durationSec,episode:info.episode,tags:info.tags};
}

function mountImporter(signal) {
  const root = $('.importer');
  const input = $('#importInput');
  const results = $('#importResults');
  const status = $('#importStatus');
  function refreshLibrary() {
    $('.imported-library').innerHTML = importLibrary();
    for (const form of $$('.import-preview')) {
      const v = JSON.parse(form.dataset.source);
      const known = analyzeVideoInput(v.canonicalUrl)[0].existing;
      form.querySelector('[type=submit]').disabled = known;
      form.querySelector('h3 span').textContent = known?'站内已有':'全新待导入';
    }
  }
  root.addEventListener('change',e=>{
    const form = e.target.form;
    if (!form) return;
    const fields = form.elements;
    if (e.target.name==='title') {
      const info = classifyVideo(fields.title.value,fields.uploader.value);
      fields.targetSeries.value = info.targetSeries;
      fields.stage.innerHTML = importStages(info.targetSeries,info.stage);
      fields.seriesGroup.value = info.seriesGroup;
    } else if (e.target.name==='targetSeries') {
      fields.stage.innerHTML = importStages(fields.targetSeries.value,1);
    }
    const v = readImportCard(form);
    if (v) form.querySelector('.import-suggestions').innerHTML = importSuggestions(v);
  },{signal});
  root.addEventListener('submit',e=>{
    e.preventDefault();
    const v = readImportCard(e.target);
    if (!v) return;
    if (analyzeVideoInput(v.canonicalUrl)[0].existing) return toast('站内已有此视频');
    if (writeImports([v,...getImportedVideos()])) {
      refreshLibrary();
      toast('已保存到本地合集');
    }
  },{signal});
  root.addEventListener('click',async e=>{
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('example' in d || 'resetInput' in d) {
      input.value = 'example' in d ? '【车架夹具设计练习-哔哩哔哩】 https://b23.tv/demoFixture\nBV1aByXzAEPe' : '';
      results.replaceChildren();
      status.value = input.value ? '示例短链仅供离线演示' : '';
      input.focus();
    }
    if ('analyze' in d) {
      const items = analyzeVideoInput(input.value);
      status.value = items.length ? `识别 ${items.length} 条 · 新增候选 ${items.filter(v=>!v.existing).length} 条` : '未识别到有效的 BV、av 或 b23.tv 短链';
      results.innerHTML = items.map(importCard).join('');
    }
    if ('exportAll' in d) exportImports(getImportedVideos());
    if ('exportOne' in d) {
      const v = readImportCard(b.form);
      if (v) exportImports([v]);
    }
    if ('cli' in d) {
      const v = JSON.parse(b.form.dataset.source);
      const cmd = `python scripts/import_video.py "${v.shortUrl || v.canonicalUrl}"`;
      try { await navigator.clipboard.writeText(cmd); toast('已复制联网解析命令'); }
      catch { window.prompt('请复制命令',cmd); }
    }
    if (d.removeImport && removeImport(d.removeImport)) refreshLibrary();
    if ('clearImports' in d && confirm('清空本机全部导入记录？此操作无法撤销。') && writeImports([])) refreshLibrary();
  },{signal});
}
