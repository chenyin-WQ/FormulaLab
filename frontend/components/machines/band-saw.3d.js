machine3DRegistry['band-saw'] = (ctx) => {
  const {assembly,emit,cad,prefab,model,pose,X,Z,O}=ctx;
  const {unit,focus}=assembly([[0,-10,0],[-12,0,8],[14,0,10],[0,14,-6],[0,0,14],[-14,0,-10],[16,0,0]],[-24,20]);
  const [base,vise,stock,bow,blade,feed,pump]=Array.from({length:7},(_,i)=>unit(i));
  cad.bed(base,68,24,32,0,'blue','steel');
  emit(base,[['cb','iron',0,23,0,70,3,34,1],['cb','enamel',-6,12,16,43,17,2,1],
    ['cb','black',-6,16,17,10,1.5,1,0.4],['cb','steel',-28,26,-4,10,9,13,1],
    ['c','chrome',-28,28,-4,3,17,Z]]);
  for(const k of [-1,1]){
    emit(base,[['cb','black',k*29,2,0,9,4,35,0.8]]);
    for(let i=0;i<6;i++) emit(base,[['b','iron',-6,6+i*1.25,17.2,16,0.55,0.5]]);
  }
  // 轴线沿 Z，切口中心 z=2。两段在锯缝两侧各有支承。
  const end=unit(2),stop=unit(2),jaw=unit(1),teeth=unit(4),rod=unit(5),wheels=[];
  emit(vise,[['b','iron',6,25,-8,19,1,15],['b','steel',1,28,-8,3,6,10],
    ['b','iron',6,25,11,18,1,15]]);
  emit(jaw,[['b','steel',11,28,-8,3,6,10]]);
  emit(stock,[['r','steel',6,29,-11.15,3.5,2.7,25.7,Z]]);
  // 锯缝薄层按周向单元从下至上排列，随切深连续撤去上部管壁。
  const kerf=unit(2);
  const mesh=ctx.geo.lathe([[2.7,-.3],[3.5,-.3],[3.5,.3],[2.7,.3],[2.7,-.3]],64);
  const order=Array.from({length:64},(_,i)=>i).sort((i,j)=>Math.sin((j+.5)*Math.PI/32)-Math.sin((i+.5)*Math.PI/32));
  mesh.indices=order.flatMap(i=>[0,1,2,3].flatMap(k=>mesh.indices.slice(6*(64*k+i),6*(64*k+i+1))));
  ctx.add(kerf,mesh,ctx.mats.steel,pose(6,29,2,...Z));
  emit(end,[['r','chrome',6,29,10.15,3.5,2.7,15.7,Z]]);
  emit(stop,[['b','yellow',0,5,0,3,10,1]]);
  emit(rod,[['c','chrome',0,.5,0,1,1]]);
  emit(feed,[['c','iron',-17,18,-6,2,6,Z]]);
  // Saw bow & blade in local coords relative to hinge pivot (-28, 28, -4)
  emit(bow,[['cb','blue',28,18,1,65,8,9,1.6],['cb','iron',3,8,1,16,19,8,2],
    ['cb','iron',53,8,1,16,19,8,2],['c','enamel',4,7,-7,7,13,Z],
    ['cb','black',57,23,1,12,2,4,0.8]]);
  const cutaway=ctx.mat(0xa7c4d1,.4,.3,0,.16);
  const guard=unit(6);
  for(const k of [-1,1]){
    const x=28+k*24;
    emit(bow,[['c','blue',x,7,3,11,5,Z],['r','steel',x,7,6,9,7.4,2,Z],
      ['c','iron',x,7,6,3,3,Z],['c','chrome',x,7,8,1.5,1,Z,6]]);
    const hub=unit(3); wheels.push([hub,x]);
    for(let i=0;i<6;i++){
      const a=i*Math.PI/3;
      emit(hub,[['b','alum',5*Math.cos(a),5*Math.sin(a),0,6,1.5,1.5,[0,0,a*180/Math.PI]]]);
    }
    const arc=[];
    for(let i=0;i<=32;i++){
      const a=Math.PI*i/32;
      arc.push([x+k*9.2*Math.sin(a),7+9.2*Math.cos(a),6]);
    }
    emit(blade,[['p','steel',arc,0.35],['cb','steel',34+k*9,7,6,3,13,4,0.4],
      ['cb','yellow',34+k*9,0,6,4,4,5,0.5],['c','black',34+k*9,0,9,1,1,Z,6]]);
    cad.guard(guard,x,7,9.5,21,21,0.7);
  }
  emit(blade,[['b','steel',28,16.2,6,48,0.6,1],['b','chrome',28,-2.2,6,48,1.2,0.35]]);
  for(let i=-23;i<=23;i++) emit(teeth,[['b','iron',28+i,-2.9,6,0.55,0.55,0.35,[0,0,35]]]);
  const warning=unit(4);
  emit(warning,[['b','ruby',34,-2,7,17,3.2,1.2]]);
  for(const x of [27,30,36,39,42]) emit(warning,[['b','ruby',x,-3.5,7,1.6,1.8,1,[0,0,35]]]);
  cad.arrow(warning,[[34,-13,22],[34,-6,14],[34,-2.5,7.2]],'ruby',1.45);

  prefab.gauge(feed,-26,18,18,3.5,Z);
  emit(pump,[['c','iron',25,13,12,5,15],['c','steel',25,20,12,5.5,2],
    ['p','blue',[[25,21,12],[30,26,11],[30,38,9],[16,38,7],[13,31,4]],0.65]]);
  for(let i=0;i<5;i++) emit(pump,[['c','black',25,9+2*i,12,5.3,0.5]]);
  prefab.buttonBox(pump,14,14,18,O,true,false);
  prefab.beacon(pump,-30,46,-4,'green');
  for(const [g,i] of [[stock,1],[end,1],[kerf,1],[stop,1],[bow,2],[blade,3],[teeth,3],[rod,4],[feed,4],[pump,5]])g.part=i;
  for(const [hub] of wheels)hub.part=2;
  const partAnchors=[[base,[0,12,0]],[vise,[-10,27,2]],[stock,[6,29,2]],[bow,[28,12,2]],[blade,[34,0,6]],[feed,[-14,28,-11]],[pump,[25,15,12]]];
  model.update=(s)=>{
    const {angle=20,travel=0,open=0,split=0,clamp=0}=s;
    const m=pose(-28,28,-4,0,0,angle);
    guard.matrix=bow.matrix=blade.matrix=warning.matrix=m;
    for(const [hub,x] of wheels) hub.matrix=m.translate(x,7,6).rotate(0,0,travel*180/Math.PI/9.2);
    teeth.matrix=m.translate(travel%(s.fault?3:1),0,0);
    teeth.items.forEach((item,j)=>item.fraction=Number(!s.fault || j%3===0));
    jaw.matrix=pose(2*(1-clamp));
    stop.matrix=pose(6,24,18.5,90*open);
    kerf.items[0].fraction=Math.round(64*Math.acos((s.depth||0)/3.5-1)/Math.PI)/64;
    end.items[0].material=s.process && (s.step===3 || s.step===4)?cutaway:ctx.mats.chrome;
    end.matrix=pose(0,0,4*split);
    const pin=m.transformPoint({x:11,y:7,z:-2}),dx=pin.x+17,dy=pin.y-18;
    rod.matrix=pose(-17,18,-6,0,0,-Math.atan2(dx,dy)*180/Math.PI).scale(1,Math.hypot(dx,dy),1);
    warning.visible=!!s.fault;
    model.target=[6,30,2];
    const parts=[partAnchors[0],[jaw,[11,28,-8]],...partAnchors.slice(3),[guard,[52,7,9]]];
    focus(s,parts,[parts[3],partAnchors[2],parts[1],parts[2],[blade,[34,-3,6]],partAnchors[2]]);
  };
};
