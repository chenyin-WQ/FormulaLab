const clockStudy=s=>Math.floor(s/60)+':'+(s%60).toFixed(2).padStart(5,'0');
const studyLink=p=>`<a href="#study/${p.id}">${p.title}</a>`;
const layoutEntry='<div class="kentry"><a href="layout.html" target="_blank" rel="noopener">车架总布置实训 ↗</a></div>';
const studyEntry=`<div class="kentry"><a href="#study">工程问题实验室 →</a> <a href="#study/sections/design">侧防撞直杆设计</a> <a href="#study/rig">扭刚试验</a> <a href="#study/clip-3">MIT 桁架板书拆解</a></div>`;
searchIndex.push(['study/sections/design','侧防撞斜杆怎么选？','工程实训','从车架中心线到截面、安装与变形校核','侧防护 侧防撞直杆 斜管 三角化 T4.27 SES'],['study','工程问题实验室','学习路线','五项设计任务 · 27 课与交接流程','车架设计'],
  ...studyProblems.map(p=>['study/'+p.id,p.title,'工程问题',p.intro,p.aliases+' '+p.math]),
  ...trussClips.map(([a,b,q,e],i)=>['study/clip-'+(i+1),q,'视频片段',clockStudy(a)+' · MIT 桁架',e]));
