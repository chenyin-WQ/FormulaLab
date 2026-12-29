// 每条路径的前三站合计 30 分钟。跨部门练习分别记录。
function roleTrack(name, rows){
 return {name, steps:rows.map(([href,title,goal,minutes],i)=>({
  href,title,goal,minutes,tier:i<3?'速通':'进阶'
 }))};
}
const roleTracks=[
 roleTrack('车架结构',[
  ['frame-order.html','车架设计顺序','排出从车手坐姿到定管的顺序',10],
  ['atlas.html','车架规则图谱','找出主环与前环的尺寸基准',12],
  ['template.html','座舱检测板','找出检测板通过时的干涉点',8],
  ['materials.html','材料与等效','比较不同管材的截面性能',10],
  ['ses-atlas.html','SES 图谱','把结构等效证据对应到车架部位',12],
  ['machining-atlas.html','机加工图谱','为连接件选定加工基准',10],
  ['stiffness.html','扭刚与疲劳','读出扭矩变化对应的扭转角',15],
  ['weldjig.html','焊接夹具','安排定位与点焊顺序',12]
 ]),
 roleTrack('悬架操稳',[
  ['vd-anim.html','车辆动力学影院','说明转弯时载荷向哪侧转移',10],
  ['vehicle-atlas.html','整车规则图谱','定位轮距与轴距的测量点',8],
  ['suspension.html','双叉臂硬点','移动硬点并观察外倾角变化',12],
  ['suspension.html#roll','侧倾与轮荷','比较前防倾杆调整前后的内轮载荷',10],
  ['steering.html','转向几何','比较内外轮转角差',10],
  ['tire.html','轮胎特性','找出侧向力峰值对应的侧偏角',12],
  ['damper.html','减振器阻尼','区分压缩和回弹曲线',10],
  ['setup.html','赛道调校','记录一次前束调整的效果',15],
  ['weight.html','角重配平','用四轮称重结果计算交叉配重',10]
 ]),
 roleTrack('燃油动力',[
  ['cv-anim.html','燃油动力影院','沿气流方向梳理进排气部件',8],
  ['intake.html','进气与喷油','观察限流对进气量的影响',12],
  ['powertrain.html','动力冷却','判断冷却能力能否覆盖热负荷',10],
  ['cooling.html','风道与风扇','找出风扇与风道的工作点',12],
  ['gearbox.html','齿比与换挡','对比相邻挡位的轮上牵引力',10],
  ['dynoecu.html','测功与标定','从测功曲线读出峰值扭矩转速',15],
  ['brake.html','制动液压','追踪踏板力到轮端制动力的传递',10]
 ]),
 roleTrack('电车三电与无人',[
  ['ev-anim.html','电驱系统影院','画出从电池到电机的能量路径',10],
  ['evpack.html','电池成组','比较串并联对电压和容量的影响',12],
  ['electronics.html','低压电控','识别传感器信号的输入端',8],
  ['harness.html','线束设计','核对支路电流与线径选择',10],
  ['safety.html','安全回路','在仿真中识别故障锁存状态',15],
  ['thermal.html','电池热管理','对比不同散热条件下的最高温度',12],
  ['regen.html','制动回收','比较回收强度与回收能量',10],
  ['autonomous.html','无人驾驶','串起感知、规划和控制流程',15]
 ]),
 roleTrack('空气动力',[
  ['aero-anim.html','空气动力影院','辨认前翼、底板和尾翼的作用',8],
  ['aero.html','空动套件','比较不同设定的下压力与阻力',12],
  ['composites.html','复材夹层','观察芯材厚度对弯曲刚度的影响',10],
  ['tt-atlas.html','空套规则图谱','核对翼面允许的布置范围',12],
  ['machining-atlas.html','机加工图谱','为翼架安装孔选择定位基准',10],
  ['weight.html','整车称重','判断加装尾翼后的轴荷变化',10]
 ]),
 roleTrack('车检与静态运营',[
  ['static-anim.html','静态赛影院','列出各静态项目要准备的材料',10],
  ['scrut-anim.html','车检影院','按检查顺序整理随车物品',10],
  ['scoring-sim.html','计分模拟','比较单项成绩变化对总分的影响',10],
  ['cheat-sheet.html','规则速查','查出一项车检要求并记录出处',5],
  ['class-diff.html','组别差异','区分燃油与电车的专属检查项',8],
  ['judge.html','设计答辩','用测试证据解释一项设计取舍',15],
  ['costbom.html','成本与 BOM','核对零件数量和成本小计',12],
  ['pitops.html','P 房运维','排练耐久换手的岗位分工',10],
  ['testing.html','赛道测试','为一次对照测试选定记录指标',12]
 ])
];
