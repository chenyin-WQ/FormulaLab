function renderChassisIsoT411(){
 return chassisIso({},true);
}

function renderChassisIsoSeries(opts={}){
 return chassisIso(opts||{},false);
}

const chassisIso=(opts,exam)=>{
 // Member numbers follow parts (one-based). Group zero is the remaining frame.
 const groups=[
  ['', 'muted',3,[]],
  ['主环','ink',6,[23]],
  ['前环','blue',5.5,[1]],
  ['前隔板','warn',5,[10,11,12,13,14]],
  ['前环斜撑','accent-text',4,[5,8,9,40]],
  ['前隔板支撑','blue',3,[2,3,4,6,7,15,39,41,42,43,44,45]],
  ['主环斜撑','accent-text',5.5,[33,52]],
  ['斜撑上/下回接','ink',3.5,[25,26,49,50]],
  ['侧防撞杆','ok',4.5,[16,19,20,21,22,46,47,48,58,59]]
 ];
 const option=(key,fallback)=>Number.isFinite(opts[key])?opts[key]:fallback;
 const cx=exam?380:option('cx',460), scale=exam?0.00278:option('scale',0.0028);
 let cy=exam?384:option('cy',255);
 const yawDeg=exam?-20:option('yawDeg',-30), pitchDeg=exam?29.4:option('pitchDeg',18);
 const twistDeg=option('twistDeg',0);
 const highlightGroups=Array.isArray(opts.highlightGroups)?opts.highlightGroups:[];
 const {sin,cos,PI}=Math, rad=PI/180, yaw=yawDeg*rad, pitch=pitchDeg*rad;
 const xs=framePoints.map(p=>p[0]), rear=Math.max(...xs), span=rear-Math.min(...xs);
 const depth=(x,z)=>z*cos(yaw)-x*sin(yaw);
 const down=(x,y,z)=>depth(x,z)*sin(pitch)-y*cos(pitch);
 // Keep the untwisted view centered so the rear stays fixed during torsion.
 if(!exam){
  const heights=framePoints.map(p=>down(...p));
  cy-=scale*(Math.min(...heights)+Math.max(...heights))/2;
 }
 const pts=framePoints.map(([x,y,z])=>{
  const a=twistDeg*rad*(rear-x)/span;
  const h=y*cos(a)-z*sin(a), w=y*sin(a)+z*cos(a);
  const u=cx-scale*(x*cos(yaw)+w*sin(yaw)), v=cy+scale*down(x,h,w);
  return {xy:[+u.toFixed(1),+v.toFixed(1)],side:w*cos(yaw),d:depth(x,w)*cos(pitch)+h*sin(pitch)};
 });
 const strokes=[];
 frameLines.forEach((line,i)=>{
  const id=i+1, g=Math.max(0,groups.findIndex(row=>row[3].includes(id)));
  const [name,color,width]=groups[g];
  const active=!highlightGroups.length||highlightGroups.includes(g)||highlightGroups.includes(name);
  // Split the sampled arches at their shared centerline node.
  const mid=(line.length-1)/2;
  const pieces=line.length>2?[line.slice(0,mid+1),line.slice(mid)]:[line];
  for(const piece of pieces){
   const p=piece.map(k=>pts[k]);
   const near=p.reduce((s,t)=>s+t.side,0)>=0;
   const d=p.reduce((s,t)=>s+t.d,0)/p.length;
   const dash=g===7?' stroke-dasharray="9 5"':'';
   const path=`<path data-member="${id}" d="M${p.map(t=>t.xy).join('L')}" stroke="var(--${color})" stroke-width="${width}" opacity="${active?(near?1:0.58):0.14}"${dash}/>`;
   strokes.push({near,d,path});
  }
 });
 strokes.sort((a,b)=>a.near-b.near||a.d-b.d);
 let body='<g fill="none" stroke-linecap="round" stroke-linejoin="round">'+strokes.map(s=>s.path).join('')+'</g>';
 if(!exam){
  if(opts.showArrows){
   frameLines[9].forEach((k,i)=>{
    const sign=(i?1:-1)*(twistDeg<0?-1:1);
    const [x,y]=pts[k].xy;
    body+=`<path transform="translate(${x+(i?-18:18)} ${y}) scale(1 ${sign})" d="M0 -20V20m-7-8 7 8 7-8" stroke="var(--accent-text)" stroke-width="3" fill="none"/>`;
   });
  }
  return `<g class="chassis-iso-series">${body}</g>`;
 }
 const text=(x,y,t,c='ink',anchor='middle',size=17)=>
  `<text x="${x}" y="${y}" fill="var(--${c})" text-anchor="${anchor}" font-size="${size}" font-weight="600">${t}</text>`;
 const labels=[[304,66,23],[502,122,1],[727,270,11],[592,139,9],
  [667,389,2],[143,134,52],[95,262,49],[483,435,19]];
 labels.forEach(([x,y,id],i)=>{
  const [name,color]=groups[i+1], c=color==='warn'?'ink':color;
  const badge=(u,v)=>`<circle cx="${u}" cy="${v}" r="12" stroke="var(--${color})" stroke-width="2" fill="var(--surface)"/>`+text(u,v+5,i+1,c,'middle',16);
  const line=frameLines[id-1], mid=(line.length-1)/2;
  const a=pts[line[Math.floor(mid)]].xy, b=pts[line[Math.ceil(mid)]].xy;
  const target=a.map((v,j)=>((v+b[j])/2).toFixed(1));
  body+=`<path d="M${x},${y}L${target}" stroke="var(--${color})" stroke-width="1.6"/>`+badge(x,y);
  const u=38+i%4*185, v=i<4?472:508;
  body+=badge(u,v)+text(u+19,v+6,name,c,'start');
 });
 return '<svg viewBox="0 0 760 580" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="认识车架实际杆件 · 空间桁架全貌">'+
  text(20,28,'三维轴测 · 车头朝右 · 59根杆件中心线','muted','start',16)+
  text(662,46,'车头方向 →','blue')+body+
  text(380,555,'三维空间桁架：保留左右管件、中间节点、前隔板闭合边框及后舱结构','muted')+'</svg>';
};
