// 每张图使用等比坐标。标注坐标是实体上的点，投影尺寸另画引出线。
function drawPlate(p){
 const ns='http://www.w3.org/2000/svg';
 function node(tag,attrs,parent){
  const el=document.createElementNS(ns,tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 920 440',role:'img','aria-label':p.title+'，'+p.a+' 至 '+p.b+'，'+p.limit});
 const steel='var(--steel)',ink='var(--ink)',green='var(--good)',wash='var(--wash)';
 const red='var(--accent-text)',mist='var(--mist)',paper='var(--card)';
 const path=(d,stroke=steel,width=3,fill='none',dash='none',parent=svg)=>
  node('path',{d,stroke,fill,'stroke-width':width,'stroke-dasharray':dash,'stroke-linejoin':'round'},parent);
 const line=(points,...style)=>path('M'+points.join('L'),...style);
 const guide=d=>path(d,'var(--sub)',2,'none','9 6');
 const box=(x,y,width,height,fill=mist,stroke=steel)=>node('rect',{x,y,width,height,fill,stroke,'stroke-width':3},svg);
 const band=(x,y,w,h)=>box(x,y,w,h,wash,green);
 const ring=(cx,cy,r,fill=paper,stroke=steel,width=3)=>node('circle',{cx,cy,r,fill,stroke,'stroke-width':width},svg);
 function tube(d,w=18){
  path(d,steel,w);
  path(d,mist,w-4);
 }
 function label(x,y,str,anchor='middle',cls=''){
  node('text',{x,y,'text-anchor':anchor,class:cls},svg).textContent=str;
 }
 function arrow(x,y,angle,color){
  node('path',{d:'M0 0L-13 -6V6Z',transform:'translate('+x+' '+y+') rotate('+angle+')',fill:color},svg);
 }
 function measure(a,b){
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  line([a,b],red,3);
  if(Math.hypot(a[0]-b[0],a[1]-b[1])>55){
   arrow(...a,angle+180,red);
   arrow(...b,angle,red);
  }
 }
 // projection 可取两条引出线上的尺寸端点，角度图则另绘扇区。
 function mark(a,b,wrong,projection){
  if(projection){
   line([a,projection[0]],red,1.8);
   line([b,projection[1]],red,1.8);
   measure(...projection);
  }else measure(a,b);
  const fault=node('g',{class:'fault'},svg);
  line(wrong,red,5,'none','12 7',fault);
  const [x,y]=wrong.at(-1);
  const cross='M'+(x-11)+' '+(y-11)+'l22 22m0 -22l-22 22';
  path(cross,paper,10,'none','none',fault);
  path(cross,red,5,'none','none',fault);
  for(const [cx,cy] of [a,b])node('circle',{cx,cy,r:8,class:'datum'},svg);
 }
 function sector(x,y,r,from,to){
  const at=t=>[x+r*Math.cos(t*Math.PI/180),y+r*Math.sin(t*Math.PI/180)];
  path('M'+[x,y]+'L'+at(from)+'A'+[r,r,0,0,1,...at(to)]+'Z',green,2,wash);
 }
 function side(){
  tube('M185 80V316H745V98M185 164H745L185 316',16);
  guide('M75 360H845');
 }
 const direction=['侧视','俯视','台架侧视'].includes(p.view)?' · 车头向右 →':'';
 label(26,42,p.view+direction,'start');
 band(588,9,315,48);
 label(745,42,p.limit,'middle','limit');
 path('M20 382H900','var(--line)',2);
 label(24,421,'A  '+p.a,'start');
 label(896,421,'B  '+p.b,'end');
 switch(p.id){
 case 'T4.27.2':
 case 'T4.27.2b':
  // 0.5 单位/mm，外表面高差 320，离地 72。
  band(180,151.5,570,27.5);
  tube('M180 79V316H750V96M180 172H750L180 316',16);
  guide('M62 360H861M180 172H750M180 316H750');
  label(464,127,'上杆顶面允许带');
  label(510,285,'下侧防撞杆');
  label(104,350,'地面');
  if(p.id==='T4.27.2')mark([260,324],[260,164],[[334,316],[334,172]],[[112,324],[112,164]]);
  else mark([638,360],[638,324],[[558,360],[558,316]],[[811,360],[811,324]]);
  break;
 case 'T4.28.1':
  guide('M70 361H852');
  box(149,309,614,17);
  box(325,191,246,100);
  tube('M182 309V128H730V309M182 309L300 128M730 309L612 128',18);
  label(450,247,'被保护部件');
  label(456,99,'附加三角保护结构');
  mark([678,326],[678,119],[[586,361],[586,119]],[[807,326],[807,119]]);
  break;
 case 'T4.15.2':
  tube('M294 93V342M114 342L294 155M114 342H410');
  path('M294 155L213 97L185 133L277 176Z',green,3,wash);
  ring(282,154,11);
  label(126,102,'可转耳片');
  label(143,368,'主环节点');
  // 颈侧金属隔挡及转向件正面防护，侧视车头向右。
  ring(379,179,44,mist);
  path('M373 226L394 308H467',steel,15);
  band(325,212,20,75);
  path('M410 220L464 257',steel,12);
  path('M432 192L499 271H432Z',green,6);
  label(420,129,'颈侧挡护');
  label(433,357,'转向防护');
  box(600,103,46,232);
  box(647,103,70,232,paper);
  box(527,202,266,32);
  box(548,181,52,74);
  box(717,182,50,72);
  label(650,83,'斜撑连接剖面');
  mark([600,141],[646,141],[[548,192],[646,192]]);
  break;
 case 'T4.31.1':
  band(209,145,496,203);
  box(209,322,496,26);
  tube('M209 87V322M705 108V322',15);
  guide('M135 106.5H770');
  label(448,96,'345 mm 评估线');
  label(470,245,'两环间连续侧板');
  mark([621,348],[621,145],[[565,322],[565,145]],[[804,348],[804,145]]);
  break;
 case 'T4.1.1':
  side();
  tube('M64 316L185 105M745 145L852 246V316H745M745 246H852L745 316',13);
  box(859,247,43,61);
  // 局部放大，单列弯折处与相邻连接轴线。
  box(296,78,326,280,paper);
  tube('M410 114V201L449 334M410 141H579',34);
  guide('M410 105V201L449 334M410 141H579');
  label(519,249,'弯折局部');
  mark([410,201],[410,141],[[451,201],[451,158]],[[339,201],[339,141]]);
  break;
 case 'T4.10.5': {
  // 包络斜率 1/3。沿法向量取圆的切点和直线上的垂足。
  tube('M68 341L260 90M260 81V341H788V257');
  path('M260 81L788 257M260 81L68 341',green,4);
  const x=395,y=235,r=75,t=(3*(y-81)-(x-260))/10;
  ring(x,y,r,mist);
  label(x,244,'头盔');
  label(652,132,'两环顶连线');
  label(167,344,'后斜撑');
  const foot=[x+t,y-3*t];
  path('M'+foot+'l15 5 -5 15',green,2);
  mark([x+r/Math.sqrt(10),y-3*r/Math.sqrt(10)],foot,[[395,160],[395,126]]);
  break;
 }
 case 'T4.10.5b':
  band(286,99,64,245);
  tube('M298 78V345H778V210M298 113L653 345',24);
  guide('M286 65V359M298 72V345');
  ring(437,192,88,mist);
  label(440,201,'头盔');
  label(152,151,'主环后平面');
  label(663,239,'前置斜撑');
  mark([286,192],[349,192],[[349,210],[298,210]]);
  break;
 case 'T4.10.6': {
  // 比例 0.375，髋肩方向 (4,3)，头肩方向 (3,4)。
  const hip=[361,307],shoulder=[214,196.75],head=[151,112.75];
  const end=[361+Math.sqrt((915*.375)**2-105**2),202];
  box(76,77,10,95);
  for(const [c,r] of [[head,56.25],[shoulder,37.5],[hip,37.5]])ring(...c,r,mist);
  line([head,shoulder,hip],steel,3);
  box(end[0],156,18,126);
  path('M143 222L304 352H479',ink,6);
  label(302,126,'280 mm');
  label(395,223,'490 mm');
  label(793,225,'踏板');
  label(554,335,'R ≥915');
  mark(hip,end,[hip,[502,121],end]);
  break;
 }
 case 'T4.11.1':
  tube('M257.3 350V174Q257.3 98 333 98H587Q662.7 98 662.7 174V350',25.4);
  tube('M110 280H244.6M675.4 280H810',25.4);
  guide('M257.3 169V353M662.7 169V353');
  label(460,171,'连续闭口钢管');
  label(460,336,'内宽 380 mm');
  mark([270,280],[650,280],[[257.3,231],[662.7,231]]);
  break;
 case 'T4.11.2':
  sector(220,296,208,-100,-80);
  sector(652,296,208,-110,-70);
  tube('M220 343V296H652V343M652 296L707.7 88M220 296L190.8 88',15);
  guide('M220 296V70M652 296V70');
  path('M652 296L707.7 88',steel,5);
  label(355,151,'主环 ±10°');
  label(505,225,'前环 ±20°');
  mark([220,296],[190.8,88],[[220,296],[94,296]]);
  break;
 case 'T4.12.4':
  tube('M602 97V327H150',24);
  path('M282 147L348 289M315 218H590',steel,18);
  ring(315,218,16,mist);
  guide('M138 85H659M602 92V343');
  label(214,123,'方向盘');
  label(710,172,'前环');
  label(476,347,'中心线方向 →');
  // 平头线段前缘为下端点沿外法线偏移半个笔宽。
  const n=9/Math.hypot(142,66);
  mark([348+142*n,289-66*n],[590,289-66*n],[[315,218],[602,218]]);
  break;
 case 'T4.13.4':
  svg.setAttribute('stroke-linecap','round');
  band(286,75,26,100);
  band(606,137,26,35);
  tube('M79 342L299 175V84M299 175V342H619V146M619 172L829 294V342H619',18);
  guide('M242 75H299V335M562 137H619V335');
  sector(299,175,73,90,142.8);
  label(200,127,'主环');
  label(776,163,'前环 ≤50');
  label(239,300,'≥30°');
  path('M619 137H695M619 172H695M681 137V172',green,3);
  mark([299,75],[299,175],[[299,175],[79,342]],[[391,75],[391,175]]);
  break;
 case 'T4.13.3':
  svg.setAttribute('stroke-linecap','round');
  tube('M432 82V333H797M432 217H797M432 138L143 282L432 217M143 282L432 333',17);
  sector(432,138,65,90,153.5);
  guide('M432 73.5V347');
  label(633,202,'上侧防撞节点');
  label(633,317,'下侧防撞节点');
  label(211,159,'直斜撑');
  mark([432,138],[143,282],[[143,282],[432,257]]);
  break;
 case 'T4.20.1':
 case 'T4.21.2': {
  const high=p.id==='T4.21.2',y=high?139:251;
  tube('M117 80V342H777V165M437 91V342M117 229H437L117 342',18);
  tube('M437 '+y+'L777 201M437 '+y+'L777 342',15);
  guide('M117 220H448M117 229H437');
  if(high){
   path('M117 229L437 139',green,10);
   label(243,142,'补强至主环');
   label(674,136,'上支撑');
   mark([437,220],[437,139],[[372,229],[372,139]],[[524,220],[524,139]]);
  }else{
   band(749,165,18,40);
   label(242,200,'上侧杆顶面');
   label(575,181,'上支撑');
   label(535,319,'斜撑');
   label(678,371,'下支撑');
   label(362,125,'前环');
   label(776,119,'前隔板');
   mark([777,165],[777,201],[[777,201],[437,251]],[[846,165],[846,201]]);
  }
  break;
 }
 case 'T4.20.1b':
  box(715,82,12,260);
  tube('M666 107V327',64);
  box(606,300,28,28);
  path('M355 348L482 202V112H534V222L405 348Z',steel,4,mist);
  guide('M666 103V333M329 114V221L232 348');
  label(230,154,'未踩位置');
  label(411,90,'踩满踏板');
  label(802,207,'防侵板');
  label(596,366,'主缸');
  mark([534,183],[634,183],[[534,136],[666,136]]);
  break;
 case 'T4.22.1':
  box(210,108,500,235);
  box(246,144,428,163,paper);
  path('M246 307L674 144',green,10);
  for(const x of [228,460,692])for(const y of [126,225.5,325])if(x!==460||y!==225.5)ring(x,y,11,paper);
  label(458,266,'完整对角撑');
  label(840,215,'8 × M8');
  mark([228,126],[228,225.5],[[239,115],[239,236.5]],[[134,126],[134,225.5]]);
  break;
 case 'T4.23.1':
  tube('M86 319H456V90',22);
  box(467,102,12,228);
  band(479,82.5,300,150);
  guide('M59 366H855M75 330H832');
  label(629,164,'200 × 100');
  label(290,143,'前隔板与防侵板');
  label(266,291,'下侧杆');
  mark([323,330],[779,232.5],[[725,366],[725,232.5]],[[830,330],[830,232.5]]);
  break;
 case 'T4.24.1':
  box(147,95,25,248);
  box(432,120,361,198);
  guide('M420 83V351');
  path('M420 93V122Q220 218 420 314V345',steel,9);
  label(180,80,'后刚性平面');
  label(608,182,'300 kg · 7 m/s');
  label(608,233,'≥7350 J');
  label(608,287,'平均 20 g / 峰值 40 g');
  mark([420,218],[320,218],[[320,218],[172,218]]);
  break;
 case 'T5.1.1':
  // 六边板 0.5 单位/mm，右侧为独立下放剖面。
  path('M130 131.5L180 81.5L430 119V319L180 356.5L130 306.5Z',steel,4,mist);
  guide('M180 81.5V356.5');
  label(303,210,'600 × 550');
  label(302,258,'前宽 400');
  label(688,114,'侧视 · 水平下放');
  ring(637,209,30,mist);
  box(667,289,146,10);
  path('M752 143V266',green,4);
  arrow(752,266,90,green);
  label(730,347,'目标 25 mm');
  mark([637,239],[667,289],[[607,179],[607,229]],[[551,239],[551,289]]);
  break;
 case 'T5.2.1':
  // 0.8 单位/mm。上、下半圆均向板内凹。
  path('M120 116L160 76H220A40 40 0 0 0 300 76H360L400 116V316L360 356H300A40 40 0 0 0 220 356H160L120 316Z',steel,4,mist);
  band(240,116,40,200);
  label(260,165,'R50');
  label(260,241,'350 × 350');
  label(260,293,'中心带 50');
  box(621,132,56,189);
  label(649,97,'板厚放大');
  mark([621,234],[677,234],[[621,206],[677,146]]);
  break;
 case 'T5.2.1b':
  tube('M167 91V338H805');
  box(522,85,10,244);
  path('M692 147V241L642 330H682L724 249V147Z',steel,3,mist);
  guide('M532 110H692V147M762 151V258');
  label(350,174,'竖直前推');
  path('M221 210H470',green,4);
  arrow(470,210,0,green);
  label(733,101,'踏板');
  mark([532,218],[692,218],[[532,179],[762,179]]);
  break;
 case 'T5.3.1':
  ring(281,165,68,mist);
  path('M213 188H349V233H213Z','none',0,wash).setAttribute('opacity','.65');
  guide('M187 188H394M281 233H394M374 188V233');
  guide('M281 188L151 210');
  path('M374 188V233',green,3);
  path('M250 227L318 306H424M187 80V341M64 341H484',steel,10);
  box(77,210,74,98);
  label(118,126,'防火墙');
  label(438,217,'100 mm');
  box(549,236,116,43);
  box(710,236,116,43);
  label(687,138,'底板接缝放大');
  mark([665,236],[710,236],[[665,236],[710,279]],[[665,183],[710,183]]);
  break;
 case 'T6.1.2':
 case 'T6.1.2b': {
  const low=p.id.endsWith('b'),a=[456,319],angle=low?70:55;
  const b=[456+220*Math.cos(angle*Math.PI/180),319-220*Math.sin(angle*Math.PI/180)];
  tube(low?'M123 95L397 319H818':'M314 94L397 319H818');
  ring(...b,48,mist);
  sector(...a,151,-p.max,-p.min);
  guide('M397 319V75M456 319V114M456 319H817');
  line([a,b],steel,15);
  label(206,253,low?'靠背 ＞30°':'靠背 ≤30°');
  label(738,304,'水平基线');
  label(699,160,'骨盆');
  if(low)sector(...a,110,-65,-45);
  mark(a,b,low?[a,[591,184]]:[a,[456,115]]);
  break;
 }
 case 'T6.4.1':
  tube('M97 146H823',38);
  for(const [x,s] of [[260,1],[660,-1]]){
   path('M'+x+' 146l'+(60*s)+' 194',steel,59);
   ring(x,146,21);
  }
  label(460,257,'独立双肩带');
  mark([260,146],[660,146],[[305,197],[615,197]],[[260,87],[660,87]]);
  break;
 case 'T6.4.1b':
  sector(702,177,435,160,190);
  guide('M168 177H775');
  path('M723 179Q770 213 789 330M306 85V335',steel,19);
  ring(306,283.1,17);
  label(717,133,'肩部');
  label(187,105,'上仰 +10°');
  label(461,340,'下倾 −20°');
  mark([702,177],[306,283.1],[[702,177],[306,70.9]]);
  break;
 case 'T6.6.1':
  box(243,85,80,267);
  ring(507,217,134,mist);
  label(511,228,'头盔');
  label(137,217,'头枕');
  label(757,267,'厚 ≥40 mm');
  mark([323,217],[373,217],[[323,217],[507,217]],[[323,96],[373,96]]);
  break;
 case 'T6.7.1':
  ring(222,217,123.5,wash,green);
  ring(222,217,63.5,mist);
  ring(222,217,53.5);
  tube('M502 109V329H826M783 175V329');
  band(511,185,172,131);
  guide('M683 135V334M783 135V175M683 151H783');
  label(650,91,'腿部固体隔挡 →');
  label(734,135,'100');
  label(599,254,'防护区');
  mark([285.5,217],[345.5,217],[[222,163.5],[222,93.5]]);
  break;
 case 'T4.4.1':
 case 'T4.7.1': {
  const al=p.id==='T4.7.1',r=125-(al?30:20);
  ring(277,218,125,mist);
  ring(277,218,r);
  guide('M126 218H438M277 69V370');
  label(277,196,'内径 d');
  if(al){
   label(664,111,'非焊接 ≥2 · 焊接 ≥3 mm');
   box(510,147,308,84);
   band(510,164,308,50);
   path('M510 156H818M510 223H818',steel,3);
   label(664,197,'复材芯层');
   label(664,275,'铺层与等效证明 → SES');
   label(664,333,'主环与主斜撑限钢');
  }else{
   label(664,143,'D ≥25 mm');
   label(664,214,'d ＝ D − 2t');
   label(664,285,'D、t、A、I 同查');
  }
  mark([277+r,218],[402,218],[[277+r,218],[377,143]],[[277+r,94],[402,94]]);
  break;
 }
 case 'T4.4.1b':
  for(const [i,x] of [177,460,743].entries()){
   ring(x,213,100,mist);
   ring(x,213,i?90.4:84);
   label(x,175,['Ⅰ 主前环','Ⅱ 主斜撑','Ⅲ 隔板支撑'][i]);
   label(x,352,i?'25 × 1.2':'25 × 2.0');
  }
  mark([360,213],[560,213],[[369.6,239],[550.4,239]]);
  break;
 case 'T4.5.1':
  // 2 单位/mm，203 长，错开 103，中心距 38，端距各 50。
  tube('M560 170V246',40);
  tube('M254 170H660M460 246H866',50);
  guide('M147 170H660M147 246H866M560 112V308M660 112V170M460 246V308');
  path('M560 120H660M460 297H560',green,3);
  label(610,104,'50');
  label(510,332,'50');
  label(343,112,'203 mm');
  label(747,324,'203 mm');
  mark([486,170],[486,246],[[630,195],[630,221]],[[172,170],[172,246]]);
  break;
 case 'T4.5.3':
  tube('M229 80V179A152.4 152.4 0 0 0 381.4 331.4H747',50.8);
  guide('M229 80V179A152.4 152.4 0 0 0 381.4 331.4H747M381.4 83V204M347 179H464');
  label(619,156,'D ＝ 25.4 mm');
  label(619,228,'3D ＝ 76.2 mm');
  mark([381.4,179],[229,179],[[381.4,179],[381.4,306]]);
  break;
 default:throw new Error('缺少图版 '+p.id);
 }
 return svg;
}
