function drawPlate(p){
 function node(tag,attrs,parent){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  if(parent)parent.append(el);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 920 440',role:'img','aria-label':[p.title,p.a,p.left,p.b,p.right].join('，'),
  'stroke-linecap':'round','stroke-linejoin':'round'});
 const blue='var(--steel)',green='var(--good)',red='var(--bad)',ink='var(--ink)';
 const mist='var(--mist)',wash='var(--wash)',grid='var(--line)',paper='var(--card)';
 for(const b of [false,true]){
  const g=node('g',{transform:'translate('+(b?460:0)+' 0)'},svg);
  const path=(d,stroke=blue,width=3,dash='none',fill='none')=>
   node('path',{d,stroke,fill,'stroke-width':width,'stroke-dasharray':dash},g);
  const box=(x,y,width,height,fill=mist,stroke=blue,rx=4)=>
   node('rect',{x,y,width,height,fill,stroke,rx,'stroke-width':2},g);
  const dot=(cx,cy,r,fill=paper,stroke=blue)=>
   node('circle',{cx,cy,r,fill,stroke,'stroke-width':2},g);
  const label=(x,y,str,fill=ink)=>node('text',{x,y,fill,'text-anchor':'middle'},g).textContent=str;
  const axis=()=>{
   for(let y=110;y<320;y+=50)path('M60 '+y+'H405',grid,1);
   path('M60 90V320H410',blue,2);
  };
  box(6,8,448,424,'none',grid);
  path('M28 64H432M28 378H432',grid,1);
  path('M36 52V76H230V82',blue,1.5,'5 4');
  dot(230,82,3,blue);
  dot(36,36,16,mist);
  label(36,43,b?'B':'A',blue);
  label(242,43,b?p.b:p.a);
  label(230,413,b?p.right:p.left,blue);
  switch(p.id){
   case 'T01':{
    const w=b?18:25;
    for(let i=-2;i<=2;i++){
     const h=240-Math.abs(i)*(b?38:10);
     box(230+i*(w+6)-w/2,210-h/2,w,h,wash,green,9);
     for(let j=-2;j<=2;j++)path('M'+(230+i*(w+6)-w/2)+' '+(210+j*28)+'l'+w+' -8',paper,4);
    }
    path('M96 96V324M364 96V324',blue,2,'6 6');
    label(62,217,'内侧');label(398,217,'外侧');
    break;
   }
   case 'T02':
    path('M120 134H340V298H120ZM230 88V346',blue,2,'7 6');
    if(b)path('M120 134L340 298',green,6);
    [72,74,76,78].forEach((n,i)=>{
     const x=i%2?340:120,y=i<2?134:298;
     if(b){dot(x,y,42,i%3?mist:wash,i%3?blue:green);label(x,y+7,n+' kg')}
     else box(x-17,y-45,34,90,mist,blue).setAttribute('transform','rotate('+(i<2?(i?-9:9):0)+' '+x+' '+y+')');
    });
    if(!b)path('M177 141L211 107M249 107L283 141',green,4);
    break;
   case 'T03':
    if(b){
     box(60,170,204,76,wash,green);box(264,170,136,76);
     label(162,215,'前 60%',green);label(332,215,'后 40%',blue);
    }else{
     for(const x of [100,360]){
      box(x-36,106,72,74);path('M'+x+' 180V241',blue,9);
      label(x,150,x===100?'前':'后');
     }
     path('M100 241H360',blue,14);dot(204,241,13,wash,green);
     path('M204 329V268M192 282L204 268L216 282',green,5);
    }
    break;
   case 'T04':
    if(b){
     box(45,99,370,80);path('M78 139H382M361 124L382 139L361 154',blue,5);
     path('M40 220H420',red,6,'14 7');
     label(230,259,'禁止跨越',red);
     for(const x of [110,230,350]){dot(x,303,13,wash,green);path('M'+(x-24)+' 343q24 -40 48 0',green,5)}
    }else{
     ['灭火器可取用','急停功能确认','无线电通联'].forEach((s,i)=>{
      const y=130+i*85;
      box(80,y-29,300,58);path('M110 '+y+'l9 9 17 -21',green,5);label(248,y+7,s);
     });
    }
    break;
   case 'T05':
    dot(230,218,120,'none',blue).setAttribute('stroke-dasharray','6 6');
    path('M65 218H395M230 82V355',blue,2);
    for(let i=0;i<108;i++){
     const t=i*Math.PI/54;
     const r=(105+10*Math.cos(7*t))*(b&&i<27?1-.48*Math.sin(2*t):1);
     dot(230+r*Math.cos(t),218+r*Math.sin(t),3,green,green);
    }
    if(b)path('M349 234A120 120 0 0 1 246 337',red,5);
    label(404,208,'Ay');label(196,99,'Ax');
    break;
   case 'T06':
    axis();path('M60 320L390 146',blue,3,'9 7');
    path(b?'M60 320Q234 221 390 212':'M60 320Q255 230 390 92',red,5);
    label(108,102,'转角');label(348,353,'侧向 G');
    break;
   case 'T07':
    axis();
    if(b){
     path('M60 320H144L183 115H272L380 320',blue,4,'8 7');
     path('M60 320H211L250 115H310L400 320',red,5);
    }else{
     box(170,102,68,217,'none',red);
     path('M60 114H136L238 320H400',blue,5);
     path('M60 320H170L244 127H292L400 320',green,5);
    }
    label(330,353,'距离 →');
    break;
   case 'T08':
    axis();
    (b?[18,34,66,88,113,89,63,45,68,210]:[22,50,97,180,203,146,80,35,13,3]).forEach((h,i)=>{
     box(71+i*33,320-h,24,h,wash,b&&i===9?red:green,1);
    });
    path('M396 90V320',red,3,'6 6');label(321,353,'压缩量 →');
    break;
   case 'T09':
    if(b){
     axis();path('M60 298H405',green,3,'8 6');
     path('M60 100L400 298',blue,3,'9 7');path('M60 100L400 307',red,4);
     dot(400,307,5,red,red);label(122,102,'100%');label(362,351,'22 km');
    }else{
     dot(230,219,103,'none',blue).setAttribute('stroke-width',32);
     path('M230 116A103 103 0 0 1 290.54 135.67',green,32);
     label(230,226,'预留 10%',green);
    }
    break;
   case 'T10':
   case 'T12':{
    const steps=p.id==='T10'?(b?['停车 30 s','换手 90 s','复核 60 s']:['指挥员确认','车手交接','复核员检查']):
     (b?['同条件复测','数据通过','版本冻结']:['压力掉零','台架复现','接头断路']);
    steps.forEach((s,i)=>{
     const y=130+i*86;
     box(100,y-27,260,54,i===2?wash:mist,i===2?green:blue);
     label(230,y+7,s);
     if(i<2)path('M230 '+(y+28)+'v26m-8 -8l8 8 8 -8',blue);
    });
    break;
   }
   case 'T11':
    dot(230,215,128,mist);
    path('M326 215L278 298H182L134 215L182 132H278Z',blue,4,'none',paper);
    dot(230,215,42,mist);
    path('M230 92V126',green,12);
    path(b?'M270 139L251 171':'M230 138V166',b?red:green,12);
    break;
  }
 }
 return svg;
}