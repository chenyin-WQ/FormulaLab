;(()=>{
 const $=id=>document.getElementById(id);
 const {acts,initial,preset,animate,sample}=scrutAnim;
 const view=$('view'),inset=$('inset'),rules=$('rules'),stage=$('stage');
 const render=createScrutStudio(view,inset);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>media.matches||document.documentElement.dataset.motion==='reduced';
 let state,controls,quick,frame=0,last=0,position=0;
 function button(parent,title,action){
  const node=document.createElement('button');
  node.setAttribute('aria-label',title);
  node.title=title;
  node.onclick=action;
  parent.append(node);
  return node;
 }
 const steps=acts.map((act,i)=>{
  const node=button($('steps'),act.step,()=>go(i));
  node.textContent=act.step;
  return node;
 });
 const segments=acts.map((act,i)=>button($('segments'),'第 '+(i+1)+' 幕 · '+act.title,()=>go(i)));
 function update(){
  const m=sample(state);
  controls.forEach(({input,out,unit},i)=>{
   const n=Math.round(state.values[i]);
   input.value=n;
   out.textContent=(n>0&&+input.min<0?'+':'')+n+unit;
   input.setAttribute('aria-valuetext',out.textContent);
  });
  quick.forEach((node,i)=>{
   const selected=state.index===0?state.values[0]===[45,60][i]:state.phase===i;
   node.setAttribute('aria-pressed',String(selected));
  });
  stage.classList.toggle('fault',m.fault);
  for(const key of ['metric','result','note']){
   if($(key).textContent!==m[key])$(key).textContent=m[key];
  }
  render(state,m);
 }
 function pause(){
  cancelAnimationFrame(frame);
  frame=0;last=0;
  $('play').textContent=reduced()?'单步播放':'播放';
  $('play').title=reduced()?'减少动态效果 · 单步演示':'播放本幕';
  $('result').setAttribute('aria-live','polite');
 }
 function tick(now){
  if(reduced()){pause();return}
  if(last)position=Math.min(1,position+(now-last)/(acts[state.index].seconds*1000));
  last=now;
  animate(state,position);
  update();
  if(position<1)frame=requestAnimationFrame(tick);
  else pause();
 }
 function toggle(){
  if(frame){pause();return}
  if(position===1)position=0;
  if(reduced()){
   const midpoint=[.5,.55,.5,.5,.46][state.index];
   position=position===0?midpoint:1;
   animate(state,position);
   update();
   return;
  }
  $('play').textContent='暂停';
  $('play').title='暂停本幕';
  $('result').setAttribute('aria-live','off');
  frame=requestAnimationFrame(tick);
 }
 function manual(){
  pause();
  position=0;
  // Explicit changes return the moving inspection to its limiting pose.
  state.time=1;
 }
 function slider([name,min,max,value,unit=' mm'],i){
  const label=document.createElement('label'),input=document.createElement('input'),out=document.createElement('output');
  input.type='range';input.id='range'+i;
  input.min=min;input.max=max;input.step=1;input.value=value;
  input.setAttribute('aria-label',name);
  label.htmlFor=input.id;
  out.setAttribute('for',input.id);
  out.setAttribute('aria-live','off');
  label.append(document.createTextNode(name),input,out);
  $('adjust').append(label);
  input.oninput=()=>{
   manual();
   state.values[i]=Number(input.value);
   if(state.index===1&&state.phase===0)state.base=state.values[0];
   update();
  };
  return {input,out,unit};
 }
 function go(index){
  const act=acts[index];
  if(!act)return;
  pause();position=0;
  state=initial(index);
  for(const nodes of [steps,segments])nodes.forEach((node,i)=>{
   node.classList.toggle('done',i<index);
   if(i===index)node.setAttribute('aria-current','step');
   else node.removeAttribute('aria-current');
  });
  $('number').textContent=String(index+1).padStart(2,'0');
  $('title').textContent=act.title;
  $('subtitle').textContent=act.subtitle;
  $('code').textContent=act.id;
  stage.style.setProperty('--accent',act.color);
  view.setAttribute('aria-label',act.view);
  inset.setAttribute('aria-label',act.detail);
  $('prev').disabled=index===0;
  $('next').disabled=index===acts.length-1;
  $('adjust').replaceChildren();
  controls=act.sliders.map(slider);
  $('quick').replaceChildren();
  $('quick').hidden=!act.quick;
  quick=(act.quick||[]).map((name,i)=>{
   const node=button($('quick'),name,()=>{
    manual();preset(state,i);update();
   });
   node.textContent=name;
   return node;
  });
  update();
 }
 function clause({id,page,text}){
  const heading=document.createElement('h3'),p=document.createElement('p');
  heading.textContent=id+' · P.'+page;
  const tokens=/必须|不得|不可|不能|不允许|不超过|不低于|不小于|至少|须|严禁|禁止|应当|\d+(?:\.\d+)?(?:[–—-]\d+)?(?:\s*(?:mm|kg|°|G|米|根))?/gu;
  let start=0;
  for(const match of text.matchAll(tokens)){
   p.append(document.createTextNode(text.slice(start,match.index)));
   const mark=document.createElement('mark');
   mark.className=/^\d/.test(match[0])?'hl-num':'hl-must';
   mark.append(document.createTextNode(match[0]));
   p.append(mark);
   start=match.index+match[0].length;
  }
  p.append(document.createTextNode(text.slice(start)));
  $('clauses').append(heading,p);
 }
 $('openRules').onclick=()=>{
  pause();
  const raw=scrutAnimRawClauses[acts[state.index].id];
  $('clauses').replaceChildren();
  (Array.isArray(raw)?raw:[raw]).forEach(clause);
  rules.showModal();rules.scrollTop=0;
 };
 $('closeRules').onclick=()=>rules.close();
 $('prev').onclick=()=>go(state.index-1);
 $('next').onclick=()=>go(state.index+1);
 $('reset').onclick=()=>go(state.index);
 $('play').onclick=toggle;
 document.addEventListener('keydown',e=>{
  if(rules.open){
   if(e.key==='Escape'){e.preventDefault();rules.close()}
   return;
  }
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='Space'||e.key===' '){
   if(e.target.closest('button,a')&&e.target!==$('play'))return;
   e.preventDefault();
   if(!e.repeat)toggle();
  }else if(!e.target.closest('input')&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();go(state.index+(e.key==='ArrowLeft'?-1:1));
  }
 });
 function motionChanged(){
  pause();position=0;
  if(reduced()){state.time=1;update()}
 }
 media.addEventListener('change',motionChanged);
 new MutationObserver(motionChanged).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 go(0);
 const observer=new ResizeObserver(()=>render(state,sample(state)));
 observer.observe(view);observer.observe(inset);
 window.addEventListener('resize',()=>render(state,sample(state)));
})();
