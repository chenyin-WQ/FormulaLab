const staticAnim=(()=>{
 const gates=['安全/车手装备','电气/HV/噪声','倾斜/雨淋/制动'];
 const acts=[
  {id:'T01',step:'设计答辩',title:'设计答辩 · 150 分的证据链',subtitle:'从目标到实测，每一步都要能追溯',
   view:'目标、仿真、实测、迭代的证据完整度',dial:'评委信心示意',rules:['S3.1.1','S3.1.2','S6.2.1'],
   sliders:[['目标与需求定义',0,100,90,'%'],['CAE/仿真验证',0,100,85,'%'],['台架/赛道实测',0,100,70,'%'],['闭环迭代',0,100,60,'%']],
   presets:[['只讲目标',90,0,0,0],['仿真待验证',90,85,0,0],['实测后迭代',90,85,95,90]],
   theory:'S3.1.1 / S3.1.2 要求三赛围绕同一车型概念展开。S6.2.1 涉及设计预审。以减重为例，先定质量与刚度目标，再预测挠度、台架加载、按偏差修正模型。滑块表示证据完整度。评委信心按四项平均值的 60% 加最弱项的 40% 折算到 150 分，仅供练习。'},
  {id:'T02',step:'成本报告',title:'成本报告 · 100 分',subtitle:'工装摊到几件，自制才划算？',
   view:'单件材料加工、采购和工装摊销与现场四件情景对比',dial:'成本偏差',rules:['S4.3.1','S2.2.1'],
   sliders:[['自制比例',10,90,60,'%'],['工装摊销件数',1,20,4,' 件'],['材料/外协单价',200,2000,1200,' 元',10]],
   presets:[['外购为主',10,4,1200],['单件试制',80,1,1200],['批量摊销',80,20,1200]],
   theory:'S4.3.1 对应成本报告。正式 BOM 按规则标准表核算。S2.2.1 涉及车检放行，不能用来推算扣分。\n练习中以外协单价为基准，自制材料和加工费取其 58%，工装费取 1,800 元。单件均价 = 自制比例 ×（自制单价 + 工装费 ÷ 件数）+ 外购比例 × 外协单价。Real-Case 假定实际只做 4 件，偏差超过 10% 提示答辩风险，未设官方扣分值。'},
  {id:'T03',step:'商业报告',title:'商业报告 · 75 分',subtitle:'每台变动成本 18 万元，卖几台回本？',
   view:'横轴为年销量，纵轴为万元，收入与总成本交点为盈亏平衡点',dial:'保本销量',rules:['S1.1','S3.1.1'],
   sliders:[['单车售价',15,60,30,' 万元'],['年销量',5,50,20,' 台'],['固定成本',80,300,180,' 万元',5]],
   presets:[['卖一台亏一台',16,20,180],['刚好保本',30,15,180],['扩大销量',30,35,180]],
   theory:'S1.1 列出静态分值。商业报告要说明市场能否消化保本销量。假定单车变动成本 18 万元，年利润 =（售价 − 18）× 年销量 − 年固定成本。保本台数向上取整。若售价不高于变动成本，增加销量也无法覆盖固定成本。图示范围为 0 至 50 台。'},
  {id:'T04',step:'车检放行',title:'三关集齐，才能上赛道',subtitle:'车检不计分，复检却会占用赛道时间',
   view:'三关盖章板与复检排队时间',dial:'额外排队',rules:['S2.2.1','S1.1'],
   sliders:[],presets:[['全部待检',0,0,0],['电气待复检',1,0,1],['全部通过',1,1,1]],
   theory:'S2.2.1 要求通过全部检查与测试并贴上合格标贴。这里将检查按主题分成三关，可分别标记，不规定实际顺序。高压与雨淋、噪声等按车型适用。每个未通过项假设需要一次复检，依次多排 15、40、25 分钟，最长的一项为瓶颈。未计维修和检查用时。'},
  {id:'T05',step:'赛季积分',title:'1,000 分，怎么分配精力？',subtitle:'快 0.2 秒，值得冒退赛风险吗？',
   view:'当前方案、稳健完赛和追求单圈三种方案的静态、短项和耐久相关期望分',dial:'赛季期望',rules:['S1.1','S2.2.1'],
   sliders:[['静态投入占比',0,100,35,'%'],['车检一次性通过率',0,100,90,'%'],['动态耐久完赛概率',0,100,85,'%']],
   presets:[['追快 0.2 s',15,60,45],['均衡投入',35,90,85],['零 DNF',40,100,100]],
   theory:'油车和电车按静态 325 分、动态 675 分演示。无人车静态上限 300 分，赛项构成不同。\n教学假设：静态投入达到 40% 时拿满静态分，超出后每多投入 1 个百分点，动态潜力减少 1/60。复检后仍有 60% 机会赶上动态赛，未通过不得出车。短项按 240 分估计，投入低于 35% 时将节省的资源用于提速，至 15% 时假设快 0.2 秒、多得 8 分。耐久及效率合计按 360 分乘完赛概率。两项再乘动态潜力和参赛概率。对照方案固定，期望分不代表官方计时换分。'}
 ];
 function initial(index){
  return {index,values:index===3?[1,0,0]:acts[index].sliders.map(row=>row[3])};
 }
 function project([share,pass,finish]){
  const access=(.6+.004*pass)*Math.min(1,(100-share)/60);
  const pace=8*Math.max(0,Math.min(1,(35-share)/20));
  const parts=[325*Math.min(1,share/40),(240+pace)*access,360*finish/100*access];
  return {parts,total:Math.round(parts[0]+parts[1]+parts[2])};
 }
 function sample({index,values}){
  const [a,b,c]=values;
  if(index===0){
   const weak=Math.min(...values);
   const score=Math.round(1.5*(.15*values.reduce((x,y)=>x+y)+.4*weak));
   const i=values.indexOf(weak);
   return {fault:!weak,metric:score+' / 150 pts',dial:score,unit:'满分 150',level:score/150,
    result:!b&&!c?'✕ 纯PPT无证据':!b?'缺少仿真验证':!c?'缺少实测验证':!a?'缺少设计目标':!values[3]?'迭代尚未闭环':'四段证据已接通',
    note:weak===100?'四项证据齐全。准备解释模型误差。':['先列出可测的验收指标。','用相同载荷和边界条件做仿真。','补上实测曲线，与预测值对照。','说明偏差如何改变下一版设计。'][i]};
  }
  if(index===1){
   const share=a/100,parts=[.58*c*share,c*(1-share),1800*share/b];
   const real=[parts[0],parts[1],1800*share/4];
   const cost=parts[0]+parts[1]+parts[2],actual=real[0]+real[1]+real[2];
   const delta=(cost/actual-1)*100,fault=Math.abs(delta)>10+1e-8;
   return {parts,real,cost,actual,fault,metric:cost.toFixed(1)+' 元/件',dial:delta.toFixed(1),unit:'偏差 %',level:Math.abs(delta)/100,
    result:fault?'Real-Case 扣分风险':'BOM 偏差在示例范围内',
    note:'现场按 4 件核算。'+(fault?'报告'+(delta<0?'低估':'高估')+'了单件成本，请核对摊销依据。':'试算警戒线为 ±10%，正式报告按标准表核算。')};
  }
  if(index===2){
   const variable=18,margin=a-variable,profit=margin*b-c,be=margin>0?c/margin:null;
   return {variable,profit,be,fault:profit<0,metric:(profit>0?'+':'')+profit+' 万元/年',
    dial:be===null?'无解':Math.ceil(be),unit:'台 / 年',level:be===null?0:b/be,
    result:profit===0?'收支平衡':profit>0?'盈利区间':'亏损预警',
    note:be===null?'单车贡献不为正，增加销量无法回本。':'每台贡献 '+margin+' 万元，'+(profit<0?'还需卖出 '+(Math.ceil(be)-b)+' 台。':'已覆盖全年固定成本。')};
  }
  if(index===3){
   const waits=[15,40,25].map((minutes,i)=>values[i]?0:minutes);
   const wait=waits[0]+waits[1]+waits[2],slow=waits.indexOf(Math.max(...waits));
   return {waits,fault:wait>0,metric:(a+b+c)+' / 3 关',dial:wait,unit:'分钟',level:wait/80,
    result:wait?'暂缓放行 · 排队 '+wait+' 分钟':'全部通过 · 可放行',
    note:wait?'瓶颈为'+gates[slow]+'，预计多等 '+waits[slow]+' 分钟。':'确认已贴合格标贴。检查项目按车型适用。'};
  }
  const rows=[project(values),project(acts[4].presets[2].slice(1)),project(acts[4].presets[0].slice(1))];
  const total=rows[0].total,gap=rows[1].total-total;
  return {rows,fault:total<=rows[2].total,metric:total+' / 1,000',dial:total,unit:'期望分',level:total/1000,
   result:gap?'比稳健完赛少 '+gap+' 分':'稳健完赛，保住耐久收益',
   note:'静态上限为油电组 325 分、无人车组 300 分。图按油电组估算，快 0.2 秒假设多得 8 分。'};
 }
 return {acts,gates,initial,sample};
})();
