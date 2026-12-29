const evAnim=(()=>{
 const switches=['E-Stop','BOTS','IMD','AMS','TSMS','Interlock'];
 const modes=['AS Off','Ready','Driving','Emergency','Finished'];
 const acts=[
  {id:'EV5.3.1',step:'模组',title:'单模组有三条上限',subtitle:'先预充到 ≥95%，再合第二个 AIR',
   view:'电池模组、预充支路和两只隔离继电器',detail:'母线电压与电池箱电压之比',
   sliders:[['模组电压',60,140,108,' V'],['模组能量',2,8,5.4,' MJ',.1],['模组质量',6,15,11,' kg',.1],['预充比例',0,100,80,'%']]},
  {id:'EV4.6.1',step:'TSAL',title:'断开 SDC，母线仍有余压',subtitle:'5 s 内降至 60 VDC 以下',
   view:'直流母线的放电曲线与五秒限时',detail:'驱动系统状态灯，红闪或绿常亮',
   buttons:['SDC 闭合','断开 SDC'],sliders:[['母线初始电压',0,600,480,' V']]},
  {id:'EV6.1.1',extra:'EV6.2.1',step:'回路',title:'安全回路串在电源高侧',subtitle:'任一处断开，AIR 与预充线圈失电',
   view:'六个可开断的串联触点与硬件锁存',detail:'线圈失电时常开触点释放',
   buttons:[...switches,'非车手手动复位'],sliders:[]},
  {id:'AV1.1.1',step:'ASSI',title:'三盏灯，同步显示无人状态',subtitle:'驾驶黄闪，紧急蓝闪，手动熄灭',
   view:'赛车后视图，座舱后两侧各一灯，车尾中心一灯',detail:'侧灯相对主环顶点的高度差',
   buttons:modes,sliders:[['侧灯离地',500,1000,870,' mm'],['主环顶高',750,1100,1000,' mm']]},
  {id:'AV2.3.1',step:'EBS',title:'紧急制动，先看多久起效',subtitle:'≤200 ms 响应，干地平均减速度 >10 m/s²',
   view:'触发后先滑行，再减速至零的车速曲线',detail:'停车后独立检查 15% 坡道保持',
   buttons:['触发 EBS','15% 坡道保持','模拟溜车'],sliders:[['响应延迟',50,300,180,' ms'],['平均减速度',6,15,11,' m/s²',.1]]}
 ];
 function initial(index){
  return {index,values:acts[index].sliders.map(a=>a[3]),time:0,open:false,
   broken:switches.map(()=>false),latched:false,mode:2,hold:true,triggered:false};
 }
 function contact(s,i){
  if(i===switches.length){
   if(!s.broken[2]&&!s.broken[3])s.latched=false;
   return;
  }
  s.broken[i]=!s.broken[i];
  if((i===2||i===3)&&s.broken[i])s.latched=true;
 }
 // Illustrative RC decay and constant-deceleration run from 15 m/s.
 const discharge=(v,t)=>v*Math.exp(-t/1.8);
 function brake(s){
  const [ms,a]=s.values,delay=ms/1000;
  const stop=delay+15/a,elapsed=Math.max(0,Math.min(s.time,stop)-delay);
  const speed=Math.max(0,15-a*elapsed);
  const distance=15*Math.min(s.time,delay)+elapsed*(15+speed)/2;
  return {delay,a,stop,speed,distance};
 }
 function duration(s){
  return s.index===4?brake(s).stop:[4,5,3,6][s.index];
 }
 function advance(s,t){
  s.time=Math.min(duration(s),t);
  switch(s.index){
   case 0:s.values[3]=Math.round(Math.min(100,s.time*30));break;
   case 1:s.open=true;break;
   case 2:
    // Only demonstrate a fault. Playback never clears a hardware latch.
    if(s.time>=1&&!s.latched)contact(s,2);
    if(s.time>=2&&s.broken[2])contact(s,2);
    break;
   // The normal run ends in Finished. Emergency is a separate branch.
   case 3:s.mode=[0,1,2,4,4][Math.floor(s.time/1.5)];break;
   case 4:s.triggered=true;break;
  }
 }
 function sample(s){
  const [v,e,m,p]=s.values;
  switch(s.index){
   case 0:{
    const over=[v>120,e>6,m>12],ready=p>=95,fault=over.some(Boolean);
    const errors=['电压','能量','质量'].filter((_,i)=>over[i]).join('、');
    return {over,ready,fault,metric:p+'%',result:fault?errors+'超限':ready?'三项达标 · AIR ② 闭合':'三项达标 · AIR ② 待闭合',
     note:'单模组 ≤120 VDC、≤6 MJ、≤12 kg。预充比例取实测母线电压与电池箱电压之比。'};
   }
   case 1:{
    const volts=s.open?discharge(v,s.time):v;
    const red=volts>60,green=s.open&&volts<60;
    const signal=red?'红闪':green?'绿灯常亮':'绿灯条件未满足';
    return {volts,red,green,flash:red,fault:s.open&&s.time>=5&&!green,
     metric:(s.open?volts.toFixed(1):v)+' V',result:signal+(s.open?(s.time>=5?' · 计时结束':' · 放电中'):' · SDC 闭合'),
     note:'示例标称 600 V，低压系统开启。红闪 2 Hz / 50%（允许 2–5 Hz）。绿灯另需全部 AIR 和预充继电器实际断开，箱内电压达标。'};
   }
   case 2:{
    const fault=s.latched||s.broken.some(Boolean),active=s.broken[2]||s.broken[3];
    return {fault,active,metric:fault?'SDC 断开':'SDC 导通',
     result:s.latched?(active?'故障锁存 · 先排除故障':'锁存保持 · 等待非车手复位'):fault?'高侧开路 · 线圈失电':'高侧接通 · 线圈得电',
     note:'点击触点模拟开断。IMD / AMS 故障消失后仍须非车手手动复位。锁存须用不可编程硬件，图中仅列部分串联元件。'};
   }
   case 3:{
    const gap=e-v,over=[v<=600,gap<0||gap>160],fault=over.some(Boolean);
    const flash=s.mode===2||s.mode===3;
    return {fault,gap,over,flash,metric:['手动 / 熄灭','黄色常亮','黄色闪烁','蓝色闪烁','蓝色常亮'][s.mode],
     result:modes[s.mode]+' · '+(fault?'位置越界':'侧灯位置达标'),
     note:'侧灯离地 >600 mm，距主环顶点向下 ≤160 mm。第三灯位于车尾中心线、制动灯上方至少 100 mm。闪烁示例 2 Hz / 50%。'};
   }
   case 4:{
    const b=brake(s),over=[v>200,e<=10],stopped=s.triggered&&s.time>=b.stop;
    const phase=!s.triggered?'待触发':stopped?'已停车':s.time<b.delay?'响应等待':'制动中';
    const failures=['响应超时','减速度不足','坡道溜车'].filter((_,i)=>[...over,!s.hold][i]);
    return {...b,over,stopped,fault:!!failures.length,metric:b.speed.toFixed(1)+' m/s',
     result:phase+' · '+(failures.join('、')||'三项满足'),
     note:'示例初速 15 m/s，延迟后匀减速。停车距离 '+(15*b.delay+112.5/b.a).toFixed(2)+' m。15% 坡道保持独立检查，安全状态还须断开 SDC。'};
   }
  }
 }
 return {acts,switches,initial,contact,discharge,duration,advance,sample};
})();
