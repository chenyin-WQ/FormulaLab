const el=id=>document.getElementById(id);
const fmt=(n,k=2)=>(Math.abs(n)<.5*10**(-k)?0:n).toFixed(k);
const signed=(n,k=2)=>(+fmt(n,k)>0?'+':'')+fmt(n,k);
const xy=([x,z])=>[x-156,496-z];
function scene(p){
 const line=(a,b,col='currentColor',width=4,dash='')=>`<path d="M${xy(a)}L${xy(b)}" stroke="${col}" stroke-width="${width}" stroke-dasharray="${dash}" fill="none" stroke-linecap="round"/>`;
 const active='var(--act)',green='var(--good)';
 function pin(name,dx,dy){
  const [x,y]=xy(p[name]);
  return `<circle cx="${x}" cy="${y}" r="7" stroke="currentColor" stroke-width="3" fill="var(--card)"/><text x="${x+dx}" y="${y+dy}">${name}</text>`;
 }
 function wheel(w,g,ghost){
  const [x,y]=xy(w);
  return `<g transform="translate(${x} ${y}) rotate(${g})" fill="none" stroke="${ghost?'var(--sub)':active}" stroke-width="${ghost?2:4}" stroke-dasharray="${ghost?'7 6':''}">
  <rect x="-64" y="-225" width="128" height="450" rx="22"/>
  <path d="M0 -225V225M-63 0H63"/>${ghost?'':'<rect x="-58" y="-105" width="116" height="210" rx="9" stroke-width="2"/>'}</g>`;
 }
 const [wx,wy]=xy(p.W),[px,py]=xy(p.P),[qx,qy]=xy(Q);
 const angle=Math.atan2(py-qy,px-qx)/rad;
 const coil=Array.from({length:17},(_,i)=>[30+i*(p.spring-60)/16,i===0||i===16?0:i%2?10:-10]);
 el('scene').innerHTML=`<g opacity=".48">${wheel(W0,-1,true)}${line(A,B0,'currentColor',2,'6 6')}${line(p.D,C0,'currentColor',2,'6 6')}${line(B0,C0,'currentColor',2,'6 6')}</g>
 ${line([192,0],[730,0],'var(--sub)',1,'5 6')}
 ${line([205,130],[240,455],'var(--sub)',9)}${[A,p.D,Q].map(a=>line([205+(a[1]-130)*35/325,a[1]],a,'var(--sub)',8)).join('')}
 ${wheel(p.W,p.camber,false)}
 ${line(A,p.B,active,8)}${line(p.D,p.C,active,8)}${line(p.B,p.C,'currentColor',10)}
 ${line(add(p.B,mul(sub(p.C,p.B),.4)),p.W,'currentColor',8)}
 ${line(Q,p.P,green,3)}<polyline transform="translate(${qx} ${qy}) rotate(${angle})" points="${coil.join(' ')}" stroke="${green}" stroke-width="3" fill="none"/>
 ${pin('A',-22,31)}${pin('B',-24,28)}${pin('C',-23,-15)}${pin('D',-33,-10)}${pin('W',14,-12)}${pin('P',-16,35)}${pin('Q',-28,-14)}
 <path d="M552 271H578M565 271V${wy}H552" stroke="${active}" stroke-width="3" fill="none"/>
 <text x="16" y="523">静态地面　　x → 车外　z ↑</text>
 <text x="544" y="241" text-anchor="middle">Δz</text>`;
}
function curve(rows,ref,p){
 const X=t=>230+3.18*t;
 const bounds=rows.concat(ref).map(x=>x.camber);
 const lo=Math.floor(Math.min(-2,...bounds)),hi=Math.ceil(Math.max(0,...bounds));
 const Y=g=>22+(hi-g)*128/(hi-lo);
 const path=(a,col,dash)=>`<polyline points="${a.map(v=>[X(v.travel),Y(v.camber)]).join(' ')}" stroke="${col}" stroke-dasharray="${dash}" fill="none" stroke-width="3"/>`;
 el('curve').innerHTML=`<path d="M27 ${Y(0)}H440M230 20V151" stroke="var(--sub)" fill="none"/>
 <text x="6" y="17">${hi}°</text><text x="2" y="154">${lo}°</text>
 <text x="43" y="178">−50</text><text x="230" text-anchor="middle" y="178">轮跳 mm</text><text x="372" y="178">+50</text>
 ${path(ref,'var(--sub)','5 5')}${path(rows,'var(--act)','')}
 <circle cx="${X(25)}" cy="${Y(-2)}" r="7" stroke="var(--good)" fill="none" stroke-width="2"/>
 <circle cx="${X(p.travel)}" cy="${Y(p.camber)}" r="5" fill="var(--act)"/>`;
}
function table(labels,rows){
 return '<table><thead><tr>'+labels.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
const names={A:'下内轴',D:'上内轴',B:'下球心',C:'上球心',W:'轮心',P:'弹簧下眼',Q:'弹簧上眼'};
function display(p,rows,ref){
 const {H,f,travel:z,camber:g,ratio:r}=p;
 const base=atTravel(350,.68,z),task=atTravel(H,f,25),zero=pose(H,f,0),old=pose(350,.68,0);
 scene(p);curve(rows,ref,p);
 el('zVal').value=signed(z,1);el('hVal').value=H;el('fVal').value=Math.round(f*100)+'%';
 el('stats').innerHTML=[['轮跳',signed(z,1)+' mm'],['外倾',signed(g)+'°'],['轮距 Δ',signed(p.track)+' mm'],['压缩',signed(p.stroke)+' mm']].map(([a,b])=>`<div class="stat">${a} <b>${b}</b></div>`).join('');
 el('read').textContent=`上臂转 ${signed(p.upperAngle)}°，下臂转 ${signed(p.theta)}°，B 升降 ${signed(p.B[1]-B0[1])} mm。C 横移 ${signed(p.C[0]-C0[0])} mm，B 横移 ${signed(p.B[0]-B0[0])} mm。${Math.abs(z)<1e-5?'静态姿态锁定，试上跳观察两点谁向内收得更多。':p.C[0]-C0[0]<p.B[0]-B0[0]?'上球心相对下球心向内，外倾向负方向变化。':'上球心相对下球心向外，外倾往正方向变。'} 当前局部增益 ${signed(p.gain,4)} °/mm。`;
 el('compare').innerHTML=table(['此刻 · mm / °','原方案 ┄','当前 ━'],[['外倾','camber'],['轮心横移','track'],['弹簧压缩','stroke']].map(([title,k])=>[title,...[base,p].map(v=>signed(v[k]/(k==='track'?2:1)))]));
 el('action').textContent=`绿圈是练习目标。上跳 25 mm 时为 ${signed(task.camber)}°，与 −2° 相差 ${signed(task.camber+2)}°。${Math.abs(task.camber+2)<.02?'接近练习目标，继续检查回弹端和横移。':task.camber>-2?'此几何下可试降低 D，让上球心内收更多。':'此几何下可试抬高 D，减少上球心内收。'}`;
 el('arm').textContent=`锁定静态 B、C、W，重算 DC 投影长 ${fmt(p.u)} mm（相对原臂 ${signed(p.u-old.u)}）。D 改变了 C 绕转的圆心，静态外倾仍为 −1°。`;
 el('spring').innerHTML=`<p>眼距 ${fmt(p.spring)} mm　压缩 ${signed(p.stroke)} mm<br><b>站内 r ${fmt(r,3)}　书中 MR ${fmt(Math.abs(p.bookMR),3)}</b><br>轮心刚度约为弹簧刚度的 ${fmt(r*r,3)} 倍。移动 P 只改弹簧路径，不改轮跳曲线。</p>`;
 el('range').textContent=`下臂相对静态 −12° 至 +12°，每 0.25° 采样，共 97 姿态。在该几何区间内轮跳为 ${signed(rows[0].travel)} 至 ${signed(rows.at(-1).travel)} mm。仅为计算窗口，未计干涉、球铰极限与止挡，不能用作载人 50 mm 行程证明。`;
 el('points').innerHTML=table(['投影 · mm','静态 x / z','当前 x / z'],Object.entries(names).map(([k,n])=>[k+' '+n,...[zero,p].map(a=>a[k].map(x=>fmt(x,1)).join(' / '))]));
}
