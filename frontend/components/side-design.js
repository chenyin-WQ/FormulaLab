// 一根直斜杆的小位移教学模型。H 正向为上节点向右。
function sideResult([b,h,D,t,H,g]){
  const L=Math.hypot(b,h),c=b/L,d=D-2*t,A=Math.PI*(D*D-d*d)/4,I=Math.PI*(D**4-d**4)/64;
  const N=H/c,delta=N*L/(2e5*A),u=delta/c,m=A*L*7.85e-6;
  const fail=[];
  for(const [label,x,min] of [['D',D,25],['t',t,1.2],['A',A,114],['I',I,8509]])if(x<min)fail.push(label+' 不足');
  if(h+28<290||h+28>345)fail.push('上杆高度越界');
  if(g>90)fail.push('离地超限');
  if(m>.70)fail.push('质量超目标');
  if(3000*L/(2e5*A*c*c)>.12)fail.push('位移超目标');
  return {L,A,I,N,delta,u,m,stress:N/A,cr:Math.PI**2*2e5*I/L**2,fail};
}
const sideInputs=[['跨度 b · mm',600,350,800,10],['中心高差 h · mm',300,240,340,1],['斜杆 D · mm',28,25,36,.5],['壁厚 t · mm',1.5,1,2.5,.1],['水平力 H · N',3000,-5000,5000,100],['离地 g · mm',70,45,105,1]];
function sideLesson(){
  return `<section class="side38 knotes" id="sideDesign">
  <h2>设计实训 · 侧防撞直斜杆</h2>
  <p>先在整车上找前环与主环之间的三角区。亮色为同侧五根中心线，粗线是 M16。拖动视角，辨认靠近你的一侧。</p>
  <svg role="img" aria-label="车架中心线与侧防撞区域" viewBox="0 0 400 212" class="frame38"></svg>
  <label>观察角 <output></output><input type="range" min="-32" max="32" value="18" class="turn38"></label>
  <p>由本机 CAD 派生 59 根教学中心线，两处上侧节点已调整。M16 三向跨度绝对值为 442、274.6、37.45 mm，空间弦长约 521.70 mm。侧视投影会漏掉横向跨度。不能由此推断原件壁厚、接头或合规状态。</p>
  <h2>换成可独立复算的平面方案</h2>
  <p>教学需求为 ±3000 N 水平力下，单根斜管质量 ≤0.70 kg，节点水平位移幅值 ≤0.12 mm。先预测把管径改为 25 mm、壁厚改为 1.2 mm 会在哪几项失效。载荷与目标均为练习假设。</p>
  <p>安装和截面规则只做名义预筛。将上下杆固定为直管，忽略弯段。上下直杆外径均设 28 mm，中心距 h。上杆接两环，下杆接环底。把斜杆下端固定，上端仅允许水平位移，其他构件提供竖向反力。假定全部水平力由斜杆承担，忽略节点柔度。</p>
  <div class="sfields">${sideInputs.map(([label,v,min,max,step])=>`<label>${label} <output></output><input type="range" min="${min}" max="${max}" value="${v}" step="${step}"></label>`).join('')}</div>
  <svg role="img" aria-label="直斜杆侧视几何与变形" viewBox="0 0 360 211" class="bay38"></svg>
  <small>侧视等比例 · 灰色横带为允许的上杆顶部高度，虚线为斜杆变形趋势，仅水平位移放大 100 倍。</small>
  <p class="state38" aria-live="polite"></p><div class="sresults"></div>
  <button class="ghost-btn" data-challenge>试 Ø25×1.2</button> <button class="ghost-btn" data-side-reset>恢复方案</button>
  <h2>怎样独立校核</h2>
  <p><b>01　先定用途。</b><a href="${studySources.cn[1]}#page=29" target="_blank" rel="noopener">中国赛 2026 最终版 · T 4.4.1 表 2.1 第二行 ↗</a>。直侧防撞钢管同时查 D≥25、t≥1.2 mm、A≥114 mm²、I≥8509 mm⁴。使用上面的截面公式。弯曲或多段上杆另查第四行。</p>
  <p><b>02　再查安装。</b><a href="${studySources.cn[1]}#page=45" target="_blank" rel="noopener">T 4.27.1–6、图 2.9 ↗</a>。每侧至少三根封闭管，区域严格三角化。77 kg 车手正常坐姿时，以最低下表面为零，上杆顶部全段在 290–345 mm；本例为 h+28。侧防撞最低点离地不超过 90 mm，建议不超过 75 mm。实车须沿全段核查两侧连接。</p>
  <p><b>03　由节点平衡求位移。</b>L = √(b²+h²)，方向余弦 c = b/L。轴力 N = H/c，轴向变形 ΔL = NL/(EA)。小位移下 ΔL ≈ uc，故 u = H L³/(EA b²)。钢 E 取 200000 N/mm²，质量 = 7.85×10⁻⁶ AL kg。默认值应得 N≈3354 N，u≈0.101 mm。</p>
  <p><b>04　反向加载。</b>压杆再看理想铰支欧拉值 π²EI/L²。若临界应力已超过材料比例极限，弹性屈曲模型不适用。禁止把它当许用载荷。还需查材料、偏心、焊接、屈服和局部屈曲。</p>
  <p><b>05　交付验证。</b>提交带基准尺寸的两侧节点图、材料证书、实测外径与壁厚及 SES。对照同约束桁架算例，确认反力平衡、位移符号及载荷翻倍时的线性响应。再用车队批准的试验记录扣除工装柔度，比较同测点力位移斜率。差异未解释前保留待验证。</p>
  <label>独立复算 · 按当前 H 输入轴力 N（拉正压负）<input class="answer38" type="number" step="any"></label>
  <button class="ghost-btn" data-grade>检查方向和数值</button><p aria-live="polite" class="hint38"></p>
  <label>可选 · 输入同约束下已扣工装的实测斜率 N/mm<input class="slope38" type="number" min="0" step="any"></label>
  <p class="compare38"></p>
  <button class="ghost-btn" data-record>导出本次校核记录</button>
  </section>`;
}
function mountSide(){
  const root=document.querySelector('.side38');
  if(!root)return;
  const turn=root.querySelector('.turn38'),inputs=[...root.querySelectorAll('.sfields input')];
  const drawFrame=()=>{
    turn.previousElementSibling.value=turn.value+'°';
    const a=turn.value*Math.PI/180,C=Math.cos(a),S=Math.sin(a);
    const pts=framePoints.map(([x,y,z])=>[200+.00152*(x*C+z*S),194-.00152*(y*.98+(x*S-z*C)*.2)]);
    const side=[18,19,20,21,15];
    root.querySelector('.frame38').innerHTML=[...frameLines.keys()].filter(i=>!side.includes(i)).concat(side).map(i=>`<polyline points="${frameLines[i].map(k=>pts[k]).join(' ')}" fill="none" stroke="${side.includes(i)?'var(--accent-text)':'var(--ink)'}" opacity="${side.includes(i)?1:.47}" stroke-width="${i===15?5:side.includes(i)?3:1.6}"/>`).join('');
  };
  let record;
  const answer=root.querySelector('.answer38'),hint=root.querySelector('.hint38'),slope=root.querySelector('.slope38');
  root.querySelector('[data-grade]').onclick=()=>{
    const x=answer.valueAsNumber,n=record.结果['轴力 N'];
    hint.textContent=!Number.isFinite(x)?'请先输入数值':Math.abs(x-n)<=.5?'方向与数值相符（容差 0.5 N）':Math.sign(x)!==Math.sign(n)?'先看水平力方向，判断斜杆伸长还是缩短。':'检查方向余弦。只有轴力的水平分量平衡 H。';
  };
  slope.oninput=()=>{
    const k=slope.valueAsNumber;
    record.对照=k>0?{实测斜率:k,相对模型差百分比:100*(k/record.结果['刚度 N/mm']-1)}:null;
    root.querySelector('.compare38').textContent=record.对照?'与模型相差 '+record.对照.相对模型差百分比.toFixed(2)+'%，请记录测点与边界差异。':slope.value?'斜率须大于零。':'未提供实测记录，保留待验证。';
  };
  const draw=()=>{
    hint.textContent=answer.value=slope.value='';
    inputs.forEach(x=>x.previousElementSibling.value=x.value);
    const v=inputs.map(x=>+x.value),[b,h,D,t,H,g]=v;
    const {L,A,I,N,delta,u,m,stress,cr,fail}=sideResult(v);
    const s=.34,x=180-b*s/2,X=360-x,y=193-s*(g+14),Y=y-s*h;
    const path=(d,w,hot=false)=>`<path d="${d}" stroke="${hot?'var(--accent-text)':'var(--ink)'}" stroke-width="${w}" fill="none"/>`;
    const arrow=H?path(`M180 20h${H/60}l${-Math.sign(H)*8} -5m0 10l${Math.sign(H)*8} -5`,2,true):'';
    root.querySelector('.bay38').innerHTML=`<rect x="${x}" y="${193-s*(g+345)}" width="${s*b}" height="${55*s}" fill="var(--ink)" opacity=".14"/>
    ${path('M5 193H90M270 193H355',1)}${path(`M${x} ${y}V${Y}H${X}V${y}Z`,28*s)}
    ${path(`M${x} ${y}L${X} ${Y}`,D*s,true)}
    <path d="M${x} ${y}L${X+100*u*s} ${Y}" stroke="var(--ink)" stroke-width="1.7" stroke-dasharray="5 3"/>
    ${arrow}<text x="9" y="24">H ${H}</text><text x="180" y="205" text-anchor="middle">b ${b} mm · h ${h} mm</text>`;
    const rows={'上杆顶部 mm':h+28,'长度 mm':L,'面积 mm²':A,'I mm⁴':I,'质量 kg':m,'轴力 N':N,'应力 MPa':stress,'伸长 mm':delta,'水平移 mm':u,'设计点 |u| mm':3000*L**3/(2e5*A*b*b),'刚度 N/mm':2e5*A*b*b/L**3};
    if(N<0)rows['理想欧拉 N']=cr;
    const state=(N>0?'受拉':N<0?'受压':'零载')+' · '+(fail.join('、')||'±3000 N 设计点所列项目通过')+(g>75&&g<=90?'，超过建议离地值':'')+'。仅为局部筛查。'+(Math.abs(u)>.12?'当前演示位移超过 0.12 mm。':'');
    root.querySelector('.state38').textContent=state;
    root.querySelector('.sresults').innerHTML='<div class="fl-table-wrap"><table class="fl-data-table fl-calc-table"><caption>当前杆件设计结果</caption><thead><tr><th scope="col">项目（含单位）</th><th scope="col">数值</th></tr></thead><tbody>'+Object.entries(rows).map(([k,v])=>`<tr><th scope="row">${escapeText(k)}</th><td><strong>${studyNumber(v,3)}</strong></td></tr>`).join('')+'</tbody></table></div>';
    record={教学算例:'2026 中国赛 T4.4.1 / T4.27；非整车认证',输入:Object.fromEntries(sideInputs.map(([k],i)=>[k,v[i]])),结果:rows,判断:state,待填:['反向工况','实际节点与材料','实测斜率','误差来源','验证人及日期']};
    slope.oninput();
  };
  turn.oninput=drawFrame;
  inputs.forEach(x=>x.oninput=draw);
  root.querySelector('[data-challenge]').onclick=()=>{inputs[2].value=25;inputs[3].value=1.2;draw()};
  root.querySelector('[data-side-reset]').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);draw()};
  root.querySelector('[data-record]').onclick=()=>{
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(record,null,2)],{type:'application/json'}));
    a.download='侧防撞直杆校核.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  };
  drawFrame();draw();
}
