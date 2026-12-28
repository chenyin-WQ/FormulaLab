// Right wheel. Reaction of the upright on an ideal rigid rotating assembly.
let hubTransfer=null;
const hubFields=[
 ['支承跨距 b · mm',60,40,80,1],['外伸 e · mm',30,10,50,1],
 ['接地半径 R · mm',203.2,150,300,.1],['向右 X · N',0,-3000,3000,50],
 ['向前 Y · N',0,-3000,3000,'any'],['向上 Z · N',-1000,-3000,3000,'any'],
 ['左转 δ · °',0,-45,45,1],
 ['肩距 L · mm',40,39.8,40.2,.01],['叠厚 S · mm',39.9,39.7,40.1,.01],
 ['L 半公差 · mm',.04,0,.1,.01],['S 半公差 · mm',.06,0,.1,.01]
];
const hubSeats=['待定','背对背 O','面对面 X','A 定位 · B 浮动','B 定位 · A 浮动'];
const hubLocks=['车轮固定待定','单安装螺母','多螺栓'];
function freshHub(){
 return {v:hubFields.map(f=>f[1]),seat:0,lock:0,source:null};
}
let hubState=freshHub();
function hubSolve([b,e,R,X,Y,Z,d,L,S,l,s],seat=0){
 const rad=d*Math.PI/180,c=Math.cos(rad),t=Math.sin(rad);
 const x=b+e,Fx=c*X+t*Y,Fy=-t*X+c*Y,My=-R*Fx;
 const By=-x*Fy/b,Bz=(My-x*Z)/b,Ay=-Fy-By,Az=-Z-Bz;
 const um=Math.round(1000*(L-S)),tol=Math.round(1000*(l+s));
 return {Fx,Fy,Fz:Z,My,Mx:R*Fy/1000,Ay,Az,By,Bz,FrA:Math.hypot(Ay,Az),FrB:Math.hypot(By,Bz),
   sumAxial:-Fx,Ax:seat===3?-Fx:seat===4?0:null,Bx:seat===4?-Fx:seat===3?0:null,
   minGap:(um-tol)/1000,maxGap:(um+tol)/1000};
}
const hubFmt=n=>Math.abs(n)<.005?'0':String(+n.toFixed(2));
function hubDiagram(v,q){
 const [b,e,R]=v,A=44,B=A+b*2.3,C=B+e*2.3,H=78+R*.36;
 const {Az,Bz,Fz,Fx}=q,f=hubFmt;
 const scale=30/Math.max(1,...[Az,Bz,Fz,Fx].map(Math.abs));
 function arrow(x,y,n,h=false){
  if(Math.abs(n)<.005)return '';
  const length=7+Math.abs(n)*scale;
  return `<path transform="translate(${x} ${y}) rotate(${(h?90:0)+(n<0?180:0)})" d="M0 0V-${length}m-4 6 4-6 4 6" stroke="var(--accent-text)" stroke-width="3" fill="none"/>`;
 }
 return `<svg viewBox="0 0 400 252" role="img" aria-label="右轮轴向剖面，支承与接地点有向力，箭头示意">
 <g text-anchor="middle"><path d="M15 78H${C}V${H}" stroke="currentColor" stroke-width="5" fill="none"/>
 ${[A,B].map(x=>`<rect x="${x-10}" y="63" width="20" height="30" fill="currentColor" opacity=".3"/>`).join('')}
 <path d="M${C-15} 33h30V${H}h-30Z" fill="var(--accent-text)" opacity=".14"/>
 ${arrow(A,78,Az)}${arrow(B,78,Bz)}${arrow(C,H,Fz)}${arrow(C,H,Fx,true)}
 <text x="68" y="19">A ${f(Az)} N</text><text x="${Math.max(206,B)}" y="19">B ${f(Bz)} N</text>
 <text x="${(A+B)/2}" y="62">b ${b}</text><text x="${Math.max(B+35,(B+C)/2)}" y="48">e ${e}</text>
 <text x="61" y="143">z ↑　x →</text><text x="59" y="168">R ${R}</text>
 <text x="80" y="200">x ${b+e} mm</text>
 <text x="200" y="243">接地 Fx ${f(Fx)}　Fz ${f(Fz)} N</text></g></svg>`;
}
function hubView(){
 const {v,seat,lock,source}=hubState,q=hubSolve(v,seat),f=hubFmt;
 const {Fx,Fy,Fz,My,Mx,Ay,Az,By,Bz,FrA,FrB,sumAxial,Ax,Bx,minGap,maxGap}=q;
 const side=source&&solveBrake(...source.args).wheels[source.i];
 const alt=hubSolve([80,10,...v.slice(2)],seat);
 const reference=hubSolve([60,30,...v.slice(2)],seat);
 const compare=`保持轮心 x = 90 mm、A 不动，B 从 60 移到 80 mm（e 从 30 降到 10）。当前载荷下 A 径向 ${f(reference.FrA)} → ${f(alt.FrA)} N，B 径向 ${f(reference.FrB)} → ${f(alt.FrB)} N。单调 b 滑块会保持 e、同时移动轮心。`;
 const load=`${hubDiagram(v,q)}
 <div class="h44table"><b>N</b><b>y</b><b>z</b><b>径向合力</b>
 <b>A</b><span>${f(Ay)}</span><span>${f(Az)}</span><b>${f(FrA)}</b>
 <b>B</b><span>${f(By)}</span><span>${f(Bz)}</span><b>${f(FrB)}</b></div>
 Fy ${f(Fy)} N · 倾覆 My ${f(My/1000)} N·m<br>绕轴 Mx ${f(Mx)} N·m · 轴向合计 ${f(sumAxial)} N
 <p>${Fz<0?'向下台架题，不能当路面支持力。':Fz===0?'法向为零，不能据此假定可传递胎力。':'若全靠胎地摩擦，至少需 μ '+f(Math.hypot(Fx,Fy)/Fz)+'，须对照胎测。'}
 ${FrA===FrB?'两排径向等大':(FrA>FrB?'A':'B')+' 排径向更大'}。${Az*Bz<0?'两排竖向反向，检查倾覆与支座刚度。':''}</p>
 ${side?`<p>制动 #02 · ${source.i?'后':'前'}单轮需 ${f(side.T)}，可供 ${f(side.torque)} N·m。${side.delta<0?'供给不足，当前为目标工况，回查液压。':'仍需核胎力与热态。'}</p>`:''}`;
 const locate=seat<3?['先标两圈各向哪侧被挡住，未定前保留轴向未知。','作用线向外展开，通常提高抗倾覆刚度。','作用线向内收拢，有效跨距可能缩短。'][seat]+' 需接触角、预载与刚度，不能预设轴向均分。':
 `仅按理想浮动端轴向自由，Ax ${f(Ax)}、Bx ${f(Bx)} N。定位端须能双向承载，浮动端核热伸长余量与滑移。`;
 const fit=`剩余 ${f(minGap)} 至 ${f(maxGap)} mm。${minGap<0?(maxGap<0?'全域干涉，无法自由装入。':'存在干涉风险，先改肩距或叠厚。'):minGap===0?'极限刚好接触，无装配余量。':'几何可留隙，再核最大窜动与热态。'}`;
 const retain=['先确定安装方案，不能判防松。','T2.6.2 单安装螺母须有装置固定螺母，松动后仍能固定车轮。双螺母不满足。','多螺栓不套用单螺母条款。逐个核材料、连接与防松适用性。'][lock];
 return {load,locate,fit,retain,q,compare,section:hubSection(v,seat,q)};
}
function hubSection([b,e,,,,,,L,S],seat,q){
 const A=130-b,B=130+b,W=B+2*e;
 const contact=seat===1?1:seat===2?-1:0;
 const gap=200+q.minGap*200,end=200+q.maxGap*200;
 return `<svg viewBox="0 0 400 239" role="img" aria-label="有效压力中心与盖板最坏间隙区间">
 <g stroke="currentColor" fill="none">
 <path d="M18 95H${W}V42" stroke-width="7"/>
 <path d="M20 28H260" stroke-width="6" opacity=".4"/>
 ${[A,B].map((x,i)=>{
  const shift=contact*(i?-1:1)*18,c=x+shift;
  return `<path d="M${c-15} 34h30m-30 47h30" stroke-width="7"/>
  <circle cx="${c}" cy="57" r="16"/>
  <path d="M${x} 98L${x+shift*1.7} 28" stroke="var(--accent-text)" stroke-dasharray="5 3" stroke-width="3"/>
  <path d="M${x} 90v12" stroke-width="5"/>`;
 }).join('')}
 <path d="M45 182H355M200 164v37"/>
 <path d="M${gap} 182H${end}" stroke="var(--accent-text)" stroke-width="9"/>
 <path d="M${gap} 172v20M${end} 172v20" stroke="var(--accent-text)" stroke-width="3"/></g>
 <g text-anchor="middle" fill="currentColor">
 <text x="${A}" y="121">A${seat===3?' 定位':seat===4?' 浮动':''}</text>
 <text x="${B}" y="121">B${seat===4?' 定位':seat===3?' 浮动':''}</text>
 <text x="${Math.min(340,Math.max(295,W))}" y="27">轮心面</text>
 <text x="200" y="151">盖板剩余区间 · mm</text>
 <text x="81" y="221">干涉 −</text><text x="200" y="221">0</text><text x="315" y="221">+ 留隙</text></g></svg>`;
}
function hubCheck(){
 const view=hubView();
 const fields=(a,b)=>hubFields.slice(a,b).map(([name,,min,max,step],j)=>`<label>${name} <output>${hubFmt(hubState.v[a+j])}</output><input type="range" data-h="${a+j}" min="${min}" max="${max}" step="${step}" value="${hubState.v[a+j]}"></label>`).join('');
 const select=(key,options)=>`<select data-hsel="${key}">${options.map((s,i)=>`<option ${i===hubState[key]?'selected':''}>${s}</option>`).join('')}</select>`;
 const rule=n=>`<a href="${studySources.cn[1]}#page=${n}" target="_blank" rel="noopener">PDF ${n} ↗</a>`;
 return `<details class="knotes hub42" open><summary>轮边复算 · 从接地力到装配剖面</summary>
 <p>只把轮载平分，可能连方向都算反。先用向下 1 kN 复现旧题，再试左右侧力。观察哪一排换向，比较加大 b 与减小 e 的代价。</p>
 <div class="h44tools"><button data-hub="reset">恢复 1 kN</button><button data-hub="plus">侧力 +600</button><button data-hub="minus">侧力 −600</button><button data-hub="road">路面制动</button></div>
 <details ${hubTransfer?'open':''}><summary>接入制动复算 · 按单轮目标加载</summary>
 <p><a href="#watch/41/check">制动课调参</a>后点带算例链接，或选本地 v43 原始导出。只在本页内存复算。按直行、左右等分轴荷，Y = −目标扭矩 / 半径，未扣除转动惯量。改载荷后解除关联。</p>
 <input aria-label="读取制动复算 JSON" type="file" accept=".json" data-brake-file>
 <p role="status">${hubTransfer?'已备好制动算例，请选车轮。':'未载入'}</p>
 <div class="h44tools"><button data-hub="front" ${hubTransfer?'':'disabled'}>加载前轮</button><button data-hub="rear" ${hubTransfer?'':'disabled'}>加载后轮</button></div></details>
 <h3>01　先画右轮自由体</h3>
 车体 X 向右、Y 向前、Z 向上。绕 +Z 左转为正，轮系 x 沿轴向外，y 沿滚动前向。保持车体给定力，只换坐标，不预测轮胎响应。
 <div class="klab"><div>${fields(0,7)}</div><div data-view="load">${view.load}</div></div>
 <b>保持轮心，单独移动 B 会怎样？</b><p data-view="compare">${view.compare}</p>
 <details><summary>对 A 取矩 · 复算方向和载荷路径</summary>
 <p>接地点 (b+e, 0, −R) mm。Fx = X cosδ + Y sinδ，Fy = Y cosδ − X sinδ，Fz = Z。移至轮心后 My = −R Fx，Mx = R Fy（N·mm）。</p>
 <p>By = −(b+e)Fy/b，Bz = [My − (b+e)Fz]/b。Ay = −Fy − By，Az = −Fz − Bz。径向合力取 y、z 平方和开根。负号只表反向。图中 A、B 箭头为 z 分量。</p>
 <p>轮胎→轮辋→轮毂→套圈→立柱。表为支承对旋转件的反力，立柱受力反向。绕轴矩另走轮毂、盘、卡钳、立柱或驱动轴。此处用纯偶矩平衡，未计卡钳实际作用点和附加横向力。不能把径向反力当滚动体内力或寿命载荷。</p></details>
 <h3>02　把载荷落到 CAD 剖面</h3>
 <label>支承方案 ${select('seat',hubSeats)}</label><p data-view="locate">${view.locate}</p>
 <p>先定轮辋中心面和安装面，再定盘面、卡钳与两排有效压力中心。b 取两中心间距，e 从 B 量到轮心面，区别于安装面相对轮辋中心面的 ET。加宽 b 会占空间，内移轮心须复查转向扫掠。换拓扑后按厂家作用线重填 b、e。</p>
 <p>画轴颈、座孔、定位肩、隔套和锁止件。以轴颈公共轴线和定位端面标盘面跳动、肩垂直度与配合，核倒角让位、压装受力套圈和拆卸空间。配合按载荷相对套圈的旋转、温差与厂家资料选。</p>
 <details><summary>从加工图到试装 · 哪一步该停？</summary>
 <ol><li>在同一轴向剖面画两条闭合路径。旋转侧追轮毂肩、内圈、隔套和锁紧件；固定侧追立柱肩、外圈和盖板。浮动端要把释放方向留出来，防止锁死热伸长。</li>
 <li>对照厂家尺寸、倒角与装配说明，记录轴颈、孔径和肩距的实测极限。压装工具只推紧配套圈，不能经滚动体传力。压装异常先停查歪斜、毛刺和配合。</li>
 <li>按选定方案调整隔套或预载，记录紧固条件。固定立柱，表头垂直接触盘安装面，在图纸指定半径慢转一圈，最大与最小示值之差为端面圆跳动。另按规定载荷测轴向窜动，不能由端跳推预载。缺限值或记录不得放行。</li></ol></details>
 <b>试装盖板 · 要求留隙的教学支路</b>
 <div class="klab"><div>${fields(7,9)}</div><div>${fields(9,11)}</div></div>
 <div class="h44section" data-view="section">${view.section}</div>
 <small>上半示意轴颈与座孔之间的两排套圈。O / X 虚线交轴处为有效压力中心，角度示意，待定及浮动模型只标支承位置。下半为独立盖板支路。</small><br>
 <b data-view="fit">${view.fit}</b>
 <p>L 为基准肩至盖板内面，S 为同基准至被避让件端面。最坏范围 L − S ± 两项半公差之和。不能据此设轴承游隙或预载。<a href="suspension.html" target="_blank" rel="noopener">双叉臂硬点与轮跳实训 ↗</a> · <a href="#study/stack">练尺寸链</a> · <a href="#machining/m-06">核套圈配合</a> · <a href="#machining/m-07">准备加工图</a></p>
 <h3>03　锁止与验收 · 2026 中国赛</h3>
 <label>车轮固定 ${select('lock',hubLocks)}</label><p data-view="retain">${view.retain}</p>
 T2.5–2.6 ${rule(24)}　车检项目无需工具即可看清，可移车身板件。标准车轮螺栓、传动销须钢制，改造或定制车轮螺栓备设计依据。
 <details><summary>逐件核对 T11.2 · 非所有轴承通用</summary>
 <p>${rule(70)} T11.2.1–2 对重要及转向、制动、悬架等指定螺栓螺母，须可见且不依赖夹紧力，略松仍防脱。按场景查锁紧线、开口销等，单用螺纹胶不满足。浮动盘销其他锁紧机构另核 .3。</p>
 <p>${rule(71)} .4 卡环、挡圈例外限未改 OEM 应用，按规定或等效标准，正常无承载，槽完好并按标准制造。不能用来推定自制承载挡圈合规。.5 防松螺母外露至少两圈完整螺纹。.6–7 另针对悬架和转向关节连接。.8 金属预置扭矩防松螺母核全新、完好和备件。</p></details>
 <p>原书 §7.5 图 7-25 总成 ${pdfLink(272)}、图 7-27 轮毂 ${pdfLink(274)}、图 7-29 偏置 ${pdfLink(276)}。上图为独立静力示意，#03 原声画待核。</p>
 <p>${hubTodo.join('。')}。</p>
 <button class="primary" data-hub="save">导出轮边核查 JSON</button>　<a href="#study">返回设计任务</a>
 </details>`;
}
const hubTodo=['补齐载荷谱、转速、厂家型号与额定数据再做寿命校核','交付剖面、公差表、紧固依据与装拆顺序','实装记录压装与预载、紧固扭矩和防松照片，测端跳、窜动，复查满舵与跳动干涉'];

