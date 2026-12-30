function drawPlate(p){
 function node(tag,attrs,parent){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 920 440',role:'img','aria-label':[p.title,p.a,p.b,...p.checks].join('，')});
 const blue='var(--steel)',green='var(--good)',red='var(--bad)',ink='var(--ink)',grid='var(--line)',paper='var(--card)';
 const path=(d,stroke=blue,w=3,dash='none')=>node('path',{d,stroke,'stroke-width':w,'stroke-dasharray':dash,fill:'none','stroke-linejoin':'round'},svg);
 const rect=(x,y,width,height,stroke=blue,fill=paper)=>node('rect',{x,y,width,height,rx:5,stroke,fill,'stroke-width':2},svg);
 const dot=(cx,cy,stroke=blue)=>node('circle',{cx,cy,r:5,stroke,fill:paper,'stroke-width':3},svg);
 const label=(x,y,s,fill=ink,anchor='middle')=>node('text',{x,y,fill,'text-anchor':anchor},svg).textContent=s;
 function block(x,y,s,c=blue,w=106){
  rect(x-w/2,y-23,w,46,c);
  label(x,y+6,s,c);
 }
 for(const x of [6,466]){
  rect(x,8,448,424,grid);
  path('M'+x+' 69h448',grid,2);
 }
 label(230,46,'A  /  '+p.a,blue);
 label(690,46,'B  /  '+p.b,blue);
 for(let x=30;x<=430;x+=25)path('M'+x+' 85V405',grid,0.6);
 for(let y=95;y<=405;y+=25)path('M24 '+y+'H436',grid,0.6);
 p.checks.forEach((s,i)=>{
  const y=117+i*110,c=[blue,green,red][i];
  path('M492 '+y+'h36l16 -14h340',c,2);
  dot(492,y,c);
  label(518,y+42,'0'+(i+1),c);
  label(557,y+42,s,c,'start');
 });
 switch(p.id){
 case 'P01':
  path('M87 248V141H393V340H87V248');
  block(87,248,'电芯组',red);
  block(136,141,'熔丝');
  block(254,141,'AIR +');
  block(254,340,'AIR −');
  block(393,192,'HVD',red,86);
  block(393,268,'负载',blue,86);
  path('M319 141V190M319 340V290',green);
  dot(319,190,green);dot(319,290,green);
  label(267,228,'TSMP ±',green);
  label(267,256,'限流引出',green);
  break;
 case 'P02':
  path('M40 215H195V320H265V215H420V362H40Z',ink);
  rect(49,177,94,38,red);rect(317,177,94,38,red);
  path('M143 210H317',blue,3,'6 4');
  path('M143 218H191V324H269V218H317',green,4);
  label(230,150,'空气间隙',blue);
  path('M230 160V202');
  label(230,390,'沿面爬电路径',green);
  break;
 case 'P03':
  rect(50,125,166,228,red,'var(--mist)');
  block(133,239,'TS 高压',red);
  path('M235 100V377',green,10);
  path('M421 206H278Q250 206 250 232T278 258H421M330 206V258M383 206V258',ink);
  label(336,177,'试指向左探入');
  label(330,322,'低压侧',blue);
  label(230,404,'隔离带',green);
  break;
 case 'P04':
  rect(67,151,211,163,blue,'var(--mist)');
  path('M25 207H153V267H242','#e47619',14);
  label(172,125,'橙色高压线缆');
  path('M278 283H372V348M337 348H407M349 359H395M361 370H383',green,4);
  path('M278 283V190H372V283',blue,2,'5 4');
  block(325,190,'低阻仪');
  dot(278,283);dot(372,283);
  label(154,348,'金属外壳');label(372,401,'低压地',green);
  break;
 case 'P05':
  path('M82 110V165H378V273H82V366H230');
  ['急停','BSPD','IMD','AMS','Inertia','TSMS'].forEach((s,i)=>block([82,230,378,378,230,82][i],i<3?165:273,s));
  label(82,102,'低压许可');block(230,366,'AIR 线圈',green,152);
  path('M368 211l10 10 10 -10M164 263l-10 10 10 10',red);
  break;
 case 'P06':
  path('M221 151H346M221 310H346');
  block(130,151,'直流链超阈值',blue,182);
  block(130,310,'触点与车侧电压',blue,182);
  block(346,151,'闪红',red);block(346,310,'常绿',green);
  path('M40 230H420',ink,2,'6 6');
  label(230,235,'独立采样与判断');
  label(230,389,'绿路异常时抑制绿灯',red);
  break;
 case 'P07':
  path('M76 130H384V235H76ZM76 130H26V342H230V235');
  block(230,130,'牵引电源',red,140);
  block(76,185,'R +',blue,78);block(384,185,'R −',blue,78);
  block(230,342,'IMD',green);
  dot(76,235);dot(384,235);dot(230,235);
  label(315,266,'车架参考地');
  label(230,400,'500 Ω/V × Umax',red);
  break;
 case 'P08':
  path('M230 123V365M218 183l12 12 12 -12M218 295l12 12 12 -12');
  block(230,123,'AMS / IMD 故障',red,240);
  block(230,228,'SDC 锁存断开',red,240);
  path('M350 228H400V279H230',red,2,'6 4');
  label(318,284,'故障仍在',red);
  block(230,365,'排故 + 人工复位',green,240);
  break;
 case 'P09':
 case 'P10':{
  const charge=p.id==='P09';
  const y=t=>343-210*(charge?1-Math.exp(-t):Math.exp(-t/2));
  const threshold=charge?154:311.5;
  path('M65 103V343H417');
  path('M65 '+threshold+'H415',red,2,'6 4');
  path(Array.from({length:101},(_,i)=>(i?'L':'M')+(65+i*3.4)+' '+y(i/20)).join(' '),green,4);
  const t=charge?Math.log(10):2*Math.log(400/60);
  dot(65+t*68,threshold,red);
  label(116,112,charge?'Vbus / Vpack':'400 V',blue);
  label(charge?94:108,threshold-10,charge?'90%':'60 V',red);
  for(let i=0;i<=5;i++)label(65+i*68,373,i+(charge?'τ':' s'));
  label(297,charge?230:171,charge?'5τ ≈ 99.3%':'5 s ≈ 32.8 V',green);
  break;
 }
 case 'P11':
  rect(54,202,352,134);
  path('M80 239H164V275M380 239H296V275',red,5);
  dot(164,275,red);dot(296,275,red);
  path('M164 177V131H296V177',green,10);
  path('M230 217V157M218 169l12 -12 12 12',green);
  label(230,110,'HVD · 无负载断开',green);
  label(230,316,'防重接 · 验电',red);
  label(230,386,'PPE / 1000 V 绝缘手套');
  break;
 case 'P12':
  auditItems.forEach((s,i)=>{
   const y=132+74*i;
   label(76,y+6,'0'+(i+1),blue);
   label(115,y+6,s,ink,'start');
   path('M60 '+(y+30)+'H400',blue,1);
  });
 }
 return svg;
}
