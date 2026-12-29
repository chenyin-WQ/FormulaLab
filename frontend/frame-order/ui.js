;(() => {
 const byId=id=>document.getElementById(id);
 const view=byId('view'), inset=byId('inset'), slider=byId('slider'), rules=byId('rules');
 const {acts,phases,grades,geometry,mix}=frameOrder;
 window.frameOrder=frameOrder;
 const render=createFrameStudio(view,inset);
 const baseHref=document.querySelector('header a')?.getAttribute('href') || 'index.html';
 byId('study').href=baseHref+'#exam/TS/T4.1.1';
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 const reduced=()=>media.matches||document.documentElement.dataset.motion==='reduced';
 const state={index:0,value:0,grade:0,braced:false,cam:acts[0].camera.slice(),clock:0,fade:1};
 let playing=!reduced(), previous=0, pending=0, origin=state.cam;
 const tones=['#ff9292','#67e8f9','#facc15','#facc15','#67e8f9','#38bdf8','#22d3ee','#ff9292','#facc15','#67e8f9'];

 function button(parent,label,index){
  const node=document.createElement('button');
  node.setAttribute('aria-label',label);
  node.title=label;
  node.onclick=()=>go(index);
  parent.append(node);
  return node;
 }
 const steps=phases.map((label,i)=>{
  const node=button(byId('steps'),label,acts.findIndex(a=>a.phase===i));
  node.textContent=label;
  return node;
 });
 const segments=acts.map((act,i)=>button(byId('segments'),'第 '+(i+1)+' 幕 · '+act.title,i));
 function progress(nodes,current){
  nodes.forEach((node,i)=>{
   node.classList.toggle('done',i<current);
   if(i===current)node.setAttribute('aria-current','step');
   else node.removeAttribute('aria-current');
  });
 }
 grades.forEach((g,i)=>byId('tube').add(new Option(g.name+' · '+g.size+' mm',i)));
 function section(){
  const g=grades[state.grade];
  byId('sectionData').textContent='规则下限 I = '+g.minI+' mm⁴ · A = '+g.minA+' mm²';
 }
 function status(node,message,fault){
  node.textContent=message;
  node.classList.toggle('fault',fault);
 }
 function readout(){
  const {index,value}=state;
  slider.value=value;
  byId('value').textContent=value+(index===8?'%':' mm');
  const result=byId('result');
  if(index===8){
   status(result,'已完成 '+Math.floor(value*frameOrder.members.length/100)+' / 59 根',false);
   return;
  }
  const {gap,warning,clearance}=geometry(index,value);
  if(index===2)status(result,gap<25?'净距 < 25 mm':'净距 ≥ 25 mm',gap<25);
  if(index===3)status(result,warning||'盘顶低于前环，视线畅通',!!warning);
  if(index===4)status(result,'头盔净空 '+clearance.toFixed(1)+(clearance<50?' < 50 mm':' ≥ 50 mm'),clearance<50);
 }
 function bracing(){
  byId('brace').setAttribute('aria-pressed',String(state.braced));
  status(byId('load'),state.braced?'角点成三角，杆件承受轴向拉压':'斜撑接在半腰，横管承受弯矩',!state.braced);
  byId('subtitle').style.color=state.braced?'#67e8f9':tones[7];
 }
 function go(index){
  const act=acts[index];
  if(!act)return;
  origin=state.cam.slice();
  state.fade=reduced()||index===state.index?1:0;
  state.index=index;
  state.clock=0;
  state.value=act.control?.[3]??0;
  state.braced=false;
  if(state.fade===1)state.cam=act.camera.slice();
  progress(steps,act.phase);
  progress(segments,index);
  byId('steps').classList.toggle('complete',index===9);
  byId('number').textContent=String(index+1).padStart(2,'0');
  byId('title').textContent=act.title;
  byId('subtitle').textContent=act.subtitle;
  byId('subtitle').style.color=tones[index];
  byId('prev').disabled=index===0;
  byId('next').disabled=index===9;
  byId('panel').hidden=!act.control&&index!==7&&index!==9;
  byId('adjust').hidden=!act.control;
  byId('grade').hidden=index!==8;
  byId('bracing').hidden=index!==7;
  byId('links').hidden=index!==9;
  inset.hidden=index!==3&&index!==8;
  inset.setAttribute('aria-label',index===3?'车手视角':'管壁截面');
  if(act.control){
   const [label,min,max]=act.control;
   byId('quantity').textContent=label;
   slider.min=min;
   slider.max=max;
   readout();
  }
  if(index===7)bracing();
  if(index===8)section();
  render(state);
  playback(playing);
 }

 function schedule(){
  if(!pending&&(playing||state.fade<1))pending=requestAnimationFrame(tick);
 }
 function playback(on){
  playing=on;
  previous=performance.now();
  byId('play').textContent=playing?'暂停':'播放';
  schedule();
 }
 function tick(now){
  pending=0;
  const dt=Math.max(0,Math.min(.1,(now-previous)/1000));
  previous=now;
  const {index}=state, act=acts[index];
  let dirty=state.fade<1;
  if(dirty){
   const t=state.fade=Math.min(1,state.fade+dt/.85);
   state.cam=mix(origin,act.camera,t*t*(3-2*t));
  }
  if(playing){
   state.clock+=dt;
   if(!reduced()){
    if(index===8){
     const value=Math.min(100,Math.floor(100*state.clock/(act.duration-1)));
     if(value!==state.value){
      state.value=value;
      readout();
      dirty=true;
     }
    }
    if(index===9&&state.fade===1)state.cam[0]+=dt*5;
    if(index===6||index===9)dirty=true;
   }
   if(state.clock>=act.duration){
    if(index<9)return go(index+1);
    playback(false);
   }
  }
  if(dirty)render(state);
  schedule();
 }
 function toggle(){
  if(!playing&&state.index===9&&state.clock>=acts[9].duration)go(0);
  playback(!playing);
 }
 function reset(){
  state.fade=1;
  state.cam=acts[state.index].camera.slice();
  render(state);
 }
 function motionChanged(){
  if(!reduced())return;
  playback(false);
  if(state.fade<1)reset();
 }
 media.addEventListener('change',motionChanged);
 new MutationObserver(motionChanged).observe(document.documentElement,{attributes:true,attributeFilter:['data-motion']});
 byId('play').onclick=toggle;
 byId('prev').onclick=()=>go(state.index-1);
 byId('next').onclick=()=>go(state.index+1);
 byId('reset').onclick=reset;
 slider.oninput=()=>{
  playback(false);
  state.value=slider.valueAsNumber;
  if(state.index===8)state.clock=state.value*(acts[8].duration-1)/100;
  readout();
  render(state);
 };
 byId('tube').onchange=event=>{
  state.grade=event.target.selectedIndex;
  section();
  render(state);
 };
 byId('brace').onclick=()=>{
  state.braced=!state.braced;
  bracing();
  render(state);
 };

 const pointers=new Map();
 function distance(){
  const [a,b]=pointers.values();
  return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
 }
 function zoom(factor){
  const base=acts[state.index].camera[2];
  state.cam[2]=Math.max(base*.45,Math.min(base*3,state.cam[2]*factor));
 }
 view.onpointerdown=e=>{
  if(e.button!==0||pointers.size>=2)return;
  view.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,e);
  playback(false);
  if(state.fade<1)reset();
 };
 view.onpointermove=e=>{
  const last=pointers.get(e.pointerId);
  if(!last)return;
  const span=pointers.size===2?distance():0;
  pointers.set(e.pointerId,e);
  if(span)zoom(distance()/span);
  else{
   state.cam[0]+=(e.clientX-last.clientX)*.35;
   state.cam[1]=Math.max(-85,Math.min(85,state.cam[1]+(e.clientY-last.clientY)*.3));
  }
  render(state);
 };
 view.onlostpointercapture=e=>pointers.delete(e.pointerId);
 view.addEventListener('wheel',e=>{
  e.preventDefault();
  if(state.fade<1)reset();
  zoom(Math.exp(-e.deltaY*(e.deltaMode ? .04 : .001)));
  render(state);
 },{passive:false});

 function highlight(parent,text){
  const pattern=/必须|禁止|不得|不能|不允许|至少|不小于|不超过|[≥≤<>]?\d+(?:[.,]\d+)*(?:\s*(?:mm[²⁴]?|MPa|GPa|kN|°|%))?/g;
  let start=0;
  for(const match of text.matchAll(pattern)){
   parent.append(document.createTextNode(text.slice(start,match.index)));
   const mark=document.createElement('mark');
   mark.className=/\d/.test(match[0])?'hl-num':'hl-must';
   mark.append(document.createTextNode(match[0]));
   parent.append(mark);
   start=match.index+match[0].length;
  }
  parent.append(document.createTextNode(text.slice(start)));
 }
 byId('openRules').onclick=()=>{
  playback(false);
  const list=byId('clauses');
  list.replaceChildren();
  for(const key of acts[state.index].keys){
   for(const {id,page,text} of frameOrderRawClauses[key]||[]){
    if(id!==key)continue;
    const heading=document.createElement('h3'), paragraph=document.createElement('p');
    heading.append(document.createTextNode(id+' · 第 '+page+' 页'));
    highlight(paragraph,text);
    list.append(heading,paragraph);
   }
  }
  rules.showModal();
  rules.scrollTop=0;
 };
 byId('closeRules').onclick=()=>rules.close();
 document.addEventListener('keydown',e=>{
  if(rules.open){
   if(e.key==='Escape')rules.close();
   return;
  }
  if(e.target.closest('input,select,button,textarea')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowLeft')go(state.index-1);
  else if(e.key==='ArrowRight')go(state.index+1);
  else if(e.code==='Space'||e.key===' '){if(!e.repeat)toggle()}
  else return;
  e.preventDefault();
 });
 go(0);
 new ResizeObserver(()=>render(state)).observe(view);
})();
