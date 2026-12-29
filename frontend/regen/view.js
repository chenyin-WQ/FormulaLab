function drawRegenView(s,r,step,p){
 const f=n=>n.toFixed(2);
 function bar(y,label,value,max,limit,low=false){
  const x=n=>12+436*Math.min(1,n/max);
  const bad=limit!=null&&(low?value<limit:value>limit+1e-9);
  const line=limit==null?'':`<path d="M${x(limit)} ${y+4}v32" stroke="var(--ink)" stroke-width="2"/>`;
  return `<text x="12" y="${y}">${label}</text>
   <rect x="12" y="${y+10}" width="436" height="20" fill="var(--line)"/>
   <rect x="12" y="${y+10}" width="${x(value)-12}" height="20" fill="var(--${bad?'bad':'act'})"/>${line}`;
 }
 let chart;
 if(step===0){
  chart=bar(25,`电池回充 ${s.power} kW · 峰值 ${p.peak} kW`,s.power,p.peak,s.capacity*p.target)+
   bar(99,`充电倍率 ${f(r.rate)} C · 目标 ≤${p.target} C`,r.rate,Math.max(2.5,r.rate),p.target)+
   bar(173,`回充端电压 ${f(420-r.margin)} V · 上限 420 V`,420-r.margin,450,420);
 }else if(step===1){
  chart=bar(25,`前轴 ${f(100-r.rear)}% · 后轴 ${f(r.rear)}%`,100-r.rear,100)+
   bar(99,`后轴合计 ${f(r.rear)}% · 安全上限 ${f(r.limit)}%`,r.rear,100,r.limit)+
   `<rect x="12" y="173" width="${4.36*r.limit}" height="18" fill="var(--good)"/>
    <text x="12" y="164">后轴安全带 · I 曲线理想值 ${f(r.ideal)}%</text>
    <path d="M${12+4.36*r.rear} 169v27" stroke="var(--ink)" stroke-width="3"/>`;
 }else if(step===2){
  chart=bar(25,`低速退出 ${s.exit} km/h · 下限 5 km/h`,s.exit,20,5,true)+
   bar(99,`强制动 → 回充断开 ${s.delay} ms`,s.delay,700,450)+
   bar(173,`锁存 500 ms · 剩余 ${r.headroom} ms`,500,700,500);
 }else if(step===3){
  chart=bar(25,`制动输入 ${f(r.input)} kWh`,r.input,4)+
   bar(99,`→ 入包 ${f(r.recovered)} kWh · ${s.eff}%`,r.recovered,4)+
   bar(173,`附加温升 ${f(r.rise)} °C · 上限 8 °C`,r.rise,Math.max(12,r.rise),8);
 }else{
  chart=regenSteps.map((name,i)=>`<text x="12" y="${26+42*i}" fill="var(--${r.stages[i]?'good':'bad'})">${r.stages[i]?'通过':'红线'}　${name}</text>`).join('');
 }
 return `<svg viewBox="0 0 460 214" role="img" aria-label="${regenSteps[step]}">${chart}</svg>`;
}
