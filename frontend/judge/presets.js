const judgeSteps=['01 150 分六维配分雷达图','02 论断-仿真-台架-赛道四级证据链','03 裁判三连追问压力得分','04 15 分钟答辩节奏与资料清单','05 设计答辩演练双人签核'];
const judgeInputs=[
 [['architecture','总体架构'],['chassis','机械底盘'],['power','动力电控'],['production','制造工艺'],['testing','测试验证'],['team','表达协作']],
 [['claim','论断'],['simulation','仿真'],['bench','台架'],['track','赛道']],
 [['choice','为什么选这方案'],['limit','失效边界与权衡'],['feedback','实测怎么反推设计']],
 [['opening','开场'],['proposal','方案'],['validation','验证'],['questions','问答'],['pages','核心图册'],['attachments','证据附件']]
];
const judgePresets={
 rookie115:{name:'新队稳拿 115+ 分防线',target:115,threshold:70,
  defaults:{architecture:21,chassis:20,power:19,production:18,testing:19,team:20,
   claim:95,simulation:80,bench:75,track:50,choice:8,limit:7,feedback:6,
   opening:1,proposal:5,validation:4,questions:5,pages:12,attachments:90}},
 finalist138:{name:'强队冲刺 138+ 分决赛答辩',target:138,threshold:90,
  defaults:{architecture:24,chassis:23,power:23,production:22,testing:24,team:23,
   claim:100,simulation:95,bench:95,track:90,choice:10,limit:9,feedback:9,
   opening:1,proposal:4,validation:5,questions:5,pages:18,attachments:100}}
};
