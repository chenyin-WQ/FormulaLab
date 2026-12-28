// BV19BuC6BEHE — 演示表复算，力单位 N，面积 mm²，压力 MPa。
const brakeCourse='BV19BuC6BEHE';
function solveBrake(a,front,ri,mu,foot,Af=285,Ar=285,lever=3,bias=60){
  const F=280*a,transfer=F*345/1530;
  const z=280*9.8+425.31,zf=280*9.8*700.4/1530+transfer+425.31*front/100;
  const R=2/3*(97.7**3-ri**3)/(97.7**2-ri**2);
  const wheels=[zf/z,1-zf/z].map((share,i)=>{
    const T=F*share/2*.2032,N=T*1000/(2*mu*R),P=N/([1013,506][i]*.97);
    const A=i?Ar:Af,drive=foot*lever*(i?100-bias:bias)/100;
    const supply=drive*.95/A,torque=supply*[1013,506][i]*.97*2*mu*R/1000;
    return {T,N,P,push:P*A/.95,drive,supply,torque,delta:torque-T};
  });
  const total=wheels[0].push+wheels[1].push;
  return {F,transfer,zf,zr:z-zf,R,wheels,total,ratio:total/foot,grip:F/z,
    fixed:Math.max(...wheels.map(w=>lever*w.push/w.drive)),split:100*wheels[0].push/total,reserve:foot*lever-total};
}
studyLabs.hydraulic=[[
  {label:'减速度 m/s²',value:14.7,min:4,max:16,step:.1},
  {label:'前轴下压力 %',value:45.78,min:20,max:80,step:.01},
  {label:'有效内半径 mm',value:71.9,min:55,max:90,step:.1},
  {label:'片盘摩擦系数',value:.42,min:.25,max:.6,step:.01},
  {label:'脚力 N',value:700,min:300,max:900,step:10},
  {label:'前主缸面积 mm²',value:285,min:200,max:400,step:5},
  {label:'后主缸面积 mm²',value:285,min:200,max:400,step:5},
  {label:'试选踏板比',value:3,min:2,max:5,step:.05},
  {label:'前推力份额 %',value:60,min:30,max:85,step:.5}
],(...args)=>{
  const x=solveBrake(...args),{F,transfer,zf,zr,R,wheels:[f,r],total,ratio,grip,split,reserve}=x;
  const ring=(r,c,w)=>`<circle cx="83" cy="83" r="${r*.76}" fill="none" stroke-width="${w}" class="${c}"/>`;
  const graphic=ring((97.7+args[2])/2,'ink',.76*(97.7-args[2]))+ring(R,'hot',3)+
    `<text x="54" y="88">${R.toFixed(2)}</text><text x="182" y="33">前轴 / 后轴 · N</text>${[zf,zr].map((v,i)=>`<path class="${i?'ink':'hot'}" d="M183 ${51+56*i}h${165*v/(zf+zr)}" stroke-width="10"/><text x="182" y="${79+56*i}">${v.toFixed(1)}</text>`).join('')}`;
  const values={'总力 N':F,'转移 N':transfer,'前轴 %':100*zf/(zf+zr),'等效半径 mm':R,
    '前轮 N·m':f.T,'后轮 N·m':r.T,'前单片 N':f.N,'后单片 N':r.N,'需前 MPa':f.P,'需后 MPa':r.P,'需前推杆 N':f.push,'需后推杆 N':r.push,'合计 N':total,
    '所需胎地 μ':grip,'目标前推 %':split,'固定分配下限':x.fixed,'所需理想比':ratio};
  const note='推力总余量 '+reserve.toFixed(1)+' N。'+(f.delta<0||r.delta<0?
    (f.delta<0?'前':'')+(r.delta<0?'后':'')+'路不足。先对齐目标前推份额，再核对踏板比。':'两路静力输出覆盖目标，仍须核分配与抱死顺序。');
  return [graphic,values,note,x];
}];
function brakeRecord(args,x=solveBrake(...args)){
  return {边界:'固定下压力，教学预筛，未实测',输入:Object.fromEntries(studyLabs.hydraulic[0].map((v,i)=>[v.label,args[i]])),
      假设:'280 kg，轴距1530，质心高345，后轴至质心700.4，轮半径203.2，摩擦外半径97.7 mm；单侧1013/506 mm²，效率钳0.97、主缸0.95，下压力425.31 N',
      结果:x,说明:'前后单轮依次。T/torque 需/供 N·m，delta 供−需，P/supply 需/供 MPa，N 单片力，push/drive 需/供推力 N，split 目标前推%，grip 所需胎地μ，fixed 固定分配下限，ratio 理想比，reserve 总推力余量 N',
      来源:[brakeCourse,'2026 中国赛 T7.1–2',...brakeCues.slice(12).map(v=>v.slice(0,5))],
      待核:['主缸排量和自由行程','脚力、双路实测管压和轮速','制动器热态与轮胎数据','踏板承载及独立回路'],实测:null};
}
function compareBrake(lab,x,args){
  lab.closest('.brake38').querySelector('[data-to-hub]').onclick=()=>hubTransfer=args.slice();
  const panel=lab.querySelector('.b43');
  const fmt=n=>n.toFixed(2);
  lab.querySelector('.gap43').innerHTML='单轮扭矩差 N·m<br>'+x.wheels.map((v,i)=>'<span>'+(i?'后 ':'前 ')+fmt(v.delta)+'</span>').join('　');
  panel.innerHTML=x.wheels.map(({T,torque,P,supply,delta},i)=>{
    const scale=100/Math.max(T,torque);
    return `<div>${i?'后':'前'}单轮 · 差 ${fmt(delta)} N·m
      <div style="width:${T*scale}%"></div><div style="width:${torque*scale}%"></div>
      需 ${fmt(P)} → 供 ${fmt(supply)} MPa<br>需 ${fmt(T)} → 供 ${fmt(torque)} N·m</div>`;
  }).join('');
  lab.querySelector('[data-brake]').onclick=()=>{
    const record=brakeRecord(args,x);
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));
    a.download='制动选型复算.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
  };
}
function brakeStudy(){
  return `<section class="knotes brake38"><b>制动设计 · L2 片段核验</b>
  <p>352 段机器转录与 51 张抽帧。无连续音视频，未给整课评分。先看表格为何算出一个落在摩擦带外的半径。</p>
  <details><summary>按证据定位 · 18 段　搜 #02 加标题可定位，原片需联网</summary>
  ${brakeCues.map(([a,b,i,j,t,n,p])=>`<p><a href="https://www.bilibili.com/video/${brakeCourse}/?t=${Math.floor(a)}" target="_blank" rel="noopener">${clockStudy(a)}–${clockStudy(b)}　${t} ↗</a><br>${n}<br><small>转录 ${i}–${j} · ${p.length?'抽帧秒数 '+p.join('、'):'本段无抽帧'}</small></p>`).join('')}</details>
  <details class="brakeSolve"><summary>复算 · 从 42.73 到 85.45 mm，再推到踏板</summary>
  <p>画面 480、510 秒展示盘，540–630 秒改式。均匀面压时，每条窄环的法向力与 r dr 成正比。力矩再乘 r，故等效半径 R = ∫r²dr / ∫rdr = ⅔(b³−a³)/(b²−a²)。a、b 为有效内外半径 71.9、97.7 mm。若按直径公式误用 ⅓，42.73 mm 小于内边界。图中亮线应始终在环带内。</p>
  <p>讲者示例约 50 km/h、1.5 g。按图中舍入值重算，280 kg、g=9.8、轴距 1530 mm、质心高 345 mm，静态前轴占 700.4/1530。下压力按画面两轴合计约 425.31 N 固定，改变前轴占比可检查气动假设。</p>
  <p>平路准静态，忽略阻力与旋转惯量。前轴法向力 = 静载 + 前下压力 + ma h/L，后轴减去转移量。两轴取相同附着利用率，左右均分。单轮扭矩 T = ma × 轴荷占比 × 0.2032 m / 2。该比例不能直接当管压比。</p>
  <p>先看需求，再调最后四项试选值。把踏板比改为 3.5，再将前推力份额从 60% 调到 70%。总推力有余时，后路也可能不足。平衡杆按推力分配，不能照搬前轴荷百分比。</p>
  ${studyLab('hydraulic')}
  <p>上条为目标扭矩，下条为理论输出，各轴独立缩放。差值为供减需。固定分配下限取两路各自所需踏板比的较大值，此时另一路可能过量。理想比假设正好按目标推力分配。供压 = 脚力 × 踏板比 × 本路份额 × 0.95 / 主缸面积。主缸越小越省力，同排液量需更长行程。加大踏板比也放大脚端行程。先查可用行程与管压限值，再用标定脚力、两路管压与轮速验证。所需胎地 μ = 总力 / 总法向力，不是片盘 μ。</p>
  <p>示例假设固定对置钳，两片等载。总夹紧力为单片法向力的两倍，用总夹紧力算扭矩时不再乘 2。单片法向力 N = 1000T/(2μR)，管压 P = N/(单侧活塞面积 × 0.97)。假定前后单侧有效面积为 1013、506 mm²，未核实实物钳型，1 N/mm² = 1 MPa。主缸推力 = P × 主缸面积 / 0.95（默认 285 mm²）。杠杆比为两推力之和除以脚力，尚未计入踏板损失、角度变化与行程。按默认值对照 720、780 秒，推力约 1335、888 N。改变内半径，观察相同扭矩需要的压力。</p>
  <p>独立核验要用实物尺寸、两路标定管压与轮速曲线。缺少轮胎数据不能确认可达减速度。讲者没有完成踏板几何校核。</p></details>
  <details><summary>2026 中国赛 · 700 N 和 2000 N 分别指什么？</summary>
  <p>700 N 是示例脚力。<a href="${studySources.cn[1]}#page=62" target="_blank" rel="noopener">最终版第 61–62 页 ↗</a> T 7.1.1–2 要求单一控制作用于四轮，两套独立液压回路，各有专用储液罐，一路失效后另一路仍须至少制动两轮。T 7.1.9 的至少 2000 N 是踏板与相关组件的承载要求。T 7.2.1 检查制动至静止、四轮抱死且不跑偏。算例没有证明这些要求已满足。</p></details>
  <div class="kentry"><a href="#study">返回设计任务</a><a data-to-hub href="#series/braking/4/check">带当前算例到轮边 · 选前后轮</a><a href="#study/brake">轴荷原理</a><a href="#calc/3">换车重与轴距</a><a href="#calc/8">单盘温升</a><a href="#article/6">制动设计准则</a></div></section>`;
}
