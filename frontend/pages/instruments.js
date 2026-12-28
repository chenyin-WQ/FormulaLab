// 图纸保留静态几何。交互只移动机构和刻线，数值与位置来自同一组读数。
const instrumentDrawings = (() => {
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const line = (d,c='') => `<path d="${d}" class="${c}"/>`;
  const circle = (x,y,r,c='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const label = (x,y,value,c='') => `<text x="${x}" y="${y}" class="${c}">${value}</text>`;
  const part = (name,html) => `<g class="${name}">${html}</g>`;
  const node = name => $('.instrument-sheet .'+name);
  const move = (name,x,y=0) => node(name).style.transform = `translate(${x}px,${y}px)`;
  const write = (name,value) => node(name).textContent = value;
  const spin = (name,angle) => node(name).style.transform = `rotate(${angle}deg)`;
  const show = (name,on) => node(name).style.opacity = on ? 1 : 0;
  const rad = angle => angle*Math.PI/180;
  const mm = n => n.toFixed(2)+' mm';

  function caliper() {
    const html = line('M112 85H664V136H112Z','steel') +
      repeat(111,i=>line(`M${112+i*4.8} 85v${i%5 ? 10 : 20}`,'fine')) +
      line('M112 45L93 62V85H74V151L96 218H112Z','steel') +
      part('sleeveSample',circle(156.064,177,44.064,'steel')+circle(156.064,177,24,'paper'))+
      part('dirt',line('M200.128 166h1.92v22h-1.92Z','ruby-ball'))+
      part('depth',line('M420 111H664V120H420Z','moving')) +
      part('jaw',line('M112 45L131 62V81H198V151H150L128 218H112Z','moving') +
        line('M116 109H193M157 80V67H180V80')+circle(174,130,10,'paper')+
        repeat(16,i=>line(`M${117+i*5} 109v${i%5 ? -9 : -17}`,'fine'))) +
      line('M67 40H87L103 54M66 175H88M757 76V107H664','leader') +
      part('step-leader',line('M198 142V175H510','leader'))+
      label(64,32,'内径爪')+label(65,247,'外径爪')+label(507,202,'台阶面')+label(757,55,'深度尺')+
      line('M38 264H882V399H38Z','paper')+
      label(86,303,'主尺','small')+label(86,377,'游标','small')+
      line('M143 330H866','fine')+
      repeat(51,i=>line(`M${150+14*i} 329v${i%5 ? -16 : -28}`,'fine')+
        (i%5 ? '' : label(150+14*i,292,'0','major-'+i+' small'))) +
      line('M150 299V330','reference')+
      part('vernier',repeat(51,i=>line(`M${150+14*49*i/50} 333v${i%5 ? 15 : 27}`,'fine')+
        (i%5 ? '' : label(150+14*49*i/50,387,i,'small'))))+
      part('match',line('M150 301V360','focus')+line('M142 297L150 306L158 297Z','solid'))+
      label(393,242,'放大读数窗  /  50 格 = 49 mm','small')+
      label(764,242,'','align accent');
    return {html, update(v,mode,force,{ticks,demo,fault}) {
      show('sleeveSample',demo!=null);show('dirt',demo!=null&&fault);
      const whole = Math.floor(ticks/50), k = ticks%50;
      move('jaw',v*4.8);
      node('step-leader').style.transformOrigin = '510px 175px';
      node('step-leader').style.transform = `scaleX(${1-v*4.8/312})`;
      move('depth',v*4.8);
      move('vernier',k*14/50);
      move('match',k*14);
      for (let i=0;i<=50;i+=5) write('major-'+i,whole+i);
      write('align',`第 ${k} 格重合`);
      return [mm(v),`主尺 ${whole} + ${k} × 0.02 = ${mm(v)}`];
    }};
  }

  function micrometer() {
    const html = line('M49 98H91V168C91 244 269 244 269 165V98H313V165C313 304 49 304 49 165Z','steel')+
      line('M104 218Q180 256 258 218L270 249Q180 295 92 249Z','grip')+
      line('M90 103H120V131H90Z','steel')+
      part('spindle',line('M120 105H345V129H120Z','moving'))+
      line('M294 85H505V149H294Z','steel')+line('M326 70H355V161H326Z','paper')+
      line('M356 117H505')+repeat(51,i=>line(`M${360+i*2.9} 117v${i%2 ? 17 : -19}`,'fine'))+
      part('drum',line('M360 80L416 65H496V169H416L360 154Z','moving')+
        repeat(9,i=>line(`M${424+i*8} 67V167`,'fine'))+
        line('M496 95H511V139H496Z','steel')+
        part('ratchet',line('M511 85H567V149H511Z','grip')+repeat(6,i=>line(`M${516+i*9} 90V144`,'knurl')))+
        part('drumTicks',repeat(11,i=>line(`M362 ${87+i*6}h${i%5 ? 19 : 36}`,'fine'))))+
      label(139,46,'测砧与测微螺杆')+line('M118 55V98','leader')+
      label(441,46,'固定套筒')+label(765,46,'棘轮测力','accent')+
      label(645,216,'咔哒三声停手 · 约 5–10 N','accent')+
      label(645,254,'','pressure small')+
      line('M37 296H883V402H37Z','paper')+
      label(123,335,'套筒','small')+label(123,378,'半格 ↓','small')+
      line('M208 350H590','reference')+
      repeat(7,i=>line(`M${250+50*i} 350v${i%2 ? 28 : -23}`,'fine'))+
      label(440,322,'','base small')+label(344,394,'下排 0.5','micro')+
      part('edge',line('M450 302H575V398H450Z','moving')+
        repeat(5,i=>line(`M450 ${310+i*20}h${i===2 ? 48 : 24}`,i===2 ? 'focus':'fine')+
          (i%2 ? '' : label(540,317+i*20,'0','ring-'+i+' micro'))))+
      label(788,335,'微分筒 · 50 格','small')+label(788,380,'','division accent');
    return {html, update(v,mode,force,{ticks}) {
      const whole = Math.floor(ticks/100), half = ticks%100>=50, k = ticks%50, value = ticks/100;
      move('spindle',value*5.8);
      move('drum',value*5.8);
      move('drumTicks',0,(k%5>2 ? k%5-5 : k%5)*6);
      move('edge',ticks%100);
      write('base',whole);
      for (let i=0;i<5;i+=2) write('ring-'+i,pad((k+52-i)%50));
      write('division',`第 ${k} 格`);
      write('pressure',force ? '薄壁件受压 · 假设缩小 0.02 mm' : '恒力接触 · 避免过压');
      return [mm(value),`${whole} + ${half ? '0.5' : '0'} + ${k} × 0.01 = ${mm(value)}`];
    }};
  }

  // 两种表共用 100 格长针与 10 圈计数盘。局部原点就是各自的转轴。
  function dial() {
    return `<g transform="translate(695 194)">`+circle(0,0,157,'steel')+circle(0,0,146,'paper')+
      repeat(100,i=>`<path transform="rotate(${i*3.6})" d="M0 -144v${i%5 ? 11 : 21}" class="fine"/>`)+
      repeat(10,i=>label(106*Math.sin(rad(i*36)),7-106*Math.cos(rad(i*36)),i*10,'small'))+
      label(0,-46,'0.01 mm','small')+
      `<g transform="translate(0 54)">`+circle(0,0,29,'steel')+
      repeat(10,i=>`<path transform="rotate(${i*36})" d="M0 -28v7"/>`)+
      part('counter',line('M0 4V-22','reference'))+'</g>'+
      part('needle',line('M-4 24L0 -136L4 24Z','solid'))+circle(0,0,9,'solid')+'</g>'+
      label(695,395,'','dial-value accent');
  }
  function point(ticks) {
    spin('needle',ticks*3.6);
    spin('counter',ticks*0.36);
  }

  function indicator() {
    const html = label(243,40,'制动盘 · 手转一圈')+
      `<g transform="translate(218 212)">`+part('rotor',
        circle(0,0,137,'steel')+circle(0,0,119)+circle(0,0,83)+circle(0,0,43,'paper')+
        repeat(6,i=>circle(63*Math.cos(rad(i*60)),63*Math.sin(rad(i*60)),10,'paper'))+
        repeat(18,i=>circle(102*Math.cos(rad(i*20)),102*Math.sin(rad(i*20)),4,'grip'))+
        line('M0 -86V-136','focus'))+'</g>'+
      line('M411 78V346','guide')+
      part('face',line('M411 78H432V346H411Z','steel'))+
      part('tip',circle(440,212,8,'solid')+part('lever',line('M440 212V114','reference'))+
        part('plunger',line('M444 212H513','reference')))+
      label(249,392,'','phase')+dial();
    return {html, update(angle,mode,force,{delta,span}) {
      const tilt=mode===2;
      spin('rotor',angle);
      move('face',delta*2); move('tip',delta*2);
      show('plunger',!tilt); show('lever',tilt);
      node('lever').setAttribute('transform','rotate(30 440 212)');
      point(98+delta);
      write('phase',`${angle}° · ${tilt ? '杠杆偏转 30°' : '直杆法向接触'}`);
      write('dial-value',`当前 ${mm((98+delta)/100)}`);
      const tir = span/100;
      return ['TIR '+mm(tir),`整圈 Max − Min = ${(0.98+tir).toFixed(2)} − 0.98 = ${mm(tir)}。`+
        (tilt ? `真实值 = 读数 × cos 30° ≈ ${mm(tir*Math.cos(rad(30)))}` :
          `按 0.05 mm 示例限值，${mode ? '超差' : '未超限'}。侧视位移放大。`)];
    }};
  }

  function bore() {
    const html = label(262,39,'立柱轴承孔 · 轴向剖面')+
      line('M45 122H112V347H45ZM412 122H479V347H412Z','steel')+
      repeat(8,i=>line(`M45 ${152+i*26}l30 -30M449 ${152+i*26}l30 -30`,'fine'))+
      line('M262 63V365M112 242H412','guide')+
      `<g transform="translate(262 242)">`+part('rock',
        line('M-11 -172H11V10H-11Z','steel')+line('M-25 -174H25V-109H-25Z','grip')+
        repeat(5,i=>line(`M-22 ${-166+i*11}h44`,'knurl'))+
        part('bridge',line('M-150 0H150','reference'))+
        part('left-ball',circle(0,0,8,'solid'))+part('right-ball',circle(0,0,8,'solid'))+
        line('M-89 -14H89V14H-89Z','moving')+circle(0,0,8,'paper'))+'</g>'+
      label(262,309,'','tilt accent')+label(262,394,'Ø42 H7  /  0 ~ +0.025 mm')+dial();
    return {html, update(angle,mode,force,{scale,ticks}) {
      spin('rock',angle);
      node('bridge').style.transform = `scaleX(${scale})`;
      move('left-ball',-150*scale); move('right-ball',150*scale);
      point(ticks-4200);
      write('tilt',angle ? angle+'° · 斜跨孔壁' : '0° · 最小值拐点');
      write('dial-value',`相对 Ø42  +${mm((ticks-4200)/100)}`);
      return [mm(ticks/100),`42.01 ÷ cos(${angle}°) ≈ ${mm(ticks/100)}。`+
        (angle ? '摆向 0°，观察指针回转。' : '拐点命中，真实孔径示例为 42.01 mm。')];
    }};
  }

  function height() {
    const html = line('M42 348H876V380H42Z','grip')+
      line('M90 314H286V348H90ZM148 36H213V314H148Z','steel')+
      repeat(51,i=>line(`M148 ${45+i*5}h${i%5 ? 13 : 29}`,'fine'))+
      part('fixture',line('M356 238H400L471 309L542 238H586V347H356Z','steel')+
        circle(471,224,60,'paper')+line('M380 224H562M471 153V300','guide')+
        label(471,231,'Ø20','small')+label(471,339,'V 型块','small'))+
      part('slider travel',line('M127 265H237V324H127Z','moving')+
        line('M237 306H482L471 348L457 320H237Z','moving')+
        label(182,303,'','height small'))+
      label(450,46,'沿立柱升降')+label(737,141,'','height-caption')+
      label(737,202,'','height-result accent')+
      label(737,315,'00 级检验平台')+label(460,409,'基准面  /  0.00 mm','small');
    return {html, update(_,mode,force,{h,loaded,dirt}) {
      show('fixture',loaded);move('fixture',0,-6*dirt);
      move('slider',0,-h*6);
      write('height',h.toFixed(2));
      write('height-caption',['平台归零','抬针让位','销顶 − 半径'][mode]);
      write('height-result',mode===2&&dirt?'中心高 21.67':['0.00 mm','V 型块支稳','中心高 20.67'][mode]);
      return [mm(h),dirt&&mode===2?'夹屑使销顶升至 31.67 mm，误读中心高 21.67 mm。':['擦净平台和底座，轻触基准面归零。','测头抬至 39.00 mm 留出间隙，装稳芯轴。','中心高 = 30.67 − 20.00 ÷ 2 = 20.67 mm。台阶高差取两次读数之差。'][mode]];
    }};
  }

  function limits() {
    const html = label(448,44,'光面孔剖视 · 两端分别试入')+
      ['通端  GO','止端  NO-GO'].map((name,i)=>{
        const y = 147+i*165;
        return `<g transform="translate(0 ${y})">`+
          part('plug-'+i,line('M40 -24H226V24H40Z','grip')+
            repeat(14,j=>line(`M${50+j*12} -21l-8 42`,'knurl'))+
            line(`M207 -${i?36:28}H384L390 -20V20L384 ${i?36:28}H207Z`,i?'steel':'moving'))+
          part('upper-'+i,line('M397 -36H568V0H397Z','steel'))+
          part('lower-'+i,line('M397 0H568V36H397Z','steel'))+
          label(132,-53,name,'small')+label(737,8,'','test-'+i+' accent')+'</g>';
      }).join('');
    return {html, update(_,mode,force,{pass:allowed,insert}) {
      const gap = [32,24,41][mode];
      for (let i=0;i<2;i++) {
        const pass=allowed[i];
        move('upper-'+i,0,-gap); move('lower-'+i,0,gap);
        move('plug-'+i,7+187*insert[i]);
        write('test-'+i,pass ? (insert[i]<1?'试入中':'穿过孔口') : '止于入口');
      }
      if(allowed.some((ok,i)=>ok&&insert[i]<1))return ['试入中','观察通端与止端相对孔口的位置。'];
      return [['PASS','REWORK','SCRAP'][mode],['通端通过，止端止于入口。光面孔判定合格。','通端卡住，孔偏小。确认余量与图纸后再安排铰修。','止端也能进入，孔偏大。隔离并提交报废评审。'][mode]];
    }};
  }

  function cmm() {
    // 平面三点、轴承孔双截面投影、卡钳孔周向采点。坐标是图上触点，非机床程序。
    const ring = (x,y,r,n) => Array.from({length:n},(_,i)=>[x+r*Math.cos(rad(i*360/n)),y+r*Math.sin(rad(i*360/n))]);
    const paths = [[[95,130],[438,103],[137,310]],ring(231,221,92,8),ring(442,293,34,12)];
    const dx = 0.012, dy = 0.016, radius = 0.025;
    const x = 714+100*dx/radius, y = 216-100*dy/radius;
    const html = label(257,39,'立柱俯视 · 红宝石测球')+
      line('M63 111L118 83L447 66Q497 68 496 121V302L449 355H120L63 294Z','steel')+
      circle(231,221,92,'paper')+circle(442,293,34,'paper')+
      line('M111 221H351M231 102V337M391 293H493M442 242V344','guide')+
      paths.map((pts,i)=>part('points-'+i,pts.map(([x,y])=>circle(x,y,5,'dot')).join(''))).join('')+
      label(231,231,'B')+label(383,151,'面 A')+label(258,399,'','sequence small')+
      part('ruby',line('M0 -10V-41','reference')+circle(0,0,11,'ruby-ball')+circle(-3,-3,3,'paper'))+
      label(714,55,'Ø0.05 | A | B')+circle(714,216,119,'paper')+
      line('M569 216H859M714 75V353','guide')+
      part('zone',circle(714,216,100,'tolerance')+
        line(`M714 216L${x} ${y}`,'reference')+circle(x,y,8,'solid'))+
      label(714,384,'','zone-label accent');
    return {html, update(_,mode,force,{plan,fault}) {
      paths.forEach((pts,i)=>show('points-'+i,i<=mode));
      show('zone',mode===2&&!fault);
      if(fault) show('points-2',false);
      const pts = paths[mode];
      move('ruby',...plan);
      write('sequence',['分散取点 · 约束平面','双截面采圆 · 轴向投影','沿孔壁采点 · 拟合孔心'][mode]);
      write('zone-label',fault&&mode===2?'单侧取点不足':['先建立基准面','确定轴线原点','位置度 Ø0.040'][mode]);
      if(fault&&mode===2)return ['无法判定','测点集中在一侧，无法可靠判断位置度。'];
      return [['基准面 A','轴线 B','Ø'+(2*Math.hypot(dx,dy)).toFixed(3)+' mm'][mode],
        ['分散触测三个不共线点，建立平面 A。实测宜增加采点。','在主轴承孔两个深度采圆，拟合轴线 B。图中两圈投影重合。','2 × √(0.012² + 0.016²) = 0.040 mm ≤ Ø0.05 mm，示例截面在带内。'][mode],
        pts.map(([x,y])=>({transform:`translate(${x}px,${y}px)`}))];
    }};
  }

  function wireEdm() {
    const tag = (x,y,s,c='') => label(x,y,s,'small '+c);
    const wheel = (x,y,r) => circle(x,y,r,'steel')+circle(x,y,r-6,'paper')+circle(x,y,5,'grip');
    const coils = (x,y,h,n,pitch) => repeat(n,i=>line(`M${x+i*pitch} ${y}l-3 ${h}`,'edm-turn'));
    const screw = (x,y,n) => line(`M${x} ${y}h${n*12}v12H${x}Z`,'paper')+
      repeat(n,i=>line(`M${x+5+i*12} ${y}l-5 12`,'fine'));
    const lock = tag(803,43,'高频 OFF','edm-red')+line('M730 15H876V58H730Z','edm-stop');
    // 沿各轮外切线走丝。筒面上的闭合段仅表示卷绕，实际两端压在筒上。
    const loop = 'M180 268L362 294Q363 294 366 294H646A26 26 0 0 0 672 268V116A26 26 0 0 0 646 90H366Q360 90 355 91L180 116A77 77 0 0 0 180 268Z';
    // 正视图中 Z 轴朝向读者，轴向展开见预绕与排丝两张局部图。
    const drum = line('M89 290H268V306H89ZM114 290V168L148 126H213L246 168V290Z','steel')+
      circle(180,192,77,'paper')+repeat(4,i=>circle(180,192,62+i*4,'edm-turn'))+
      circle(180,192,51,'steel')+circle(180,192,17,'paper')+
      line('M169 186L180 180L191 186V198L180 204L169 198Z','grip')+
      part('edm-crank',line('M180 192L215 219H231','focus')+circle(231,219,6,'grip'))+
      line('M48 141H58V265H48ZM33 155H75V166H33ZM33 244H75V255H33Z','moving')+
      line('M26 183H79V227H26Z','steel')+circle(52,195,5,'grip')+circle(52,214,5,'grip');
    const arms = line('M401 78H464V315H401ZM464 103H646V128H464ZM464 254H646V279H464Z','steel')+
      line('M418 89H447V302H418ZM470 140V242M475 114H613M475 267H613','fine')+
      repeat(4,i=>circle(432,108+i*60,4,'paper'));
    const guides = wheel(363,275,19)+wheel(363,109,19)+wheel(646,268,26)+wheel(646,116,26)+
      line('M642 142H672V153H642ZM642 231H672V242H642Z','moving');
    // 正视图中竖轴轮显示为带 V 槽的侧面，槽心落在出丝段上。
    const tension = line('M275 306V296H329V306Z','steel')+
      part('edm-pressure',line('M296 295V258H308V295Z','grip')+
        line('M289 239H315V263H289ZM279 273H325V280L318 286L325 292V297H279V292L286 286L279 280Z','steel')+
        repeat(5,i=>line(`M${293+4*i} 242v18`,'fine'))+line('M281 280H324M281 292H324','fine'));
    const buttons = line('M30 305H142V353H30ZM36 311H136V347H36Z','steel')+
      circle(60,329,15,'paper')+circle(112,329,15,'paper')+
      circle(60,329,11,'edm-green')+circle(112,329,11,'edm-red')+circle(86,318,4,'grip');
    const table = line('M506 310V211H555V310ZM521 215H612V230H521ZM539 201H617V215H539Z','steel')+
      line('M565 179H665V206H565ZM679 179H759V206H679Z','moving')+
      line('M548 171H582V189H561V210H548ZM744 171H777V210H762V189H744Z','steel')+
      repeat(4,i=>line(`M${581+i*18} 202l17 -19M${685+i*14} 202l14 -19`,'fine'))+
      line('M516 246H545M516 258H545M516 270H545M516 282H545');
    const fluid = line('M486 318H726V359H486ZM655 156H689L681 170H663ZM655 228H689L681 214H663Z','moving')+
      line('M496 337q12 -9 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0M712 318V234H690M712 234V156H689','edm-blue');
    const cabinet = line('M793 101H879V307H793ZM803 114H869V173H803Z','steel')+
      line('M809 151h9v-23h12v23h10v-23h12v23h11','edm-blue')+circle(816,193,7,'ruby-ball')+
      circle(852,193,7,'paper')+repeat(6,i=>line(`M809 ${229+10*i}h54`,'fine'));
    const bed = line('M47 307H882V322H47ZM70 322H859V359H70ZM89 359H151V370H89ZM777 359H839V370H777Z','steel')+
      line('M108 340H414M186 327V354M339 327V354','fine');

    function machine() {
      const hotspot = (i,art,x,y,name,d) => `<g data-edm-part="${i}">${art}${line(d,'leader')}${tag(x,y,pad(i+1)+' '+name)}</g>`;
      return bed+hotspot(2,arms,496,38,'上下丝架臂 +X','M496 48V69L489 103')+
        hotspot(5,fluid,607,399,'液箱与同轴喷嘴','M607 378V359')+
        hotspot(0,drum,125,77,'储丝筒 · Z ⊙','M125 86L155 119')+
        hotspot(3,tension,319,214,'张紧轮','M319 221L305 239')+
        hotspot(1,guides,678,38,'导轮与导电块','M678 48V65L656 92')+
        hotspot(4,table,547,163,'滑台夹具','M547 167L522 211')+
        hotspot(6,cabinet+buttons+line('M86 353V376H132V382','leader')+
          tag(141,401,'上丝按钮盒（绿开 / 红停）'),827,76,'高频电源柜','M836 84V101')+line(loop,'edm-route')+
        tag(133,33,'Z 轴 ⟂ X 臂 · 90°','edm-blue-text')+
        tag(75,123,'侧壁双限位')+tag(312,155,'前插摇把')+line('M306 163L237 217','leader')+
        tag(306,43,'后端驱动电机','edm-blue-text');
    }

    function spool() {
      return lock+label(224,53,'Ø0.18 mm 新钼丝盘')+
        line('M77 338H404V359H77ZM113 338L191 211H273L357 338Z','steel')+
        circle(233,203,113,'moving')+circle(233,203,98,'paper')+
        repeat(8,i=>circle(233,203,59+i*5,'edm-turn'))+
        part('edm-reel',repeat(6,i=>`<path transform="rotate(${60*i} 233 203)" d="M233 150v25"/>`))+
        circle(233,203,26,'steel')+line('M221 196L233 189L245 196V210L233 217L221 210Z','grip')+
        line('M234 108H560Q598 108 598 146V192','focus')+
        wheel(560,146,38)+line('M585 175l13 18 13 -18','edm-stop')+
        line('M259 209L413 257H482M233 90V65','leader')+
        label(618,266,'阻尼套控制放丝张力')+tag(236,394,'放丝架 · 锁紧轴端')+
        tag(617,326,'轻拉出丝，松手不散圈','edm-green')+tag(676,121,'出丝 ↓');
    }
    function winding(fault,prewind) {
      // 局部轴向展开。同步移动放丝箭头与裁剪边界，筒每转一圈横移一个图示丝距。
      const lay = !prewind && !fault;
      const turns = coils(194,124,145,prewind ? 3 : 51,10);
      const feed = part('edm-feed',line('M552 75H680Q694 75 694 89V124M685 103L694 113L703 103','edm-blue'));
      const tangled = line('M398 124C411 24 529 225 468 196S427 38 505 146S415 328 466 225S515 97 545 269M388 267L529 124M424 123L510 271','edm-stop');
      return lock+label(340,45,prewind?'Z 轴展开 · 前端留换向余量':'Z 轴展开 · 丝筒旋转与丝杠同步横移')+
        (prewind ? line('M79 89V307M79 104H144m-10 -7l10 7 -10 7M89 97l-10 7 10 7','leader') : '')+
        line('M51 307H833V322H51ZM89 164H822V229H89Z','steel')+screw(110,326,56)+
        part(lay?'edm-carriage':'',
          line('M145 124H731V269H145Z','paper')+
          (lay ? `<clipPath id="edm-laid"><rect class="edm-edge" x="145" y="124" width="551" height="145"/></clipPath>
            <g clip-path="url(#edm-laid)">${turns}</g>` : turns)+
          line('M144 107H172V286H144ZM718 107H746V286H718Z','moving')+
          line('M141 286H750V307H141Z','steel')+circle(158,165,9,'grip')+
          line('M158 165L194 124','focus')+
          (prewind ? line('M211 269L366 286','focus')+line('M168 170L292 200H343','leader')+
            label(488,210,'端盖螺钉压紧丝头') : fault ? tangled : '')+
          part(fault?'':'edm-rotation',line('M798 147A49 49 0 1 1 763 230m0 16v-16h16','edm-blue'))) +
        (lay ? feed : '')+
        (prewind ? label(450,389,'前端插柄预绕 3 圈 · 后端接驱动电机') :
          label(450,389,fault?'叠丝松圈 · 换向时易挤伤卡断钼丝':'✓ 单层紧密 · 无交叉、无松圈',fault?'edm-red':'edm-green'));
    }

    function threading(step) {
      const align = step===4, cut = step===5;
      const jet = part('edm-jet',line('M666 168V216M678 168V216M658 174L651 168M686 174L693 168M658 211L651 217M686 211L693 217','edm-blue'));
      const spark = part('edm-spark',line('M675 181L678 189L686 186L681 193L687 199L678 197L675 205L673 196L665 199L670 192L666 186L673 189Z','solid'));
      const caption = cut ? tag(173,43,'① 空载换向 2–3 周期')+tag(474,43,'② 乳化液包丝','edm-blue-text')+tag(765,43,'③ 合高频起割','edm-red') :
        lock+tag(169,43,align?'张紧轮压紧出丝段':'后上导轮 → 储丝筒')+tag(556,43,'上丝架臂 / 上导轮');
      return arms+(cut ? fluid : '')+table+guides+tension+drum+caption+
        tag(307,210,'张紧轮')+line('M307 217L302 239','leader')+
        (cut ? jet+line('M119 82V109M246 82V109','edm-stop')+
          part('edm-stroke',line('M119 82H135L127 96Z','solid')) : '')+
        `<path d="${loop}" class="edm-route" pathLength="100"/>`+line(loop,cut ? 'edm-wire-flow edm-reverse' : 'edm-wire-flow')+
        (cut ? spark+line('M686 184L752 116H805','leader')+tag(808,101,'放电间隙')+
          tag(223,390,'确认两端不撞限位','edm-green')+tag(608,394,'先冲液，再放电','edm-blue-text') :
        align ? line('M672 116L698 268','edm-tilt')+
          part('edm-loose',line('M180 268Q272 321 362 294','guide'))+
          line('M810 116V268M810 247H831V268M791 268H884','edm-blue')+
          line('M810 116L867 268','edm-tilt')+tag(820,96,'校直对照')+
          tag(817,307,'0.0° 垂直','edm-green')+tag(817,345,'倾斜锥度','edm-red')+
          buttons+label(463,380,'近限位按停 · 拔下摇把 · 对正上下轮槽') :
          tag(829,154,'上导电块')+tag(829,244,'下导电块')+
          line('M762 147H684l10 -6m-10 6 10 6M762 237H684l10 -6m-10 6 10 6','edm-blue')+
          tag(176,337,'储丝筒 → 导丝轮')+tag(571,337,'下丝架臂 / 下导轮')+
          tag(827,204,'↑ 切割区','edm-red')+tag(461,392,'沿虚线看穿丝方向 · 两端均固定在筒上','edm-blue-text'));
    }
    const cues=[
      [0,'断电清机 · 高频 OFF'],[.025,'调整侧壁双限位挡块'],[.075,'装入 Ø0.18 mm 新钼丝盘'],
      [.14,'沿 Z 轴移筒 · 留出换向余量'],[.185,'前端盖螺钉压住丝头'],[.2,'插入 L 型摇把'],
      [.215,'手摇预绕'],[.26,'正在穿：储丝筒 → 后下导轮'],
      [.31,'正在穿：后下导轮 → 下臂'],[.328,'正在穿：下臂 → 前下导轮'],
      [.347,'正在穿：前下导轮 → 下导电块'],[.36,'正在穿：前下导轮 → 工件切缝'],
      [.375,'正在穿：工件切缝 → 上导电块'],[.387,'正在穿：上导电块 → 前上导轮'],
      [.4,'正在穿：前上导轮 → 上臂'],[.423,'正在穿：上臂 → 后上导轮'],
      [.437,'正在穿：后上导轮 → 储丝筒'],[.46,'四轮闭环 · 固定回丝端'],
      [.48,'按床身前左角上丝按钮 · 单层排丝'],[.72,'自动张紧 · 筒柱间张紧轮压丝'],
      [.81,'近限位按停 · ⚠ 开机前必拔摇把'],
      [.86,'空载往复换向 · 高频 OFF'],[.93,'冲乳化液 · 确认水柱包丝'],
      [.952,'高频 ON · 脉冲起割'],[1,'上丝完成 · 高频 ON']
    ];
    function cue({progress,step,fault},t) {
      const text=cues.findLast(([at])=>progress>=at)[1];
      if(step===1 && progress>=.215) return text+' · '+(3*(progress-.215)/.045).toFixed(1)+' / 3 圈';
      if(step===3) return fault?'叠丝松圈 · 停机重排':text+' · '+Math.round(t*100)+'%';
      return text;
    }
    function seek({progress,step,fault},t,reduced) {
      const art=$('.il-art');
      // 2D 图纸按相同进度显出线圈、丝路和液流，保留原有局部动作示意。
      if(step===3 && !fault) {
        art.querySelector('.edm-edge').setAttribute('width',45+506*t);
        art.querySelector('.edm-feed').setAttribute('transform',`translate(${506*(t-1)} 0)`);
      }
      if(step===2) art.querySelector('.edm-route').style.strokeDasharray=(100*t)+' 101';
      const controls=edmDriveState(progress);
      if(step===2 || step>=4) {
        art.querySelector('.edm-pressure').setAttribute('transform',`translate(0 ${7*(1-controls.tight)})`);
        art.querySelector('.edm-crank').style.visibility=controls.pull===1?'hidden':'visible';
      }
      if(step===4) {
        art.querySelector('.edm-loose').style.opacity=1-controls.tight;
        art.querySelector('circle.edm-green').setAttribute('r',controls.motor?13:8);
        art.querySelector('circle.edm-red').setAttribute('r',controls.stop?13:8);
      }
      if(!reduced) {
        for(const animation of art.getAnimations({subtree:true})) {
          animation.pause();
          animation.currentTime=t*[4000,3000,8800,4000,1600,6200][step];
        }
      }
      if(step===5) {
        art.querySelector('.edm-jet').style.visibility=progress>.93?'visible':'hidden';
        art.querySelector('.edm-spark').style.visibility=controls.pulse?'visible':'hidden';
      }
    }
    return {machine,seek,cue,process:(i,fault)=>i===0 ? spool() : i===1 || i===3 ? winding(fault,i===1) : threading(i)};
  }

  function workshopSheet(tool) {
    const tig=tool.id==='tig-welder';
    const rect=(x,y,w,h,c='steel')=>line(`M${x} ${y}h${w}v${h}h-${w}Z`,c);
    const tick=(x,y,n)=>repeat(n,i=>line(`M${x} ${y+i*5}h${i%5?7:14}`,'fine'));
    const drillBits=[
      line('M443 194h24v23l-8 8v7l-4 4-4-4v-7l-8-8Z','steel'),
      rect(449,194,12,39)+line('M449 233l6 3 6-3Z','steel')+repeat(4,i=>line(`M449 ${204+i*9}l12-8`)),
      rect(444,194,22,37)+line('M444 231l11 5 11-5Z','steel')+repeat(4,i=>line(`M444 ${204+i*9}l22-8`)),
      rect(442,194,26,42)+repeat(5,i=>line(`M${445+i*5} 202v34`)),
      rect(449,194,12,20)+line('M435 210h40v6l-20 20-20-20Z','steel')
    ];
    const joint=a=>[455+54*Math.cos(rad(a)),211+27*Math.sin(rad(a))];
    const parts=tig?[
      ['逆变焊机',115,45,153,173,rect(65,156,155,136)+rect(79,169,127,45,'paper')+
        label(120,200,'315','meter')+circle(181,191,12,'moving')+repeat(5,i=>line(`M82 ${225+i*7}h118`))+
        repeat(3,i=>circle(100+40*i,274,8,'grip'))],
      ['气瓶 / 供气',786,45,794,105,line('M766 315V162Q766 138 790 135V118H816V135Q841 138 841 162V315Z','moving')+
        rect(766,193,75,10)+rect(766,280,75,10)+line('M805 132V94H728V134')+
        repeat(2,i=>circle(776+i*49,93,22,'paper')+line(`M${776+i*49} 93l-9-12`))+
        rect(716,119,24,93,'paper')+rect(717,138,22,19,'moving')+tick(740,125,16)+part('float',circle(728,198,6,'ruby-ball'))],
      ['焊枪 / 钨极',304,44,390,139,part('torch',line('M455 238v-28','fine')+line('M446 226l-6-35h30l-6 35Z','solid')+
        rect(437,169,36,23,'grip')+rect(448,134,14,35)+rect(358,169,79,19,'moving')+
        part('shield',line('M446 226l-14 17h46l-14-17Z','moving'))+part('plasma',circle(455,239,7,'dot')+line('M455 233v9','edm-blue')))],
      ['送丝角',601,44,593,202,part('rod',line('M455 238l173-46','edm-blue')+line('M481 239h104M522 220q4 9 3 19','guide'))],
      ['马鞍口 / 夹具',457,390,502,249,rect(275,207,365,66)+line('M401 91H509V211Q455 265 401 211Z','steel')+
        line('M401 211Q455 157 509 211','guide')+line('M455 73V283M263 240H654','guide')+
        rect(253,299,419,15)+repeat(2,i=>rect(338+i*216,272,27,27))+
        part('clamps',repeat(2,i=>rect(342+i*216,202,19,72,'moving')+rect(335+i*216,192,33,10)))+
        part('seam',repeat(40,i=>circle(...joint(seamAngle((i+.5)/40)),5,'moving')))+
        part('tacks',[90,270,0,180].map(a=>circle(...joint(a),6,'edm-green')).join(''))],
      ['地线夹',140,390,289,266,line('M180 275Q188 362 295 268')+part('earth',line('M270 203h43v9h-29v49h29v10h-43Z','moving')+circle(280,244,6,'paper'))],
      ['脚踏控制',764,390,675,325,line('M100 275Q92 347 206 347H633')+line('M624 348h95v-13l-95-17Z','steel')+repeat(6,i=>line(`M${635+i*12} ${321+i*2}v8`))]
    ]:[
      ['带轮箱',254,46,368,91,rect(277,75,259,45,'moving')+rect(300,120,206,33)+
        circle(324,97,16)+circle(455,97,13)+line('M324 81l131 3M324 113l131-3')+repeat(7,i=>line(`M${335+i*9} 127v19`))],
      ['夹头 / 刀具',453,46,455,174,part('quill',rect(438,124,34,35)+line('M427 159h56v20l-13 15h-30l-13-15Z','steel')+
        rect(427,166,56,9,'grip')+part('bit',drillBits[2]))],
      ['进给手柄 / 深度尺',728,47,594,140,rect(507,123,58,24)+tick(515,127,12)+
        part('feed',repeat(3,i=>{const a=rad(120*i+10),x=595+65*Math.cos(a),y=136+65*Math.sin(a);
          return line(`M595 136L${x} ${y}`,'edm-blue')+circle(x,y,11,'grip');})+circle(595,136,16,'steel'))],
      ['升降台 / 立柱',186,396,318,298,rect(294,115,32,233)+rect(253,338,350,19)+rect(278,298,312,16,'moving')+
        rect(286,290,49,35)+line('M286 305h-37v21')+circle(249,327,5,'grip')],
      ['平口钳 / 压板',634,396,549,279,rect(356,282,202,16)+part('clamps',rect(361,250,22,33)+rect(527,250,22,33)+
        rect(342,274,33,8,'moving')+rect(536,274,33,8,'moving'))+
        part('tab',rect(383,260,144,18)+part('hole',line('M455 260v1','paper')))+part('punch',line('M455 240v20','edm-blue'))],
      ['急停 / 启停',120,160,254,154,rect(231,116,52,80)+circle(257,140,15,'ruby-ball')+circle(246,177,8,'edm-green')+circle(268,177,8,'ruby-ball')],
      ['防护罩',757,230,503,228,line('M405 150V246H505V150','edm-blue')+line('M409 155V242H501V155','fine')]
    ];
    const order=tig?[0,1,4,5,6,2,3]:[3,0,4,5,1,2,6];
    function sheet(process) {
      return order.map(i=>{
        const [title,x,y,u,v,body]=parts[i];
        const dy=y>350?-26:10;
        return process?body:`<g data-edm-part="${i}">${body}${line(`M${x} ${y+dy}L${u} ${v}`,'leader')}${label(x,y,pad(i+1)+' '+title,'small')}</g>`;
      }).join('')+(process?label(460,42,tig?'4130 · 马鞍口展开示意':'Z4116 · 主轴剖视示意','small')+
        label(460,407,'','readout'):'');
    }
    function seek(s) {
      write('readout',s.cue);
      node('readout').setAttribute('class','readout '+(s.fault || s.cue.includes('⚠')?'edm-red':'edm-blue-text'));
      move('clamps',0,-16*(1-s.clamp));
      if(tig) {
        const [x,y]=joint(s.angle);
        move('float',0,-50*s.gas);move('earth',-30*(1-s.ground));
        node('torch').setAttribute('transform',`translate(${x-455} ${y-238-3*s.lift}) rotate(-15 455 238)`);
        move('rod',x-455+10*(1-s.dip),y-238-3*(1-s.dip));
        show('rod',s.step>=4);show('shield',s.gas>0);show('plasma',s.arc);
        for(const [name,n] of [['seam',s.beads],['tacks',s.tacks]]) {
          [...node(name).children].forEach((e,i)=>{
            e.style.opacity=Number(i<n);
            if(name==='seam') e.setAttribute('class',s.fault?'grip':'moving');
          });
        }
      } else {
        move('quill',0,3*s.feed);
        show('bit',s.step>=2 || s.fault);
        node('feed').setAttribute('transform',`rotate(${5*s.feed} 595 136)`);
        if(node('bit').dataset.bit!==String(s.bit)) {
          node('bit').innerHTML=drillBits[s.bit];
          node('bit').dataset.bit=s.bit;
        }
        show('punch',s.punch>0);move('punch',0,-14*(1-s.punch));
        show('clamps',!s.fault);
        node('tab').setAttribute('transform',`translate(${170*s.fly} ${-47*s.fly}) rotate(${s.fault?s.spin:0} 455 269)`);
        node('tab path').setAttribute('class',s.fault?'ruby-ball':'steel');
        const depth=3*(s.fault?6:Math.max(s.spot,s.pilotDepth)),r=s.reamDepth?13:s.drillDepth||s.fault?11:s.pilotDepth?6:3;
        node('hole path').setAttribute('d',`M${455-r-4*s.bevel} 260l${4*s.bevel} ${4*s.bevel}V${260+depth}h${2*r}V${260+4*s.bevel}l${4*s.bevel} ${-4*s.bevel}`);
        show('hole',depth>0);
      }
    }
    return {machine:()=>sheet(false),process:()=>sheet(true),seek,cue:s=>s.cue,motion:s=>workshopMotion(s,tig)};
  }

  function machineSheet(tool) {
    const mill=tool.id==='cnc-mill';
    const rect=(x,y,w,h,c='steel')=>line(`M${x} ${y}h${w}v${h}h-${w}Z`,c);
    const hand=(x,y)=>circle(x,y,21,'paper')+circle(x,y,17)+circle(x,y,5,'grip')+
      repeat(3,i=>line(`M${x} ${y}l${16*Math.cos(rad(i*120))} ${16*Math.sin(rad(i*120))}`));
    const parts=mill?[
      ['床身 / X-Y 滑台',152,381,285,322,rect(190,306,522,40)+rect(340,67,215,238)+
        repeat(14,i=>rect(355,77+i*15,183,8,'grip'))+part('xy',rect(272,284,352,25,'moving')+
        repeat(8,i=>line(`M${290+i*44} 284v10h-6v6h18v-6h-6v-10`)))],
      ['虎钳与毛坯',435,381,431,269,part('vice',rect(324,263,250,20)+rect(349,228,28,35)+
        part('slide',rect(521,228,28,35))+part('blank',rect(377,212,144,51,'moving')+
        repeat(7,i=>line(`M${379+19*i} 259l18 -18`,'fine'))))],
      ['主轴 / BT40',447,36,449,90,part('head',rect(372,94,154,29,'paper')+rect(380,99,138,13,'moving')+
        line('M404 123h90l-10 15h-70Z','steel')+part('holder',line('M421 138h56v12h-6l-7 15h-30l-7-15h-6Z','steel')+
        part('probe',rect(437,165,24,20)+part('tip',rect(437,185,24,22,'moving')))+
        part('flute',rect(437,165,24,42)+repeat(3,i=>line(`M437 ${181+i*12}l24 -15`,'edm-blue')))))],
      ['圆盘刀库',127,36,230,101,circle(240,139,70,'steel')+circle(240,139,33,'paper')+
        repeat(12,i=>circle(240+51*Math.cos(rad(i*30)),139+51*Math.sin(rad(i*30)),9,'moving'))+
        line('M240 139L331 179','reference')+circle(331,179,10,'paper')],
      ['喷嘴 / 排屑槽',710,381,646,318,part('nozzle',line('M513 113l26 20 -36 43 -13 -8 27 -35 -11 -9Z','moving')+
        part('cool',line('M495 171L462 206M500 174L469 210','edm-blue')))+repeat(7,i=>line(`M${604+i*13} 315l-10 20`))],
      ['面板与手轮',790,111,742,154,rect(676,133,115,143)+rect(689,146,89,43,'moving')+
        repeat(10,i=>rect(692+i%5*17,197+13*Math.floor(i/5),12,8,'paper'))+hand(752,246)+circle(704,244,11,'ruby-ball')],
      ['防护门锁',708,36,630,86,line('M164 306V60H644V306M177 306V72H632V306')+rect(615,82,26,41,'moving')]
    ]:[
      ['主轴箱',106,40,166,142,rect(79,128,172,158)+rect(92,143,145,36,'moving')+
        repeat(9,i=>line(`M${104+i*15} 149v24`))+hand(127,220)+hand(194,220)],
      ['三爪卡盘',305,40,285,140,rect(251,147,58,108)+part('jaws',part('jawTop',rect(293,154,35,16,'grip'))+part('jawBottom',rect(293,232,35,16,'grip')))+
        part('key',line('M275 147V99H243V90H315V99H283V147Z','steel'))+
        part('shaft',rect(317,169,226,64,'moving'))],
      ['刀架与外圆刀',505,40,546,223,part('tool',line('M544 201l23 7 18 52h-24Z','moving')+
        line('M544 201l17 6 -12 12Z','solid')+rect(545,248,81,27)+rect(556,238,59,10,'grip'))],
      ['拖板与刻度盘',482,387,565,307,part('saddle',rect(522,276,120,42,'moving')+hand(558,301)+circle(613,299,14,'paper'))],
      ['尾座与顶尖',757,40,735,159,part('tail',rect(695,151,103,129)+rect(653,187,42,28)+line('M653 187l-31 14 31 14Z','steel')+
        rect(798,197,48,8)+hand(847,201))],
      ['床身与丝杠',752,387,719,322,rect(73,283,760,50)+rect(96,333,122,16)+rect(686,333,123,16)+
        rect(86,299,733,14,'paper')+repeat(50,i=>line(`M${90+14*i} 313l9 -14`,'fine'))],
      ['急停与脚刹',164,387,128,267,rect(89,248,141,31)+circle(110,263,10,'ruby-ball')+circle(141,263,9,'edm-green')+rect(272,337,161,11,'grip')]
    ];
    const order=mill?[0,6,3,5,1,4,2]:[5,0,1,4,6,3,2];
    function sheet(process) {
      return order.map(i=>{
        const [name,x,y,u,v,items]=parts[i];
        return process?items:`<g data-edm-part="${i}">${items}${line(`M${x} ${y+(y<200?8:-22)}L${u} ${v}`,'leader')}${label(x,y,pad(i+1)+' '+name,'small')}</g>`;
      }).join('')+(mill?line('M449 50V294','guide'):line('M216 201H853','guide'));
    }
    function process() {
      return sheet(true)+(mill?
        part('zero',line('M424 212H474M449 187V237','tolerance')+circle(449,212,10,'edm-green'))+
        part('block',rect(423,194,52,18,'moving'))+line('M105 286V223m-7 9 7-9 7 9M105 286h57l-9-7m9 7-9 7','edm-blue')+
        label(105,208,'Z','small')+label(175,290,'X','small'):
        part('throw',line('M280 100Q428 2 612 130l-24 -2m24 2-8 -23','edm-tilt'))+
        line('M547 169V111H629m-10 -7 10 7-10 7','edm-blue')+label(664,118,'+Z','small'))+
        label(mill?174:460,38,tool.short+' · '+(mill?'主轴正视':'刀路展开示意'),'small')+label(460,393,'','readout');
    }
    function seek(s) {
      const {x,y,step,fault,z}=s;
      write('readout',s.cue);
      node('readout').setAttribute('class','readout '+(fault?'edm-red':'edm-blue-text'));
      if(mill) {
        move('xy',6*x); move('vice',6*x); move('slide',24*(1-s.clamp)); move('blank',0,-18*(1-s.clamp));
        const dy=5-6*(y-34);
        move('head',0,dy); move('nozzle',0,dy); move('holder',0,6*s.lift);
        show('holder',step>0); show('probe',s.probe); show('flute',!s.probe);
        move('tip',6*s.offset,fault?-12:0);
        node('tip path').setAttribute('class',fault?'ruby-ball':'moving');
        show('zero',s.origin); move('zero',6*x); show('block',s.block); show('cool',s.cut>0);
      } else {
        move('jawTop',0,-4*s.jaw); move('jawBottom',0,4*s.jaw);
        move('tail',-38*s.high); move('saddle',5*(x-16));
        move('tool',5*(x-16),3.75*z+4*s.height);
        show('key',step===0 && (fault || s.out<1)); show('throw',fault);
        node('key').setAttribute('transform',fault?`translate(${327*s.flight} ${95*s.flight*s.flight-90*s.flight}) rotate(60 280 117)`:`translate(0 ${-42*s.out})`);
        node('key path').setAttribute('class',fault?'ruby-ball':'steel');
        const a=543-5*Math.max(8*s.test,25*s.rough),b=543-125*s.rough,c=543-125*s.fine;
        node('shaft path').setAttribute('d',`M317 169H${a}v2H${b}v5H${c}v5H${543-4*s.bevel}L543 ${181+4*s.bevel}V${221-4*s.bevel}L${543-4*s.bevel} 221H${c}v5H${b}v5H${a}v2H317Z`);
      }
    }
    return {machine:()=>sheet(false),process,seek,cue:s=>s.cue,motion:s=>machineMotion(s,mill)};
  }

  return {'drill-press':workshopSheet,'tig-welder':workshopSheet,'cnc-mill':machineSheet,lathe:machineSheet,
    caliper,micrometer,'dial-indicator':indicator,'bore-gauge':bore,
    'height-gauge':height,'go-nogo':limits,cmm,'wire-edm':wireEdm};
})();

const machine2DRegistry = {};
const machine2DKit = (() => {
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const line = (d,c='') => `<path d="${d}" class="${c}"/>`;
  const rect = (x,y,w,h,c='steel') => line(`M${x} ${y}h${w}v${h}h-${w}Z`,c);
  const circle = (x,y,r,c='') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
  const label = (x,y,value,c='') => `<text x="${x}" y="${y}" class="${c}">${value}</text>`;
  const part = (name,html) => `<g class="${name}">${html}</g>`;
  const node = name => $('.instrument-sheet .'+name);
  const move = (name,x,y=0) => { const n=node(name); if(n) n.style.transform=`translate(${x}px,${y}px)`; };
  const write = (name,value) => { const n=node(name); if(n) n.textContent=value; };
  const spin = (name,angle) => { const n=node(name); if(n) n.style.transform=`rotate(${angle}deg)`; };
  const show = (name,on) => { const n=node(name); if(n) n.style.opacity=on?1:0; };
  const rad = angle => angle*Math.PI/180;
  const hand = (x,y,r=18) => circle(x,y,r,'paper')+circle(x,y,r-4)+circle(x,y,4,'grip')+
    repeat(3,i=>line(`M${x} ${y}l${(r-4)*Math.cos(rad(i*120))} ${(r-4)*Math.sin(rad(i*120))}`));
  const partsSheet = (parts,processMode,title='',extra='') => {
    const geom = parts.map((p,i)=>part('',p[5]).replace('<g class="">',`<g data-edm-part="${i}">`)).join('');
    if (processMode) return geom + (title ? label(460,34,title,'small') : '') + extra + label(460,418,'','readout');
    const ann = parts.map(([text,tx,ty,ax,ay],i)=>
      line(`M${ax} ${ay}L${tx} ${ty}`,'leader')+label(tx,ty-6,`${pad(i+1)} ${text}`,'small')).join('');
    return geom + ann;
  };
  return {repeat,line,rect,circle,label,part,node,move,write,spin,show,rad,hand,partsSheet};
})();

function gaugeAdvice(index) {
  const [,width,id,resolution,name,risk] = gaugeCases[index];
  return `<div><small>总公差 ÷ 10</small><strong>${width} ÷ 10 = ${+(width/10).toFixed(4)} mm</strong></div>
    <div><small>推荐 · 分辨力 ${resolution} mm</small><a href="#instruments/${id}">${name} · 看原理 →</a></div>
    <div><small>高风险选法</small><p>${risk}</p></div>`;
}

function renderInstrumentsPage(activeId) {
  const t = instruments.find(item=>item.id===activeId) || instruments[0];
  const machine = t.kind==='machine';
  const plateLabels = t.plateLabels || ['分度 / 分辨力','示值误差 MPE','总公差初筛','测力要求'];
  const sopLabels = t.sopLabels || ['清擦对零','夹持测力','读数判定','保养归位'];
  const tabs=(title,isMachine)=>`<div><b>${title}</b>${instruments.map((item,i)=>(item.kind==='machine')===isMachine ?
    `<a href="#instruments/${item.id}" ${item===t ? 'aria-current="page"' : ''}><small>${pad(i+1)}</small>${item.short}</a>` : '').join('')}</div>`;
  const [name,min,max,step,start] = t.range || [];
  const guide = machiningGuides.find(g=>g.id===t.guide);
  return `<div class="wrap page-wrap instrument-lab" data-tool="${t.id}" data-kind="${t.kind || 'gauge'}">
    <div class="il-heading"><a href="#machining">← 机加工艺</a>
      <h1>测量仪器与量具动画实验室</h1><button data-jump="gauge-picker">10:1 量具选型 ↓</button></div>
    <div class="il-tabs">${tabs('精密量具 · 7',false)}${tabs('车间加工设备',true)}</div>
    <div class="il-work">
      <section class="il-board">
        <div class="il-head"><h2>${t.name}</h2>
          <div class="il-view-switch il-switch">
            <button data-il-view="3d" aria-pressed="true">3D 实体模型</button>
            <button data-il-view="2d" aria-pressed="false">2D 精密图纸</button>
          </div>
          <button class="il-zoom" aria-pressed="false" hidden>放大图纸 ＋</button>
        </div>
        ${machine ? `<div class="il-switch edm-view-switch"><button data-edm-view="machine" aria-pressed="true">01 整机结构解剖</button><button data-edm-view="process" aria-pressed="false">02 全程操作动画</button></div>` : ''}
        <div class="il-stage-3d">
          <div class="cad3d-viewport"></div>
          <div class="cad3d-bar">
            <button data-cad-view="iso" aria-pressed="true">等轴测 3D</button>
            <button data-cad-view="front" aria-pressed="false">正视</button>
            <button data-cad-view="top" aria-pressed="false">俯视</button>
            <button data-explode aria-pressed="false">爆炸拆解</button>
            <button data-xray aria-pressed="false">透视解剖</button>
            <button data-zoom="0.8" aria-label="放大模型">＋</button>
            <button data-zoom="1.25" aria-label="缩小模型">－</button>
            <span>拖拽 360° 旋转 · 滚轮缩放</span>
          </div>
        </div>
        <div class="il-scroll" hidden tabindex="0" aria-label="仪器原理图，放大后可横向滚动">
          <svg class="instrument-sheet" role="img" viewBox="0 0 920 ${machine && t.id!=='wire-edm'?440:420}" aria-labelledby="il-title il-desc">
            <title id="il-title">${t.name} · ${t.task}</title><desc id="il-desc">${t.notes[1]}</desc><g class="il-art"></g>
          </svg>
        </div>
        <div class="il-control">
          ${machine ? machineControls(t) : ''}
          ${t.modes ? `<div class="il-switch">${t.modes.map((m,i)=>`<button data-mode="${i}" aria-pressed="${i===0}">${m}</button>`).join('')}</div>` : ''}
          ${t.range ? `<label class="il-range">${name}<input type="range" min="${min}" max="${max}" step="${step}" value="${start}" aria-label="${name}"><b></b></label>` : ''}
          ${t.id==='micrometer' ? '<button class="il-force" aria-pressed="false">模拟过力 · 薄壁件压缩 0.02 mm</button>' : ''}
          ${lessonControls(t)}
        </div>
      </section>
      <aside class="il-plate"><small>${t.task}</small>
        <output aria-live="polite"><strong></strong><span></span></output>
        <h3>技术铭牌 <small>${machine ? '教学示例 · 以本机为准' : '教学示例 · 20 °C'}</small></h3>
        <dl>${t.plate.map((val,i)=>`<div><dt>${plateLabels[i]}</dt><dd>${val}</dd></div>`).join('')}</dl>
        <a href="#machining/${t.guide}">${guide.title} →</a>
      </aside>
    </div>
    <div class="ex-cards">${t.notes.map((text,i)=>`<div><b>${['操作红线','工程逻辑','大白话'][i]}</b><p>${text}</p></div>`).join('')}</div>
    <section class="il-sop"><h2>车间操作 · SOP</h2><ol>${t.sop.map((s,i)=>`<li><b>${pad(i+1)}　${sopLabels[i]}</b>${s}</li>`).join('')}</ol></section>
    ${t.prepGuide ? `<p><a href="#machining/${t.prepGuide}">${machiningGuides.find(g=>g.id===t.prepGuide).title} →</a></p>` : ''}
    ${machine ? machineVideo(t) : ''}
    <section id="gauge-picker"><h2>10:1 量具选型决策器</h2>
      <p>分辨力 ≤ 总公差 / 10。双边公差先取上下限之差，跳动用允许峰谷差，位置度用公差带直径。</p>
      <div class="il-switch">${gaugeCases.map(([title],i)=>`<button data-case="${i}" aria-pressed="${i===0}">${title}</button>`).join('')}</div>
      <div class="il-advice" aria-live="polite">${gaugeAdvice(0)}</div>
    </section>
    <p class="il-note">本实验室按 ISO 13385、ISO 3611、ISO 286 等 ISO / GB 概念教学。分度、分辨力、最大允许误差（MPE）、测力及 20 °C 参考温度均为教学参考，图中位移可放大。10:1 仅作初筛，正式验收须依据图纸、量具校准证书及最新适用国标或国际标准，评估测量不确定度。</p>
  </div>`;
}

function machineVideo({video:v,basis,revision}) {
  return `<section class="edm-video-card">
    <div><h2>${v.title}</h2><small>UP主：${v.uploader} · ${v.durationText} · ${v.bv} · 发布 ${v.pubDate}</small></div>
    <a href="${v.url}" target="_blank" rel="noopener">前往 B 站观看原视频 ↗</a>
    <p>本页流程拆解依据视频主题《${v.title}》及${basis}整理，不虚构原视频未核实的逐字口播或时间码；实际操作请结合原视频与本机说明书。${revision || ''}</p>
  </section>`;
}

// 车型关联、错因与复看落点。参数均为教学假设。
const labCases={
  'press-brake':['支架卸载后孔位对不上，哪个变化要复查？','孔边靠近折线，局部拉伸使孔变长','两翼各回弹 2°，孔形不变',.54],
  'surface-grinder':['垫片初次接触就移位，厚度还能保证吗？','不能。磁路未可靠闭合，停机核查吸附和限位','能。增加进给即可压住垫片',.42],
  'band-saw':['车架薄壁管锯口崩边，先核对什么？','齿距与壁厚。跨壁冲击会损伤锯齿','挡尺刻度。定长即可消除崩齿',.1],
  lathe:['轴套毛坯已夹紧，启动前还看哪里？','卡盘孔。遗留扳手会随卡盘甩出','只看刀尖是否对准中心',.135],
  'cnc-mill':['支座两侧孔距偏移，寻边时如何判断基准？','看测头轻触后的甩偏，并计入测头半径','把停转硬碰的位置当作主轴中心',.405],
  'drill-press':['定位片钻穿时为何可能随钻头转动？','钻刃咬住薄板，夹具未能抵抗扭矩','钻尖只施加轴向力，薄板不会转',.295],
  'tig-welder':['车架管接头发黑且有气孔，先查什么？','保护气覆盖。空气进入熔池会削弱接头','只检查鱼鳞纹间距',.435],
  'wire-edm':['精密轮廓加工前发现叠丝，为什么应停机复核？','换向时相邻丝圈挤压，可能断丝损伤轮廓','丝圈越密，轮廓越稳定',.6],
  caliper:['轴套外径初检偏大，量爪处应检查什么？','接触面有异物，清洁并复核零位','主尺读数无需叠加游标',.85,'异物撑开量爪，示值偏大 0.40 mm。清洁后重新对零。'],
  micrometer:['薄壁轴套读数变小，哪里引入误差？','测微螺杆过力压缩薄壁，应按规定测力复测','继续加力直到读数最小',.85,'过力使薄壁变形，读数偏小。按规定测力复核。'],
  'dial-indicator':['制动盘转一圈，如何判断端面跳动？','测头法向接触，比较整圈最大与最小示值','只看转到最后一刻的指针',.5,'盘面摆差增大，指针摆幅超出示例限值。检查安装基面后复测。'],
  'bore-gauge':['轴承孔读数随摆角变大，取哪一处？','取摆动中斜跨长度最小的拐点','取倾斜最大时的示值',.8,'测杆偏斜使跨距偏大，容易误判配合。摆回最小值。'],
  'height-gauge':['支座销轴中心高偏大，应先排查哪里？','平台夹屑垫高夹具，清洁并重新归零','把销顶读数直接当作中心高',.85,'夹屑垫高 V 型块，中心高偏大。清洁基准并复测。'],
  'go-nogo':['轴套孔的止端也能进入，说明什么？','孔可能偏大，隔离并复核配合','两端都通，说明孔合格',.9,'止端也能进入，孔可能偏大，装配后可能松旷。隔离复核。'],
  cmm:['悬架安装孔仅测一侧，能可靠拟合孔心吗？','不能。采点集中，孔心估计容易偏移','能。接触一次即可确定圆心',.9,'测球只接触单侧，不能可靠拟合孔心。沿圆周分散采点。']
};

const gaugeParts={
  caliper:['主尺与固定爪','游标与活动爪','深度杆','被测轴套与接触面'],
  micrometer:['弓架与固定测砧','测微螺杆','微分筒','薄壁轴套'],
  'dial-indicator':['表座','制动盘','测头','刻度盘与指针'],
  'bore-gauge':['轴承孔','测杆','测量桥','刻度盘与指针'],
  'height-gauge':['平台','立柱','滑座与划针','V 型块与芯轴'],
  'go-nogo':['通端','止端','被测孔'],
  cmm:['平台','桥架','横向滑车','测杆与红宝石测球','被测座与公差带']
};

function lessonControls(t) {
  const [question,good,bad]=labCases[t.id];
  const button=(id,text)=>`<button data-lesson="${id}">${text}</button>`;
  const answers=[button('good',good),button('bad',bad)];
  if(instruments.indexOf(t)%2) answers.reverse();
  return `<div class="lab-lesson">
    ${t.kind?'':`<input class="lesson-range" type="range" min="0" max="100" step=".5" value="0" aria-label="测量演示进度">
      <div class="il-switch">${button('prev','上一步')}${button('play','播放演示')}${button('next','下一步')}
      ${button('slow','1×')}${button('normal','正常')}${button('fault','错误对照')}</div>`}
    <div class="il-switch">${button('key','关键动作')}${button('focus','教学特写')}${button('reset','复位')}</div>
    <p class="lesson-part" role="status"></p><p class="lesson-note"></p>
    <div class="lab-quiz" hidden><b>车队判断 · ${question}</b><div class="il-switch edm-quality-grid">${answers.join('')}</div><p role="status"></p></div>
    <small>教学简化 · 运动慢放，尺寸与误差可能放大，实车以图纸和设备规程为准。</small>
  </div>`;
}

function gaugePose(id,v,mode,pressure,p,fault) {
  const s={v,mode,pressure,fault,demo:p};
  const t=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
  switch(id){
    case 'caliper': s.ticks=Math.round(v*50); break;
    case 'micrometer': s.ticks=Math.round(v*100)-(pressure?2:0); break;
    case 'dial-indicator':
      s.span=mode?14:3;
      s.delta=Math.round(s.span*(1-Math.cos(v*Math.PI/180))/2);
      break;
    case 'bore-gauge':
      s.scale=1/Math.cos(v*Math.PI/180);
      s.ticks=Math.round(4201*s.scale);
      break;
    case 'height-gauge':
      s.dirt=fault?1:0;
      s.h=p==null?[0,39,30.67][mode]:39*t(.08,.4)-(8.33-s.dirt)*t(.55,.8);
      s.loaded=p==null?mode>0:p>=.42;
      break;
    case 'go-nogo':
      s.pass=[mode!==1,mode===2];
      s.insert=s.pass.map((ok,i)=>ok?(p==null?1:t(.12+i*.4,.46+i*.4)):0);
      break;
    case 'cmm': {
      // 先退至孔心，抬针，再横移。俯视图与模型共用取点相位。
      const u=p??[.18,.52,.9][mode];
      const t=(a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)));
      const a=(fault ? .08 : 1)*Math.PI*2*t(.74,.96);
      const b=Math.PI*2*t(.42,.54);
      const x=-15+10*t(.25,.32)+20*t(.61,.68);
      const z=5-t(.25,.32)+9*t(.61,.68);
      const r=7*(t(.39,.42)-t(.54,.57))+1.8*t(.71,.74);
      const theta=u<.6?b:a;
      s.probe=[x+r*Math.cos(theta),17-5.6*(t(.04,.12)-t(.2,.25))-9*(t(.32,.39)-t(.57,.61))-9.5*t(.68,.71),z+r*Math.sin(theta)];
      s.plan=[137+94*t(.25,.32)+211*t(.61,.68)+r*(u<.6?92/7:34/1.8)*Math.cos(theta),
        310-89*t(.25,.32)+72*t(.61,.68)+r*(u<.6?92/7:34/1.8)*Math.sin(theta)];
      break;
    }
  }
  return s;
}

