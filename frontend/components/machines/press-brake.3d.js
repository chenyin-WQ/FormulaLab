machine3DRegistry['press-brake'] = (ctx) => {
  const {assembly, emit, cad, prefab, model, pose, X, Z, O} = ctx;
  const {unit, focus} = assembly([[-20,0,0],[0,18,0],[0,9,9],[0,-5,12],[0,0,-18],[18,0,8],[0,0,22]],[-28,16]);
  const [frame, drive, ram, die, stop, panel, sheet] = Array.from({length:7},(_,i)=>unit(i));
  cad.bed(frame,76,24,32,0,'enamel','steel');
  for (const k of [-1,1]) {
    const x=34*k;
    emit(frame,[
      ['cb','enamel',x,43,-11,8,54,13,2],['cb','enamel',x,65,0,8,17,30,2],
      ['cb','enamel',x,23,0,8,11,30,2],['cb','blue',x,43,-4,6,29,3,1],
      ['cb','steel',x,52,9,5,22,4,0.6],['b','chrome',x,52,11.2,2,20,0.5],
      ['cb','black',x,2,0,10,4,36,1],['b','yellow',x,24,15.2,7,3,0.5]
    ]);
    for(const y of [20,26,60,69]) emit(frame,[['c','chrome',x,y,15.4,0.85,1,Z,6]]);
    prefab.hydraulicCyl(drive,26*k,70,4,4.5,15,0);
    emit(ram,[['c','chrome',26*k,63.5,4,2.05,14]]);
    emit(drive,[['p','black',[[26*k,77,4],[26*k,81,4],[18*k,81,-8],[18*k,72,-10]],0.65],
      ['cb','iron',26*k,61,4,12,3,12,0.7]]);
    emit(stop,[['b','chrome',k*20,28,-13,2,3,21],['cb','steel',k*20,31,-14,6,4,5,0.5],
      ['b','brass',k*20,31,-12,4,2,2]]);
    emit(die,[['b','steel',0,28,4+k*3.6,60,4,2],
      ['b','chrome',0,28.25,4+k*1.47,60,.24,4.1,[-k*54,0,0]]]);
  }
  emit(frame,[['cb','enamel',0,68,-3,68,12,14,1.5],['b','blue',0,69,4.2,41,4,0.6]]);
  emit(stop,[['cb','iron',0,29,-14,56,4,4,0.6]]);
  emit(die,[['cb','iron',0,25,4,65,3,11,0.5]]);
  emit(ram,[['cb','blue',0,50,4,65,13,10,1],['b','yellow',0,46,9.2,62,2,0.5],
    ['cb','iron',0,42,4,60,4,7,0.5],['cb','steel',0,39,4,58,4,2.5,0.4],
    ['cb','steel',0,37,4,58,2,1.8,0.4],['cb','chrome',0,35.5,4,58,2,.26,.08]]);
  for(let x=-27;x<=27;x+=6) emit(ram,[['cb','steel',x,42,7.6,5.6,3,1,0.2],
    ['c','black',x,42,8.3,0.65,0.6,Z,6],['b','black',x,46,9.6,2,2,0.3,[0,0,25]]]);
  prefab.gauge(drive,0,68,7,4,Z);
  prefab.beacon(drive,34,74,0,'green');
  emit(panel,[['p','iron',[[36,64,0],[44,64,0],[44,64,16],[44,56,16]],1.2],
    ['p','black',[[33,5,14],[28,1,24],[12,1,28]],0.55]]);
  prefab.cncPanel(panel,44,52,16,90);
  const pedal=unit(5);
  prefab.footPedal(pedal,12,0,32,O,false);
  const leafL=unit(6), leafR=unit(6), danger=unit(6);
  emit(leafL,[['b','alum',0,0,-7.5,44,0.7,15]]);
  const eye=unit(6);
  emit(eye,[['r','black',0,0,0,1.25,.82,.12,O]]);
  emit(leafR,[['b','alum',0,0,7.5,44,0.7,15],['b','chrome',0,0,15,44,0.8,0.4]]);
  cad.arrow(danger,[[9,43,22],[9,34,14],[9,31,7]],'ruby',1);
  for(const [g,i] of [[drive,0],[ram,1],[die,2],[stop,3],[panel,4]]) g.part=i;
  const partAnchors=[[frame,[0,23,0]],[drive,[26,70,4]],[ram,[0,38,4]],[die,[0,29,4]],[stop,[0,31,-14]],[panel,[44,52,16]],[sheet,[0,31,4]]];
  model.update=(s)=>{
    const {beta=0,sink=0,stroke=0,strain=0}=s;
    ram.matrix=pose(0,-stroke,0);
    leafL.matrix=pose(0,30.35-sink,4,beta);
    leafR.matrix=pose(0,30.35-sink,4,-beta);
    eye.matrix=leafL.matrix.translate(9,.4,s.fault?-3:-9).scale(1-.35*strain,1,1+strain);
    danger.visible=!!s.fault;
    const section=s.process && s.step>=2 && s.step<=4;
    for(const g of [panel,frame,stop,drive,pedal]) g.visible=!section;
    model.target=[0,31,4];
    const contact=[leafR,[0,0,0]];
    focus(s,[partAnchors[0],...partAnchors.slice(2,6),[pedal,[12,0,32]],contact],
      [partAnchors[3],partAnchors[4],s.fault?[eye,[0,0,0]]:[ram,[0,34.5,4]],contact,contact,contact]);
  };
};
