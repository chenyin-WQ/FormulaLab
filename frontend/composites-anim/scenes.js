const compositesAnim=(()=>{
 const layers=[
  ['模具','提供成型曲面，也是袋边的密封基底。'],
  ['脱模剂','隔开树脂和模面，方便固化后脱模。'],
  ['碳布','按铺层方向承载，压实前抚平褶皱。'],
  ['脱模布','撕去后留下纹理，后续粘接仍需按工艺处理。'],
  ['穿孔隔离膜','让多余树脂穿孔排出，限制吸胶速度。'],
  ['导流网','提供面内流道，帮助树脂扩散。'],
  ['吸胶毡','吸收多余树脂，保持抽气通路。'],
  ['真空袋','沿周边密封，靠内外压差压实铺层。']
 ];
 const acts=[
  {id:'C01',step:'铺层角度',title:'纤维朝哪边，哪边就更硬',subtitle:'转动载荷，看极图沿受力方向有多长',
   view:'碳布纤维方向与面内刚度极图',dial:'方向刚度',
   sliders:[['0° 占比',0,100,'%'],['±45° 占比',0,100,'%'],['载荷方向角',0,90,'°']],
   presets:[['顺纤维',100,0,0],['偏轴受力',100,0,45],['均衡铺层',25,50,45]],
   theory:'[0°/90°/±45°] 按厚度分配，±45° 各占一半，90° 取余量。拖动一项超过剩余份额时会压缩另一项。\n极径为简化刚度指标 8 + 122 Σ fᵢ cos⁴(θ − αᵢ) GPa。fᵢ 为各方向占比，外圈为 130 GPa。\n单向层偏轴受拉时，基体承担横向拉伸或剪切。单向偏载、或单一方向占比 ≥ 80% 且偏离 ≥ 15° 时提示风险。未计算真实载荷强度或层间应力。'},
  {id:'C02',step:'夹层弯曲',title:'拉开两层蒙皮，板就更难弯',subtitle:'上蒙皮受压，下蒙皮受拉，芯材传剪力',
   view:'三点弯曲夹层板截面与应力分布',dial:'芯材剪应力',
   sliders:[['芯材厚度',4,24,' mm'],['单侧蒙皮层数',1,6,' 层'],['弯曲载荷',200,2000,' N',50]],
   presets:[['厚芯轻载',16,3,800],['薄芯过载',4,3,1800],['加厚芯材',20,3,1800]],
   theory:'三点弯曲示例，板宽 b = 100 mm，跨距 300 mm。芯厚 c，单侧蒙皮厚 t = 层数 × 0.2 mm，总厚 h = c + 2t。\n截面立方律 I = bh³/12。分层求和 EI = b[E皮(h³ − c³) + E芯 c³]/12，取 E皮 = 70 GPa、E芯 = 0.1 GPa。固定薄蒙皮时，蒙皮贡献近似随两蒙皮中心距的平方增长。倍率相对同层数 4 mm 芯。\n支座附近 τ ≈ F/[2b(c+t)]，示例限值 1.2 MPa。图中叠示跨中正应力和半跨剪应力，厚度放大。未检查蒙皮屈曲、压溃或脱粘。'},
  {id:'C03',step:'真空袋',title:'袋边一漏，压实力就降',subtitle:'点选八层剖面，试着打开漏气口',
   view:'真空袋八层爆炸剖面与漏气路径',dial:'有效压差',
   sliders:[['真空度',-.98,-.2,' bar',.01]],toggles:[['漏气率','无泄漏','漏气中']],
   presets:[['密封抽气',-.95,0],['袋边漏气',-.95,1],['修复密封',-.98,0]],
   theory:'真空度滑块为相对大气的负表压。有效压差取表压幅值，漏气示例再减 0.20 bar，最低为零。低于 0.85 bar 提示失压。孔隙率风险按压差分档，无法据此预测实际孔隙率。\n剖面合并展示常见辅材，实际湿铺、预浸料和灌注的组合与顺序依工艺调整。\n\n'+layers.map(([name,detail],i)=>(i+1)+' · '+name+'　'+detail).join('\n')},
  {id:'C04',step:'树脂灌注',title:'树脂要赶在凝胶前合拢',subtitle:'VARI 灌注 · 缩短间距，减小干斑',
   view:'VARI 双侧树脂前沿与 Darcy 浸润进度',dial:'预计充满',
   sliders:[['注射压力',.2,1,' bar',.05],['树脂粘度',100,600,' mPa·s',10],['进胶口间距',300,900,' mm',10]],
   presets:[['双侧进胶',.8,250,600],['凝胶超时',.35,550,900],['缩短间距',.35,550,300]],
   theory:'VARI 一维等压差灌注示例。两侧同时进胶，中心排气，最长流长 L 为间距的一半。注射压力表示驱动压差 Δp。\nDarcy 前沿 x² = 2K Δp t/(φ μ)。取 K = 10⁻¹⁰ m²、孔隙率 φ = 0.5，粘度 μ 恒定。充满时间随间距平方增长。\n进度为 x/L，20 min 凝胶时仍未浸润的区域标为干斑风险。未计温升、局部渗透率差异和边缘窜流。'},
  {id:'C05',step:'预埋拉脱',title:'同样的拉力，大盘能摊开',subtitle:'盘径变大时，别忘了给板边留空间',
   view:'金属预埋盘剥离应力场、边距与螺栓拉拔剖面',dial:'剥离应力',
   sliders:[['预埋盘直径',16,48,' mm'],['边距 e/D',1.2,3.5,'',.1],['拉拔载荷',1,12,' kN',.5]],
   presets:[['居中预埋',32,2.5,5],['小盘近边',18,1.4,9],['扩盘移位',44,2.5,9]],
   theory:'D 为预埋盘外径，e 为螺栓中心到自由边的距离。扣除 8 mm 中孔后，单面粘接面积 A = π(D² − 8²)/4。\n用 F/A 乘示意集中系数 (1 + D/e) 表示盘缘剥离应力。暖色区表示局部集中，非有限元结果。e/D < 2.0 或应力超过 15 MPa 时报警。\n系数和限值仅用于演示，未检查冲切、芯材压溃、偏心弯矩和胶层实际强度。'}
 ];
 function initial(index){
  return {index,values:acts[index].presets[0].slice(1),layer:7,minutes:20};
 }
 function layup([zero,bias,angle]){
  const ninety=100-zero-bias;
  const projection=a=>Math.cos(a*Math.PI/180)**4;
  const stiffness=a=>8+1.22*(zero*projection(a)+ninety*projection(a-90)+
   bias/2*(projection(a-45)+projection(a+45)));
  const value=stiffness(angle),dominant=Math.max(zero,ninety),offset=zero>=ninety?angle:90-angle;
  const fault=(dominant===100&&offset>0)||(dominant>=80&&offset>=15);
  return {ninety,stiffness,fault,level:value/130,dial:(value+1e-10).toFixed(1),unit:'GPa',
   metric:'90° 占比 '+ninety+'%',
   result:fault?'✕ '+(offset===90?'横向受拉':'偏轴剪切')+' · 基体开裂风险':offset===0&&dominant>=80?'沿主纤维受力':'多向铺层 · 比较极径',
   note:fault?'横向拉伸或剪切由基体承担。增加受力方向的纤维。':'青色极径越长，方向刚度越高。金线标出载荷方向。'};
 }
 function sandwich([core,n,load]){
  const t=n*.2;
  const ei=c=>100/12*(70000*((c+2*t)**3-c**3)+100*c**3);
  const gain=ei(core)/ei(4),tau=load/(200*(core+t)),fault=tau>1.2;
  const stress=70000*load*300/4*(core/2+t)/ei(core);
  return {gain,tau,stress,fault,level:tau/1.2,dial:tau.toFixed(3),unit:'MPa',
   metric:'EI ×'+gain.toFixed(2),result:fault?'✕ 芯材剪切超限':'芯材剪应力 ≤ 1.2 MPa',
   note:'对比同层数、4 mm 芯。'+(fault?'加厚芯材或降低载荷。':'蒙皮间距增大，抗弯刚度提高。')};
 }
 function vacuum([pressure,leak],s){
  const delta=Math.max(0,Math.round(-pressure*100)-20*leak)/100,fault=delta<.85;
  const [name,detail]=layers[s.layer];
  return {delta,fault,level:delta,dial:delta.toFixed(2),unit:'bar',
   metric:'孔隙率风险 · '+(delta<.65?'高':fault?'升高':'低'),
   result:fault?'✕ 失压 · 压差 < 0.85 bar':'压差达到示例要求',note:name+' · '+detail};
 }
 function infusion([pressure,viscosity,spacing],s){
  const length=spacing/2000;
  // Round away unit-conversion noise at exactly 20 minutes.
  const time=Number((.5*viscosity*.001*length**2/(2*1e-10*pressure*1e5)/60).toFixed(9));
  const progress=Math.min(1,Math.sqrt(s.minutes/time)),fault=time>20;
  const percent=progress<1?Math.min(99.9,progress*100):100;
  return {time,progress,fault,level:time/20,dial:fault&&time<20.005?'>20':time.toFixed(2),unit:'min',
   metric:'浸润 '+percent.toFixed(1)+'%',
   result:fault?'✕ 凝胶超时 · 干斑风险':'可在 20 min 内充满',
   note:'单侧流长 '+spacing/2+' mm。'+(fault?'缩小间距、降低粘度或增大压差。':'间距减半，充满时间缩至四分之一。')};
 }
 function insert([diameter,ratio,force]){
  const area=Math.PI*(diameter**2-64)/4,stress=force*1000/area*(1+1/ratio);
  const near=ratio<2,over=stress>15,fault=near||over;
  return {area,stress,near,over,fault,level:stress/15,dial:stress.toFixed(over&&stress<15.005?3:2),unit:'MPa',
   metric:'A = '+Math.round(area)+' mm²',
   result:fault?'✕ '+[near?'边距不足':'',over?'粘接超限':''].filter(Boolean).join(' · '):'边距与粘接应力在示例范围内',
   note:'e = '+(diameter*ratio).toFixed(1)+' mm。'+(near?'向板内移动至 e/D ≥ 2.0。':over?'扩大预埋盘或降低拉力。':'示例粘接限值 15 MPa。')};
 }
 const sample=s=>[layup,sandwich,vacuum,infusion,insert][s.index](s.values,s);
 return {acts,layers,initial,sample};
})();
