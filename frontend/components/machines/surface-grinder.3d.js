machine3DRegistry['surface-grinder'] = (ctx) => {
  const {assembly,emit,cad,prefab,model,pose,X,Z,O}=ctx;
  const {unit,focus}=assembly([[0,-12,0],[-16,0,0],[0,6,12],[0,0,-16],[12,9,5],[18,0,0],[0,0,18]],[-26,20]);
  const [base,table,chuck,column,head,controls,shield]=Array.from({length:7},(_,i)=>unit(i));
  cad.bed(base,56,24,36,0,'enamel','iron');
  emit(base,[['cb','blue',0,12,18,32,18,2,1],['cb','iron',0,22,0,59,4,30,1],
    ['b','black',0,12,19.2,0.4,17,0.4]]);
  for(const k of [-1,1]){
    emit(base,[['cb','black',k*23,2,0,8,4,38,1],['b','chrome',k*3,14,20,1,6,1]]);
    prefab.bellows(table,k*27,26,0,12,4,23,9,'x');
    emit(table,[['cb','steel',k*26,30,2,3,4,19,0.5],['c','black',k*26,32,8,0.8,1,O,6]]);
    emit(chuck,[['cb','iron',k*16,35,2,2,3,13,0.4],['c','chrome',k*16,36.4,2,0.8,.4,O,6]]);
  }
  cad.tTable(table,27,54,24,5);
  emit(chuck,[['cb','iron',0,31,2,39,2,16,0.5],['cb','steel',0,33.4,2,37,3.2,15,0.5]]);
  for(let x=-14;x<=14;x+=2) emit(chuck,[['b','brass',x,35,2,0.35,0.12,14]]);
  const washer=unit(2),green=unit(2),red=unit(2),throwArr=unit(2);
  emit(washer,[['b','chrome',0,35.9,2,12,1.8,4.8]]);
  const skin=unit(2);
  emit(skin,[['b','steel',6,36.9,2,12,.2,4.8]]);
  emit(green,[['s','green',12,33,10,1.25]]);
  emit(red,[['s','ruby',12,33,10,1.45]]);
  cad.arrow(throwArr,[[3,37,4],[19,46,16],[32,44,23]],'ruby',0.8);
  emit(column,[['cb','enamel',0,39,-16,20,55,15,2],['cb','blue',0,66,-16,22,4,17,1],
    ['b','iron',0,47,-8,15,36,2],['c','chrome',0,47,-6,1.4,36]]);
  for(const k of [-1,1]) emit(column,[['cb','steel',k*7,47,-6,3,36,3,0.4]]);
  emit(head,[['cb','blue',0,49,-5,20,17,10,1.5],['c','iron',0,44,-3,5,9,Z],
    ['c','steel',0,44,1,3,8,Z],['cb','enamel',0,53,2,19,4,10,1],
    ['cb','enamel',-8.5,47,2,2,10,9,0.7],['cb','enamel',8.5,47,2,2,10,9,0.7],
    ['p','blue',[[10,54,-4],[15,53,2],[14,42,3],[9,39,3]],0.8],
    ['c','brass',9,39,3,1,3,Z]]);
  const wheel=unit(4);
  emit(wheel,[['r','white',0,0,0,7,2,5,Z],['c','steel',0,0,3,3,1,Z],['c','black',0,0,4,1.5,1,Z,6]]);
  for(let i=0;i<6;i++) emit(wheel,[['c','chrome',2.3*Math.cos(i*Math.PI/3),2.3*Math.sin(i*Math.PI/3),3.7,0.35,0.4,Z]]);
  const dresser=unit(4);
  emit(dresser,[['cb','iron',-21,32,2,4,5,5,.5],['c','brass',-21,36,2,1,4],['s','ruby',-21,38.5,2,.5]]);
  const sparks=unit(4);
  cad.sparks(sparks,0,36.8,4,1,24);
  cad.guard(shield,0,41,14,47,18,0.7);
  prefab.handwheel(controls,-15,20,22,6,Z);
  prefab.handwheel(controls,12,20,22,5,Z);
  prefab.buttonBox(controls,24,16,20,O,true,false);
  prefab.beacon(controls,6,68,-16,'green');
  for(const [g,i] of [[chuck,1],[green,1],[red,1],[head,3],[wheel,3],[column,0],[sparks,5]]) g.part=i;
  const partAnchors=[[base,[0,12,0]],[table,[0,27,0]],[chuck,[0,35,2]],[column,[0,49,-16]],[head,[0,44,2]],[controls,[15,20,22]],[shield,[0,41,14]]];
  model.update=(s,t)=>{
    const {x=0,feed=0,spin=0,cut=0,slip=0}=s;
    table.matrix=chuck.matrix=green.matrix=red.matrix=pose(x,0,0);
    head.matrix=pose(0,2-feed,0);
    wheel.matrix=pose(0,46-feed,2,0,0,spin);
    washer.matrix=pose(x+18*slip,8*slip,14*slip,18*slip,0,-24*slip);
    dresser.matrix=pose(x+21*(s.dress||0),0,5*((s.sweep||0)-.5));
    washer.visible=!s.process || s.progress>=.32;
    skin.visible=washer.visible && cut<12;
    skin.matrix=washer.matrix.translate(-6,0,0).scale(Math.max(.001,1-cut/12),1,1);
    red.visible=throwArr.visible=!!s.fault;
    green.visible=!!s.mag;
    sparks.visible=!!s.grind;
    shield.visible=!s.process || s.step<2 || s.step>4;
    model.target=[0,38,2];
    const parts=[partAnchors[0],partAnchors[2],[washer,[0,37,2]],[wheel,[0,0,0]],
      [dresser,[-21,38.5,2]],[head,[9,39,3]],partAnchors[6]];
    focus(s,parts,[parts[3],parts[4],parts[1],parts[3],[wheel,[0,-7,0]],parts[2]]);

  };
};
