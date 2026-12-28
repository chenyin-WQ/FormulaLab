function validStaticCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateStatic(s){
 const designPts=s.arch+s.susp+s.chassis+s.power+s.verify+s.mfg;
 const s0Checks=[designPts>=85,s.verify>=15];
 const bomTotalK=s.bomChassis+s.bomSusp+s.bomPower+s.bomAero;
 const latePenalty=Math.min(70,s.lateDays*10),dqRisk=s.lateDays>7;
 const costNetPts=dqRisk?0:Math.max(0,s.costBasePts-latePenalty);
 const s1Checks=[!dqRisk,s.lateDays<=2];
 const margin=s.unitPrice-s.unitCost;
 const qBe=margin>0?s.fixedInvest/margin:Infinity;
 const netProfit=s.volume*margin-s.fixedInvest;
 const s2Checks=[margin>0,s.volume>=qBe];
 const staticTotal=designPts+costNetPts+s.bizScore,seasonTotal=staticTotal+s.dynamicPts;
 const s3Checks=[seasonTotal>=500];
 const docsOk=!!(s.docSes&&s.docIad&&s.docEsf&&s.docCost&&s.docDesign&&s.docBpp);
 const s4Checks=[docsOk];
 const stages=[s0Checks,s1Checks,s2Checks,s3Checks,s4Checks].map(checks=>checks.every(Boolean));
 return {designPts,bomTotalK,latePenalty,dqRisk,costNetPts,margin,qBe,netProfit,staticTotal,
  seasonTotal,docsOk,s0Checks,s1Checks,s2Checks,s3Checks,s4Checks,stages};
}
