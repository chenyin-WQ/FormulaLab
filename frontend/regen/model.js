function evaluateRegen(s,p){
 const amps=1000*s.power/s.voltage;
 const ah=1000*s.capacity/s.voltage;
 const rate=s.power/s.capacity;
 const margin=420-s.voltage-.15*amps;
 // I 曲线取静态后轴 54%，质心高 / 轴距 = 0.18。
 const ideal=54-18*s.decel;
 const limit=ideal-2;
 const rearHyd=(100-s.front)*(100-s.electric)/100;
 const rearElec=s.electric*p.eRear;
 const rear=rearHyd+rearElec;
 const headroom=500-s.delay;
 // 等效制动时间内同时受电机峰值、转换效率和回充限值约束。
 const input=Math.min(p.peak,s.power*100/s.eff)*s.minutes/60;
 const recovered=input*s.eff/100;
 const percent=100*recovered/s.capacity;
 const rise=(input-recovered)*3600*.25/50;
 const stages=[rate<=Math.min(2,p.target)&&margin>=0&&s.power<=p.peak,
  rear<=limit+1e-9,s.exit>=5&&s.delay<=450,s.eff>=55&&s.eff<=85&&rise<=8+1e-9];
 stages.push(stages.every(Boolean));
 return {amps,ah,rate,margin,ideal,limit,rearHyd,rearElec,rear,headroom,input,recovered,percent,rise,stages};
}
function validRegenCode(value){
 return typeof value==='string'&&/^[A-Za-z0-9\u3400-\u9fff][A-Za-z0-9\u3400-\u9fff_.-]{0,47}$/.test(value);
}
