function validTestCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function scoreLinear(t,tMin,ratio,variable,base){
 const tMax=tMin*ratio;
 if(t>tMax)return base;
 const R=(tMax/t-1)/(ratio-1);
 return Math.min(variable+base,base+variable*Math.max(0,R));
}
function scoreSq(t,tMin,ratio,variable,base){
 const tMax=tMin*ratio;
 if(t>tMax)return base;
 const R2=((tMax/t)**2-1)/(ratio**2-1);
 return Math.min(variable+base,base+variable*Math.max(0,R2));
}
function evaluateTesting(s,mode){
 const tAcc=s.accT+2*s.accDoo,tSkid=s.skidT+2*s.skidDoo,
       tAuto=s.autoT+2*s.autoDoo,tEndur=s.endurT+2*s.endurDoo;
 const cv=mode==='cvev';
 const ptsAcc=cv?scoreLinear(tAcc,s.accMin,1.5,71.5,3.5):scoreLinear(tAcc,s.accMin,1.5,95,5);
 const ptsSkid=cv?scoreSq(tSkid,s.skidMin,1.25,47.5,2.5):scoreSq(tSkid,s.skidMin,1.5,142.5,7.5);
 const ptsAuto=cv?scoreLinear(tAuto,s.autoMin,1.45,142.5,7.5):scoreLinear(tAuto,s.autoMin,1.45,120,5);
 const ptsEndur=cv?scoreLinear(tEndur,s.endurMin,1.5,250,50):scoreLinear(tEndur,s.endurMin,1.5,255,70);
 const maxDynamic=cv?575:700,dynamicTotal=ptsAcc+ptsSkid+ptsAuto+ptsEndur;
 const s0Checks=[dynamicTotal>=300];
 const gComb=Math.hypot(s.latG,s.lonG),skidG=2.012*17.10/Math.max(1,s.skidT*s.skidT);
 const s1Checks=[gComb<=s.tireMu];
 const timeRatio=s.endurT/s.endurMin,evNetKwh=Math.max(0,s.evKwh-.9*s.evRegen);
 const s2Checks=[s.swapMin<=3,timeRatio<=1.333,s.fuelL100<=26];
 const crownDelta=s.tMid-(s.tIn+s.tOut)/2,camberDelta=s.tIn-s.tOut;
 const crownNote=crownDelta>8?'胎压偏高（中温高）':crownDelta< -8?'胎压偏低（肩温高）':'胎压均衡';
 const camberNote=camberDelta>12?'负外倾偏大':camberDelta<0?'负外倾不足':'外倾合理';
 const s3Checks=[Math.abs(crownDelta)<=8,camberDelta>=0&&camberDelta<=12];
 const s4Checks=[s0Checks,s1Checks,s2Checks,s3Checks].map(c=>c.every(Boolean));
 const s4OK=s4Checks.every(Boolean),stages=[...s4Checks,s4OK];
 return {tAcc,tSkid,tAuto,tEndur,ptsAcc,ptsSkid,ptsAuto,ptsEndur,maxDynamic,dynamicTotal,
  gComb,skidG,timeRatio,evNetKwh,crownDelta,camberDelta,crownNote,camberNote,
  s0Checks,s1Checks,s2Checks,s3Checks,s4Checks,s4OK,stages};
}
