instruments.push({
  id:'surface-grinder',kind:'machine',short:'平面磨床',name:'M7130 卧轴矩台平面磨床',guide:'m-06',
  keywords:'平面磨床 M7130 磨床 砂轮 金刚石修整 电磁吸盘 挡块 火花 精磨垫片 平面度 BV1KS4y1q7co',
  task:'观察电磁吸盘防滑固定、金刚石修整砂轮及往复精磨淬硬垫片的火花状态',
  plateLabels:['典型精度','电磁吸盘','砂轮修整','单次进刀示例'],
  plate:['平面度 / 平行度 ≈ 0.005–0.01 mm','通磁后推拉复核 + 挡块防滑','金刚石笔微量走刀修平','粗磨 0.01–0.02 / 精磨 0.005 mm'],
  sopLabels:['检砂轮空转','修整砂轮面','吸盘吸牢防滑','精磨停稳退磁'],
  sop:['轻敲听音或按规程检查砂轮无裂纹，合好防护罩空转确认平衡无异常振动。','在工作台固定磁座金刚石修整笔，低进给沿轴向修平砂轮并倒去锐边。','擦净吸盘与垫片底面，四周加钢挡块，按下通磁开关后双手用力推拉复核吸牢。','合上护屏对刀，开启冷却液往复精磨至无火花光磨，退刀停转后再退磁取件。'],
  notes:['未通磁或未放挡块严禁磨削！小垫片面积小吸力弱，被砂轮切向力带飞极易伤人毁轮。','人绝不能站在砂轮正旋转切线方向开机；新砂轮必须经过平衡试验与试运转。','电磁吸盘就像超强磁铁，只吸铁磁钢料；铝板和不锈钢不能直接吸，必须用虎钳或挡块固定。'],
  basis:'M7130 卧轴矩台平面磨床教学工艺',
  revision:'图示进刀量与磨削参数仅作教学示例，实操遵循本机安全规程与砂轮额定线速度。',
  prepGuide:'m-01',
  video:{bv:'BV1KS4y1q7co',aid:727424914,title:'4磨床—砂轮及其平衡和修整',uploader:'沧野极匠',
    durationText:'04:08',durationSec:248,pubDate:'2022-06-13',views:19361,favorites:290,likes:136,coins:26,
    url:'https://www.bilibili.com/video/BV1KS4y1q7co'},
  breaks:[0,.16,.32,.50,.68,.86],previews:[.09,.25,.42,.60,.78,.96],
  cameras:[[-26,20,1],[-18,18,.92],[-20,24,.94],[-24,18,.96],[-16,22,.92],[-26,22,1]],
  fault:[2,'通磁吸牢 + 挡块防滑 ✓','忘开磁吸盘工件飞出 ✗','⚠ 致命违章预览！磁吸盘未通磁，高速砂轮瞬间将垫片切向甩飞！立即急停退刀并检查护屏。'],
  parts:[
    ['铸铁床身与手轮','重型深灰铸铁底座吸收磨削微振，前置手轮控制纵向与横向微进给。','检查润滑油窗与导轨无干磨划伤。'],
    ['电磁吸盘与通磁开关','矩形磁台产生均匀磁力固定铁磁工件，绿灯表示已通磁吸牢。','每次开磨前必做双手推拉复核。'],
    ['挡块与精磨垫片','低于工件厚度的淬硬挡块环抱四周，阻止切向磨削力滑移。','小薄件四周必加挡块增加防滑阻力。'],
    ['砂轮主轴与防护罩','卧式主轴带动白刚玉砂轮高速旋转，厚钢护罩兜住破损碎片。','防护罩未锁紧或裂纹砂轮严禁启动。'],
    ['金刚石砂轮修整器','金刚石笔微削堵塞磨粒，恢复砂轮圆度、平面度与锋利度。','修整笔须置于砂轮中心线略偏后下方。'],
    ['冷却喷嘴与接屑盘','足量磨削液带走热量防止烧伤退火，接屑盘集中回收磨屑。','精磨时先开冷却再下刀接触工件。'],
    ['急停与安全护屏','前侧透明挡水护屏阻挡火花与冷却液飞溅，红急停一键断电。','确认护屏关到位且急停按钮可拍达。']
  ],
  steps:[
    ['查砂轮裂纹与空转','目视检查砂轮端面与防护罩完好，避开切线方向空转测试平稳性。','发现跳动异常或异响必须停机重新平衡。'],
    ['修整砂轮平面','吸牢磁座金刚石笔，微量进给匀速横移修平砂轮表面。','修整量宜小，避免撞裂金刚石笔尖。'],
    ['通磁吸牢与推拉复核','擦净台面放好垫片与挡块，合上通磁开关后用手推拉确认纹丝不动。','下方可切换预览忘开磁吸盘工件甩飞后果。'],
    ['合屏对刀开冷却','合上安全护屏，缓缓下移砂轮头至火花轻现处清零 Z 向刻度，开冷却液。','严禁快速砸刀撞击砂轮。'],
    ['往复精磨与光磨','工作台沿 X 向平稳往复磨削并伴随火花束，末刀不进给空走光磨。','火花均匀渐灭说明表面误差已被磨平。'],
    ['退刀停稳再退磁','抬高砂轮并关闭冷却液，待砂轮完全退离工件且主轴停稳后断磁取件。','用千分尺多点复测厚度平行度。']
  ]
});

