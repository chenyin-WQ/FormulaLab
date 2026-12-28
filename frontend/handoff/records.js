const $=s=>document.querySelector(s),fmt=(n,d=2)=>n.toFixed(d),mid=i=>'M'+String(i+1).padStart(2,'0');
const schema='FormulaLab/41.1',codes={layout:'FormulaLab v39 教学预筛',wheel:'FormulaLab v40 · 教学预筛，非实车认证'};
const definitions={
 D:['实测外径 mm',1,200],t:['实测壁厚 mm',.05,30],lot:['炉批号'],cert:['材质证明编号'],measure:['量具及测点记录号'],
 drawing:['加工图号及版次'],datum:['工装基准代号'],endA:['A 端修切图号'],endB:['B 端修切图号'],cut:['实测切长 mm',1,10000],fit:['试装间隙记录号'],fixture:['脱胎硬点复测号'],point:['图纸检验尺寸代号'],target:['图纸基准距 mm',.01,10000],tol:['对称公差 ± mm',.001,100],actual:['脱胎基准距 mm',0,10000],
 E:['材料 E · GPa',1,400],Y:['材料 Sy · MPa',1,3000],U:['材料 Su · MPa',1,3000],WY:['焊点 Sy · MPa',1,3000],WU:['焊点 Su · MPa',1,3000],weld:['焊点性能依据号'],process:['焊接工艺及批次号'],
 route:['核查路径','基准钢管','替代钢管物测'],base:['本组基准件数',0,999],alt:['本组替代件数',0,999],specimen:['样件与接头对照表号'],curve:['全套失效曲线记录号'],report:['SES 或 SRCF 试验记录号'],
 ses:['SES 版次号'],model:['SE3D 版次号'],inspection:['尺寸偏差处置记录号']
};
const required=Object.keys(definitions).filter(k=>!['base','alt','specimen','curve','report','inspection'].includes(k));
const group=['base','alt','specimen','curve','report'];
const state={layout:null,wheel:null,records:{}};
let selected=0,step=0;
const current=()=>state.records[mid(selected)]||{};
const bounds=[[25,2,173,11320],[25,1.2,114,8509],[25,1.2,91,6695]];
function section(D,t){
 const d=D-2*t;
 return [D,t,Math.PI*t*(D-t),Math.PI*(D**4-d**4)/64];
}
function rating(i,r){
 const [row,recorded]=parts[i],limit=bounds[row-1],v=r.D&&r.t?section(r.D,r.t):null;
 const needsH=r.route==='替代钢管物测',missing=[...required,...(needsH?group:[])].filter(k=>r[k]==null);
 const flags=[];
 const delta=r.actual!=null&&r.target!=null?r.actual-r.target:null;
 const outside=delta!=null&&r.tol!=null&&Math.abs(delta)>r.tol+1e-9;
 if(outside)flags.push('脱胎尺寸超出图纸公差，隔离复测');
 if(!limit)flags.push('用途未定');
 if(r.D!=null&&r.D<25&&r.route==='基准钢管')flags.push('复核基准管外径');
 if(row===2&&recorded===1.25&&!r.inspection)flags.push('模型 1.25 与第二行差异待解释');
 if(v&&!needsH&&limit&&v.some((x,j)=>x<limit[j]))flags.push(row===2&&r.D===25.4&&r.t===1.6?'I 取整边界，查公差与表 2.4':'低于基准名义值，复核用途、公差或替代路径');
 if(needsH&&((r.base??2)<2||(r.alt??2)<2))flags.push('本组每类至少两件');
 if(needsH&&r.t!=null&&limit&&r.t<(row===1?1.6:.9))flags.push('复核表 2.3 最小壁厚');
 if(!needsH&&group.some(k=>r[k]!=null))flags.push('已有试验字段，确认路径');
 const status=flags.length?'需复核':!Object.keys(r).length?'教学':missing.length?'待实测':'资料齐全';
 return {status,flags,missing,v,delta,outside};
}
function check(ok){if(!ok)throw Error('格式、范围或数据一致性检查未通过')}
const object=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
function keys(o,allowed){check(object(o)&&Object.keys(o).length===allowed.length&&allowed.every(k=>Object.hasOwn(o,k)))}
function same(a,b){
 if(a===b)return true;
 if(typeof b==='number')return Number.isFinite(a)&&Math.abs(a-b)<1e-7;
 if(!a||!b||typeof b!=='object'||typeof a!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 return Object.keys(a).length===Object.keys(b).length&&Object.keys(b).every(k=>Object.hasOwn(a,k)&&same(a[k],b[k]));
}
function validateRecord(r){
 check(object(r));
 for(const [k,v] of Object.entries(r)){
  check(Object.hasOwn(definitions,k));
  const [,lo,hi]=definitions[k];
  if(k==='route')check(v===lo||v===hi);
  else if(lo!=null)check(Number.isFinite(v)&&v>=lo&&v<=hi&&(!['base','alt'].includes(k)||Number.isInteger(v)));
  else check(typeof v==='string'&&/^[A-Za-z0-9\u3400-\u9fff][A-Za-z0-9\u3400-\u9fff ._()（）-]{0,47}$/u.test(v)&&!v.includes('..'));
 }
 check(!(r.D&&r.t&&r.D<=2*r.t)&&!(r.Y>r.U)&&!(r.WY>r.WU));
}
function upstream(name,inputs){
 const engine=name==='layout'?layoutEngine:wheelEngine;
 keys(inputs,Object.keys(engine.fields));
 for(const [k,v] of Object.entries(inputs)){
  const [,,lo,hi,inc=1]=engine.fields[k],n=(v-lo)/inc;
  check(Number.isFinite(v)&&v>=lo&&v<=hi&&Math.abs(n-Math.round(n))<1e-6);
 }
 if(name==='wheel')check(Math.abs(inputs.a)<=inputs.lock);
 return engine.evaluate(inputs);
}
function decode(raw){
 const d=JSON.parse(raw);
 check(object(d));
 if(d.schema===schema){
  keys(d,['schema','selected','layout','wheel','records']);
  check(Number.isInteger(d.selected)&&d.selected>=0&&d.selected<59&&object(d.records));
  for(const name of ['layout','wheel'])if(d[name]!=null)upstream(name,d[name]);
  for(const [id,r] of Object.entries(d.records)){
   check(/^M(0[1-9]|[1-4][0-9]|5[0-9])$/.test(id));validateRecord(r);
  }
  return {name:'all',d};
 }
 const name=Object.keys(codes).find(k=>d.version===codes[k]);check(name);
 const eng=name==='layout'?layoutEngine:wheelEngine;
 const result=upstream(name,d.inputs);
 const expected={version:codes[name],inputs:d.inputs,labels:Object.fromEntries(Object.entries(eng.fields).map(([k,v])=>[k,v[0]])),result,basis:eng.stages.map(s=>[s[4],s[5]]),...eng.meta};
 check(same(d,expected));
 return {name,d:d.inputs};
}
function csv(){
 const table=[['杆号','教学角色','教学用途行','记录厚度 mm','教学壁厚 mm','采样长 mm 非切长','弦长 mm','资料状态','复核原因','缺项',...Object.values(definitions).map(v=>v[0]),'v39 试选 D×t','v40 安装座 x / y / 限角']];
 rows.forEach(([l,c,t],i)=>{
  const r=state.records[mid(i)]||{},{status,flags,missing}=rating(i,r),[row,m,_,role]=parts[i],a=state.layout,b=state.wheel;
  table.push([mid(i),role,row,m,t,fmt(l),fmt(c),status,flags.join('、'),missing.map(k=>definitions[k][0]).join('、'),...Object.keys(definitions).map(k=>r[k]),a?.id===i+1?a.D+'×'+a.t:'',b?'x '+b.station+' / '+b.rail+' / '+b.lock:'']);
 });
 return '\ufeff'+table.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\r\n');
}
