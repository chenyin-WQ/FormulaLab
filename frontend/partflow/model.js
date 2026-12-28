function validCode(value){
 return typeof value==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(value);
}
function inspect(part,s){
 const [lo,hi]=part.shafts[s.fit],min=-hi,max=part.T-lo,clearance=s.hole-s.shaft;
 const holeOK=s.hole>=0&&s.hole<=part.T,shaftOK=s.shaft>=lo&&s.shaft<=hi;
 const verdict=clearance<min?'装不进风险':clearance>max?'旷量超限':holeOK&&shaftOK?'合规':'单件超差';
 const checks=part.rules.map(([,test])=>test(s));
 const threshold=part.T/10;
 return {lo,hi,min,max,clearance,holeOK,shaftOK,verdict,checks,threshold,
  stages:[checks.every(Boolean),checks.every(Boolean),s.confirmed,holeOK&&shaftOK,s.resolution<=threshold]};
}
