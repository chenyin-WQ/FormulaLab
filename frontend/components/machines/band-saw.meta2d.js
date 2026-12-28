instruments.push({
  id:'band-saw',kind:'machine',short:'卧式带锯床',name:'G4028 卧式金属带锯床',guide:'m-01',
  keywords:'带锯床 卧式带锯床 G4028 锯条 下料 选齿 打齿 4130钢管 液压下降 定长挡尺 BV13e4y1Q7Bp',
  task:'观察 4130 薄壁钢管下料时的选齿咬合、快夹定长与液压缓降锯切',
  plateLabels:['齿距选型','下料材料','咬合齿数','冷却方式'],
  plate:['细齿 10/14 TPI（薄壁管）','4130 铬钼钢管 · 实心铝棒','任何时刻 ≥ 3 齿同时咬合','乳化冷却液连续冲刷'],
  sopLabels:['选齿张紧检查','托料定长挡尺','锁钳让尺开锯','缓降抬弓验长'],
  sop:['按壁厚选细齿双金属锯条，确认齿尖朝向进料侧且锯条张紧适中、无裂纹掉齿。','将 4130 管材平稳放上托料架，轻轻顶靠定长挡尺，留出锯口宽度余量。','锁死快夹虎钳后翻开定长挡尺防夹卡，合上护罩开冷却液并确认安全距离。','打开液压节流阀缓降锯切，切透自动停机抬弓后再松钳取出并复测下料长度。'],
  notes:['切薄壁钢管严禁用粗齿锯条！壁厚低于两齿距会瞬间卡死崩刃打齿，甚至弹出断锯条。','锯切完毕切勿用手接住即将掉落的短管头；锁紧虎钳后必须先翻开定长挡尺，避免切透挤歪。','锯齿就像几个人抬木头：管壁上至少同时站 3 颗牙，每颗牙才不会因为太重把嘴磕崩。'],
  basis:'G4028 卧式金属带锯床车架下料工艺',
  revision:'图示齿距、进给与锯速仅作教学示例，实操按管材壁厚与本机铭牌参数选定。',
  prepGuide:'m-09',
  video:{bv:'BV13e4y1Q7Bp',aid:556788639,title:'锯床的使用方法',uploader:'自学智造',
    durationText:'04:57',durationSec:297,pubDate:'2022-08-07',views:9780,favorites:72,likes:86,coins:14,
    url:'https://www.bilibili.com/video/BV13e4y1Q7Bp'},
  breaks:[0,.16,.32,.46,.61,.86],previews:[.10,.28,.42,.57,.76,.96],
  cameras:[[-24,20,1],[-16,18,.95],[-20,22,.96],[-9,6,.56],[-5,5,.38],[-26,22,1]],
  fault:[0,'细齿 ≥ 3 齿咬合 ✓','粗齿切薄管打齿崩刃 ✗','⚠ 选齿错误预览！粗齿跨过薄管壁直接勾挂崩齿，造成锯口歪斜和断条风险。按管径、壁厚和厂家选齿表复核齿距。'],
  parts:[
    ['铸铁底座与集液盘','深蓝灰底座稳固支撑虎钳与锯弓铰座，内置冷却液回流集液盘。','检查液位与切屑滤网无堵塞。'],
    ['快夹虎钳与定长挡尺','偏心快夹迅速压牢 4130 钢管，可翻让定长挡尺保证批切一致。','锁钳后务必翻开挡尺再下锯。'],
    ['铰接锯弓与双锯轮','铸铁锯弓绕左后轴平稳倾降，双锯轮张紧驱动环形锯条高速运转。','确认驱动轮轴承无异响。'],
    ['双金属锯条与导向块','M42 双金属锯条穿过硬质合金导向块，限制侧偏保证垂直度。','调整导向块贴近管材两侧防摆。'],
    ['液压缓降油缸','斜置节流液压缸匀速控制锯弓下降速度，切忌快速砸管。','起锯阶段先关小节流缓慢入刀。'],
    ['冷却泵与控制盒','侧置冷却泵连续冲刷锯口排屑降温，控制盒集成启停与急停。','确认电源线与接地保护可靠。'],
    ['锯条防护罩','半透明安全罩覆盖非工作段锯条，阻挡断条与切削液飞溅。','锯切全过程必须闭合防护罩。']
  ],
  steps:[
    ['选齿与张紧检查','按 4130 管壁厚核对齿距与张紧度，确保切面同时至少咬合 3 颗细齿。','下方可切换预览粗齿切薄管打齿崩刃后果。'],
    ['托料与定长','将 4130 钢管平稳放于虎钳与滚轮托架上，端面轻贴定长挡尺。','长料后端须加辅助支架防止翘起。'],
    ['快夹锁紧与让尺','扳动快夹把手夹紧钢管并复核无晃动，随后翻开定长挡尺让出落料空间。','挡尺不翻开容易把短料卡死在锯条侧面。'],
    ['合罩启动与接近','关闭防护罩，启动锯条与冷却泵，微调液压阀让锯弓平稳接近管顶。','起锯轻触管壁避免瞬间冲击崩齿。'],
    ['液压缓降锯切','锯弓从 34° 匀速倾降至 0° 切透钢管，保持切屑呈卷曲状且冷却充足。','发现尖锐啸叫说明进给过快或齿已钝。'],
    ['停稳抬弓与验长','切透停机后缓慢抬起锯弓至锁定位置，松钳取料并复测下料长度与垂直度。','清理虎钳碎屑准备下一根管材。']
  ]
});

