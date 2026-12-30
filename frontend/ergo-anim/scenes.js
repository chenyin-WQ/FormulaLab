const ergoAnim=(()=>{
 const acts=[
  {id:'E01',step:'头盔包络',title:'翻滚时，头盔上方还剩多少？',subtitle:'放入 95 百分位模板，沿翻滚线法向测净空',
   view:'座舱侧视，主环与前环顶点连线下的三圆模板',dial:'头盔间隙',
   sliders:[['主环高',1000,1200,' mm'],['座椅倾角',20,45,'°'],['头盔间隙',20,90,' mm']],
   presets:[['常规坐姿',1100,30,65],['净空不足',1000,20,30],['后倾临界',1150,42,50]],
   theory:'95 百分位模板用一个 Φ300 mm 圆表示头盔，两个 Φ200 mm 圆表示肩部和髋部。金线连接主环和前环顶部，虚线表示向座舱内平移 50 mm 后的边界。沿垂线量至头盔外缘，恰好 50 mm 计为达线。\n本幕把净空作为已知尺寸。改变主环高时，模板随翻滚线重新定位。座椅倾角从竖直方向向后量，改变倾角时绕肩部调整髋点。座椅和腿部轮廓只示意布置。'},
  {id:'E02',step:'踏板距离',title:'踏板够得着，还能踩到底吗？',subtitle:'先量髋到踏板的直线 R，再看全行程膝角',
   view:'侧视腿部连杆，虚线为松开位置，实线为制动末端',dial:'膝内角',
   sliders:[['髋-踏板直线 R',840,1020,' mm'],['腿长',740,920,' mm'],['踏板行程',40,90,' mm']],
   presets:[['正常制动',925,885,55],['距离不足',865,860,50],['行程过远',990,810,85]],
   theory:'常规布置要求 R ≥ 915 mm。仅配有可拆卸 FSAC 执行器时才考虑 865 mm 例外，本幕始终按常规值提示。\n腿长取髋至踝的两段长度之和，大腿占 52%。假设脚掌沿 R 方向提供 150 mm 有效长度，踏板沿同一方向前移。用余弦定理求膝内角，180° 表示完全伸直。超出可达范围时，图中保留伸直姿势并标出差距。\n制动力臂是膝关节到踏板反力作用线的垂距。相同反力下，力臂越长，膝关节所需力矩越大。完全伸直时模型处于死点，不能据此推断实际制动力。条形图满量程 300 mm。'},
  {id:'E03',step:'手与视野',title:'抬高方向盘，会挡住哪里？',subtitle:'沿视线找到遮挡点，再量鼻尖前的盲区',
   view:'肩肘手连杆、方向盘快拆、手部包络和鼻锥上方视野',dial:'前方盲区',
   sliders:[['方向盘距胸',250,420,' mm'],['上缘高度差',-100,60,' mm'],['鼻锥倾角',8,22,'°']],
   presets:[['低位方向盘',305,-60,12],['上缘挡视线',420,60,10],['高鼻锥',270,-85,22]],
   theory:'上缘高度差 = 方向盘最高点 − 前环顶高，正值提示越顶。示例前环高 720 mm，眼高 900 mm，肩高 670 mm。胸前缘在肩前 105 mm，眼点在肩前 50 mm。上臂长 300 mm，肘到握点 330 mm，握点低于上缘 130 mm。金色套筒为快拆，虚线弧示意手随前臂扫过的位置。\n鼻锥根部和尖端分别距眼点水平 1030、1800 mm，尖端高 235 mm。比较眼点到方向盘上缘、鼻锥根部和尖端的斜率，最平缓的射线决定首个可见地面点。盲区从鼻尖向前量。仅考虑纵向剖面，不含头部转动和侧向视野。'},
  {id:'E04',step:'应急逃生',title:'解带、拔盘、跨环，能赶上 5 秒吗？',subtitle:'从发出信号开始，直到双脚落地才停表',
   view:'应急逃生 Egress，座舱夹点和四段累计时间',dial:'逃生计时',
   sliders:[['安全带解开',.5,2,' s',.1],['快拆拔出',.4,1.5,' s',.1],['起身跨环',1.2,3,' s',.1]],
   presets:[['顺畅出舱',.9,.7,2.1],['刚好 5 秒',1.2,.9,2.4],['跨环受阻',1.6,1.2,2.8]],
   theory:'计时分为解开安全带、拔出快拆方向盘、起身跨出座舱和双脚落地。前三段可调，最后一段固定用时 0.5 s，四段顺序相加。总用时等于 5.0 s 时恰好达线。\n按播放可按实际秒数观察四段进度。注意手套抓握、方向盘与膝盖之间的空间，以及髋部跨过座舱侧缘时的干涉。动作图只标记阶段和潜在夹点。'},
  {id:'E05',step:'防火墙',title:'从车后看，肩上还有缺口吗？',subtitle:'再看侧面，核对肩带方向和头枕间隙',
   view:'后视防火墙遮挡区与侧视肩带锚点、头枕',dial:'遮挡高度',
   sliders:[['防火墙高出肩部',40,180,' mm'],['肩带角度',-30,15,'°'],['头枕间隙',5,40,' mm',.1]],
   presets:[['完整覆盖',135,-8,18],['遮挡不足',65,-25,32],['三项临界',100,10,25.4]],
   theory:'后视图以肩线为零点，标出向上 100 mm 的观察区，相当于 Φ300 mm 头盔直径的 1/3。示例视线沿水平方向投射，检查防火墙是否挡住整个色带。实车还要检查不同观察方向、孔洞和边缘。\n侧视图从肩部水平向后量，向上为正，肩带锚点方向落在 −20° 至 +10° 的绿色扇区内算达线。头枕间隙沿水平方向从头盔后缘量到衬垫，限值为 25.4 mm。'}
 ];
 const initial=index=>({index,values:acts[index].presets[0].slice(1)});
 const rad=Math.PI/180;
 const signed=n=>(n>0?'+':'')+n;
 function envelope([height,tilt,gap]){
  const fault=gap<50;
  return {fault,level:gap/90,dial:gap,unit:'mm',metric:'余量 '+signed(gap-50)+' mm',
   result:fault?'净空不足 · 头盔越过 50 mm 线':'头盔间隙 ≥ 50 mm',
   note:'主环高 '+height+' mm，座椅后倾 '+tilt+'°。虚线以内要给头盔留出 50 mm。',
   description:'头盔与翻滚线相距 '+gap+' mm'};
 }
 // Two rigid links in local coordinates, with the proximal joint at the origin.
 function joint(a,b,d){
  const span=Math.min(a+b,d),x=(a*a+span*span-b*b)/(2*span);
  const y=Math.sqrt(Math.max(0,a*a-x*x));
  return {x,y,span,angle:Math.atan2(y*span,a*a-x*span)/rad};
 }
 function pedals([r,length,travel]){
  const pose=delta=>joint(.52*length,.48*length,r+delta-150);
  const knee=pose(travel),short=Math.max(0,r+travel-150-length);
  return {knee,rest:pose(0),short,fault:r<915||short>0,level:knee.angle/180,
   dial:knee.angle.toFixed(1),unit:'°',metric:'R = '+r+' mm',
   result:(r<915?'R < 915 mm':'R ≥ 915 mm')+(short?' · 还差 '+short+' mm':' · 可踩到底'),
   note:'仅配可拆卸 FSAC 执行器时可用 865 mm。'+(short?'伸直仍不够，需调整坐姿。':'制动力臂越长，同等踏力需要的膝力矩越大。'),
   description:'全行程膝角 '+knee.angle.toFixed(1)+'°，'+(short?'无法踩到底':'可以踩到底')};
 }
 function sight([distance,offset,slope]){
  const wheelX=distance+55,drop=180-offset,nose=665-770*Math.tan(slope*rad);
  const limits=[drop/wheelX,nose/1030,665/1800],gradient=Math.min(...limits);
  const obstacle=['方向盘','鼻锥根部','鼻尖'][limits.indexOf(gradient)];
  const blind=(900/gradient-1800)/1000;
  const dx=wheelX+50,dy=drop-100,reach=Math.hypot(dx,dy);
  const arm=joint(300,330,reach);
  const elbow=[(arm.x*dx-arm.y*dy)/reach,(arm.x*dy+arm.y*dx)/reach];
  return {wheelX,drop,nose,gradient,obstacle,elbow,armAngle:arm.angle,fault:offset>0,level:blind/2,
   dial:blind.toFixed(2),unit:'m',metric:'肘角 '+Math.round(arm.angle)+'°',
   result:offset>0?'方向盘高出前环 '+offset+' mm':'方向盘上缘未越过前环',
   note:'视线受'+obstacle+'限制，鼻尖前 '+blind.toFixed(2)+' m 内的地面不可见。金色为快拆套筒。',
   description:'遮挡点为'+obstacle+'，盲区 '+blind.toFixed(2)+' m'};
 }
 function escapeTime(values,time){
  const durations=[...values,.5],total=durations.reduce((sum,t)=>sum+Math.round(10*t),0)/10;
  const elapsed=Math.min(time??total,total),fault=total>5;
  let start=0;
  const stages=durations.map(duration=>{
   const progress=Math.min(1,Math.max(0,(elapsed-start)/duration));
   start=Math.round((start+duration)*10)/10;
   return {duration,progress,end:start};
  });
  return {stages,total,elapsed,fault,level:elapsed/5,dial:elapsed.toFixed(1),unit:'/ 5.0 s',
   metric:'总计 '+total.toFixed(1)+' s',result:fault?'FAIL > 5.0 s · 超时 '+(total-5).toFixed(1)+' s':'PASS · 剩余 '+(5-total).toFixed(1)+' s',
   note:'双脚落地固定计入 0.5 s。播放时观察膝盖与方向盘之间的夹点。',
   description:'四段总用时 '+total.toFixed(1)+' 秒'};
 }
 function firewall([height,angle,gap]){
  const covered=height>=100,belt=angle>=-20&&angle<=10,head=gap<=25.4;
  const issues=[!covered&&'遮挡不足',!belt&&'肩带越界',!head&&'头枕过远'].filter(Boolean);
  return {covered,belt,head,fault:!!issues.length,level:height/180,dial:height,unit:'mm',
   metric:'肩带 '+signed(angle)+'°',result:issues.join(' · ')||'观察区、肩带、头枕均达线',
   note:'肩上遮挡 ≥ 100 mm，肩带 −20° 至 +10°，头枕间隙 ≤ 25.4 mm。',
   description:'墙高出肩部 '+height+' mm，肩带 '+angle+'°，头枕间隙 '+gap+' mm'};
 }
 function sample({index,values},time){
  return [envelope,pedals,sight,escapeTime,firewall][index](values,time);
 }
 return {acts,initial,sample};
})();
