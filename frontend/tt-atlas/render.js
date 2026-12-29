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
 // 上栏标明两处基准，下栏保留给独立判据。
 function captions(left,right,limit){
  label(28,40,left,'start');
  label(872,40,right,'end');
  band(24,337,852,52);
  label(450,373,limit,'middle','limit');
 }
 function wheel(x,y,r){
  ring(x,y,r,mist,steel,5);
  ring(x,y,r*.68);
  ring(x,y,r*.2,mist);
 }
 function car(){
  path('M115 250L318 210L382 155L445 170L480 214H529L558 125H580L672 173L744 247L635 275H235Z',steel,4,mist);
  tube('M425 259L562 139L654 265',9);
  wheel(260,245,65);
  wheel(710,245,65);
  path('M83 260L170 253L155 275H83ZM625 103L818 82V109L635 124Z',green,4,wash);
  tube('M740 112L691 190',10);
  guide('M35 310H865');
 }
 function fan(x,y){
  ring(x,y,85,mist);
  for(let i=0;i<6;i++){
   const blade=path('M0 0Q-48 -48 -10 -73Q24 -67 0 0',steel,2,paper);
   blade.setAttribute('transform','translate('+x+' '+y+') rotate('+i*60+')');
  }
  ring(x,y,16);
 }
 switch(p.view){
 case 'pedal':
  captions('A · 踏板面','B · 转轴','≥ 2000 N   /   双回路独立供液');
  tube('M216 112L316 289',28);
  tube('M190 80L241 148',36);
  ring(316,289,17);
  measure([48,185],[203,116],green);
  tube('M262 194H391',12);
  tube('M391 140V250',10);
  for(const y of [140,250]){
   box(442,y-23,103,46);
   box(474,y-65,47,42,paper);
   path('M391 '+y+'h85M545 '+y+'h154m0 -25v50m0 -50h70m-70 50h70',green,5);
   for(const dy of [-25,25])box(770,y+dy-18,62,36);
  }
  mark([216,112],[316,289],[[616,140],[616,250]],null);
  break;
 case 'pressure':
  captions('A · 动态赛前冷胎','B · 制动试验','测试胎压 ≤ 冷胎压 + 1 bar');
  for(const x of [210,690]){
   ring(x,192,119,mist);ring(x,192,103);
   for(let i=-6;i<=6;i++){
    const t=i*.39;
    line([[x+86*Math.sin(t),192-86*Math.cos(t)],[x+98*Math.sin(t),192-98*Math.cos(t)]],steel,i%3?2:5);
   }
   label(x,260,'bar');
  }
  path('M210 192L160 127M690 192L740 127',green,7);
  ring(210,192,9);ring(690,192,9);
  measure([365,192],[535,192],green);
  mark([160,127],[740,127],[[210,192],[267,126]],null);
  break;
 case 'switch':
  captions('A · 超程触点','B · 后向灯面','开关串联熄火按钮   /   红灯 ≥ 15 cm²');
  tube('M104 100L202 289',22);ring(202,289,15);
  guide('M104 100Q179 55 250 84L202 289');
  box(267,69,104,60);tube('M250 96H267',10);
  path('M320 129V203H250M196 203H100V256H320V233',steel,4);
  path('M196 203L245 173',green,6);
  guide('M443 67V308');
  path('M489 260L521 117H608V276Z',steel,4,mist);
  path('M624 187L853 79V295Z',green,3,wash);
  box(582,131,42,112,'#141414');box(596,144,22,86,'#ed372b','#ed372b');
  guide('M624 187H853');
  mark([250,96],[624,187],[[725,98],[725,281]],null);
  break;
 case 'timing':
  captions('A · 冲突起点','B · 断开期限','APPS 行程差 > 10%   /   持续 > 100 ms');
  label(38,125,'BSPD','start');label(38,236,'APPS','start');
  band(204,84,520,62);band(204,195,104,62);
  path('M156 146H204V84H724V146H852M156 257H204V195H308V257H852',steel,5);
  guide('M204 60V281M308 153V281M724 60V281');
  label(204,311,'0');label(308,311,'100');label(724,311,'500 ms');
  mark([204,84],[724,84],[[308,195],[724,195],[724,257]],null);
  break;
 case 'body':
  captions('A · 空套翼片','B · 固定支座','约 200 N 推检   /   加载 ≤ 25 mm   /   残余 ≤ 5 mm');
  car();measure([809,177],[809,113],green);
  label(170,127,'常规鼻锥');guide('M170 144L135 246');
  mark([740,101],[691,190],[[170,145],[135,246]],null);
  break;
 case 'length':
  captions('A · 前胎前缘','B · 后胎后缘','前伸 ≤ 700 mm   /   后伸 ≤ 250 mm');
  car();guide('M83 94V287M195 94V245M775 110V245M818 83V270');
  measure([83,111],[195,111],green);measure([775,240],[818,240],green);
  label(139,88,'700');label(819,290,'250');
  mark([195,245],[775,245],[[83,169],[260,169],[260,245]],null);
  break;
 case 'height':
  captions('A · 地面','B · 前区上界','头枕前 ≤ 500 mm   /   后 ≤ 1200 mm');
  band(60,206,490,104);band(550,60,310,250);
  car();guide('M550 53V320');label(444,95,'头枕平面');
  measure([849,310],[849,60],green);
  mark([74,310],[74,206],[[374,275],[374,171]]);
  break;
 case 'width':
  captions('A · 胎前缘','B · 前界','前胎外侧 → 外侧连线 → 后胎内侧');
  path('M54 76H250L663 99V146H846V238H663V285L250 308H54Z',green,3,wash);
  guide('M48 192H854M250 54V328M663 54V328');
  for(const [x,y] of [[250,76],[250,261],[663,99],[663,238]]){
   box(x-84,y,168,47,paper,act);
   box(x-54,y,108,47);
   for(let i=-40;i<=40;i+=20)path('M'+(x+i)+' '+(y+6)+'v35',steel,2);
  }
  label(178,208,'75 mm');guide('M166 124V175M196 124V175');
  measure([166,159],[196,159],green);
  mark([196,99],[166,99],[[663,99],[846,99]],null);
  break;
 case 'tank':
  captions('A · 溢流口','B · 独立收集罐','取较大值   /   系统容量 × 10% 或 0.9 L');
  box(76,104,266,187);band(86,157,246,124);
  label(209,230,'12 L');tube('M342 127H420V81H551V157',14);
  arrow(488,81,0,green);box(475,157,152,134);
  band(485,204,132,77);label(551,254,'1.2 L');
  guide('M678 288H861');path('M690 288L810 168L764 122L644 242Z',steel,3,mist);
  label(798,271,'45°');
  mark([342,127],[551,157],[[420,127],[420,307]],null);
  break;
 case 'chain':
  captions('A · 主动端','B · 从动端','无孔钢板 ≥ 2.66 mm   /   链罩宽 ≥ 3 倍链宽');
  wheel(206,212,65);wheel(668,185,92);
  path('M206 147L668 93A92 92 0 1 1 668 277H206A65 65 0 1 1 206 147Z',steel,9,'none','6 7');
  path('M112 277V212Q112 128 200 119L660 65Q788 65 788 185V277',green,14);
  guide('M56 277H851');label(430,211,'径向防护');
  mark([112,277],[788,277],[[788,277],[788,185],[755,185]],null);
  break;
 case 'gas':
  captions('A · 瓶口调压','B · 钢铝隔板','隔板 ≥ 1 mm   /   泄压阈值不可调');
  path('M134 127Q99 140 99 174V279Q99 301 124 301H209Q234 301 234 279V174Q234 140 199 127Z',steel,4,mist);
  box(134,94,65,33);ring(167,94,25);path('M167 94l10 -12');
  tube('M199 106H373V291H487',12);
  path('M280 106V69M262 86L280 69L298 86',green,5);
  band(514,64,22,241);guide('M167 135V318');
  ring(698,123,50,mist);
  tube('M628 143L653 264H808',26);
  tube('M698 182L705 237L801 247',37);
  label(447,209,'管路');
  tube('M258 261H332',16);
  band(250,235,90,12);band(250,275,90,12);
  label(295,217,'油路');
  mark([199,106],[536,106],[[167,152],[698,123]],null);
  break;
 case 'bolt':
  captions('A · 强度标记','B · 开口销','公制 ≥ 8.8 级   /   防松机构可见');
  path('M79 190L141 84H263L325 190L263 296H141Z',steel,5,mist);
  ring(202,190,87);label(202,200,'8.8');
  box(398,161,419,62);box(398,117,56,150);
  box(464,78,81,224);box(545,78,81,224);box(626,121,22,138);
  for(let x=660;x<809;x+=12)path('M'+x+' 165l-10 54',steel,2);
  box(648,127,80,130);
  path('M751 238V117C716 77 785 77 759 117V236L782 262M751 236L733 268',green,7);
  mark([202,151],[755,190],[[627,123],[627,255]],null);
  break;
 case 'stop':
  captions('A · 舱内 ≥ 24 mm','B · 舱外 ≥ 40 mm','GLVMS 红柄 ≥ 50 mm   /   急停共 3 处');
  ring(155,175,88,mist);ring(155,175,50);
  box(89,162,132,26,'#e13b26',red);label(155,304,'GLVMS');
  path('M338 193Q338 96 473 96H759V290H473Q338 290 338 193Z',steel,4,mist);
  ring(475,193,66,paper,steel,10);path('M412 180L475 204L538 180M475 204V254',steel,9);
  ring(658,193,50);
  for(const [x,y,r] of [[553,136,15],[743,96,26],[743,290,26]]){
   ring(x,y,r+7,paper);ring(x,y,r,'#e13b26',red);
  }
  mark([553,136],[743,96],[[553,136],[475,204]],null);
  break;
 case 'lamp':
  captions('A · 正极','B · 短路保护','沿线 < 100 mm   /   有源移气合计 ≤ 500 W');
  box(55,162,197,126);box(78,144,31,18);box(187,144,31,18);
  label(94,209,'−');label(203,209,'+');
  path('M203 144V85H350V195',green,7);
  box(332,195,36,86);path('M350 195V281');
  box(423,101,185,78,'#101010');
  for(let i=0;i<6;i++)ring(443+i*29,140,10,'#ff493a','#ff493a');
  label(515,239,'≥ 15 cm²');fan(754,185);
  mark([203,144],[350,195],[[203,144],[350,195]],null);
  break;
 case 'radio':
  captions('A · 底部天线','B · 地面','离地 ≤ 600 mm   /   信号通道无遮挡');
  tube('M105 270L238 79L328 270M238 79H454',17);
  box(398,82,104,111);label(450,145,'026');
  path('M450 193L377 306H523Z',green,3,wash);
  tube('M94 252H382M518 252H820',13);
  path('M61 306H839');label(682,175,'开孔 Ø102 mm');
  guide('M682 191L518 252');
  mark([450,193],[450,306],[[382,252],[518,252]]);
  break;
 case 'number':
  captions('A · 字顶','B · 字底','字高 ≥ 150 mm   /   笔画及字距 ≥ 18 mm');
  box(82,70,326,243,'#fff','#222');
  path('M157 130L190 113V267M251 112H338L284 267','#111',22);
  guide('M50 102H142M50 278H142');
  path('M523 69H824L780 312H567Z',steel,4,mist);
  guide('M674 54V326');band(574,106,200,160);
  label(674,178,'25 × 20 cm');label(674,224,'车鼻标签区');
  mark([190,102],[190,278],[[368,70],[368,313]],[[59,102],[59,278]]);
  break;
 case 'suit':
  captions('A · 一体面罩','B · 袖口衔接','防火连体服 ≥ 2 层   /   使用 ≤ 10 年');
  path('M77 244Q34 90 174 77Q289 66 303 197L324 252L198 286Z',steel,5,mist);
  path('M149 147H291L306 202H219Z',green,4,wash);
  ring(142,148,16);path('M106 215L178 242L281 229');
  path('M561 72H641L649 92L709 112L783 204L746 232L674 166L694 310H622L601 229L580 310H508L528 166L456 232L419 204L493 112L553 92Z',steel,4,mist);
  path('M552 92L601 122L649 92M601 122V229M522 191H680M434 187L471 215M731 215L768 187',green,5);
  path('M746 232L783 204L815 242L783 272Z',steel,3,wash);
  mark([239,147],[765,218],[[756,243],[797,213]],null);
  break;
 }
 return svg;
}