machine2DRegistry['band-saw'] = (tool) => {
  const k = machine2DKit;
  const motion = (s) => {
    const p = s.progress, i = s.step;
    const t = (a,b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    // 刀刃局部 y=-3.175。管心相对铰点 (34,1)，有符号法向距离决定接触。
    const touch=(Math.asin(6.675/Math.hypot(34,1))+Math.atan2(1,34))*180/Math.PI;
    s.angle=20-(20-touch)*t(.48,.61)-(touch+2)*t(.61,.85)+22*t(.88,.98);
    const a=s.angle*Math.PI/180;
    s.edge=34*Math.sin(a)-Math.cos(a)-3.175;
    s.depth=p>=.85?7:Math.min(7,Math.max(0,3.5-s.edge));
    s.open=t(.36,.45);
    s.clamp=t(.32,.36);
    s.travel=180*t(.46,.86);
    s.split=t(.88,.98);
    const zone=s.fault?'⚠ 粗齿跨壁':s.depth===0?'接近管顶':s.depth===7?'已切断':Math.abs(s.edge)<2.7?'双壁啮合':s.edge>0?'上壁切入':'下壁切出';
    s.cue=[s.fault?'⚠ 粗齿跨壁 · 冲击崩齿':'按管壁选齿','托料定长','快夹锁紧 · 翻开挡尺',
      '锯轮驱动锯带',zone+' · 前段透视 '+(100*s.depth/7).toFixed(0)+'%', '停稳抬弓 · 复测长度'][i]+' · '+s.angle.toFixed(1)+'°';
  };
  const sheet = (proc) => k.partsSheet([
    ['铸铁底座与集液盘',126,392,290,318,
      k.rect(240,272,440,80,'steel')+k.rect(258,284,404,18,'paper')],
    ['快夹虎钳与定长尺',796,268,582,250,
      k.rect(425,241,70,31,'grip')+k.part('jaw',k.rect(487,214,18,38,'steel'))+
      k.part('tube',k.circle(460,222,21,'moving')+k.circle(460,222,16.2,'paper'))+
      k.part('stopBar',k.line('M588 214v48','reference')+k.rect(584,210,16,8,'grip'))],
    ['铰接锯弓与双锯轮',126,96,274,172,
      k.part('bow',k.rect(232,124,336,90,'steel')+
        [280,568].map(x=>k.circle(x,186,55.2,'paper')+k.part('spoke'+x,k.line('M'+x+' 140v92','guide'))).join('')+
        k.line('M280 130.8H568M280 241.2H568','moving')+
        k.rect(394,211,18,30,'grip')+k.rect(505,211,18,30,'grip')+
        k.part('teeth',k.repeat(22,j=>k.line('M'+(374+7*j)+' 241l3 6 4-6','reference'))))],
    ['双金属锯条与导向',460,392,462,228,
      k.circle(256,228,6,'grip')+
      (proc?k.part('badTeeth',
        k.label(460,356,'⚠ 粗齿跨过薄管壁 · 打齿崩刃','small')):'')],
    ['液压缓降油缸',126,244,268,248,
      k.line('M244 272l36-52','guide rod')+k.rect(246,242,20,30,'moving')],
    ['冷却泵与控制盒',796,392,654,308,
      k.rect(624,282,42,46,'paper')+k.circle(645,296,7,'moving')+k.circle(645,314,7,'ruby-ball')],
    ['锯条防护罩',460,44,462,148,'']
  ], proc, '卧式带锯床 · 铰接式教学简化',proc?
    k.circle(723,221,54,'steel')+k.circle(723,221,41.66,'paper')+
    k.part('section',k.line('M663 167H783','edm-tilt'))+
    '<path class="engaged" style="stroke:#e6a500;stroke-width:6;fill:none"/>'+
    k.label(723,304,'管壁截面','small'):'');
  const seek = (s) => {
    k.write('readout', s.cue);
    k.node('readout').classList.toggle('edm-red',!!s.fault);
    k.node('bow').setAttribute('transform',`rotate(${-s.angle} 256 228)`);
    const teeth=k.node('teeth');
    teeth.setAttribute('transform',`translate(${6*s.travel% (s.fault?21:7)} 0)`);
    [...teeth.children].forEach((e,j)=>e.style.opacity=s.fault && j%3?0:1);
    for(const x of [280,568]) k.node('spoke'+x).setAttribute('transform',`rotate(${-s.travel*180/Math.PI/9.2} ${x} 186)`);
    const a=s.angle*Math.PI/180;
    k.node('rod').setAttribute('d',`M244 272L${256+66*Math.cos(a)-42*Math.sin(a)} ${228-66*Math.sin(a)-42*Math.cos(a)}`);
    k.node('stopBar').setAttribute('transform',`rotate(${65*s.open} 592 258)`);
    k.move('jaw',12*(1-s.clamp)-6);
    k.move('section',0,108*s.depth/7);
    const h=s.edge, chord=r=>Math.sqrt(Math.max(0,r*r-h*h));
    const outer=chord(3.5)*54/3.5,b=chord(2.7)*54/3.5;
    k.node('engaged').setAttribute('d',s.depth>0&&s.depth<7?
      `M${723-outer} ${221-h*54/3.5}h${outer-b}m${2*b} 0h${outer-b}`:'');
    k.show('badTeeth',!!s.fault);
  };
  return {machine:()=>sheet(false), process:()=>sheet(true), motion, cue:s=>s.cue, seek};
};
