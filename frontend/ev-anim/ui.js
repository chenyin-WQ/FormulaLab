;(()=>{
 const $=id=>document.getElementById(id);
 const {acts,initial,sample,contact,advance,duration}=evAnim;
 const view=$('view'),inset=$('inset'),stage=$('stage'),rules=$('rules');
 const {render,hit}=createEvStudio(view,inset);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>media.matches||document.documentElement.dataset.motion==='reduced';
 const states=acts.map((_,i)=>initial(i));
 let s,controls,quick,frame=0,blink=0,start=0;
 const number=i=>String(i+1).padStart(2,'0');
 function button(parent,name,action){
  const b=document.createElement('button');
  b.textContent=name;b.onclick=action;parent.append(b);
  return b;
 }
 const steps=acts.map((act,i)=>{
  const b=button($('steps'),act.step,()=>go(i)),tag=document.createElement('span');
  tag.textContent='E'+number(i);b.prepend(tag);return b;
 });
 const segments=acts.map((act,i)=>{
  const b=button($('segments'),'',()=>go(i));
  b.title='E'+number(i)+' · '+act.title;
  b.setAttribute('aria-label',b.title);return b;
 });
 function draw(m=sample(s)){
  clearTimeout(blink);
  // 250 ms on + 250 ms off. In reduced motion the caption carries the flash state.
  const flash=m.flash&&!reduced()&&!document.hidden&&!rules.open;
  const phase=performance.now()%500;
  render(s,m,!flash||phase<250);
  if(flash&&!frame)blink=setTimeout(()=>draw(),Math.ceil(250-phase%250));
 }
 function update(){
  const m=sample(s);
  controls.forEach(({input,out,unit},i)=>{
   input.value=s.values[i];
   out.textContent=input.value+unit;
   out.classList.toggle('over',!!m.over?.[i]);
   input.setAttribute('aria-valuetext',out.textContent);
  });
  quick.forEach((b,i)=>{
   if(s.index===2){
    if(i===6){b.disabled=!s.latched||m.active;return}
    b.setAttribute('aria-label',evAnim.switches[i]);
    b.classList.toggle('open',s.broken[i]);
    b.textContent=evAnim.switches[i]+(s.broken[i]?' · 断':' · 合');
    b.setAttribute('aria-pressed',String(!s.broken[i]));
   }else if(s.index!==4||i!==0){
    const selected=s.index===1?Number(s.open):s.index===3?s.mode:s.hold?1:2;
    b.setAttribute('aria-pressed',String(i===selected));
   }
  });
  stage.classList.toggle('fault',m.fault);
  $('play').disabled=s.index===2&&s.latched&&!frame;
  $('reset').disabled=s.index===2&&s.latched;
  for(const id of ['metric','result','note']){
   if($(id).textContent!==m[id])$(id).textContent=m[id];
  }
  draw(m);
 }
 function pause(){
  cancelAnimationFrame(frame);frame=0;
  $('play').textContent=reduced()?'单步播放':'播放';
  $('result').setAttribute('aria-live','polite');
 }
 function tick(now){
  advance(s,Math.max(0,(now-start)/1000));
  if(s.time>=duration(s))pause();
  else frame=requestAnimationFrame(tick);
  update();
 }
 function play(restart=false){
  if(s.index===2&&s.latched&&!frame)return;
  if(!restart&&frame){pause();update();return}
  pause();
  if(restart||s.time>=duration(s))s.time=0;
  if(reduced()){
   const points=[[2,3.2,4],[1,2,3,4,5],[1,2,3],[1.5,3,4.5,6],[s.values[0]/1000,duration(s)]];
   advance(s,points[s.index].find(t=>t>s.time)||duration(s));
  }else{
   start=performance.now()-s.time*1000;
   advance(s,s.time);
   $('play').textContent='暂停';
   $('result').setAttribute('aria-live','off');
   frame=requestAnimationFrame(tick);
  }
  update();
 }
 function action(i){
  if(s.index===4&&i===0){
   if(reduced()){advance(s,duration(s));update()}
   else play(true);
   return;
  }
  if(s.index===4){s.hold=i===1;update();return}
  pause();s.time=0;
  if(s.index===1){
   s.open=i===1;
   if(s.open&&!reduced()){play(true);return}
  }else if(s.index===2)contact(s,i);
  else s.mode=i;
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
   pause();s.time=0;s.values[i]=Number(input.value);
   if(s.index===4)s.triggered=false;
   if(s.index===1&&s.open&&!reduced())play(true);
   else update();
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
  stage.style.setProperty('--accent',index===0||index===4?'var(--gold)':'var(--cyan)');
  view.setAttribute('aria-label',act.view);inset.setAttribute('aria-label',act.detail);
  view.classList.toggle('switches',index===2);
  $('prev').disabled=index===0;$('next').disabled=index===acts.length-1;
  $('adjust').replaceChildren();controls=act.sliders.map(slider);
  $('quick').replaceChildren();$('quick').hidden=!act.buttons;
  quick=(act.buttons||[]).map((name,i)=>button($('quick'),name,()=>action(i)));
  update();
 }
 view.onclick=e=>{
  if(s.index!==2)return;
  const i=hit(e.offsetX,e.offsetY);if(i>=0)action(i);
 };
 function clause({id,page,text}){
  const heading=document.createElement('h3'),p=document.createElement('p');
  heading.textContent=id+' · P.'+page;
  const tokens=/必须|不得|不允许|不可|不能|不超过|不低于|不小于|至少|须|严禁|禁止|应当|[≤≥<>]?\d+(?:\.\d+)?(?:[–—-]\d+)?(?:[ \t]*(?:VDC|VAC|m\/s[2²]|Hz|mm|ms|MJ|kg|kWh|V|s|%))?/gu;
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
  pause();update();
  const act=acts[s.index],seen=new Set();
  $('clauses').replaceChildren();
  for(const key of [act.id,act.extra].filter(Boolean)){
   const raw=evAnimRawClauses[key];
   for(const row of Array.isArray(raw)?raw:[raw]){
    if(!row||seen.has(row.id))continue;
    seen.add(row.id);clause(row);
   }
  }
  if(!seen.size)$('clauses').append(document.createTextNode('本幕原文未载入，请查阅当季官方规则。'));
  rules.showModal();rules.scrollTop=0;draw();
 };
 $('closeRules').onclick=()=>rules.close();
 rules.onclose=()=>draw();
 $('prev').onclick=()=>go(s.index-1);
 $('next').onclick=()=>go(s.index+1);
 $('reset').onclick=()=>{
  if(s.latched)return;
  states[s.index]=initial(s.index);go(s.index);
 };
 $('play').onclick=()=>play();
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
  }else if(e.key==='Escape'){pause();update()}
 });
 function motionChanged(){pause();update()}
 media.addEventListener('change',motionChanged);
 new MutationObserver(motionChanged).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 document.addEventListener('visibilitychange',motionChanged);
 go(0);
 const observer=new ResizeObserver(()=>draw());
 observer.observe(view);observer.observe(inset);
})();
