const compSteps=['01 三点弯 EI 等效','02 对称铺层检查','03 芯材剪切校核','04 真空袋与配比','05 试件与签核'];
const compLayups={
 sym_qi:['[0/45/-45/90]s 准各向同性对称',true],
 sym_090:['[0/90/0]s 正交对称',true],
 asym:['[0/0/45/90] 非对称反例',false]
};
const compPresets={
 compMono:{
  name:'单体壳侧防撞夹层',sub:'T700 + 20 mm 铝蜂窝 · 目标 ≥ 1.702e9 N·mm²',eiTarget:1.702e9,
  defaults:{pliesPerSide:4,plyMm:0.22,efGpa:70,coreMm:20,widthMm:275,symLayup:'sym_qi',
   loadN:12000,spanMm:400,coreTauMpa:2.2,dryFabricG:650,vfPct:55,vacKpa:92,cureTempC:85}
 },
 compWing:{
  name:'空动主翼/端板夹层',sub:'T300 + 10 mm PMI 泡沫 · 目标 ≥ 3.00e8 N·mm²',eiTarget:3e8,
  defaults:{pliesPerSide:3,plyMm:0.20,efGpa:58,coreMm:10,widthMm:250,symLayup:'sym_090',
   loadN:2800,spanMm:400,coreTauMpa:1.5,dryFabricG:320,vfPct:52,vacKpa:90,cureTempC:70}
 }
};
