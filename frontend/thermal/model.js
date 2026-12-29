function validThermalCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateThermal(s){
 const iCellA=s.rmsCurrentA/Math.max(1,s.parallelN);
 const heatW=s.cellCount*iCellA*iCellA*(s.cellResMohm/1000),heatKW=heatW/1000;
 const s0OK=heatKW<=4;
 const mdotKgS=s.flowRate*s.density,deltaTC=heatW/Math.max(1,mdotKgS*s.fluidCp);
 const maxDt=s.packMode==='air'?20:8,s1OK=deltaTC<=maxDt;
 const conductance=Math.max(5,s.htcWPerK);
 const tSteadyC=s.ambientC+heatW/conductance,tauS=s.thermalMassKJ*1000/conductance;
 const tPeakC=s.ambientC+(tSteadyC-s.ambientC)*(1-Math.exp(-s.enduranceMin*60/tauS));
 const s2OK=tPeakC<=60;
 const reqKW=heatKW*1.25,marginPct=(s.radCapKW-heatKW)/Math.max(.1,heatKW)*100;
 const s3OK=s.radCapKW>=reqKW,allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {iCellA,heatW,heatKW,mdotKgS,deltaTC,maxDt,tSteadyC,tauS,tPeakC,reqKW,marginPct,
  s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
