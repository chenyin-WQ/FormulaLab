function drawPlate(p){
 function node(tag,attrs,parent){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 920 440',role:'img','aria-label':[p.title,p.a,p.b,...p.checks].join('，')});
 const blue='var(--steel)',green='var(--good)',red='var(--bad)',ink='var(--ink)',grid='var(--line)',paper='var(--card)';
 const path=(d,stroke=blue,w=3,dash='none')=>node('path',{d,stroke,'stroke-width':w,'stroke-dasharray':dash,fill:'none','stroke-linejoin':'round'},svg);
 const rect=(x,y,width,height,stroke=blue,fill=paper)=>node('rect',{x,y,width,height,rx:5,stroke,fill,'stroke-width':2},svg);
 const dot=(cx,cy,stroke=blue)=>node('circle',{cx,cy,r:5,stroke,fill:paper,'stroke-width':3},svg);
 const label=(x,y,s,fill=ink,anchor='middle')=>node('text',{x,y,fill,'text-anchor':anchor},svg).textContent=s;
 function block(x,y,s,c=blue,w=106){
  rect(x-w/2,y-23,w,46,c);
  label(x,y+6,s,c);
 }
 for(const x of [6,466]){
  rect(x,8,448,424,grid);
  path('M'+x+' 69h448',grid,2);
 }
 label(230,46,'A  /  '+p.a,blue);
 label(690,46,'B  /  '+p.b,blue);
 for(let x=30;x<=430;x+=25)path('M'+x+' 85V405',grid,0.6);
 for(let y=95;y<=405;y+=25)path('M24 '+y+'H436',grid,0.6);
 p.checks.forEach((s,i)=>{
  const y=117+i*110,c=[blue,green,red][i];
  path('M492 '+y+'h36l16 -14h340',c,2);
  dot(492,y,c);
  label(518,y+42,'0'+(i+1),c);
  label(557,y+42,s,c,'start');
 });


 function table(rows){
  rows.forEach((row,i)=>{
   const y=122+58*i;
   rect(28,y-28,404,46,grid,i?paper:'var(--mist)');
   row.forEach((s,j)=>label(28+404*(j+.5)/row.length,y,s,!i?blue:s==='超限'?red:s==='通过'?green:ink));
  });
 }
 switch(p.id){
 case 'D01':
  path('M84 132L160 219L230 298L300 219L376 132');
  path('M84 132H376M160 219H300',green,2,'6 5');
  path('M230 298V336H119V375M230 336H341V375');
  block(84,132,'规则条款');
  block(376,132,'合规复核',green);
  block(160,219,'制动目标');
  block(300,219,'整车验证',green);
  block(230,298,'分项指标');
  block(119,375,'踏板力');
  block(341,375,'减速度');
  break;
 case 'D02':
  path('M38 351H420M38 151H420',red,2,'5 5');
  label(230,123,'预算线 250 kg',red);
  [100,80,60,240].forEach((m,i)=>{
   const x=54+i*97,top=351-[100,180,240,240][i]*.8;
   if(i<3)path('M'+x+' '+top+'h97',blue,2,'5 4');
   rect(x,top,60,m*.8,i===3?green:blue,i===3?'var(--wash)':'var(--mist)');
   label(x+30,top+m*.4+6,(i<3?'+':'')+m);
   label(x+30,385,['底盘','动力','车手','合计'][i]);
  });
  break;
 case 'D03':
  path('M250 136V396',ink,2);
  label(158,118,'缩短',green);
  label(342,118,'增加',red);
  [32,24,16,8].forEach((v,i)=>{
   const y=165+i*67,w=v*2.7;
   label(57,y+6,['抓地力','功率','下压力','质量'][i]);
   rect(250-w,y-12,w,24,green,'var(--wash)');
   rect(250,y-12,w,24,red);
   label(242-w,y+6,'−0.'+String(v).padStart(2,'0'),green,'end');
   label(258+w,y+6,'+0.'+String(v).padStart(2,'0'),red,'start');
  });
  break;
 case 'D04':
  table([['指标','权重','原件','轻量件','低价件'],['质量','0.5','0','+1','0'],['成本','0.2','0','−1','+1'],['刚度','0.3','0','0','−1'],['总分','1.0','0','0.3','−0.1']]);
  break;
 case 'D05':
  rect(75,157,302,42);
  for(let x=96;x<377;x+=21)path('M'+x+' 157v42',grid,1);
  path('M75 123V233M75 178H377',blue,2);
  for(let y=128;y<233;y+=15)path('M75 '+y+'l-20 13',blue,2);
  path('M356 96V153m-8 -11l8 11 8 -11',red);
  label(383,121,'F',red);
  label(220,132,'固支端 → 加载端');
  path('M66 255V357H403',ink,2);
  path('M100 274L228 323L356 330',green);
  [274,323,330].forEach((y,i)=>{
   dot(100+i*128,y,green);
   label(100+i*128,y-16,['2.08','2.01','2.00'][i]);
   label(100+i*128,388,['网格 8 mm','4 mm','2 mm'][i]);
  });
  break;
 case 'D06':
  label(230,122,'外流方向');
  path('M56 151H400l-15 -8m15 8l-15 8');
  rect(54,194,350,160);
  for(let x=104;x<404;x+=50)path('M'+x+' 194V354',grid,2);
  for(const y of [254,296,324,342])path('M54 '+y+'H404',blue,2);
  path('M54 354H404',ink,5);
  path('M179 348L236 273H370',green,2);
  dot(179,348,green);
  label(308,263,'首层中心',green);
  label(230,389,'固壁 · y = 0');
  break;
 case 'D07':
  path('M90 104V360H401',ink,2);
  path('M90 360L390 110',blue,2,'7 5');
  [0,.5,1].forEach(v=>{
   label(90+300*v,388,v);
   label(65,366-250*v,v);
  });
  [.25,.35,.60,.85,.95].forEach((v,i)=>dot(150+60*i,360-250*v,green));
  label(162,119,'预测 ↑',blue);
  label(318,389,'实测 →',blue);
  break;
 case 'D08':
  table([['项目','门槛','实测','判定'],['静态刚度','≥ 800','840','通过'],['疲劳','≥ 10 万','12 万','通过'],['耐久','≥ 25','26','通过'],['温升','≤ 40','44','超限']]);
  break;
 case 'D09':
  [['含车手质量','240 kg','实测 W01'],['轴距','1 550 mm','实测 L02'],['质心高度','283 mm','估算 M03'],['单圈用时','58.2 s','估算 S04']].forEach((row,i)=>{
   const x=130+200*(i%2),y=i<2?164:326,c=i<2?green:blue;
   rect(x-91,y-67,182,136,c);
   row.forEach((s,j)=>label(x,y-31+j*37,s,j===1?ink:c));
  });
  break;
 case 'D10':
  rect(191,186,78,132,blue,'var(--mist)');
  for(const x of [165,274])for(const y of [192,275])rect(x,y,21,38,ink);
  label(230,257,'展车');
  path('M162 119H94V352H316V234',green);
  path('M86 166l8 12 8 -12M222 344l12 8 -12 8M308 272l8 -12 8 12',green);
  block(230,119,'① 整车 0–2',blue,136);
  block(94,243,'② 底盘 2–7',green,122);
  block(362,211,'③ 动力 7–12',green,124);
  block(230,385,'④ 问答 12–15',red,160);
  path('M385 234V385H310',red,2,'6 5');
  break;
 case 'D11':
  path('M230 130V175H130V366M230 175H330V366');
  block(230,126,'为何不选低价件？',blue,226);
  [['强度过关吗？','成本更低吗？'],['查加载报告','查同批报价'],['未通过则淘汰','提高权重再算']].forEach((row,i)=>{
   row.forEach((s,j)=>block(130+j*200,215+i*77,s,[blue,green,red][i],176));
  });
  break;
 case 'D12':
  path('M128 157H332V340H128Z');
  path('M221 149l12 8 -12 8M324 240l8 12 8 -12M239 332l-12 8 12 8M120 252l8 -12 8 12');
  block(128,157,'上季 · 8 万次',red,160);
  block(332,157,'增大孔边距',blue,160);
  block(332,340,'本季 · 12 万次',green,160);
  block(128,340,'更新设计目标',blue,160);
  label(230,255,'寿命 +50%',green);
  break;
 }
 return svg;
}



