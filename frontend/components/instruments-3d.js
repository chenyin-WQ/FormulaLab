// 机床教学坐标。图纸、投影标注和实体共用滑台位移、刀尖位置及加工余量。
function machineMotion(s,mill) {
  const {progress:p,step:i,fault}=s;
  const t=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
  const span=(a,b,c,d)=>t(a,b)-t(c,d);
  if(mill) {
    // 主轴固定在 X/Y 零位，工件反向运动。过顶后才换边。
    const side=p<.44 ? -1 : 1, touch=p<.44 ? .39 : .49;
    const hit=span(touch,touch+.006,touch+.019,touch+.025);
    const edge=span(.34,.39,.409,.425)+span(.46,.49,.509,.52);
    const seek=span(.26,.32,.425,.455)-span(.425,.455,.52,.574);
    const cut=t(.916,.94), lap=(t(.84,.903)+t(.94,1))%1*4;
    const path=(a,c)=>Math.min(1,Math.max(0,lap-a))-Math.min(1,Math.max(0,lap-c));
    const u=span(.823,.84,.903,.916)+cut;
    const probe=p<.695, angle=360*16*t(.23,.522);
    const kick=fault?9+7*t(.30,.52):hit*3.2;
    Object.assign(s,{
      clamp:t(.035,.15),probe,angle,cut,cutterSpin:360*12*t(.836,1),
      x:-19*seek-5*side*edge+u*(10-20*path(0,2)),
      z:u*(6-12*path(1,3)),
      y:46-16*(span(.32,.34,.417,.425)+span(.455,.46,.51,.52))-9*span(.737,.785,.82,.836)-13*cut,
      offset:-side*kick+(1-edge)*1.1*Math.cos(angle*Math.PI/180),
      lift:10*(1-t(.16,.23)+span(.663,.694,.70,.735)),
      pathLength:4*t(.94,1),block:p>=.735 && p<.835,origin:i===3,hit,
      cue:[p<.04?'清擦垫铁与钳口':'夹紧立柱毛坯 · 复查找平',p<.23?'装入 BT40 分中棒':'低速旋转 · 500 RPM',
        fault?'⚠ 断棒 / 测头飞出':hit?'碰边！偏心头甩开':'500 RPM · '+(p<.425?'接近右侧壁':p<.455?'抬高越过毛坯':'复测左侧壁'),
        'G54 · 顶面中心',p<.735?'停转换立铣刀':p<.785?'轻触对刀块':'扣除块高 · Z = 0.00',
        cut?'供液试切 · 沿轮廓进给':'抬至安全高度 · 空跑轮廓'][i]
    });
  } else {
    const out=t(.085,.16), flight=t(.07,.17);
    const face=t(.36,.45), test=t(.515,.565), rough=t(.67,.742), fine=t(.771,.849);
    const bevel=t(.875,.905), away=t(.906,.95);
    const first=span(.35,.36,.45,.49), high=span(.18,.25,.305,.34);
    const feed=span(.5,.515,.59,.62)+span(.66,.67,.742,.758)+span(.761,.771,.849,.863);
    const x=24-8*t(.305,.35)-8*test+8*t(.565,.59)-25*rough+25*t(.758,.77)-25*fine+25*t(.863,.875)+5*away-bevel;
    const z=13-13*high-first*(4.5+8.5*face)-feed*(5+1.5*t(.63,.66)+1.3*t(.758,.77))-span(.863,.875,.906,.95)*(8.8-bevel);
    Object.assign(s,{x,z,high,rough,fine,test,bevel,flight,out,face,height:3*(1-t(.21,.285)),
      spin:360*(fault?2*t(.06,.17):9*t(.34,.59)+12*t(.66,.95)),jaw:3*(1-t(.015,.08)),
      cue:[fault?'⚠ 扳手飞出 · 禁止实机演示':'⚠ 开机前必拔卡盘扳手！',
        '刀尖高度偏差 '+(3*(1-t(.21,.285))).toFixed(1)+' mm',
        '径向车端面 · Z0',p<.59?'短程试车外圆':'停稳测径 · X0 在轴线',
        p<.742?'粗车 · 留精车余量':p<.771?'退刀返回':'精车 · 成形轴肩',
        p<.905?'端边倒角':p<.95?'退刀 · 停转主轴':'停稳检验 · 复测轴径与肩距'][i]});
  }
}

// 将迎面半圈的累计弧长映射为支管极角，枪位、送丝和焊纹共用同一张表。
const seamAngle=(()=>{
  const lengths=[0];
  let last=10;
  for(let i=1;i<=180;i++) {
    const y=Math.sqrt(100-(7*Math.sin(i*Math.PI/180))**2);
    lengths.push(lengths[i-1]+Math.hypot(7*Math.PI/180,y-last));
    last=y;
  }
  return lap=>{
    const d=lap*lengths[180],i=Math.max(1,lengths.findIndex(v=>v>=d));
    return 181-i-(d-lengths[i-1])/(lengths[i]-lengths[i-1]);
  };
})();

// 以板面为零，正深度向下。刀尖可以退回，已切除的材料不能随之还原。
function workshopMotion(s,tig) {
  const {progress:p,step:i,fault}=s;
  const t=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
  const span=(a,b,c,d)=>t(a,b)-t(c,d);
  if(!tig) {
    const cycle=t(.16,.34),fly=fault?t(.18,.34):0;
    const pilot=span(.505,.54,.54,.555)*11+span(.555,.582,.582,.598)*15;
    const drill=span(.605,.633,.633,.648)*12+span(.648,.676,.676,.697)*15;
    const ream=span(.707,.789,.798,.854),bevel=span(.87,.925,.937,.982);
    const feed=fault?15:9.5*span(.35,.424,.434,.493)+pilot+drill+15*ream+11*bevel;
    const bit=fault?2:i<3?0:i===3?(p<.6?1:2):i-1;
    // 刀尖距板面 8，按两次进给的最大切入量保留已去除材料。
    const depth=(a,b,c,d,h)=>Math.min(6,Math.max(0,h*t(a,b)-8,15*t(c,d)-8));
    Object.assign(s,{bit,feed,fly,clamp:fault?0:t(.215,.307),punch:span(.16,.196,.201,.22),
      spin:360*(fault?14*cycle:8*t(.346,.495)+6*t(.502,.596)+5*t(.604,.698)+2*t(.704,.852)+3*t(.869,.98)),
      spot:Math.max(t(.19,.2)*.3,9.5*t(.35,.424)-8),pilotDepth:depth(.505,.54,.555,.582,11),
      drillDepth:depth(.605,.633,.648,.676,12),reamDepth:Math.max(0,Math.min(6,15*t(.707,.789)-8)),bevel:t(.916,.925),
      chip:i===3 && feed>8 && (p<.54 || p>.555&&p<.582 || p>.605&&p<.633 || p>.648&&p<.676),
      cue:['⚠ 严禁戴手套防卷入',fault?'⚠ 薄板甩飞 · 禁止手扶':p<.216?'样冲定位':'夹紧吊耳 · 锁死压板',
        '中心钻 · 浅锥窝',p<.6?'导孔 · 啄钻排屑':'扩孔 · 留铰削余量',
        '多刃铰刀 · H7 待检',p<.938?'90° 锪钻 · 孔口倒角':p<.983?'抬刀退出':'主轴停稳 · 检验孔径'][i]});
    return;
  }
  // 对称点固后示范迎面半圈。用相贯线弧长采样，而非按投影横坐标推进。
  const lap=t(.62,.86),index=t(.48,.62)*4,k=Math.min(3,Math.floor(index)),phase=index-k;
  const stops=[90,270,0,180,180],mix=Math.min(1,phase*2);
  const angle=i<3?90:i===3?stops[k]+(stops[k+1]-stops[k])*Math.max(0,2*phase-1):seamAngle(lap);
  const gas=fault?0:t(.30,.408)*(1-t(.955,.96)),arc=!fault && (i===4 || i===3 && phase<.5);
  const dip=(1-Math.cos(lap*40*Math.PI))/2;
  Object.assign(s,{angle,lap,gas,arc,dip,clean:t(0,.15),clamp:t(.16,.24),ground:t(.222,.295),
    lift:10*(1-t(.30,.46)+t(.968,1))+(i===3?5*Math.sin(Math.PI*Math.max(0,phase*2-1)):0),
    tacks:i<3?0:i===3?k+Number(mix>.4):4,beads:fault?Math.floor(20*t(.32,.43)):Math.floor(lap*40+.00001),
    cue:['马鞍口间隙 ≤ 0.5 mm',p<.239?'夹具对称压紧':'夹牢回路线',
      fault?'⚠ 缺气后果预览 · 氧化气孔':'氩气 '+(10*gas).toFixed(1)+' L/min',
      '对称点固 · '+(k+1)+' / 4','75° 推焊 · 15° 点送',
      p<.96?'熄弧保气 · '+((.96-p)*40).toFixed(1)+' s':'停气 · 检查弧坑'][i]});
}

// 床身运丝与电柜高频分别控制。2D 和 3D 按同一进度压丝、拔柄。
function edmDriveState(p) {
  const t=Math.min(1,Math.max(0,(p-.72)/.06));
  return {
    motor:p>=.48 && p<.81 || p>=.86,
    stop:p>=.81 && p<.86,
    tight:t*t*(3-2*t),
    pull:Math.min(1,Math.max(0,(p-.81)/(.85-.81))),
    pulse:p>=.952
  };
}

