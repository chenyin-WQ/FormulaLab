// A shared 800 × 400 drawing plane keeps the contacts and their hit areas aligned.
function createEvStudio(view,inset){
 const ice='#68e6ff',gold='#ffda52',red='#ff919d',green='#70efbf',white='#edf6ff';
 const steel='#afc7df',edge='#587998',dark='#091423',tau=2*Math.PI;
 let c,k,ox,oy,mainScale,left,top;
 function surface(el,W,H){
  const w=el.clientWidth,h=el.clientHeight,d=Math.min(3,window.devicePixelRatio||1);
  if(el.width!==Math.round(w*d))el.width=Math.round(w*d);
  if(el.height!==Math.round(h*d))el.height=Math.round(h*d);
  c=el.getContext('2d');
  k=Math.min(w/W,h/H)||1;ox=(w-W*k)/2;oy=(h-H*k)/2;
  c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
  c.translate(ox,oy);c.scale(k,k);
  c.lineCap=c.lineJoin='round';
 }
 function grad(x,y,X,Y,...colors){
  const g=c.createLinearGradient(x,y,X,Y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g;
 }
 const alloy=(x,w)=>grad(x,0,x+w,0,'#23354c','#8ba5be','#e1ecf7','#586e88','#192942');
 function paint(fill,col,width=1.5){
  if(fill){c.fillStyle=fill;c.fill()}
  if(col){c.lineWidth=Math.max(1/k,width);c.strokeStyle=col;c.stroke()}
 }
 function path(points,col,width,fill){
  c.beginPath();
  points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  if(fill)c.closePath();
  paint(fill,col,width);
 }
 function line(x,y,X,Y,col=steel,width=2){path([[x,y],[X,Y]],col,width)}
 function box(x,y,w,h,r,fill,col,width){
  c.beginPath();c.roundRect(x,y,w,h,r);paint(fill,col,width);
 }
 function dot(x,y,r,fill,col,width){
  c.beginPath();c.arc(x,y,r,0,tau);paint(fill,col,width);
 }
 function label(str,x,y,col=white,size=21,max=760){
  c.font='bold '+Math.max(size,11.5/k)+'px "Microsoft YaHei",system-ui,sans-serif';
  c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.strokeStyle='#071121';
  c.strokeText(str,x,y,max);c.fillStyle=col;c.fillText(str,x,y,max);
 }
 function dashed(x,y,X,Y,col){
  c.setLineDash([7,8]);line(x,y,X,Y,col);c.setLineDash([]);
 }
 function bolt(x,y,r=7){
  dot(x,y,r,alloy(x-r,r*2),'#0b1829');line(x-r*.45,y+r*.4,x+r*.45,y-r*.4,dark);
 }
 function lamp(x,y,r,color,on){
  dot(x,y,r+6,'#050b13',steel,3);
  c.save();
  if(on){c.shadowColor=color;c.shadowBlur=22*k}
  dot(x,y,r,on?color:'#1c2b3e',on?white:edge,2);
  c.restore();
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   if(i*i+j*j<=5)dot(x+i*r*.35,y+j*r*.35,r*.105,on?'#ffffffbc':'#425770');
  }
 }
 function contact(x,y,closed,color){
  line(x-39,y,x+39,y-(closed?0:38),color,7);
  for(const a of [-39,39])dot(x+a,y,8,dark,color,4);
 }
 function modulePack(s,m){
  const warn=m.fault?red:ice;
  // Prismatic cells, bus bars and the cutaway tray.
  path([[32,288],[140,211],[446,211],[338,288]],edge,2,'#192e44');
  for(let i=0;i<8;i++){
   const x=48+i*36,y=258;
   path([[x,y],[x+32,y],[x+128,y-69],[x+128,86],[x+96,86],[x,155]],steel,1.5,'#293c54');
   box(x,155,32,103,3,grad(x,155,x+32,155,'#445872','#a6bed2','#3b516b'),edge);
   path([[x,155],[x+96,86],[x+128,86],[x+32,155]],'#d8e6f2',1.5,'#8da9c1');
  }
  for(const offset of [18,78]){
   const b=145-offset*.72;
   for(let i=0;i<8;i++)box(52+i*36+offset,b-4,22,12,3,'#23354a');
   for(let i=offset===18?0:1;i<7;i+=2){
    box(56+i*36+offset,b-5,50,11,4,'#e18c48','#ffd39d');
   }
   for(let i=0;i<8;i++)bolt(63+i*36+offset,b);
  }
  path([[338,260],[444,185],[444,243],[338,318]],edge,2,'#1a2a3f');
  box(32,257,306,61,5,grad(0,257,0,318,'#4c657e','#172b42','#293f55'),warn,3);
  for(const x of [48,322])for(const y of [269,306])bolt(x,y,5);
  for(const x of [84,267]){
   box(x,147,14,165,2,alloy(x,14));
   path([[x,147],[x+95,79],[x+109,79],[x+14,147]],steel,2,'#4f6880');
  }
  label('HV   /   01',183,289,warn,23,145);
  const tags=['120 VDC','6 MJ','12 kg'];
  tags.forEach((v,i)=>{
   const x=84+i*145,col=m.over[i]?red:green;
   line(x-56,53,x+56,53,col,4);label('≤'+v,x,29,col,20,138);
  });
  label(m.fault?'单模组超限':'单模组三项达标',225,361,warn,24);
  const col=m.ready?green:gold;
  const wire=(points,color)=>path(points,color,5);
  wire([[393,89],[507,89],[507,52],[562,52]],gold);
  bolt(393,89,9);
  wire([[640,52],[708,52],[708,94],[775,94],[775,213]],col);
  contact(601,52,m.ready,col);
  label('AIR ② '+(m.ready?'闭合':'断开'),601,104,col,21);
  wire([[507,89],[507,167],[530,167]],gold);
  contact(569,167,!m.ready,m.ready?steel:gold);
  wire([[608,167],[625,167],[634,154],[647,180],[660,154],[673,180],[684,167],[708,167],[708,94]],m.ready?edge:gold);
  label('预充支路',606,213,m.ready?steel:gold);
  for(const y of [213,232])line(751,y,798,y,white,6);
  wire([[775,232],[775,300],[640,300]],ice);
  contact(601,300,true,ice);
  wire([[562,300],[455,300],[455,332],[14,332],[14,89],[141,89]],ice);
  bolt(141,89,9);
  label('AIR ① 闭合',601,352,ice);
 }
 function grid(x,y,w,h){
  box(x,y,w,h,9,'#081426ca',edge);
  for(let i=1;i<5;i++)line(x+w*i/5,y,x+w*i/5,y+h,'#28415b');
  for(let i=1;i<4;i++)line(x,y+h*i/4,x+w,y+h*i/4,'#28415b');
 }
 function discharge(s,m){
  const start=s.values[0],x=t=>96+128*t,y=v=>319-v*.36;
  grid(96,103,640,216);
  label('母线 / VDC',176,53,steel,23);
  label(s.open?'剩余 '+(5-s.time).toFixed(2)+' s':'SDC 闭合',608,51,m.green?green:gold,34,303);
  [600,300,60].forEach(v=>label(String(v),47,y(v),v===60?gold:steel));
  for(let i=0;i<=5;i++)label(i+' s',x(i),355,steel);
  dashed(96,y(60),736,y(60),gold);
  const point=t=>[x(t),y(evAnim.discharge(start,t))];
  const points=Array.from({length:101},(_,i)=>point(i/20));
  path(points,edge,3);
  const passed=points.slice(0,Math.floor(s.time*20)+1);
  passed.push(point(s.time));
  path([...passed,[x(s.time),319],[96,319]],null,0,grad(0,103,0,319,'#42dcff55','#42dcff08'));
  path(passed,ice,5);
  dashed(x(s.time),103,x(s.time),319,ice);
  dot(x(s.time),y(m.volts),9,m.green?green:gold,white,2);
  label(s.open?'RC 放电示例':'预测曲线',575,149,white);
 }
 const layout=[[185,91],[407,91],[629,91],[629,238],[407,238],[185,238]];
 function circuit(s,m){
  const power=m.fault?edge:ice;
  path([[54,91],[746,91],[746,238],[54,238],[54,353],[158,353]],power,5);
  label('LV +',53,44,ice,20,98);dot(54,91,10,ice);
  layout.forEach(([x,y],i)=>{
   const open=s.broken[i],color=open?red:ice;
   box(x-85,y-58,170,112,14,grad(x,y-58,x,y+54,'#2a435d','#0a192c','#101e30'),open?red:edge,3);
   for(const dx of [-1,1])line(x+dx*84,y,x+dx*48,y,color,4);
   contact(x,y,!open,color);
   label(evAnim.switches[i],x,y+32,open?red:white,21,159);
  });
  box(158,324,169,57,8,dark,s.latched?red:edge);
  label(s.latched?'已锁存':'未锁存',242,354,s.latched?red:steel,20,153);
  line(327,353,423,353,power,5);
  box(423,324,238,57,8,dark,power);
  label('AIR + 预充线圈',542,354,m.fault?steel:ice,22,220);
  line(661,353,746,353,steel,4);
  for(let i=0;i<3;i++)line(746+i*9,330+i*7,746+i*9,376-i*7,steel,3);
 }
 function hit(x,y){
  x=(x-left)/mainScale;y=(y-top)/mainScale;
  return layout.findIndex(([a,b])=>Math.abs(x-a)<=88&&Math.abs(y-b)<=60);
 }
 function assi(s,m,lit){
  const [height,hoop]=s.values,y=h=>354-h*.28;
  const color=s.mode>=3?'#369aff':'#ffce20',on=s.mode!==0&&lit;
  const H=y(hoop),L=y(height);
  line(26,354,776,354,steel);
  dashed(35,y(600),752,y(600),gold);
  dashed(35,H,752,H,steel);
  label('主环顶',87,H-27,steel,20,119);
  label('600',80,y(600)+22,gold,19);
  // Rear elevation: exposed suspension, diffuser, main hoop and paired slicks.
  for(const dir of [-1,1]){
   c.save();c.translate(400,0);c.scale(dir,1);
   for(const a of [215,300]){
    line(81,a,199,284,'#06101e',14);line(81,a,199,284,steel,6);
    line(78,a,200,310,edge,4);
   }
   box(183,215,110,138,23,grad(183,0,293,0,'#101821','#334354','#152131','#030810'),edge);
   for(const x of [200,211,264,275])line(x,227,x,344,'#07101a',3);
   line(61,279,137,L,edge,9);line(53,H+9,137,L,steel,5);
   c.restore();
  }
  const hoopPath=[[302,272],[329,H+33],[347,H],[453,H],[471,H+33],[498,272]];
  path(hoopPath,'#030814',22);path(hoopPath,steel,11);path(hoopPath,white,3);
  path([[267,317],[292,202],[355,178],[445,178],[508,202],[533,317]],edge,3,alloy(267,266));
  box(319,218,162,92,15,dark,steel,3);
  for(let x=330;x<480;x+=16)line(x,232,x,296,'#405875',6);
  box(371,240,58,24,4,'#951e36',red);
  path([[223,341],[253,309],[547,309],[577,341]],edge,2,'#0a1524');
  for(let i=0;i<7;i++)line(268+i*44,313,258+i*47,340,edge,4);
  const back=y(hoop-130);
  for(const [x,a] of [[263,L],[537,L],[400,back]])lamp(x,a,23,color,on);
  label('左侧',193,L,white,20,78);label('右侧',607,L,white,20,78);
  label('后中',400,back-55,white,20,92);
  line(711,L,711,354,m.fault?red:ice,3);
  for(const a of [L,354])line(695,a,727,a,m.fault?red:ice,3);
  label(height+' mm',704,379,m.fault?red:ice,21,178);
  label('车尾视图',400,379,steel);
 }
 function car(x,y,scale,angle,travel,braking){
  c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
  path([[-74,-13],[-56,-34],[-18,-35],[-10,-63],[1,-63],[15,-31],[49,-24],[89,-13],[90,-8],[-74,-8]],steel,2,grad(0,-46,0,-8,'#f1f8ff','#4084ac','#122b46'));
  path([[-61,-25],[-15,-21],[29,-25],[6,-13],[-52,-13]],ice,1,'#0e4868');
  line(-66,-28,-79,-52,steel,5);box(-92,-56,32,8,2,alloy(-92,32));
  box(68,-10,32,7,1,steel);box(-80,-39,10,10,2,braking?red:edge);
  for(const a of [-53,57]){
   dot(a,-18,18,'#030914',edge,2);
   dot(a,-18,11,alloy(a-11,22));
   for(let i=0;i<5;i++){
    const p=tau*i/5+travel;
    line(a,-18,a+9*Math.cos(p),-18+9*Math.sin(p),dark,3);
   }
   dot(a,-18,3,gold);
  }
  c.restore();
 }
 function braking(s,m){
  const x=t=>90+230*t,y=v=>324-v*8.4;
  grid(90,198,644,126);
  const profile=[[90,198],[x(m.delay),198],[x(m.stop),324]];
  path([...profile,[90,324]],null,0,grad(0,198,0,324,'#67e8f938','#67e8f904'));
  path(profile,steel,3);
  path([[90,198],[x(Math.min(s.time,m.delay)),198],[x(s.time),y(m.speed)]],ice,5);
  dashed(x(.2),177,x(.2),325,gold);
  dot(x(s.time),y(m.speed),9,ice,white);
  label('15',50,198);label('0',50,324);
  label('200 ms',136,359,gold,21);
  label('1 s',x(1),359);label('2 s',x(2),359);
  label('速度 / (m/s)',611,168,steel);
  label('t = '+s.time.toFixed(2)+' s',632,36,ice,23);
  line(24,132,777,132,steel,3);
  for(let i=0;i<=10;i++)line(132+i*53,134,132+i*53,145,edge);
  car(132+21*m.distance,132,1.12,0,m.distance/.22,s.triggered&&s.time>=m.delay);
 }
 function detail(s,m,lit){
  surface(inset,300,300);
  dot(150,150,145,'#0a192b',edge,3);
  dot(150,150,135,grad(0,15,0,285,'#203956','#081423','#14273b'),'#446686');
  for(let i=0;i<60;i++){
   const a=i*tau/60,u=Math.cos(a),v=Math.sin(a),r=i%5?137:130;
   line(150+r*u,150+r*v,150+142*u,150+142*v,i%5?edge:steel,1.5);
  }
  if(s.index===0){
   const arc=p=>Math.PI*(.75+1.5*p/100);
   for(const [p,col] of [[100,'#3c526a'],[s.values[3],m.ready?green:gold]]){
    c.beginPath();c.arc(150,150,101,arc(0),arc(p));paint(null,col,13);
   }
   const a=arc(95);
   line(150+85*Math.cos(a),150+85*Math.sin(a),150+117*Math.cos(a),150+117*Math.sin(a),white,4);
   label('AIR ②',150,113,steel,23);
   label(m.ready?'闭合':'等待',150,160,m.ready?green:gold,40);
   label('≥95%',150,234,white,24,100);
  }else if(s.index===1){
   box(47,101,206,99,15,alloy(47,206),steel);
   box(52,106,196,89,12,dark);
   lamp(104,150,32,'#ff3949',m.red&&lit);
   lamp(196,150,32,'#2bf09b',m.green);
   label('TSAL',150,66,white,26);
   label(m.red?'2 Hz / 50%':m.green?'绿常亮':'熄灭',150,230,m.green?green:white,22,176);
  }else if(s.index===2){
   label('AIR',150,67,white,24);
   contact(150,132,!m.fault,m.fault?red:ice);
   for(let i=0;i<10;i++)box(91+12*i,166,10,47,4,grad(0,166,0,213,'#713d26','#ffcf98','#924923'));
   label(m.fault?'释放':'吸合',150,242,m.fault?red:ice,23);
  }else if(s.index===3){
   label('主环顶点',150,63,steel,21);
   line(70,93,230,93,steel,6);
   const y=Math.max(76,Math.min(205,93+m.gap*.55)),color=m.fault?red:ice;
   box(80,96,139,85,2,'#34d39925');
   dashed(68,181,232,181,gold);
   line(115,93,115,y,color,4);dot(115,y,9,color);
   label('160',189,159,gold,20,66);
   label(m.gap+' mm',150,232,color,24,170);
  }else{
   const angle=-Math.atan(.15);
   label('15% 坡度',150,68,gold,23);
   line(39,194,261,161,steel,4);line(39,194,261,194,edge);line(261,161,261,194,edge);
   const dx=!s.hold&&m.stopped?-27:0;
   car(150+dx,177-dx*.15,.93,angle,dx/17,true);
   label(s.hold?'保持静止':'发生溜车',150,233,s.hold?green:red,23);
  }
 }
 function render(s,m,lit){
  surface(view,800,400);
  mainScale=k;left=ox;top=oy;
  [modulePack,discharge,circuit,assi,braking][s.index](s,m,lit);
  detail(s,m,lit);
 }
 return {render,hit};
}
