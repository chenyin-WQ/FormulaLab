function validCostbomCode(v){
 return typeof v==='string'&&/^[\u3400-\u4dbf\u4e00-\u9fffA-Za-z0-9_-]{1,48}$/.test(v);
}
function evaluateCostbom(s){
 const budgetMarginUsd=s.budgetUsd-s.totalCostUsd;
 const budgetUtilPct=s.totalCostUsd/Math.max(100,s.budgetUsd)*100;
 const s0OK=s.totalCostUsd<=s.budgetUsd;
 const makeUnitVar=s.matUnitUsd+s.cncHrsPerUnit*s.rateUsdHr;
 const makeTotal=s.qty*makeUnitVar+s.fixtureUsd,buyTotal=s.qty*s.buyUnitUsd;
 const savingsUsd=buyTotal-makeTotal;
 const breakevenQty=s.buyUnitUsd>makeUnitVar?s.fixtureUsd/(s.buyUnitUsd-makeUnitVar):999;
 const s1OK=savingsUsd>=0;
 const shopUtilPct=s.totalShopHrs/Math.max(10,s.teamCapHrs)*100;
 const s2OK=s.totalShopHrs<=s.teamCapHrs;
 const penaltyPts=Math.min(70,s.lateDays*10),dq=s.lateDays>7;
 const s3OK=s.bomCoveragePct>=95&&s.lateDays===0;
 const allPass=s0OK&&s1OK&&s2OK&&s3OK;
 return {budgetMarginUsd,budgetUtilPct,makeUnitVar,makeTotal,buyTotal,savingsUsd,breakevenQty,
  shopUtilPct,penaltyPts,dq,s0OK,s1OK,s2OK,s3OK,allPass,stages:[s0OK,s1OK,s2OK,s3OK,allPass]};
}
