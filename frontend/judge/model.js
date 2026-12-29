function evaluateJudge(s,{target,threshold}){
 const [scores,chain,drill,materials]=judgeInputs.map(group=>group.map(([key])=>s[key]));
 const minutes=materials.slice(0,4);
 const sum=values=>values.reduce((a,b)=>a+b,0);
 const total=sum(scores),support=sum(chain)/4,time=sum(minutes);
 const weakest=judgeInputs[0].filter((_,i)=>scores[i]===Math.min(...scores)).map(([,label])=>label);
 const issues=[
  total<target?'总分还差 '+(target-total)+' 分':'',
  !s.bench||!s.track?'补齐台架和赛道实测':support<threshold?'四级平均支撑率不足':'',
  drill.some(v=>v<6)?'追问低于 6 分':'',
  time>15?'总时长超限':s.questions<4?'问答不足 4 分钟':!s.pages?'缺少核心图册':s.attachments<90?'证据附件不足 90%':''
 ];
 const stages=issues.map(msg=>!msg);
 stages.push(stages.every(Boolean));
 issues.push(judgeSteps.slice(0,4).filter((_,i)=>!stages[i]).join('、'));
 return {scores,chain,drill,minutes,total,target,threshold,support,time,weakest,issues,stages,
  pages:s.pages,attachments:s.attachments,passed:stages.filter(Boolean).length};
}
function judgeSignature({round,owner,reviewer}){
 const person=v=>typeof v==='string'&&/^[\u3400-\u9fffA-Za-z0-9_][\u3400-\u9fffA-Za-z0-9_-]{0,47}$/.test(v);
 return [/^[1-9]\d{0,5}$/.test(round),person(owner),person(reviewer)&&owner.toLowerCase()!==reviewer.toLowerCase()];
}
