function validAutonomousCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
const ASSI_STATES={
 OFF:'熄灭（手动/断电）',READY:'黄灯常亮（AS Ready）',DRIVING:'黄灯闪烁（AS Driving）',
 EMERGENCY:'蓝灯闪烁（AS Emergency）',FINISHED:'蓝灯常亮（AS Finished）'
};
function evaluateAutonomous(s){
 const reactionM=s.cruiseMs*(s.ebsMs/1000),brakingM=s.cruiseMs**2/Math.max(2,2*s.ebsDecel);
 const stopDistM=reactionM+brakingM,lookaheadMarginM=s.lidarRangeM-stopDistM;
 const s0OK=s.lidarRangeM>=stopDistM*1.4&&s.lidarFovDeg>=90&&s.camFovDeg>=60;
 const ebsMsOk=s.ebsMs<=200,decelOk=s.ebsDecel>10,gradeOk=!!s.holdOk&&s.gradePct>=15;
 const s1OK=ebsMsOk&&decelOk&&gradeOk;
 const tMaxS=1.5*s.tMinS,penalizedT=s.tYourS+s.conesHit*2,speedOk=s.avgSpeedMs>=1.5;
 const rawScore=penalizedT<tMaxS?255*(tMaxS/penalizedT-1)/(tMaxS/s.tMinS-1)+70:70;
 const score=speedOk?Math.min(325,Math.max(0,rawScore)):70*(s.avgSpeedMs/1.5);
 const s2OK=speedOk&&penalizedT<tMaxS;
 const safeEmergency=s.asState==='EMERGENCY'?!s.sdcClosed:true;
 const opsReady=!!s.asmsOn&&!!s.ebsArmed&&!!s.asrEsoPresent;
 const s3OK=opsReady&&safeEmergency,allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {reactionM,brakingM,stopDistM,lookaheadMarginM,ebsMsOk,decelOk,gradeOk,tMaxS,penalizedT,
  speedOk,rawScore,score,safeEmergency,opsReady,s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
