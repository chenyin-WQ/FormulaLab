function drawPlate(p){
 function node(tag,attrs){
  const el=document.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
  return el;
 }
 const svg=node('svg',{viewBox:'0 0 900 400',role:'img','aria-label':p.title+'，'+p.a+'，'+p.b,
  'stroke-linejoin':'round','stroke-linecap':'round'});
 const steel='var(--steel)',mist='var(--mist)',green='var(--good)',wash='var(--wash)',paper='var(--card)';
 function path(d,fill='none',stroke=steel,width=3){
  const el=node('path',{d,fill,stroke,'stroke-width':width});
  svg.append(el);
  return el;
 }
 function box(x,y,w,h,fill=mist,stroke=steel){
  path('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z',fill,stroke);
 }
 function disc(cx,cy,r,fill=paper,stroke=steel){
  svg.append(node('circle',{cx,cy,r,fill,stroke,'stroke-width':4}));
 }
 function label(x,y,text,cls=''){
  const el=node('text',{x,y,class:cls,'text-anchor':'middle'});
  el.textContent=text;
  svg.append(el);
 }
 function axis(d){path(d,'none',steel,2).setAttribute('stroke-dasharray','16 6 3 6')}
 function load(d){path(d,'none',green,6)}
 function teeth(x,y,n){
  path('M'+x+' '+y+'l'+ '10 -11 10 11 '.repeat(n),'none',steel,3);
 }
 let dots,fault;
 switch(p.id){
 case 'FAT-01':
  path('M110 78V300H827');
  label(57,102,'σa');label(766,327,'log N');
  path('M143 93C290 103 350 181 495 181H805','none',steel,6);
  load('M143 141C300 160 390 234 805 278');
  axis('M495 181V300M675 262V300');
  label(715,157,'钢');label(418,281,'铝合金');
  dots=[[495,181],[675,262]];fault='M415 218H805';
  break;
 case 'FAT-02':
  path('M105 97H348V123Q348 150 375 150H794V253H375Q348 253 348 280V306H105Z',mist);
  for(const y of [120,146,172,230,256,282]){
   const end=201+(y-201)*.48;
   path('M115 '+y+'C320 '+y+' 285 '+end+' 440 '+end+'H780','none',green,2);
  }
  axis('M78 201H824M659 128V276');
  dots=[[357,144],[659,150]];fault='M348 97V150H427M348 306V253H427M348 150l-27 24 7 17';
  break;
 case 'FAT-03':
  path('M165 91V292H765Z',wash,green,5);
  path('M165 72V292H834');
  label(94,96,'Se');label(772,324,'Sut');label(91,203,'σa');label(456,324,'σm');
  axis('M165 202H496V292M340 202V292');
  dots=[[340,202],[496,202]];fault='M340 202H660m-16 -15 16 15-16 15M648 190l24 24m0 -24-24 24';
  break;
 case 'WLD-01':
  box(96,224,708,77);box(389,75,122,149);
  path('M511 109Q574 186 671 224H511Z',mist);
  path('M389 109Q326 186 229 224H389Z',mist);
  path('M511 224H698Q670 290 511 249ZM511 224V91Q466 139 483 224Z',wash,green);
  for(let x=530;x<661;x+=24)path('M'+x+' 230l-9 19','none',green,2);
  label(730,298,'HAZ');
  dots=[[229,224],[618,247]];fault='M628 205Q664 262 686 224M663 239l-20 16 9 11-36 24M643 255l-26 1';
  break;
 case 'BLT-01':
  box(210,96,192,207);box(402,96,192,207,wash,green);
  box(125,127,85,145);box(210,164,545,72,paper);
  box(612,126,104,38);box(612,236,104,38);
  teeth(614,164,7);teeth(614,247,7);
  axis('M86 200H796M402 73V325');
  load('M298 85v52m-12 -13 12 13 12 -13M503 313v-52m-12 13 12 -13 12 13');
  dots=[[402,164],[614,164]];fault='M354 164l'+ '12 16 12 -16 '.repeat(10)+'M354 236l'+'12 -16 12 16 '.repeat(10);
  break;
 case 'LUG-01':
  path('M203 80H697V281H601V131H299V281H203Z',mist);
  box(311,163,278,120,wash,green);box(397,283,106,41,wash,green);
  box(158,193,584,49,paper);axis('M131 218H769M450 70V328');
  load('M450 244v70m-13 -14 13 14 13 -14');
  dots=[[251,218],[649,218]];fault='M601 134L697 281M697 134L601 281M251 154H450M251 218L589 264M251 243V281';
  break;
 case 'BCK-01':
  box(196,182,508,32);
  for(const x of [196,704]){
   path('M'+x+' 198l-44 80h88Z',wash,green);disc(x,198,16);
  }
  axis('M78 198H822');
  load('M78 198h90m-16 -14 16 14-16 14M822 198h-90m16 -14-16 14 16 14');
  label(450,273,'λ = KL / i');
  dots=[[196,198],[704,198]];fault='M196 198Q450 -28 704 198';
  break;
 case 'CMP-01':
  box(150,131,600,136,wash,green);
  for(let x=150;x<750;x+=60)path('M'+x+' 263l30 -128 30 128','none',green,3);
  box(150,102,600,29);box(150,267,600,29);
  load('M64 116h72m-14 -12 14 12-14 12M836 116h-72m14 -12-14 12 14 12');
  dots=[[268,102],[620,131]];fault='M205 102q33 -58 66 0t66 0t66 0M476 131Q610 43 715 131M476 140H715';
  break;
 case 'TRD-01':
  path('M109 112H343V153H218V247H343V288H109Z',mist);
  box(218,164,480,72,paper);
  teeth(220,164,23);teeth(220,247,23);
  path('M343 118H449L474 153H343ZM343 282H449L474 247H343Z',wash,green);
  disc(730,200,80,mist);disc(730,200,40);
  axis('M80 200H832');
  dots=[[343,135],[560,164]];fault='M397 110H502L528 153H397ZM397 290H502L528 247H397ZM560 164l12 17-9 11 18 18';
  break;
 case 'AXL-01':
  path('M93 133H255L385 263H93ZM528 133H791V263H528Z',mist);
  path('M255 133Q358 154 385 263Q284 242 255 133Z',wash,green);
  svg.append(node('ellipse',{cx:528,cy:198,rx:28,ry:65,fill:wash,stroke:green,'stroke-width':4}));
  axis('M73 198H413M477 198H822');
  path('M320 198h65M362 198q0 17-12 30');
  label(245,306,'45°');label(656,306,'90°');
  dots=[[320,198],[528,198]];fault='M528 134Q580 197 528 261M524 147Q559 198 524 249M113 133l33 26-10 20 34 14';
  break;
 case 'WHL-01':
  disc(450,200,126,mist);disc(450,200,82);disc(450,200,69,wash,green);
  axis('M257 200H643M450 63V330');
  load('M161 200h132m-16 -14 16 14-16 14');
  dots=[[368,200],[532,200]];fault='M314 200a136 82 0 1 0 272 0a136 82 0 1 0 -272 0M587 200l29 -17 13 11 44 -27';
  break;
 case 'DMP-01':
  path('M240 305V156H305V265H595V156H660V305Z',mist);
  path('M450 222L339 82H561Z',wash,green);
  box(419,72,62,135);disc(450,222,66,mist);disc(450,222,35);
  axis('M450 69V324M450 222L561 82');
  path('M450 106Q491 106 522 131','none',green,4);
  dots=[[450,222],[522,131]];fault='M450 222L714 115M620 143V308M450 315H620M598 139l43 37m0 -37-43 37';
  break;
 }
 path(fault,'none','var(--bad)',5).setAttribute('class','fault');
 dots.forEach(([cx,cy],i)=>{
  const x=i?674:226;
  path('M'+x+' 49V59L'+cx+' '+(cy-18)+'V'+cy,'none',steel,2);
  svg.append(node('circle',{cx,cy,r:9,class:'datum'}));
  label(x,37,(i?'B  ':'A  ')+(i?p.b:p.a));
 });
 box(48,341,804,54,wash,green);
 label(450,377,p.limit,'limit');
 return svg;
}
