// Quasi-static elastic budget. Input distances in mm except effective arm h (m).
const rollLimits={g:[0,3.2],spring:[25,110],bar:[0,250],track:[850,1500],ratio:[.25,1.3],mass:[35,95]};
const gravity=9.81,armHeight=.28,unsprung=10;
function rollDefault(){
 return {g:1,front:{spring:60,bar:80,track:1200,ratio:pose(350,.68,0).ratio,mass:60},
 rear:{spring:55,bar:60,track:1150,ratio:.7,mass:65}};
}
function rollCheck(k,x){
 const [lo,hi]=rollLimits[k];
 if(!Number.isFinite(x)||x<lo||x>hi)throw RangeError('参数无效或超出教学范围：'+k);
}
function trialSpring(v){
 rollCheck('mass',v.mass);rollCheck('ratio',v.ratio);
 const exact=v.mass*(2*Math.PI*3)**2/(1000*v.ratio**2);
 return {exact,trial:exact<25||exact>110?null:Math.round(exact)};
}
function rollSolve(input){
 rollCheck('g',input.g);
 const axes=[input.front,input.rear].map((v,i)=>{
  for(const k of ['spring','bar','track','ratio','mass'])rollCheck(k,v[k]);
  const t=v.track/1000,kw=v.spring*v.ratio**2;
  const springRad=2*1000*kw*(t/2)**2,barRad=v.bar/rad,K=springRad+barRad;
  return {name:i?'后':'前',t,kw,hz:Math.sqrt(1000*kw/v.mass)/(2*Math.PI),bookMR:1/v.ratio,
   target3Hz:trialSpring(v),springRad,barRad,K,perDeg:K*rad,staticN:(v.mass+unsprung)*gravity};
 });
 const sprung=2*(input.front.mass+input.rear.mass),totalK=axes[0].K+axes[1].K;
 const unitMoment=sprung*gravity*armHeight,demand=unitMoment*input.g;
 for(const a of axes){
  a.share=a.K/totalK;
  a.limitG=a.staticN*a.t/(unitMoment*a.share);
 }
 const limitG=Math.min(...axes.map(a=>a.limitG)),beyond=input.g>limitG+1e-10;
 const state=beyond?'越界':input.g>=limitG-1e-10?'临界':'接地假设内';
 const shownG=state==='接地假设内'?input.g:limitG,M=unitMoment*shownG,phi=M/totalK;
 for(const a of axes){
  a.M=a.K*phi;
  a.transfer=a.M/a.t;
  a.inner=Math.abs(a.staticN-a.transfer)<1e-8?0:a.staticN-a.transfer;
  if(a.inner<0)throw Error('内轮已卸载，停止计算');
  a.outer=a.staticN+a.transfer;
  a.difference=2*a.transfer;
  a.wheelMM=1000*a.t*phi/2;
  a.springMM=a.wheelMM/a.bookMR;
 }
 const ratio=Math.min(input.front.track,input.rear.track)/Math.max(input.front.track,input.rear.track);
 const budget={shownG,M,phi,deg:phi/rad,axes,forceResidual:axes.reduce((s,a)=>s+a.inner+a.outer-2*a.staticN,0),
  momentResidual:axes.reduce((s,a)=>s+(a.outer-a.inner)*a.t/2,0)-M};
 return {sprung,totalK,demand,limitG,state,ratio,trackOK:ratio>=.75,
  first:axes.filter(a=>Math.abs(a.limitG-limitG)<1e-9).map(a=>a.name).join('、'),
  actualCase:beyond?null:budget,boundary:beyond?budget:null};
}