function rankStudy(found,term,norm){
  if(/制动计算|卡钳|踏板力|液压|等效摩擦半径|制动盘半径/.test(term)){
    const row=searchIndex.find(x=>x[0]==='watch/41');
    if(row){if(found.includes(row))found.splice(found.indexOf(row),1);found.unshift(row)}
  }
  const q=term.replace(/如何|怎样|怎么|为什么|确定|设计|计算|[？?]/g,'');
  if(q.length<2)return;
  const hits=searchIndex.filter(r=>r[2]==='工程问题'&&norm(r[1]+r[4]).includes(q));
  for(const h of hits.reverse()){
    if(found.includes(h))found.splice(found.indexOf(h),1);
    found.unshift(h);
  }
}
function studyRelated(idx){
  const links=studyProblems.filter(p=>p.articles.includes(idx)).map(studyLink);
  return links.length?'<div class="kentry">'+links.join('')+'</div>':studyEntry;
}
function renderEvidence(v){
  const cards=studyArchive[v.bv];
  return cards?`<details class="knotes"><summary>旧稿索引 · ${cards.length} 段 · ${v.bv===brakeCourse?'历史分段留档':'待逐段核验'}</summary>时间来自既有图解，不能据此判断内容质量。外站可能限制定位。${cards.map(([p,a,b,t])=>`<p><a target="_blank" rel="noopener" href="https://www.bilibili.com/video/${v.bv}/?p=${p}&amp;t=${a}">P${p} · ${clockStudy(a)}–${clockStudy(b)}　${escapeText(t)} ↗</a></p>`).join('')}</details>`:studyEntry;
}
function clipNav(){
  return trussClips.map(([a,b,q],i)=>`<a href="#study/clip-${i+1}">${clockStudy(a)}　${q}</a>`).join('');
}
function renderLabHub59(){
  let relay={},n=0;
  try{
    const r=JSON.parse(localStorage.getItem('fl_lab_relay_v1'));
    if(r&&typeof r==='object'&&!Array.isArray(r))relay=r;
  }catch{}
  const link='target="_blank" rel="noopener"';
  const cards=[
    ['layout','总布置'],['wheel','车轮边界'],['suspension','双叉臂悬架','hard'],
    ['handoff','制造交接','all'],['review','跨组评审',null],['partflow','零件实战'],
    ['evpack','电车三电'],['aero','空动套件'],['brake','制动液压'],
    ['powertrain','动力冷却'],['testing','赛道测试'],['static','静态总分']
  ].map(([id,title,key=id],i)=>{
    const e=key&&relay[key],done=e&&typeof e==='object'&&Object.keys(e).length>0;
    if(done)n++;
    let status=!key?'总控':!done?'待开始':i<4?'已导出':'已签核';
    if(done&&typeof e.code==='string')status+=' '+escapeText(e.code.slice(0,20));
    return `<a class="labhub59-card${done?' done':''}" href="${id}.html" ${link}><b>${pad(i+1)}</b><strong>${title}</strong><small>${status}</small></a>`;
  }).join('');
  return `<section class="labhub59" aria-label="十二大工程实验室进度"><div class="labhub59-head"><h2>十二大工程实验室 · 本机实战进度</h2><span class="labhub59-count">${n} / 11 已保存本机记录</span><a href="review.html" ${link}>汇总与导出总包 ↗</a></div><div class="labhub59-grid">${cards}</div></section>`;
}
function renderSpecHub67(){
  let relay={},n=0;
  try{
    const r=JSON.parse(localStorage.getItem('fl_lab_relay_v1'));
    if(r&&typeof r==='object'&&!Array.isArray(r))relay=r;
  }catch{}
  const link='target="_blank" rel="noopener"';
  const cards=[
    ['composites','复材夹层'],['electronics','低压电控'],['scrut','车检记录'],['workshop','车间紧固'],
    ['autonomous','无人驾驶'],['steering','转向几何'],['iad','缓冲防侵']
  ].map(([key,title],i)=>{
    const entry=relay[key],done=entry&&typeof entry==='object'&&Object.keys(entry).length>0;
    if(done)n++;
    const status=done?'已签核'+(typeof entry.code==='string'?' '+escapeText(entry.code.slice(0,20)):''):'待开始';
    return `<a class="spechub67-card${done?' done':''}" href="${key}.html" ${link}><b>${pad(i+1)}</b><strong>${title}</strong><small>${status}</small></a>`;
  }).join('');
  return `<section class="spechub67" aria-label="七大专项工程工作台进度"><div class="spechub67-head"><h2>七大专项工程工作台 · 本机实战进度</h2><span class="spechub67-count">${n} / 7 已签核</span><a href="review.html#specHub67" ${link}>专项签核汇总 ↗</a></div><div class="spechub67-grid">${cards}</div></section>`;
}
window.addEventListener('storage',e=>{
  if(e.key===null||e.key==='fl_lab_relay_v1'){
    const el=document.querySelector('.labhub59');
    if(el)el.outerHTML=renderLabHub59();
    const s67=document.querySelector('.spechub67');
    if(s67)s67.outerHTML=renderSpecHub67();
  }
});
function renderStudy(id){
  const drill=practice.find(x=>x[0]===id);
  if(drill)return renderPractice(drill);
  const p=studyProblems.find(x=>x.id===id),clip=trussClips.find((x,i)=>id==='clip-'+(i+1));
  const shell=body=>'<div class="wrap page-wrap kstudy">'+body+'</div>';
  const head=(type,title,desc)=>pageHeader('工程问题',type,title,desc,'study','工程问题实验室',starBtn('study/'+id));
  const block=(title,s)=>`<h2>${title}</h2><p>${s}</p>`;
  const ext=(url,t)=>`<a target="_blank" rel="noopener" href="${url}">${t} ↗</a>`;
  if(clip){
    const [a,b,q,e,m,v,f,frames]=clip;
    return shell(head('MIT 18.085　/　L2 局部复核',q,clockStudy(a)+' – '+clockStudy(b)+' · 官方字幕与抽帧，整课未评级')+`<article>
      <div class="kentry">${ext('https://www.youtube.com/watch?v=ZOBgPxmXeVM&t='+Math.floor(a)+'s','从本段播放') }${ext(studySources.mit[1],'MIT 原课及字幕')}</div>
      ${block('先看黑板',f+'　抽帧 '+frames.map(clockStudy).join('、'))}
      ${block('讲者的推理',e)}${block('迁移到车架',m)}${block('自己验证',v)}
      <div class="kentry"><a href="#study/brace">改变斜撑位置 →</a>${clipNav()}</div></article>`);
  }
  if(!p)return shell(pageHeader('专题','FORMULALAB　/　DESIGN','工程问题实验室','车架按 01 → 02 → 03。每项从左往右做，实训另开窗口。点击和收藏只记录学习，不代表实测。','articles','精读文章库')+
    `${path42()}${renderLabHub59()}${renderSpecHub67()}<h2>车架设计 · 从布置到试验</h2><div class="kgrid">${studyProblems.map((x,i)=>(i===10?'</div><h2>底盘与车辆动力学</h2><div class="kgrid">':'')+`<a href="#study/${x.id}"><b>${pad(i+1)}</b>${x.title}</a>`).join('')}</div>
    <h2>MIT 桁架课 · 三段板书</h2><div class="kentry">${clipNav()}</div>
    <h2>跨专业练习 · 每次只改一个量</h2><div class="kgrid">${practice.map(([key,area,title])=>`<a href="#study/${key}"><b>${area}</b>${title}</a>`).join('')}</div>
    <details class="knotes"><summary>资料分级与使用边界</summary>规则以注明赛事及赛季的原件为准。教材与课程解释原理，车队报告提供案例，社区视频作为线索。L1 只有索引，L2 已查部分内容，L3 需全片分析。旧榜分数不可与逐项评审混用。算例为教学假设，外部原件需联网。</details>`);
  const next=studyProblems.find(x=>x.id===p.next);
  return shell(head('参数实验　/　'+pad(studyProblems.indexOf(p)+1),p.title,p.intro)+`<article>
    ${['cockpit','hoops'].includes(id)?layoutEntry:id==='steer'?'<div class="kentry"><a href="wheel.html" target="_blank" rel="noopener">车轮扫掠与前舱布置实训 ↗</a></div>':''}${block('先看原理',p.principle)}${block('从假设推到公式',p.math)}
    <p class="kcase"><b>教学算例　</b>${p.example}</p>${studyLab(id)}${id==='ride'?'<div class="kentry"><a href="suspension.html" target="_blank" rel="noopener">双叉臂硬点与轮跳实训 ↗</a>　由机构求局部 r。<a href="suspension.html#roll" target="_blank" rel="noopener">选簧、侧倾与轮载 ↗</a>　原书 PDF 153 的 MR 取倒数。</div>':''}
    ${block('换个方案',p.compare)}
    ${id==='sections'?'<div class="kentry"><a href="handoff.html" target="_blank" rel="noopener">管材、修口与制造验收 ↗</a></div>'+sideLesson():['tube','load','brace','mass'].includes(id)?'<div class="kentry"><a href="#study/sections/design">用这些公式独立设计侧防撞斜杆 →</a></div>':''}${block('容易出错的地方',p.error)}
    ${block('怎样验证',p.test)}<p class="kcase"><b>设计任务　</b>${p.task}</p>
    <h2>依据与适用范围</h2>${Object.entries(p.refs).map(([k,t])=>`<p>${k==='book'?`<a href="#chapter/${p.chapter}">${studySources[k][0]}</a>`:ext(studySources[k][1],studySources[k][0])} · ${t}</p>`).join('')}
    <h2>接着做</h2><div class="kentry">${id==='brace'?clipNav():id==='brake'?'<a href="#watch/41">制动计算课 · 从轮胎到踏板</a>':''}
    ${p.calc!=null?`<a href="#calc/${p.calc}">计算器 · ${tools[p.calc][1]}</a>`:''}
    ${p.stage?`<a href="#series/${p.stage}">阶段动画与视频线索</a>`:''}
    ${p.articles.filter(i=>inReadingPath(articles[i])).map(i=>`<a href="#article/${i}">${articles[i].title}</a>`).join('')}</div>
    ${next?'下一题　'+studyLink(next):'<a href="#study">返回问题清单</a>'}</article>`);
}

