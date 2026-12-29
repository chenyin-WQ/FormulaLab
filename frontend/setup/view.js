function drawSetupView(s,r,step){
 const act='var(--act)',line='var(--line)',ink='var(--ink)',bad='var(--bad)';
 const tone=ok=>ok?'var(--good)':bad;
 const label=(x,y,t,c=ink)=>`<text x="${x}" y="${y}" style="fill:${c}" text-anchor="middle">${t}</text>`;
 const box=(x,y,w,h,c,rx=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`;
 const path=(d,c,width=3,dash='none')=>`<path d="${d}" stroke="${c}" stroke-width="${width}" stroke-dasharray="${dash}" fill="none"/>`;
 const deg=v=>(v>0?'+':'')+v.toFixed(2)+'°';
 let g='';
 if(step===0){
  const f=280-2*s.rhFrontMm,b=280-2*s.rhRearMm;
  g=label(430,54,'Rake  '+r.rakeDeg.toFixed(3)+'°   /   轴距 '+s.wheelbaseMm+' mm',act)
   +path('M36 280H824',ink)+path('M36 220H824',bad,2,'9 6')
   +path(`M174 ${f} L686 ${b}`,act,8)
   +label(430,324,'静态离地红线  30 mm',bad);
  for(const [x,y,a,title,h] of [[174,f,78,'前',s.rhFrontMm],[686,b,782,'后',s.rhRearMm]]){
   g+=`<circle cx="${x}" cy="224" r="49" fill="none" stroke="${ink}" stroke-width="14"/>
    <circle cx="${x}" cy="224" r="13" fill="${act}"/>`
    +path(`M${a} ${y}H${x} M${a} ${y}V280m-10 0h20`,tone(h>=30),2)
    +label(a,70,title+' '+h+' mm',tone(h>=30));
  }
 }else if(step===1 || step===2){
  const toe=step===2;
  function wheel(x,y,id,side){
   const value=s[(toe?'toe':'cam')+id],rotation=side*value*(toe?35:-5);
   return `<g transform="translate(${x} ${y}) rotate(${rotation})">`
    +box(-22,-46,44,92,ink,10)+path('M-10 -38V38 M10 -38V38',line,3)+'</g>'
    +path(`M${x} ${y-56}v112`,act,2,'6 4');
  }
  for(let i=0;i<2;i++){
   const axle=i?'后轴':'前轴',id=i?'R':'F';
   if(toe){
    const y=98+i*160,sum=i?r.toeRearSum:r.toeFrontSum;
    g+=path(`M210 ${y}H650`,line,6)+wheel(210,y,id+'L',1)+wheel(650,y,id+'R',-1)
     +label(430,y-18,axle+'  '+deg(sum),act)+label(430,y+39,sum<0?'发散':sum>0?'内收':'平行')
     +label(96,y+6,deg(s['toe'+id+'L']))+label(764,y+6,deg(s['toe'+id+'R']));
   }else{
    const x=220+i*420;
    g+=label(x,60,axle+'平均  '+deg(i?r.camRearAvg:r.camFrontAvg),act)
     +path(`M${x-106} 172h212 M${x-174} 224h348`,line,5);
    for(const side of [1,-1]){
     const key=id+(side===1?'L':'R'),cx=x-side*106;
     g+=wheel(cx,172,key,side)+label(cx,271,key+'  '+deg(s['cam'+key]));
    }
   }
  }
  g+=label(430,327,toe?'↑ 车头方向 · 俯视放大示意':'虚线为垂直基准 · 倾角放大示意');
 }else if(step===3){
  const values=[r.camFrontDiff,r.camRearDiff,r.toeFrontDiff,r.toeRearDiff];
  const scale=510/Math.max(0.5,...values);
  g=label(245,56,'左右绝对偏差  ≤ 0.30°',act)+box(567,27,228,44,line,22)
   +label(681,56,'胎温差  '+s.tireTempDeltaC+' °C',tone(s.tireTempDeltaC<=15));
  values.forEach((v,i)=>{
   const y=113+i*63;
   g+=label(94,y+6,['前外倾差','后外倾差','前束差','后束差'][i])
    +box(180,y-9,510,18,line)+box(180,y-9,v*scale,18,tone(v<=0.3))+label(767,y+6,v.toFixed(2)+'°');
  });
  g+=path(`M${180+0.3*scale} 87V330`,bad,2,'6 4');
 }else{
  g=label(430,59,'四轮定位调校卡  /  SETUP CHECK',act)
   +label(430,108,'最低离地 '+r.minRhMm+' mm   ·   Rake '+deg(r.rakeDeg)+'   ·   胎温差 '+s.tireTempDeltaC+' °C');
  ['离地','外倾','束角','对称','签核'].forEach((title,i)=>{
   const x=110+i*160,ok=r.stages[i];
   g+=label(x,166,title)+box(x-64,185,128,46,line,23)
    +label(x,215,ok?(i===4?'可签核':'通过'):'未通过',tone(ok));
  });
  g+=label(430,282,'平均外倾    前 '+deg(r.camFrontAvg)+'    后 '+deg(r.camRearAvg))
    +label(430,322,'总束角    前 '+deg(r.toeFrontSum)+'    后 '+deg(r.toeRearSum));
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${setupSteps[step]}">${g}</svg>`;
}