const machine3DRegistry = {};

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
    const sample=group(3,[0,-8,0]),chip=group(3,[0,-8,0]);
    ring(sample,brass,9.18,-23,0,9.18,5,6,Z);
    box(chip,ruby,18.56,-23,0,.4,6,5);
    model.update=({v,demo,fault})=>{
      sample.visible=demo!=null;
      chip.visible=sample.visible&&fault;
      model.target=[v/2,-12,0];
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
    model.update=({v,pressure,ticks})=>{
      const gap=ticks/100;
      model.target=[-5,0,0];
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
    const point=dial(3,[0,6,0],10);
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
    model.update=({v,mode,delta})=>{
      model.target=[4,10,16];
      disc.matrix=pose(10,0,2,0,-v);
      const h=1.93+delta*.025, angle=mode===2?30:0;
      tip.matrix=pose(4-6*Math.sin(rad(angle)),h,16,0,0,-angle);
      point(pose(4,h+16,16),98+delta);
      model.labels=[];
      label(tip,[0,0,0],angle?'杠杆测头 · 30°':'测头 · '+((98+delta)/100).toFixed(2)+' mm');
      label(disc,[17,1,0],'制动盘 · '+v+'°');
    };
  }
  function bore() {
    model.iso=[-24,18];
    const hub=group(0,[-8,-8,0]), stem=group(1,[4,8,2]), bridge=group(2,[6,1,10]);
    const point=dial(3,[4,8,2],12);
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
    model.update=({v,scale,ticks})=>{
      model.target=[0,25,0];
      stem.matrix=pose(0,0,0,0,0,v);
      bridge.matrix=stem.matrix.scale(scale,1,1);
      point(stem.matrix.translate(0,51,0),ticks-4200);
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
    const debris=group(3,[9,0,0]);
    box(debris,ruby,19,.5,0,21,1,18);
    model.update=({mode,h,dirt,loaded})=>{
      debris.visible=!!dirt && loaded;
      fixture.matrix=pose(0,dirt);
      model.target=[12,h,0];
      slide.matrix=pose(0,h);
      fixture.visible=loaded;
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
    model.update=({mode,insert,pass:allowed})=>{
      model.labels=[];
      model.target=[15,0,0];
      for(const s of sleeves) s.sleeve.visible=mode===s.mode;
      gauges.forEach((g,i)=>{
        const pass=allowed[i];
        g.matrix=pose(-19+18*insert[i],i?-15:15);
        label(g,[14,0,4],(i?'止端':'通端')+(pass?(insert[i]<1?' · 试入':' · 通过'):' · 止于孔口'));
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
    model.update=({mode,probe,fault})=>{
      const [x,y,z]=probe;
      model.target=probe;
      bridge.matrix=pose(0,0,z-7);
      truck.matrix=pose(x,0,z-7);
      ram.matrix=pose(x,y,z);
      zone.visible=mode===2&&!fault;
      model.labels=[];
      label(ram,[0,5,0],fault&&mode===2?'单侧取点不足':['红宝石测球 · 基准面 A','轴线 B · 内壁取点','公差带 · Ø0.05 mm'][mode]);
    };
  }

  function edm() {
    model.iso=[-23,19];
    const iron=mat(0x2e333b,.36,.58), paint=mat(0x3f4752,.42,.44), steel=mat(0x9da7b2,.80,.32);
    const chrome=mat(0xd8dfe6,.94,.16), brass=mat(0xcca042,.88,.26), amber=mat(0xc99a2e,.20,.42);
    const rubber=mat(0x181b20,.08,.72), wire=mat(0x62beff,.88,.18,.28), lamp=mat(0x1ace79,.18,.27,.72);
    const vec=[[-15,2,7],[4,4,17],[0,15,-11],[0,13,26],[10,0,11],[4,-13,1],[19,0,-9]];
    const unit=i=>group(i,vec[i]);
    const bed=group(-1,[0,-5,-4]), drive=unit(0), carriage=unit(0), drum=unit(0), crank=group(0,[-15,2,22]);
    const turns=unit(0), mess=unit(0), clamp=unit(0), prewind=unit(0), feed=unit(0), spool=unit(0), rack=unit(0);
    const wheels=unit(1), arms=unit(2), tension=unit(3), table=unit(4), tank=unit(5), cabinet=unit(6);
    const lock=unit(6), run=unit(6), sparks=unit(4), gauge=unit(1);
    const panel=group(6,[-20,0,19]), startKey=group(6,panel.explodeVec), stopKey=group(6,panel.explodeVec);
    const parts=[carriage,wheels,arms,tension,table,tank,panel];
    const anchors=[[0,9,0],[24,50,14],[8,50,3],[0,7,2],[22,32,17],[29,39,11],[0,4,2]];
    // X 向悬臂与 Z 向拖板正交。筒中心 x=-36、y=26，导轮槽面 z=11。
    const cx=-36, cy=26, plane=11;
    box(bed,iron,-8,0,0,102,9,42);
    box(bed,paint,-36,0,6,44,9,82);
    box(bed,steel,-36,4.6,6,44,1,82);
    for(const [x,z] of [[-52,-29],[-52,41],[-20,41],[35,15],[35,-15]]) {
      cyl(bed,rubber,x,-6,z,3.4,3);
      cyl(bed,steel,x,-4.8,z,3.6,.7);
    }
    box(bed,paint,-36,0,47,38,6,1);
    for(const x of [-52,-20]) screw(bed,x,0,48);
    for(const x of [-45,-27]) {
      box(drive,iron,x,6,6,4,2,78);
      cyl(drive,chrome,x,8,6,1.28,78,Z);
    }
    cyl(drive,steel,cx,7,6,1.4,78,Z);
    add(drive,geo.helix(1.46,76,50,.24),chrome,pose(cx,7,6,...Z));
    box(carriage,paint,0,-15,0,27,3.5,42);
    for(const s of [-1,1]) {
      const z=s*18.8;
      add(carriage,shape('prism',[[-11,-13.5],[11,-13.5],[11,-8],[7,5],[4,8],[-4,8],[-7,5],[-11,-8]],3.8),iron,pose(0,0,z));
      cyl(carriage,paint,0,0,z,6.3,4.2,Z);
      cyl(carriage,chrome,0,0,z,4.6,4.6,Z);
      cyl(carriage,black,0,0,z,3.6,5,Z);
      for(const x of [-7,7]) screw(carriage,x,-9,z+2,.95);
      cyl(drum,steel,0,0,s*15.5,10.4,1.2,Z,72);
      cyl(drum,chrome,0,0,s*16.3,8.6,.55,Z,64);
      each(6,(_,a)=>screw(drum,7.4*Math.cos(rad(a)),7.4*Math.sin(rad(a)),s*16.66,.76));
    }
    cyl(drum,chrome,0,0,0,9.3,30,Z,96);
    cyl(drum,chrome,0,0,0,3.1,44,Z);
    cyl(drum,rubber,0,0,22,2.05,.12,Z,6);
    // 后端同轴电机、前端警示贴与六角插柄。
    cyl(carriage,iron,0,0,-29,6.9,15,Z);
    each(18,(_,a)=>box(carriage,paint,7*Math.cos(rad(a)),7*Math.sin(rad(a)),-29,1.25,.66,12,[0,0,a]));
    for(const z of [-36,-22]) cyl(carriage,steel,0,0,z,7.45,1.25,Z);
    cyl(carriage,paint,0,0,-37,6.4,1.5,Z);
    add(carriage,shape('prism',[[-4,0],[4,0],[0,6.7]],.25),mat(0xffc323,.14,.38,.24),pose(0,-12,20.9));
    box(carriage,black,0,-8.3,21.1,.81,2.6,.25);
    ball(carriage,black,0,-10.5,21.2,.53);
    cyl(crank,chrome,0,0,25,1.55,8,Z,6);
    box(crank,chrome,5,0,29,10,2.3,2);
    for(const x of [0,10]) cyl(crank,chrome,x,0,29,1.65,2.4,Z);
    cyl(crank,chrome,10,0,34,1.12,10,Z);
    cyl(crank,rubber,10,0,35,1.65,7,Z);
    // -X 裙板上的换向滑杆、挡块和微动开关。
    cyl(drive,chrome,-60,3,6,1,72,Z);
    for(const z of [-29,41]) box(drive,paint,-59,2,z,5,6,3);
    box(drive,amber,-59.5,0,10,2,9,16);
    for(const z of [6,14]) {
      cyl(drive,rubber,-61,0,z,2.45,1.6,X);
      cyl(drive,lamp,-62,0,z,1.65,1.4,X);
    }
    const stops=[-1,1].map(s=>{
      const g=unit(0);
      box(g,steel,-60,4,0,4,12,3.6);
      knurl(g,chrome,-63,8,0,1.75,3.2,14);
      return g;
    });
    // 前左裙边的防水盒。按钮沿倾斜面板的局部法线下沉。
    panel.matrix=pose(-52,5,47,-38,-6);
    box(panel,iron,0,0,0,20,10.5,5);
    box(panel,rubber,0,0,2.55,19.6,10,.5);
    box(panel,paint,0,0,3,18.9,9.4,.7);
    for(const s of [-1,1]) {
      box(panel,iron,s*9.4,0,3.6,.85,10,2.6);
      box(panel,iron,0,s*4.75,3.6,18.5,.8,2.6);
      cyl(panel,rubber,s*4.8,0,3.5,3.75,1,Z);
      ring(panel,chrome,s*4.8,0,4,3.45,2.85,.85,Z);
    }
    const goLight=mat(0x04ed62,.12,.23,1.1), stopLight=mat(0xff1721,.12,.23,1.1), pilot=mat(0xffbd18,.1,.28);
    const goOff=mat(0x075538,.1,.46), stopOff=mat(0x821520,.1,.46);
    cyl(panel,pilot,0,2.4,3.6,.94,1,Z);
    for(const key of [startKey,stopKey]) {
      cyl(key,rubber,0,0,-.9,2.78,1.6,Z);
      turned(key,key===startKey?goLight:stopLight,0,0,0,[[0,-.7],[2.76,-.7],[2.76,.45],[2.4,.8],[0,.8]],Z);
    }
    // 预绕和单层排丝从前向后生长；局部 +Y 经 -90° 绕 X 转向 -Z。
    const coil=(g,z,length,n)=>add(g,geo.helix(9.54,length,n,.255,40),wire,pose(0,0,z,-90,0,90));
    coil(prewind,13.2,2.4,3);
    coil(turns,0,24,32);
    box(clamp,brass,0,9.6,15.5,3,1.3,2.1);
    screw(clamp,0,10.4,15.5,1,O);
    const snarl=[];
    each(421,i=>{
      const a=i*.174,r=10.2+4.7*Math.sin(a*.72)**2;
      snarl.push([r*Math.cos(a),r*Math.sin(a),3+6.9*Math.sin(a*.31)+2.8*Math.sin(a*1.59)]);
    });
    pipe(mess,ruby,snarl,.55);
    box(rack,paint,-18,8,33,8,7,9);
    box(rack,iron,-18,16,32,3,15,3);
    cyl(rack,chrome,-18,22,37,1.6,14,Z);
    cyl(spool,steel,0,0,0,5.6,7,Z);
    for(const z of [-3.6,3.6]) {
      cyl(spool,paint,0,0,z,7,1,Z);
      cyl(spool,brass,0,0,z,2.8,1.6,Z,6);
    }
    pipe(feed,wire,[[-18,27.6,38],[-17,34,31],[-22,36,16],[-30,35.54,11],[cx,35.54,11]],.3);
    // 两根悬臂沿 +X，四颗独立 V 槽轮中心严格共面。
    box(arms,iron,-3,31,-7,14,53,14);
    box(arms,paint,-3,58,-7,15,3,15);
    for(const x of [-7,1]) box(arms,chrome,x,31,.3,1.8,47,.9);
    for(const y of [13,50]) {
      box(arms,iron,-3,y,1,15,13,3);
      box(arms,paint,8,y,4,40,8,7);
      box(arms,steel,8,y+3.2,7.6,36,.75,.4);
      for(const x of [-9,24]) {
        box(arms,iron,x,y,7,10,11,3);
        wheel(wheels,x,y);
      }
      for(const x of [1,15]) screw(arms,x,y,7.8,.93);
    }
    function wheel(g,x,y) {
      turned(g,chrome,x,y,plane,[[0,-2],[5.38,-2],[5.38,-.9],[4.62,0],[5.38,.9],[5.38,2],[0,2]],Z,56);
      cyl(g,iron,x,y,13,3.75,.3,Z);
      ring(g,brass,x,y,13.3,3.25,2.5,.4,Z);
      screw(g,x,y,13.6,1.8);
    }
    for(const y of [19,44]) {
      box(wheels,white,25.5,y,10,4.8,3,5);
      box(wheels,brass,28.25,y,11,1,3.2,3);
      screw(wheels,25.5,y,12.6,.87);
    }
    // 十字滑台，前缘多褶橡胶护罩与带下切槽的精密台面。
    box(table,iron,21,13,-11,34,15,16);
    for(const x of [10,32]) box(table,chrome,x,21,-8,4,2,22);
    box(table,paint,21,23,-7,36,3,24);
    for(const z of [-13,1]) box(table,chrome,21,25,z,37,2,3);
    box(table,iron,21,27,-5,38,3,22);
    each(16,i=>{
      const x=4.5+i*2.15;
      for(const s of [-1,1]) box(table,rubber,x+s*.52,17.2,.4,1.62,7.2,.95,[0,s*47,0]);
    });
    for(const x of [6,13.5,21,28.5,36]) {
      box(table,steel,x,28.6,-5,4,.8,22);
      box(table,steel,x,29.35,-5,6.3,.82,22);
    }
    for(const x of [12,36]) {
      box(table,paint,x,29,9,7,3,18);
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
    box(tank,paint,20,0,23.8,39,9,7);
    box(tank,alum,20,4.7,23.8,40,1,7.6);
    box(tank,black,26,0,27.4,18,4,.4);
    box(tank,wire,26,-.45,27.7,16,1.9,.3);
    cyl(tank,brass,7,5.5,24,2.5,1.5);
    const jets=[];
    for(const s of [-1,1]) {
      const jet=unit(5);
      jets.push(jet);
      const y=31.5+s*8;
      turned(tank,brass,29,y,11,[[.6,-2],[1.5,-2],[3,1],[3,2],[.6,2],[.6,-2]],s===1?O:[180,0,0]);
      pipe(tank,rubber,[[29,y,9],[29,y,5],[32,y,3],[33,y+s*3,1],[33,y+s*6,-4]],.87);
      cyl(jet,mat(0x208cee,.05,.16,.35,.54),29,31.5+s*3.4,11,1.63,5.7);
      for(let i=0;i<5;i++) {
        const a=i*2.4;
        pipe(jet,wire,[[29+Math.cos(a),y-s*2,11+Math.sin(a)],[29+1.6*Math.cos(a),31.5+s*1.2,11+1.6*Math.sin(a)]],.1);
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
    box(cabinet,steel,55,17,6,18,34,.8);
    box(cabinet,paint,55,43,6,19,17,1);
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
    cyl(run,lamp,55,29,8,1.6,1,Z);
    cyl(cabinet,amber,61,29,8,2.5,1.2,Z);
    cyl(cabinet,red,61,29,9.5,2,2.2,Z);
    box(cabinet,iron,62,19,7,1.5,6,1.5);
    // 外公切线。每段按弧长分配采样点，网格索引、引导珠和运丝标记共用同一路径。
    const tangent=(y,sign)=>{
      const dx=-9-cx, dy=y-cy;
      return (Math.atan2(dy,dx)+sign*Math.acos((9.54-5)/Math.hypot(dx,dy)))*180/Math.PI;
    };
    const low=tangent(13,-1), high=tangent(50,1);
    const path=arc(cx,cy,plane,9.54,90,360+low,18);
    const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
    function straight(end) {
      // 筒面到后下轮放慢，留出识别第一处切线的时间。
      const start=path.at(-1), count=Math.ceil(Math.hypot(...start.map((x,i)=>x-end[i]))/.75);
      for(let i=1;i<=count;i++) path.push(lerp(start,end,i/count));
    }
    function around(x,y,a,b) {
      const [first,...rest]=arc(x,y,plane,5,a,b,Math.ceil((b-a)/8));
      straight(first);
      path.push(...rest);
    }
    const exit=path.length-1;
    around(-9,13,low,-90);
    const entry=path.length-1-Math.ceil((-90-low)/8);
    const press=exit+Math.round((entry-exit)*(-18.5-path[exit][0])/(path[entry][0]-path[exit][0]));
    const [tx,ty]=path[press];
    // 下臂桥台固定在床身。弹簧推臂带动竖轴轮沿 -Z 进给，槽底与丝心相距一个丝半径。
    const bridge=unit(3), grip=unit(3);
    box(bridge,iron,tx,6.1,19,7.6,2,16);
    box(bridge,paint,tx,8,25,7,4,3);
    cyl(bridge,chrome,tx,8.2,21,1,13,Z);
    add(bridge,geo.helix(1.52,5.5,6,.3),brass,pose(tx,8.2,20.8,...Z));
    box(tension,iron,0,-2.7,2.5,5,1.65,7);
    cyl(tension,chrome,0,1,0,1.3,8);
    turned(tension,chrome,0,0,0,[[0,-1.8],[3.7,-1.8],[3.7,-1.1],[2.85,0],[3.7,1.1],[3.7,1.8],[0,1.8]],O,56);
    cyl(tension,brass,0,2.2,0,2.15,.8);
    knurl(grip,steel,0,0,0,2.35,6,22);
    screw(tension,0,9.4,0,1.4,O);
    around(24,13,-90,0);
    around(24,50,0,90);
    around(-9,50,90,high);
    const split=path.length-1, rear=path[split];
    const finish=arc(cx,cy,plane+24,9.54,high,90,8);
    straight(finish[0]);
    const returned=path.length-1, route=unit(1), back=unit(1), wrap=unit(1), bead=unit(1);
    // 分开变换压点两侧，保持筒面、后下导轮的切点固定，不重建丝网格。
    const spans=[unit(1),unit(1),unit(1),route], cuts=[0,exit,press,entry,split];
    spans.forEach((g,i)=>{
      g.skipFit=true;
      pipe(g,wire,path.slice(cuts[i],cuts[i+1]+1),.42);
    });
    pipe(back,wire,path.slice(split),.42);
    pipe(wrap,wire,finish,.42);
    path.push(...finish.slice(1));
    ball(bead,mat(0xffc84c,.15,.25,1.8),0,0,0,1.65);
    ball(bead,mat(0xffb12b,.1,.4,1,.35),0,0,0,2.8);
    const markers=Array.from({length:14},()=>{
      const g=unit(1);
      ball(g,mat(0xa1eaff,.1,.35,1),0,0,0,.62);
      return g;
    });
    function along(i,slack) {
      const j=Math.floor(i);
      const pt=lerp(path[j],path[j+1]||path[j],i-j);
      if(i>exit && i<entry) pt[2]+=slack*(i<press?(i-exit)/(press-exit):(entry-i)/(entry-press));
      return pt;
    }
    cyl(gauge,lamp,32,31.5,16,.32,25);
    cyl(gauge,ruby,34,31.5,16,.27,25,[0,0,-7]);
    box(gauge,steel,33,19,16,8,1,3);
    for(const g of [turns,mess,clamp,prewind,sparks,drum,bead,feed,route,back,wrap,...markers]) g.skipFit=true;
    const ramp=(p,a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
    model.update=({process,part,step,fault,progress,playing,live},time)=>{
      const p=process?progress:1, phase=(a,b)=>ramp(p,a,b);
      const {motor,stop,tight,pull,pulse}=edmDriveState(process?p:0);
      const jam=process && step===3 && fault, running=process && p>=.86, on=pulse;
      const start=phase(.14,.185), wind=phase(.215,.26), lay=phase(.48,.72);
      const slack=Math.min(1.6,4*(1-tight));
      const clock=running ? (p-.86)*40 : 0;
      const travel=!process ? 0 : running ? 12*Math.cos(clock*2*Math.PI) : -14.4*start+2.4*wind+24*lay;
      const angle=process ? -360*(3*wind+32*lay+(travel-12)*Number(running)/.75) : 0;
      carriage.matrix=pose(cx,cy,plane+travel);
      drum.matrix=turns.matrix=prewind.matrix=mess.matrix=pose(cx,cy,plane+travel,0,0,angle);
      clamp.matrix=drum.matrix.translate(0,process?2*(1-phase(.18,.2)):0,0);
      crank.visible=!process || p>=.18 && p<.86;
      crank.matrix=pose(cx,cy,plane+travel+(process?13*(1-phase(.18,.215))+18*pull:0),0,0,90-360*3*wind);
      stops.forEach((g,i)=>{
        g.matrix=pose(0,0,10+(i?1:-1)*(18+(process?5*(1-phase(.015,.09)):0)));
      });
      rack.visible=spool.visible=process && p<.72;
      spool.matrix=pose(-18,22+16*(1-phase(.06,.14)),38,0,0,angle*.65);
      feed.visible=process && p>=.185 && p<.72;
      feed.items[0].fraction=phase(.185,.20);
      turns.items[0].fraction=lay;
      prewind.items[0].fraction=wind;
      mess.visible=!!jam;
      tension.matrix=pose(tx,ty,plane+3.27+4*(1-tight));
      grip.matrix=tension.matrix.translate(0,6.3,0).rotate(0,0,90);
      startKey.matrix=panel.matrix.translate(-4.8,0,motor?4.42:5.65);
      stopKey.matrix=panel.matrix.translate(4.8,0,stop?4.42:5.65);
      startKey.items[1].material=motor?goLight:goOff;
      stopKey.items[1].material=motor?stopOff:stopLight;
      pilot.emissive=motor ? .85 : 0;
      gauge.visible=process && step===4;
      // 依次通过四轮、回到筒面（46%），最后贴筒绕至固定端（48%）。
      const tip=split*phase(.26,.437)+(returned-split)*phase(.437,.46)+8*phase(.46,.48);
      spans.forEach((g,i)=>g.items[0].fraction=ramp(tip,cuts[i],cuts[i+1]));
      for(const [g,end] of [[spans[1],exit],[spans[2],entry]]) {
        const slope=slack/(tx-path[end][0]);
        g.matrix=pose(0,0,-slope*path[end][0]);
        g.matrix.m13=slope;
      }
      back.items[0].fraction=phase(.437,.46);
      wrap.items[0].fraction=phase(.46,.48);
      wrap.matrix=pose(0,0,travel-12);
      // 回丝的筒端跟随拖板，轮端保持共面。绕丝区内出丝点固定。
      const skew=(travel-12)/(finish[0][0]-rear[0]);
      back.matrix=pose(0,0,-skew*rear[0]);
      back.matrix.m13=skew;
      bead.visible=process && step===2;
      const point=along(tip,slack);
      if(tip>split) point[2]+=tip>returned ? travel-12 : skew*(point[0]-rear[0]);
      bead.matrix=pose(...point);
      markers.forEach((g,i)=>{
        g.visible=running;
        if(!running) {g.matrix=pose();return;}
        const t=(i/markers.length+(12-travel)*.22)%1*returned, point=along(t,slack);
        if(t>split) point[2]+=skew*(point[0]-rear[0]);
        g.matrix=pose(...point);
      });
      lock.visible=!on;
      run.visible=sparks.visible=on;
      jets.forEach((g,i)=>{
        const y=31.5+(i?6:-6);
        g.visible=running && p>.93;
        g.matrix=pose(0,y,0).scaleSelf(1,Math.max(.001,phase(.93,.948)),1).translateSelf(0,-y,0);
      });
      // 选中末步时只循环显示放电亮度，运丝位置严格由进度决定。
      const lightTime=clock+(live&&!playing?time:0);
      sparks.matrix=pose(29,33,11,0,0,16*Math.sin(lightTime*32)).scaleSelf(.92+.24*Math.cos(lightTime*46));
      for(const g of groups) g.highlight=!process && g.part===part ? (part===0 ? .09 : .25) : 0;
      for(const g of stops) if(process && step===0) g.highlight=.96;
      if(process && step===1) clamp.highlight=1.2;
      if(gauge.visible) tension.highlight=.4;
      model.labels=[];
      if(!process) label(parts[part],anchors[part],instruments.find(t=>t.id===id).parts[part][0]);
      else {
        const [g,pt,name]=[
          [p<.07?stops[0]:spool,p<.07?[-62,6,0]:[0,0,4],p<.07?'侧壁换向限位':'Ø0.18 mm 新钼丝盘'],
          [crank.visible?crank:carriage,crank.visible?[10,0,35]:[0,8,15],p<.2?'移筒 · 端盖压头':'插柄预绕 3 圈'],
          [bead,O,'闭环电极丝'],
          jam?[carriage,[0,9,12-24*lay],'叠丝松圈 · 卡断风险']:[startKey,O,'上丝按钮 · 运丝启动'],
          stop?[stopKey,O,'近限位 · 按停']:[tension,anchors[3],'张紧轮 · 自动张紧'],
          [tank,[29,39,11],on?'冲液 · 脉冲起割':p>.93?'乳化液包丝':'空载往复换向']
        ][step];
        label(g,pt,name);
        if(g===bead) model.labels[0].tip=true;
        if(stop) model.labels.push({group:crank,point:[10,0,35],text:'⚠ 开机前必拔摇把',warning:true});
        else label(cabinet,[on?55:49,29,8],on?'高频 ON':'高频 OFF');
      }
      return on && live && !playing;
    };
  }
  // 结构视图按部件选中；流程视图跟踪当前动作点。
  function assembly(vectors,iso) {
    model.iso=iso;
    const tool=instruments.find(t=>t.id===id);
    const unit=i=>group(i,vectors[i]);
    const focus=(s,parts,actions)=>{
      if(!machine3DRegistry[id]) model.target=model.detail?.point;
      const [g,point]=s.process?actions[s.step]:parts[s.part];
      model.labels=[{group:g,point,text:s.process?s.cue:tool.parts[s.part][0],warning:!!s.fault || s.cue?.includes('⚠')}];
      for(const a of groups) a.highlight=!s.process && s.part===a.part ? .32 : 0;
    };
    return {unit,focus};
  }
  const paint=mat(0x206864,.35,.53), yellow=mat(0xffb82c,.35,.37), light=mat(0x32ecad,.15,.28,.75);
  const glass=mat(0x7ebcdb,.12,.18,.05,.12), chrome=mat(0xe2e7ed,.93,.19);
  function wheel(g,x,y,z,r,rot=Z) {
    const m=pose(x,y,z,...rot);
    add(g,shape('torus',r,.65),chrome,m);
    add(g,shape('cylinder',1.6,1.6,3,24),iron,m);
    each(3,(_,a)=>add(g,shape('box',r,.85,.95),steel,m.rotate(0,a,0).translate(r/2,0,0)));
    add(g,shape('cylinder',.8,.8,3.5,18),black,m.translate(r,1.6,0));
  }
  function drillPress() {
    const {unit,focus}=assembly([[0,16,-5],[0,4,16],[21,5,0],[0,-12,0],[0,1,13],[-18,5,0],[-18,0,20]],[-33,18]);
    const head=unit(0),spindle=unit(1),hub=unit(2),stand=unit(3),vise=unit(4),pads=unit(4);
    const tab=unit(4),guard=unit(6),buttons=unit(5),punch=unit(4),trail=unit(4),chip=unit(1);
    const enamel=mat(0x306285,.36,.52),edge=mat(0x8ab4c9,.21,.24,.1,.26);
    // 底座、带 T 槽的升降台和后立柱。主轴中心线 x=0,z=10。
    box(stand,iron,0,2,-3,52,4,65);
    box(stand,enamel,0,5,-3,49,3,62);
    cyl(stand,iron,0,9,-23,10,7);
    cyl(stand,chrome,0,51,-23,5.2,86);
    cyl(stand,enamel,0,23,-23,7,13);
    box(stand,enamel,0,22,-9,13,7,24);
    cyl(stand,steel,9,24,-23,1.5,7,X);
    cyl(stand,black,13,20,-23,1,10);
    ball(stand,red,13,15,-23,1.7);
    box(stand,iron,0,25,9,54,5,38);
    each(5,i=>box(stand,steel,0,28,-6.2+7.6*i,54,1.5,6.1));
    for(const x of [-17,-6,6,17]) box(stand,black,x,6.52,7,1.6,.1,32);
    // 夹具两边支承，板下留空。分层孔壁和锥面保留各刀切除的体积。
    box(vise,blue,0,30,10,42,2.5,26);
    for(const k of [-1,1]) {
      box(vise,iron,10*k,33,10,8,4,15);
      box(vise,enamel,0,34,10+k*10,31,6,5);
      box(vise,steel,0,37,10+k*8.5,31,4,2);
      box(pads,brass,21*k,32.25,10,10,2,6);
      cyl(pads,steel,22*k,33.5,10,1.7,3,O,6);
      box(pads,iron,24*k,30,10,4,2.5,6);
    }
    cyl(vise,steel,0,34,24,2.1,5,Z,6);
    cyl(vise,chrome,0,34,27,.65,16,X);
    for(const x of [-8,8]) ball(vise,black,x,34,27,1.2);
    // 吊耳轮廓中心留方窗，用四组斜切棱柱过渡到圆形通孔。
    for(const k of [-1,1]) {
      box(tab,steel,9.75*k,0,0,10.5,6,15);
      box(tab,steel,0,0,6*k,9,6,3);
    }
    each(4,(_,a)=>{
      // 沿内圆逐扇填充，内壁半径 3.5，孔口倒角单独成形。
      each(8,j=>{
        const corner=b=>[3.5*Math.cos(rad(b)),3.5*Math.sin(rad(b))];
        const u=-45+j*11.25,v=u+11.25;
        add(tab,shape('prism',[corner(u),[4.5,4.5*Math.tan(rad(u))],[4.5,4.5*Math.tan(rad(v))],corner(v)],6),steel,pose(0,0,0,90,a));
      });
    });
    turned(tab,steel,0,0,0,[[3,-3],[3.5,-3],[3.5,3],[3,2.5],[3,-3]]);
    const layers=[unit(4),unit(4),unit(4),unit(4)];
    const dimple=unit(4);
    cyl(layers[0],steel,0,.5,0,1.5,1);
    turned(dimple,alum,0,0,0,[[1.5,0],[0,-1]]);
    ring(layers[1],steel,0,.5,0,2.65,1.5,1);
    ring(layers[2],steel,0,.5,0,3,2.65,1);
    turned(layers[3],steel,0,0,0,[[3,0],[3.5,.5],[3,.5],[3,0]]);
    cyl(punch,iron,0,0,0,.85,7);
    turned(punch,chrome,0,-3.5,0,[[0,-1.6],[.85,0]]);
    pipe(trail,ruby,Array.from({length:37},(_,i)=>[19*Math.cos(i*.15),44,10+19*Math.sin(i*.15)]),.55);
    add(trail,shape('prism',[[0,0],[6,1],[1,4]],1),ruby,pose(13,44,-5,90));
    // 铸造机头、外置电机及圆头皮带轮箱。
    box(head,enamel,0,85,-4,25,17,44);
    cyl(head,enamel,0,85,12,12.5,17);
    cyl(head,iron,0,82,-31,10,23);
    each(15,(_,a)=>add(head,shape('box',1.2,17,2),alum,pose(0,82,-31,0,a).translate(0,0,10)));
    for(const [y,r,h,m] of [[94,14,2,black],[98,14,6,enamel],[101.5,13,1,alum]]) {
      box(head,m,0,y,-10,r*2,h,44);
      for(const z of [-32,12]) cyl(head,m,0,y,z,r,h);
    }
    each(5,i=>box(head,black,-8+i*4,102.1,-29,2,.3,10));
    box(head,black,0,86,24,13,5,1);
    digits(head,4116,0,86,24.55,3.3,white);
    box(buttons,iron,-13,82,16,10,17,9);
    box(buttons,white,-13,82,20.6,9,16,.7);
    cyl(buttons,yellow,-13,86,21,3.7,1,Z);
    cyl(buttons,ruby,-13,86,23,2.8,3,Z);
    for(const k of [-1,1]) cyl(buttons,k<0?green:red,-13+k*2.15,78,21.6,1.65,2,Z);
    box(guard,alum,-10,64,15,1.5,26,2);
    ring(guard,edge,0,59,10,12,11.7,25,O,145,18);
    ring(guard,yellow,0,71,10,12.3,11.5,1.3,O,145,18);
    ring(guard,iron,0,46.5,10,12.1,11.7,.6,O,145,18);
    box(guard,yellow,-7,66,20,5,5,.6);
    cyl(guard,red,-7,66,20.4,1.9,.4,Z);
    box(guard,white,-7,66,20.65,3,.55,.2,[0,0,-45]);
    box(head,alum,12.6,83,-5,1,15,4);
    each(11,i=>box(head,black,13.2,77+1.2*i,-5,.3,.25,i%5?1.5:3));
    cyl(hub,iron,0,0,0,4.5,7,X);
    each(3,(_,a)=>{
      const m=pose(3,0,0,a+12);
      add(hub,shape('cylinder',.85,.85,17),chrome,m.translate(0,10,0));
      add(hub,shape('sphere',2.5),black,m.translate(0,19,0));
      add(hub,shape('cylinder',2,2,3),red,m.translate(0,17,0));
    });
    // 以刀尖为局部原点，套筒、三爪和刀具沿同一轴运动。
    cyl(spindle,chrome,0,32,0,4.8,17);
    turned(spindle,iron,0,0,0,[[0,15],[4,15],[6.3,19],[6.3,24],[5,25],[0,25]]);
    cyl(spindle,steel,0,22,0,6.45,3);
    each(24,(_,a)=>add(spindle,shape('box',.42,2.8,.4),iron,pose(0,22,0,0,a).translate(0,0,6.43)));
    each(3,(_,a)=>add(spindle,shape('box',2.2,4,1.6),chrome,pose(0,14,0,0,a).translate(0,0,2.7)));
    const bits=Array.from({length:5},()=>unit(1));
    turned(bits[0],chrome,0,0,0,[[0,0],[.8,.6],[.8,1.8],[2.5,3.5],[2.5,16]]);
    for(const [b,r] of [[bits[1],1.5],[bits[2],2.65]]) {
      turned(b,alum,0,0,0,[[0,0],[r,1],[r,16]]);
      for(const a of [0,180]) add(b,shape('helix',r-.21,10,1.25,.32,28),iron,pose(0,6,0,0,a));
    }
    cyl(bits[3],iron,0,7.5,0,2.72,15);
    each(8,(_,a)=>add(bits[3],shape('box',.72,11,.46),chrome,pose(0,5.5,0,0,a).translate(0,0,2.76)));
    turned(bits[4],chrome,0,0,0,[[0,0],[5,5],[5,7],[2,7],[2,16]]);
    each(3,(_,a)=>add(bits[4],shape('box',.8,6,.55),iron,pose(0,0,0,0,a).rotate(45,0,0).translate(0,3.7,0)));
    add(chip,shape('helix',1.2,7,2.6,.28),chrome,pose(0,0,0,0,0,-58));
    model.update=s=>{
      const a=s.process?s:{feed:0,spin:0,clamp:1,fly:0,bit:2,punch:0,spot:0,pilotDepth:0,drillDepth:0,reamDepth:0,bevel:0};
      const {feed,spin,clamp,fly,bit}=a,y=49-feed-(bit===4?1:0);
      hub.matrix=pose(16,84,9,feed*5);
      pads.matrix=pose(0,5*(1-clamp),0);
      vise.visible=pads.visible=!s.fault;
      tab.matrix=pose(24*fly,38+10*fly,10+9*fly,fly*24,spin*(s.fault?1:0),fly*23);
      trail.visible=!!s.fault;
      tab.items.forEach(item=>item.material=s.fault?ruby:steel);
      dimple.visible=!s.fault && a.spot>0 && !a.pilotDepth;
      dimple.matrix=tab.matrix.translate(0,3,0).scale(1,a.spot||1,1);
      layers.forEach((g,j)=>{
        const cut=[Math.max(a.spot,a.pilotDepth),a.drillDepth,a.reamDepth,a.bevel][j];
        g.visible=!s.fault && (j===3?cut<1:cut<6);
        g.matrix=tab.matrix.translate(0,j===3?2.5:-3,0).scale(1,j===3?1-cut:6-cut,1);
      });
      punch.visible=!!a.punch && !s.fault;
      punch.matrix=pose(0,50-4*a.punch,10);
      spindle.matrix=pose(0,y,10,0,spin);
      bits.forEach((g,j)=>{g.visible=j===bit && (!s.process || s.step>=2 || !!s.fault);g.matrix=spindle.matrix;});
      chip.visible=!!a.chip;
      chip.matrix=pose(4,43+Math.sin(rad(spin)),10,0,spin);
      model.detail=s.process && s.step>0?{point:[0,43,10],size:s.fault?49:24,parts:[1,4]}:null;
      focus(s,[[head,[0,99,25]],[spindle,[0,10,1]],[hub,[3,0,0]],[stand,[7,24,-22]],
        [pads,[22,33,10]],[buttons,[-13,86,25]],[guard,[-7,66,21]]],
        [[guard,[-7,66,21]],[tab,[8,3,0]],[spindle,O],[spindle,O],[spindle,O],[spindle,O]]);
    };
  }

  function tigWelder() {
    const {unit,focus}=assembly([[-22,4,0],[21,7,-6],[0,17,11],[22,1,16],[0,-8,0],[-12,8,17],[-6,0,24]],[-18,24]);
    const power=unit(0),tank=unit(1),float=unit(1),torch=unit(2),handle=unit(2),gas=unit(2),arc=unit(2),filler=unit(3);
    const table=unit(4),joint=unit(4),clamps=unit(4),brush=unit(4),earth=unit(5),pedal=unit(6);
    const bottle=mat(0x147458,.38,.43),pink=mat(0xf39698,.08,.48),copper=mat(0xd18454,.8,.3);
    const silver=mat(0xe4edf4,.81,.22,.08),soot=mat(0x292421,.22,.84),ceramic=mat(0xeffaff,.12,.2,4);
    const plasma=mat(0x145aff,.05,.2,1.8,.29),shield=mat(0x4acfec,.09,.3,.32,.15);
    // 钢台面和定位孔。踏板独立于夹具，回路线接在主管裸露段。
    box(table,iron,-6,17,0,120,4,64);
    box(table,alum,-6,19,0,120,1.4,64);
    for(const x of [-61,48]) for(const z of [-27,27]) {
      box(table,iron,x,7.5,z,5,15,5);
      cyl(table,black,x,.7,z,4,1.4);
    }
    each(11,i=>{for(const z of [-26,-17,17,26]) cyl(table,black,45-10*i,19.72,z,1.1,.1,O,16);});
    box(table,yellow,-6,17,32.1,118,1,.3);
    for(const x of [-19,20]) {
      box(table,blue,x,22,2,7,4.5,30);
      for(const z of [-10,14]) {
        cyl(table,chrome,x,33,z,1.1,21);
        cyl(clamps,brass,x,43,z,2.1,3,O,6);
      }
      box(clamps,enamel,x,41,2,6,2.2,29);
      box(clamps,steel,x,40,2,5,1,7);
    }
    ring(joint,steel,0,30,2,10,8.65,79,X);
    // 主管沿 X，支管沿 Y。鱼嘴下缘按主管圆方程逐顶点裁切，内外壁一起贴合。
    const saddle=geo.lathe([[5.9,0],[7,0],[7,34],[5.9,34],[5.9,0]],80);
    for(let i=0;i<saddle.vertices.length;i+=6) {
      const v=saddle.vertices;
      if(v[i+1]===0) v[i+1]=Math.sqrt(100-v[i+2]**2);
    }
    add(joint,saddle,steel,pose(0,30,2));
    const root=a=>pose(0,30,2,0,-a).translate(7,Math.sqrt(100-(7*Math.sin(rad(a)))**2),0);
    const weld=a=>{
      const z=7*Math.sin(rad(a)),slope=z*Math.cos(rad(a))/Math.sqrt(100-z*z);
      return root(a).rotate(Math.atan(slope)*180/Math.PI,0,0).rotate(0,0,-43);
    };
    const tacks=[90,270,0,180].map(a=>{
      const g=unit(4);g.matrix=weld(a);ball(g,silver,0,.1,0,1.48);return g;
    });
    const bead=unit(4),pores=unit(4);
    each(40,i=>{
      const m=weld(seamAngle((i+.5)/40));
      add(bead,shape('sphere',1,8,14),silver,m.rotate(17,0,0).scale(1.8,1.04,.77));
      if(i%3===1) add(pores,shape('sphere',.35),black,m.translate(.32,1.04,0));
    });
    cyl(brush,brass,0,0,0,2,2);
    cyl(brush,iron,0,4,0,.9,7);
    // 左侧逆变电源，独立端子、散热百叶与提手。
    box(power,black,-51,34,-10,26,28,35);
    box(power,blue,-51,35,-10,27,25,32);
    box(power,iron,-51,34,7.6,24,26,1);
    box(power,black,-54,42,8.3,13,6,.6);
    digits(power,315,-54,42,8.7,4,light);
    cyl(power,alum,-44,42,9,2.7,3,Z);
    box(power,white,-44,43.2,10.6,.55,2,.2);
    each(6,i=>box(power,black,-51,31+i*1.25,8.3,20,.68,.65));
    for(const x of [-58,-51,-44]) {
      cyl(power,x===-51?brass:red,x,25,9,2.3,2,Z);
      cyl(power,black,x,25,10,1.65,2,Z);
    }
    for(const x of [-60,-42]) box(power,black,x,50,-11,2,6,4);
    box(power,black,-51,53,-11,20,2.5,4);
    pipe(power,black,[[-44,25,11],[-44,22,19],[-35,21,23],[-30,22,12],[-30,26,8]],1.1);
    pipe(power,black,[[-58,25,11],[-60,21,19],[-64,19,33],[-63,7,39],[-56,2,40],[-39,2,39],[-31,2,36]],.86);
    box(pedal,black,-26,2,38,15,3,17);
    box(pedal,alum,-26,5,38,14,2,17,[14,0,0]);
    each(6,i=>box(pedal,iron,-26,7.6-i*.57,32.5+i*2.3,12,.6,1,[14,0,0]));
    box(earth,brass,-31,40,2,6,3,18);
    box(earth,brass,-31,29,12,6,4,19,[64,0,0]);
    cyl(earth,steel,-31,37,9,2,7,X);
    box(earth,black,-31,26,12,6,3,10,[64,0,0]);
    // 侧置气瓶、固定带、双表和玻璃转子流量计。
    turned(tank,bottle,67,0,-12,[[0,0],[8,0],[10,2],[10,61],[9.5,65],[8,68],[5,70],[3,71],[3,74],[0,74]]);
    for(const y of [6,46]) ring(tank,iron,67,y,-12,10.35,9.9,2);
    box(tank,iron,55,26,-12,3,49,4);
    box(tank,iron,56,46,-12,6,2,4);
    cyl(tank,brass,67,76,-12,2.7,6);
    cyl(tank,black,67,80,-12,4,2);
    cyl(tank,brass,64,76,-6,2.1,10,Z);
    cyl(tank,brass,57,76,-2,1.5,20,X);
    for(const x of [57,68]) {
      cyl(tank,brass,x,80,-1,5.1,3,Z);
      cyl(tank,white,x,80,.65,4.4,.65,Z);
      box(tank,black,x-.65,81,1.1,.48,3.2,.25,[0,0,34]);
      each(9,i=>add(tank,shape('box',.32,.78,.25),iron,pose(x,80,1.12,0,0,120-30*i).translate(0,3.6,0)));
    }
    cyl(tank,brass,48,72,-2,2.4,9);
    cyl(tank,glass,48,78,-2,2.2,14);
    box(tank,green,48,81,-4,4,3,.6);
    each(7,i=>box(tank,iron,49.8,74+i*1.5,-.5,1.1,.25,.6));
    ball(float,ruby,48,74,-2,1.32);
    pipe(tank,black,[[48,69,-2],[48,60,-6],[47,35,-20],[39,23,-27],[-25,23,-30],[-48,28,-26]],.85);
    // 枪与丝绕相贯线的局部切线布置，枪轴后倾 15°，焊丝从前缘低角度送入。
    turned(torch,pink,0,0,0,[[1.7,5.7],[2.4,5.7],[3.2,11],[2.5,13],[1.7,13],[1.7,5.7]]);
    cyl(torch,iron,0,16,0,3.5,7);
    cyl(torch,black,0,23,0,1.7,8);
    cyl(torch,red,0,13.8,0,3.6,1.2);
    handle.skipDetail=true;
    pipe(handle,black,[[0,16,0],[0,17,5],[0,18,11],[0,18,22]],2.5);
    cyl(handle,blue,0,18,16,2.8,13,Z);
    turned(torch,chrome,0,0,0,[[0,2.7],[.47,3.9],[.47,8]]);
    turned(gas,shield,0,0,0,[[0,.1],[5.6,.1],[2.25,5.8],[0,5.8]]);
    turned(arc,ceramic,0,0,0,[[0,0],[1.55,0],[.48,2.9],[0,2.9]]);
    ball(arc,plasma,0,1.45,0,2.1);
    ball(arc,mat(0x1688ff,.08,.3,1,.13),0,1.45,0,3.7);
    cyl(filler,copper,0,16,0,.47,32);
    ball(filler,brass,0,0,0,.55);
    model.update=s=>{
      const a=s.process?s:{angle:90,clean:1,clamp:1,ground:1,lift:2,gas:0,dip:0,beads:0,tacks:0};
      const {angle,gas:flow,lift,arc:on,dip,beads}=a;
      const m=weld(angle);
      clamps.matrix=pose(0,6*(1-a.clamp),0);
      earth.matrix=pose(-3*(1-a.ground),7*(1-a.ground),0);
      float.matrix=pose(0,7*flow,0);
      brush.visible=s.process && s.step===0 && a.clean<1;
      brush.matrix=weld(180*(1-a.clean)).translate(0,1,0).rotate(0,a.clean*1080,0);
      torch.matrix=handle.matrix=gas.matrix=arc.matrix=m.rotate(15,0,0).translate(0,lift,0);
      torch.items.at(-1).material=s.fault?soot:chrome;
      filler.matrix=m.rotate(-75,0,0).translate(0,1.85-1.52*dip+lift,0);
      filler.visible=!s.process || s.step>=4;
      gas.visible=flow>0;
      arc.visible=!!on;
      pedal.matrix=pose(0,on?-1:0,0);
      tacks.forEach((g,i)=>g.visible=i<a.tacks);
      bead.visible=beads>0;
      bead.items.forEach((item,i)=>{item.fraction=Number(i<beads);item.material=s.fault?soot:silver;});
      pores.visible=!!s.fault;
      pores.items.forEach((item,i)=>item.fraction=Number(3*i+1<beads));
      const point=root(angle).transformPoint(new DOMPoint());
      model.detail=s.process?{point:[point.x,point.y+2,point.z],size:19,parts:[2,3,4],
        compact:true,glass:true,view:[angle-38,2]}:null;
      focus(s,[[power,[-54,42,9]],[tank,[57,80,1]],[torch,[0,6,0]],[filler,[0,11,0]],
        [joint,[0,38,9]],[earth,[-31,40,9]],[pedal,[-26,5,38]]],
        [[joint,[0,38,9]],[earth,[-31,40,9]],s.fault?[joint,[0,38,9]]:[float,[48,74,-2]],
         [torch,[0,7,0]],[torch,[0,9,0]],[torch,[0,7,0]]]);
    };
  }

  function mill() {
    const {unit,focus}=assembly([[0,-8,0],[0,8,16],[0,19,2],[-19,9,0],[-8,2,17],[20,1,6],[0,0,32]],[-26,19]);
    const bed=unit(0),saddle=unit(0),table=unit(0),vice=unit(1),jaw=unit(1),stock=unit(1);
    const head=unit(2),holder=unit(2),probe=unit(2),tip=unit(2),cutter=unit(2),block=unit(1),zero=unit(1);
    const magazine=unit(3),arm=unit(3),nozzle=unit(4),jets=unit(4),panel=unit(5),door=unit(6);
    const channel=unit(4);
    channel.skipDetail=true;
    // C 形立柱与床身。两侧留出敞开的排屑槽。
    box(bed,iron,0,3,-3,88,6,66);
    box(bed,blue,0,8,-3,84,5,62);
    box(bed,white,0,47,-24,34,78,20);
    box(bed,blue,0,86,-23,35,4,23);
    for(const k of [-1,1]) {
      box(bed,steel,k*12,50,-13,3,68,2);
      box(bed,iron,k*20,11,1,4,2,49);
      box(bed,white,k*42,20,-22,4,26,24);
      box(channel,black,k*35,10.6,3,10,.6,44);
      each(12,i=>box(channel,alum,k*35,11,23-i*3.6,10,.6,.7));
      for(const z of [-29,23]) cyl(bed,black,k*36,0,z,4,2);
    }
    each(19,i=>box(bed,black,0,19+i*3.3,-12,20,2.8,i%2?3:5));
    box(saddle,iron,0,13,0,54,4,28);
    box(table,black,0,16,0,58,3,27);
    each(6,i=>box(table,steel,0,18,11.25-i*4.5,58,2,3.65));
    box(vice,blue,0,20.5,0,36,3,24);
    for(const k of [-1,1]) {
      box(vice,steel,8*k,23,0,3,2,16);
      screw(vice,16*k,22,7,1,O);
    }
    for(const [g,z] of [[vice,-10],[jaw,10]]) {
      box(g,iron,0,26,z,30,8,4);
      box(g,steel,0,28,z,30.5,5,4);
      for(const k of [-1,1]) screw(g,10*k,28,z+2,.9);
    }
    cyl(jaw,steel,0,24.5,13,2,4,Z,6);
    // 上层四条余量随刀路缩短，底层保留 9 个模型单位。
    box(stock,chrome,0,28.5,0,24,9,16);
    box(stock,chrome,0,33.5,0,16,1,8);
    const strips=[[-12,-6,1,0,20],[10,-8,0,1,12],[12,6,-1,0,20],[-10,8,0,-1,12]].map(([x,z,dx,dz,len])=>{
      const g=unit(1);
      box(g,chrome,0,0,0,dx?1:4,1,dz?1:4);
      return {g,x,z,dx,dz,len};
    });
    box(block,brass,0,35.5,0,9,3,8);
    for(const k of [-1,1]) {
      box(zero,light,0,34.25,0,29,.5,.65,[0,45+45*k,0]);
    }
    cyl(zero,light,0,39,0,.42,10);
    ring(zero,light,0,34.5,0,4,3.45,.6);
    // 主轴端面为局部 +22，探头下半段单独偏摆。
    box(head,white,0,34,-3,26,22,24);
    box(head,blue,0,40,9,26,8,1);
    box(head,black,0,46,-4,17,3,14);
    each(6,i=>box(head,iron,6,26+i*1.4,9.15,10,.55,.45));
    digits(head,850,0,40,9.6,4,white);
    turned(head,iron,0,0,0,[[0,20],[7,20],[9,22],[9,24],[0,24]]);
    turned(holder,steel,0,0,0,[[0,11],[3.2,11],[4,14],[4,17],[6,17],[6,18],[5,18.5],[6,19],[6,20],[4,20],[3,26],[0,26]]);
    cyl(probe,steel,0,8.5,0,2,6);
    cyl(probe,black,0,6,0,2.08,.6);
    box(probe,yellow,0,8.5,2,.65,3,.18);
    cyl(tip,chrome,0,2.8,0,2,5.6);
    cyl(tip,yellow,0,4.5,0,2.1,.9);
    cyl(cutter,steel,0,6,0,2,12);
    each(3,(_,a)=>add(cutter,shape('helix',1.94,7,.32,.42),brass,pose(0,3.6,0,0,a)));
    for(const k of [-1,1]) {
      pipe(nozzle,blue,[[k*10,24,6],[k*13,19,8],[k*12,14,9],[k*9,11,7]],1.2);
      pipe(nozzle,brass,[[k*9,11,7],[k*7,9,5]],1.55);
      pipe(jets,mat(0x59baff,.05,.2,.24,.56),[[k*7,9,5],[k*3,4,2],[k*1.7,1,1]],1.05);
    }
    // 刀盘轴沿 Z，刀套沿圆周排列，双臂绕竖直轴交换刀柄。
    box(magazine,iron,-25,63,-24,23,12,10);
    cyl(magazine,blue,-34,64,-14,18,10,Z);
    ring(magazine,steel,-34,64,-8,17.5,11,2,Z);
    cyl(magazine,iron,-34,64,-7,8,4,Z);
    each(12,(_,a)=>{
      const x=-34+14*Math.cos(rad(a)),y=64+14*Math.sin(rad(a));
      cyl(magazine,black,x,y,-6,2.8,4,Z);
      cyl(magazine,chrome,x,y,-2,1.6,6,Z);
    });
    box(arm,iron,0,0,0,36,2,4);
    cyl(arm,brass,0,1,0,3,5);
    for(const k of [-1,1]) ring(arm,brass,16*k,0,0,4.6,3.4,2,O,245,55);
    pipe(panel,iron,[[14,79,-24],[48,79,-24],[48,79,15],[48,64,15]],1.8);
    box(panel,yellow,48,49,16,22,34,6);
    box(panel,black,48,49,19,20,32,.8);
    box(panel,enamel,48,57,19.6,17,11,.5);
    digits(panel,500,48,57,20,4,light);
    each(24,i=>box(panel,i%8?white:blue,40.5+i%8*2.1,49-2*Math.floor(i/8),19.8,1.6,1.35,1));
    wheel(panel,52,39,21,3);
    cyl(panel,yellow,42,40,20,2.6,2,Z);
    cyl(panel,ruby,42,40,22,2,3,Z);
    cyl(panel,light,46,36,20,1.25,2,Z);
    for(const k of [-1,1]) {
      box(door,white,k*40,43,28,3,68,3);
      box(door,glass,k*21,43,28,39,65,.6);
      box(door,iron,k*37,43,30,1,14,2);
      box(door,alum,0,43+33*k,28,82,2,3);
    }
    box(door,green,36,73,30,4,4,2);
    model.update=s=>{
      if(s.process && s.x==null) machineMotion(s,true);
      const a=s.process?s:{x:0,y:40,z:0,angle:0,probe:true,offset:1,clamp:1,lift:0};
      const {x,y,z,lift,angle,cut}=a;
      saddle.matrix=pose(0,0,z);
      table.matrix=vice.matrix=block.matrix=zero.matrix=pose(x,0,z);
      stock.matrix=pose(x,6*(1-a.clamp),z);
      strips.forEach(({g,x:u,z:v,dx,dz,len},j)=>{
        const done=Math.max(0,Math.min(1,(a.pathLength||0)-j));
        const size=Math.max(.001,len*(1-done)), mid=(len+len*done)/2;
        g.visible=done<1;
        g.matrix=stock.matrix.translate(u+dx*mid,33.5,v+dz*mid).scale(dx?size:1,1,dz?size:1);
      });
      jaw.matrix=pose(x,0,z+5*(1-a.clamp));
      head.matrix=nozzle.matrix=jets.matrix=pose(0,y,0);
      holder.matrix=probe.matrix=cutter.matrix=pose(0,y-lift,0,0,angle+(a.cutterSpin||0));
      tip.matrix=pose(a.offset,y-lift+(s.fault?5:0),s.fault?8:0,0,angle,s.fault?-40:0);
      probe.visible=tip.visible=a.probe && (!s.process || s.step>0);
      holder.visible=probe.visible || !a.probe;
      cutter.visible=!a.probe;
      block.visible=!!a.block;
      zero.visible=!!a.origin;
      jets.visible=cut>0;
      tip.items[0].material=s.fault?ruby:a.hit?light:chrome;
      model.detail=s.process && s.step>=1 ? {point:[s.fault?a.offset/2:0,y+4,0],size:s.fault?42:29,parts:[1,2,4]} : null;
      const swap=s.process?Math.max(0,Math.min(1,(s.progress-.663)/.072)):0;
      arm.matrix=pose(-16,63,0,0,90+180*swap);
      focus(s,[[table,[20,18,11]],[stock,[8,34,8]],[probe,[0,7,0]],[magazine,[-34,78,1]],
        [nozzle,[8,10,6]],[panel,[48,55,20]],[door,[36,73,30]]],
        [[jaw,[0,30,12]],[probe,[0,7,0]],[tip,[0,3,0]],[zero,[0,34,0]],[a.probe?tip:cutter,O],[cutter,O]]);
    };
  }

  function lathe() {
    const {unit,focus}=assembly([[-15,5,-5],[-3,16,7],[0,14,16],[0,0,20],[20,6,0],[0,-9,-7],[0,-4,24]],[-18,25]);
    const head=unit(0),chuck=unit(1),key=unit(1),trail=unit(1),stock=unit(1);
    const carriage=unit(3),cross=unit(3),post=unit(2),tool=unit(2),tail=unit(4),bed=unit(5),panel=unit(6);
    // 局部视口移去刀架外壳，露出刀杆与切削刃。
    post.skipDetail=true;
    const facing=unit(1);
    cyl(facing,steel,0,0,0,8.5,1,X,64);
    // 导轨面 Y=16，主轴线 Y=37，工件端面 X=16。
    for(const x of [-51,54]) {
      box(bed,paint,x,1,0,29,22,36);
      box(bed,black,x,-10,0,31,2,38);
      box(bed,iron,x,1,18,23,16,1);
      box(bed,paint,x,1,18.6,21,14,.6);
      each(5,i=>box(bed,black,x,5-i*1.8,19,15,.5,.6));
    }
    box(bed,iron,0,7,0,146,2,41);
    box(bed,paint,0,11,0,144,6,32);
    for(const k of [-1,1]) {
      box(bed,steel,0,15,k*11,142,2,5);
      box(bed,chrome,0,16,k*11,142,1.5,2,[45,0,0]);
    }
    for(const y of [7,12]) cyl(bed,steel,16,y,18,1.1,108,X);
    add(bed,geo.helix(1.25,105,58,.23),iron,pose(16,12,18,...X));
    box(bed,paint,70,10,18,4,10,6);
    box(head,paint,-53,32,0,38,36,35);
    box(head,iron,-53,50,0,39,2,36);
    box(head,steel,-53,51.5,0,37,1,34);
    box(head,white,-53,34,18,34,26,1);
    box(head,blue,-53,42,18.6,32,8,.4);
    each(9,i=>box(head,steel,-67+i*3.5,42,19,.45,6,.4));
    for(const x of [-62,-48]) {
      ring(head,black,x,29,19,5,3.8,1,Z);
      cyl(head,steel,x,29,21,3.5,5,Z);
      pipe(head,iron,[[x,29,23],[x+4,34,26]],1);
      ball(head,black,x+4,34,26,2);
    }
    cyl(head,iron,-33,37,0,14,5,X);
    // 三个卡爪共用主轴角度，各自沿半径收紧。
    ring(chuck,steel,0,0,0,16,6,10,X);
    ring(chuck,iron,5,0,0,14,13,.7,X);
    ring(chuck,chrome,5,0,0,11,10,.8,X);
    const jaws=[];
    each(3,(_,a)=>{
      const m=pose(0,0,0,a);
      add(chuck,shape('box',.6,9,5),black,m.translate(5,10.5,0));
      add(chuck,shape('cylinder',2.3,2.3,1,20),iron,m.translate(0,16,0));
      add(chuck,shape('cylinder',1.5,1.5,1.3,4),black,m.translate(0,16,0));
      const jaw=unit(1);
      box(jaw,iron,7,3.5,0,4,7,4.6);
      box(jaw,steel,10,2,0,3,4,4.6);
      each(3,i=>box(jaw,chrome,11.5,i+1,0,.35,.4,4.6));
      jaws.push(jaw);
    });
    cyl(key,iron,0,6,0,1.35,14);
    cyl(key,chrome,0,12,0,1.05,20,X);
    for(const k of [-1,1]) ball(key,black,10*k,12,0,1.5);
    const flightPath=u=>[-26+48*u,55+23*u-30*u*u,5*u];
    each(15,i=>pipe(trail,ruby,[flightPath(i/15),flightPath((i+.6)/15)],.6));
    pipe(trail,ruby,[[16,48,5],[22,48,5],[22,54,5]],.8);
    // 用同轴圆柱的端面位置表示各道切削前锋，保留芯轴与倒角锥面。
    const layers=[8.5,8,6.5,5.2].map((r,i)=>{
      const g=unit(1);
      cyl(g,i<2?steel:chrome,.5,0,0,r,1,X,64);
      return g;
    });
    turned(stock,chrome,0,0,0,[[0,0],[5.2,0],[4.2,1],[0,1]],X);
    box(carriage,iron,0,19,0,24,5,34);
    box(carriage,paint,0,11,22,24,18,8);
    wheel(carriage,-4,11,28,6);
    cyl(carriage,steel,7,12,27,3,3,Z);
    pipe(carriage,black,[[7,12,29],[10,17,31]],.9);
    ball(carriage,red,10,17,31,1.5);
    box(cross,steel,0,23,0,17,4,33);
    cyl(cross,iron,0,23,19,3,6,Z);
    ring(cross,chrome,0,23,21,3.3,2,2,Z);
    each(28,(_,a)=>box(cross,black,3.3*Math.cos(rad(a)),23+3.3*Math.sin(rad(a)),21,.22,.22,1.4));
    wheel(cross,0,23,24,4.5);
    cyl(post,iron,0,26,0,8,2);
    box(post,alum,0,28,0,21,3,11);
    cyl(post,steel,12,28,0,2.1,4,X);
    wheel(post,15,28,0,3,X);
    box(post,iron,0,34,0,14,9,14);
    box(post,steel,0,40,0,15,3,15);
    for(const k of [-5,0,5]) for(const j of [-5,5]) screw(post,k,42,j,1.2,O);
    cyl(post,black,0,43,0,2.4,4);
    pipe(post,chrome,[[0,44,0],[7,46,4],[11,46,7]],.85);
    ball(post,black,11,46,7,1.65);
    box(tool,blue,2,-2,10,4,4,20);
    box(tool,steel,5,-2,17,6,4,4);
    box(tool,yellow,1,-.4,1.5,2.8,1,2.8,[0,15,0]);
    screw(tool,1,.1,1.6,.5,O);
    box(tail,iron,22,19,0,24,5,29);
    box(tail,paint,22,28,0,21,15,17);
    cyl(tail,paint,22,37,0,8.5,22,X);
    turned(tail,steel,0,37,0,[[0,0],[3.6,6],[3.6,8],[5,8],[5,12],[0,12]],X);
    cyl(tail,chrome,35,37,0,2.5,5,X);
    wheel(tail,38,37,0,7,X);
    pipe(tail,steel,[[25,39,5],[25,48,9]],.8);
    ball(tail,black,25,48,9,1.6);
    box(panel,iron,-53,15,21,36,10,6);
    box(panel,yellow,-63,15,24,8,8,1);
    for(const [x,m] of [[-63,ruby],[-53,green],[-45,red]]) cyl(panel,m,x,15,25,2.6,3,Z);
    box(panel,iron,0,-6,21,83,2,5);
    box(panel,yellow,0,-5,21,32,1,5);
    each(8,i=>box(panel,black,-14+4*i,-4.4,21,1.5,.3,5));
    model.update=s=>{
      if(s.process && s.x==null) machineMotion(s,false);
      const a=s.process?s:{x:20,z:10,spin:0,jaw:0,height:0,high:0,rough:0,fine:0,test:0,bevel:0,out:0};
      const {x,z,spin,jaw,height,high,rough,fine,test,bevel,out,flight}=a;
      chuck.matrix=pose(-26,37,0,spin);
      jaws.forEach((g,i)=>g.matrix=chuck.matrix.rotate(120*i,0,0).translate(0,8.5+jaw,0));
      key.visible=!s.process || s.step===0 && (out<1 || !!s.fault);
      key.matrix=s.fault?pose(...flightPath(flight),0,0,-310*flight):pose(-26,53+13*out,0,0,90*(jaw/3),0);
      key.items[0].material=s.fault?ruby:iron;
      trail.visible=!!s.fault;
      const ends=[16-Math.max(8*test,25*rough),16-25*rough,16-25*fine,16-bevel];
      layers.forEach((g,i)=>g.matrix=pose(-22,37,0,spin).scaleSelf(22+ends[i],1,1));
      const radius=1-(a.face||0);
      facing.visible=radius>0;
      facing.matrix=pose(16.5,37,0,spin).scaleSelf(1,radius,radius);
      stock.visible=bevel>0;
      stock.matrix=pose(16-bevel,37,0,spin).scaleSelf(bevel||1,1,1);
      carriage.matrix=pose(x+6,0,0);
      cross.matrix=pose(x+8,0,z+12);
      post.matrix=pose(x+10,0,z+16);
      model.detail=s.process && s.step>0 ? {point:[x,37,z],size:29,parts:[1,2,4],compact:true} : null;
      tool.matrix=pose(x,37-height,z);
      tail.matrix=pose(34-10*high,0,0);
      focus(s,[[head,[-56,34,19]],[chuck,[4,13,0]],[tool,O],[carriage,[-4,11,28]],
        [tail,[3,37,0]],[bed,[40,12,18]],[panel,[-63,15,25]]],
        [[key.visible?key:chuck,[0,12,0]],[tool,O],[tool,O],[layers[1],[1,8,0]],[tool,O],[tool,O]]);
    };
  }

  const prefab={
    handwheel(g,x,y,z,r=5.5,rot=Z) {
      wheel(g,x,y,z,r,rot);
      const m=pose(x,y,z,...rot);
      add(g,shape('cylinder',1.95,1.95,.6,24),brass,m.translate(0,1.2,0));
      add(g,shape('torus',2.15,.2),chrome,m.translate(0,1.52,0));
    },
    buttonBox(g,x,y,z,rot=O,onGreen=true,onRed=false) {
      const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,r=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...r));
      put(shape('chamferBox',6.4,10.6,3.8,.75),iron,0,0,0);
      put(shape('box',5.6,9.8,.5),steel,0,0,1.95);
      for(const a of [-2.2,2.2]) for(const b of [-4.2,4.2]) put(shape('cylinder',.35,.35,.3,10),black,a,b,2.28,Z);
      put(shape('cylinder',1.35,1.35,.6,20),black,0,2.2,2.3,Z);
      put(shape('cylinder',1.02,1.02,.7,20),onGreen?mat(0x28e070,.1,.2,.72):green,0,2.2,2.55,Z);
      put(shape('cylinder',1.35,1.35,.6,20),black,0,-.4,2.3,Z);
      put(shape('cylinder',1.02,1.02,.7,20),onRed?ruby:red,0,-.4,2.55,Z);
      put(shape('cylinder',.92,.92,.5,18),black,0,-3.1,2.28,Z);
      put(shape('sphere',.68),onGreen?light:onRed?ruby:yellow,0,-3.1,2.5);
    },
    cncPanel(g,x,y,z,val=90,rot=O) {
      const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,r=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...r));
      put(shape('chamferBox',18,26,5.2,1.6),yellow,0,0,0);
      put(shape('box',16.4,24.4,.8),black,0,0,2.6);
      put(shape('box',13.8,8.8,.5),enamel,0,6.2,3.1);
      const tmp={items:[]};
      digits(tmp,val,0,6.2,3.45,3.2,light);
      tmp.items.forEach(it=>add(g,it.geo,it.material,m.multiply(it.matrix)));
      each(18,i=>put(shape('box',1.55,1.2,.8),i%6?white:blue,-5.2+(i%6)*2.08,-.6-Math.floor(i/6)*2,3.25));
      put(shape('cylinder',2.2,2.2,1.2,20),yellow,-4.6,-8.6,3.15,Z);
      put(shape('cylinder',1.65,1.65,2.2,20),ruby,-4.6,-8.6,4.25,Z);
      put(shape('cylinder',2.1,2.1,1.1,24),brass,4.2,-8.6,3.2,Z);
      put(shape('box',.55,3.2,.8),black,4.2,-8.6,3.9);
    },
    hydraulicCyl(g,x,y,z,r=3.5,bodyH=14,rodExt=6,rot=O) {
      const m=pose(x,y,z,...rot), put=(s,ma,a,b,c)=>add(g,s,ma,m.translate(a,b,c));
      put(shape('cylinder',r,r,bodyH,28),blue,0,0,0);
      for(const s of [-1,1]) put(shape('cylinder',r*1.28,r*1.28,1.5,24),steel,0,s*(bodyH/2-.75),0);
      put(shape('cylinder',r*.72,r*.72,1.6,22),iron,0,-bodyH/2-.8,0);
      if(rodExt>0) put(shape('cylinder',r*.46,r*.46,rodExt,20),chrome,0,-bodyH/2-rodExt/2,0);
    },
    bellows(g,x,y,z,w,h,d,folds=7,axis='y') {
      each(folds,i=>{
        const u=(i+.5)/folds-.5, k=i%2?1:.76;
        if(axis==='x') box(g,black,x+u*w,y,z,w/folds*.92,h*k,d*k);
        else if(axis==='z') box(g,black,x,y,z+u*d,w*k,h*k,d/folds*.92);
        else box(g,black,x,y+u*h,z,w*k,h/folds*.92,d*k);
      });
    },
    clamp(g,x,y,z,rot=O) {
      const m=pose(x,y,z,...rot), put=(s,ma,a,b,c)=>add(g,s,ma,m.translate(a,b,c));
      put(shape('box',11,1.6,3.6),steel,0,2.8,0);
      each(3,i=>put(shape('box',3.2,1.1+i*.9,3.6),iron,-4.2,i*.55,.0));
      put(shape('cylinder',.65,.65,5.2,14),steel,1.2,2.6,0);
      put(shape('cylinder',1.3,1.3,1.1,6),brass,1.2,4.15,0);
    },
    footPedal(g,x,y,z,rot=O,pressed=false) {
      const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,r=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...r));
      put(shape('box',8.4,.8,11.6),iron,0,.4,0);
      put(shape('box',.7,6.2,10.2),yellow,-3.85,3.5,0);
      put(shape('box',.7,6.2,10.2),yellow,3.85,3.5,0);
      put(shape('box',8.4,.7,10.2),yellow,0,6.6,0);
      put(shape('box',5.2,.8,8.6),black,0,pressed?1.35:2.25,.8,[pressed?2:12,0,0]);
      put(shape('cylinder',.85,.85,1.8,14),black,0,1.2,-6.4,Z);
    },
    beacon(g,x,y,z,active='green') {
      cyl(g,steel,x,y+5,z,.75,10,O,14);
      cyl(g,black,x,y+10.5,z,2.1,1.2,O,20);
      const tiers=[['green',0x28e070,12.8],['amber',0xffb82c,16],['red',0xf2283c,19.2]];
      for(const [k,hex,ty] of tiers) {
        const on=active===k;
        cyl(g,mat(hex,.12,.22,on?.95:0,on?1:.55),x,y+ty,z,1.9,2.8,O,20);
        cyl(g,black,x,y+ty+1.55,z,2.0,.45,O,20);
      }
    },
    gauge(g,x,y,z,r=3.2,rot=Z) {
      const m=pose(x,y,z,...rot), put=(s,ma,a,b,c,rr=O)=>add(g,s,ma,m.translate(a,b,c).rotate(...rr));
      put(shape('cylinder',r,r,r*.55,28),brass,0,0,0);
      put(shape('cylinder',r*.86,r*.86,.18,28),white,0,r*.24,0);
      put(shape('torus',r*.94,.24),chrome,0,r*.26,0);
      put(shape('box',.24,.18,r*.65),black,r*.12,r*.35,-r*.16,[0,35,0]);
      put(shape('cylinder',.4,.4,.25,14),red,0,r*.36,0);
    }
  };
  const matsMap={steel,alum,iron,black,white,brass,blue,enamel,red,green,ruby,wire,paint,yellow,light,glass,chrome};
  const M=m=>typeof m==='string'?matsMap[m]:m;
  function emit(g,rows) {
    for(const [k,m,...a] of rows) {
      const ma=M(m);
      if(k==='b') box(g,ma,a[0],a[1],a[2],a[3],a[4],a[5],a[6]||O);
      else if(k==='cb') add(g,shape('chamferBox',a[3],a[4],a[5],a[6]||Math.min(a[3],a[4])*.12),ma,pose(a[0],a[1],a[2],...(a[7]||O)));
      else if(k==='c') cyl(g,ma,a[0],a[1],a[2],a[3],a[4],a[5]||O,a[6]||32);
      else if(k==='r') ring(g,ma,a[0],a[1],a[2],a[3],a[4],a[5],a[6]||O);
      else if(k==='s') ball(g,ma,a[0],a[1],a[2],a[3]);
      else if(k==='p') pipe(g,ma,a[0],a[1]);
    }
  }
  const cad={
    bed(g,w,h,d,y0=0,body=iron,top=steel) {
      const bw=w*.92,bd=d*.92;
      for(const sx of [-1,1]) for(const sz of [-1,1]) {
        cyl(g,black,sx*(w*.42),y0+1,sz*(d*.42),3.2,2,O,18);
        screw(g,sx*(w*.45),y0+h-.1,sz*(d*.43),.95,O);
      }
      box(g,black,0,y0+3.5,0,bw,3,bd);
      add(g,shape('chamferBox',w,h-7,d,Math.min(h-7,2.4)*.55),M(body),pose(0,y0+5+(h-7)/2,0));
      add(g,shape('chamferBox',w+1.4,2,d+1.4,.55),M(top),pose(0,y0+h-1,0));
      for(const sx of [-1,1]) box(g,black,sx*(w/2+.3),y0+h*.48,0,.8,h*.5,d*.84);
    },
    tTable(g,y,w,d,slots=5) {
      box(g,black,0,y,0,w,2.6,d);
      const step=d/slots;
      each(slots,i=>box(g,steel,0,y+1.4,-d/2+step*(i+.5),w,1.4,step*.72));
    },
    vise(g,x,y,z,open=0,w=22) {
      const d=w*.72;
      box(g,iron,x,y+1.5,z,w,3,d);
      box(g,iron,x,y+5,z-d/2+2.4,w*.9,5,3.2);
      box(g,steel,x,y+5.2,z-d/2+4.2,w*.9,4.2,1);
      box(g,iron,x,y+5,z+open+2.4,w*.9,5,3.2);
      box(g,steel,x,y+5.2,z+open+.6,w*.9,4.2,1);
      cyl(g,chrome,x,y+4.4,z+open+6.2,1.1,6.5,Z,16);
      cyl(g,brass,x,y+4.4,z+open+9.8,1.9,1.8,Z,6);
    },
    guard(g,x,y,z,w,h,d=1.2,rot=O) {
      const m=pose(x,y,z,...rot),put=(s,ma,a,b,c)=>add(g,s,ma,m.translate(a,b,c));
      put(shape('box',w,h,.38),glass,0,0,0);
      for(const sx of [-1,1]) put(shape('box',1.4,h,d),alum,sx*(w/2-.7),0,0);
      put(shape('box',w,1.4,d),alum,0,h/2-.7,0);
      put(shape('box',w,2,d),yellow,0,-h/2+1,0);
      put(shape('box',1,9,1.4),black,w/2-3.4,0,d/2+.7);
    },
    sparks(g,x,y,z,dirX=1,count=10) {
      const spark=mat(0xffaa28,.1,.2,1);
      each(count,i=>{
        const u=i/Math.max(1,count-1)-.5;
        const len=6+(i*3.7%7),ang=u*46;
        pipe(g,spark,[[x,y,z],[x+dirX*len*Math.cos(rad(ang)),y+len*Math.sin(rad(ang))*.55+Math.abs(u)*2.5,z+u*5]],.28);
      });
    },
    arrow(g,pts,m=ruby,r=.65) {
      const ma=M(m);
      pipe(g,ma,pts,r);
      const a=pts.at(-2),b=pts.at(-1);
      if(!a||!b) return;
      const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz)||1;
      const yaw=Math.atan2(dx,dz)*180/Math.PI,pitch=Math.acos(Math.max(-1,Math.min(1,dy/len)))*180/Math.PI;
      add(g,shape('cylinder',0,r*2.6,r*5.4,16),ma,pose(b[0],b[1],b[2],pitch,yaw,0));
    }
  };
  const create={'drill-press':drillPress,'tig-welder':tigWelder,'cnc-mill':mill,lathe,caliper,micrometer,
    'dial-indicator':indicator,'bore-gauge':bore,'height-gauge':height,'go-nogo':limits,cmm,'wire-edm':edm};
  const ctx={geo,groups,model,mat,mats:matsMap,
    X,Z,O,pose,rad,each,group,label,shape,add,box,cyl,ball,turned,ring,pipe,screw,knurl,arc,digits,wheel,prefab,cad,emit,assembly};
  if(machine3DRegistry[id]) machine3DRegistry[id](ctx);
  else create[id]();
  return model;
}
