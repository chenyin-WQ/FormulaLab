const REMOVABLE_COMPARE = [
 {item:'方向盘',opening:'T5.1.1 未列拆件许可，演示保留。',internal:'允许徒手拆除。'},
 {item:'T6.8 腿部包裹物',opening:'本条未单列，演示保留。',internal:'允许拆除，车手在舱内时须可轻松徒手拆下。'},
 {item:'座椅',opening:'T5.1.1 未说明可拆，演示保留。',internal:'不得拆除座椅。'},
 {item:'工具要求',opening:'本条未规定拆件工具。',internal:'仅限上述两项，包裹物不得借助工具拆除。'},
 {item:'平移许可',opening:'水平下放，可前后平移。',internal:'竖直前推，可上下平移。'}
];

function templatePreset(id,label,frames){
 return {id,label,frames,checkpoints:frames.map(f=>f.t)};
}
function escapePreset(id,label,times){
 const actions=['全装备握盘','模拟拍停主开关','解开安全带','拆快拆方向盘','翻越侧防撞杆','双脚完全着地'];
 const frames=times.map((tSec,i)=>({t:tSec/times[5],tSec,label:actions[i]}));
 return templatePreset(id,label,frames);
}
const TEMPLATE_MODES = {
 opening:{
  rule:'T5.1.1',title:'开口检测板 · 图 2.13',defaultScenario:'jam_fix',
  scenarios:[
   templatePreset('pass','✅ 合规下放',[
    {t:0,label:'水平对准',depth:0,slide:70},
    {t:.7,label:'通过上杆底面',depth:120,slide:70},
    {t:1,label:'到达下方 25 mm',depth:145,slide:70}
   ]),
   templatePreset('jam_fix','⚠ 卡死→后移→通过',[
    {t:0,label:'对准偏前位置',depth:0,slide:0},
    {t:.30,label:'前端卡死',depth:75,slide:0},
    {t:.50,label:'抬回座舱上方',depth:20,slide:0},
    {t:.72,label:'后移 80 mm',depth:20,slide:80},
    {t:1,label:'水平下放到位',depth:145,slide:80}
   ]),
   templatePreset('monocoque','🏛 单体壳 320 mm 基准',[
    {t:0,label:'核对双基准',depth:0,slide:70},
    {t:.72,label:'通过上杆下方 25 mm',depth:145,slide:70},
    {t:1,label:'低于 320 mm 高度线',depth:155,slide:70}
   ]),
   templatePreset('wrong','❌ 常见误测',[
    {t:0,label:'误用外包矩形',depth:0,slide:70},
    {t:.5,label:'错误倾斜 14°',depth:65,slide:70},
    {t:1,label:'误从管顶量 25 mm',depth:120,slide:70}
   ])
  ]
 },
 internal:{
  rule:'T5.2.1',title:'前舱内部板 · 图 2.14',defaultScenario:'lift_fix',
  scenarios:[
   templatePreset('pass','✅ 合规前推',[
    {t:0,label:'转向柱后方插入',push:0,raise:0},
    {t:.5,label:'保持竖直前推',push:300,raise:0},
    {t:1,label:'到达踏板后方 100 mm',push:600,raise:0}
   ]),
   templatePreset('lift_fix','⚠ 顶管碰擦→竖直避让',[
    {t:0,label:'转向柱后方竖直插入',push:0,raise:0},
    {t:.32,label:'上沿碰擦顶框',push:260,raise:0},
    {t:.54,label:'竖直下移 26 mm',push:260,raise:-26},
    {t:.78,label:'通过瓶颈区',push:460,raise:-26},
    {t:1,label:'到达踏板后方 100 mm',push:600,raise:-26}
   ]),
   templatePreset('av_200','🤖 无人车 200 mm 特例',[
    {t:0,label:'标准模板前推',push:0,raise:0},
    {t:.4,label:'进入驱动器区',push:240,raise:0},
    {t:.6,label:'减高板通过驱动器',push:360,raise:0},
    {t:440/600,label:'减高区终点',push:440,raise:0},
    {t:.8,label:'恢复标准模板',push:480,raise:0},
    {t:1,label:'标准模板到位',push:600,raise:0}
   ]),
   templatePreset('wrong','❌ 常见误测',[
    {t:0,label:'斜插 13°',push:0,raise:0},
    {t:.7,label:'越过正确终点',push:600,raise:0},
    {t:1,label:'误用踩下的踏板',push:838,raise:0}
   ])
  ]
 },
 egress:{
  rule:'T5.8.1',title:'5 秒逃生与拆件对比',defaultScenario:'pass',
  scenarios:[
   escapePreset('pass','✅ 4.6 s 合规逃生',[0,.6,1.4,2.3,3.6,4.6]),
   escapePreset('fail','❌ 5.4 s 超时复盘',[0,.6,1.9,3.1,4.4,5.4])
  ]
 }
};

