// 每次从输入计算一份结果，SVG 只读取当前求解值。位置长度单位 mm。
const studyLabs=(()=>{
  const {PI,cos,sin,hypot,atan,sqrt}=Math, rad=a=>a*PI/180;
  const field=(label,value,min,max,step=1)=>({label,value,min,max,step});
  const line=(x,y,X,Y,c='ink',w=3)=>`<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" class="${c}" stroke-width="${w}"/>`;
  const circle=(x,y,r,c='ink')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}" stroke-width="2"/>`;
  const text=(x,y,s)=>`<text x="${x}" y="${y}">${s}</text>`;
  const bars=(a,b,A,B)=>[a,b].map((v,i)=>text(9,44+i*68,i?B:A)+line(12,63+i*68,12+330*v/Math.max(a,b,1e-9),63+i*68,i?'hot':'ink',14)).join('');
  const tubeFields=[field('外径 D · mm',28,20,42,.5),field('壁厚 t · mm',1.5,1,3,.1)];
  function tube(D,t){
    const d=D-2*t,A=PI*(D**2-d**2)/4,I=PI*(D**4-d**4)/64,W=2*I/D;
    return {A,I,W,m:A*.00785,svg:circle(124,82,1.55*D,'hot')+circle(124,82,1.55*d)+line(124-1.55*D,82,124+1.55*D,82,'ink',1)+line(124,82-1.55*D,124,82-1.55*d,'hot',4)+text(213,50,'D '+D+' mm')+text(213,83,'d '+studyNumber(d,1)+' mm')+text(213,116,'t '+t+' mm')};
  }
  return {
    ride:[[field('运动比 r',.8,.4,1.2,.05)],r=>{
      const k=60*r*r;
      return [bars(10,10*r,'轮跳 10 mm','弹簧行程 mm'),{'行程 mm':10*r,'轮心 N/mm':k,'偏频 Hz':sqrt(1000*k/60)/(2*PI)}];
    }],
    steer:[[field('转弯半径 R · m',5,3,12,.5)],r=>{
      const a=atan(1.6/(r-.6)),b=atan(1.6/(r+.6));
      const wheel=(x,t)=>line(x-40*sin(t),80-40*cos(t),x+40*sin(t),80+40*cos(t),'hot',12);
      return [line(104,80,256,80)+wheel(104,a)+wheel(256,b)+text(83,148,'内轮')+text(235,148,'外轮'),{'内轮 °':a*180/PI,'外轮 °':b*180/PI,'角差 °':(a-b)*180/PI}];
    }],
    brake:[[field('质心高 h · m',.3,.15,.5,.01)],h=>{
      const d=1500*h;
      return [bars(1471.5+d,1471.5-d,'前轴','后轴'),{'转移 N':d,'前轴 N':1471.5+d,'后轴 N':1471.5-d}];
    }],
    circle:[[field('车速 · km/h',36,18,54,.2)],v=>{
      const a=(v/3.6)**2/10;
      return [bars(3000,300*a,'原需求','当前需求'),{'加速度 m/s²':a,'合力 N':300*a,'增幅 %':10*a-100}];
    }],
    cockpit:[[field('后倾 α · °',20,5,45)],a=>{
      const x=107+70*sin(rad(a)),y=143-70*cos(rad(a));
      return [line(107,143,x,y,'hot')+line(x,y,x,y-40)+circle(107,143,14.2857)+circle(x,y,14.2857)+circle(x,y-40,21.4286,'hot')+text(215,66,'β = 0°'),{'盔顶高 mm':490*cos(rad(a))+430,'水平差 mm':490*sin(rad(a))}];
    }],
    hoops:[[field('主环顶 m · mm',1100,1010,1190,5),field('盔心高 y · mm',830,780,870,5)],(m,y)=>{
      const L=1000,h=m-900,c=(L*(900-y)+h*700)/hypot(L,h)-150;
      const f=a=>148-(a-640)*.238;
      return [line(48,f(900),48,151)+line(286,f(m),286,151)+line(48,f(900),286,f(m),'hot')+circle(214.6,f(y),35.7)+text(9,71,'前环')+text(293,86,'主环'),{'净空 mm':c,'距限值 mm':c-50},c<50?'该项不足 50 mm':'仅该项达到名义下限'];
    }],
    tube:[tubeFields,(D,t)=>{const {A,I,W,m,svg}=tube(D,t);return [svg,{'A mm²':A,'I mm⁴':I,'W mm³':W,'kg/m':m}]}],
    sections:[[field('外径 D · mm',25,20,40,.5),field('壁厚 t · mm',2,1,3,.1),field('表 2.1 用途行（1主/前环、2防撞/斜撑、3支撑、4弯曲上杆）',1,1,4)],(D,t,r)=>{
      const {A,I,svg}=tube(D,t),[minD,w,i,a]=[[25,2,11320,173],[25,1.2,8509,114],[25,1.2,6695,91],[35,1.2,18015,126]][r-1];
      const margins={'ΔD mm':D-minD,'Δt mm':t-w,'ΔI mm⁴':I-i,'ΔA mm²':A-a};
      return [svg,margins,Object.values(margins).some(x=>x<0)?'存在负差额，查用途与替代路径':'四项非负，仍需材料和工艺核查'];
    }],
    target:[[field('车架 Kc · N·m/°',1600,400,6400,100)],k=>{
      const eq=400*k/(400+k);
      return [bars(400,eq,'悬架单独','串联等效'),{'车架转角占比 %':40000/(k+400),'等效 N·m/°':eq}];
    }],
    brace:[[field('跨度 b · mm',600,300,1000,10),field('斜撑分配 · 0 集中 / 1 分散',1,0,1)],(b,j)=>{
      const l=hypot(b,800),w=b*.084;
      const dx=j?0:18;
      const level=(x,y,u)=>line(x,y,x+u,y-67)+line(x+w,y,x+w+u,y-67)+line(x+u,y-67,x+u+w,y-67);
      return [line(68,149,68+w,149)+level(68,149,dx)+level(68+dx,82,0)+line(68+dx,82,68+w+dx,15,'hot')+
        (j?line(68,149,68+w,82,'hot'):line(68+w+dx,82,68+dx,15,'hot'))+text(187,65,j?'两格均有斜撑':'下格侧移示意')+text(187,93,'单杆水平分量'),{'斜杆长 mm':l,'单杆 k N/mm':2e7*b*b/l**3},'示意位移放大，单杆刚度不等于整架刚度'];
    }],
    load:[[field('偏心 e · mm',12,0,20)],e=>[line(35,110,315,110,'ink',22)+line(40,110-e*4,160,110-e*4,'hot',5)+line(160,110-e*4,150,102-e*4,'hot')+line(160,110-e*4,150,118-e*4,'hot')+line(160,110-e*4,160,110,'hot',1)+text(180,74,'e = '+e+' mm'),{'上缘 MPa':20+3000*e/900,'下缘 MPa':20-3000*e/900,'幅值比':e/6}]],
    fea:[[field('细网格刚度 · N·m/°',1096,950,1200)],k=>[bars(Math.abs(1080-1000)/1080,Math.abs(k-1080)/k,'粗 → 中','中 → 细'),{'相邻差 %':100*Math.abs(k-1080)/k},'输入为假设的求解结果，页面不执行有限元计算']],
    rig:[[field('夹具贡献 · °',.1,0,.6,.05)],a=>{
      const t=(60-Math.round(a*100))/100;
      return [line(39,80,309,80)+line(39,80+70*t,309,80-70*t,'hot',5)+text(90,28,'转角放大 · 固定力偶'),{'T N·m':600,'净角 °':t,'K N·m/°':t>0?600/t:null},t>0?'同向变形，仅扣除一次':'净角为零，停止计算并查标定'];
    }],
    mass:[[field('B 质量 · kg',27,23,33,.5),field('B 刚度 · N·m/°',1710,1500,2100,10)],(m,k)=>[bars(60,k/m,'A · 单位质量扭刚','B · 单位质量扭刚'),{'B 比刚度':k/m,'变化 %':100*(k/m/60-1),'距目标 N·m/°':k-1750},k<1750?'B 低于绝对目标':'B 可进入下一轮筛查']]
  };
})();
function studyNumber(n,d=2){return n.toLocaleString('en-US',{useGrouping:false,minimumFractionDigits:d,maximumFractionDigits:d})}
function studyLab(id){
  const [fields]=studyLabs[id];
  return `<section class="klab" aria-label="参数实验"><div><b>改一个参数，看结果</b>${id==='hydraulic'?'<div class="gap43"></div>':''}${fields.map((x,i)=>`<label>${x.label} <output></output><input type="range" min="${x.min}" max="${x.max}" step="${x.step}" value="${x.value}"></label>`).join('')}<button class="ghost-btn" data-defaults>恢复算例</button></div><div><svg viewBox="0 0 360 166" role="img"></svg><div class="kresults"></div>${id==='hydraulic'?'<div class="b43"></div><button class="ghost-btn" data-brake>导出制动复算 JSON</button>':''}</div></section>`;
}
function mountStudy(id){
  const lab=document.querySelector('.klab');
  if(!lab)return;
  const inputs=[...lab.querySelectorAll('input')];
  const draw=()=>{
    const args=inputs.map(x=>+x.value),[graphic,results,note,report]=studyLabs[id][1](...args);
    if(id==='hydraulic')compareBrake(lab,report,args);
    inputs.forEach(x=>x.previousElementSibling.value=x.value);
    const svg=lab.querySelector('svg');
    svg.innerHTML=graphic;
    svg.setAttribute('aria-label',inputs.map(x=>x.parentElement.textContent.trim()).join(' · '));
    lab.querySelector('.kresults').innerHTML='<div class="fl-table-wrap"><table class="fl-data-table fl-calc-table"><caption>参数变化后的实时结果</caption><thead><tr><th scope="col">项目（含单位）</th><th scope="col">数值</th></tr></thead><tbody>'+Object.entries(results).map(([k,v])=>`<tr><th scope="row">${escapeText(k)}</th><td><strong>${v==null?'不可算':studyNumber(v,k==='kg/m'?3:2)}</strong></td></tr>`).join('')+'</tbody></table></div>'+(note?`<small>${note}</small>`:'');
  };
  lab.oninput=draw;
  lab.querySelector('button').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);draw()};
  draw();
}