function machineControls(tool) {
  const choices = (key,items) => items.map(([name],i)=>
    `<button data-edm-${key}="${i}" aria-pressed="${!i}">${pad(i+1)} ${name}</button>`).join('');
  return `<div class="il-switch edm-parts">${choices('part',tool.parts)}</div>
    <div class="edm-process" hidden>
      <div class="edm-timeline">
        <div class="il-switch edm-transport">
          <button data-edm-nav="auto" aria-pressed="false">播放全程</button>
          <button data-edm-speed aria-label="切换 1× / 0.5× 慢放" aria-pressed="false">1×</button>
          <button data-edm-follow aria-pressed="true">跟随镜头</button>
        </div>
        <span class="edm-status"></span>
        <input type="range" class="edm-scrubber" min="0" max="100" step="0.5" value="0" aria-label="全程操作进度">
      </div>
      <div class="il-switch edm-steps">${choices('step',tool.steps)}</div>
      <div class="il-switch edm-quality" hidden>
        <button data-edm-fault="0" aria-pressed="true">${tool.fault[1]}</button>
        <button data-edm-fault="1" aria-pressed="false">${tool.fault[2]}</button>
      </div>
      <div class="il-switch edm-nav">
        <button data-edm-nav="prev">上一步</button><button data-edm-nav="next">下一步</button>
      </div>
    </div>`;
}

