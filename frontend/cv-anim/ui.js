;(()=>{
 const $=id=>document.getElementById(id);
 const {acts,initial,sample}=cvAnim;
 const view=$('view'),inset=$('inset'),stage=$('stage'),rules=$('rules');
 const render=createCvStudio(view,inset);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>media.matches||document.documentElement.dataset.motion==='reduced';
 const states=acts.map((_,i)=>initial(i));
 let s,controls,quick,frame=0,previous=0;
 const number=i=>String(i+1).padStart(2,'0');
 function button(parent,name,action){
  const b=document.createElement('button');
  b.textContent=name;b.onclick=action;parent.append(b);
  return b;
 }
 const steps=acts.map((act,i)=>{
  const b=button($('steps'),act.step,()=>go(i)),tag=document.createElement('span');
  tag.textContent='C'+number(i);b.prepend(tag);return b;
 });
 const segments=acts.map((act,i)=>{
  const b=button($('segments'),'',()=>go(i));
  b.title='C'+number(i)+' · '+act.title;
  b.setAttribute('aria-label',b.title);return b;
 });
 function draw(){render(s,sample(s))}
 function update(){
  const m=sample(s);
  controls.forEach(({input,out,unit},i)=>{
   input.value=s.values[i];
   out.textContent=(input.step==='0.1'?s.values[i].toFixed(1):input.value)+unit;
   out.classList.toggle('over',m.over[i]);
   input.setAttribute('aria-valuetext',out.textContent);
  });
  quick.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===s.mode)));
  stage.classList.toggle('fault',m.fault);
  for(const id of ['metric','result','note']){
   if($(id).textContent!==m[id])$(id).textContent=m[id];
  }
  render(s,m);
 }
 function pause(){
  cancelAnimationFrame(frame);frame=0;
  $('play').textContent=reduced()?'单步':'播放';
 }
 function tick(now){
  const delta=Math.max(0,now-previous);previous=now;
  s.time+=delta/1000;
  if(s.index===4){
   // Replay both channels on one clock at 1/5 speed.
   s.elapsed=Math.min(700,s.elapsed+delta/5);
   if(s.elapsed>=700)pause();
   if(frame)frame=requestAnimationFrame(tick);
   update();
  }else{
   draw();frame=requestAnimationFrame(tick);
  }
 }
 function play(){
  if(frame){pause();return}
  if(s.index===4&&s.elapsed>=700)s.elapsed=0;
  if(reduced()){
   s.time+=.25;
   if(s.index===4)s.elapsed=[100,101,499,500,700].find(t=>t>s.elapsed);
  }else{
   previous=performance.now();frame=requestAnimationFrame(tick);
   $('play').textContent='暂停';
  }
  update();
 }
 function slider([name,min,max,value,unit,step=1],i){
  const label=document.createElement('label'),input=document.createElement('input'),out=document.createElement('output');
  input.type='range';input.id='range'+i;
  input.min=min;input.max=max;input.step=step;input.value=value;
  input.setAttribute('aria-label',name);
  label.htmlFor=input.id;out.setAttribute('for',input.id);out.setAttribute('aria-live','off');
  label.append(document.createTextNode(name),input,out);$('adjust').append(label);
  input.oninput=()=>{
   s.values[i]=Number(input.value);
   if(s.index===4){pause();s.elapsed=700}
   update();
  };
  return {input,out,unit};
 }
 function go(index){
  const act=acts[index];if(!act)return;
  pause();s=states[index];
  for(const nodes of [steps,segments])nodes.forEach((b,i)=>{
   b.classList.toggle('done',i<index);
   if(i===index)b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  });
  $('number').textContent=number(index);
  $('title').textContent=act.title;$('subtitle').textContent=act.subtitle;
  $('code').textContent=act.id;
  stage.style.setProperty('--accent',index===0||index===2?'var(--gold)':'var(--cyan)');
  view.setAttribute('aria-label',act.view);inset.setAttribute('aria-label',act.detail);
  $('prev').disabled=index===0;$('next').disabled=index===acts.length-1;
  $('adjust').replaceChildren();controls=act.sliders.map(slider);
  $('quick').replaceChildren();$('quick').hidden=!act.buttons;
  quick=(act.buttons||[]).map((name,i)=>button($('quick'),name,()=>{s.mode=i;update()}));
  s.elapsed=700;
  if(index!==4&&!reduced()&&!document.hidden)play();
  else update();
 }
 function clause({id,page,text}){
  const heading=document.createElement('h3'),p=document.createElement('p');
  heading.textContent=id+' · P.'+page;
  const tokens=/必须|不得|不允许|不可|不能|不超过|不低于|不小于|至少|须|严禁|禁止|应当|[≤≥<>]?\d+(?:\.\d+)?(?:[–—-]\d+)?(?:[ \t]*(?:mm|ms|m|cc|dB|N|°|%))?/gu;
  let start=0;
  for(const match of text.matchAll(tokens)){
   p.append(document.createTextNode(text.slice(start,match.index)));
   const mark=document.createElement('mark');
   mark.className=/\d/.test(match[0])?'hl-num':'hl-must';
   mark.append(document.createTextNode(match[0]));p.append(mark);
   start=match.index+match[0].length;
  }
  p.append(document.createTextNode(text.slice(start)));
  $('clauses').append(heading,p);
 }

 $('openRules').onclick=()=>{
  pause();
  const raw=cvAnimRawClauses[acts[s.index].id];
  $('clauses').replaceChildren();
  for(const row of Array.isArray(raw)?raw:[raw]){
   if(row&&typeof row.text==='string')clause(row);
  }
  if(!$('clauses').childElementCount)$('clauses').textContent='本幕原文未载入，请查阅当季官方规则。';
  rules.showModal();rules.scrollTop=0;
 };
 $('closeRules').onclick=()=>rules.close();
 $('prev').onclick=()=>go(s.index-1);
 $('next').onclick=()=>go(s.index+1);
 $('reset').onclick=()=>{states[s.index]=initial(s.index);go(s.index)};
 $('play').onclick=play;
 document.addEventListener('keydown',e=>{
  if(rules.open){
   if(e.key==='Escape'){e.preventDefault();rules.close()}
   return;
  }
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.code==='Space'||e.key===' '){
   if(e.target.closest('button,a')&&e.target!==$('play'))return;
   e.preventDefault();if(!e.repeat)play();
  }else if(!e.target.closest('input')&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();go(s.index+(e.key==='ArrowLeft'?-1:1));
  }else if(e.key==='Escape')pause();
 });
 media.addEventListener('change',motionChanged);
 function motionChanged(){
  pause();if(reduced())s.elapsed=700;
  update();
 }
 new MutationObserver(motionChanged).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 go(0);
 const observer=new ResizeObserver(draw);
 observer.observe(view);observer.observe(inset);
})();
