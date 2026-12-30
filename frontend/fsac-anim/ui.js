;(()=>{
 const $=id=>document.getElementById(id);
 const {acts,initial,sample}=fsacAnim;
 const view=$('view'),inset=$('inset'),stage=$('stage'),rules=$('rules');
 const render=createFsacStudio(view,inset);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>media.matches||document.documentElement.dataset.motion==='reduced';
 const states=acts.map((_,i)=>initial(i));
 let s,controls,quick,replay,frame=0,start=0,elapsed=0,replayOnly=false;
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
  b.title=act.id+' · '+act.title;
  b.setAttribute('aria-label',b.title);return b;
 });
 function matches(i){
  const row=acts[s.index].presets[i];
  return s.values.every((v,j)=>v===row[j+1]);
 }
 function update(){
  const act=acts[s.index],m=sample(s);
  controls.forEach(({input,out,unit},i)=>{
   input.value=s.values[i];
   out.textContent=s.index===3&&i===0?fsacAnim.stages[s.values[i]]:
    s.values[i].toFixed(input.step<.1?2:input.step<1?1:0)+unit;
   input.setAttribute('aria-valuetext',out.textContent);
  });
  quick.forEach((b,i)=>b.setAttribute('aria-pressed',String(matches(i))));
  stage.classList.toggle('fault',!!m.fault);
  for(const id of ['metric','result','note']){
   if($(id).textContent!==m[id])$(id).textContent=m[id];
  }
  inset.setAttribute('aria-label',act.dial+' · '+m.dial+' '+m.unit);
  view.setAttribute('aria-label',act.view+' · '+m.description);
  replay=render(s,m,reduced());
 }
 function pause(reset=false){
  cancelAnimationFrame(frame);frame=0;
  stage.classList.toggle('paused',!reset);
  if(reset){elapsed=0;replayOnly=false}
  $('play').textContent=reduced()?'单步':elapsed?'继续':'播放';
  $('play').title=reduced()?'下一个示例':'从本幕起演示，每幕 6 秒';
 }
 function preset(i){
  pause(true);
  s.values=acts[s.index].presets[i].slice(1);
  update();
 }
 function slider([name,min,max,unit,step=1],i){
  const label=document.createElement('label'),input=document.createElement('input'),out=document.createElement('output');
  input.type='range';input.id='range'+i;
  input.min=min;input.max=max;input.step=step;input.value=s.values[i];
  input.setAttribute('aria-label',name);
  label.htmlFor=input.id;out.setAttribute('for',input.id);out.setAttribute('aria-live','off');
  label.append(document.createTextNode(name),input,out);$('adjust').append(label);
  input.oninput=()=>{
   pause(true);s.values[i]=Number(input.value);
   update();
  };
  return {input,out,unit};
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
  $('prev').disabled=index===0;$('next').disabled=index===acts.length-1;
  $('adjust').replaceChildren();controls=act.sliders.map(slider);
  $('quick').replaceChildren();
  quick=act.presets.map(([name],i)=>button($('quick'),name,()=>preset(i)));
  if(index===4){
   let step=0;
   button($('quick'),reduced()?'逐步回放':'轨迹回放',()=>{
    pause(true);
    if(reduced()){step=(step+1)%9;replay(step/8);return}
    replayOnly=true;play();
   });
  }
 }
 function go(index){
  if(!acts[index])return;
  pause(true);select(index);update();
 }
 // Interpolate the presets with a short hold at each end of a transition.
 function tick(now){
  elapsed=Math.max(0,now-start);
  if(elapsed>=6000&&s.index<acts.length-1){
   select(s.index+1);start=now;elapsed=0;
  }
  const act=acts[s.index],last=act.presets.length-1,period=6000/last;
  const i=Math.min(last-1,Math.floor(elapsed/period));
  const p=Math.min(1,Math.max(0,(elapsed/period-i-.25)*2)),u=p*p*(3-2*p);
  const a=act.presets[i],b=act.presets[i+1];
  if(!replayOnly){
   // State snapshots are discrete, including the two independent stop outcomes.
   const values=s.index===3?act.presets[Math.min(last,Math.floor(elapsed/1200))].slice(1):
    a.slice(1).map((v,j)=>{
     const step=act.sliders[j][4]||1;
     return Number((v+Math.round(u*(b[j+1]-v)/step)*step).toFixed(2));
    });
   if(elapsed===0||values.some((v,j)=>v!==s.values[j])){
    s.values=values;update();
   }
  }
  if(replay)replay(Math.min(1,elapsed/6000));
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
  if(!replayOnly&&!elapsed&&s.index===acts.length-1&&matches(quick.length-1))go(0);
  stage.classList.remove('paused');
  start=performance.now()-elapsed;
  $('play').textContent='暂停';frame=requestAnimationFrame(tick);
 }
 $('openRules').onclick=()=>{
  pause();
  const act=acts[s.index],heading=document.createElement('h3'),p=document.createElement('p');
  heading.textContent=act.id+' · '+act.step;p.textContent=act.theory;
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
 function motionChanged(){
  pause(true);select(s.index);update();
 }
 media.addEventListener('change',motionChanged);
 new MutationObserver(motionChanged).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
 go(0);
})();
