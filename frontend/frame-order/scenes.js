// One camera target per act. Angles in degrees, pan in model millimetres.
const frameOrder = (() => {
 const phases = ['① 脚定前隔板','② 手眼卡前环','③ 头盔斜线撑主环','④ 引擎车轮定后框','⑤ 三角织网长管'];
 const acts = [
  [0,'先画架子，再往里塞？','头盔碰管，脚还够不到踏板',[24,12,1,0,510], 'T4.10.5 T4.20.1',8],
  [0,'先安排车手和发动机','坐姿定了，才知道手脚在哪',[11,7,1.07,-40,465], 'T4.10.5 T5.1.1',9],
  [0,'脚能把踏板踩到底','前隔板还得挡在脚尖前面',[32,16,2.12,-905,300], 'T4.20.1 T4.22.1',9,['踏板净距',10,60,30]],
  [1,'前环太低，转向可能顶肚子','太高，又可能挡住视线',[10,6,1.34,-370,490], 'T4.12.4 T5.1.1',10,['前环高度偏置',-80,80,0]],
  [2,'把前环和主环的顶连起来','抬高主环，给头盔留空隙',[0,0,1.12,-60,628], 'T4.10.5 T4.11.1 T4.13.3',10,['主环高度偏置',-120,80,0]],
  [3,'按发动机和传动位置画后框','再找出四轮摆臂的安装点',[-32,21,1.07,165,441], 'T4.1.1 T4.13.3',8],
  [4,'四道框和十六个点怎么连？','先画中心线，共用端点',[27,16,1,0,490], 'T4.1.1 T4.20.1',9],
  [4,'斜撑顶在半腰，横管容易弯','改接角点，让三角形分担力',[3,5,2.15,-65,235], 'T4.27.2 T4.13.3',8],
  [4,'沿着中心线长出钢管','受力任务不同，管壁有厚有薄',[31,18,1,0,510], 'T4.4.1 T4.27.2',11,['钢管生长',0,100,0]],
  [4,'完整 59 根空间桁架车架','从坐姿出发，回到规则复核',[-27,16,1,0,500], 'T4.1.1 T4.10.5 T4.4.1 T5.1.1',7]
 ].map(([phase,title,subtitle,camera,keys,duration,control]) =>
  ({phase,title,subtitle,camera,keys:keys.split(' '),duration,control}));

 const points = framePoints.map(p=>p.map(n=>n/100));
 const ids = frameLines.map((_,i)=>i+1);
 const groups = {
  main:[23], front:[1], bulk:[10,11,12,13,14],
  rear:ids.filter(id=>frameLines[id-1].every(i=>framePoints[i][0]>=80000)),
  frontBraces:[5,8,9,40], bulkSupports:[2,3,4,6,7,15,39,41,42,43,44,45],
  mainBraces:[33,52], returns:[25,26,49,50], side:[16,19,20,21,22,46,47,48,58,59]
 };
 const order=Object.values(groups).flat();
 groups.ties=ids.filter(id=>!order.includes(id));
 order.push(...groups.ties);
 const members=order.map(id=>{
  const path=frameLines[id-1].map(i=>points[i]);
  const lengths=path.slice(1).map((p,i)=>Math.hypot(...p.map((n,j)=>n-path[i][j])));
  return {id,path,lengths,length:lengths.reduce((a,b)=>a+b,0)};
 });
 const zs=points.map(p=>p[2]), centerZ=(Math.min(...zs)+Math.max(...zs))/2;
 // On a flat crown use the centre-plane sample for the helmet construction.
 const top=id=>frameLines[id-1].map(i=>points[i]).reduce((a,b)=>
  b[1]>a[1]||(b[1]===a[1]&&Math.abs(b[2]-centerZ)<Math.abs(a[2]-centerZ))?b:a);
 const frontHoopTop=top(groups.front[0]), mainHoopTop=top(groups.main[0]);
 const frontBulkheadX=Math.min(...groups.bulk.flatMap(id=>frameLines[id-1].map(i=>points[i][0])));
 const rearX=Math.max(...points.map(p=>p[0])), floorY=Math.min(...points.map(p=>p[1]));
 const bulkCorner=points[frameLines[groups.bulk[0]-1][0]];
 const at=(x,y,z=0)=>[x,y,centerZ+z];
 const hip=at(mainHoopTop[0]-478,floorY+110);
 const shoulder=at(hip[0]+380,hip[1]+Math.sqrt(490**2-380**2));
 const helmet=at(shoulder[0]-72,shoulder[1]+Math.sqrt(280**2-72**2));
 const visor=at(helmet[0]-135,helmet[1]+24);
 const wheel=at(frontHoopTop[0]+167,frontHoopTop[1]-165);
 const wheelTop=wheel[1]+130, sightY=frontHoopTop[1]+45;
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 function geometry(act,value){
  const front=frontHoopTop.slice(), main=mainHoopTop.slice();
  if(act===3) front[1]+=value;
  if(act===4) main[1]+=value;
  const dx=main[0]-front[0], dy=main[1]-front[1];
  const t=((helmet[0]-front[0])*dx+(helmet[1]-front[1])*dy)/(dx*dx+dy*dy);
  const foot=mix(front,main,t);
  const clearance=((front[1]-helmet[1])*dx+(helmet[0]-front[0])*dy)/Math.hypot(dx,dy)-150;
  const gap=act===2?value:30;
  const pedalX=frontBulkheadX+12.7+gap;
  const warning=front[1]<=wheelTop?'盘顶触及前环高度':front[1]>=sightY?'前环遮挡视线':'';
  return {front,main,foot,clearance,gap,pedalX,warning};
 }
 // Rule minima and nominal annulus properties are different quantities.
 const grades=[
  ['第一类',25.4,2.4,11320,173],['第二类',25.4,1.6,8509,114],
  ['第三类',25.4,1.2,6695,91],['弯曲上杆',35,1.2,18015,126]
 ].map(([name,D,t,minI,minA])=>{
  const d=D-2*t;
  return {name,D,t,minI,minA,size:D.toFixed(1)+'×'+t,
   I:Math.PI*(D**4-d**4)/64,A:Math.PI*(D**2-d**2)/4};
 });
 return {phases,acts,groups,points,members,frontHoopTop,mainHoopTop,frontBulkheadX,rearX,floorY,
  centerZ,bulkCorner,at,hip,shoulder,helmet,visor,wheel,wheelTop,sightY,mix,geometry,grades};
})();
