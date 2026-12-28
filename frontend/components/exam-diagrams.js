function examDiagram(cardId){
 const circle=(x,y,r,color='ink',dash='')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="var(--${color})" stroke-dasharray="${dash||'none'}"/>`;
 const path=(d,c='accent')=>`<path stroke="var(--${c})" d="${d}"/>`;
 let title,lines,labels;
 switch(cardId){
 case 'T4.10.5':
  title='95% 车手模板 · 圆心距与双保护线（mm）';
  lines=path('M30 156 155 12 628 114M155 12V211M362 183H594V144','muted')+
   path('M188 64 223 110 301 182M301 213H594M301 205v16m293-16v16')+
   circle(188,64,32)+circle(223,110,21)+circle(301,182,21);
  labels=[[94,64,'盔 Φ300'],[137,125,'肩 Φ200'],[206,189,'髋 Φ200'],[255,86,'280'],[307,141,'490'],[451,119,'头盔净空 ≥50 mm'],[451,239,'髋至踏板 ≥915 mm']];break;
 case 'T5.1.1':
  title='座舱检测板 · 两种插入方向';
  lines=path('M36 112H82V166H266V112H310M375 166H638V85M340 20V184','muted')+
   path('M104 65H244V75H104ZM174 75V136m-12-14 12 14 12-14M412 64H422V148H412ZM422 106H586m-14-12 14 12-14 12')+
   '<rect x="250" y="208" width="180" height="40" rx="20" stroke="var(--ok)"/>';
  labels=[[174,40,'开口板 · 水平 ↓'],[506,40,'内部板 · 竖直 →'],[174,193,'上防撞杆下 25 mm'],[506,193,'踏板后端后 100 mm'],[340,235,'逃生 ≤ 5 s']];break;
 case 'T9.3.1':
  title='空套侧视包络 · 车头朝左';
  lines=path('M24 200H656M198 154H528','muted')+path('M40 200V128H367V38H625V200M135 98V200M261 98V200M135 104h17M244 104h17M465 98V200M591 98V200')+
   [198,528].map(x=>circle(x,154,46)+circle(x,154,19,'muted')).join('');
  labels=[[130,83,'前高 ≤500 mm'],[496,74,'后高 ≤1200 mm'],[359,110,'轮胎排除区 75 mm'],[112,235,'前伸 ≤700 mm'],[563,235,'后伸 ≤250 mm']];break;
 case 'EV5.3.1':
  title='蓄电池单模组 · 三项上限同时满足';
  lines=path('M42 51H638V145H42ZM240 51V145M440 51V145','ink')+
   path('M85 145V190H124l22-15M154 190H523l22-15M553 190H595V145');
  labels=[[140,104,'≤120 VDC'],[340,104,'≤6 MJ'],[540,104,'≤12 kg'],[340,177,'AIR×2'],[340,232,'≥95% 预充检查 → 闭合第 2 个 AIR']];break;
 case 'EV4.6.1':
  title='TSAL · 直流电压示意，另核 LVS 与交流条件';
  lines=circle(155,72,38,'ok')+circle(525,72,38,'accent')+
   path('M240 63H440l-14-12M440 85H240l14 12M525 175V195H155V175l-10 12','muted');
  labels=[[155,79,'绿'],[525,79,'红'],[155,142,'绿灯常亮 (<60 VDC)'],[525,136,'红灯闪烁 2–5 Hz / 50%'],[525,163,'≥60 VDC'],[340,233,'断开 SDC → 5 s 内降至 <60 VDC']];break;
 case 'D6.4.1':
  title='八字绕环 · 虚线为计分假设轨迹';
  lines=[245,435].map(x=>circle(x,130,111,'muted')+circle(x,130,79)+circle(x,130,95,'line')+circle(x,130,89,'accent','6 5')).join('')+
   path('M245 130H435M245 124v12M435 124v12');
  labels=[[340,118,'圆心距 18.25 m'],[340,165,'D = 17.10 m'],[77,97,'内径'],[77,124,'15.25 m'],[604,97,'外径'],[604,124,'21.25 m']];break;
 default:return '';
 }
 return `<figure class="eb-diagram"><svg viewBox="0 0 680 260" role="img" aria-label="${title}"><g fill="none" stroke-width="2.5">${lines}</g><g text-anchor="middle" font-size="18" fill="var(--ink)">${labels.map(([x,y,t])=>`<text x="${x}" y="${y}">${examEnc(t)}</text>`).join('')}</g></svg><figcaption>${title}</figcaption></figure>`;
}