function refreshHub(lab){
 const view=hubView();
 lab.querySelectorAll('[data-view]').forEach(el=>el.innerHTML=view[el.dataset.view]);
 lab.querySelectorAll('[data-h]').forEach(el=>{
  el.value=hubState.v[+el.dataset.h];
  el.previousElementSibling.value=hubFmt(+el.value);
 });
 lab.querySelectorAll('[data-hsel]').forEach(el=>el.selectedIndex=hubState[el.dataset.hsel]);
}
document.addEventListener('input',e=>{
 const el=e.target,lab=el.closest('.hub42');
 if(!lab||el.type==='file')return;
 if(el.dataset.h!=null){
  const i=+el.dataset.h;
  hubState.v[i]=el.valueAsNumber;
  if(i>=2&&i<=6)hubState.source=null;
 }else if(el.dataset.hsel)hubState[el.dataset.hsel]=el.selectedIndex;
 else return;
 refreshHub(lab);
});
document.addEventListener('change',async e=>{
 const el=e.target;
 if(!el.matches('[data-brake-file]'))return;
 const lab=el.closest('.hub42'),status=lab.querySelector('[role=status]'),file=el.files[0];
 if(!file)return;
 const enable=on=>lab.querySelectorAll('[data-hub=front],[data-hub=rear]').forEach(b=>b.disabled=!on);
 enable(false);el.disabled=true;hubTransfer=null;
 try{
  if(file.size>32768)throw Error();
  const data=JSON.parse(await file.text()),args=studyLabs.hydraulic[0].map(({label,min,max,step})=>{
   const n=data.输入[label],pos=(n-min)/step;
   if(!Number.isFinite(n)||n<min||n>max||Math.abs(pos-Math.round(pos))>1e-6)throw Error();
   return n;
  });
  const canon=o=>JSON.stringify(o,(k,v)=>typeof v==='number'?+v.toFixed(8):v);
  if(canon(brakeRecord(args))!==canon(data))throw Error();
  if(!el.isConnected)return;
  hubTransfer=args;enable(true);
  status.textContent='已复算，请选前轮或后轮。';
 }catch{status.textContent='拒绝读取。请用未改动的制动复算 JSON，当前载荷未变。'}
 finally{el.disabled=false;el.value=''}
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-hub]');
 if(!btn)return;
 const key=btn.dataset.hub,lab=btn.closest('.hub42');
 if(key==='save'){
  const {v,source,seat,lock}=hubState,{q,fit,locate,retain,compare}=hubView();
  const report={版本:'FormulaLab v44 右轮教学预检',输入:Object.fromEntries(hubFields.map(([name],i)=>[name,v[i]])),
    坐标:'右前上为正，轮轴 x 向外。力 N，Mx N·m，My N·mm，间隙 mm。纯偶矩制动，忽略卡钳附加力。',
    结果:q,固定轮心对比:compare,制动:source?{车轮:source.i?'后':'前',记录:brakeRecord(source.args)}:null,
    方案:hubSeats[seat],定位:locate,盖板:fit,固定:hubLocks[lock],保持:retain,
    依据:'2026 FSC T2.5–2.6、T11.2 (PDF 24/70/71)，原书 §7.5 图7-25、27、29',
    待核:hubTodo,厂家数据:null,寿命:null,实测:null,车检:null,
    待填记录:{图纸版次:null,轴颈与座孔_mm:null,肩距_mm:null,厂家装配限值:null,预载与测法:null,紧固条件与扭矩_Nm:null,防松证据:null,端跳测量半径_mm:null,端面圆跳动_mm:null,窜动测量载荷_N:null,轴向窜动_mm:null,满舵跳动最小净距_mm:null}};
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));
  a.download='轮边核查-未实测.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);return;
 }
 if(key==='front'||key==='rear'){
  if(!hubTransfer)return;
  const i=+(key==='rear'),x=solveBrake(...hubTransfer);
  hubState.source={i,args:hubTransfer};
  hubState.v.splice(2,5,203.2,0,-x.wheels[i].T/.2032,(i?x.zr:x.zf)/2,0);
 }else if(key==='reset')hubState=freshHub();
 else{
  hubState.source=null;
  hubState.v.splice(2,5,203.2,...(key==='road'?[600,-800,1200]:[key==='plus'?600:-600,500,-1000]),0);
 }
 refreshHub(lab);
});





