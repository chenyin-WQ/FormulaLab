initLabTheme();

function pdfHref(page){
 const rootLink=document.querySelector('header a');
 const isRoot=rootLink && rootLink.getAttribute('href') !== 'index.html';
 return (isRoot?'原始依据/2026赛事规则_答题版.pdf':'2026赛事规则_答题版.pdf')+'#page='+page;
}

(function(){
 const byId=id=>document.getElementById(id);
 const tabs=Array.from(document.querySelectorAll('[role="tab"]'));
 const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const narrow=window.matchMedia('(max-width: 700px)');
 let mode='opening',scenario='jam_fix',progress=0,playing=false,speed=1,rawOpen=false;
 let frameId=0,lastTime=null,sampled;
 function add(parent,tag,value,cls){
  const el=document.createElement(tag);
  if(value!==undefined)el.textContent=value;
  if(cls)el.className=cls;
  parent.append(el);
  return el;
 }
 function write(el,value){
  if(el.textContent!==value)el.textContent=value;
 }
 function renderRaw(){
  const box=byId('raw-box');
  box.replaceChildren();
  const clauses=typeof templateRawClauses==='undefined'?[]:templateRawClauses;
  if(!clauses.length)add(box,'p','暂无摘录，请查阅 2026 赛事规则答题版。');
  for(const {id,page,text} of clauses){
   const article=add(box,'article');
   add(article,'b',id);
   const link=add(article,'a','PDF 第 '+page+' 页 ↗');
   link.href=pdfHref(page);
   link.target='_blank';
   link.rel='noopener';
   add(article,'p',text);
  }
 }
 for(const [key,title] of [['opening','T5.1 开口检测板'],['internal','T5.2 前舱内部检测板']]){
  const card=add(byId('egress-compare'),'article');
  add(card,'h2',title);
  for(const row of REMOVABLE_COMPARE){
   const p=add(card,'p');
   add(p,'b',row.item);
   add(p,'span',row[key],key==='internal' && row.item==='座椅'?'fail':'');
  }
 }
 const metrics=Array.from({length:4},()=>{
  const card=add(byId('metrics'),'div');
  return {card,label:add(card,'span'),value:add(card,'strong')};
 });
 function showMode(){
  for(const tab of tabs){
   const selected=tab.dataset.mode===mode;
   tab.setAttribute('aria-selected',String(selected));
   tab.tabIndex=selected?0:-1;
  }
  byId('sheet').setAttribute('aria-labelledby','tab-'+mode);
  byId('egress-compare').hidden=mode!=='egress';
  const group=byId('scenarios');
  group.replaceChildren();
  for(const preset of TEMPLATE_MODES[mode].scenarios){
   const button=add(group,'button',preset.label);
   button.type='button';
   button.dataset.scenario=preset.id;
   button.onclick=()=>setState({scenario:preset.id});
  }
 }
 function paint(){
  const s=sampled=sampleScenario(mode,scenario,progress);
  byId('stage').replaceChildren(renderStage(s));
  const badge=byId('phase-badge');
  badge.className=s.status==='pass'?'ok':s.status;
  const status={active:'演示中',warn:'注意',pass:'通过',fail:'不合格'}[s.status];
  write(badge,TEMPLATE_MODES[mode].rule+' · '+(s.phaseIndex+1)+' / '+s.scenarioMeta.frames.length+'　'+s.phaseLabel+' · '+status);
  s.metrics.forEach((m,i)=>{
   const view=metrics[i];
   view.card.className=m.status;
   write(view.label,m.label);
   write(view.value,m.value);
  });
  write(byId('explain'),s.explain);
  write(byId('trap-note'),s.trap);
  byId('trap-note').hidden=!s.trap;
  byId('progress').value=progress*100;
  write(byId('progress-label'),Math.round(progress*1000)/10+'%');
  byId('step-prev').disabled=progress<=0;
  byId('step-next').disabled=progress>=1;
 }
 function setPlaying(value){
  playing=value;
  cancelAnimationFrame(frameId);
  lastTime=null;
  if(playing)frameId=requestAnimationFrame(tick);
  byId('play').setAttribute('aria-pressed',String(playing));
  write(byId('play'),playing?'⏸ 暂停':'▶ 播放');
  byId('metrics').setAttribute('aria-busy',String(playing));
 }
 function tick(now){
  if(!playing)return;
  const dt=lastTime===null?0:Math.min(.05,Math.max(0,(now-lastTime)/1000));
  lastTime=now;
  progress=Math.min(1,progress+dt*speed/6.5);
  paint();
  if(progress===1)setPlaying(false);
  else frameId=requestAnimationFrame(tick);
 }
 function startProgress(){
  if(!reducedMotion.matches)return 0;
  if(scenario==='jam_fix')return .30;
  if(scenario==='lift_fix')return .32;
  return scenario==='av_200' ? .6 : 1;
 }
 function getState(){
  return {...sampled,progress,playing,speed,rawOpen};
 }
 function setState(options={},id,t){
  if(typeof options==='string')options={mode:options,scenario:id,progress:t};
  const previous=mode;
  if(tabs.some(tab=>tab.dataset.mode===options.mode))mode=options.mode;
  const config=TEMPLATE_MODES[mode];
  if(config.scenarios.some(p=>p.id===options.scenario))scenario=options.scenario;
  else if(mode!==previous)scenario=config.defaultScenario;
  if(!sampled || mode!==previous)showMode();
  for(const button of byId('scenarios').children){
   button.setAttribute('aria-pressed',String(button.dataset.scenario===scenario));
  }
  const next=options.progress ?? options.t;
  if(Number.isFinite(next))progress=Math.max(0,Math.min(1,next));
  else if(!sampled || mode!==previous || options.scenario)progress=startProgress();
  if([.5,1,2].includes(options.speed))speed=options.speed;
  byId('speed').value=String(speed);
  if(typeof options.rawOpen==='boolean')rawOpen=options.rawOpen;
  byId('raw-box').hidden=!rawOpen;
  byId('raw-toggle').setAttribute('aria-expanded',String(rawOpen));
  write(byId('raw-toggle'),rawOpen?'收起规则原文':'查看规则原文');
  if(rawOpen && !byId('raw-box').children.length)renderRaw();
  setPlaying(options.playing===true && progress<1);
  paint();
  return getState();
 }
 function step(direction){
  const points=sampled.scenarioMeta.checkpoints;
  const next=direction>0?points.find(p=>p>progress):points.slice().reverse().find(p=>p<progress);
  setState({progress:next ?? progress});
 }
 function selectTab(tab){
  const next=tab.dataset.mode;
  setState({mode:next});
  if(window.location.hash!=='#'+next)window.location.hash=next;
 }
 tabs.forEach((tab,i)=>{
  tab.onclick=()=>selectTab(tab);
  tab.onkeydown=e=>{
   if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return;
   e.preventDefault();
   const next=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];
   selectTab(next);
   next.focus();
  };
 });
 byId('play').onclick=()=>{
  if(progress===1){progress=0;paint()}
  setPlaying(!playing);
 };
 byId('replay').onclick=()=>setState({progress:0,playing:true});
 byId('step-prev').onclick=()=>step(-1);
 byId('step-next').onclick=()=>step(1);
 byId('speed').onchange=e=>{speed=Number(e.target.value)};
 byId('progress').oninput=e=>setState({progress:Number(e.target.value)/100});
 byId('raw-toggle').onclick=()=>setState({rawOpen:!rawOpen,playing});
 byId('export').onclick=()=>{
  const report={mode,scenario,progress,rule:TEMPLATE_MODES[mode].rule,
   phase:sampled.phaseLabel,status:sampled.status,metrics:sampled.metrics,
   removableCompare:REMOVABLE_COMPARE,basis:document.querySelector('footer').textContent};
  const url=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
  const link=add(document.body,'a');
  link.href=url;
  link.download='COCKPIT-TEMPLATE-CHECK.json';
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 function followHash(){
  const next=window.location.hash.slice(1);
  if(!sampled || next!==mode)setState({mode:next||'opening'});
 }
 window.addEventListener('hashchange',followHash);
 narrow.addEventListener('change',paint);
 reducedMotion.addEventListener('change',e=>{if(e.matches)setPlaying(false)});
 followHash();
 window.__templateApi={setState,getState,modes:TEMPLATE_MODES,sampleScenario};
})();
