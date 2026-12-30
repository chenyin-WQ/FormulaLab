const weldAnim=(()=>{
 const modes=['单侧满焊','跳焊','对称交替'];
 const acts=[
  {id:'W01',step:'鱼口配合',title:'鱼口差一毫米，要多填多少？',subtitle:'让支管贴住主管，再看根部空隙',
   view:'4130 铬钼钢支管鱼口与主管端面、坡口局部放大',dial:'切口间隙',
   sliders:[['切口间隙',0,2.5,' mm',.1],['管径',16,32,' mm'],['坡口角度',0,30,'°']],
   presets:[['贴合',.3,25,10],['间隙过大',2,25,10],['修整鱼口',.1,25,10]],
   theory:'鱼口切口配合间隙（Fishmouth Fit-up）\n支管外径为 D，假设壁厚 t = 1.5 mm。把鱼口沿中径圆周展开，根隙 g 取均匀值，单边坡口角 α 从平口量起。\n待填体积 ≈ π(D − t) × (tg + t² tan α / 2)。第一项是根隙，第二项是坡口。忽略相贯线伸长、熔深和余高，体积仅供比较，不等于送丝量。图中间隙放大。\n本例 g > 1.0 mm 提示薄壁管烧穿与焊后收缩风险。'},
  {id:'W02',step:'热影响区',title:'焊枪走得慢，热量留在哪？',subtitle:'同样的电弧，走得越慢，热影响区越宽',
   view:'TIG 钨极、电弧、熔池与热影响区色带',dial:'热输入',
   sliders:[['焊接电流',30,110,' A'],['电弧电压',9,15,' V',.1],['行进速度',40,160,' mm/min']],
   presets:[['稳定行进',80,12,100],['慢速过热',105,14,45],['提速对照',105,14,120]],
   theory:'TIG 热输入与热影响区（HAZ）\n热输入 Q = η × U × I × 60 / (1000 × v)，单位 kJ/mm。电压 U 用 V，电流 I 用 A，速度 v 用 mm/min。沿用焊接工装示例的效率假设 η = 0.65。\n熔池外的母材虽未熔化，组织仍可能随热循环改变。草黄、蓝、灰为热色示意，不能据此测温或确定 HAZ 边界。\n本例 Q > 0.8 kJ/mm 提醒复核过热与脆化风险。实际组织与冷却速度、预热、壁厚及材料状态有关。'},
  {id:'W03',step:'对称焊序',title:'先焊完一侧，车架会偏多少？',subtitle:'先点固，再交替焊对角节点',
   view:'车架桁架俯视图，夹具、点固节点、焊序与放大变形',dial:'基准偏移',
   sliders:[['焊序模式',0,2,'',1,modes],['约束夹具刚度',20,100,'%'],['节点温升',200,700,' °C']],
   presets:[['单侧满焊',0,60,500],['跳焊',1,60,500],['对称交替',2,60,500]],
   theory:'点固与对称焊序变形控制\n先看四角点固位置，再按数字读焊序。虚线是工装基准，实线放大显示弓弯与扭转投影。松夹冷却后仍需实测硬点和对角线。\n示意偏移量 = 0.01 mm/°C × 节点温升 × (1.2 − 0.8 × 刚度百分比) × 焊序系数。单侧满焊、跳焊、对称交替分别取 1、0.5、0.25。\n系数仅用于比较趋势，未计算残余应力或实际回弹。偏移 > 1.5 mm 触发本例基准超差提示。'},
  {id:'W04',step:'焊缝检验',title:'焊脚看着大，喉厚就够吗？',subtitle:'从焊根量到焊面，再查焊趾咬边',
   view:'放大的角焊缝剖面，标出焊根、喉厚、气孔和咬边',dial:'喉厚 / 壁厚',
   sliders:[['咬边深度',0,.6,' mm',.01],['有效喉厚',1,3,' mm',.1],['母材壁厚',1.2,2.5,' mm',.1]],
   presets:[['尺寸对照',.1,2,1.6],['焊趾咬边',.45,2,1.6],['喉厚不足',.1,1.2,1.6]],
   theory:'咬边、气孔与焊脚喉厚检验\n按直角等焊脚、平焊面示意，喉厚 a 是焊根至焊面的垂距，焊脚长约为 √2 a。咬边深度 d 从原母材表面量至缺口底部。\n本例 d > 0.25 mm 或 a < 母材壁厚 t 时提示不通过。缺口处曲线示意应力集中，气孔仅示范外形，未计入尺寸判定。\n通过这两项比较不能排除气孔、未熔合或裂纹。'},
  {id:'W05',step:'渗透探伤',title:'擦去红液，裂纹为什么又红了？',subtitle:'显像剂把开口裂纹里的渗透液吸出来',
   view:'预清洁、施加渗透剂、擦除余液、显像四步对照',dial:'停留时间',
   sliders:[['清洁度',30,100,'%'],['渗透停留时间',1,15,' min'],['微裂纹长度',0,6,' mm',.1]],
   presets:[['无裂纹',95,8,0],['停留不足',60,2,3],['裂纹显影',95,10,3]],
   theory:'渗透探伤（NDT）与裂纹显影\n预清洁并干燥，施加渗透剂并停留，擦除表面余液，按工艺干燥后施加显像剂，等待显像并观察。上方是可见光着色法。下方单独对照另一种工艺，荧光渗透剂在 UV-A 下显示黄绿色线迹。\n清洁度与停留时间只控制示意对比度。停留少于 5 min 提示时间不足，设定裂纹长度大于 0 即提示裂纹，即使显示很弱。实际时间按产品与评定工艺确定。\n仅能显示表面开口缺陷。未见红痕不代表没有裂纹，显示长度也不能直接换算深度。'}
 ];
 const initial=index=>({index,values:acts[index].presets[0].slice(1)});
 function format([,,,unit,step=1,labels],value){
  return labels?labels[value]:value.toFixed(step===.01?2:step===.1?1:0)+unit;
 }
 function fit([gap,d,angle]){
  const t=1.5,slope=Math.tan(angle*Math.PI/180),circ=Math.PI*(d-t);
  const root=circ*t*gap,volume=root+circ*t*t*slope/2,fault=gap>1;
  return {fault,slope,level:gap/2.5,dial:gap.toFixed(1),unit:'mm',limit:1/2.5,
   metric:'待填 ≈ '+volume.toFixed(1)+' mm³',
   result:fault?'间隙过大 · 易烧穿、收缩':'间隙未超 1.0 mm',
   note:'其中根隙约 '+root.toFixed(1)+' mm³。'+(fault?'先修整鱼口，减少补填。':'增大管径或坡口角，观察填充量。')};
 }
 function heat([amps,volts,speed]){
  const q=.65*amps*volts*60/(1000*speed),fault=q>.8+1e-12;
  const dial=fault&&q.toFixed(3)==='0.800'?'>0.8':q.toFixed(3);
  return {fault,level:q/1.65,limit:.8/1.65,dial,unit:'kJ/mm',
   metric:(amps*volts/1000).toFixed(2)+' kW 电弧',
   result:fault?'热输入过高 · 过热与脆化风险':'热输入未超 0.8 kJ/mm',
   note:'效率假设 65%。'+(fault?'保持电流和电压，试着提高行进速度。':'热色仅示意受热范围，不能据此测温。')};
 }
 function sequence([mode,stiffness,rise]){
  const shift=.01*rise*(1.2-.8*stiffness/100)*[1,.5,.25][mode],fault=shift>1.5+1e-12;
  const dial=fault&&shift.toFixed(2)==='1.50'?'>1.5':shift.toFixed(2);
  return {fault,shift,level:shift/7.5,limit:1.5/7.5,dial,unit:'mm',
   metric:modes[mode],result:fault?'基准超差 · 偏移超过 1.5 mm':'偏移在 1.5 mm 内',
   note:'虚线为工装基准，变形已放大。保持温升和刚度，比较三种焊序。'};
 }
 function fillet([depth,throat,wall]){
  const notch=depth>.25,thin=throat<wall,ratio=throat/wall;
  return {fault:notch||thin,notch,thin,level:ratio/2.5,limit:1/2.5,dial:(100*ratio).toFixed(1),unit:'%',
   metric:'焊脚 ≈ '+(Math.SQRT2*throat).toFixed(2)+' mm',
   result:notch||thin?'不通过 · '+[notch?'咬边超限':'',thin?'喉厚不足':''].filter(Boolean).join('、'):'两项尺寸通过 · 气孔另检',
   note:'咬边 ≤ 0.25 mm，喉厚 ≥ 壁厚。气孔仅示意，未计入判定。'};
 }
 function penetrant([clean,dwell,length]){
  const short=dwell<5,crack=length>0;
  return {fault:short||crack,short,crack,contrast:clean/100*Math.min(1,dwell/8),
   level:dwell/15,limit:5/15,dial:String(dwell),unit:'min',metric:'裂纹 '+length.toFixed(1)+' mm',
   result:short?(crack?'停留不足 · 有裂纹，易漏检':'停留不足 5 min · 需复检'):crack?'有裂纹 · 复核线状显示':'未设裂纹 · 无红色线迹',
   note:short?'本例至少停留 5 min，显示太弱可能漏检。':'清洁度越低，背景越杂。仅能检出表面开口缺陷。'};
 }
 function sample({index,values}){
  const m=[fit,heat,sequence,fillet,penetrant][index](values);
  m.description=acts[index].sliders.map((row,i)=>row[0]+format(row,values[i])).join('，')+'。'+m.result;
  return m;
 }
 return {acts,initial,sample,format};
})();
