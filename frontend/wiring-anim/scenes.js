const wiringAnim=(()=>{
 const acts=[
  {id:'W01',step:'线径压降',title:'铜芯越细，压降越大',subtitle:'电流翻倍，同一根线发热变成四倍',
   view:'铜芯放大截面与 12 V 供电回路',dial:'回路压降',
   sliders:[['线规 AWG',10,22,'',2],['电流 I',1,40,' A'],['单程长度 L',.5,5,' m',.1]],
   presets:[['短线供电',16,10,1],['细线过载',22,20,4],['加粗铜芯',10,20,4]],
   theory:'12 V 低压示例，按 20 °C 铜线估算。去、回线等长等截面，R = 0.0175 × 2L / A，ΔV = IR，回路热功率 P = I²R。未计接头和温升增阻。AWG 10 至 22 每隔两号的示例载流量依次为 40、30、22、16、10、7、5 A。5% 压降和这些载流量均为演示阈值。'},
  {id:'W02',step:'CAN 终端',title:'双绞线两端，各接 120 Ω',subtitle:'少接一端，看方波边沿如何振铃',
   view:'双绞线、终端和支线及 CAN_H、CAN_L 示波图',dial:'端间电阻',
   sliders:[['支线长度',.1,1.5,' m',.1]],
   toggles:[['左端 120 Ω','断开','接入'],['右端 120 Ω','断开','接入']],
   presets:[['双端匹配',.2,1,1],['缺右端',1.2,1,0],['缩短支线',.1,1,1]],
   theory:'高速 CAN 示例。断电后跨 CAN_H 与 CAN_L 测量，两个 120 Ω 并联得到 60 Ω。只接一个读 120 Ω，全部断开则开路。支线增长会延迟反射，即使直流电阻正常也可能振铃。波形为示意，实际还取决于边沿速度、线缆与拓扑。'},
  {id:'W03',step:'隔离屏蔽',title:'橘色高压线，远离黑色信号线',subtitle:'减少平行段，再检查屏蔽层地环路',
   view:'高低压走线、屏蔽接地点与传感器干扰',dial:'噪声峰值',
   sliders:[],toggles:[['走线','HV/LV 平行捆扎','垂直/隔离走线'],['屏蔽','双端接地环路','单点接地']],
   presets:[['并行与环路',0,0],['分开走线',1,0],['消除环路',1,1]],
   theory:'低频传感器示例，假设两端存在地电位差。平行段增加耦合，屏蔽层两端接地可能形成环流。图中噪声按相对幅度示意。高频屏蔽可能需要双端搭接。橘黑仅作示意，交叉处仍须保持绝缘与规定间隔。'},
  {id:'W04',step:'熔断保护',title:'短路时，熔丝要先熔断',subtitle:'在同一电流下，越低的曲线越先到达',
   view:'熔丝熔化和线束绝缘损伤的双对数时间电流曲线',dial:'熔化时间',
   sliders:[['熔丝额定电流',5,40,' A'],['短路电流',20,200,' A']],
   presets:[['先熔断',10,100],['熔丝过大',35,100],['重新配合',15,100]],
   theory:'教学假设，固定导线损伤限值 I²t = 1200 A²·s。熔丝按 (I² − In²)t = 3 s × In² 模拟，I ≤ In 时不熔断。只比较熔化与损伤的先后。实车还需核对总分断时间、弧能、分断能力、温度及厂商公差带。'},
  {id:'W05',step:'采样混叠',title:'采样太慢，快振动变成慢波',subtitle:'采样率要高于信号最高频率的两倍',
   view:'模拟正弦波、离散样点及基带重建波形',dial:'折叠频率',
   sliders:[['信号频率 f',5,80,' Hz'],['采样率 Fs',10,200,' Hz']],
   presets:[['充分采样',30,180],['混叠成低频',55,60],['提高采样率',55,200]],
   theory:'零初相正弦波，样点间隔 1/Fs。折叠频率为 |f − round(f/Fs) × Fs|。当 f 是 Fs/2 的整数倍，图中样点全落在零点，无法唯一还原原波。实际应留出过渡带，并在采样前用模拟低通滤波器抑制高频分量。'}
 ];
 function initial(index){
  return {index,values:acts[index].presets[0].slice(1)};
 }
 function wire([awg,current,length]){
  const i=(awg-10)/2,area=[5.26,3.31,2.08,1.31,.823,.518,.326][i];
  const limit=[40,30,22,16,10,7,5][i],r=.0175*2*length/area;
  const drop=current*r,pct=drop/12*100,heat=current*drop,over=current>limit;
  const fault=pct>5||over;
  return {area,limit,r,drop,heat,pct,fault,level:pct/10,dial:pct.toFixed(2),unit:'%',
   metric:'I²R = '+heat.toFixed(2)+' W',
   result:fault?'✕ 过热风险 · '+(over?'超载流量':'压降 > 5%'):'✓ 压降与电流均在示例范围内',
   note:'12 V 回路压降 '+drop.toFixed(3)+' V，示例载流量 '+limit+' A。'+(fault?'试着换粗线或减小电流。':'AWG 数字越小，铜芯越粗。')};
 }
 function bus([stub,left,right]){
  const ends=left+right,fault=ends!==2,ring=(2-ends)*.38+(stub-.1)*.32;
  return {ring,fault,level:1-ends/3,dial:ends?120/ends:'∞',unit:'Ω',
   metric:ends===2?'120 Ω ∥ 120 Ω':ends?'120 Ω ∥ ∞':'∞ ∥ ∞',
   result:fault?'✕ '+(ends?(left?'右':'左')+'端缺终端':'两端开路'):stub>.3?'终端匹配 · 支线反射增强':'✓ 双端匹配 · 边沿清晰',
   note:'断电测两线间电阻。'+(fault?'恢复两端电阻，再观察振铃。':'支线越长，反射越容易干扰下一位。')};
 }
 function noise([separate,single]){
  const emi=separate?4:36,loop=single?0:54,peak=emi+loop,fault=!separate||!single;
  return {emi,loop,fault,dial:peak,unit:'相对值',level:peak/100,
   metric:separate?'HV ⟂ LV':'HV ∥ LV',
   result:!single?'✕ 地环路叠加尖峰':!separate?'✕ 平行段耦合增强':'✓ 耦合减弱 · 环路断开',
   note:'低频信号示例，两端地电位不同。'+(!single?'试将屏蔽层改为单点接地。':'高频屏蔽需另行评估接地方式。')};
 }
 const melt=(rating,i)=>i>rating?3*rating**2/(i**2-rating**2):Infinity;
 const damage=i=>1200/i**2;
 function fuse([rating,current]){
  const time=melt(rating,current),smoke=damage(current),fault=time>=smoke;
  const ms=time<1;
  return {time,smoke,fault,dial:time===Infinity?'∞':ms?(time*1000).toFixed(1):time.toFixed(2),
   unit:ms?'ms':'s',level:Math.min(1,time/smoke),
   metric:'I²t = '+(time===Infinity?'∞':Math.round(time*current**2))+' A²·s',
   result:time===Infinity?'✕ 电流未超过熔丝额定值':fault?'✕ 绝缘先损伤或无余量':'✓ 熔丝先熔化',
   note:'导线在 '+(smoke*1000).toFixed(0)+' ms 达到示例损伤限值。熔化后还需时间灭弧。'};
 }
 function sampling([f,fs]){
  const folded=f-Math.round(f/fs)*fs,alias=Math.abs(folded);
  const fault=fs<2*f,boundary=fs===2*f,zeros=(2*f)%fs===0;
  return {folded,zeros,fault,boundary,dial:alias,unit:'Hz',level:alias/(fs/2),
   metric:'Fs / 2 = '+fs/2+' Hz',
   result:fault?'✕ 混叠 · Fs < 2f':boundary?'临界 · Fs = 2f':'✓ 采样充分 · Fs > 2f',
   note:zeros?'样点全在零点，无法还原幅值。提高采样率。':fault?f+' Hz 被误读为 '+alias+' Hz。提高采样率或在采样前滤波。':'样点与重建波形吻合。采样前仍需滤除带外干扰。'};
 }
 const sample=s=>[wire,bus,noise,fuse,sampling][s.index](s.values);
 return {acts,initial,sample,melt,damage};
})();
