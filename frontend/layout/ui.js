const pose={angle:40,beta:0,hx:-100,hy:180,rest:375};
const demos=[
 [['转至 0°',{view:0}]],
 [['35°',{...pose,angle:35}],['40°',pose]],
 [['后线不足',{...pose,angle:48,beta:12,rest:480,cy:280}],['恢复坐姿与撑底',{...pose,cy:337.7}]],
 [['前撑过低',{fd:51,lean:10}],['需加撑',{fd:50,lean:11}],['回到边界',{fd:50,lean:10}]],
 [['斜向 R915',{px:-1010,py:280,hx:-100,hy:180}],['行程过大',{px:-1020,py:120,travel:85}],['缩短总偏移',{px:-1020,py:120,travel:80}]],
 [['卡在最宽处',{depth:125,slide:0,gap:530}],['回退后后移 80',{depth:0,slide:80,gap:530}],['下放至目标',{depth:125}]],
 [['侧壁接触',{width:350}],['拓宽后重试',{width:370,raise:0,column:140,push:0}],['推至目标',()=>({push:solve().stop})]],
 [['M19 记录示例',{id:19,D:25.4,t:1.25}],['取整边界',{id:19,D:25.4,t:1.6}],['试选 1.8',{id:19,D:25.4,t:1.8}],['用途未知',{id:24}]],[]
];
function show(n){
 step=n;
 const rulePage=document.getElementById('rulePage'),pageNumber=[39, 36, 35, 37, 40, 52, 53, 29, 35][n];
 rulePage.hash='page='+pageNumber;
 rulePage.textContent='2026 中国赛最终版 · PDF '+pageNumber+' 页起 ↗（联网）';
 
 const lesson='cockpit cockpit hoops hoops cockpit cockpit cockpit sections -'.split(' ')[n];
 $('#studyReturn').href='/*MAIN*/#study'+(lesson==='-'?'':'/'+lesson);
$('#ruleReturn').href='/*MAIN*/#exam/'+(["TS/T4.20.1", "TS/T4.10.5", "TS/T4.10.5", "TS/T4.12.4", "TS/T4.20.1", "TS/T5.1.1", "TS/T5.1.1", "TS/T4.4.1", "TS/T4.27.2"])[n];
 $('#studyReturn').textContent='← '+(lesson==='-'?'五项设计任务':'回看原理与复算依据');
 
 $('#wheelLab').hidden=n!==8;
 const [,title,why,keys,fig,notes]=stages[n];
 $('nav').innerHTML=stages.map(([k],i)=>`<button data-go="${i}" ${n===i?'aria-current="step"':''}>${i+1} ${k}</button>`).join('');
 $('h1').textContent=title;$('#why').textContent=why;$('#fig').textContent=fig;$('#notes').textContent=notes;
 $('svg').setAttribute('aria-label',title);
 $('h2').textContent=n===8?'逐项复查':'调整方案';
 $('#controls').innerHTML=keys?keys.split(' ').map(k=>{
  const [name,,min,max,inc=1]=fields[k];
  return `<label>${name}<output></output><input type="range" id="${k}" min="${min}" max="${max}" step="${inc}"></label>`;
 }).join(''):'';
 $('#examples').innerHTML=demos[n].map(([name],i)=>`<button data-try="${i}">${name}</button>`).join(' ');
 $('#back').hidden=n===0;$('.next').hidden=n===8;
 draw();window.scrollTo(0,0);
}
$('#controls').oninput=({target:e})=>{q[e.id]=e.valueAsNumber;draw()};
document.onclick=({target:e})=>{
 if(e.dataset.go!=null)show(+e.dataset.go);
 if(e.dataset.try!=null){
  const change=demos[step][e.dataset.try][1];
  Object.assign(q,typeof change==='function'?change():change);draw();
 }
};
$('#back').onclick=()=>show(step-1);$('.next').onclick=()=>show(step+1);
$('#theme').onchange=e=>document.body.className=e.target.value;
$('#save').onclick=()=>{
 const report={version:'FormulaLab v39 教学预筛',units:'mm, °, mm², mm⁴, m（采样长）, kg',inputs:q,labels:Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v[0]])),result:solve(),basis:stages.map(s=>[s[4],s[5]]),status:'仅当前参数，非连续扫掠记录，非认证'};
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([JSON.stringify(report,null,2)],{type:'application/json'}));a.download='车架总布置-教学复核.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
};
function openStep(){
 const k=location.hash.slice(1);
 show(/^[0-8]$/.test(k)?Number(k):0);
}
openStep();

