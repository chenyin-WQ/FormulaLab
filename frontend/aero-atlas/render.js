function drawPlate(p){
 function node(tag,attrs){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 920 440',role:'img','aria-label':p.title+'，'+p.labels.join('，')});
 const blue='var(--steel)',green='var(--good)',red='var(--bad)',grid='var(--line)',mist='var(--mist)';
 const add=(tag,attrs)=>{const el=node(tag,attrs);svg.append(el);return el};
 const line=(d,stroke=blue,w=3,fill='none',dash='none')=>add('path',{d,stroke,fill,'stroke-width':w,'stroke-linejoin':'round','stroke-dasharray':dash});
 const box=(x,y,width,height,stroke=blue,fill='none')=>add('rect',{x,y,width,height,stroke,fill,rx:5,'stroke-width':2});
 const dot=(cx,cy,r=4,fill=blue)=>add('circle',{cx,cy,r,fill});
 const text=(x,y,s,fill=blue)=>add('text',{x,y,fill,'text-anchor':'middle'}).textContent=s;
 function arrow(x,y,u,v,c=green){
  const t=Math.atan2(v-y,u-x),a=9*Math.cos(t),b=9*Math.sin(t);
  line('M'+x+' '+y+'L'+u+' '+v+'l'+(-a+b/2)+' '+(-b-a/2)+'M'+u+' '+v+'l'+(-a-b/2)+' '+(-b+a/2),c);
 }
 for(const x of [6,466]){
  box(x,8,448,424,grid);
  line('M'+x+' 70h448',grid,2);
 }
 for(let x=30;x<440;x+=25)line('M'+x+' 85V350',grid,0.7);
 for(let y=95;y<=350;y+=25)line('M24 '+y+'H436',grid,0.7);
 text(230,46,'A  /  '+p.a);
 text(690,46,'B  /  '+p.b);
 const table=p.id==='A12';
 p.checks.forEach((s,i)=>{
  const y=116+i*108,c=[blue,green,red][i];
  if(table){
   s.split(/ {2,}/).forEach((v,j)=>text(550+j*137,y+31,v,i===2?(j===2?red:green):blue));
  }else{
   text(690,y,['01   /   测量基准','02   /   核对','03   /   风险'][i],c);
   text(690,y+39,s,'var(--ink)');
  }
  if(i<2)line('M490 '+(y+69)+'H890',grid,1);
 });
 function callouts(x1,y1,x2,y2){
  [[x1,y1],[x2,y2]].forEach(([x,y],i)=>{
   const u=123+i*214;
   line('M'+x+' '+y+'V354L'+u+' 378',blue,1.5,'none','5 4');
   dot(x,y);text(u,407,p.labels[i]);
  });
 }
 const wing='M50 235C35 194 137 219 250 185Q75 273 50 235Z';
 switch(p.id){
 case 'A01':
  line(wing,blue,3,mist);
  line('M246 207Q240 188 283 182L410 116Q276 226 246 207Z',blue,3,mist);
  line('M55 177Q197 174 229 198T308 202L408 131',green);
  arrow(304,205,345,177);
  line('M75 265Q136 264 217 224',green);
  line('M215 169L247 187M235 214L251 205',red,2);
  callouts(238,201,354,168);break;
 case 'A02':
  line('M35 121V310H420V120M35 121H420',blue,2,'none','6 6');
  for(const x of [158,332]){
   for(const u of [x-54,x+37])box(u,149,17,159,red);
   dot(x,271,37,blue);dot(x,271,18,mist);
  }
  line('M43 285L97 272V286H43ZM368 164L410 147V168H368Z',green,3,mist);
  arrow(121,136,35,136);arrow(369,136,420,136);
  callouts(43,286,410,168);break;
 case 'A03':
  line('M43 258H417M70 243V275M390 243V275',blue,5);
  arrow(70,337,70,265);arrow(390,337,390,265);
  arrow(236.4,154,236.4,249,blue);arrow(246,126,246,249,red);
  text(171,139,'CG · 0.52 L');text(320,111,'CoP · 0.55 L',red);
  line('M186 150H236M317 122H246',grid,2);
  callouts(70,258,390,258);break;
 case 'A04':
  for(const x of [45,255])box(x,208,113,16,blue,mist);
  line('M71 173C245 121 222 306 129 274C63 251 153 206 164 249',red);
  arrow(164,249,153,260,red);
  line('M368 150V288',blue,7);
  line('M277 176Q343 182 366 140C404 91 439 169 394 164',green);
  arrow(394,164,387,151);
  callouts(158,224,368,288);break;
 case 'A05':
  line('M36 167Q96 251 167 251H215L425 207V156H36Z',blue,3,mist);
  line('M30 315H430M215 251H420',blue,2,'none','7 4');
  line('M39 219Q103 271 166 271T421 263M38 276Q127 302 422 290',green);
  arrow(167,271,218,271);arrow(364,290,420,290);
  line('M323 243C423 191 424 263 352 244',red);arrow(352,244,340,241,red);
  callouts(165,251,368,219);break;
 case 'A06':
  line('M39 257L418 163V198L39 292Z',blue,3,mist);
  line('M33 328H428',blue);line('M39 292H418',blue,1,'none','6 6');
  arrow(97,326,97,280,red);arrow(365,326,365,212);
  arrow(144,141,144,222,red);arrow(323,184,323,111);
  callouts(97,327,365,327);break;
 case 'A07':
  line('M35 184H134Q183 135 215 135H303L405 95M35 265H130L214 306H303L425 184');
  for(let x=200;x<=252;x+=8)line('M'+x+' 141l36 158',blue,3);
  for(const y of [201,226,251])arrow(46,y,167,y);
  for(const y of [174,210,246])arrow(303,y,402,y-61);
  line('M175 164Q218 94 285 127',red,2,'none','5 4');
  callouts(185,228,297,228);break;
 case 'A08':
  line('M36 302L102 246L175 231L214 270H354V305H36Z',blue,3,mist);
  line('M179 237L198 127Q206 111 214 130L244 269',blue,7);
  line('M347 179L413 146Q367 195 347 179Z',blue,3,mist);
  line('M46 268Q141 192 185 205T410 269M213 132Q302 183 418 202M214 149Q311 216 414 238',red,2,'none','8 5');
  for(const y of [111,155,199,243])arrow(259,y,y===111?338:300,y,y===111?green:red);
  callouts(111,245,387,164);break;
 case 'A09':
  arrow(68,320,68,104,blue);arrow(68,320,418,320,blue);
  line('M68 280L400 114',green);
  [4,-6,2,8,-5,3,-9,6].forEach((v,i)=>dot(97+i*40,265.5-i*20+v,5,blue));
  line('M217 206H349V140',red,2,'none','6 4');
  text(286,236,'斜率 k',red);
  callouts(68,280,408,320);break;
 case 'A10':
  box(78,162,305,112,blue,mist);
  for(const x of [123,337])for(const y of [132,304]){
   box(x-35,y-22,70,44,blue);
   arrow(x-23,y,x+(x===123?11:23),y);
  }
  text(230,224,'← 车头');
  callouts(123,326,337,326);break;
 case 'A11':
  for(let j=0;j<5;j++){
   const y=128+44*j;
   for(let i=0;i<4;i++){
    const x=41+i*45;
    dot(x,y);line('M'+x+' '+y+'l'+(i===3?'-21 '+(j%2?24:-22):'31 3'),i===3?red:green);
   }
   line('M251 '+y+'Q319 '+y+' 358 '+(y+(2-j)*18)+'T419 '+y,green,2);
  }
  line('M358 110Q340 220 358 326',red,4);
  callouts(86,304,358,326);break;
 case 'A12':
  for(const x of [40,253]){
   line('M'+x+' 257q-18 -32 101 -38q-86 61 -101 38Z',blue,3,mist);
   arrow(x+46,271,x+46,x===40?337:314,blue);
   arrow(x+59,192,x+(x===40?124:111),192,red);
  }
  line('M143 231Q131 216 165 202L211 140Q181 223 143 231Z',blue,3,mist);
  line('M355 233Q345 214 425 210Q383 236 355 233Z',green,3,mist);
  callouts(168,216,383,226);break;
 }
 return svg;
}
