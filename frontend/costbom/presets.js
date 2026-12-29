const costbomSteps=['01 整车成本预算','02 自制 vs 外购','03 车间加工工时','04 BOM 与迟交审计','05 成本答辩签核'];
const costbomPresets={
 firstYearCv:{
  name:'新队油车稳健方案',sub:'预算 $14,000 · 自制 4 件省 $190 · 0 天迟交',
  defaults:{totalCostUsd:12800,budgetUsd:14000,qty:4,buyUnitUsd:420,matUnitUsd:95,cncHrsPerUnit:5.5,
   rateUsdHr:45,fixtureUsd:180,teamCapHrs:320,totalShopHrs:245,bomCoveragePct:98,addendumItems:4,lateDays:0}
 },
 topTeamEv:{
  name:'强队电车深度自制',sub:'预算 $22,000 · 自制 8 件省 $1,680 · 0 天迟交',
  defaults:{totalCostUsd:20400,budgetUsd:22000,qty:8,buyUnitUsd:680,matUnitUsd:140,cncHrsPerUnit:4.5,
   rateUsdHr:48,fixtureUsd:320,teamCapHrs:480,totalShopHrs:410,bomCoveragePct:99,addendumItems:6,lateDays:0}
 }
};
