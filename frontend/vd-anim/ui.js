;(()=>{
 const $=id=>document.getElementById(id);
 const {acts,initial,sample}=vdAnim;
 const view=$('view'),inset=$('inset'),stage=$('stage'),rules=$('rules');
 const render=createVdStudio(view,inset);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>media.matches||document.documentElement.dataset.motion==='reduced';
 const states=acts.map((_,i)=>initial(i));
 let s,controls,quick,frame=0,start=0,elapsed=0;
 function button(parent,name,action){
  const b=document.createElement('button');
  b.textContent=name;b.onclick=action;parent.append(b);
  return b;
 }
 const steps=acts.map((act,i)=>{
  const b=button($('steps'),act.step,()=>go(i)),tag=document.createElement('span');
  tag.textContent=act.id;b.prepend(tag);return b;
 });
 const segments=acts.map((act,i)=>{
  const b=button($('segments'),'',()=>go(i));
  b.title=act.id+' · '+act.name;
  b.setAttribute('aria-label',b.title);return b;
 });
 function draw(){render(s,sample(s))}
 function matches(i){
  const row=acts[s.index].presets[i];
  return s.reverse===(s.index===3&&i===3)&&s.values.every((v,j)=>v===row[j+1]);
 }
 function update(){
  const m=sample(s);
  controls.forEach(({input,out,unit,digits},i)=>{
   input.value=s.values[i];
   out.textContent=s.values[i].toFixed(digits)+unit;
   input.setAttribute('aria-valuetext',out.textContent);
  });
  quick.forEach((b,i)=>b.setAttribute('aria-pressed',String(matches(i))));
  stage.classList.toggle('fault',!!m.fault);
  for(const id of ['metric','result','note']){
   if($(id).textContent!==m[id])$(id).textContent=m[id];
  }
  inset.setAttribute('aria-label',m.dial+' '+m.value);
  render(s,m);
 }
 function pause(reset=false){
  cancelAnimationFrame(frame);frame=0;
  if(reset)elapsed=0;
  $('play').textContent=reduced()?'单步':elapsed?'继续':'播放';
  $('play').title=reduced()?'下一个示例':'从本幕起演示，每幕 6 秒';
 }
 function preset(i){
  pause(true);
  s.values=acts[s.index].presets[i].slice(1);
  s.reverse=s.index===3&&i===3;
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
   pause(true);s.values[i]=Number(input.value);update();
  };
  return {input,out,unit,digits:step<1?2:0};
 }
 function select(index){
  const act=acts[index];s=states[index];
  for(const nodes of [steps,segments])nodes.forEach((b,i)=>{
   b.classList.toggle('done',i<index);
   if(i===index)b.setAttribute('aria-current','step');
   else b.removeAttribute('aria-current');
  });
  $('number').textContent=act.id.slice(1);
  $('title').textContent=act.title;$('subtitle').textContent=act.subtitle;
  $('code').textContent=act.id+' · '+act.step;
  stage.style.setProperty('--accent',index%2?'var(--cyan)':'var(--gold)');
  view.setAttribute('aria-label',act.view);
  $('prev').disabled=index===0;$('next').disabled=index===acts.length-1;
  $('adjust').replaceChildren();controls=act.sliders.map(slider);
  $('quick').replaceChildren();
  quick=act.presets.map(([name],i)=>button($('quick'),name,()=>preset(i)));
 }
 function go(index){
  if(!acts[index])return;
  pause(true);select(index);update();
 }
 // Three reference conditions per act, with a hold at each one.
 function tick(now){
  elapsed=now-start;
  if(elapsed>=6000&&s.index<acts.length-1){
   select(s.index+1);start=now;elapsed=0;
  }
  const act=acts[s.index],i=elapsed<3000?0:1;
  const p=Math.min(1,Math.max(0,(elapsed-i*3000-750)/1500)),u=p*p*(3-2*p);
  const a=act.presets[i],b=act.presets[i+1];
  s.reverse=false;
  s.values=act.sliders.map((row,j)=>{
   const step=row[5]||1,v=a[j+1]+u*(b[j+1]-a[j+1]);
   return Number((Math.round(v/step)*step).toFixed(2));
  });
  update();
  if(elapsed>=6000)pause(true);
  else frame=requestAnimationFrame(tick);
 }
 function play(){
  if(frame){pause();return}
  if(reduced()){
   const i=quick.findIndex((_,j)=>matches(j));
   if(i===quick.length-1){go((s.index+1)%acts.length);preset(0)}
   else preset(i+1);
   return;
  }
  start=performance.now()-elapsed;
  $('play').textContent='暂停';frame=requestAnimationFrame(tick);
 }
 $('openRules').onclick=()=>{
  pause();
  const act=acts[s.index],heading=document.createElement('h3'),p=document.createElement('p');
  heading.textContent=act.id+' · '+act.name;p.textContent=act.theory;
  $('clauses').replaceChildren(heading,p);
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
 function motionChanged(){pause(true);update()}
 media.addEventListener('change',motionChanged);
 new MutationObserver(motionChanged).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 go(0);
 const observer=new ResizeObserver(draw);
 observer.observe(view);observer.observe(inset);
})();