function sampleScenario(mode,scenarioId,t01){
 const config=TEMPLATE_MODES[mode];
 const meta=config.scenarios.find(p=>p.id===scenarioId);
 const t=Math.min(1,Math.max(0,Number(t01)||0));
 const frames=meta.frames;
 let i=0;
 while(i+1<frames.length && t>=frames[i+1].t)i++;
 const a=frames[i],b=frames[i+1]||a;
 const u=a===b?0:(t-a.t)/(b.t-a.t);
 const ease=u*u*(3-2*u);
 const mix=key=>a[key]+(b[key]-a[key])*ease;
 const wrong=scenarioId==='wrong';
 const state={mode,scenario:scenarioId,scenarioMeta:meta,t,phaseIndex:i,phaseLabel:a.label,
  status:wrong?'fail':t===1?'pass':'active',trap:'',wrong,tilt:0};
 const metric=(label,value,status='')=>({label,value,status});
 const mm=n=>Math.round(n)+' mm';
 const margin=(label,n)=>metric(label,(n>0?'+':'')+mm(n),n<0?'fail':'ok');
 if(mode==='opening'){
  const depth=mix('depth'),slide=mix('slide'),monocoque=scenarioId==='monocoque';
  const jam=scenarioId==='jam_fix';
  // The front corners meet the waist at the collision checkpoint, then lift clear.
  const sideClear=jam && i===1 ? -14+32*Math.min(1,(75-depth)/20) : 18;
  const tilt=wrong?14:0;
  Object.assign(state,{depth,slide,tilt,sideClear,monocoque,barBottom:120,target:145,
   floorDepth:470,heightAboveFloor:470-depth});
  if(sideClear<0)state.status='fail';
  else if(jam && t>=.3 && t<.72)state.status='warn';
  state.metrics=[metric('下放深度',mm(depth)),metric('向后平移',mm(slide)),margin('侧向净隙',sideClear),
   monocoque?metric('距舱底高度',mm(470-depth)):metric('板面倾角',tilt+'°',wrong?'fail':'ok')];
  state.explain='T5.1.1 · 保持板面水平，竖直下放至上部侧边防撞杆最低点以下 25 mm。最宽处距板后端 100 mm。';
  if(jam)state.explain=[
   '前端偏窄。保持板面水平下放，观察前角与侧围的间隙。',
   '前角卡死，先停止下放，再将模板水平抬回座舱上方。',
   'T5.1.1 允许前后平移。保持当前高度，向后移 80 mm。',
   '前角已经避开收窄处。保持水平，重新竖直下放。',
   '后移 80 mm 后，侧向净隙为 +18 mm，模板已到达上杆最低点以下 25 mm。'
  ][i];
  if(sideClear<0)state.trap='前角干涉！停止下压，抬回后再平移，不能倾斜模板挤过。';
  if(monocoque)state.explain+=' 单体壳还须低于座舱最低点向上 320 mm 的高度线。';
  if(wrong)state.trap='误测：600×550 mm 外包矩形不能替代六边形。倾斜 14° 且从管顶起量，终点少下放约 25 mm。';
 }else if(mode==='internal'){
  const push=mix('push'),raise=mix('raise'),av=scenarioId==='av_200';
  const reduced=av && push>=240 && push<=440;
  const height=reduced?300:350,tilt=wrong?13:0;
  const lift=scenarioId==='lift_fix';
  const roofClear=lift && i>=1 ? -12-raise : 16;
  Object.assign(state,{push,raise,tilt,av,reduced,height,roofClear,sideClear:12,
   pedal:700,pedalDistance:700-push,target:600,thickness:7});
  if(roofClear<0)state.status='fail';
  else if(reduced || (lift && i===1))state.status='warn';
  state.metrics=[metric('水平前推',mm(push)),metric('竖直位移',mm(raise)),margin('顶部净隙',roofClear),
   av?metric('模板高度',mm(height)):margin('侧向净隙',12)];
  state.explain='T5.2.1 · 从转向柱最后部分后方竖直插入，水平推至最前、未踩下的踏板后端面之后 100 mm。';
  if(lift && i>0 && i<4)state.explain=[
   '', '顶框处空间不足。按 T5.2.2 保持板面竖直，向下平移 26 mm。',
   '顶部净隙恢复到 +14 mm，沿新的高度继续前推。','已通过瓶颈区。保持当前高度，推至绿色终点线。'
  ][i];
  if(roofClear<0)state.trap='上沿碰擦顶框！先停止前推，沿竖直方向避让，禁止斜插。';
  if(av)state.explain='FSAC · 仅为通过无人驱动器，允许在一段 200 mm 空间内使用减高板（−50 mm）。'+
   (reduced?'当前使用 350×300 mm 模板。':push>440?'已离开驱动器区，恢复 350×350 mm 标准模板。':'进入驱动器区前仍用 350×350 mm 标准模板。');
  if(wrong)state.trap='误测：倾斜 13° 且推过踩下的踏板。T5.2.3 仅允许徒手拆除方向盘和 T6.8 腿部包裹物，不得拆除座椅。';
 }else{
  // Keep the stopwatch linear even as the driver's pose eases between milestones.
  const duration=frames[5].tSec,tSec=t*duration,remaining=5-tSec;
  Object.assign(state,{duration,tSec,remaining,pose:i+ease,milestones:frames});
  if(tSec>5)state.status='fail';
  const time=n=>n.toFixed(1)+' s';
  state.metrics=[metric('逃生计时',time(tSec)),metric('规定时限','≤5.0 s'),
   metric('时间余量',(remaining>0?'+':'')+time(remaining),remaining<0?'fail':'ok'),metric('动作进度',(i+1)+' / 6')];
  state.explain='T5.8.1 · 全装备、正常坐姿、双手握盘开始计时。模拟拍停主开关计入总时长，双脚完全着地才停表。';
  if(scenarioId==='fail')state.trap=tSec>5?'超过 5.0 s 时限。复盘解带和快拆方向盘的耗时。':'注意解带和拆盘动作的耗时，不能提前松开安全带起步。';
 }
 return state;
}
