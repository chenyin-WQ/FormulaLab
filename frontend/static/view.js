function drawStaticView(s,r,step){
 const colors=['act','good','sub','ink'];
 const text=(x,y,value,anchor='start',color='ink')=>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" style="fill:var(--${color})">${value}</text>`;
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="var(--${c})"/>`;
 const line=(x,y,a,b,c,dash='')=>`<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="var(--${c})" stroke-width="3" stroke-dasharray="${dash||'none'}"/>`;
 const fmt=n=>+n.toFixed(2);
 let body='';
 if(step===0){
  body=text(40,52,'设计答辩 · 单项 25 分')+text(820,52,r.designPts+' / 150','end','act');
  designFields.forEach(([key,name],i)=>{
   const y=98+i*45;
   body+=text(40,y,name)+rect(166,y-16,550,16,'line')+
    rect(166,y-16,s[key]*22,16,key==='verify'?'good':'act')+text(820,y,s[key]+' / 25','end');
  });
 }else if(step===1||step===3){
  const cost=step===1;
  const items=cost?bomFields.map(([k,name])=>[name,s[k]]):
   [['设计',r.designPts],['成本',r.costNetPts],['商业',s.bizScore],['动态',s.dynamicPts]];
  const max=cost?r.bomTotalK||1:1000;
  body=text(40,54,cost?'物料清单 · 万元':'赛季总分 · 静态 + 动态')+
   text(820,54,cost?r.bomTotalK+' 万元':fmt(r.seasonTotal)+' / 1000','end','act')+
   rect(40,110,780,46,'line');
  let x=40;
  items.forEach(([name,value],i)=>{
   const width=value/max*780,left=40+i*195;
   body+=rect(x,110,width,46,colors[i])+rect(left,185,14,14,colors[i])+text(left+24,199,name+'  '+fmt(value));
   x+=width;
  });
  if(cost){
   body+=text(40,255,`迟交 ${s.lateDays} 天 · 扣 ${r.latePenalty} 分`)+text(820,255,'成本净分  '+r.costNetPts+' / 100','end');
   if(r.dqRisk)body+=rect(40,282,780,48,'bad')+'<text x="430" y="314" text-anchor="middle" style="fill:var(--card);stroke:none">DQ 风险 · 迟交超过 7 天，成本按零分计</text>';
  }else{
   body+=line(430,99,430,168,'bad','5 4')+text(430,89,'500 分目标','middle','bad')+
    text(40,266,'静态  '+r.staticTotal+' / 325')+text(820,266,'动态  '+fmt(s.dynamicPts)+' / 675','end')+
    text(40,320,'达到目标所需动态分  '+Math.max(0,500-r.staticTotal));
  }
 }else if(step===2){
  const top=Math.ceil(Math.max(60*s.unitPrice,s.fixedInvest+60*s.unitCost)/100)*100;
  const X=q=>70+12*q,Y=v=>282-190*v/top;
  body=text(40,51,'收入 / 万元','start','good')+text(230,51,'总成本 / 万元','start','act')+
   text(515,51,Number.isFinite(r.qBe)?'平衡点 '+fmt(r.qBe)+' 辆':'无平衡点','middle')+
   text(818,51,'销量 '+s.volume+' 辆','end');
  for(const v of [0,top/2,top])body+=line(70,Y(v),790,Y(v),'line')+text(61,Y(v)+6,v,'end');
  for(let q=0;q<=60;q+=10)body+=text(X(q),322,q,'middle');
  body+=text(835,322,'辆','end')+line(X(s.volume),87,X(s.volume),282,'sub','6 5')+
   line(70,282,790,Y(60*s.unitPrice),'good')+line(70,Y(s.fixedInvest),790,Y(s.fixedInvest+60*s.unitCost),'act');
  if(r.qBe<=60){
   const x=X(r.qBe),y=Y(s.unitPrice*r.qBe);
   body+=line(x,y,x,282,'ink','3 5')+`<circle cx="${x}" cy="${y}" r="7" fill="var(--ink)"/>`;
  }
 }else{
  body=text(40,54,'静态文件 · 提交前复核')+text(820,54,staticDocs.filter(([k])=>s[k]).length+' / 6','end','act');
  staticDocs.forEach(([key,name],i)=>{
   const x=40+i%3*265,y=90+Math.floor(i/3)*126,c=s[key]?'good':'sub';
   body+=rect(x,y,245,104,'bg')+rect(x,y,5,104,c)+text(x+23,y+39,name)+text(x+23,y+80,s[key]?'已核对':'待核对','start',c);
  });
 }
 return `<svg viewBox="0 0 860 360" role="img" aria-label="${staticSteps[step]}">${body}</svg>`;
}
