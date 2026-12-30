const damperAnim=(()=>{
 const acts=[
  {id:'M01',step:'阻尼比',title:'压过凸起，车身还要晃多久？',subtitle:'看最后一次越出稳态带的时刻',
   term:'阻尼比 ζ 与阶跃衰减',view:'单角簧上质量与单位阶跃响应，虚线为临界阻尼',dial:'超调量',
   sliders:[['阻尼比 ζ',.2,1.4,'',.01],['轮心刚度 k',15,60,' N/mm'],['簧上角质量',45,85,' kg']],
   presets:[['欠阻尼',.28,35,65],['ζ = 0.7',.7,35,65],['临界阻尼',1,35,65],['过阻尼',1.4,35,65]],start:1,
   theory:'四分之一车的单自由度近似。给簧上质量施加恒定阶跃力，以最终位移为 100%。忽略轮胎、非簧载质量和运动比变化。\n轮心刚度换算为 N/m 后，ωₙ = √(k/m)，临界阻尼系数 c临 = 2√(km)，ζ = c/c临。固定 ζ 改变 k 或 m 时，等效阻尼系数也随之改变。\nζ < 1 为欠阻尼，ζ = 0.7 仍有约 4.6% 超调。ζ = 1 才是临界阻尼，ζ > 1 则无振铃但收敛更慢。虚线采用相同的刚度和质量。\n稳定时间取响应进入并保持在最终值 ±2% 内的时刻。本例 ζ < 0.4 提示超调。'},
  {id:'M02',step:'低速阀',title:'入弯侧倾，出弯为何回不来？',subtitle:'压缩管下沉，回弹管伸展',
   term:'低速压缩 / 回弹',view:'活塞旁通针阀及压缩正、回弹负的 F-v 特性',dial:'回弹 / 压缩',
   sliders:[['低速压缩 LSC',1,10,''],['低速回弹 LSR',1,10,''],['车身激励',.05,.30,' m/s',.01]],
   presets:[['均衡支撑',4,5,.1],['收紧压缩',8,5,.15],['连续下沉',3,10,.25]],
   theory:'低速指活塞速度 |v| < 0.05 m/s。车身激励给出往复速度峰值，每次换向都会经过低速带。制动时前轴压缩、后轴回弹，阀系影响俯仰和侧倾建立的快慢。\n示意档位越高，旁通针阀越接近阀座。两条油路分开画，金色向上表示压缩时的油流，青色向下表示回弹时的油流。\n示功图画出克服阻尼所需的力。低速斜率为 1000 + 500 × 档位（N·s/m），过拐点后为 850 N·s/m。表盘比较同速两向力的绝对值。\n连续激励峰值 ≥ 0.10 m/s 且回弹比压缩高至少 4 档时，提示回弹不及、车高逐次降低的风险（Jacking-down）。实际要核对连续颠簸间的行程恢复。'},
  {id:'M03',step:'高速阀',title:'冲上路肩，冲击传到哪儿？',subtitle:'阀片越难弯，车身峰值越高',
   term:'高速压缩 / 回弹',view:'压缩与回弹阀片组的挠曲和车身加速度脉冲',dial:'加速度峰值',
   sliders:[['高速压缩 HSC',1,10,''],['高速回弹 HSR',1,10,''],['路肩冲击速度',.2,.8,' m/s',.01]],
   presets:[['柔顺越肩',3,4,.35],['压缩过硬',10,5,.75],['回弹冲击',3,10,.8]],
   theory:'过路肩时油流增大，压差顶开阀片组。剖面并列示出两个方向的峰值，挠度放大。档位越高，阀片越难打开。\n用两个半正弦模拟一次越肩，回弹峰速取压缩的 75%。低速段斜率固定为 3000 N·s/m，超过 0.05 m/s 的部分按 450 + 165 × 对应档位（N·s/m）计算。\n车身加速度只计阻尼力贡献，按单角 65 kg、运动比 1、g = 9.81 m/s² 换算。取两向绝对峰值，超过 1.5 g 提示尖峰。忽略轮胎、弹簧力和限位块。'},
  {id:'M04',step:'预压空化',title:'油里冒泡，阻尼为何会断？',subtitle:'看回弹低压侧还剩多少裕量',
   term:'氮气预压与空化',view:'单筒避震活塞、浮动隔板、氮气仓与回弹低压侧',dial:'压力裕量',
   sliders:[['氮气仓压力',4,20,' bar'],['压缩行程频率',2,12,' Hz'],['油温',25,110,' °C']],
   presets:[['充足预压',14,5,45],['频繁压缩',9,10,85],['低压空化',4,12,110]],
   theory:'单筒避震用浮动隔板分开氮气和油液。活塞杆进入时排开油液，隔板移向气仓。提高预压能增加低压侧的压力裕量。\n示意工况固定行程幅值，氮气压力为表压。以 bar 为单位，供压绝压取表压 + 1，回弹压降取 0.10 × 频率²，示例油液蒸气压取 0.005 × exp[(油温 − 25)/20]。这些系数仅用于演示。\n裕量 = 未空化时预测的最低绝压 − 蒸气压。裕量小于零时显示蒸气泡，实际示意压力钳在蒸气压处。负裕量只表示缺口。未模拟溶解气析出、油液黏度或气体热循环。'},
  {id:'M05',step:'速度分布',title:'看一圈数据，哪一侧在挨冲击？',subtitle:'先比左右面积，再找速度尾峰',
   term:'避震速度直方图',view:'回弹 Reb 在左，压缩 Comp 在右，按时间统计高低速占比',dial:'平衡评分',
   sliders:[['低速占比',20,70,'%'],['对称偏差',-25,25,'%'],['触限尖峰',0,15,'%']],
   presets:[['左右均衡',55,0,1],['回弹偏多',45,-22,2],['压缩触限',30,18,14]],
   theory:'按固定时间间隔采样，柱高表示落在各速度区间的时间百分比。负速度是回弹 Reb，正速度是压缩 Comp，中间 |v| < 0.05 m/s 为低速 LS，其余为高速 HS。两端包含溢出样本。\n这是合成分布。对称偏差 = 压缩占比 − 回弹占比，正值偏压缩。先保留压缩最右端的尖峰，再在其余样本中按两侧权重分配低速与高速时间。所有柱合计 100%。\n教学评分 = 100 − 2 × |偏差| − 3 × 尖峰占比。偏差绝对值 ≥ 12 个百分点提示失衡，尖峰 ≥ 8% 提示可能触底。速度分布无法单独证明触限，需对齐行程极值、路肩位置和车身加速度。'}
 ];
 const initial=index=>({index,values:acts[index].presets[acts[index].start||0].slice(1)});

 function stepResponse([z,k,m]){
  const w=Math.sqrt(k*1000/m),d=Math.sqrt(Math.abs(1-z*z));
  const critical=t=>1-(1+w*t)*Math.exp(-w*t);
  function curve(t){
   const x=w*t;
   if(z===1)return critical(t);
   if(z<1)return 1-Math.exp(-z*x)*(Math.cos(d*x)+z/d*Math.sin(d*x));
   return 1-((z+d)*Math.exp((d-z)*x)-(z-d)*Math.exp(-(z+d)*x))/(2*d);
  }
  const peak=z<1?Math.exp(-Math.PI*z/d):0;
  // Bracket the last crossing between successive extrema, including t = 0.
  const half=z<1?Math.PI/(w*d):12/w;
  let lo=0;
  while(z<1&&Math.abs(curve(lo+half)-1)>.02)lo+=half;
  let hi=lo+half;
  for(let i=0;i<32;i++){
   const t=(lo+hi)/2;
   if(Math.abs(curve(t)-1)>.02)lo=t;
   else hi=t;
  }
  return {curve,critical,settle:hi,peak,w,fault:z<.4,level:peak/.55,dial:(100*peak).toFixed(1),unit:'%',
   metric:'稳定 '+hi.toFixed(3)+' s',
   result:z<.4?'超调预警 · 欠阻尼振铃':z===1?'临界阻尼 · 无超调':z>1?'过阻尼 · 响应迟滞':'欠阻尼 · 振幅递减',
   note:'固有频率 '+(w/(2*Math.PI)).toFixed(2)+' Hz。'+(z===.7?'ζ = 0.7 仍会轻微超调，临界值为 1。':'金色竖线标出进入 ±2% 稳态带并保持的时刻。')};
 }
 function low([c,r,v]){
  const force=(speed,n)=>(1000+500*n)*Math.min(speed,.05)+850*Math.max(0,speed-.05);
  const comp=force(v,c),reb=force(v,r),ratio=reb/comp,fault=r-c>=4&&v>=.1;
  return {force,comp,reb,fault,level:ratio/4,dial:ratio.toFixed(2),unit:'倍',
   metric:Math.round(comp)+' / '+Math.round(reb)+' N',
   result:fault?'连续下沉风险 · Jacking-down':r>c?'回弹阻力较大':c>r?'压缩阻力较大':'双向阻力相同',
   note:fault?'连续颠簸间车轮可能来不及伸展。试着调低 LSR。':'读数依次为压缩和回弹力。收紧针阀，观察低速段斜率。'};
 }
 function high([c,r,v]){
  const accel=(speed,n)=>(3000*Math.min(.05,speed)+(450+165*n)*Math.max(0,speed-.05))/(65*9.81);
  const comp=accel(v,c),reb=accel(.75*v,r),peak=Math.max(comp,reb),fault=peak>1.5;
  const pulse=t=>t<.4?accel(v*Math.sin(Math.PI*t/.4),c):-accel(.75*v*Math.sin(Math.PI*(t-.4)/.6),r);
  return {comp,reb,pulse,fault,level:peak/3,dial:peak.toFixed(2),unit:'g',
   metric:'峰值 '+peak.toFixed(2)+' g',result:(comp>=reb?'压缩':'回弹')+(fault?'尖峰预警 · 冲击过硬':'主导 · 峰值未超线'),
   note:'压缩 +'+comp.toFixed(2)+' g，回弹 −'+reb.toFixed(2)+' g。试着调低 '+(comp>=reb?'HSC':'HSR')+'，观察阀片挠度。'};
 }
 function gas([p,f,t]){
  const vapor=.005*Math.exp((t-25)/20),drop=.1*f*f,margin=p+1-drop-vapor;
  const fault=margin<0,pressure=Math.max(vapor,p+1-drop);
  return {pressure,vapor,drop,margin,fault,level:(margin+10)/31,dial:margin.toFixed(2),unit:'bar',
   metric:'最低 '+pressure.toFixed(2)+' bar',result:fault?'空化预警 · 蒸气泡形成':'低压侧高于蒸气压',
   note:'蒸气压 '+vapor.toFixed(3)+' bar（绝压）。'+(fault?'预测压力跌破蒸气压，实际示意值止于蒸气压。':'提高行程频率，观察回弹压降如何吃掉裕量。')};
 }
 function histogram([ls,bias,spike]){
  const comp=(100+bias)/2,reb=100-comp,share=(comp-spike)/(100-spike);
  function bins(weight){
   const low=ls*weight,high=(100-ls-spike)*weight;
   return [.34,.28,.22,.16].map(v=>v*low).concat([.22,.18,.15,.12,.1,.08,.06,.04,.025,.015,.01].map(v=>v*high));
  }
  const bars=[0,...bins(1-share).reverse(),...bins(share),spike];
  const score=100-2*Math.abs(bias)-3*spike,imbalance=Math.abs(bias)>=12,bottom=spike>=8;
  return {comp,reb,bars,bottom,imbalance,fault:bottom||imbalance,level:score/100,dial:score,unit:'分',
   metric:'低速 '+ls+'%',result:[bottom?'触底风险':'',imbalance?(bias>0?'压缩偏多':'回弹偏多'):''].filter(Boolean).join(' · ')||'两侧占比接近',
   note:bottom?'对照同一时刻的行程与加速度，确认是否撞到限位块。':'压缩 '+comp+'%，回弹 '+reb+'%。偏差达到 12 个百分点时提示失衡。'};
 }
 const sample=s=>[stepResponse,low,high,gas,histogram][s.index](s.values);
 return {acts,initial,sample};
})();
