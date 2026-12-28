const $=s=>document.querySelector(s);
let step=0,frame=0,progress=0;
const first=r=>r.first==null?'未触及':r.intervals.length?r.intervals.map(([a,b])=>fmt(a)+' 至 '+fmt(b)).join('、'):fmt(r.first)+' 接触';
function draw(){
 const x=solve(),{L,tf,tr,a,lock,station,rail,R}=q;
 const cells=[],add=(label,v,ok)=>cells.push(`<div class="stat">${label}<b class="${ok==null?'':ok?'ok':'fail'}">${v}</b></div>`);
 const ok=i=>x.checks[i][1];
 let g,caption,action,compact;
 if(step===0){
  g=plan(x);
  compact='轴距 '+L+'　较小轮距余量 '+f(x.margin)+' mm';
  add('轴距余量',L-1525+' mm',L>=1525);add('轮距比 ≥75%',f(x.ratio*100,2)+'%',x.margin>=0);
  add('较小轮距余量',f(x.margin,2)+' mm',x.margin>=0);add('安装座与排除区',x.staticZone,ok(2));
  add('轮辋 ≥203.2',q.rim,q.rim>=203.2);add('跳动 ≥50',q.travel,q.travel>=50);add('静态离地 ≥30',q.height,q.height>=30);
  caption='斜纹为直行排除区，侧视向上延伸。俯视小色块是左前安装座。轮胎 450 × 200，轮辋另量。';
  action=[L<1525?'轴距不足。':'',x.margin<0?'较小轮距至少应取 '+f(.75*Math.max(tf,tr),2)+' mm。':'',!ok(1)?x.checks[1][3]:'',!ok(2)?'去扫掠步骤移开安装座。':''].join('')||'所列尺寸达到示例下限。轮距比不能保证不侧翻，仍须结合重心检查稳定性。';
 }else if(step===1){
  g=load(x);
  compact='转移 '+f(x.shift)+' N　外减内 '+f(x.difference)+' N';
  add('单轴转移量',f(x.shift)+' N');add('外减内',f(x.difference)+' N');add('内轮',f(x.inside)+' N');add('外轮',f(x.outside)+' N');
  caption='虚线是原来的单轮载荷。比较轮距时保持力矩不变，改变力矩即换了工况。';
  action='内轮减少 '+f(x.shift)+' N，外轮增加同样多，总轴荷仍为 2000 N。'+(ok(0)?'这不能判定前后哪轴先滑。':'轮距或轴距仍有缺口，返回基准复查。');
 }else if(step===2){
  g=corner(x,progress);
  compact='内 '+fmt(x.inner)+'　外 '+fmt(x.outer)+'　限 '+lock+'°';
  add('目标内轮角',fmt(x.inner),ok(3));add('目标外轮角',fmt(x.outer),x.outer<=lock);
  add('内外角差',fmt(x.inner-x.outer));add('限位下最小 R',f(x.minR)+' mm',ok(3));
  x.paths.forEach((v,i)=>add(['内前','外前','内后','外后'][i]+'轮路径半径',f(v)+' mm'));
  caption='前轮在上。内前轮短彩线标出限位方向。轮心至瞬心的连线垂直于滚动方向。动画按目标几何走一段圆弧。';
  action=(ok(3)?'目标内轮角还剩 '+fmt(lock-x.inner)+' 限位余量。':'目标超限，后轴中点半径至少还要加 '+f(x.minR-R)+' mm。')+(ok(4)?'继续核对动态与实物。':'限位范围内安装座存在投影接触风险。');
 }else{
  g=clearance(x);
  compact=a+'°　横向 '+f(x.gap,2)+' mm　'+x.current;
  add('当前横向余量',f(x.gap,2)+' mm',x.gap>0?true:null);add('当前矩形',x.current,x.current==='分离');
  add('正向风险区间',first(x.left),x.left.first==null);add('负向风险区间',first(x.right),x.right.first==null);
  add('全角横向边界 y',f(x.limit,2)+' mm');add('限位下最小 R',f(x.minR)+' mm',ok(3));
  caption='深框是当前轮胎，浅灰为左右扫掠，色块是安装座。两条横虚线标出胎内缘和管基准。下方角度尺的粗色段为风险区间，竖标是当前角。';
  action=(x.gap<=0&&x.current==='分离'?'横向已无正余量，但有限座与轮胎在平面上错开。':'')+
   (!ok(4)?'扫掠途中存在投影接触。将外侧基准收至 y < '+f(Math.floor(x.limit*100)/100,2)+' 可留横向空间，也会挤占舱宽。移座须重查悬架硬点。':'单座平面扫掠分离，仍需检查轮辋、跳动和限位机构。')+
   (rail<390?'相对 390，若左右对称内收，前舱外宽少 '+2*(390-rail)+' mm，回查踏板与检测板。':'')+(!ok(0)?'轴距或轮距需复查。':'')+(!ok(3)?'当前限位达不到目标弯。':'');
  if(step===4){
   compact='教学待处理 '+x.checks.filter(r=>!r[1]).length+' 项';
   const values=[L+' / '+tf+' / '+tr+' mm',q.rim+' / '+q.travel+' / '+q.height+' mm',x.staticZone,'目标 '+R+'，最小 '+f(x.minR),'正向 '+first(x.left)+'，负向 '+first(x.right)];
   $('#controls').innerHTML=x.checks.map(([name,pass,n,msg],i)=>`<div class="check"><span>${name}<br><small>${values[i]}</small><br><small class="${pass?'ok':'fail'}">${pass?'本例预筛满足':msg}</small></span><button data-go="${n}">复查</button></div>`).join('');
   action=compact+'。即使全部满足，仍需完成下列实车核查。';
  }
 }
 $('svg').innerHTML=g;$('#stats').innerHTML=cells.join('');$('#legend').textContent=caption;$('#action').textContent=action;$('#compact').textContent=compact;
 for(const e of document.querySelectorAll('input')){
  if(e.id==='a'){e.min=-lock;e.max=lock}
  e.value=q[e.id];e.previousElementSibling.value=q[e.id];
 }
}
function stop(){
 cancelAnimationFrame(frame);frame=0;
 if($('#play'))$('#play').textContent=['','演示加宽','演示转弯','左右打到底'][step];
}
function play(){
 if(frame){stop();return}
 const start=performance.now();
 $('#play').textContent='暂停';
 function tick(now){
  const t=Math.min(1,Math.max(0,(now-start)/(step===3?6400:3300)));
  if(step===1)q.tr=900+5*Math.round(60*t);
  if(step===2)progress=t;
  if(step===3)q.a=Math.round(q.lock*(t<.25?4*t:t<.75?2-4*t:4*t-4));
  draw();
  if(t<1)frame=requestAnimationFrame(tick);else stop();
 }
 frame=requestAnimationFrame(tick);
}
function show(n){
 stop();step=n;
 const rulePage=document.getElementById('rulePage'),pageNumber=[23, 23, 25, 25, 25][n];
 rulePage.hash='page='+pageNumber;
 rulePage.textContent=(n===1?'轮距依据，力矩示例另算 · ':n===2?'限位依据，转角为几何推导 · ':'')+'2026 中国赛最终版 · PDF '+pageNumber+' 页起 ↗（联网）';
 
 const lesson='steer circle steer steer -'.split(' ')[n];
 $('#studyReturn').href='/*MAIN*/#study'+(lesson==='-'?'':'/'+lesson);
$('#ruleReturn').href='/*MAIN*/#exam/'+(["TL/T2.1.1", "TL/T2.3.1", "TL/T3.3.1", "TL/T3.1.1", "TL/T3.1.1"])[n];
 $('#studyReturn').textContent='← '+(lesson==='-'?'五项设计任务':'回看原理与复算依据');
 $('#handoff').hidden=n!==4;progress=0;
 const [,title,why,fieldsHere,fig,notes]=stages[n];
 $('nav').innerHTML=stages.map(([k],i)=>`<button data-go="${i}" ${i===n?'aria-current="step"':''}>${i+1} ${k}</button>`).join('');
 $('h1').textContent=title;$('#why').textContent=why;$('#fig').textContent=fig;$('#notes').textContent=notes;
 $('#todo').innerHTML=n===4?'<h2>实车核查清单</h2><ol>'+pending.map(s=>'<li>'+s+'</li>').join('')+'</ol>':'';
 $('svg').setAttribute('aria-label',title);
 $('h2').textContent=n===4?'回查尺寸':'调整方案';
 $('#controls').innerHTML=fieldsHere.split(' ').filter(Boolean).map(k=>{
  const [name,,min,max,inc=1]=fields[k];
  return `<label>${name}<output></output><input type="range" id="${k}" min="${min}" max="${max}" step="${inc}"></label>`;
 }).join('');
 $('#examples').innerHTML=(n>=1&&n<=3?'<button id="play"></button> ':'')+demos[n].map(([t],i)=>`<button data-try="${i}">${t}</button>`).join(' ');
 stop();$('#back').hidden=n===0;$('.next').hidden=n===4;draw();scrollTo(0,0);
}
function change(d){
 stop();Object.assign(q,d);q.a=Math.max(-q.lock,Math.min(q.lock,q.a));draw();
}
$('#controls').oninput=({target:e})=>change({[e.id]:e.valueAsNumber});
document.onclick=({target:e})=>{
 if(e.dataset.go!=null)show(+e.dataset.go);
 if(e.dataset.try!=null)change(demos[step][e.dataset.try][1]);
 if(e.id==='play')play();
};
$('#back').onclick=()=>show(step-1);$('.next').onclick=()=>show(step+1);
$('#theme').onchange=e=>document.body.className=e.target.value;
$('#save').onclick=()=>{
 stop();
 const report={version:'FormulaLab v40 · 教学预筛，非实车认证',units:'mm / ° / N / N·m',inputs:q,labels:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v[0]])),result:solve(),pathsOrder:'内前、外前、内后、外后',basis:stages.map(s=>[s[4],s[5]]),pending:pending.map(item=>({item,status:'待实测',evidence:''}))};
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));a.download='车轮与前舱-核查清单.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
function openStep(){
 const k=location.hash.slice(1);
 show(/^[0-4]$/.test(k)?Number(k):0);
}
openStep();

