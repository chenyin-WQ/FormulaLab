instruments.push({
  id:'press-brake',kind:'machine',short:'液压折弯机',name:'WC67Y 数控液压折弯机',guide:'m-01',
  keywords:'折弯机 液压折弯 钣金 DA53T K因子 折弯系数 V槽 下模 鹅颈上模 后挡料 折弯耳片 BV1uKRHYDEVG',
  task:'观察铝板耳片在 V 槽内从 180° 折弯至 90° 的定位、避手安全与孔边变形',
  plateLabels:['典型板料','V槽选型','最小孔距','折弯角度'],
  plate:['5052 / 6061 铝板 · 2–4 mm','V ≈ 6–8 × 板厚','距折弯线 ≥ 2.5t','90°（含 1°–3° 回弹补偿）'],
  sopLabels:['核对板厚模具','后挡料定位','保压折弯安全','退料复测角度'],
  sop:['核对板厚、折弯长度与材质，确认上下模完好无崩口，V 槽开口与板厚匹配且对中。','输入折弯角与展开尺寸，让后挡料退回或靠齐基准，试靠确认两侧定位指贴平毛坯边。','启动双手按钮或脚踏，双手远离模口与夹料区，盯紧折弯线与光幕，平稳下行保压成形。','回程抬刀后缓慢托出工件，待稳妥后用角度尺和卡尺复核折弯角、边长与孔距。'],
  notes:['手严禁伸入上下模开口和板料翻起包络区内；小件必须用夹钳或辅助托架送料，光幕异常立即停机。','V 槽宽度决定折弯内圆半径与吨位：V 太窄易开裂拉长孔边，V 太宽边长误差大且回弹更明显。','铝板折弯就像折硬纸板：先留够折弯线到孔的距离，不然折完圆孔会被拉成椭圆。'],
  basis:'WC67Y 液压数控折弯机钣金教学工艺',
  revision:'图示尺寸、吨位与回弹角仅作教学示例，实操以本机说明书及 DELEM DA53T 参数为准。',
  prepGuide:'m-06',
  video:{bv:'BV1uKRHYDEVG',aid:114142413328497,title:'#折弯机DA53T系统操作方式，手动页面的基本操作方式#折弯机系统操作#DELEMDA53T，#DA53T折弯机操作视频，#亚威折弯机',uploader:'江苏克劳斯机床',
    durationText:'05:23',durationSec:323,pubDate:'2025-03-11',views:4494,favorites:123,likes:53,coins:6,
    url:'https://www.bilibili.com/video/BV1uKRHYDEVG'},
  breaks:[0,.16,.34,.56,.74,.88],previews:[.1,.28,.46,.66,.82,.96],
  cameras:[[-28,16,1],[-34,14,.96],[-82,6,.42],[-82,6,.42],[-82,6,.42],[-30,20,1]],
  fault:[2,'双手远离模口 · 孔距≥2.5t ✓','孔近折弯线拉长 ✗','⚠ 孔边进入变形区，安装孔沿弯曲方向拉长。检查孔形与孔位，调整孔距或成形后制孔。手始终远离模口。'],
  parts:[
    ['C型机身与双油缸','焊接灰蓝 C 型侧板承受折弯反力，顶置双液压缸同步推动滑块下行。','检查机身无裂纹、油缸无渗油与压力表正常。'],
    ['滑块与鹅颈上模','滑块沿导轨垂直压下，鹅颈上模让开已折立边，防止干涉撞模。','核对上模夹紧螺栓与刃口无崩缺。'],
    ['下模座与 V 槽','淬硬 V 槽下模承托板料并决定折弯内圆角与所需折弯力。','确认 V 槽宽 ≈ 6–8t 且与上模中心线对齐。'],
    ['后挡料定位指','伺服丝杠驱动定位指精确定位折弯边长，防止工件斜放。','试靠两侧指端，确保毛坯无毛刺歪斜。'],
    ['数控面板 DA53T','输入板厚、材料、V 槽、角度与挡料位置，实时显示目标角。','核对单位 mm 与当前程序编号无误。'],
    ['脚踏开关与光幕','护罩脚踏防止误踩，前部光幕监测手部侵入危险模口。','开机前测试急停与光幕联锁有效。'],
    ['铝板支架与孔边安全','FSAE 常用 5052/6061 折弯耳片，孔边距需避开塑性拉伸区。','折弯线到孔边 ≥ 2.5t，纹理尽量垂直折弯线。']
  ],
  steps:[
    ['核对板厚与 V 槽','测量铝板实测板厚与材质，选定对应 V 槽开口与鹅颈上模。','6061-T6 折弯半径不足易沿外侧开裂。'],
    ['靠后挡料定位','将铝板平整贴合下模面，双边轻轻顶紧后挡料定位指。','偏斜 1 mm 会让两侧折边长度明显不一致。'],
    ['踩踏下压与远离模口','确认双手离开模口与光幕安全区，轻踩脚踏使上模平稳接近板料。','下方可切换预览手伸模口及孔近折弯线的后果。'],
    ['加载保压 88°','上模继续下压至目标深度并短暂保压，两翼各抬升 46°，内夹角由 180° 减至 88°。','保持双耳随板料外侧上翘方向避让。'],
    ['回弹补偿复核','示例卸载回弹 2°，两侧各回落 1°，内夹角由 88° 恢复到 90°。','不同批次铝板回弹角需首件实测确认。'],
    ['退料测角验收','滑块回程至安全高度后取出耳片，用角度尺测量实际角度并检查孔形。','记录补偿值供同批后续件复用。']
  ]
});