machine3DRegistry['surface-grinder'] = (ctx) => {
  const {unit, focus} = ctx.assembly([[0,-8,0],[0,0,12],[0,6,14],[0,14,-4],[-16,6,10],[18,4,4],[0,8,20]], [-26, 20]);
  // TODO: build cast-iron bed, reciprocating table, prefab.bellows, prefab.handwheel x2,
  // prefab.buttonBox, electromagnetic chuck (green/red status lamp), stops & hardened shim,
  // rear column + wheelhead + guard + spinning alumina wheel + diamond dresser + sparks + fault launch arrow.
  // model.detail = {point:[0,37,2],size:24,parts:[1,2,3,4],compact:true};
  ctx.model.update = (s) => {
    focus(s, [[unit(0),[0,18,16]],[unit(1),[0,33,2]],[unit(2),[0,36,2]],[unit(3),[0,46,-4]],[unit(4),[-18,38,8]],[unit(5),[18,44,4]],[unit(6),[0,38,18]]],
      [[unit(3),[0,46,-4]],[unit(4),[-18,38,8]],[unit(1),[0,34,2]],[unit(5),[18,44,4]],[unit(2),[0,37,2]],[unit(1),[0,33,2]]]);
  };
};

machine2DRegistry['surface-grinder'] = (tool) => {
  const k = machine2DKit;
  const motion = (s) => {
    const p = s.progress, i = s.step;
    const t = (a,b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    s.tableX = Math.sin(t(.68, .86) * Math.PI * 4) * 32;
    s.drop = t(.50, .68) * 18;
    s.mag = i >= 2 && !s.fault;
    s.grind = i === 4;
    s.cue = ['查砂轮裂纹与空转','金刚石笔修整砂轮',s.fault?'⚠ 忘开磁吸 · 工件飞出':'通磁吸牢 · 推拉复核',
      '合屏对刀开冷却','往复精磨与光磨','退刀停稳再退磁'][i];
  };
  const sheet = (proc) => k.partsSheet([
    ['铸铁床身与手轮',126,392,286,312,
      k.rect(240,276,440,78,'steel')+k.hand(356,316,20)+k.hand(494,316,20)+k.rect(584,66,68,210,'steel')],
    ['电磁吸盘与通磁灯',460,392,460,268,
      k.part('table',k.rect(318,248,284,26,'moving')+k.rect(368,224,184,24,'grip')+
        k.part('magLamp',k.circle(388,236,6,'moving')))],
    ['挡块与精磨垫片',796,296,530,218,
      k.part('shim',k.rect(418,208,84,16,'paper')+k.rect(396,214,22,10,'steel')+k.rect(502,214,22,10,'steel'))+
      (proc?k.part('throwArrow',k.line('M504 214Q590 156 690 184l-18 -8m18 8-14 14','edm-tilt')+k.label(660,152,'⚠ 工件飞出','small')):'')],
    ['砂轮主轴与护罩',460,44,460,148,
      k.part('head',k.rect(424,96,170,38,'steel')+k.line('M414 152A48 48 0 0 1 510 152Z','paper')+
        k.circle(462,158,38,'moving')+k.circle(462,158,10,'grip'))],
    ['金刚石修整器',126,206,316,216,
      k.rect(300,204,26,20,'grip')+k.line('M313 204l28-32','reference')],
    ['冷却喷嘴与火花',796,122,526,184,
      k.line('M536 168l-36 16','reference')+
      k.part('sparks',k.line('M462 196l-36-10M462 196l-44 4M462 196l-28-20','edm-tilt'))],
    ['急停与安全护屏',126,74,292,156,
      k.rect(282,118,12,126,'guide')+k.circle(618,296,10,'ruby-ball')]
  ], proc, 'M7130 平面磨床 · 往复精磨示意');
  const seek = (s) => {
    k.write('readout', s.cue);
    const rd = k.node('readout'); if(rd) rd.setAttribute('class','readout '+(s.fault?'edm-red':'edm-blue-text'));
    k.move('table', s.tableX, 0);
    k.move('shim', s.tableX + (s.fault ? 48 : 0), s.fault ? -20 : 0);
    k.move('head', 0, s.drop);
    const ml = k.node('magLamp'); if(ml) ml.setAttribute('class', s.fault?'ruby-ball':'moving');
    k.show('sparks', !!s.grind);
    k.show('throwArrow', !!s.fault);
  };
  return {machine:()=>sheet(false), process:()=>sheet(true), motion, cue:s=>s.cue, seek};
};
