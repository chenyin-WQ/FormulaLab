const ref=sweep(350,.68);
let current,rows,frame;
function stop(){
 cancelAnimationFrame(frame);frame=0;
 el('play').textContent='往复';el('play').setAttribute('aria-pressed','false');
}
function update(){
 try{
  const H=+el('h').value,f=+el('f').value/100;
  const p=atTravel(H,f,+el('z').value);
  if(!current||current.H!==H||current.f!==f)rows=sweep(H,f);
  display(p,rows,ref);current=p;
  el('err').textContent=el('reach').textContent=el('check').textContent='';
  el('save').disabled=el('csv').disabled=false;
 }catch(err){
  stop();el('err').textContent=err.message;el('save').disabled=el('csv').disabled=true;
 }
}
function change(k,n){stop();el(k).value=n;update()}
for(const k of ['h','z','f'])el(k).oninput=()=>change(k,el(k).value);
for(const k of ['h','z'])document.querySelectorAll('[data-'+k+']').forEach(b=>b.onclick=()=>change(k,b.dataset[k]));
el('reset').onclick=()=>{el('h').value=350;el('f').value=68;change('z',0)};
el('theme').onchange=e=>document.body.className=e.target.value;
el('keep').onclick=()=>{
 stop();
 const dif=current.u-len(sub(C0,[305,350]));
 el('check').textContent=Math.abs(dif)>1e-7?`拒绝原长方案。锁定静态球心时差 ${signed(dif,3)} mm，无法同时闭合。图中仍用重算的 DC 长。`:'几何长度相符。仍须核实实体调节量和公差。';
};
el('solve').onclick=()=>{
 stop();
 try{
  const p=atTravel(current.H,current.f,el('askZ').valueAsNumber);
  el('reach').textContent=`独立试算：轮跳 ${signed(p.travel)} mm，下臂转角 ${signed(p.theta,4)}°，外倾 ${signed(p.camber)}°。主图保持原位。`;
 }catch(err){el('reach').textContent=err.message}
};
el('askZ').oninput=()=>el('reach').textContent='';
el('play').onclick=()=>{
 if(frame)return stop();
 const start=performance.now(),phase=Math.asin(current.travel/50);
 el('play').textContent='暂停';el('play').setAttribute('aria-pressed','true');
 let last=0;
 function tick(now){
  frame=requestAnimationFrame(tick);
  if(now-last<40)return;
  last=now;el('z').value=50*Math.sin(phase+(now-start)*Math.PI/4500);update();
 }
 frame=requestAnimationFrame(tick);
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
function download(name,text,type){
 stop();
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
el('save').onclick=()=>{
 const {H,f}=current;
 const report={版本:'FormulaLab v45 · 右轮前视教学投影，非制造坐标',坐标:'[x,z] mm，静态地面中线原点，车外和上方正。转角相对静态逆时针正，外倾顶向外正。',
  定义:names,字段:'H 上内点高度，f 下眼沿 AB 比例，theta 下臂转角 °，upperAngle 上臂转角 °，u 上臂投影长 mm，camber 外倾 °，travel 轮跳 mm，track 镜像轮距变化 mm，spring 眼距 mm，stroke 压缩 mm，ratio 压缩/轮跳局部导数，bookMR 本例倒数，gain °/mm',
  静态:pose(H,f,0),当前:current,原方案同轮跳:atTravel(350,.68,current.travel),练习目标:{外倾度:-2,上跳25:atTravel(H,f,25)},
  支路:'cross(B-D,C-D)>0，D 移动重定上臂长；AB 相对静态 ±12°，0.25° 采样。',窗口两端:[rows[0],rows.at(-1)],
  依据:'原书 PDF 145/148–149/153，2026 FSC PDF25 T3.1.1–2 T3.3.3。目标和尺寸是假设。',
  待核:{轮胎数据:null,纵向坐标:null,球铰限位:null,减振器行程:null,载人实测:null,转向前束及干涉:null,安装点可见性:null,车检:null}};
 download('双叉臂前视核查-未实测.json',JSON.stringify(report,null,2),'application/json');
};
el('csv').onclick=()=>{
 const head='下臂角_deg,轮跳_mm,外倾_deg,镜像轮距变化_mm,眼距_mm,压缩_mm,r,MR书,增益_deg每mm,H_mm,P比例,Bx,Bz,Cx,Cz,Wx,Wz';
 download('双叉臂教学曲线.csv','\ufeff'+[head,...rows.map(p=>[p.theta,p.travel,p.camber,p.track,p.spring,p.stroke,p.ratio,p.bookMR,p.gain,p.H,p.f,...p.B,...p.C,...p.W].map(x=>fmt(x,7)).join(','))].join('\r\n'),'text/csv;charset=utf-8');
};
update();
