const ink='var(--ink)',muted='var(--sub)',accent='var(--act)',safe='var(--good)',warn='var(--bad)',paper='var(--card)';
const f=(v,n=1)=>v.toFixed(n),fmt=a=>f(a,2)+'°';
const text=(x,y,t,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
const line=(x,y,X,Y,c=ink,w=2,d='')=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d||'none'}"/>`;
const box=(x,y,w,h,c,opacity=.1,angle=0,stroke=2)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" transform="rotate(${angle} ${x} ${y})" fill="${c}" fill-opacity="${opacity}" stroke="${c}" stroke-width="${stroke}"/>`;
const dot=(x,y,r,c=ink,fill=paper)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="2"/>`;
function plan(x){
 const {L,tf,tr,rim,height,travel,rail,station}=q,k=.168,F=480,B=F-L*k,Y=284;
 let g=`<defs><pattern id="zone" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L9 0" stroke="${accent}" stroke-width="2"/></pattern></defs>`;
 g+=text(8,26,'侧视','start')+text(8,170,'俯视','start')+text(620,26,'车头 →','end');
 g+=line(70,126,583,126)+line(B,126-height*k,F,126-height*k,muted,3);
 for(const [X,t] of [[B,tr],[F,tf]]){
  const r=225*k,b=300*k,h=t*k/2;
  g+=box(X,65,2*b,120,'url(#zone)',1,0,0)+dot(X,126-r,r)+dot(X,126-r,k*rim/2,accent);
  for(const d of [-1,1]){
   g+=line(X+d*b,6,X+d*b,127,accent,2);
   const y=Y+d*h;
   g+=box(X,y,2*b,200*k,'url(#zone)',1,0,0)+box(X,y,2*b,200*k,accent,.06);
   g+=box(X,y,2*r,200*k,ink,.16)+line(X-b,y,X+b,y,muted,1,'5 3');
  }
  g+=line(X,Y-h,X,Y+h,ink,2,'6 4')+dot(X,Y-h,3)+dot(X,Y+h,3);
  g+=text(X===F?567:X-72,Y-6,X===F?'前轮距':'后轮距')+text(X===F?567:X-72,Y+18,t);
 }
 for(const d of [-1,1]){
  g+=line(F+d*225*k,40,F+d*300*k,40,ink,3)+text(F+d*265*k,29,'75');
 }
 g+=line(B,Y,F,Y,accent,2)+text((B+F)/2,Y-10,'轴距 '+L);
 g+=box(F+station*k,Y-(rail-12.5)*k,80*k,25*k,x.staticZone==='分离'?safe:warn,1);
 g+=text((F+B)/2,33,'轮辋 Ø'+rim)+text((F+B)/2,64,'静态离地 '+height);
 g+=line(B+64,88,B+64,88-travel*k,safe,5)+text((F+B)/2,93,'跳动 '+travel);
 return g;
}
function load(x){
 const d=q.tr*.155,L=320-d,R=320+d;
 let g=text(320,30,'后轴 · 总载荷 2 000 N')+text(320,65,'指定力矩 '+q.M+' N·m');
 g+=line(40,330,600,330)+line(L,288,R,288,muted,6);
 for(const [X,v,name] of [[L,x.inside,'内'],[R,x.outside,'外']]){
  const h=v*.121;
  g+=box(X,288,53,82,ink,.14)+box(X,330-h/2,40,h,X===L?accent:safe,.78);
  g+=text(X,315-h,f(v)+' N')+text(X,360,name+'轮');
 }
 g+=line(44,209,596,209,muted,1,'6 5')+text(320,203,'原各 1 000 N');
 g+=line(L,390,R,390,ink)+text(320,419,'后轮距 '+q.tr+' mm');
 const n=x.shift*.16;
 if(n>0)g+=line(320-n,121,320+n,121,accent,5)+line(309+n,111,320+n,121,accent,5)+line(309+n,131,320+n,121,accent,5);
 return g+text(320,155,'转移 '+f(x.shift)+' N');
}
function corner(x,progress){
 const {R,L,tr,tf}=q,k=Math.min(500/(R+Math.max(tf,tr)/2+300),229/(L+255)),X=55,Y=347,B=X+R*k,F=Y-L*k;
 let g=`<defs><clipPath id="field"><rect x="0" y="0" width="640" height="397"/></clipPath></defs><g clip-path="url(#field)">`;
 const wheels=[[B-tf*k/2,F,x.inner],[B+tf*k/2,F,x.outer],[B-tr*k/2,Y,0],[B+tr*k/2,Y,0]];
 x.paths.forEach((v,i)=>{g+=`<circle cx="${X}" cy="${Y}" r="${v*k}" stroke="${i%2?accent:safe}" stroke-width="${i<2?2:1.5}" fill="none" stroke-dasharray="${i<2?'none':'6 5'}"/>`});
 g+=line(X,Y,B,Y,muted,1,'6 5')+`<g transform="rotate(${-progress*9} ${X} ${Y})">`;
 g+=line(B,Y,B,F,muted,3)+line(B-tr*k/2,Y,B+tr*k/2,Y,ink,3)+line(B-tf*k/2,F,B+tf*k/2,F,ink,3);
 for(const [u,v,a] of wheels){
  g+=line(X,Y,u,v,muted,1.5,'6 5')+box(u,v,200*k,450*k,ink,.8,-a)+dot(u,v,2);
 }
 const u=B-tf*k/2,theta=rad(q.lock);
 g+=line(u,F,u-53*Math.sin(theta),F-53*Math.cos(theta),x.inner>q.lock?warn:safe,4);
 g+=dot(B,Y,4,accent)+`</g></g>`+dot(X,Y,5,ink,ink)+text(X,376,'瞬心')+text((X+B)/2,376,'R '+R);
 return g+text(320,427,'左转　实线前轮轨迹 · 虚线后轮轨迹');
}
function clearance(x){
 const {rail,station,tf,lock,a}=q,k=.485,O=311,Y=151,t=Y+(tf/2-rail)*k,b=t-x.gap*k;
 const color=x.current==='分离'?safe:warn;
 let g=line(22,Y,620,Y,muted,1,'5 5')+line(O,10,O,411,muted,1,'5 5');
 for(let i=-lock;i<=lock;i++)g+=box(O,Y,450*k,200*k,muted,.012,-i,0);
 for(const u of [-lock,lock])g+=box(O,Y,450*k,200*k,muted,0,-u,1);
 g+=line(36,t,600,t,accent,1.5,'6 5')+line(132,b,605,b,ink,1.5,'4 4');
 g+=box(O,Y,450*k,200*k,ink,.14,-a,3)+line(O-117*Math.cos(rad(a)),Y+117*Math.sin(rad(a)),O+117*Math.cos(rad(a)),Y-117*Math.sin(rad(a)),ink,2);
 g+=dot(O,Y,5,ink)+box(O+station*k,t+12.5*k,80*k,25*k,color,.9);
 const seatX=O+station*k;
 g+=`<defs><clipPath id="tread">${box(O,Y,450*k,200*k,ink,1,-a,0)}</clipPath></defs><g clip-path="url(#tread)">${box(seatX,t+12.5*k,80*k,25*k,warn,1,0,0)}</g>`;
 g+=line(540,b,540,t,x.gap>0?safe:warn,4)+text(625,(b+t)/2-12,f(x.gap,2),'end');
 const pos=u=>320+u*225/lock;
 g+=line(95,398,545,398,safe,6);
 for(const result of [x.left,x.right]){
  for(const [start,end] of result.intervals)g+=line(pos(start),398,pos(end),398,warn,10);
  if(result.first!=null)g+=dot(pos(result.first),398,4,warn,warn);
 }
 g+=line(pos(a),385,pos(a),411,ink,3)+text(83,405,'−'+lock+'°','end')+text(557,405,'+'+lock+'°','start');
 return g+text(12,28,'左前轮 · '+a+'°','start')+text(628,28,'车头 →','end')+text(12,435,'向车内 ↓','start')+text(388,435,'安装座 x = '+station+'　外侧 y = '+rail);
}