function mountMachineLab(lab,tool,drawing,signal,reduced,syncModel) {
  const art=$('.il-art'), auto=$('[data-edm-nav="auto"]'), slider=$('.edm-scrubber');
  const speed=$('[data-edm-speed]'), follow=$('[data-edm-follow]'), status=$('.edm-status');
  const selected=key=>+lab.querySelector(`button[data-edm-${key}][aria-pressed=true]`).getAttribute('data-edm-'+key);
  const pressed=b=>b.getAttribute('aria-pressed')==='true';
  const {breaks,previews}=tool, faultStep=tool.fault[0];
  const cameras=tool.cameras.map(([a,b,d],i)=>{
    const detail=['lathe','cnc-mill','drill-press','tig-welder'].includes(tool.id)&&i>=2;
    return [a,b,detail?(innerWidth<600 ? .52:.45):d];
  });
  const overview=[...tool.cameras[0].slice(0,2),1];
  let process=pressed($('[data-edm-view=process]')), part=selected('part'), fault=selected('fault');
  let progress=+slider.value/100, step, frame=0, last, previous='', live=slider.dataset.live==='true';
  function press(key,value) {
    const attr='data-edm-'+key;
    for(const el of lab.querySelectorAll('['+attr+']')) el.setAttribute('aria-pressed',el.getAttribute(attr)===String(value));
  }
  function draw() {
    step=breaks.findLastIndex(n=>progress>=n);
    const compare=step===faultStep || tool.id==='press-brake' && step>=2 ||
      tool.id==='band-saw' && (step===3 || step===4);
    if(!compare || !process) fault=0;
    const state={process,part,step,fault,progress,playing:!!frame,live:live&&!reduced};
    if(process) {
      drawing.motion?.(state);
      if(progress>=1)$('.lab-quiz').hidden=false;
    }
    const key=process?'step'+step+fault:'part'+part;
    if(key!==previous) {
      previous=key;
      $('.edm-parts').hidden=process;
      $('.edm-process').hidden=!process;
      $('.edm-quality').hidden=!compare;
      press('view',process?'process':'machine');
      if(process) {
        art.innerHTML=drawing.process(step,fault);
        press('step',step);
        press('fault',fault);
        $('[data-edm-nav="prev"]').disabled=step===0;
        $('[data-edm-nav="next"]').disabled=step===tool.steps.length-1;
      } else {
        if(!art.querySelector('[data-edm-part]')) art.innerHTML=drawing.machine();
        press('part',part);
      }
      const index=process?step:part;
      const [name,detail,check,hint]=(process?tool.steps:tool.parts)[index];
      $('.lesson-note').textContent=process?'车队观察 · '+labCases[tool.id][0]:'';
      const note=fault?tool.fault[3]:check;
      $('.il-plate strong').textContent=pad(index+1)+' '+name;
      $('.il-plate output span').innerHTML=`${detail}<b class="${fault || check.includes('⚠') || note.includes('急救') ? 'edm-red' : ''}">${note}</b>${hint || ''}`;
      $('#il-desc').textContent=[name,detail,note,hint].join(' ');
    }
    if(process) {
      const percent=Math.floor(progress*200+1e-7)/2;
      slider.value=percent;
      slider.dataset.live=live;
      const t=(progress-breaks[step])/((breaks[step+1]??1)-breaks[step]);
      const cue=drawing.cue(state,t);
      const text=percent+'% · '+cue;
      if(status.textContent!==text) {
        status.textContent=text;
        status.classList.toggle('edm-warning',!!fault || cue.includes('⚠'));
        slider.setAttribute('aria-valuetext',text);
      }
      drawing.seek(state,t,reduced);
    }
    syncModel(state,
      process && pressed(follow)?(progress>=.99?overview:cameras[step]):null);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame=0;
    auto.textContent='播放全程';
    auto.setAttribute('aria-pressed','false');
  }
  function tick(now) {
    progress=Math.min(1,progress+Math.max(0,now-last)/(pressed(speed)?80000:40000));
    last=now;
    if(progress===1) stop();
    else frame=requestAnimationFrame(tick);
    draw();
  }
  auto.disabled=reduced;
  auto.title=reduced?'减弱动态已开启，请拖动时间轴':'从当前位置播放至结束';
  slider.addEventListener('input',()=>{
    stop();
    live=false;
    progress=+slider.value/100;
    draw();
  },{signal});
  lab.addEventListener('click',e=>{
    const target=e.target.closest('[data-edm-view],[data-edm-part],[data-edm-step],[data-edm-fault],[data-edm-nav],[data-edm-speed],[data-edm-follow]');
    if(!target) return;
    const {edmView,edmPart,edmStep,edmFault,edmNav}=target.dataset;
    if(target===speed || target===follow) {
      target.setAttribute('aria-pressed',!pressed(target));
      if(target===speed) speed.textContent=pressed(speed)?'0.5× 慢放':'1×';
      draw();
      return;
    }
    if(edmNav==='auto') {
      if(frame || reduced) stop();
      else {
        if(progress>=1) progress=0;
        if(tool.id!=='drill-press' && tool.id!=='tig-welder' && !machine3DRegistry[tool.id]) fault=0;
        live=false;
        last=performance.now();
        frame=requestAnimationFrame(tick);
        auto.setAttribute('aria-pressed','true');
        auto.textContent='暂停播放';
      }
    } else {
      stop();
      if(edmView) process=edmView==='process';
      if(edmPart!==undefined) part=+edmPart;
      if(edmStep!==undefined || edmNav) {
        const index=edmNav?step+(edmNav==='next'?1:-1):+edmStep;
        progress=previews[index];
        live=index===5;
      }
      if(edmFault!==undefined) fault=+edmFault;
    }
    draw();
  },{signal});
  signal.addEventListener('abort',stop,{once:true});
  draw();
}

