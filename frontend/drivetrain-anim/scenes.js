const drivetrainAnim=(()=>{
 const acts=[
  {id:'D01',step:'差速器',title:'内轮打滑，外轮还能推多少？',subtitle:'开放式等扭矩，限滑差速器把余量送到外轮',
   view:'左弯内外轮可用扭矩，开放式与限滑式对照',dial:'LSD 利用率',
   sliders:[['内/外轮附着比',.2,1,'',.01],['预紧力矩',0,80,' N·m'],['输入扭矩',100,600,' N·m',5]],
   presets:[['限滑出弯',.5,40,400],['零预紧',.5,0,400],['高预紧',.5,80,400]],
   theory:'左弯出弯时，设外轮可传 320 N·m，内轮上限按附着比折算。开放式差速器两端等扭矩，均受内轮上限约束。\n限滑式（LSD）假设内轮有超速趋势，离合器最多转移一个预紧力矩，左右轮扭矩差最多为其两倍。图中损失指输入需求中未转化为地面驱动力的部分。\n入弯需要轮速差。预紧达到示例值 60 N·m 时提示转向不足风险。此处未模拟坡道角、摩擦片温度和瞬态轮速。'},
  {id:'D02',step:'终传比',title:'终传比加大，75 m 就更快吗？',subtitle:'看轮上推力掉到零时，换挡花了多少时间',
   view:'75 m 加速的车速和轮上推力随时间变化',dial:'75 m 用时',
   sliders:[['终传比',2.5,5,'',.05],['轮胎半径',.2,.28,' m',.01],['换挡转速',8000,14000,' rpm',100]],
   presets:[['长速比',2.8,.23,11500],['短速比',4.5,.23,11500],['触发限转',4.5,.23,14000]],
   theory:'车手与车辆合计 285 kg，初级速比 2.0，各挡速比 2.65 / 2.00 / 1.60 / 1.32 / 1.12，效率 92%。起步允许离合器滑磨，发动机至少维持 6500 rpm。示例扭矩在 9500 rpm 达到 50 N·m，偏离峰值时按抛物线下降。\n轮上推力 = 发动机扭矩 × 总速比 × 效率 ÷ 轮胎半径，附着上限 3400 N。行驶阻力取 45 + 0.55v² N，v 用 m/s。以 0.01 s 步长积分到 75 m，不计反应时间。\n每次换挡中断动力 0.13 s。达到 13000 rpm 时强制升挡，若在最高挡则维持限转车速。估算只用于对比相同假设下的方案。'},
  {id:'D03',step:'链条包络',title:'松边一甩，会碰到防护罩吗？',subtitle:'拉长中心距，对照链条垂度与罩内净空',
   view:'链传动紧边、松边、甩动包络与防护罩边界',dial:'包络余量',
   sliders:[['中心距',300,550,' mm',5],['输出峰值扭矩',150,600,' N·m',5],['链条节距',428,520,'',92]],
   presets:[['短跨距',320,300,428],['长跨距',500,300,428],['峰值冲击',550,600,520]],
   theory:'428 和 520 是链条规格，对应节距 12.70 和 15.875 mm。取主动 14 齿、从动 38 齿，节圆半径 r = p / [2 sin(π/Z)]。紧边与松边的张力差等于从动扭矩除以从动节圆半径。\n假设松边水平张力 20 N，单位长度重力分别取 10、14 N/m。按等高悬链线近似，跨中垂度 f = a[cosh(L/2a) − 1]，a 为张力除以单位长度重力，L 取中心距。\n虚线为示例防护罩内缘，距松边直线 32 mm。估算向外包络为垂度加半链高（6 或 8 mm）和甩幅（峰值扭矩每 50 N·m 取 1 mm）。余量 ≤ 0 提示覆盖不足。动画慢放，未求解链振动或断链飞散轨迹。'},
  {id:'D04',step:'半轴扭转',title:'掏空轴心，刚度还剩多少？',subtitle:'同外径、同扭矩，比较截面剪应力与扭角',
   view:'实心与空心半轴截面，颜色表示剪应力',dial:'安全系数',
   sliders:[['外径 D',18,36,' mm'],['内径 d',0,28,' mm'],['冲击扭矩',400,1800,' N·m',10]],
   presets:[['空心减重',30,20,1100],['实心基准',30,0,1100],['薄壁冲击',30,26,1600]],
   theory:'均匀圆轴长 450 mm，剪切模量 G = 79000 MPa，示例剪切屈服强度 420 MPa。极惯性矩 J = π(D⁴ − d⁴)/32，扭转刚度为 GJ/L。内径必须小于外径。\n扭矩 T 换成 N·mm。半径 r 处剪应力 τ = Tr/J，扭角 θ = TL/(GJ)，由弧度转为度。相对同外径实心轴减重 (d/D)²，刚度保留 1 − (d/D)⁴。\n静强度安全系数 SF = 420 / τ最大，低于 1.3 预警。超过屈服后只显示弹性外推。未考虑花键、应力集中、弯扭组合与疲劳。'},
  {id:'D05',step:'扭矩矢量',title:'右轮多推一点，车头往哪转？',subtitle:'单级减速与扭矩矢量分配（TV）',
   view:'俯视车架、左右轮功率分配与横摆力矩方向',dial:'横摆力矩',
   sliders:[['减速比',4,14,'',.1],['左右转矩差 ΔT',-200,200,' N·m',5],['电机转速',2000,16000,' rpm',100]],
   presets:[['向左偏转',8,160,10000],['等量驱动',8,0,8000],['反向超速',6,-160,15500]],
   theory:'车头朝上，左右后轮独立驱动。设双电机合计输出 60 N·m，单级减速效率 96%，轮端总扭矩为 60 × 减速比 × 0.96。ΔT 定义为右轮减左轮的轮端扭矩。\n轮距 1.20 m，轮胎半径 0.23 m。横摆力矩 Mz = ΔT × 轮距 / (2 × 半径)，正值使车头向左。等轮速瞬间，轮端功率 P = Tω，轮速由电机转速除以减速比得到。\n超过示例电机上限 14000 rpm 提示超速。功率为需求值，未施加电机功率、热保护或轮胎附着限制。'}
 ];
 const initial=index=>({index,values:acts[index].presets[0].slice(1)});
 const signed=n=>(n>0?'+':'')+Math.round(n);
 function diff([ratio,preload,input]){
  const limit=320*ratio,inner=Math.min(input/2,limit);
  const outer=Math.min(input-inner,inner+2*preload,320);
  const loss=Math.max(0,input-inner-outer),used=(inner+outer)/input,bind=preload>=60;
  return {inner,outer,limit,loss,fault:bind||loss>.001,level:used,dial:(100*used).toFixed(1),unit:'%',
   metric:'损失 '+loss.toFixed(1)+' N·m',
   result:bind?'预紧偏高 · 入弯可能推头':loss>.001?'内轮附着不足 · 出弯牵引受限':'轮端可传递全部输入扭矩',
   note:'相比开放式，外轮多传 '+(outer-inner).toFixed(1)+' N·m。'+(bind?'过高预紧会妨碍两轮差速。':'提高预紧可减少内轮空转，但会增加入弯阻力。'),
   description:'开放式两侧各 '+inner.toFixed(1)+'，限滑式左 '+inner.toFixed(1)+'、右 '+outer.toFixed(1)+' N·m'};
 }
 function sprint([finalDrive,radius,shift]){
  const gears=[2.65,2,1.6,1.32,1.12],points=[],shifts=[];
  let v=0,x=0,t=0,gear=0,cut=0,interruption=0,limited=false,peak=0;
  while(x<75){
   const ratio=2*finalDrive*gears[gear];
   const rpm=Math.max(6500,v*ratio*30/(Math.PI*radius));
   const drag=45+.55*v*v;
   let thrust=Math.min(3400,(50-1.2*((rpm-9500)/1000)**2)*ratio*.92/radius);
   if(!cut){
    peak=Math.max(peak,Math.min(13000,rpm));
    if(rpm>=Math.min(shift,13000)&&gear<gears.length-1){
     limited ||= shift>=13000;
     shifts.push(t);gear++;cut=13;
    }else if(rpm>=13000){
     limited=true;thrust=drag;
    }
   }
   if(cut){thrust=0;cut--}
   const last=points.at(-1);
   if(!last||t-last[0]>=.04||Boolean(thrust)!==Boolean(last[2]))points.push([t,v*3.6,thrust]);
   const a=(thrust-drag)/285;
   const distance=.01*(v+.005*a);
   const dt=.01*Math.min(1,(75-x)/distance);
   if(!thrust)interruption+=dt;
   x+=distance;v+=a*dt;t+=dt;
  }
  points.push([t,v*3.6,points.at(-1)[2]]);
  return {points,shifts,t,peak,fault:limited,level:t/6,dial:t.toFixed(2),unit:'s',
   metric:'尾速 '+(v*3.6).toFixed(1)+' km/h',result:limited?'触发 13000 rpm 限转':'峰值 '+Math.round(peak)+' rpm · 未限转',
   note:'75 m 内换挡 '+gear+' 次，动力中断 '+interruption.toFixed(2)+' s。'+(limited?'调低换挡转速再试。':'速比越大，同一车速下转速越高。'),
   description:'用时 '+t.toFixed(2)+' 秒，换挡 '+gear+' 次，尾速 '+(v*3.6).toFixed(1)+' km/h'};
 }
 function chain([span,torque,type]){
  const big=type===520,pitch=big?15.875:12.7,weight=big?14:10;
  const radius=z=>pitch/(2*Math.sin(Math.PI/z)),drive=radius(14),driven=radius(38);
  const loose=20,tight=loose+1000*torque/driven;
  function sag(force){
   const a=1000*force/weight;
   return u=>a*(Math.cosh(span/(2*a))-Math.cosh((u-.5)*span/a));
  }
  const upper=sag(tight),lower=sag(loose),whip=torque/50,half=big?8:6;
  const clearance=32-lower(.5)-whip-half,fault=clearance<=0;
  return {drive,driven,pitch,upper,lower,tight,loose,whip,half,clearance,fault,level:(clearance+16)/48,
   dial:clearance.toFixed(1),unit:'mm',metric:'垂度 '+lower(.5).toFixed(1)+' mm',
   result:fault?'防护罩覆盖不足 · 甩链干涉':'甩动包络在罩内',
   note:type+' 链节距 '+pitch+' mm，预计甩幅 '+whip.toFixed(1)+' mm。'+(fault?'缩短跨距或重新布置防护罩。':'中心距越长，松边垂度越大。'),
   description:'紧边 '+Math.round(tight)+' N，松边 '+loose+' N，净空 '+clearance.toFixed(1)+' mm'};
 }
 function shaft([D,d,torque]){
  if(d>=D)return {invalid:true,fault:true,level:0,dial:'—',unit:'SF',metric:'截面无效',
   result:'内径 d 必须小于外径 D',note:'减小内径或增大外径后再比较扭转刚度。',description:'尺寸无效，无法计算应力'};
  const J=Math.PI*(D**4-d**4)/32,stress=torque*1000*D/(2*J);
  const twist=torque*1000*450/(79000*J)*180/Math.PI,sf=420/stress;
  const saving=100*(d/D)**2,retained=1-(d/D)**4,solid=stress*retained;
  return {stress,solid,twist,sf,saving,retained,fault:sf<1.3,level:sf/3,dial:sf.toFixed(2),unit:'SF',
   metric:'扭角 '+twist.toFixed(2)+'°',result:sf<1?'超过剪切屈服 · 弹性外推':sf<1.3?'安全系数不足 · SF < 1.3':'达到示例目标 SF ≥ 1.3',
   note:'减重 '+saving.toFixed(1)+'%，保留 '+(retained*100).toFixed(1)+'% 扭转刚度。外缘承受最大剪应力。',
   description:'剪应力 '+stress.toFixed(1)+' MPa，扭角 '+twist.toFixed(2)+'°，减重 '+saving.toFixed(1)+'%'};
 }
 function vector([ratio,delta,rpm]){
  const sum=60*ratio*.96,left=(sum-delta)/2,right=(sum+delta)/2;
  const omega=rpm*Math.PI/(30*ratio),yaw=delta*.6/.23,fault=rpm>14000;
  const power=t=>(t*omega/1000).toFixed(1)+' kW';
  return {left,right,yaw,share:left/sum,fault,level:.5+delta/400,dial:signed(yaw),unit:'N·m',
   metric:'轮速 '+Math.round(rpm/ratio)+' rpm',result:fault?'电机超速 · 超过 14000 rpm':yaw===0?'等扭矩 · 无附加横摆':yaw>0?'右轮推力大 · 车头向左':'左轮推力大 · 车头向右',
   note:'左轮 '+power(left)+'，右轮 '+power(right)+'。'+(fault?'降低电机转速。':'减速比增大，轮端扭矩上升。'),
   description:'左轮 '+power(left)+'，右轮 '+power(right)+'，横摆力矩 '+signed(yaw)+' N·m'};
 }
 function sample({index,values}){
  return [diff,sprint,chain,shaft,vector][index](values);
 }
 return {acts,initial,sample};
})();
