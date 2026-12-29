const cvAnim=(()=>{
 const acts=[
  {id:'CV1.1.1',step:'进气',title:'全部进气，只过一个喉口',subtitle:'自然吸气 · 节气门 → 限流阀 → 发动机',
   view:'自然吸气汽油机剖面，气流通过节气门并在文丘里喉口收束',detail:'限流阀正视图，虚线为 20.0 mm 上限',
   sliders:[['排量',450,750,600,' cc'],['喉口直径',18,22,20,' mm',.1]]},
  {id:'CV2.1.1',step:'噪声',title:'尾口斜后方，测最响的一支',subtitle:'同高测量 · 距离 0.5 m，偏转 45°',
   view:'俯视排气尾口，麦克风与气流轴线成 45°，探头距出口 0.5 m',detail:'C 加权声级表，红区随转速工况切换',
   buttons:['怠速 ≤103','指定转速 ≤110'],sliders:[['最高声级',92,118,105,' dB(C)']]},
  {id:'CV1.8.1',step:'加油颈',title:'加油颈量竖高，别量斜长',subtitle:'内径 ≥35 mm · 竖高 ≥125 mm · 倾角 ≤30°',
   view:'油箱和加油颈侧剖面，标出垂直高度及相对竖直方向的倾角',detail:'沿管轴观察内径，虚线为 35 mm 下限',
   sliders:[['内径',25,45,35,' mm'],['竖直高度',90,160,125,' mm'],['偏离竖直',0,45,25,'°']]},
  {id:'T7.1.1',step:'制动',title:'一路失压，另一路仍能制动',subtitle:'双独立液压回路 · 踏板承载 ≥2000 N',
   view:'单踏板驱动两个独立主缸和储液罐，前后轴分别制动',detail:'前后轴制动盘与卡钳的夹紧状态',
   buttons:['正常双回路','前回路泄漏失效','后回路泄漏失效'],sliders:[['踏板承载力',500,2500,2000,' N']]},
  {id:'T12.6.1',step:'切断',title:'制动冲突与踏板偏差，分别计时',subtitle:'BSPD ≥500 ms · APPS 差值 >10% 且 >100 ms',
   view:'双通道示波器，上轨为制动与节气门冲突，下轨为两路踏板行程差，虚线为时间阈值',detail:'熄火电路触点与电子节气门的动作状态',
   sliders:[['制动冲突',0,700,500,' ms'],['APPS 差值',0,20,12,'%'],['偏差持续',0,200,100,' ms']]}
 ];
 function initial(index){
  return {index,values:acts[index].sliders.map(a=>a[3]),mode:0,time:0,elapsed:700};
 }
 function sample({index,values:[a,b,d],mode,elapsed}){
  if(index===0){
   const over=[a>=710,b>20];
   return {over,fault:over.some(Boolean),metric:'Ø '+b.toFixed(1)+' mm',
    result:over.every(Boolean)?'排量和喉口均超限':over[0]?'排量超限':over[1]?'喉口超限':'排量与喉口符合要求',
    note:'四冲程活塞机，本演示按排量 <710 cc 校核。汽油喉口 ≤20.0 mm，进气不得旁通。'};
  }
  if(index===1){
   const limit=mode?110:103,fault=a>limit;
   return {limit,fault,over:[fault],metric:a+' dB(C)',
    result:(mode?'指定转速':'怠速')+(fault?'超限 '+(a-limit):'余量 '+(limit-a))+' dB',
    note:'空挡，C 加权快响应。多个尾口逐一测量，取最高值。见 CV3.2.1、CV3.3.1。'};
  }
  if(index===2){
   const over=[a<35,b<125,d>30],fault=over.some(Boolean);
   return {over,fault,metric:b+' mm / '+d+'°',
    result:fault?['内径不足','高度不足','倾角过大'].filter((_,i)=>over[i]).join('、'):'三项尺寸均达标',
    note:'从竖直方向量角。30° 限值适用于视油管最低点以上的加油颈。见 CV2.6.1。'};
  }
  if(index===3){
   const weak=a<2000;
   return {over:[weak],fault:weak||mode!==0,front:mode!==1,rear:mode!==2,metric:a+' N',
    result:['四轮抱死','前路失压，后轮抱死','后路失压，前轮抱死'][mode]+(weak?' · 承载不足':' · 承载达标'),
    note:'模拟前后分路，失效后至少两轮保有有效制动力。承载力只校核结构强度。'};
  }
  const ms=Math.floor(elapsed),conflict=Math.min(a,ms),span=Math.min(d,ms);
  const bspd=conflict>=500,apps=b>10&&span>100;
  return {conflict,span,bspd,apps,fault:bspd||apps,over:[bspd,b>10,apps],
   metric:bspd&&apps?'BSPD + APPS':bspd?'BSPD':apps?'APPS':'监测中',
   result:bspd&&apps?'熄火电路断开，节气门全闭':bspd?'熄火电路断开':apps?'电子节气门全闭':'未触发切断',
   note:'紧急制动且节气门超过怠速开度 25% 时，独立硬件 BSPD 计时。两路 APPS 单独判定。'};
 }
 return {acts,initial,sample};
})();