function mountInstrumentsLab(signal, reduced) {
  const lab = $('.instrument-lab');
  const tool = instruments.find(t=>t.id===lab.dataset.tool);
  const drawing = (machine2DRegistry[tool.id] || instrumentDrawings[tool.id])(tool);
  const input = $('.il-range input'), force = $('.il-force');
  const stage=$('.il-stage-3d'), bar=$('.cad3d-bar'), explode=$('[data-explode]'), xray=$('[data-xray]');
  let viewer, state, chosen;
  const meterZoom={'bore-gauge':.89,'dial-indicator':.73};
  const wide=[-24,18,1],close=[-9,9,Math.max(meterZoom[tool.id]||0,innerWidth<600 ? .73:.57)];
  function syncModel(next,camera) {
    if(camera!==state?.camera && viewer?.setCamera) {
      viewer.setCamera(...(camera||[]));
      if(camera) markView(null);
    }
    next.camera=camera;
    state=next;
    viewer?.update(state);
  }
  function markView(view) {
    for(const b of bar.querySelectorAll('[data-cad-view]')) b.setAttribute('aria-pressed',b.dataset.cadView===view);
  }
  function releaseCamera() {
    markView(null);
    followGauge=false;
    if(tool.kind==='machine') {
      $('[data-edm-follow]').setAttribute('aria-pressed','false');
      state.camera=null;
    }
  }
  function switchView(is3D) {
    for(const b of lab.querySelectorAll('[data-il-view]')) b.setAttribute('aria-pressed',(b.dataset.ilView==='3d')===is3D);
    if(!is3D || !viewer) xray.setAttribute('aria-pressed','false');
    stage.hidden=!is3D;
    $('.il-scroll').hidden=$('.il-zoom').hidden=is3D;
    if(!is3D) {
      viewer?.destroy();
      viewer=null;
    } else if(!viewer) {
      viewer=createCad3DViewer($('.cad3d-viewport'),{
        onPart:i=>{
          if(tool.kind==='machine') lab.querySelector(`button[data-edm-part="${i}"]`)?.click();
          else {
            chosen=i;
            $('.lesson-part').textContent='选中 · '+(gaugeParts[tool.id][i]||'表盘指针');
            update();
          }
        },
        model:buildInstrument3D(tool.id),name:tool.name,onOrbit:releaseCamera,onLoss:()=>bar.hidden=true
      });
      bar.hidden=!!viewer.unavailable;
      markView('iso');
      explode.setAttribute('aria-pressed','false');
      viewer.update(state);
      if(state.camera) viewer.setCamera?.(...state.camera);
    }
  }
  let mode = Number($('[data-mode][aria-pressed="true"]')?.dataset.mode || 0);
  const play = (selector,frames,duration) => {
    const target = lab.querySelector(selector);
    target.getAnimations().forEach(a=>a.cancel());
    target.animate(frames,{duration,easing:'ease-out'});
  };
  const lesson=$('.lab-lesson'), quiz=$('.lab-quiz'), timeline=$('.lesson-range');
  const [,answer,,key,risk]=labCases[tool.id];
  const btn=id=>lesson.querySelector('[data-lesson="'+id+'"]');
  let clock=0, lastTime, slow=false, fault=false, demo=null, followGauge=true;
  function halt(){
    cancelAnimationFrame(clock);
    clock=0;
    if(timeline) btn('play').textContent='播放演示';
  }
  function seekGauge(p){
    demo=p;
    timeline.value=p*100;
    const t=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
    const contact=t(.18,.7), id=tool.id;
    if(input) {
      const value={
        caliper:32-13.64*contact+(fault ? .4*contact : 0),
        micrometer:18-5.22*contact,
        'dial-indicator':360*t(.06,.92),
        'bore-gauge':-12+(fault?6:12)*t(.08,.72)
      }[id];
      input.value=value;
    }
    if(force)force.setAttribute('aria-pressed',fault && p>=.7);
    mode=id==='go-nogo'?(fault?2:0):id==='dial-indicator'?Number(fault):
      id==='height-gauge'?Number(p>=.08)+Number(p>=.8):
      id==='cmm'?Number(p>=.25)+Number(p>=.61):0;
    for(const b of lab.querySelectorAll('[data-mode]')) b.setAttribute('aria-pressed',+b.dataset.mode===mode);
    for(const k of ['normal','fault'])btn(k).setAttribute('aria-pressed',fault===(k==='fault'));
    $('.lesson-note').textContent=fault?'⚠ '+risk:(p<.18?'定位 · 观察基准':p<.7?'接近 · 观察测量方向':'读数 · '+answer);
    if(p===1) quiz.hidden=false;
    update();
  }
  function runGauge(now){
    const p=Math.min(1,(demo??0)+(now-lastTime)/(slow?32000:16000));
    lastTime=now;
    seekGauge(p);
    if(p===1)halt();
    else clock=requestAnimationFrame(runGauge);
  }
  if(timeline){
    btn('play').disabled=reduced;
    timeline.addEventListener('input',()=>{halt();seekGauge(+timeline.value/100);},{signal});
    signal.addEventListener('abort',halt,{once:true});
    const manual=()=>{
      if(demo==null)return;
      halt();demo=null;fault=false;
      $('.lesson-note').textContent='';
      for(const k of ['normal','fault'])btn(k).removeAttribute('aria-pressed');
    };
    input?.addEventListener('input',manual,{signal});
    lab.addEventListener('click',e=>{if(e.target.closest('[data-mode],.il-force'))manual();},{signal});
  }
  lesson.addEventListener('click',e=>{
    const k=e.target.dataset.lesson;
    if(!k)return;
    if(k==='good'||k==='bad'){
      quiz.querySelector('p').textContent=k==='good'?'✓ '+answer:'再看一次错误动作，比较接触位置和结果。';
      quiz.dataset.result=k;
      if(k==='good')return;
    }
    if(k==='focus'){
      if(stage.hidden)switchView(true);
      followGauge=true;
      if(!timeline){
        const follow=$('[data-edm-follow]');
        if(follow.getAttribute('aria-pressed')==='false')follow.click();
      }
      $('.il-board').scrollIntoView({block:'start',behavior:'instant'});
      viewer?.setCamera?.(...(state.camera||[-18,14,1]).slice(0,2),meterZoom[tool.id]||(innerWidth<600 ? .57 : .46));
      return;
    }
    if(k==='reset'){chosen=null;$('.lesson-part').textContent='';}
    if(!timeline){
      if(!$('[data-edm-view=process][aria-pressed=true]'))$('[data-edm-view=process]').click();
      const r=$('.edm-scrubber');
      r.value=k==='reset'?0:key*100;
      r.dispatchEvent(new Event('input'));
      if(k==='bad')$('[data-edm-fault="1"]').click();
      else if(!$('.edm-quality').hidden)$('[data-edm-fault="0"]').click();
    }else{
      if(k==='slow'){slow=!slow;btn(k).textContent=slow?'0.5×':'1×';return;}
      if(k==='play'){
        if(clock){halt();return;}
        if(demo===1)seekGauge(0);
        btn(k).textContent='暂停';
        lastTime=performance.now();clock=requestAnimationFrame(runGauge);return;
      }
      halt();
      if(['bad','fault','normal','reset'].includes(k))fault=k==='bad'||k==='fault';
      const p=demo??(k==='next'||k==='prev'?0:key), stops=[0,.25,.5,.75,1];
      seekGauge(k==='reset'?0:k==='key'||k==='bad'?key:k==='prev'?(stops.findLast(x=>x<p)??0):k==='next'?(stops.find(x=>x>p)??1):p);
    }
    if(k==='reset'){
      delete quiz.dataset.result;quiz.hidden=true;quiz.querySelector('p').textContent='';
      followGauge=true;
      if(!timeline&&$('[data-edm-follow]').getAttribute('aria-pressed')==='false')$('[data-edm-follow]').click();
      if(explode.getAttribute('aria-pressed')==='true')explode.click();
      viewer?.setCamera?.(-24,18,1);
    }
    if(k==='bad'||k==='key')$('.il-board').scrollIntoView({block:'start',behavior:'instant'});
  },{signal});
  function update(animate=false) {
    const v = Number(input?.value || 0);
    if (input) {
      const value = v.toFixed(tool.range[5]==='mm' ? 2 : Number(!Number.isInteger(v)))+' '+tool.range[5];
      $('.il-range b').textContent = value;
      input.setAttribute('aria-valuetext',value);
    }
    if (force) {
      force.disabled = v<0.02;
      if (force.disabled) force.setAttribute('aria-pressed','false');
    }
    const pressure = force?.getAttribute('aria-pressed')==='true';
    const sample=gaugePose(tool.id,v,mode,pressure,demo,fault);
    sample.chosen=chosen;
    sample.part=chosen??0;
    sample.process=false;
    const [reading,formula] = drawing.update(v,mode,pressure,sample);
    syncModel(sample,demo!=null && followGauge?(demo<.15 || demo>=.97?wide:close):null);
    $('.il-plate strong').textContent = reading;
    if (tool.id==='go-nogo') lab.dataset.verdict = reading;
    $('.il-plate output span').textContent = formula;
    if (!animate || reduced) return;

    if (force && !pressure) play('.ratchet',Array.from({length:7},(_,i)=>({transform:`translateY(${i%2 ? -5 : 0}px)`})),540);
  }
  if (tool.kind==='machine') mountMachineLab(lab,tool,drawing,signal,reduced,syncModel);
  else {
    $('.il-art').innerHTML = drawing.html;
    update();
  }
  switchView(!stage.hidden);
  signal.addEventListener('abort',()=>viewer?.destroy(),{once:true});
  input?.addEventListener('input',()=>update(),{signal});
  input?.addEventListener('change',()=>update(true),{signal});
  lab.addEventListener('click',e=>{
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.ilView) switchView(b.dataset.ilView==='3d');
    else if (b.dataset.cadView) {
      releaseCamera();
      markView(b.dataset.cadView);
      viewer.setView(b.dataset.cadView);
    } else if (b===explode || b===xray) {
      const on=b.getAttribute('aria-pressed')!=='true';
      b.setAttribute('aria-pressed',on);
      if(b===xray) viewer.setXray(on);
      else viewer.setExplode(Number(on));
    } else if (b.dataset.zoom) viewer.zoom(+b.dataset.zoom);
    else if (b.matches('[data-case],[data-mode]')) {
      for (const sibling of b.parentElement.children) sibling.setAttribute('aria-pressed',sibling===b);
      if (b.hasAttribute('data-case')) $('.il-advice').innerHTML = gaugeAdvice(+b.dataset.case);
      else { mode = +b.dataset.mode; update(true); }
    } else if (b===force || b.matches('.il-zoom')) {
      const on = b.getAttribute('aria-pressed')!=='true';
      b.setAttribute('aria-pressed',on);
      if (b===force) update(true);
      else {
        $('.il-scroll').classList.toggle('enlarged',on);
        b.textContent = on ? '恢复全图 −' : '放大图纸 ＋';
      }
    }
  },{signal});
  signal.addEventListener('abort',()=>lab.getAnimations({subtree:true}).forEach(a=>a.cancel()),{once:true});
}
