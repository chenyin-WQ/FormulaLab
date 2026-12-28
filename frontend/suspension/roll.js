// This exercise shares the suspension window and never writes learning progress.
const rollFields=[
 ['spring','每轮弹簧 · N/mm',1],['bar','整轴防倾杆 · N·m/°',5],
 ['track','轮距 · mm',5],['ratio','局部 r · 压缩 / 轮跳',.001],['mass','单角簧上质量 · kg',1]
];
let setup=rollDefault(),reference=rollDefault(),activeEnd='front',picked={H:350,f:.68,z:0,ratio:setup.front.ratio};
function pairInput(){
 const v=setup[activeEnd],name=activeEnd==='front'?'前':'后';
 el('rollSliders').innerHTML=rollFields.map(([k,label,step])=>{
  const [min,max]=rollLimits[k];
  return `<label>${name}${label}<output id="value-${k}"></output><input id="roll-${k}" type="range" min="${min}" max="${max}" step="${step}" value="${v[k]}"></label>`;
 }).join('');
 document.querySelectorAll('[data-axis]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.axis===activeEnd));
 el('ay').value=setup.g;
 paintRoll();
}
function rollGraphic(budget){
 const {axes,deg}=budget;
 const ampli=Math.min(3,30/(.205*Math.max(...axes.map(a=>a.wheelMM))));
 const txt=(x,y,s)=>`<text x="${x}" y="${y}" text-anchor="middle">${s}</text>`;
 const path=(d,c,w,dash='')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" fill="none" stroke-linecap="round"/>`;
 const top=txt(99,24,'左 · 内轮')+txt(461,24,'右 · 外轮')+txt(280,24,fmt(deg,2)+'°');
 const diagram=axes.map((a,i)=>{
  const y=89+165*i,dx=a.t*102.5,dy=a.wheelMM*.205*ampli;
  let shapes=path(`M${280-dx} ${y}H${280+dx}`,'var(--sub)',2,'4 6');
  shapes+=path(`M${280-dx} ${y-dy}L${280+dx} ${y+dy}`,'var(--act)',10);
  for(const side of [-1,1]){
   const x=280+side*dx,end=y+side*dy,bar=280+side*215;
   const N=side<0?a.inner:a.outer;
   const zig=Array.from({length:11},(_,n)=>[x+(n===0||n===10?0:n%2?-8:8),end+6+(y+59-end-6)*n/10]);
   shapes+=`<polyline points="${zig.join(' ')}" stroke="var(--ink)" stroke-width="2.6" fill="none"/>
   <rect x="${x-20}" y="${y+59}" width="40" height="20" rx="5" fill="var(--ink)"/>
   <rect x="${bar-14}" y="${y+79-110*N/2200}" width="28" height="${110*N/2200}" rx="3" fill="${side>0?'var(--act)':'var(--good)'}"/>`;
   shapes+=path(`M${bar-19} ${y+79-110*a.staticN/2200}h38`,'var(--ink)',2);
   shapes+=txt(bar,y-32,fmt(N,1));
  }
  return shapes+txt(280,y-17,a.name+'轴 · '+fmt(a.t*1000,0)+' mm')+txt(280,y+38,'Δ '+fmt(a.transfer,1)+' N')+txt(280,y+70,'M '+fmt(a.M,1)+' N·m');
 }).join('');
 el('rollScene').innerHTML=top+diagram;
 el('rollScene').setAttribute('aria-label',axes.map(a=>a.name+'轴内外轮载 '+fmt(a.inner,1)+' 和 '+fmt(a.outer,1)+' 牛').join('，'));
 el('rollLegend').textContent=`柱高表示轮载，短横线是静载。车身斜率与轮跳放大 ${fmt(ampli,1)} 倍示意。`;
}
function paintRoll(){
 try{
  const result=rollSolve(setup),{state,demand,limitG,ratio,trackOK,first,sprung}=result;
  const budget=result.actualCase||result.boundary,{axes,M,deg,phi,shownG}=budget;
  const [F,R]=axes,fmtN=n=>fmt(n,1);
  const isLimit=state!=='接地假设内';
  el('ayVal').value=fmt(setup.g,2)+' g';
  rollFields.forEach(([k])=>el('value-'+k).value=k==='ratio'?fmt(setup[activeEnd][k],4):setup[activeEnd][k]);
  el('rollState').className=isLimit?'warn':'';
  el('rollState').textContent=isLimit?`${first}内轮${result.boundary?'已超出接地域，以下仅示':'卸载，达到'}临界 ${fmt(limitG,3)} g。`:
   `弹性力矩 ${fmtN(M)} N·m　前轴分担 ${fmtN(100*F.share)}%`;
  rollGraphic(budget);
  el('rollMetrics').innerHTML=axes.map(a=>`<div>${a.name}轴 · ${fmt(a.hz)} Hz<strong>内轮 ${fmtN(a.inner)} N</strong></div>`).join('');
  const chosen=activeEnd==='front'?F:R;
  const {exact,trial}=chosen.target3Hz;
  el('trialNote').textContent=`假设${chosen.name}轴偏频目标 3 Hz，需每轮弹簧 ${fmt(exact)} N/mm。`;
  el('trialPick').disabled=trial===null;
  el('trialPick').textContent=trial===null?'超出试选范围，重查安装比':`试选${chosen.name}簧 ${trial} N/mm`;
  el('ratioSource').textContent=picked?`前轴 r 来自硬点 H=${picked.H} mm、P=${fmtN(picked.f*100)}%、轮跳 ${fmtN(picked.z)} mm。只取局部斜率，假设左右对称，不转移车高和轮距。`:'前轴 r 已手调。可回硬点页重新取值。';
  el('trackCheck').textContent=`前 / 后 ${setup.front.track} / ${setup.rear.track} mm · 小 / 大 ${fmt(100*ratio)}%，${trackOK?'满足 75% 比值，稳定性另查':'低于 75%，先调整布置'}。`;
  el('trackCheck').className=trackOK?'':'fail';
  const before=rollSolve(reference);
  const old=before.actualCase;
  el('rollAction').textContent=isLimit?'停止外推。先减小横向加速度，实测轮载与行程，不能靠负轮载继续分配。':
   !old?'对照已超出范围，请重新记下有效方案。':
   `对照差值，侧倾 ${signed(deg-old.deg,3)}°，前内轮 ${signed(F.inner-old.axes[0].inner,1)} N，后内轮 ${signed(R.inner-old.axes[1].inner,1)} N。${Math.abs(old.M-M)<1e-7?'总力矩相同。':'总力矩也变了，不能只归因于刚度。'}`;
  if(!isLimit&&old&&Math.abs(old.M-M)<1e-7&&Math.abs(F.share-old.axes[0].share)>.0005&&M>0){
   el('rollAction').textContent+=`前轴分担比例${F.share>old.axes[0].share?'增加':'减少'}，再用前轮距核对转移量。`;
  }
  el('rollPin').disabled=isLimit;
  const rows=(id,data)=>el(id).innerHTML=table(['量 / 单位','前轴','后轴'],data.map(([k,fn])=>[k,...axes.map(fn)]));
  const v=[setup.front,setup.rear];
  rows('rateTable',[
   ['r / 书中 MR',(a,i)=>fmt(v[i].ratio,3)+' / '+fmt(a.bookMR,3)],
   ['每轮 k · N/mm',a=>fmt(a.kw)],['单角偏频 · Hz',a=>fmt(a.hz,3)],
   ['双簧 · N·m/°',a=>fmtN(a.springRad*rad)],['防倾杆 · N·m/°',a=>fmtN(a.barRad*rad)],
   ['整轴 · N·m/°',a=>fmtN(a.perDeg)],['整轴 · N·m/rad',a=>fmtN(a.K)]]);
  el('rateNote').textContent=`前轮示例：${setup.front.spring} × ${fmt(setup.front.ratio,4)}² ≈ ${fmt(F.kw)} N/mm。偏频计算只用单角簧上 ${setup.front.mass} kg。每角另加 10 kg 非簧上质量，仅计静载。`;
  el('rollBudget').textContent=`簧上共 ${sprung} kg × ${fmt(setup.g,2)} × 9.81 m/s² × 有效力臂 0.28 m = 请求 ${fmtN(demand)} N·m。${result.boundary?'超出接地域，截到临界，仅显示边界。':''}图表用 ${fmt(shownG,3)} g，M = ${fmtN(M)} N·m，共同侧倾 ${fmt(phi,5)} rad = ${fmt(deg,3)}°。`;
  rows('loadTable',[
   ['每轮静载 · N',a=>fmtN(a.staticN)],['力矩份额',a=>fmtN(100*a.share)+'%'],['轴力矩 · N·m',a=>fmtN(a.M)],
   ['转移 ΔF · N',a=>fmtN(a.transfer)],['外减内 2ΔF · N',a=>fmtN(a.difference)],
   ['内轮 · N',a=>fmtN(a.inner)],['外轮 · N',a=>fmtN(a.outer)],
   ['外轮上跳 · mm',a=>fmt(a.wheelMM)],['外簧压缩 · mm',a=>fmt(a.springMM)]]);
  el('rollCheck').textContent=`核对前轴：${fmtN(F.M)} N·m ÷ ${fmt(F.t,3)} m ≈ ${fmtN(F.transfer)} N。两轴 ΔF × 各自轮距之和为 ${fmtN(M)} N·m。四轮合计 ${fmtN(2*(F.staticN+R.staticN))} N。线性外推首次卸载为${first}内轮 ${fmt(limitG,3)} g，实际可能先遇到限位、非线性或失去附着。`;
  el('rollTrack').textContent=`若单独固定后轴力矩 ${fmtN(R.M)} N·m，后轮距从 ${setup.rear.track} 缩短 50 mm，转移量将从 ${fmtN(R.transfer)} 变为 ${fmtN(R.M/(R.t-.05))} N。滑块固定的是整车需求，改变后轮距还会改变后轴承担的份额。`;
  el('rollError').textContent='';
  el('rollExport').disabled=false;
 }catch(e){
  el('rollError').textContent=e.message;el('rollExport').disabled=true;el('trialPick').disabled=true;el('rollPin').disabled=true;
 }
}
function switchRoll(on){
 stop();el('geometryLab').hidden=on;el('rollLab').hidden=!on;
 el('toRoll').setAttribute('aria-pressed',on);el('toGeo').setAttribute('aria-pressed',!on);
 if(on)pairInput();
}
function visitRoll(on){
 history.replaceState(null,'',location.pathname+location.search+(on?'#roll':''));
 switchRoll(on);
 window.scrollTo(0,0);
 (on?el('toRoll'):el('toGeo')).focus({preventScroll:true});
}
function applyPickup(){
 setup.front.ratio=current.ratio;picked={H:current.H,f:current.f,z:current.travel,ratio:current.ratio};
 activeEnd='front';visitRoll(true);
}
el('toRoll').onclick=()=>visitRoll(true);
el('toGeo').onclick=()=>visitRoll(false);
el('carryRatio').onclick=el('usePose').onclick=applyPickup;
document.querySelectorAll('[data-axis]').forEach(b=>b.onclick=()=>{activeEnd=b.dataset.axis;pairInput()});
el('ay').oninput=e=>{setup.g=e.target.valueAsNumber;paintRoll()};
el('rollSliders').oninput=e=>{
 const k=e.target.id.slice(5);
 if(k==='ratio'&&activeEnd==='front')picked=null;
 setup[activeEnd][k]=e.target.valueAsNumber;paintRoll();
};
el('trialPick').onclick=()=>{
 const v=setup[activeEnd],{trial}=trialSpring(v);
 if(trial!==null){v.spring=trial;pairInput()}
};
el('rollStiffen').onclick=()=>{setup.front.bar=180;activeEnd='front';pairInput()};
el('rollLift').onclick=()=>{setup.g=3.2;pairInput()};
el('rollReset').onclick=()=>{
 setup=rollDefault();reference=rollDefault();activeEnd='front';
 picked={H:350,f:.68,z:0,ratio:setup.front.ratio};pairInput();
};
el('rollPin').onclick=()=>{reference=JSON.parse(JSON.stringify(setup));paintRoll()};
el('rollExport').onclick=()=>{
 const report={版本:'FormulaLab v46 左弯弹性教学预检',输入:setup,前轴硬点来源:picked,对照输入:reference,
  结果:rollSolve(setup),说明:'g 为横向加速度倍数。左右等静载，右外左内。spring N/mm，bar 安装后整轴 N·m/度，track mm，mass 单角簧上 kg，ratio 压缩/轮跳。每角非簧上10 kg仅计静载。g0=9.81 m/s²，有效力臂0.28 m。',
  单位:'actualCase 是请求工况的教学计算，越界时为 null，仅列 boundary 临界。sprung kg；M、demand、momentResidual N·m；phi rad；deg 度；t m；kw 与 target3Hz 的 exact/整步 trial 单位 N/mm；springRad、barRad、K、totalK N·m/rad；perDeg N·m/度；hz Hz；transfer 单轮转移，difference 外减内，轮载与力残差单位 N，wheelMM、springMM 为外侧行程 mm。',
  假设:'局部小位移，无预载几何刚度、胎柔度或阻尼，车架刚性，两轴共用侧倾角。忽略气动、几何和非簧上转移、重力附加力矩及瞬态。无轮胎侧力预测。',
  来源:'原书 PDF 153–155，逐轮弹簧力矩求和。2026 FSC 最终版 PDF23 T2.4.1 仅核轮距比。',待核:{轮载实测:null,运动比曲线:null,防倾杆实测:null,轮胎侧向力:null,行程与干涉:null,稳定性:null,车检:null}};
 download('选簧与轮载-未实测.json',JSON.stringify(report,null,2),'application/json');
 saveRelay('roll',report);
};
window.addEventListener('hashchange',()=>switchRoll(location.hash==='#roll'));
switchRoll(location.hash==='#roll');
