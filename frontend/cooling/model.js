function validCoolingCode(v){
 return typeof v==='string' && /^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateCooling(s){
 const rho=1.15, cp=1005;
 const coreAreaM2=(s.coreWmm/1000)*(s.coreHmm/1000);
 // 风道尺寸、入口平均风速和风扇参数均按单侧给出，热负荷按整车计。
 const coreCount=s.coreCount ?? 1;
 const inletAreaM2=s.ductInletCm2/10000;
 const mdotAirKgS=Math.max(0.05,rho*coreCount*Math.max(s.fanFlowM3s,inletAreaM2*s.airSpeedMs));
 const airDeltaTC=s.heatKW*1000/(mdotAirKgS*cp);
 const airOutletC=s.ambientC+airDeltaTC;
 const s0OK=s.inletCoolantC<=s.coolantLimitC && airDeltaTC<=45 && airOutletC<s.inletCoolantC;

 const inletRatio=inletAreaM2/Math.max(0.005,coreAreaM2);
 const outletRatio=s.ductOutletCm2/Math.max(10,s.ductInletCm2);
 const s1OK=inletRatio>=0.35 && inletRatio<=0.75 && outletRatio>=1.15 && outletRatio<=1.90;

 const faceVelMs=s.fanFlowM3s/Math.max(0.005,coreAreaM2);
 const dpRatio=s.dpCorePa/Math.max(50,s.fanStallPa);
 const s2OK=faceVelMs>=3 && faceVelMs<=9.5 && dpRatio<=0.85;

 const fanHeatKW=rho*coreCount*s.fanFlowM3s*cp*Math.max(0,s.coolantLimitC-s.ambientC)*0.62/1000;
 const idleReqKW=s.heatKW*0.38;
 const fanMarginPct=(fanHeatKW/Math.max(0.1,idleReqKW)-1)*100;
 const s3OK=fanHeatKW>=idleReqKW && coreCount*s.fanPowerW<=250;
 const allPass=s0OK && s1OK && s2OK && s3OK;
 return {rho,cp,coreAreaM2,mdotAirKgS,airDeltaTC,airOutletC,inletRatio,outletRatio,faceVelMs,dpRatio,
  fanHeatKW,idleReqKW,fanMarginPct,s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
