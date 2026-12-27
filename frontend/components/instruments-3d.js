// 尺寸为教学模型单位。组变换只改局部关节或导轨，不重建网格。
function buildInstrument3D(id) {
  const geo=cad3d.geo, groups=[], cache=new Map(), model={groups,labels:[]};
  const rad=a=>a*Math.PI/180, each=(n,fn)=>{for(let i=0;i<n;i++) fn(i,i*360/n);};
  const mat=(hex,metal=.7,rough=.32,emissive=0,opacity=1)=>({
    color:[16,8,0].map(b=>((hex>>b)&255)/255),metal,rough,emissive,opacity
  });
  const steel=mat(0xc7cdd4,.86,.26), alum=mat(0x8c99a8,.78,.34), iron=mat(0x383c44,.35,.62);
  const black=mat(0x151c26,.24,.52), white=mat(0xe8e9e4,.22,.47), brass=mat(0xcfa24e,.88,.28);
  const blue=mat(0x21527e,.52,.38), enamel=mat(0x406983,.42,.39), red=mat(0xd6333f,.15,.18);
  const green=mat(0x179560,.24,.32), ruby=mat(0xf21e32,.17,.15,.55), wire=mat(0x4798e0,.85,.24,.23);
  const X=[0,0,-90],Z=[90,0,0], O=[0,0,0];
  const pose=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new DOMMatrix().translateSelf(x,y,z)
    .rotateSelf(0,0,rz).rotateSelf(0,ry,0).rotateSelf(rx,0,0);
  function group(part,explodeVec,matrix=pose()) {
    const g={part,explodeVec,matrix,items:[],visible:true,highlight:0};
    groups.push(g);
    return g;
  }
  function label(group,point,text) { model.labels.push({group,point,text}); }
  function shape(kind,...args) {
    const key=kind+args.join(',');
    if(!cache.has(key)) cache.set(key,geo[kind](...args));
    return cache.get(key);
  }
  function add(g,geometry,material,matrix) { g.items.push({geo:geometry,material,matrix}); }
  function box(g,m,x,y,z,w,h,d,rot=O) {
    add(g,shape('box',w,h,d),m,pose(x,y,z,...rot));
  }
  function cyl(g,m,x,y,z,r,h,rot=O,n=40) {
    add(g,shape('cylinder',r,r,h,n),m,pose(x,y,z,...rot));
  }
  function ball(g,m,x,y,z,r) { add(g,shape('sphere',r),m,pose(x,y,z)); }
  function turned(g,m,x,y,z,profile,rot=O,n=48) {
    add(g,shape('lathe',profile,n),m,pose(x,y,z,...rot));
  }
  function ring(g,m,x,y,z,r,bore,h,rot=O,sweep=360,start=0) {
    const t=h/2, profile=[[bore,-t],[r,-t],[r,t],[bore,t],[bore,-t]];
    add(g,shape('lathe',profile,64,rad(sweep),rad(start)),m,pose(x,y,z,...rot));
    if(sweep<360) for(const a of [start,start+sweep]) {
      const mid=(r+bore)/2;
      add(g,shape('box',r-bore,h,.025),m,pose(x,y,z,...rot).rotateSelf(0,-a,0).translateSelf(mid,0,0));
    }
  }
  function pipe(g,m,points,r) { add(g,geo.tube(points,r),m,pose()); }
  function screw(g,x,y,z,r=.8,rot=Z) {
    const p=pose(x,y,z,...rot);
    add(g,shape('cylinder',r,r,r*.55,16),steel,p);
    add(g,shape('cylinder',r*.52,r*.52,r*.59,6),black,p);
  }
  function knurl(g,m,x,y,z,r,length,count=32) {
    cyl(g,m,x,y,z,r,length,X,48);
    each(count,(_,a)=>box(g,alum,x,y+r*Math.cos(rad(a)),z+r*Math.sin(rad(a)),length*.92,r*.064,r*.07,[a,0,0]));
  }
  function arc(cx,cy,z,r,a,b,n=24) {
    return Array.from({length:n+1},(_,i)=>{
      const t=rad(a+(b-a)*i/n);
      return [cx+r*Math.cos(t),cy+r*Math.sin(t),z];
    });
  }
  // 七段数字与刻线均为实体几何，随尺面旋转。
  function digits(g,value,x,y,z,size,material=black) {
    const s=String(value);
    [...s].forEach((d,i)=>{
      const cx=x+(i-(s.length-1)/2)*size*.76;
      const bits=[63,6,91,79,102,109,125,7,127,111][+d];
      [[0,.5],[.28,.25],[.28,-.25],[0,-.5],[-.28,-.25],[-.28,.25],[0,0]].forEach(([u,v],k)=>{
        if(bits&(1<<k)) box(g,material,cx+u*size,y+v*size,z,(u ? .09 : .55)*size,(u ? .49 : .09)*size,.045);
      });
    });
  }
  function dial(part,vec,r) {
    const face=group(part,vec), hand=group(part,vec);
    cyl(face,black,0,0,0,r,r*.55,Z,64);
    cyl(face,white,0,0,.29*r,r*.95,r*.06,Z,64);
    ring(face,steel,0,0,.28*r,r*1.01,r*.91,r*.14,Z);
    each(100,(i,a)=>{
      const l=r*(i%5 ? .07 : .14), c=Math.cos(rad(a)),s=Math.sin(rad(a));
      box(face,black,s*(.88*r-l/2),c*(.88*r-l/2),.325*r,.014*r,l,.025*r,[0,0,-a]);
      if(i%10===0) digits(face,i,s*.62*r,c*.62*r,.33*r,.125*r);
    });
    box(face,blue,0,-.32*r,.331*r,.42*r,.065*r,.02*r);
    box(hand,red,0,.31*r,.37*r,.045*r,1.02*r,.04*r);
    cyl(hand,brass,0,0,.4*r,.095*r,.09*r,Z);
    return (matrix,ticks)=>{
      face.matrix=matrix;
      hand.matrix=matrix.rotate(0,0,-ticks*3.6);
    };
  }

  function caliper() {
    model.iso=[-16,17];
    const beam=group(0,[-5,1,-7]), slide=group(1,[6,-3,8]), rod=group(2,[15,3,-2]);
    box(beam,steel,62,0,0,140,13,3);
    box(beam,alum,66,1,1.51,131,1.25,.06);
    each(131,i=>{
      const h=i%10===0?4:i%5===0?3:1.9;
      box(beam,black,i,-5.4+h/2,1.56,.115,h,.07);
      if(i%10===0) digits(beam,i,i,3.55,1.58,2.35);
    });
    function jaw(g,sign) {
      const outline=(points,d)=>add(g,geo.prism(points,d),steel,pose(0,0,0,0,sign===1?0:180));
      outline([[0,-34],[2,-34],[8,-19],[8,-5.5],[0,-5.5]],4);
      outline([[0,6],[5,6],[5,12],[0,21]],3.8);
      box(g,alum,sign*.48,-23,0,.94,22,4.1);
    }
    jaw(beam,-1); jaw(slide,1);
    box(slide,alum,24.5,0,-2.3,51,14,1.6);
    box(slide,steel,24.5,-9,0,51,7.2,5.4);
    box(slide,alum,24.5,7.4,0,51,2.4,5.4);
    box(slide,white,24.5,-9,2.78,50.6,6.7,.24);
    for(let i=0;i<=50;i++) {
      const x=.98*i,h=i%5===0?3:1.55;
      box(slide,black,x,-5.75-h/2,2.94,.1,h,.06);
      if(i%10===0) digits(slide,i/5,x,-10.6,2.96,1.6);
    }
    box(slide,blue,23,7.4,2.76,24,2,.16);
    for(const x of [3,46]) screw(slide,x,7.4,2.85,1.03);
    cyl(slide,iron,10,9,0,1.45,2.7);
    cyl(slide,brass,10,11,0,2.6,2.4);
    box(slide,alum,24,-13,0,12,3,3.4);
    cyl(slide,brass,24,-15,0,3.4,4,Z);
    screw(slide,24,-15,2.1,1.3);
    box(rod,alum,66,0,-1.7,132,1.9,.65);
    model.update=({v})=>{
      slide.matrix=rod.matrix=pose(v);
      model.labels=[];
      label(slide,[4,-18,2],'活动量爪 · '+v.toFixed(2)+' mm');
      label(beam,[104,1,2],'主尺');
    };
  }
  function micrometer() {
    model.iso=[-21,15];
    const body=group(0,[-4,-7,-4]), shaft=group(1,[5,4,0]), sleeve=group(2,[15,4,0]), work=group(3,[-5,0,12]);
    ring(body,iron,0,-5,0,24,15,8,Z,180,0);
    ring(body,blue,0,-5,0,23.8,15.5,9.5,Z,104,38);
    ring(body,black,0,-5,0,22.8,16.5,9.8,Z,96,42);
    for(const s of [-1,1]) {
      box(body,iron,s*19.5,-2,0,9,9,8);
      cyl(body,iron,s*19.5,0,0,5,9,X);
      screw(body,s*12,-20,5,1.25);
    }
    cyl(body,steel,-15,0,0,2.8,6,X);
    cyl(body,black,-12.3,0,0,2.82,.6,X);
    cyl(body,steel,38,0,0,3.5,28,X);
    box(body,black,37.5,0,3.51,26,.13,.06);
    each(26,i=>box(body,black,25+i,.9,3.46,.09,i%5?1.7:2.6,.19));
    cyl(body,brass,20,5,0,1.85,2);
    cyl(shaft,steel,10,0,0,2.5,44,X);
    turned(sleeve,alum,0,0,0,[[0,0],[3.7,0],[5.5,5],[5.5,22],[5,23],[0,23]],X);
    each(50,(i,a)=>{
      const p=pose(0,0,0,a).translateSelf(0,3.77,0);
      add(sleeve,shape('box',i%5?2.5:4.6,.12,.12),black,p.rotate(0,0,19.8).translateSelf(i%5?1.25:2.3,0,0));
    });
    knurl(sleeve,iron,16,0,0,5.62,10);
    cyl(sleeve,brass,22.5,0,0,5.3,.9,X);
    knurl(sleeve,black,27,0,0,3.6,8,24);
    ring(work,brass,0,0,0,6,5.17,8,Z);
    model.update=({v,pressure})=>{
      const gap=v-(pressure ? .02 : 0);
      shaft.matrix=pose(gap);
      sleeve.matrix=pose(25+gap,0,0,-gap*720);
      work.visible=gap>.01;
      work.matrix=pose(-12+gap/2).scaleSelf(gap/12,Math.max(.2,v/12)*(pressure?1.15:1),1);
      work.highlight=pressure ? .68 : 0;
      model.labels=[];
      label(sleeve,[15,0,0],'微分筒 · '+gap.toFixed(2)+' mm');
      label(body,[0,-24,5],pressure?'薄壁件过力压缩':'隔热弓架');
    };
  }

  // 将环面划成扇区，在每块的上下表面连接同向的外轮廓和通风孔，再封孔壁。
  function rotorSector(inner,outer) {
    const mesh={vertices:[],indices:[]}, rim=[],hole=[],mid=(inner+outer)/2;
    function vertex(r,a) {
      const x=r*Math.cos(rad(a)),z=r*Math.sin(rad(a)),scale=.67/Math.hypot(x-mid,z);
      rim.push([x,z]);
      hole.push([mid+(x-mid)*scale,z*scale]);
    }
    for(const s of [1,-1]) {
      for(let i=0;i<4;i++) vertex(mid+s*(outer-inner)*(i/4-.5),-s*15);
      for(let i=0;i<12;i++) vertex(s===1?outer:inner,s*(2.5*i-15));
    }
    const at=([x,z],y)=>[x,y,z];
    each(rim.length,i=>{
      const j=(i+1)%rim.length, a=rim[i],b=rim[j],c=hole[i],d=hole[j],h=1.05;
      geo.quad(mesh,at(a,h),at(c,h),at(d,h),at(b,h));
      geo.quad(mesh,at(a,-h),at(b,-h),at(d,-h),at(c,-h));
      geo.quad(mesh,at(c,-h),at(d,-h),at(d,h),at(c,h));
      if(i%16>=4) geo.quad(mesh,at(a,-h),at(a,h),at(b,h),at(b,-h));
    });
    return mesh;
  }
  function indicator() {
    model.iso=[-27,24];
    const base=group(0,[-7,0,-4]), disc=group(1,[6,-6,7]), tip=group(2,[0,6,0]);
    const point=dial(2,[0,6,0],10);
    box(base,iron,-22,0,-9,14,9,14);
    box(base,blue,-22,1,-9,14.3,6,14.3);
    cyl(base,brass,-22,1,-1.5,2.6,1.5,Z);
    cyl(base,steel,-22,18,-9,1.45,31);
    cyl(base,alum,-9,27,-9,1.15,29,X);
    for(const x of [-22,4]) {
      box(base,iron,x,27,-9,5,5,5);
      screw(base,x,27,-6,1.55);
    }
    cyl(base,alum,4,27,2,1.2,23,Z);
    const bands=[rotorSector(12,15),rotorSector(15,18),rotorSector(18,21)];
    ring(disc,iron,0,.15,0,12,5,3);
    ring(disc,alum,0,1.5,0,7,5,2.3);
    each(12,(i,a)=>{
      const p=pose(0,0,0,0,a);
      bands.forEach((band,k)=>add(disc,band,steel,p.rotate(0,5*k,0)));
      add(disc,shape('box',7,.065,.34),iron,p.rotate(0,-9,0).translate(16.2,1.06,0).rotate(0,-22,0));
      if(i%2===0) add(disc,shape('cylinder',1,1,.6,6),brass,p.translate(9,1.84,0));
    });
    box(disc,red,20.5,0,0,1.1,2.2,2);
    cyl(tip,steel,0,3,0,.64,6);
    ball(tip,ruby,0,0,0,.88);
    model.update=({v,mode})=>{
      const delta=Math.round((mode?14:3)*(1-Math.cos(rad(v)))/2);
      disc.matrix=pose(10,0,2,0,-v);
      const h=1.93+delta*.025, angle=mode===2?30:0;
      tip.matrix=pose(4-6*Math.sin(rad(angle)),h,16,0,0,-angle);
      point(pose(4,h+16,16),98+delta);
      model.labels=[];
      label(tip,[0,0,0],angle?'杠杆测头 · 30°':'测头 · '+((98+delta)/100).toFixed(2)+' mm');
      label(disc,[17*Math.cos(rad(v)),1,-17*Math.sin(rad(v))],'制动盘 · '+v+'°');
    };
  }
  function bore() {
    model.iso=[-24,18];
    const hub=group(0,[-8,-8,0]), stem=group(1,[4,8,2]), bridge=group(2,[6,1,10]);
    const point=dial(1,[4,8,2],12);
    ring(hub,alum,0,0,0,28,21,19,O,268,136);
    ring(hub,steel,0,9,0,27,21,1.8,O,268,136);
    for(const s of [-1,1]) {
      box(hub,alum,s*27,-1,-6,9,17,14);
      ring(hub,iron,s*28,7.6,-6,3.1,1.75,1);
    }
    cyl(stem,steel,0,20,0,2.1,40);
    cyl(stem,black,0,26,0,3.7,19);
    for(const y of [16,36]) cyl(stem,brass,0,y,0,3.9,1);
    box(bridge,iron,0,0,0,27,5,6);
    cyl(bridge,steel,0,0,0,1.8,39,X);
    for(const s of [-1,1]) {
      ball(bridge,brass,s*19.5,0,0,1.5);
      box(bridge,alum,s*12,0,0,4,4,13);
      for(const z of [-5,5]) cyl(bridge,alum,s*15,0,z,1.15,6,X);
    }
    model.update=({v})=>{
      const scale=1/Math.cos(rad(v));
      stem.matrix=pose(0,0,0,0,0,v);
      bridge.matrix=stem.matrix.scale(scale,1,1);
      point(stem.matrix.translate(0,51,0),Math.round(4201*scale)-4200);
      model.labels=[];
      label(hub,[-21,2,0],'轴承孔 · Ø42 H7');
      label(stem,[0,35,0],v===0?'最小值 · 0°':'测杆 · '+v+'°');
    };
  }
  function height() {
    const base=group(0,[0,-4,0]), ruler=group(1,[-5,1,-3]), slide=group(2,[4,3,9]), fixture=group(3,[9,0,0]);
    box(base,black,0,-3,0,90,6,51);
    box(base,iron,0,-.5,0,90.2,1,51.2);
    box(ruler,iron,-23,3,0,23,6,23);
    box(ruler,alum,-23,6,0,19,2,19);
    box(ruler,steel,-23,38,0,10,64,5);
    box(ruler,blue,-23,71,0,11,3,6);
    each(61,i=>box(ruler,black,-26,i+8,2.55,i%5?2.3:4,.125,.12));
    box(slide,alum,-23,9,0,15,14,9);
    box(slide,blue,-23,9,4.6,12,11,.5);
    cyl(slide,brass,-32,12,0,2.2,4,X);
    box(slide,iron,-13,6,0,7,9,7);
    box(slide,steel,2,2.5,0,32,3,4);
    add(slide,geo.prism([[13,1],[20,0],[20,4],[13,4]],4),steel,pose());
    box(fixture,iron,19,3,0,30,6,24);
    for(const s of [-1,1]) {
      const profile=[[4,6],[17.5,6],[7.5,16],[4,16]].map(([x,y])=>[19+s*(x-19),y]);
      add(fixture,geo.prism(s===1?profile:profile.reverse(),24),alum,pose());
    }
    cyl(fixture,steel,19,20.67,0,10,39,Z,56);
    cyl(fixture,alum,19,20.67,19.6,7,.25,Z);
    screw(fixture,19,20.67,19.9,1.2);
    model.update=({mode})=>{
      const h=[0,39,30.67][mode];
      slide.matrix=pose(0,h);
      fixture.visible=mode>0;
      model.labels=[];
      label(slide,[20,0,0],'划针 · '+h.toFixed(2)+' mm');
      label(base,[-31,0,20],'00 级平台');
    };
  }
  function limits() {
    model.iso=[-23,19];
    const gauges=[], sleeves=[];
    for(const i of [0,1]) {
      const y=i?-15:15;
      const plug=group(i,[-8,i?-6:6,5]);
      gauges.push(plug);
      knurl(plug,iron,0,0,0,4.7,30);
      for(const sign of [-1,1]) {
        const go=sign===(i?-1:1), r=go?7:8.7;
        cyl(plug,go?green:red,sign*14,0,0,5.2,3,X);
        cyl(plug,alum,sign*18,0,0,3.6,6,X);
        turned(plug,steel,sign*26,0,0,[[0,-6],[r-.65,-6],[r,-5.35],[r,5.35],[r-.65,6],[0,6]],X);
      }
      for(const [mode,bore] of [7.8,6,9.5].entries()) {
        const sleeve=group(2,[9,i?-3:3,-5]);
        ring(sleeve,alum,28,y,0,13,bore,29,X,245,145);
        for(const x of [16,40]) ring(sleeve,iron,x,y,0,13.2,12.9,1.4,X,245,145);
        sleeves.push({sleeve,mode});
      }
    }
    model.update=({mode})=>{
      model.labels=[];
      for(const s of sleeves) s.sleeve.visible=mode===s.mode;
      gauges.forEach((g,i)=>{
        const pass=mode===2 || (!i && mode===0);
        g.matrix=pose(pass?-1:-19,i?-15:15);
        label(g,[14,0,4],(i?'止端':'通端')+(pass?' · 通过':' · 止于孔口'));
      });
    };
  }
  function cmm() {
    model.iso=[-29,24];
    const base=group(0,[0,-7,0]), bridge=group(1,[0,8,-10]), truck=group(2,[9,9,0]);
    const ram=group(3,[0,5,10]), hub=group(4,[-6,0,7]), zone=group(4,[-6,0,7]);
    box(base,black,0,-4,0,76,8,56);
    box(base,iron,0,-.5,0,76.2,1,56.2);
    for(const x of [-32,32]) {
      box(base,steel,x,.5,0,5,1,55);
      box(bridge,blue,x,3,0,8,4,13);
      box(bridge,white,x,20,0,6,32,8);
      box(bridge,alum,x,21,4,2,26,.3);
      for(const z of [-19,19]) cyl(base,black,x,-10,z,4,4);
    }
    box(bridge,white,0,38,0,70,8,8);
    box(bridge,blue,0,40,4,70,2,.6);
    box(bridge,steel,0,36,4.1,63,1,.4);
    box(truck,blue,0,38,4,13,13,12);
    box(truck,enamel,0,38,10,11,11,.7);
    for(const x of [-4,4]) for(const y of [34,42]) screw(truck,x,y,10.5,.58);
    box(ram,steel,0,31,0,4.8,46,4.8);
    box(ram,blue,0,54,0,5.6,2,5.6);
    cyl(ram,black,0,7,0,2.9,5);
    cyl(ram,brass,0,4.6,0,2.5,1);
    cyl(ram,steel,0,2.5,0,.38,4);
    ball(ram,ruby,0,0,0,1);
    ring(hub,alum,-5,5,4,14,8,10,O,296,101);
    ring(hub,steel,-5,10,4,11,8,.8,O,296,101);
    for(const z of [-5,13]) {
      box(hub,alum,8,4,z,13,8,7,[0,z>0?-14:14,0]);
      ring(hub,steel,15,4,z,5,2.8,8,O,z>0?247:360,126);
    }
    cyl(zone,mat(0x27be76,.05,.18,.25,.5),15,8,13,2.78,16);
    ring(zone,green,15,16,13,2.85,2.55,.32);
    model.update=({mode})=>{
      const [x,y,z]=[[-15,11,5],[-5,8,11],[15,7.5,14.8]][mode];
      bridge.matrix=pose(0,0,z-7);
      truck.matrix=pose(x,0,z-7);
      ram.matrix=pose(x,y,z);
      zone.visible=mode===2;
      model.labels=[];
      label(ram,[0,5,0],['红宝石测球 · 基准面 A','轴线 B · 内壁取点','公差带 · Ø0.05 mm'][mode]);
    };
  }

  function edm() {
    model.iso=[-22,20];
    const vec=[[-11,0,4],[6,6,14],[-2,13,-9],[-12,12,9],[9,1,12],[2,-12,0],[17,0,-6]];
    const unit=(i,m)=>group(i,vec[i],m);
    const bed=group(0,[0,-4,-3]), drive=unit(0), drum=unit(0), turns=unit(0), mess=unit(0), clamp=unit(0);
    const wheels=unit(1), arms=unit(2), tension=unit(3), table=unit(4), tank=unit(5), cabinet=unit(6);
    const spool=unit(0), prewind=unit(0), feed=unit(0), lock=unit(6), run=unit(6), jets=unit(5), sparks=unit(4), gauge=unit(1);
    const parts=[drum,wheels,arms,tension,table,tank,cabinet];
    const anchors=[[0,9,0],[24,50,14],[0,45,0],[-10,50,13],[22,32,17],[29,39,11],[54,45,6]];
    // 床身与进给机构。两端轴承座随丝筒沿水平导轨往复。
    box(bed,iron,-9,0,0,103,9,42);
    box(bed,alum,-9,4.6,0,104,1.2,43);
    for(const x of [-53,34]) for(const z of [-15,15]) cyl(bed,black,x,-6,z,3.4,3);
    for(const x of [-46,-25,-4]) {
      box(bed,enamel,x,0,21.2,19,6,.8);
      for(const dx of [-8,8]) screw(bed,x+dx,0,21.7,.65);
    }
    for(const z of [4,18]) {
      box(drive,blue,-35,6.5,z,49,2.8,3.4);
      cyl(drive,steel,-35,8.6,z,1.2,50,X);
    }
    cyl(drive,iron,-35,7.5,11,1.3,50,X);
    add(drive,geo.helix(1.31,48,32,.24),steel,pose(-35,7.5,11,...X));
    box(drive,enamel,-43,12,-7,23,12,13);
    cyl(drive,iron,-45,17,-8,6,20,X);
    for(let i=0;i<9;i++) cyl(drive,alum,-52+i*1.8,17,-8,6.4,.48,X);
    const carriage=unit(0);
    box(carriage,iron,0,-14,0,39,3,19);
    for(const s of [-1,1]) {
      box(carriage,enamel,s*18,-7,0,3,13,12);
      cyl(carriage,blue,s*18,0,0,6,3.3,X);
      cyl(carriage,steel,s*19,0,0,3.5,2.7,X);
      cyl(drum,alum,s*15.8,0,0,10.6,1.6,X,64);
      cyl(drum,iron,s*16.7,0,0,8.8,.4,X);
      each(6,(_,a)=>cyl(drum,brass,s*17,7.4*Math.cos(rad(a)),7.4*Math.sin(rad(a)),.74,.75,X,6));
    }
    cyl(drum,steel,0,0,0,9.3,30,X,64);
    add(turns,geo.helix(9.5,29,40,.27,32),wire,pose(0,0,0,...X));
    add(prewind,geo.helix(9.5,2.2,3,.32,32),wire,pose(13.4,0,0,...X));
    box(clamp,brass,15.3,7.5,7.5,2.4,3,3,[45,0,0]);
    screw(clamp,15.3,8.4,8.8,1.1,[45,0,0]);
    const snarl=[];
    each(421,i=>{
      const a=i*.174,r=10.2+4.7*Math.sin(a*.72)**2;
      snarl.push([4+6.9*Math.sin(a*.31)+2.8*Math.sin(a*1.59),r*Math.cos(a),r*Math.sin(a)]);
    });
    pipe(mess,ruby,snarl,.56);
    box(spool,iron,-48,7,25,15,3,9);
    box(spool,enamel,-48,15,23,4,16,3);
    cyl(spool,brass,-48,18,29,1.8,15,Z);
    cyl(spool,alum,-48,18,29,6,8,Z);
    for(const z of [25,33]) {
      cyl(spool,blue,-48,18,z,8.3,1,Z);
      cyl(spool,steel,-48,18,z,3,1.4,Z);
    }
    cyl(spool,brass,-48,18,35,2.3,2,Z,6);
    pipe(feed,wire,[[-48,24,29],[-41,32,27],[-29,33,18],[-25,32.5,17]],.3);
    // 立柱、上下悬臂和轮座。轮槽中心共面于 z=11。
    box(arms,blue,-2,31,-7,13,52,14);
    box(arms,enamel,-2,57,-7,14,3,15);
    for(const x of [-6,2]) box(arms,steel,x,31,.3,1.8,47,.9);
    for(const y of [13,50]) {
      box(arms,iron,-2,y,1,15,13,3);
      box(arms,enamel,12,y,3,33,8,7);
      box(arms,steel,12,y+3.2,6.6,30,.75,.4);
      box(arms,blue,24,y,6,10,11,4);
      for(const x of [1,15]) screw(arms,x,y,6.7,.93);
    }
    function wheel(g,x,y) {
      turned(g,steel,x,y,11,[[0,-2],[5.15,-2],[5.15,-.9],[4.55,0],[5.15,.9],[5.15,2],[0,2]],Z,56);
      cyl(g,iron,x,y,13,3.75,.3,Z);
      ring(g,brass,x,y,13.3,3.25,2.5,.4,Z);
      screw(g,x,y,13.6,1.8);
    }
    wheel(wheels,24,13);
    wheel(wheels,24,50);
    wheel(wheels,-10,13);
    box(arms,blue,-9,13,6,9,8,5);
    for(const y of [19,44]) {
      box(wheels,white,25.5,y,10,4.8,3,5);
      box(wheels,brass,28.25,y,11,1,3.2,3);
      screw(wheels,25.5,y,12.6,.87);
    }
    box(tension,iron,-9,59,4,22,2,5);
    cyl(tension,steel,-9,59,7,1,22,X);
    add(tension,geo.helix(1.6,10,8,.32),brass,pose(-13,59,7,...X));
    box(tension,blue,-7,54,7,3.2,13,3,[0,0,-31]);
    screw(tension,-4,58.5,9,1.5);
    wheel(tension,-10,50);
    // X-Y 滑台在丝路后方，开槽夹具伸出，工件前缘留出割缝。
    box(table,iron,21,13,-8,34,15,19);
    for(const x of [10,32]) box(table,steel,x,21,-8,4,2,22);
    box(table,enamel,21,23,-7,36,3,24);
    for(const z of [-13,1]) box(table,steel,21,25,z,37,2,3);
    box(table,iron,21,27,-5,38,3,22);
    for(const x of [11,19,27,35]) box(table,alum,x,28.6,-5,5,.6,22);
    for(const x of [12,36]) {
      box(table,blue,x,29,9,7,3,18);
      box(table,brass,x,33.4,9,4,1.7,12);
      cyl(table,steel,x,33,6,1,6);
      cyl(table,iron,x,35,6,1.75,1.5,O,6);
    }
    box(table,steel,23.85,31.5,6,26,2,6);
    box(table,steel,25.7,31.5,13,5.8,2,8);
    box(table,steel,33,31.5,13,7.2,2,8);
    ring(table,steel,18.2,31.5,13,5.5,2.7,2);
    box(table,alum,21.4,31.5,13,3,2,8);
    // 乳化液箱、回液管和相向锥口。
    box(tank,blue,20,0,23.8,39,9,7);
    box(tank,alum,20,4.7,23.8,40,1,7.6);
    box(tank,black,26,0,27.4,18,4,.4);
    box(tank,wire,26,-.45,27.7,16,1.9,.3);
    cyl(tank,brass,7,5.5,24,2.5,1.5);
    for(const s of [-1,1]) {
      const y=31.5+s*8;
      turned(tank,brass,29,y,11,[[.6,-2],[1.5,-2],[3,1],[3,2],[.6,2],[.6,-2]],s===1?O:[180,0,0]);
      pipe(tank,blue,[[29,y,9],[29,y,5],[32,y,3],[33,y+s*3,1],[33,y+s*6,-4]],.87);
      cyl(jets,mat(0x208cee,.05,.16,.35,.54),29,31.5+s*3.4,11,1.63,5.7);
      for(let i=0;i<5;i++) {
        const a=i*2.4;
        pipe(jets,wire,[[29+Math.cos(a),y-s*2,11+Math.sin(a)],[29+1.6*Math.cos(a),31.5+s*1.2,11+1.6*Math.sin(a)]],.1);
      }
    }
    each(17,(i,a)=>{
      const r=3.7+(i%5)*.95;
      pipe(sparks,i%3?mat(0xff7210,.08,.22,2.5):mat(0xffeb92,.05,.3,3),
        [[0,0,0],[r*Math.cos(rad(a)),r*Math.sin(rad(a)),2+i%5]],.32);
    });
    ball(sparks,mat(0xffdf66,.15,.2,3),0,0,0,1.4);
    // 高频柜与内嵌示波屏。
    box(cabinet,iron,55,-4,-5,21,6,23);
    box(cabinet,alum,55,25,-5,20,54,22);
    box(cabinet,white,55,17,6,18,34,.8);
    box(cabinet,blue,55,43,6,19,17,1);
    box(cabinet,black,55,44,6.6,15,10,.35);
    for(const x of [46.7,63.3]) box(cabinet,iron,x,44,7,1,12,1);
    const trace=[];
    for(let i=0;i<4;i++) {
      const x=48.5+i*3.2;
      trace.push([x,42,7],[x+.55,42,7],[x+.55,46,7],[x+2,46,7],[x+2,42,7],[x+3,42,7]);
    }
    pipe(cabinet,mat(0x56dda2,.1,.4,.5),trace,.17);
    for(let i=0;i<6;i++) box(cabinet,iron,55,4+i*1.4,6.6,13,.56,.4);
    for(const x of [49,55,61]) cyl(cabinet,iron,x,29,7,2,1.4,Z);
    cyl(lock,ruby,49,29,8,1.54,1,Z);
    cyl(run,green,55,29,8,1.6,1,Z);
    cyl(cabinet,brass,61,29,8,1.45,1.6,Z);
    box(cabinet,iron,62,19,7,1.5,6,1.5);
    // 两种张紧位置各预制一条连续扫掠线。回筒段绕 X 轴，导轮段绕 Z 轴。
    const routes=[];
    for(const lift of [0,2]) {
      const route=unit(1), path=[[-27,15.4,11],...arc(-10,13,11,4.86,235,270,8),
        ...arc(24,13,11,4.86,270,360,14),...arc(24,50,11,4.86,0,90,14),
        ...arc(-10,50+lift,11,4.86,90,137,10),[-27,34.6,11]];
      for(let i=1;i<=24;i++) path.push([-27,25+9.6*Math.cos(i*Math.PI/24),11+9.6*Math.sin(i*Math.PI/24)]);
      path[path.length-1]=path[0];
      pipe(route,mat(0x0078f8,.38,.18,.52),path,.39);
      routes.push(route);
    }
    cyl(gauge,green,33,31.5,18,.37,23);
    cyl(gauge,red,35,31.5,18,.29,23,[0,0,-7]);
    box(gauge,steel,34,20,18,8,1,3);
    for(const g of [turns,mess,clamp,prewind,sparks,drum]) g.skipFit=true;
    model.update=({process,part,step,fault},time)=>{
      const cutting=process && step===5, winding=process && step===2, jam=winding && fault;
      const tight=process && step>=4, threaded=!process || step>=3;
      const travel=process && step===1?-4:(cutting || winding && !jam)?4*Math.sin(time*1.25):0;
      carriage.matrix=pose(-35+travel,25,11);
      const angle=winding || cutting ? -travel*360*40/29 : 0;
      drum.matrix=turns.matrix=clamp.matrix=prewind.matrix=mess.matrix=pose(-35+travel,25,11,angle);
      tension.matrix=pose(0,tight?2:0);
      spool.visible=process && step<3;
      prewind.visible=process && step===1;
      feed.visible=prewind.visible || winding;
      turns.visible=!process || step>=2;
      mess.visible=!!jam;
      lock.visible=!cutting;
      run.visible=jets.visible=sparks.visible=cutting;
      sparks.matrix=pose(29,33,11,0,0,10*Math.sin(time*11)).scaleSelf(.95+.21*Math.cos(time*17));
      gauge.visible=process && step===4;
      routes[0].visible=threaded && !tight;
      routes[1].visible=tight;
      for(const g of groups) g.highlight=!process && g.part===part ? (g===bed ? .22 : .87) : 0;
      clamp.highlight=prewind.visible?2:clamp.highlight;
      spool.highlight=spool.visible ? .6 : 0;
      tension.highlight=gauge.visible?1:tension.highlight;
      model.labels=[];
      if(!process) label(parts[part],anchors[part],instruments.find(t=>t.id===id).parts[part][0]);
      else {
        const [g,p,name]=[
          [spool,[-48,18,34],'新钼丝盘'],[carriage,[15,8,8],'左限位 · 端盖压头'],
          [carriage,[4,10,2],jam?'叠丝松圈 · 卡断风险':'单层排丝'],
          [wheels,[29,46,11],'闭环电极丝'],[tension,anchors[3],'张紧轮 · 校直 0.0°'],
          [table,[29,37,11],'冲液 · 脉冲起割']
        ][step];
        label(g,p,name);
        if(!cutting) label(cabinet,[49,29,8],'高频 OFF');
      }
      return cutting || winding && !jam;
    };
  }
  const create={caliper,micrometer,'dial-indicator':indicator,'bore-gauge':bore,'height-gauge':height,'go-nogo':limits,cmm,'wire-edm':edm};
  create[id]();
  return model;
}
