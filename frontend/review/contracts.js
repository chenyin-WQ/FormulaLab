// All input is data. Keep imported strings out of HTML, URLs and filenames.
const types47={layout:'39 总布置',wheel:'40 车轮',all:'41 制造',brake:'43 制动',hub:'44 轮边',hard:'45 硬点',roll:'46 选簧'};
const schema47='FormulaLab/review-47.1';
function parse47(text){
 return JSON.parse(text,(k,v)=>{
  check(!['__proto__','prototype','constructor'].includes(k));
  if(typeof v==='number')check(Number.isFinite(v));
  return v;
 });
}
function range47(v,min,max,step){
 check(Number.isFinite(v)&&v>=min&&v<=max);
 if(step&&step!=='any')check(Math.abs((v-min)/step-Math.round((v-min)/step))<1e-6);
 return v;
}
function brake47(d){
 const fields=studyLabs.hydraulic[0];
 keys(d.输入,fields.map(x=>x.label));
 const args=fields.map(x=>range47(d.输入[x.label],x.min,x.max,x.step));
 check(same(d,brakeRecord(args)));
 return args;
}
function hub47(d){
 keys(d.输入,hubFields.map(x=>x[0]));
 const v=hubFields.map(([k,,min,max,step])=>range47(d.输入[k],min,max,step));
 const seat=hubSeats.indexOf(d.方案),lock=hubLocks.indexOf(d.固定);
 check(seat>=0&&lock>=0);
 let source=null;
 if(d.制动!==null){
  const args=brake47(d.制动.记录),i=['前','后'].indexOf(d.制动.车轮);
  check(i>=0);
  const x=solveBrake(...args);
  check(same(v.slice(2,7),[203.2,0,-x.wheels[i].T/.2032,(i?x.zr:x.zf)/2,0]));
  source={args,i};
 }
 hubState={v,seat,lock,source};
 check(same(d,rebuildHub()));
}
function pickup47(h,f,z){
 range47(h,290,410,1);range47(f,.5,.85,.01);
 range47(z,-50.000001,50.000001);
 check(Math.abs(z*10-Math.round(z*10))<1e-6);
 return suspensionContracts.atTravel(h,f,Math.round(z*10)/10);
}
function hard47(d){
 const {H,f,travel}=d.当前;
 const p=pickup47(H,f,travel);
 check(same(d,suspensionContracts.hard(p,suspensionContracts.sweep(H,f))));
}
function roll47(d){
 for(const v of [d.输入,d.对照输入]){
  keys(v,['g','front','rear']);range47(v.g,0,3.2,.05);
  for(const a of [v.front,v.rear]){
   keys(a,['spring','bar','track','ratio','mass']);
   range47(a.spring,25,110,1);range47(a.bar,0,250,5);range47(a.track,850,1500,5);
   range47(a.mass,35,95,1);range47(a.ratio,.25,1.3);
  }
  suspensionContracts.rollSolve(v);
 }
 const p=d.前轴硬点来源;
 if(p!==null){
  keys(p,['H','f','z','ratio']);
  const actual=pickup47(p.H,p.f,p.z);
  check(same(p.ratio,actual.ratio)&&same(p.ratio,d.输入.front.ratio));
 }
 check(same(d,suspensionContracts.roll(d.输入,p,d.对照输入)));
}
function identify47(d){
 check(object(d));
 if(d.schema===schema||d.version===codes.layout||d.version===codes.wheel){
  const decoded=decode(JSON.stringify(d));return decoded.name;
 }
 if(d.版本==='FormulaLab v44 右轮教学预检'){hub47(d);return 'hub'}
 if(d.版本==='FormulaLab v45 · 右轮前视教学投影，非制造坐标'){hard47(d);return 'hard'}
 if(d.版本==='FormulaLab v46 左弯弹性教学预检'){roll47(d);return 'roll'}
 brake47(d);return 'brake';
}
const subjects47=[
 ['布置与车轮','layout','wheel','同一版轴距、前后轮距与载人行程记录','PDF 23–25 · T2.3、T2.4、T3.1、T3.3'],
 ['管材与制造','all','layout','选定杆号、炉批、尺寸与工装复测记录','PDF 29、31–34 · T4.4、T4.6、T4.9'],
 ['制动与轮边','brake','hub','同轮同工况的脚力、双路管压与轮端扭矩记录','PDF 24、61–62、70–71 · T2.6、T7、T11.2'],
 ['硬点与选簧','hard','roll','同一载人基准的轮跳、弹簧行程与四轮静载记录','PDF 25 · T3.1、T3.3；原书 PDF 153–155']
];
const empty47=()=>({code:'',files:{},notes:subjects47.map(()=>({owner:'',record:'',reviewer:'',review:''}))});
function safeID(s){
 return typeof s==='string'&&(s===''||/^[A-Za-z0-9\u3400-\u9fff][A-Za-z0-9\u3400-\u9fff_-]{0,31}$/u.test(s));
}
function validate47(p){
 keys(p,['code','files','notes']);check(safeID(p.code)&&object(p.files)&&Array.isArray(p.notes)&&p.notes.length===4);
 for(const [k,d] of Object.entries(p.files))check(Object.hasOwn(types47,k)&&identify47(d)===k);
 p.notes.forEach(n=>{
  keys(n,['owner','record','reviewer','review']);check(Object.values(n).every(safeID));
  if(n.record)check(p.code&&n.owner);
  if(n.review||n.reviewer)check(n.record&&n.review&&n.reviewer&&n.owner.toLowerCase()!==n.reviewer.toLowerCase());
 });
 return p;
}