machine2DRegistry['press-brake'] = (tool) => {
  const k = machine2DKit;
  const motion = (s) => {
    const p = s.progress, i = s.step;
    const t = (a,b) => Math.max(0, Math.min(1, (p - a) / (b - a)));
    s.inner=180-92*t(.42,.68)+2*t(.74,.82);
    s.beta=(180-s.inner)/2;
    const a=s.beta*Math.PI/180;
    // 板中性面与模肩相切，厚度 0.7，半跨 2.6。
    s.sink=2.6*Math.tan(a)-.35*(1/Math.cos(a)-1);
    s.stroke=3.8*(t(.34,.42)-t(.74,.88))+s.sink-.35*(1/Math.cos(a)-1);
    s.strain=s.fault?s.beta/46:0;
    const phase=p<.16?'核对模口':p<.34?'靠挡料':p<.42?'上模接近':p<.68?'接触抬边':p<.74?'保压':p<.82?'卸载回弹':'复测耳片';
    s.cue=(s.fault?(s.strain?'⚠ 近孔拉长':'⚠ 孔靠折线'):phase)+' · 内角 '+s.inner.toFixed(1)+'° · 单侧 '+s.beta.toFixed(1)+'°';
  };
  const sheet = (proc) => k.partsSheet([
    ['C型机身与油缸',126,56,282,110,
      k.rect(256,74,48,274,'steel')+k.rect(616,74,48,274,'steel')+k.rect(256,274,408,74,'steel')+
      k.rect(314,56,34,68,'moving')+k.rect(572,56,34,68,'moving')+k.rect(325,124,12,26,'paper')+k.rect(583,124,12,26,'paper')],
    ['滑块与鹅颈上模',460,44,460,152,
      k.part('ram',k.rect(316,136,288,42,'moving')+k.line('M428 178h64v10h-27l-5 9-5-9h-27Z','steel'))],
    ['下模座与 V 槽',460,392,460,282,
      k.line('M376 262H420L460 310L500 262H544V316H376Z','steel')],
    ['后挡料定位指',792,262,612,250,
      k.rect(558,236,72,10,'grip')+k.rect(558,224,14,26,'moving')+k.line('M630 241h46','guide')],
    ['数控面板 DA53T',792,94,712,130,
      k.rect(682,102,78,108,'steel')+k.rect(692,114,58,34,'paper')+k.label(721,136,'目标 90°','small')+
      k.circle(706,184,8,'ruby-ball')+k.circle(736,184,7,'grip')],
    ['脚踏开关与光幕',126,392,290,342,
      k.rect(256,348,68,18,'grip')+k.line('M290 348l16-14','moving')+
      k.line('M308 168v110M612 168v110','reference')],
    ['铝板耳片与安全',126,222,388,256,
      k.part('wingL',k.rect(384,253.615,76,10.77,'moving')+k.part('eye',k.circle(0,0,4,'paper')))+
      k.part('wingR',k.rect(460,253.615,76,10.77,'moving')+k.circle(512,259,3,'paper'))+
      (proc?k.label(460,340,'','strain small'):'')]
  ], proc, 'WC67Y 液压折弯机 · V 槽折弯示意',
    k.line('','angleArc edm-blue')+k.line('M308 320h304','guide')+k.label(460,368,'教学假设 · 180° → 88° → 90°','micro'));
  const seek = (s) => {
    k.write('readout', s.cue);
    k.node('readout').classList.toggle('edm-red',!!s.fault);
    const y=262+(s.sink-.35)*40/2.6;
    k.move('ram',0,65+(s.stroke-4.5)*40/2.6);
    for(const [name,angle] of [['wingL',s.beta],['wingR',-s.beta]])
      k.node(name).setAttribute('transform',`translate(460 ${y}) rotate(${angle}) translate(-460 -259)`);
    k.node('eye').setAttribute('transform',`translate(${s.fault?447:408} 259) scale(${1+s.strain} ${1-.42*s.strain})`);
    const a=s.beta*Math.PI/180, dx=30*Math.cos(a), dy=30*Math.sin(a);
    k.node('angleArc').setAttribute('d',`M${460-dx} ${y-dy}A30 30 0 0 1 ${460+dx} ${y-dy}`);
    k.show('angleArc',s.progress>=.82);
    k.write('strain',s.fault?'孔靠近折线 → 孔缘受拉 → 螺栓错位':'');
  };
  return {machine:()=>sheet(false), process:()=>sheet(true), motion, cue:s=>s.cue, seek};
};
