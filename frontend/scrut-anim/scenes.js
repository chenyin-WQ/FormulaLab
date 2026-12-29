// Dimensions are in mm. Each drawing and its readout share one instantaneous sample.
const scrutAnim=(()=>{
 const acts=[
  {
   id:'T3.6.1',step:'① 60° 斜台侧翻',title:'斜台升到 60°',subtitle:'重力线还在轮距内吗？',color:'#67e8f9',
   view:'正视图，重心铅垂线与下侧轮胎支点',detail:'倾角表，侧向加速度等于倾角正切值',
   sliders:[['斜台倾角',0,70,60,'°'],['重心高度 H',220,460,280]],quick:['45° 漏液','60° 侧翻'],seconds:8
  },{
   id:'T3.4.1',step:'② 后部橙管举升',title:'从车尾托起橙管',subtitle:'悬架回弹后，车轮还离地吗？',color:'#fdad69',
   view:'后视图，橙色横管、举升器与全回弹轮胎',detail:'橙色举升管截面，直径 25–30 mm，下半周 180° 裸露',
   sliders:[['举升高度',75,260,75],['悬架回弹行程',20,90,50]],
   quick:['① 静态管底 ≥75 mm','② 赛会快举 200 mm','③ 车队举升器 ≥100 mm'],seconds:9
  },{
   id:'T5.3.1',step:'③ 防火墙视线',title:'沿头盔下缘向上扫',subtitle:'100 mm 范围内，不能看见油水系统',color:'#67e8f9',
   view:'从油、水及润滑系到最高车手头盔观察带的直视线',detail:'300 mm 高的示例头盔，底部 100 mm 占三分之一',
   sliders:[['防火墙顶部高度偏置',-120,80,0]],seconds:6
  },{
   id:'T4.12.4',step:'④ 方向盘包络',title:'打满方向，复核两条线',subtitle:'水平距 ≤250 mm，盘顶必须低于前环',color:'#facc15',
   view:'侧视图，前环后端到方向盘前端的水平距离',detail:'正视方向盘转角包络与前环最高点的关系',
   sliders:[['方向盘水平距',120,300,220],['盘顶相对前环顶',-80,40,-25]],seconds:7
  },{
   id:'T4.27.2',step:'⑤ 侧防撞下沉',title:'77 kg 车手入座',subtitle:'量上杆顶，再量下杆底',color:'#facc15',
   view:'侧视图，车手加载后上杆、下杆及对角撑组成三角结构',detail:'77 kg 载荷下的最低点离地标尺',
   sliders:[['上下杆高差',260,370,320],['最低点离地',40,120,70]],seconds:5
  }
 ];
 const clamp=t=>Math.min(1,Math.max(0,t));
 function ease(t){
  t=clamp(t);
  return t*t*(3-2*t);
 }
 const signed=n=>(n>0?'+':'')+n;
 const teamHeight=s=>Math.min(260,s.base+s.values[1]+100);
 function initial(index){
  return {index,values:acts[index].sliders.map(d=>d[3]),phase:0,base:75,time:1};
 }
 function preset(s,i){
  if(s.index===0)s.values[0]=[45,60][i];
  if(s.index===1){
   s.phase=i;
   s.values[0]=[s.base,200,teamHeight(s)][i];
  }
 }
 function animate(s,t){
  s.time=t;
  if(s.index===0)s.values[0]=45*ease(t/.45)+15*ease((t-.58)/.31);
  if(s.index===1){
   s.phase=t<.22?0:t<.64?1:2;
   s.values[0]=s.base+(200-s.base)*ease((t-.22)/.26)+(teamHeight(s)-200)*ease((t-.64)/.23);
  }
 }
 function sample(s){
  const [a,b]=s.values,t=s.time;
  switch(s.index){
   case 0:{
    const theta=a*Math.PI/180,g=Math.tan(theta),margin=600-b*g,fault=margin<=0;
    return {theta,g,margin,fault,metric:g.toFixed(2)+' G',
     result:fault?'X 侧翻越界':'支点内余量 '+margin.toFixed(1)+' mm',
     note:'轮距 1200 mm · 600 − H × tan(θ)'+(fault?' = '+margin.toFixed(1)+' mm':'。60° 约等效 1.7 G。')};
   }
   case 1:{
    const rise=a-s.base,travel=Math.max(0,Math.min(b,rise)),gap=Math.max(0,rise-b);
    const staticTest=s.phase===0,quick=s.phase===1;
    const span=quick?240:416,inside=span+19<=707;
    const fault=staticTest?a<75:quick?gap<=0:gap<100||!inside;
    const result=staticTest?'静态管底 ≥75 mm':rise<0?'X 举升高度低于静态管底':quick?
     (fault?'X 全回弹后仍触地':a!==200?'已离地 · 调至 200 mm 复核':'全回弹后车轮离地'):
     (!inside?'X 举升器超出车宽':fault?'X 驱动轮离地不足 100 mm':'驱动轮离地 ≥100 mm');
    return {travel,gap,span,fault,metric:(staticTest?a:gap).toFixed(0)+' mm',result,
     note:staticTest?'橙管下半周裸露长度 ≥280 mm。拖动可设定静态管底高度。':
      '轮底净空 = max(0, 管底高度 − 静高 '+s.base+' − 回弹 '+b+') mm。'+(quick?'检查全轮。':'示例举升器宽 '+(span+19)*2+' mm，车宽 1414 mm。')};
   }
   case 2:{
    // Height is measured up from the helmet base. The wall bisects the 600 mm span.
    const band=100*ease(t),source=-140,atWall=y=>(source+y)/2;
    const wall=atWall(100)+20+a,margin=wall-atWall(100),fault=margin<0;
    return {band,source,wall,atWall,margin,fault,metric:signed(margin)+' mm',
     result:fault?'X 直视线穿透！':'整个观察带均被遮挡',
     note:'墙顶相对最高视线的余量。示例头盔高 300 mm，底部 100 mm 恰占 1/3。'};
   }
   case 3:{
    // An oval rim sweeps through ±90°. Its largest vertical radius is 140 mm.
    const angle=Math.PI*(ease(t)-.5),radius=Math.hypot(140*Math.sin(angle),108*Math.cos(angle));
    const far=a>250,high=b>=0,fault=far||high;
    return {angle,radius,far,high,fault,metric:a+' mm',
     result:far&&high?'X 水平距和盘顶均越界':far?'X 水平距超过 250 mm':high?'X 盘顶未低于前环':'全转角包络合规',
     note:'前环后端 → 方向盘前端。全转角最高点相对前环顶 '+signed(b)+' mm。'};
   }
   case 4:{
    const load=ease((t-.1)/.72),clearance=b+25*(1-load);
    const heightBad=a<290||a>345,lowBad=b>90,fault=heightBad||lowBad;
    return {load,clearance,heightBad,lowBad,fault,metric:clearance.toFixed(0)+' mm',
     result:heightBad&&lowBad?'X 高差和离地均越界':heightBad?'X 高差超出 290–345 mm':lowBad?'X 离地超过 90 mm':
      b>75?'满载合规 · 建议 ≤75 mm':'满载合规 · 达到建议值',
     note:'当前离地高度。示例加载下沉 25 mm，按满载值判定。上杆顶至下杆底须为 290–345 mm。'};
   }
  }
 }
 return {acts,initial,preset,animate,sample};
})();
