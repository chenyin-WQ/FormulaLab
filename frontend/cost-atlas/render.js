function drawPlate(p){
 function node(tag,attrs,parent){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 920 440',role:'img','aria-label':[p.title,p.a,...p.labels,p.left,p.b,...p.rows,p.trap].join('，')});
 const blue='var(--steel)',green='var(--good)',red='var(--bad)',ink='var(--ink)';
 const grid='var(--line)',paper='var(--card)',mist='var(--mist)',wash='var(--wash)';
 const line=(d,stroke=blue,width=2,dash='none')=>node('path',{d,stroke,fill:'none','stroke-width':width,'stroke-dasharray':dash},svg);
 const box=(x,y,width,height,fill=paper,stroke=grid)=>node('rect',{x,y,width,height,fill,stroke,rx:4},svg);
 const dot=(cx,cy,fill)=>node('circle',{cx,cy,r:5,fill},svg);
 const label=(x,y,value,fill=ink,anchor='middle')=>node('text',{x,y,fill,'text-anchor':anchor},svg).textContent=value;
 const L=p.labels;
 for(const x of [0,460]){
  box(x+6,8,448,424);
  line('M'+(x+26)+' 66h408M'+(x+26)+' 374h408',grid,1);
  box(x+23,24,36,32,mist,blue);
  label(x+41,47,x?'B':'A',blue);
  label(x+78,47,x?p.b:p.a,blue,'start');
  line('M'+(x+41)+' 56v25h45',blue,1.5,'4 4');
  dot(x+86,81,blue);
  label(x+230,410,x?p.trap:p.left,x?red:green);
 }
 const tree=p.id==='C12';
 if(tree){
  label(690,115,'方案依据是什么？',blue);
  line('M570 109H498V332');
 }
 p.rows.forEach((row,i)=>{
  const y=tree?158+58*i:133+66*i;
  box(525,y-27,365,43,i%2?paper:wash,grid);
  if(tree)line('M498 '+y+'h27');
  else line('M495 '+y+'h30',green);
  dot(tree?498:495,y,green);
  label(543,y+2,row,ink,'start');
 });
 function cell(x,y,w,text,color=blue){
  box(x-w/2,y-20,w,40,color===green?wash:mist,color);
  label(x,y+7,text,color);
 }
 function bars(values){
  const max=Math.max(...values);
  values.forEach((value,i)=>{
   const y=132+i*64,w=210*value/max;
   label(118,y+7,L[i],blue,'end');
   box(136,y-12,w,24,i===3?green:blue);
   label(150+w,y+7,value,ink,'start');
  });
 }
 switch(p.id){
 case 'C01':
  cell(230,113,126,'整车 26');
  line('M230 133V148H32V327M230 148H237V327');
  L.forEach((name,i)=>{
   const x=i%2?237:32,y=171+52*Math.floor(i/2);
   line('M'+x+' '+y+'h20');
   cell(x+104,y,166,'0'+(i+1)+' · '+name,i===3?green:blue);
  });
  break;
 case 'C02': bars([40,30,6,24]);break;
 case 'C03':
  line('M230 143V172H120V301M230 172H340V301');
  cell(230,123,180,L[0]);
  for(const i of [0,1]){
   cell(120+i*220,213,165,L[i+1]);
   cell(120+i*220,315,165,L[i+3],green);
  }
  break;
 case 'C04':
  box(195,115,28,225,mist,blue);
  box(226,115,34,225,wash,green);
  for(const y of [145,310]){
   box(165,y-9,130,18,mist,blue);
   box(151,y-17,22,34,mist,blue);
   box(270,y-16,18,32,mist,blue);
  }
  line('M116 138H151M288 310H314M119 254H225M312 182H260',blue);
  line('M225 170V285',green,4);
  line('M260 186Q293 184 293 214V265Q293 285 260 285',blue,6);
  label(82,126,L[0]);label(358,301,L[1]);label(354,170,L[2]);label(85,242,L[3]);
  break;
 case 'C05':
 case 'C06': {
  const milling=p.id==='C05';
  const costs=milling?[[0,90],[120,50],[360,30]]:[[100,240],[500,160],[1400,130]];
  const ticks=milling?[1,3,12,24]:[1,5,30,60];
  const max=ticks[3],base=milling?30:120,top=milling?400:1600;
  const X=n=>74+330*Math.log(n)/Math.log(max);
  const Y=v=>307-174*Math.log(v/base)/Math.log(top/base);
  const colors=[blue,green,red];
  L.forEach((name,i)=>label([80,200,350][i],110,name,colors[i]));
  for(const v of milling?[30,90,400]:[120,400,1600]){
   line('M74 '+Y(v)+'H412',grid,1);
   label(64,Y(v)+6,v,ink,'end');
  }
  for(const n of ticks){
   line('M'+X(n)+' 133V307',grid,2,'4 4');
   label(X(n),333,n);
  }
  costs.forEach(([fixed,rate],i)=>{
   const points=Array.from({length:101},(_,j)=>{
    const n=max**(j/100);
    return X(n)+','+Y(fixed/n+rate);
   });
   line('M'+points.join('L'),colors[i],3);
  });
  for(const i of [1,2])dot(X(ticks[i]),Y(costs[i][0]/ticks[i]+costs[i][1]),green);
  label(230,361,'双对数坐标 · 圆点为最低价交点',blue);
  break;
 }
 case 'C07':
  [6000,6].forEach((fee,i)=>{
   const y=151+i*119,w=350*fee/(fee+80);
   label(230,y-17,L[i]+' · '+(fee+80)+' 元 / 件');
   box(55,y,350,36,green);
   box(55,y,w,36,blue,blue);
  });
  label(230,348,'蓝 · 模具占比     绿 · 变动费占比',blue);
  break;
 case 'C08': bars([1,2,4,8]);break;
 case 'C09':
  L.forEach((value,i)=>{
   const row=Math.floor(i/3),diff=i%3===2&&(row===1||row===3);
   cell(96+134*(i%3),129+62*row,121,value,diff?red:row===2?green:blue);
  });
  break;
 case 'C10':
  for(const v of [0,50,100]){
   line('M80 '+(310-2*v)+'H400M'+(80+3.2*v)+' 110V310',grid,1);
   label(62,316-2*v,v,ink,'end');
   label(80+3.2*v,340,v);
  }
  line('M80 110V310H400');
  line('M144 130L272 170L368 250',green,3);
  [[144,130],[272,170],[368,250],[208,230]].forEach(([x,y],i)=>{
   const color=i===3?red:green;
   dot(x,y,color);label(x+18,y-8,L[i],color);
  });
  break;
 case 'C11': bars([6,3,2,1]);break;
 case 'C12': {
  let start=0;
  [2,4,5,4].forEach((duration,i)=>{
   const x=35+26*start,w=26*duration;
   box(x,187,w,65,i%2?wash:mist,blue);
   label(x+w/2,226,L[i]);
   label(x,284,start,blue);
   label(x+w/2,164,duration+'′',green);
   start+=duration;
  });
  label(425,284,15,blue);
  break;
 }
 }
 return svg;
}