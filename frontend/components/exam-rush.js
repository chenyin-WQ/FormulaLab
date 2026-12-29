if(!searchIndex.some(x=>x[0]==='exam/rush'))
 searchIndex.push(['exam/rush','模拟抢车号 · 规则竞速考场','规则备考','还原 FSC 满分提交抢号、防刷冷却与车号牌生成','抢车号 模拟抢车号 规则测试 限时 车号 选号 FSCC FSEC FSAC']);
const rushClasses={
 FSCC:{label:'FSCC 燃油组',band:'07–80',scope:'通用+燃油（排除 EV/AV）',prefix:'',seed:6,max:80,exclude:['EV','AV']},
 FSEC:{label:'FSEC 电动组',band:'E07–E90',scope:'通用+电动（排除 CV/AV）',prefix:'E',seed:6,max:90,exclude:['CV','AV']},
 FSAC:{label:'FSAC 无人组',band:'A04–A40',scope:'通用+电控+无人（排除 CV）',prefix:'A',seed:3,max:40,exclude:['CV']}
};
const rushModes={
 std:{label:'拟真抢号 (15题 · 15s冷却)',count:15,cooldown:15},
 fast:{label:'闪电热身 (10题 · 5s冷却)',count:10,cooldown:5},
 full:{label:'全真盲盒 (25题 · 30s冷却)',count:25,cooldown:30}
};
function rushClass(){
 const k=storeGet('exam52.cls','FSEC');
 return Object.hasOwn(rushClasses,k)?k:'FSEC';
}
const rushTeam='工坊先锋车队';
const rushState={phase:'lobby',cls:rushClass(),mode:'std',cooldown:15,team:String(storeGet('exam52.team',rushTeam)).slice(0,20)};
rushState.boardCls=rushState.cls;
const rushPool=k=>examBook.quiz.flatMap((q,i)=>rushClasses[k].exclude.includes(examChapterOf(q.card).id)?[]:[i]);
function rushRecCls(r){
 return Object.hasOwn(rushClasses,r.cls)?r.cls:({A:'FSAC',E:'FSEC'})[String(r.carNo)[0]]||'FSCC';
}
function rushRecords(){
 const rows=storeGet('exam52.records',[]);
 return Array.isArray(rows)?rows.filter(Boolean).slice(0,10):[];
}
function rushTime(t,whole){
 return pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))+(whole?'':'.'+Math.floor(t*10)%10);
}
function rushNumber(t){
 const {prefix,seed,max}=rushClasses[rushState.cls];
 return prefix+pad(seed+1+Math.min(max-seed-1,Math.floor(t/18)));
}
function examReviewRaw(card,key){
 return `<div class="eb-qraw-wrap"><button type="button" class="eb-qraw-btn" data-eb-qraw="${card}" data-eb-qkey="${key}" aria-expanded="false" aria-controls="eb-qraw-${key}">查看规则原文</button><div class="eb-raw-panel eb-qraw-panel" id="eb-qraw-${key}" hidden></div></div>`;
}
function renderExamRush(){
 const s=rushState, enc=examEnc,k=s.cls,v=rushClasses[k];
 if(s.phase==='lobby'){
  const buttons=(name,obj)=>Object.entries(obj).map(([k,v])=>`<button data-rush-${name}="${k}" aria-pressed="${(name==="board"?s.boardCls:s[name])===k}">${v.label}</button>`).join('');
  const rows=rushRecords().sort((a,b)=>a.seconds-b.seconds),group=k=>rows.filter(r=>k==='ALL'||rushRecCls(r)===k),classes=f=>Object.entries(rushClasses).map(([k,v])=>f(k,v)).join('');
  return `<small>FSC / 规则竞速考场</small><h1>模拟抢车号</h1>
  <p class="eb-note">FSC 抢号须达到 100% 满分，按最早满分提交时间戳排序，提交后有防刷冷却。虚拟对手、车号和冷却时长仅供教学模拟，以当季公告为准。</p>
  <div class="rush-classes">${classes((k,v)=>`<button class="rush-cls-card" data-rush-cls="${k}" aria-pressed="${s.cls===k}"><span><strong>${v.label}</strong> <span class="rush-cls-band">号段 ${v.band}</span></span><small>${rushPool(k).length} 题 · ${v.scope}</small></button>`)}</div>
  <div class="rush-options rush-modes">${buttons('mode',rushModes)}</div>
  <div class="rush-options"><label>车队 <input id="rush-team" maxlength="20" value="${enc(s.team).replaceAll('"','&quot;')}"></label>
  <label>冷却 <select id="rush-cooldown">${[0,5,15,30].map(n=>`<option value="${n}" ${s.cooldown===n?'selected':''}>${n} s</option>`).join('')}</select></label></div>
  <button id="rush-start" class="btn-pill solid">开始抢车号计时 →</button>
  ${rows.length?`<h2>本机最快成绩 · 最近十局</h2>
  <div class="rush-bests">${classes(k=>{const r=group(k)[0];return `<div><b>${k}</b><br>${r?enc(r.carNo+' · '+r.time):'尚无成绩'}</div>`})}</div>
  <div class="rush-board-tabs rush-options">${buttons('board',{ALL:{label:'全部'},...rushClasses})}</div>
  <div class="fl-table-wrap"><table class="fl-data-table"><thead><tr><th>组别</th><th>车队</th><th>车号</th><th>题数</th><th>用时</th></tr></thead><tbody>${group(s.boardCls).map(r=>`<tr><td><span class="rush-cls-badge rush-cls-${rushRecCls(r)}">${rushRecCls(r)}</span></td><td>${enc(r.team)}</td><td>${enc(r.carNo)}</td><td>${enc(r.count)}</td><td>${enc(r.time)}</td></tr>`).join('')||'<tr><td colspan=5>本组别尚无成绩，切换「全部」或立即开局</td></tr>'}</tbody></table></div>`:''}`;
 }
 const done=s.phase==='done',stats={};
 const cards=s.indices.map((id,i)=>{
  const q=examBook.quiz[id],multi=q.correct.length>1;
  let body;
  if(done){
   const ch=examChapterOf(q.card).title, a=stats[ch]??=[0,0],wrong=s.firstWrong.includes(i);
   a[1]++;if(!wrong)a[0]++;
   const answer=ids=>ids.map(j=>enc(q.options[j])).join('、');
   body=`<p class="${wrong?'eb-trap':'eb-right'}">首答${wrong?'有误':'正确'} · ${answer(s.first[i])}<br>答案 · ${answer(q.correct)}</p>${enc(q.explain)} <a href="${examPathLink(q.card)}">回读 ${q.card}</a>${examReviewRaw(q.card,'r'+i)}`;
  }else body=`<fieldset><legend>${multi?'多选':'单选'}</legend>${q.options.map((o,j)=>`<label><input name="rush${i}" type="${multi?'checkbox':'radio'}" value="${j}" ${s.answers[i].includes(j)?'checked':''}>${enc(o)}</label>`).join('')}</fieldset>
   <button data-rush-flag="${i}" aria-pressed="${!!s.flags[i]}">⚑ 标疑</button>`;
  return `<section class="eb-question" id="rush-q${i}"><h2>${i+1}. ${enc(q.question)}</h2>${body}</section>`;
 }).join('');
 if(!done)return `<div class="rush-bar"><span class="rush-cls-pill rush-cls-${k}">${v.label} · ${v.band}</span><b id="rush-timer"></b><span id="rush-count"></span><b id="rush-proj"></b><button id="rush-submit" class="btn-pill solid" disabled>提交</button></div>
 <p class="rush-alert" role="alert" ${s.message?'':'hidden'}>${s.message}</p>
 <div class="rush-matrix" aria-label="题号导航">${s.indices.map((_,i)=>`<button data-rush-jump="${i}"></button>`).join('')}</div>
 <details class="rush-lookup"><summary>规则速查</summary><input aria-label="规则速查" id="rush-find" placeholder="速查条款 / 数值 (不透漏题库答案)"><div></div></details>${cards}<button id="rush-restart">退出本局</button>`;
 const r=s.record,peers=rushRecords().filter(a=>rushRecCls(a)===k);
 return `<svg class="rush-plate" viewBox="0 0 420 200" role="img" aria-label="锁定车号 ${r.carNo}" text-anchor="middle" fill="var(--ink)" font-size="15">
 <rect x="3" y="3" width="414" height="194" rx="12" fill="var(--surface)" stroke="var(--ink)" stroke-width="5"/>
 <path fill="var(--accent)" d="M14 44h42l-20 112H14ZM406 44h-22l-20 112h42Z"/>
 <text x="210" y="32" font-weight="700">${enc(s.team)}</text>
 <text x="210" y="110" font-size="68" font-weight="1000" font-family="Arial">${r.carNo}</text>
 <text x="210" y="148">${v.label} · T14.1.2</text>
 <text x="210" y="178">净时 ${r.time} · 提交 ${s.tries} 次 · 首答 ${r.accuracy}%</text></svg><div class="rush-rank-note">${v.label} 第 ${1+peers.filter(a=>a.seconds<r.seconds).length} / ${peers.length||1} 局 · 号段 ${v.band}</div>
 <div class="rush-options"><button id="rush-export" class="btn-pill">导出 JSON 战报</button><button id="rush-restart" class="btn-pill solid">再来一局</button></div>
 <h2>首轮正确率</h2><div class="rush-bars">${Object.entries(stats).map(([k,[a,n]])=>`${enc(k)} · ${a}/${n}<div><div style="width:${100*a/n}%"></div></div>`).join('')}</div>${cards}`;
}
function mountExamRush(rerender){
 const s=rushState,root=$('.eb-reader');
 function refresh(){rerender();$('.eb-reader').scrollIntoView()}
 if($('#rush-restart'))$('#rush-restart').onclick=()=>{s.phase='lobby';refresh()};
 if(s.phase==='done'){
  $('#rush-export').onclick=()=>{
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([JSON.stringify({...s.record,indices:s.indices,first:s.first,answers:s.answers},null,2)],{type:'application/json'}));
   a.download='FSC-RUSH-'+s.record.carNo+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  };
  return;
 }
 if(s.phase==='lobby'){
  $('#rush-team').oninput=e=>s.team=e.target.value;
  $('#rush-cooldown').onchange=e=>s.cooldown=+e.target.value;
  root.onclick=e=>{
   const {rushCls,rushMode,rushBoard}=e.target.closest('button')?.dataset||{};
   if(rushCls){examClassFilter=s.boardCls=s.cls=rushCls;storeSet('exam52.cls',rushCls)}
   else if(rushBoard)s.boardCls=rushBoard;
   else if(rushMode){s.mode=rushMode;s.cooldown=rushModes[s.mode].cooldown}
   else return;
   rerender();
  };
  $('#rush-start').onclick=()=>{
   const pool=rushPool(s.cls);
   const indices=Array.from({length:rushModes[s.mode].count},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
   s.team=s.team.trim()||rushTeam;storeSet('exam52.team',s.team);
   Object.assign(s,{phase:'arena',indices,answers:indices.map(()=>[]),flags:[],tries:0,until:0,message:'',start:performance.now()});
   refresh();
  };
  return;
 }
 const n=s.indices.length,submit=$('#rush-submit'),jumps=$$('[data-rush-jump]');
 const elapsed=()=>(performance.now()-s.start)/1000;
 const whole=document.documentElement.dataset.motion==='reduced'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 function tick(){
  if(!root.isConnected)return clearInterval(timer);
  const t=elapsed(),wait=Math.ceil((s.until-performance.now())/1000);
  $('#rush-timer').textContent=rushTime(t,whole);
  $('#rush-proj').textContent='预计锁定 '+rushNumber(t);
  submit.disabled=wait>0||s.answers.some(a=>!a.length);
  submit.textContent=wait>0?'冷却中 '+wait+'s':'提交抢号';
 }
 const timer=setInterval(tick,whole?250:100);
 function update(){
  jumps.forEach((b,i)=>{
   const status=s.flags[i]?'⚑ 存疑':s.answers[i].length?'已答':'未答';
   b.dataset.status=status;b.textContent=(i+1)+' '+status;
  });
  $('#rush-count').textContent='已答 '+s.answers.filter(a=>a.length).length+' / '+n+' · 提交 '+s.tries;
  tick();
 }
 update();
 jumps.forEach((b,i)=>b.onclick=()=>$('#rush-q'+i).scrollIntoView());
 $$('[data-rush-flag]').forEach((b,i)=>b.onclick=()=>{
  b.setAttribute('aria-pressed',s.flags[i]=!s.flags[i]);update();
 });
 root.onchange=e=>{
  const name=e.target.name;
  if(name.startsWith('rush')){
   s.answers[+name.slice(4)]=$$('input[name="'+name+'"]:checked').map(x=>+x.value);
   update();
  }
 };
 $('#rush-find').oninput=e=>{
  const term=examNorm(e.target.value);
  e.target.nextElementSibling.innerHTML=term?examAll.map(c=>{
   const line=[c.title,examRef(c),...(examNumbers[c.id]||[]).map(([k,v])=>k+' '+v)].join(' · ');
   return examNorm(line).includes(term)?'<p>'+examEnc(line)+'</p>':'';
  }).join('')||'无匹配条款':'';
 };
 submit.onclick=()=>{
  if(s.phase!=='arena'||submit.disabled||performance.now()<s.until)return;
  const seconds=elapsed(),wrong=[],right=[];
  s.indices.forEach((id,i)=>(String(s.answers[i])===String(examBook.quiz[id].correct)?right:wrong).push(i));
  s.tries++;
  if(s.tries===1)Object.assign(s,{firstWrong:wrong,firstRight:right,first:s.answers.slice()});
  if(wrong.length){
   s.until=performance.now()+s.cooldown*1000;
   const box=$('.rush-alert');
   box.hidden=false;
   box.textContent=s.message=`本轮未满分：答对 ${right.length} / ${n} 题（尚有 ${wrong.length} 题有误）——按官方抢号规则不透露具体错题，请结合存疑标记复查！`;
   update();box.scrollIntoView({block:'center'});return;
  }
  clearInterval(timer);
  s.record={team:s.team,cls:s.cls,mode:s.mode,cooldown:s.cooldown,count:n,seconds,time:rushTime(seconds),carNo:rushNumber(seconds),tries:s.tries,accuracy:Math.round(s.firstRight.length*100/n)};
  storeSet('exam52.records',[s.record,...rushRecords()].slice(0,10));
  s.boardCls=s.cls;s.phase='done';refresh();
 };
}
