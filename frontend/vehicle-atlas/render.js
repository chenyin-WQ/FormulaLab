function drawPlate(p){
 const ns='http://www.w3.org/2000/svg';
 function node(tag,attrs,parent){
  const el=document.createElementNS(ns,tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 900 400',role:'img','stroke-linecap':'round',
  'aria-label':p.title+'，'+p.a+' 至 '+p.b+'，'+p.limit});
 const steel='var(--steel)',green='var(--good)',wash='var(--wash)',act='var(--act)';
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
  node('path',{d:'M0 0L-12 -5V5Z',transform:'translate('+x+' '+y+') rotate('+angle+')',fill:color},svg);
 }
 function measure(a,b,color=red){
  const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;
  line([a,b],color);
  if(Math.hypot(a[0]-b[0],a[1]-b[1])>48){
   arrow(...a,angle+180,color);
   arrow(...b,angle,color);
  }
 }
 // 直线尺寸可投影到引出线上。角度和独立检查点由各图单独画尺寸。
 function mark(a,b,wrong,projection){
  if(projection){
   line([a,projection[0]],red,1.8);
   line([b,projection[1]],red,1.8);
   measure(...projection);
  }else if(projection!==null)measure(a,b);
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
  const a=at(from),b=at(to);
  path('M'+[x,y]+'L'+a+'A'+[r,r,0,0,1,...b]+'Z',green,3,wash);
  return [a,b];
 }
 function wheel(x,y,r){
  ring(x,y,r,mist);
  ring(x,y,r*.84,'none',steel,1.5);
  ring(x,y,r*.6,paper);
  for(let i=0;i<5;i++){
   const t=i*Math.PI*2/5;
   line([[x,y],[x+Math.sin(t)*r*.54,y-Math.cos(t)*r*.54]],steel,r*.09);
  }
  ring(x,y,r*.18,paper);
  ring(x,y,r*.06,steel);
 }
 function plan(rearHalf){
  path('M158 165H310L355 146H503L556 171L738 186V214L556 229L503 254H355L310 235H158Z',steel,3,mist);
  path('M352 200Q351 162 391 162L460 174Q495 200 460 226L391 238Q351 238 352 200Z',steel,3,paper);
  guide('M103 200H790');
  for(const [x,h] of [[260,rearHalf],[640,100]]){
   for(const sign of [-1,1]){
    const y=200+sign*h;
    tube('M'+[x-48,200+sign*30]+'L'+[x,y]+'L'+[x+48,200+sign*30],9);
    box(x-39,y-15,78,30).setAttribute('rx',7);
    guide('M'+[x-46,y]+'h92');
   }
   guide('M'+x+' 71V329');
  }
 }
 const direction=p.view.includes('侧视')||p.view==='俯视'?' · 车头朝右 →':'';
 label(24,41,p.view+direction,'start');
 band(583,9,298,47);
 label(732,41,p.limit,'middle','limit');
 path('M20 344H880','var(--line)',2);
 label(24,380,'A  '+p.a,'start');
 label(876,380,'B  '+p.b,'end');
 switch(p.id){
 case 'T2.1.1':
  // 干胎示例直径 450 mm，前后各留 40 图面单位，即 75 mm。
  band(290,72,40,256);
  band(570,72,40,256);
  wheel(450,200,120);
  path('M56 150H249L290 181V256L60 279Z',steel,3,mist);
  path('M610 177Q725 175 842 231L610 222Z',steel,3,mist);
  guide('M245 200H660M450 72V330');
  path('M290 128H330M570 128H610M290 119V137M330 119V137M570 119V137M610 119V137',green);
  label(198,116,'75 mm');
  label(700,116,'75 mm');
  label(166,218,'车身后段');
  label(733,274,'前翼端板');
  line([[242,112],[260,112],[290,128]],green,2);
  line([[653,112],[635,112],[610,128]],green,2);
  mark([570,200],[610,200],[[450,200],[490,200]]);
  break;
 case 'T2.1.2':
  wheel(450,206,121);
  sector(450,206,121,180,360);
  guide('M210 206H690');
  for(const x of [393,450,507]){
   const y=206-Math.sqrt(121**2-(x-450)**2)-4;
   line([[x,62],[x,y]],green);
   arrow(x,y,90,green);
  }
  label(450,168,'180°');
  label(171,135,'上方垂直观察');
  label(734,245,'侧面全轮外露');
  mark([329,206],[571,206],[[749,91],[541,91],[515,156],[649,156]],null);
  break;
 case 'T2.3.1':
  plan(100);
  label(141,109,'后轴');
  label(759,109,'前轴');
  label(450,279,'地面投影');
  mark([640,200],[260,200],[[221,100],[221,72],[679,72],[679,100]],[[640,320],[260,320]]);
  break;
 case 'T2.4.1':
  plan(80);
  for(const [x,d,h] of [[260,153,80],[640,747,100]]){
   line([[x,200-h],[d,200-h],[d,200+h],[x,200+h]],red,2);
   measure([d,200-h],[d,200+h]);
  }
  label(161,90,'A · 960');
  label(777,85,'B · 1200');
  label(450,309,'960 ÷ 1200 ＝ 80%');
  mark([260,120],[640,100],[[221,105],[200,105],[200,295],[221,295]],null);
  break;
 case 'T2.6.1':
  wheel(401,200,125);
  guide('M231 200H571M401 63V337');
  line([[173,137],[259,137],[290,161]],steel,2);
  label(162,124,'轮胎外缘');
  label(695,172,'轮辋直径');
  label(695,232,'8″ ＝ 203.2 mm');
  mark([401,275],[401,125],[[401,325],[401,75]],[[557,275],[557,125]]);
  break;
 case 'T2.6.2':
  path('M108 140H246V87H329V313H246V260H108Z',steel,3,mist);
  box(329,104,65,192,paper);
  box(185,172,526,56);
  for(let x=403;x<698;x+=13)path('M'+x+' 172l-10 56',steel,1.5);
  path('M394 130H496L515 149V251L496 270H394Z',steel,3,paper);
  path('M394 172H515M394 228H515',steel,2);
  guide('M73 200H780');
  band(546,128,18,137);
  ring(555,117,13,wash,green);
  path('M548 265L533 286M562 265L577 286',green,6);
  label(172,113,'轮毂');
  label(456,104,'螺母');
  label(702,128,'独立插销');
  line([[572,128],[622,128]],green,2);
  label(704,287,'松脱方向 →');
  mark([490,150],[555,150],[[515,250],[626,250],[626,146],[515,146]],null);
  break;
 case 'T2.7.1':
  path('M72 293V174Q82 124 176 124H211L218 166H243L250 124H382L397 243H508L523 124H661L675 243H738L752 124Q822 136 832 185V293Z',steel,3,mist);
  path('M93 268H811M93 279H811',steel,2);
  box(330,101,243,23,paper);
  band(425,124,18,119);
  guide('M357 124H586M357 243H586');
  label(235,96,'胎肩浅纹');
  label(653,96,'深度尺');
  label(595,198,'主沟槽');
  mark([452,243],[532,124],[[229,124],[229,166]],[[482,243],[482,124]]);
  break;
 case 'T3.1.1':
  tube('M148 96H295L355 270H143M295 96L148 270',14);
  tube('M283 121L441 149M338 240L443 222',10);
  path('M198 96L306 215',steel,7);
  path('M217 119l24 -5l-8 31l31 -6l-8 31l31 -6l-8 31l18 -2',act,4);
  wheel(465,166,92);
  ring(465,238,92,'none',steel).setAttribute('stroke-dasharray','9 6');
  ring(465,238,55,'none',steel,2).setAttribute('stroke-dasharray','9 6');
  guide('M465 70V332M348 166H605M348 238H605M96 330H795');
  label(703,154,'满压轮心');
  label(703,251,'满伸轮心');
  label(219,317,'车身基准');
  mark([465,166],[465,238],[[330,330],[330,277]],[[605,166],[605,238]]);
  break;
 case 'T3.2.1':
  path('M61 316H839',steel,4);
  path('M124 202L268 164L333 103L400 191H491L537 171L796 223V252H631L576 266H295L256 247H124Z',steel,3,mist);
  tube('M284 176L326 92H350L396 202H524L545 161',10);
  ring(420,142,28);
  path('M399 173L437 216H523M430 177L490 186',steel,12);
  wheel(200,249,67);
  wheel(695,249,67);
  band(301,266,267,50);
  path('M298 245H578',steel,3,'none','9 6');
  label(178,111,'车手就座');
  label(700,130,'主动悬架最低位');
  label(463,248,'最低点');
  mark([434,316],[434,266],[[531,316],[531,245]]);
  break;
 case 'T3.3.4':{
  ring(232,200,111,mist);
  ring(232,200,91,paper);
  tube('M145 174L232 200L319 174M232 200V291',17);
  ring(232,200,26);
  guide('M232 65V335M93 200H784');
  // 同一半径上读两个受力位置，延长半径以保留真实夹角。
  const [a,b]=sector(232,200,452,-3.5,3.5);
  label(608,94,'两侧合计 7°');
  label(608,325,'方向盘自由行程');
  mark(a,b,[[646,122],[232,200],[646,278]],null);
  break;
 }
 case 'T3.3.6':{
  const tire=node('g',{transform:'rotate(-6 254 230)'},svg);
  node('rect',{x:125,y:182,width:258,height:96,rx:18,fill:mist,stroke:steel,'stroke-width':4},tire);
  path('M140 199H368M140 261H368M125 230H389',steel,2,'none','none',tire);
  tube('M254 91V230',13);
  ring(254,230,18);
  guide('M71 230H820M67 104H827');
  label(576,95,'车身中心线');
  label(577,293,'平移至轮心');
  label(182,144,'后轮');
  const [b,a]=sector(254,230,485,-6,0);
  label(750,159,'6°');
  const angle=7*Math.PI/180;
  mark(a,b,[[254,230],[254+571*Math.cos(angle),230-571*Math.sin(angle)]],null);
  break;
 }
 case 'T3.4.2':
  tube('M113 199V108H515V199M113 108L313 199L515 108',14);
  box(98,176,30,61);
  box(500,176,30,61);
  box(79,197,469,34,'#ef832c');
  path('M128 231V280M500 231V280',green,2);
  measure([128,270],[500,270],green);
  label(314,311,'裸露 ≥280 mm');
  ring(704,194,78,'#ef832c');
  ring(704,194,57,paper);
  path('M612 194A92 92 0 0 0 796 194',green,5);
  guide('M604 194H816');
  label(704,90,'端面放大');
  label(704,324,'下半周 180°');
  mark([704,272],[704,116],[[704,251],[704,137]],[[831,272],[831,116]]);
  break;
 case 'T3.4.2b':
  // 共用地面，每毫米对应 0.8 图面单位。第三列单独量驱动轮胎底。
  path('M35 320H865',steel,4);
  path('M301 72V304M600 72V304','var(--line)',2);
  for(const [x,base,tireY] of [[80,260,272],[378,160,232],[678,147,192]]){
   tube('M'+[x,base-11]+'l62 -19L'+[x+122,tireY],13);
   ring(x,base-11,11,'#ef832c');
   wheel(x+122,tireY,48);
  }
  label(157,99,'静态管底');
  label(450,99,'快升管底');
  label(743,99,'驱动轮胎底');
  label(157,180,'≥75 mm');
  label(413,303,'200 mm');
  label(742,290,'≥100 mm');
  path('M378 160H341V320M800 240H852V320',green,2);
  measure([341,160],[341,320],green);
  measure([852,240],[852,320],green);
  mark([80,320],[80,260],[[555,320],[555,280],[500,280]]);
  break;
 case 'T3.6.1':{
  path('M91 318H837',steel,4);
  // 前视车轮接地点与台面共用旋转中心，台面相对水平线转过 60°。
  const car=node('g',{transform:'translate(364 318) rotate(-60)'},svg);
  path('M0 0H284',steel,7,'none','none',car);
  for(const x of [0,207]){
   node('rect',{x,y:-60,width:35,height:60,rx:6,fill:mist,stroke:steel,'stroke-width':3},car);
  }
  path('M34 -21L139 -62L211 -21M34 -44L138 -25L211 -44',steel,5,'none','none',car);
  path('M97 -17L86 -62H190L179 -17Z',steel,3,mist,'none',car);
  path('M101 -63L112 -119Q138 -132 164 -119L175 -63',steel,6,'none','none',car);
  node('circle',{cx:138,cy:-87,r:21,fill:paper,stroke:steel,'stroke-width':3},car);
  path('M121 -91H155V-82H121Z',steel,2,mist,'none',car);
  const [b,a]=sector(364,318,140,-60,0);
  label(175,115,'最高车手就座');
  label(668,142,'侧向 1.7 G');
  label(665,235,'45° 漏液 / 60° 侧翻');
  path('M385 178V318',green,3);
  arrow(385,318,90,green);
  ring(385,178,7,green,paper,2);
  guide('M392 178H535');
  label(550,184,'重心 CG','start');
  label(542,290,'重力垂线','start');
  guide('M385 284H530');
  path('M308 165V318',red,3,'none','7 6').setAttribute('class','fault');
  ring(308,165,6,red,paper,2).setAttribute('class','fault');
  label(167,268,'重心过高越过支点','middle','fault');
  mark(a,b,[[364,318],[574,108]],null);
  break;
 }
 case 'T1.1.1':
  box(49,113,195,91);
  box(353,113,195,91);
  band(657,113,195,91);
  label(146,166,'合格放行');
  label(450,166,'核对改动');
  label(755,166,'动态参赛');
  label(604,95,'允许调整');
  path('M244 158H353M548 158H657',green,3);
  for(const x of [353,657])arrow(x,158,0,green);
  path('M450 204V280H755V204',green,3);
  arrow(755,204,-90,green);
  box(502,250,200,60);
  label(602,288,'复检认可');
  label(329,288,'故障维修');
  mark([244,158],[353,158],[[450,280],[450,225],[755,225],[755,204]],null);
  break;
 case 'T1.3.1':
  path('M124 123H748L800 89H176Z',steel,3,paper);
  path('M748 123L800 89V197L748 231Z',steel,3,mist);
  box(124,123,624,108);
  for(let x=136;x<=640;x+=28)path('M'+x+' 231l108 -108',steel,1.5);
  band(414,123,72,108);
  label(263,187,'铝板剖面');
  label(641,187,'垂直量厚');
  label(450,300,'泡沫另核 HF-1 / VTM-0');
  mark([450,231],[450,123],[[450,231],[570,123]]);
  break;
 case 'T2.5.1':
  tube('M556 105V299H809L739 105H556L809 299M556 299L739 105',14);
  tube('M397 272L556 180L699 274',13);
  ring(556,180,24);
  path('M42 180Q94 119 146 180Q94 241 42 180Z',steel,3,paper);
  ring(94,180,20,mist);
  ring(94,180,9,steel);
  box(246,83,28,58);
  box(246,219,28,97);
  path('M246 141V219H274V141Z',steel,2,'none','8 6');
  path('M146 180L246 146L556 180L246 214Z',green,2,wash);
  label(103,264,'裁判直视');
  label(421,105,'拆移覆盖件');
  label(694,88,'悬架安装点');
  mark([260,180],[556,180],[[146,180],[213,180],[213,70],[288,70],[307,140],[489,168]]);
  break;
 default:throw new Error('缺少图版 '+p.id);
 }
 return svg;
}
