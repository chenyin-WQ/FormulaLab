const examAll = examBook.chapters.flatMap(g=>g.cards);
const examById = Object.fromEntries(examAll.map(c=>[c.id,c]));
const readDone=storeGet('exam48.done',[]);const examDone=new Set((Array.isArray(readDone)?readDone:[]).filter(x=>examById[x]));
const examValidAnswers=x=>Object.fromEntries(Object.entries(x&&typeof x==='object'?x:{}).filter(([i,v])=>examBook.quiz[i]&&Array.isArray(v)&&v.every(n=>Number.isInteger(n)&&n>=0&&n<examBook.quiz[i].options.length)));let examAnswers=examValidAnswers(storeGet('exam48.answers',{}));let examDrafts=examValidAnswers(storeGet('exam48.drafts',{}));
let examTextSize=Math.min(24,Math.max(15,Number(storeGet('exam48.font',18))||18));
let examClassFilter=storeGet('exam52.cls','ALL'),examMaskOn=false;
let examOnlyWrong = false;
const examEnc = s => escapeText(String(s));
const examChapterOf = id => examBook.chapters.find(g=>g.cards.some(c=>c.id===id));
const examRef = c => c.refs.map(x=>x.id+' · PDF '+x.page+'页').join(' / ');
const examNorm=s=>String(s).toLowerCase().replace(/\s+/g,'').replace(/．/g,'.').replace(/×/g,'x');
const examMatch=(c,q)=>examNorm([c.title,c.key,c.why,c.trap,c.detail,examRef(c)].join(' ')).includes(examNorm(q))||Boolean(examRawSnippet(c,q));
const examHlRe=/(必须|不得|禁止|不可|严禁)|(?:[≥≤<>±]|\d+(?:\.\d+)?(?:\s*[–~-]\s*\d+(?:\.\d+)?)?)\s*(?:mm²|mm⁴|mm|cm²|m\/s²|m\/s|km\/h|kN|kW|kΩ|Ω\/V|VDC|VAC|MJ|kg|cc|dB\(C\)|Hz|%|°|s|min|bar|GPa|MPa|N|A|V|J|G|g)(?![A-Za-z])/g;
function examHighlightRaw(text){
 return examEnc(text).replace(examHlRe,(match,must)=>'<mark class="eb-hl-'+(must?'must':'num')+'">'+match+'</mark>');
}
function examRawSnippet(c,q){
 const nq=examNorm(q);if(!nq||typeof examRawClauses==='undefined')return null;
 for(const {text,id,page} of examRawClauses[c.id]||[]){
  const txt=text.replace(/\s+/g,' '),idx=examNorm(txt).indexOf(nq);
  if(idx<0)continue;
  const pos=Array.from(txt.matchAll(/\S/g),hit=>hit.index);
  const start=pos[idx],end=pos[idx+nq.length-1]+1,lo=Math.max(0,start-22),hi=end+44;
  return {id,page,snippet:(lo?'…':'')+txt.slice(lo,hi)+(hi<txt.length?'…':''),offset:start-lo+(lo?1:0),length:end-start};
 }
 return null;
}
function examSnippetHtml({snippet,offset,length}){
 let end=offset+length;
 for(const match of snippet.matchAll(examHlRe)){
  const stop=match.index+match[0].length;
  if(match.index<end&&stop>offset){offset=Math.min(offset,match.index);end=Math.max(end,stop);}
 }
 return examHighlightRaw(snippet.slice(0,offset))+'<strong><u>'+examHighlightRaw(snippet.slice(offset,end))+'</u></strong>'+examHighlightRaw(snippet.slice(end));
}
const examCorrect = (q,i) => Array.isArray(examAnswers[i]) && [...examAnswers[i]].sort((a,b)=>a-b).join(',')===q.correct.join(',');
// Compact values from the reviewed 2026 answer-edition cards; card text retains every condition.
// 条款|项目|数值|条件，同一条款的多行用 ~ 分隔。
const examNumbers=Object.fromEntries(`D9.1.1|无人高速循迹|满325 / 完成70|D9.4；Tmax=1.5Tmin，时间比一次方~最低速度标准|≥1.5 m/s|低于标准被停用已完成得分×v实/v标准~赛道限制|直道≤80 m|发夹弯最小外径9m、轨道宽≥3m
D8.18.1|耐久评分|满300 / 完成50|Tmax=1.5Tmin，赛方可调高；未完赛另按圈数~效率零分时限|>1.333倍|相对完赛车队最短未修正时间；DNF/无法测量也0~油车油耗零分|>26 L/100km|仍需满足耐久完赛资格~电车回收系数|0.9|积分驱动用能减0.9×回收能量~电车效率因子下限|0.1|公式详本页~油/电效率满分|100|原式若分母为0需赛方确认
T12.6.1|BSPD信号持续|≥500 ms|油车急刹+节气门条件，电/无人用力制动未抱死且≥5kW~恢复条件|冲突消失超过10s|或按规则重启供电；非所有故障均可自动复位~APPS不可信|>100 ms|两传感器差>10%或规定故障；三传感器允许两可靠信号例外
EV6.2.1|IMD阈值参数|≥500 Ω/V|400V×600Ω/V=240kΩ；低于阈值触发~充电急停|≥24 mm|明确标识、推入式；AMS/IMD断开后须手动复位
EV6.1.1|AMS或IMD断开|保持开路|由车手以外人员手动重置，禁止程序自动重置~安全回路|直接串联、高侧|TSMS、急停、BOTS及互锁不能用次级驱动替代
T6.1.2|固定环截面 / 厚度|≥60 mm² / ≥1.6 mm|一根带15kN、两根30kN~支架连接螺栓|2个≥M6 8.8级|与单独固定肩带的M10要求不同~吊环螺纹|≥M10|一体式、制造商提供或额定15 kN~直立腰带角度|45°–65°|交点在靠背与座垫接缝向前0–76mm；斜躺腰带60°–80°，可在接缝后
T4.22.1|防侵板|1.5 mm钢 / 4.0 mm铝|原文规定厚度，批准复材路径另查~防侵板螺接|≥8×M8 8.8级|有效防松；任两中心距≥50 mm；每点15kN~前隔板对角支撑触发|>400×350 mm 或标准蜂窝|PDF42重号T4.23.3；完整对角线，25×1.2钢管或等效，两端任向≥30kN；物理测试替代另查~防撞块安装高度|≤175 mm|底部前缘相对下侧防撞杆最低外表面；自制件相交平面长宽≥200mm~缓冲块外形|长≥200；高≥100；宽≥200 mm|前隔板之前200mm范围内，详T4.23.8
T4.13.3|主环斜撑|两侧各一根直管|主环前倾斜撑在前，后倾斜撑在后~主环斜撑底端支承|每侧≥2构件|上/下支撑回接主环与上/下侧防撞杆的连接节点
T4.11.1|主环上段倾角|≤10°|上侧防撞杆连接点以上，相对竖直~主环下段倾角|后倾<10°|前倾不限~前环倾角|≤20°|仅高于侧防撞结构部分；相对垂直
A2.1.1|普通队注册队员|≤29 人|指导教师、1名新闻官不计入~电无人联合|≤58 人|联合参赛~指导教师|≤5 人|不计入队员上限
A4.1.1|毕业间隔|≤7 个月|应届毕业生；其余身份条件见原条款~车队成员年龄|≥18 岁|车手还须持有效驾照~研究生 / 大三及以下|≤3 / ≥3 人|一般组别；纯电博士≤3，另查原款
A7.2.1|注册费|5000 元 / 800 美元|逾期及不退款按条款
A8.3.1|技术文件迟交|10 分/天；上限70分|超过7天未交视为退赛；评分文件另规
A9.4.1|抗议抵押 / 时限|25 分 / 30 分钟|行为或分数公布后书面提交
A11.1.2|跑动视频直行|≥10 km/h；≥30 m|有人驾驶；其他展示项目仍须完成
T2.1.1|前后排除区|各75 mm|车轮直行、干胎；胎内外侧面之间，赛车任何部分不得进入
T2.3.1|轴距|≥1525 mm|前后轴线在地面的投影距离~小轮距 / 大轮距|≥75%|前后轮距比较
T2.6.1|轮辋直径|≥203.2 mm|干、雨轮辋各自一致
T2.7.1|雨胎沟槽深度|≥2.4 mm|制造商或指定机构；刀具刻制须证明，车队禁止自刻或修改
T3.1.1|车轮跳动|≥50 mm|车手在内；功能完善悬架~整车静态离地|≥30 mm|有车手，主动悬架最低位；违规前一次动态赛DNF~方向盘自由行程|≤7°|另须机械限位与静止满舵
T3.6.1|防侧翻角度|60°|最高车手正常坐姿，不发生侧翻
T4.10.5|头盔净空|≥50 mm|所有车手与模板；后置主撑另查后线，前置主撑查后平面~95%模板|Φ200 / Φ200 / Φ300 mm|髋、肩、头盔；圆心距490 / 280 mm~髋圆心到踏板后端|≥915 mm|按图2.7直线半径R，座椅最后、踏板最前；无人驱动器特例865 mm，拆除恢复915 mm~模板头部圆至头枕|≤25.4 mm|模板位置，不同于实际车手25 mm要求~主环底部内宽|≥380 mm|两侧连接处内侧总宽
T4.12.4|前环至方向盘|≤250 mm|沿中心线，前环后端至方向盘前端水平距离；各位置~主环斜撑连接点|≤160 mm；夹角≥30°|低于主环顶的高度差（Z向），主环与斜撑夹角~前环斜撑连接点|≤50 mm|低于前环顶的高度差（Z向）；两侧向前延伸~前环后倾|>10°|增加后侧附加斜撑
T4.4.1|第一类：前/主环、肩带安装杆|D≥25；t≥2.0 mm|I≥11320 mm⁴；A≥173 mm²~第二类：前环支撑、前隔板、侧防撞、主环斜撑、安全带固定|D≥25；t≥1.2 mm|I≥8509 mm⁴；A≥114 mm²；电/无人动力电池保护及安装也属此类~第三类：前隔板支撑、主环斜撑支撑、肩带安装杆支撑及其他结构管件|D≥25；t≥1.2 mm|I≥6695 mm⁴；A≥91 mm²；电/无人传动系统部件同类~特殊上杆：弯曲/多段|D≥35；t≥1.2 mm|I≥18015 mm⁴；A≥126 mm²~基准连接测试样件规格|Φ25.4×2.4 / 1.6 / 1.2 mm|表2.4测试样件，不是表2.1最低壁厚，也不是唯一合法选型~SES材料参数|E=200 GPa|钢材Sy305/Su365 MPa；焊点Sy180/Su300 MPa；取材料文件和规则较低值
T4.5.1|表2.2替代钢管|2.0 / 1.2 mm|前环/主环/肩带安装杆；表列其他结构~表2.3有物理测试的替代钢管|1.6 / 0.9 mm|仅经物理试验与SES等效路径；不属于表2.1基准~H形试样|203 / 38 / 50 mm|平行管长度、中心距、垂直短管距端；基准与替代各至少2件
T4.20.1|前隔板上支撑|距隔板顶≤50 mm|连接前环高度按T4.21.2检查，必要时三角支撑向主环传力~踏板净距|≥25 mm|最大调整与行程；防侵板后面、前隔板、不可挤压件
T4.24.1|功能基准质量 / 速度|300 kg / 7.0 m/s|较低测试质量可用等效或更高速度且吸能达标；标准件按T4.24.11免测试数据条件~减速度|平均≤20g；峰值≤40g|缓冲测试~吸能|≥7350 J|防侵板向后塑变≤25 mm；距后刚性平面≥50mm
T4.27.2|侧防撞上杆高度差|290–345 mm|77kg车手；上杆顶部全段到下杆下表面最低点~侧防撞最低点离地|≤90 mm（建议≤75）|和整车最小静态离地30mm不同
T5.1.1|开口板（图2.13）|长600；前宽400；后宽350；最大550 mm|最宽处距后端100 mm；水平下放至上侧防撞杆最低点以下25 mm~内部板（图2.14）|350×350 mm；四角50×50；上下R50|中心带50 mm、厚≤7 mm；竖直前推至踏板后端之后100 mm（最前未踩）~单体壳开口|320 mm|座舱最低点向上基准，按T5.1.1~无人驱动器模板特例|高度减50 mm / 200 mm空间|仅无人系统驱动器，超出200 mm按标准模板~逃生|≤5 s|所有车手双脚完全落地；计入模拟拍停
T6.4.1|肩带中心距|175–235 mm|两安装点中心距；支撑与强度证明见T6.4~肩带角度|−20°～+10°|从肩部向后与水平夹角；非直杆三角加强~头枕厚度 / 方形区宽|≥40 / ≥150 mm|面积≥235 cm²且175 mm可调范围，或高≥280 mm~实际头盔后距|≤25 mm|接触点距边≥50 mm；所有车手正常坐姿~头枕安装受力|900 N / 300 N|向后 / 轴向或垂向；保护管尺寸同主环斜撑
T7.1.1|制动踏板承载|≥2000 N|结构载荷；非正常脚力~制动试验胎压差|≤1 bar|相对任何动态赛前冷胎压；不超厂家限值
T9.3.1|空套前/后外伸|≤700 / ≤250 mm|从前胎最前、后胎最后端；车轮直行、无车手~空套高度|≤1200 / ≤500 mm|头枕平面后/前；前轴前、轮心高度前胎内侧以外≤250 mm~空套宽度|前外/中连线/后内|都按轮心高度处胎侧平面取界；同时满足75mm排除区
T14.1.2|车号字号 / 笔画|≥150 / ≥18 mm|前与两侧；边距≥25 mm~车检标签区域|25×20 cm|车鼻预留
M6.1.1|侵入检测圆盘|Φ254 mm|不得侵入前隔板与主环间基本结构；厚约2 mm非硬限
CV1.1.1|发动机排量|710 cc 以下|四冲程活塞式~汽油限流阀直径|≤20.0 mm|所有进气通过
CV2.1.1|噪声测点|0.5 m；45°|尾口后、水平；多个口取最高~噪声限值|103 / 110 dB(C)|怠速 / 指定转速；快计权
CV1.8.1|加油颈内径 / 高度|≥35 / ≥125 mm|与竖直夹角≤30°
EV2.2.1|驱动输出|≤80 kW；≤500 A|电池箱~驱动系统电压|≤600 VDC|规定控制器/AMS内部低压控制信号630 VDC例外~绝缘检测|≥500 Ω/V × 最高TS电压|TS与LVS隔离
EV5.3.1|单模组 3 项上限|120 VDC / 6 MJ / 12 kg|不是整箱限制；6 MJ≈1.67 kWh~每箱熔断器、AIR|≥1 / ≥2|AIR断开电池两极~预充|≥95%电池箱电压|闭合第2个AIR之前，必须测中间回路电容电压
EV5.1.1|箱与固定载荷|40g / 40g / 20g|纵向、侧向、垂直~锂电池测温比例|≥30%|均匀布点；监测每一单体电压、TS电流和典型点温度~温度限制|<60°C或厂家更低值|取较小值~AMS超限关断延时|500 ms / 1 s|电压或电流 / 温度
EV4.6.1|TSAL红灯闪烁|2–5 Hz；50%占空比|满足LVS及电压触发条件~安全回路放电时限|5 s|降至60 VDC或50 VAC RMS以下
AV1.1.1|ASSI数量|3 个|手动模式熄灭，状态按图6.2~闪烁频率/占空比|2–5 Hz / 50%|黄闪驾驶、蓝闪紧急；禁止额外功能~两侧灯位置|离地600mm以上|驾驶舱后、主环顶160mm以下；第三灯中心线且制动灯100mm以上
AV2.3.1|EBS响应|≤200 ms|触发状态至产生减速~EBS平均减速度|>10m/s²|干燥赛道~制动占用状态|15%坡度|车辆不滚动；AS READY前自检
S1.1|油/电静态积分|325 分|商业75+成本100+设计150~无人静态积分|300 分|表7.1无人商业成本列与总分不一致，查官方解释
S2.7.1|斜台|45° / 60°|液体泄漏 / 侧翻
D1.1.1|油/电动态积分|675 分|加速75、绕环50、避障150、效率100、耐久300~无人动态积分|700 分|加速100、绕环150、避障125、循迹325
D5.2.1|油/电加速|满75 / 完赛至少3.5|75m；Tmax=1.50Tmin；DNF 0~无人加速|满100 / 完赛至少5|Tmax=1.50Tmin；DNF 0~DOO罚时|+2s/桶|最快修正后总用时纳入罚时
D6.4.1|圆心距 / 内外直径|18.25 / 15.25 / 21.25 m|车道3m~计分假设轨迹直径|17.10 m|G=2.012×D/t²，不取内外圆尺寸代替~油电绕环|满50 / 完成2.5|Tmax=1.25Tmin，时间比平方~无人绕环|满150 / 完成7.5|Tmax=1.50Tmin，时间比平方~锥桶数|17/13 或16|答题版两处不一致，查官方解释
D7.2.1|油/电避障|满150 / 完成7.5|Tmax=1.45Tmin~无人有人操控避障|满125 / 完成5|D7.9标题歧义，D9循迹另为325分；Tmax=1.45Tmin~DOO罚时|+2s/桶|高速避障
D8.4.1|耐久赛距离 / 换手|约22 km / 3 min|效率同场；不得重新加油~最低连续两圈平均速度|8 / 6 / 4 m/s|干 / 潮 / 湿；低于阈值须退出
D2.1.1|耐久干换雨|10 min|合并换手13min；超出计时，雨换干计时
T4.31.1|单体壳侧防撞板覆盖高度|≥290 mm|从底板下表面最低点起；T4.38.1~侧防撞强度/刚度评估高度|345 mm|侧壁EI等效两根基准管、底板EI等效一根；无开口；T4.38.3–4~吸能/周向剪切|>65 J；≥7.5 kN|吸能还须等效两根基准管；直径25 mm材料测试，T4.38.4–5`.split('\n').map(line=>{
 const i=line.indexOf('|');return [line.slice(0,i),line.slice(i+1).split('~').map(row=>row.split('|'))];
}));
function examDataTable(g){
 const cards=g.cards.filter(c=>/\d/.test(c.key));
 if(!cards.length)return '';
 const rows=cards.map(c=>{
 const href='#exam/'+g.id+'/'+c.id,link='<td class="fl-rule-ref"><a href="'+href+'">查看条款</a></td>',label=t=>'<th scope="row"><a href="'+href+'">'+examEnc(t)+'</a></th>';
 return examNumbers[c.id]?examNumbers[c.id].map(([name,value,condition])=>'<tr>'+label(name)+'<td class="fl-rule-value">'+examEnc(value)+'</td><td class="fl-rule-condition">'+examEnc(condition)+'</td>'+link+'</tr>').join(''):'<tr class="fl-rule-full">'+label(c.title)+'<td colspan="2" class="fl-rule-condition">'+examEnc(c.key)+'</td>'+link+'</tr>';
 }).join('');
 return '<details class="eb-data" open><summary>本章数据速查 <small>· 点击项目查看完整条件及原始条款</small></summary><div class="fl-table-wrap"><table class="fl-data-table eb-rule-table"><caption>数值、单位和适用条件（2026答题版，非替代原文）</caption><thead><tr><th scope="col">项目</th><th scope="col">数值 / 限值</th><th scope="col">条件 / 备注</th><th scope="col">依据</th></tr></thead><tbody>'+rows+'</tbody></table></div></details>';
}
function examTubeTable(c){
 if(c.id!=='T4.4.1')return '';
 const rule=[["第一类","前环、主环、肩带安装杆","25.0","2.0","11320","173"],["第二类","前环支撑、前隔板、侧边防撞结构、主环斜撑、安全带固定装置；仅电车和无人车：动力电池保护及安装结构","25.0","1.2","8509","114"],["第三类","前隔板支撑、主环斜撑支撑、肩带安装杆支撑、结构保护件、结构管件；仅电车和无人车：传动系统部件","25.0","1.2","6695","91"],["特殊上杆","弯曲或多段的侧边防撞结构顶部管件","35.0","1.2","18015","126"]];
 const samples=[["第一类常用基准","25.4×2.4","11591.99","173.42"],["第二类常用基准","25.4×1.6","8508.82","119.63"],["第三类常用基准","25.4×1.2","6695.05","91.23"],["特殊弯曲上杆示例","35×1.2","18219.58","127.42"],["反例：第一类不足","25.4×2","10136.74","147.03"],["反例：第二类不足","25.4×1.25","6932.39","94.84"]];
 const table=(caption,headers,rows,cls)=>'<div class="fl-table-wrap"><table class="fl-data-table '+cls+'"><caption>'+caption+'</caption><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
 return table('表2.1 · 规则基准最低要求（四项均须满足 · PDF第29页）',['杆件用途','外径/宽度<br>mm','壁厚<br>mm','惯性矩 I<br>mm⁴','面积 A<br>mm²'],rule.map(r=>'<tr><th scope="row"><span class="tube-grade">'+r[0]+'</span><br>'+examEnc(r[1])+'</th>'+r.slice(2).map(v=>'<td>≥'+v+'</td>').join('')+'</tr>'),'eb-tube-table eb-tube-rule')+
 table('实际选管参考 · 圆管名义几何值（前三档来自表2.4基准测试样件 · PDF第32页）',['用途 / 示例','外径×壁厚<br>mm','惯性矩 I<br>mm⁴','面积 A<br>mm²'],samples.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>'),'eb-tube-table eb-tube-samples')+
 '<p class="eb-note">第二类Φ25.4×1.6的名义I为8508.815 mm⁴，按整数精度为8509。T4.4.2明确允许尺寸公差，实际尺寸、材料及SES仍须核验。特殊弯曲上杆不是表2.4的第四档基准样件。</p>'+
 table('T4.4.3 · SES钢材参数（规则与材料文件取较低者）',['数据','普通钢材','焊接连接/焊点'],[['弹性模量 E','200 GPa','200 GPa（通用E）'],['屈服 Sy','305 MPa','180 MPa'],['极限 Su','365 MPa','300 MPa']].map(r=>'<tr><th scope="row">'+r[0]+'</th><td>'+r[1]+'</td><td>'+r[2]+'</td></tr>'),'eb-tube-material');
}
function examScoringTable(c){
 if(!['D5.2.1','D6.4.1','D7.2.1','D8.18.1','D9.1.1'].includes(c.id))return '';
 const data={
  'D5.2.1':[['油/电加速','71.5 × R + 3.5','1.50','3.5'],['无人加速','95 × R + 5','1.50','5']],
  'D6.4.1':[['油/电绕环','47.5 × R₂ + 2.5','1.25','2.5'],['无人绕环','142.5 × R₂ + 7.5','1.50','7.5']],
  'D7.2.1':[['油/电避障','142.5 × R + 7.5','1.45','7.5'],['无人有人操控避障','120 × R + 5','1.45','5']],
  'D8.18.1':[['耐久','250 × R + 50','1.50','50']],
  'D9.1.1':[['无人高速循迹','255 × R + 70','1.50','70']]
 };
 return '<div class="fl-table-wrap"><table class="fl-data-table"><caption>计分公式对照 · R=(Tmax/Tyour−1)/(Tmax/Tmin−1)，R₂=[(Tmax/Tyour)²−1]/[(Tmax/Tmin)²−1]。Tyour含罚时；仅适用该项合格完赛条件；超过Tmax取完成分。耐久和无人循迹特殊情况另见条款。</caption><thead><tr><th>项目</th><th>计算公式</th><th>Tmax/Tmin</th><th>完成分</th></tr></thead><tbody>'+data[c.id].map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const examDesignPaths={"T2.1.1":[["干胎外径、宽度、直行位置","先画75mm排除区，再定车身空套","真实总装俯视、侧视和转向扫掠独立检查"],[["wheel.html","排除区预检"]]],"T2.3.1":[["前后轮中心、轴线位置","先核轴距，再核较小轮距≥较大轮距75%","进一步查转向和载荷转移，比例合规不等于操控最优"],[["wheel.html","轮距边界"],["wheel.html#1","载荷转移"],["steering.html","转向几何实战"]]],"T3.1.1":[["有驾驶员时的静态车高与轮跳行程","先保证50mm跳动、30mm静态离地，再检查满舵碰擦","实车在最低主动悬架位置测量、扫掠全行程"],[["wheel.html#3","运动包络"],["suspension.html","悬架几何"],["steering.html","转向几何实战"]]],"T4.10.5":[["所有车手、95百分位模板、座椅和踏板极限","先定髋肩头，再移前主环；分前置与后置斜撑","测真实盔形外缘与保护线/后平面的最不利净距"],[["layout.html#1","人体三圆定位"],["layout.html#2","双保护线"],["study/hoops","净空原理"]]],"T4.11.1":[["上侧防撞与两环连接点","分上段、下段并按不同倾角约束；前环上段20°","查主环连续性与真实管件外轮廓"],[["layout.html#3","角度预检"]]],"T4.12.4":[["两环顶部、方向盘包络与斜撑连接点","先防方向盘越顶，再量水平250mm，主撑和前撑分别校核","全方向盘位置、双侧直撑和连接节点实测"],[["layout.html#3","前主环斜撑实训"]]],"T4.13.3":[["主环倾向和上下防撞杆节点","双侧直主撑底端分别用上、下支承回接规定节点","核查两侧完整三角、接头/焊接与材料证据"],[["layout.html#3","节点定位"],["study/brace","三角化受力"]]],"T4.4.1":[["杆件用途→锁定表2.1哪一行","算D/t/A/I四项差额；不足重选管材或走规则允许替代路径","量实物外径与壁厚、材料证明和焊点、SES，不以名义规格认证"],[["study/sections","四类管材计算"],["layout.html#7","逐杆选管"],["handoff.html#3","材料与焊点"],["stiffness.html","车架扭刚实战"]]],"T4.5.1":[["实际管件用途、截面、材料和连接","分清钢管强制件和禁用材料，对比基准/替代试件","同工艺试件力与变形曲线、SES；95%原文判据不自行解释"],[["handoff.html#4","H形样件"],["study/tube","截面原理"]]],"T4.20.1":[["前隔板和踏板最前调整/踩踏包络","先隔板封闭再建每侧上、下、斜支撑，处理高位节点传力","实际最短表面净距≥25mm；完整支撑、障碍和脚部另测"],[["layout.html#4","踏板净距"],["layout.html","前舱节点"]]],"T4.22.1":[["前隔板轮廓尺寸、缓冲类型和防侵板固定方式","判400×350mm或标准蜂窝触发的全文条件，再选对角支撑及防侵板连接","节点载荷/防侵板塑变须有计算和试验证据，几何模型不模拟碰撞"],[["layout.html","隔板定位"]]],"T4.24.1":[["确定标准件或自制件及IAD条件","按对应路径准备试验/免测试证据，能量、平均和峰值减速度分别核查","防侵板塑变、固定及代表性夹具均需核验"],[]],"T4.27.2":[["77kg车手、上/下侧防撞杆外表面及两环节点","闭合三角，并按下杆全段最低外表面检查上杆290–345mm高度带","侧防撞最低点≤90mm、两侧节点、截面和焊接分别检查"],[["study/sections/design","侧防撞杆实训"],["layout.html#7","选管定位"]]],"T5.1.1":[["检测板图形、踏板最前未踩时的位置和座舱","开口板水平向下；内部板竖直向前，方向不能混用","实际扫掠、装备与5秒逃生是三项不同验收证据"],[["layout.html#5","开口检测板"],["layout.html#6","内部检测板"],["template.html","检测板动画演练"]]],"T6.4.1":[["车手肩点、头盔及安全带安装位置","先查肩带中心距/角度，再检头枕材料与保护架","所有车手实际坐姿、头枕安装承载与SES另查"],[["layout.html#1","人体定位"]]],"T7.1.1":[["车重、轴距、质心高、目标减速度和轮胎","先算动态轴荷，再查轮端力矩、两独立回路；2000N不是日常脚力","台架和实车确认回路、四轮抱死不跑偏"],[["calc/3","轴荷转移"],["watch/41/check","制动课复算"],["brake.html","制动液压实战"]]],"T9.3.1":[["干胎直行边界、头枕平面，无车手测量","先画700/250mm延伸与宽高限制，再查75mm排除区","尺寸、安装刚性、阻力与下压力以及圈速分开核验"],[["wheel.html","胎区边界"],["calc/6","力的量级试算"],["aero.html","空动包络实战"]]],"EV5.3.1":[["各模组最大电压、标称容量和质量","同时核120V、6MJ、12kg，再查箱体、隔离和预充","由合格团队查实际电气文件、电检及证据，本站不做高压施工认证"],[["evpack.html","电车三电实战"],["thermal.html","电池热管理实战"]]],"EV6.1.1":[["安全回路内所有开断设备与信号","核串联、高侧、断电开路及故障锁存复位，不用程序代替规则","由合格团队按测试要求验证失效功能，动画仅讲原理"],[["series/ev/2","安全回路教学"],["evpack.html","电车三电实战"]]],"D6.4.1":[["组别、左右圈用时与罚时","先算修正平均用时再用相应平方公式，油电/无人Tmax不同","区分物理加速度和赛事计分；桶数矛盾不擅断"],[["calc/7","定圆物理加速度（非评分）"]]],"D8.18.1":[["完赛状态、未修正计时、油耗/电耗记录","先判效率零分与组别，再用公式；耐久用修正时间，效率时间口径不同","对照原始计量和裁判决定，分母0时不自行赋分"],[]]};
examDesignPaths["CV1.1.1"]=[["燃料类型和进气路径","核对汽油限流阀直径与安装位置","实测最窄处并确认全部进气通过限流阀"],[["powertrain.html","动力冷却实战"],["intake.html","进气限流实战"]]];
examDesignPaths["CV2.1.1"]=[["怠速和指定转速噪声","对照两档限值调整消声器","按规定测点实测并记录最高读数"],[["powertrain.html","动力冷却实战"]]];
for(const id of ["D6.4.1","D8.18.1"]) examDesignPaths[id][1].push(["testing.html","赛道测试实战"]);
for(const id of ["T4.22.1","T4.24.1"]) examDesignPaths[id][1].push(["iad.html","缓冲防侵实战"]);
examDesignPaths["T6.1.2"]=[["腰带/肩带锚点、角度与认证有效期","核对 45°–65° 腰带与 60 mm²/1.6 mm 固定环，斜躺选 6/7 点带","保留认证标签照片与 ≥M6 8.8 螺栓检查记录"],[["ergo.html","人机座舱实战"]]];
for(const id of ["T6.4.1","T4.10.5"]) examDesignPaths[id][1].push(["ergo.html","人机座舱实战"]);
examDesignPaths["T2.6.1"]=[["轮辋直径与单螺母防松保留装置","核对轮辋 ≥203.2 mm 且干湿组合各自一致","核验单螺母独立防松结构并留存检查记录"],[["tire.html","轮胎特性实战"]]];
examDesignPaths["T2.7.1"]=[["干胎/雨胎规格与沟槽深度","雨胎沟槽 ≥2.4 mm 且禁止车队手工刻制与使用暖胎器","对照制造商证明并核查同轴同型号同配方"],[["tire.html","轮胎特性实战"]]];
examDesignPaths["S1.1"]=[["油电组静态三项分值和文件期限","从千分目标倒推动态赛所需得分","核对实测证据、成本清单和盈亏假设"],[["static.html","静态总分实战"]]];
examDesignPaths["M6.1.1"]=[["侵入检测圆盘与基本结构边界","检查单体壳侧壁布置与夹层刚度","分别记录几何检查和三点弯试验结果"],[["composites.html","复材夹层实战"]]];
examDesignPaths["EV6.1.1"][1].push(["electronics.html","低压电控实战"]);
examDesignPaths["S2.7.1"]=[["轮距、质心高度和泄漏记录","分别检查 45° 泄漏和 60° 稳定性","理论侧翻角仅供预检，放行以现场检测为准"],[["scrut.html","赛场车检实战"],["weight.html","整车称重实战"]]];
examDesignPaths["T11.1.1"]=[["紧固件等级、摩擦系数与母材","核对 T11.1.1 ≥8.8 与可视锁紧，再核算预紧/旋合与公差叠加","实车按扭力扳手实测并留存锁线/开口销检查照片"],[["workshop.html","车间紧固实战"]]];
examDesignPaths["AV2.3.1"]=[["触发至减速响应、平均减速度与15%坡度","区分 200 ms 响应与总停车距，核对单失效进入安全状态","实车执行 EBS 触发试验并记录减速度曲线"],[["autonomous.html","无人驾驶实战"]]];
examDesignPaths["AV4.1.1"]=[["传感器视野、激光安全与作业区权限","仅在动态/维修区激活，确保 ASR 与 ESO 同时在场","保留传感器固定强度证明与作业区人员签到"],[["autonomous.html","无人驾驶实战"]]];
const examChapterLogic={"A":["资格→报名→文件与抗议","先确认参赛类别，再找必须提交的证据与期限。"],"TL":["车轮→静态边界→运动包络","通过静态检查不等于满舵或跳动时不碰撞。"],"TS":["车手定位→保护空间→结构管件→验收","先保护谁，再按受力和用途分管；每个几何结果需要实测。"],"TT":["制动安全→空套尺寸→设备紧固","安全红线优先，性能算例不能替代车检。"],"M":["选择认证路线→功能等效→证明","替代不等于降低标准。"],"CV":["选动力燃料→进排气供油→熄火和噪声","先核车型及燃料专门限制。"],"EV":["系统边界→电池与电气保护→失效断开","先确认安全状态，再验证功能。"],"AV":["电车共通要求→无人状态→EBS与场地","先确保安全，再判断转换与比赛操作。"],"S":["准备证据→车检→用数据答辩","每个设计选择要能说出原理、数量和验证。"],"D":["组别/项目→有效计时与罚时→得分资格","先确定是否完赛、组别和口径，再按公式算。"]};
function examPathLink(id){return '#exam/'+examChapterOf(id).id+'/'+id}
function examRuleReturn(route){
 const ids=Object.keys(examDesignPaths).filter(id=>examDesignPaths[id][1].some(([key])=>key===route));
 return ids.length?'<aside class="rule-return"><b>回到规则与验收依据</b> '+ids.map(id=>'<a href="'+examPathLink(id)+'">'+examEnc(examById[id].title)+'</a>').join('')+'<small>试算仅为教学预筛，实际车检需实测和证据。</small></aside>':'';
}
function examDecision(c){
 const d=examDesignPaths[c.id];if(!d)return '';
 const stages=['需求输入','调整方案','验收依据'];
 return '<div class="eb-decision"><h3>从规则走到设计</h3><ol>'+d[0].map((s,i)=>'<li><b>'+stages[i]+'：</b>'+examEnc(s)+'</li>').join('')+'</ol>'+ (d[1].length?'<div class="eb-practice-links">'+d[1].map(([route,label])=>'<a '+dest42(route)+'>'+examEnc(label)+' →</a>').join('')+'</div>':'<small>本站未提供真实实体试验，请按原条款准备证据。</small>')+'</div>';
}
function examQuizBack(c){
 const qs=examBook.quiz.map((q,i)=>({q,i})).filter(({q})=>q.card===c.id);
 return qs.length?'<div class="eb-recall"><b>用题检验理解</b> '+qs.map(({i})=>'<a href="#exam/quiz/q'+i+'">第'+(i+1)+'题 · '+(examAnswers[i]?(examCorrect(examBook.quiz[i],i)?'已正确':'待重做'):'未答')+'</a>').join('')+'</div>':'';
}
function examPdfPage(x){
 const local=decodeURIComponent(location.pathname).endsWith('方程式工坊.html');
 return (local?'原始依据/2026赛事规则_答题版.pdf':'2026赛事规则_答题版.pdf')+'#page='+x.page;
}
function examLinksToPdf(c){return c.refs.map(x=>'<a href="'+examPdfPage(x)+'" target="_blank" rel="noopener">'+examEnc(x.id)+' · PDF '+x.page+'页 ↗</a>').join('　')}

function examRenderRaw(c){
 const items=(typeof examRawClauses!=='undefined'&&examRawClauses[c.id])||[];
 const head='<div class="eb-raw-head"><span>2026 赛事规则（答题版）原文摘录</span><span>'+examLinksToPdf(c)+'</span></div>';
 if(!items.length)return head+'暂无原文摘录，请点击上方 PDF 链接查看。';
 return head+items.map(it=>'<div class="eb-raw-clause"><div class="eb-raw-meta"><span class="eb-raw-id">'+examEnc(it.id)+'</span><a href="'+examPdfPage({page:it.page})+'" target="_blank" rel="noopener">PDF 第 '+it.page+' 页 ↗</a></div><div class="eb-raw-text">'+examHighlightRaw(it.text)+'</div></div>').join('');
}

for(const id of ['T2.1.1','T2.3.1','T2.6.1','T2.7.1','T3.1.1','T3.4.1','T3.6.1']){
 if(!examDesignPaths[id])examDesignPaths[id]=[id==='T3.4.1'?['定位尾管','量管底高度','核实车轮离地']:['最高车手就座','斜台升至60°','核实不侧翻'],[]];
 examDesignPaths[id][1].push(['vehicle-atlas.html','整车尺寸图谱']);
}
function examVehicleDiagramHtml(id){
 const figs=typeof examVehicleDiagrams!=='undefined'&&examVehicleDiagrams[id];
 if(!Array.isArray(figs))return '';
 return figs.map(([title,refs,caption,...drawing],i)=>{
  let svg=examDimensionSvg('ev'+id.replaceAll('.','-')+'-'+i,title,...drawing);
  if(id==='T3.4.1')svg=svg.replace('var(--ok-soft)','#ff8000').replaceAll('fill="var(--accent-text)"','fill="#c82822"');
  return '<figure class="eb-dim-figure eb-diagram"><div class="eb-dim-head"><b>'+title+'</b><button type="button" data-dim-zoom aria-label="放大查看'+title+'" aria-haspopup="dialog">放大</button></div><div class="eb-dim-scroll" tabindex="0" role="region" aria-label="'+title+'">'+svg+'</div><figcaption>'+examEnc(caption)+'<br>'+refs.map(p=>'<a href="'+examPdfPage({page:p})+'" target="_blank" rel="noopener">PDF '+p+' 页 ↗</a>').join('　')+' <button type="button" class="eb-fig-raw" data-eb-raw-jump="'+id+'">查看原文</button></figcaption></figure>';
 }).join('');
}
function examVehicleAtlas(g){
 if(g?.id!=='TL'||typeof examVehicleDiagrams==='undefined')return '';
 return '<details class="eb-atlas"><summary>整车尺寸图解索引 · 8 条 / 9 幅图（展开按条款直达）</summary><div class="eb-atlas-links">'+Object.entries(examVehicleDiagrams).map(([id,f])=>'<a href="#exam/TL/'+id+'">'+id+'　'+f[0][0].split(' · ')[0]+'</a>').join('')+'<a href="vehicle-atlas.html">交互图谱　17 图版正误双基准 →</a></div></details>';
}
const examMatIds=new Set('T1.3.1 T2.6.1 T2.7.1 T4.4.1 T4.5.1 T4.7.1 T4.22.1 T4.24.1 T4.31.1 T6.1.2 T6.7.1 T11.1.1 M1.1.1 M6.1.1 EV5.1.1'.split(' '));
const examProcIds=new Set('T1.1.1 T2.5.1 T4.1.1 T4.15.2 T8.1.1 T8.3.1 T12.6.1 T13.1.2 T14.1.2 T15.1.1 T15.5.1'.split(' '));
function examModuleOf(c){return examMatIds.has(c.id)?'mat':examProcIds.has(c.id)?'proc':'dim'}
let examModFilter='all';
function examVisualTag(c){
 const figs=examChassisDiagrams[c.id];
 if(c.id==='T5.1.1')return '动画 + 3 幅图解 · 交互图谱';
 if(Array.isArray(figs))return figs.length+' 幅图解 · 交互图谱';
 if(examChapterOf(c.id)?.id==='TS')return '交互图谱';
 if(examChapterOf(c.id)?.id==='TL'){const vf=typeof examVehicleDiagrams!=='undefined'&&examVehicleDiagrams[c.id];return Array.isArray(vf)?vf.length+' 幅图解 · 整车图谱':'整车图谱'}
 if(['T9.3.1','EV5.3.1','EV4.6.1','D6.4.1'].includes(c.id))return '配图解';
 return '';
}
function examCard(c,expandedId,chips) {
  const m=examModuleOf(c),chip=chips?'<span class="eb-mod-chip eb-mod-'+m+'">'+({dim:'尺寸',mat:'材料',proc:'流程'})[m]+'</span>':'';
  const vtag=examVisualTag(c),collapsible=Boolean(vtag),open=!collapsible||examMaskOn||expandedId===c.id;
  return '<section class="eb-lesson" data-eb-mod="'+m+'"'+(examModFilter==='all'||examModFilter===m?'':' hidden')+' id="eb-'+c.id+'"><div class="eb-lesson-top"><h2><span class="eb-clause-id">'+examEnc(c.id)+'</span>'+examEnc(c.title)+chip+(vtag?'<span class="eb-illustrated-badge">已用图解释 · '+examEnc(vtag)+'</span>':'')+'</h2>'+
   '<div class="eb-lesson-actions">'+(collapsible?'<button type="button" class="eb-card-toggle" data-eb-card-toggle="'+c.id+'" aria-expanded="'+open+'" aria-controls="eb-body-'+c.id+'">'+(open?'收起详解':'展开详解')+'</button>':'')+
   '<button type="button" data-eb-mark="'+c.id+'" aria-pressed="'+examDone.has(c.id)+'">'+(examDone.has(c.id)?'✓ 已掌握':'标记掌握')+'</button></div></div>'+
   '<div class="eb-lesson-body" id="eb-body-'+c.id+'"'+(open?'':' hidden')+'><p class="eb-key"><span class="eb-label">必背红线</span><br><b>'+examEnc(c.id==='T4.4.1'?'表2.1的几何下限与表2.4的测试样件规格是两件事。基准圆管材料要求含碳量≥0.1%的低碳钢或合金钢；外径<25.0 mm或壁厚<1.2 mm的钢管不计作结构件。下表分别说明规则下限、实际选管参考及SES参数。':c.key)+'</b></p>'+(examDiagram(c.id)||examVehicleDiagramHtml(c.id))+examTubeTable(c)+examScoringTable(c)+'<p class="eb-why"><span class="eb-label eb-label-why">工程逻辑</span><br>'+examEnc(c.why)+'</p><p class="eb-trap"><span class="eb-label eb-label-trap">高频易错</span><br>'+examEnc(c.trap)+'</p>'+(c.detail?'<p class="eb-apply"><span class="eb-label eb-label-apply">判断衔接</span><br>'+examEnc(c.detail)+'</p>':'')+'<div class="eb-raw-wrap"><div class="eb-raw-bar"><button type="button" class="eb-raw-toggle" data-eb-raw="'+c.id+'" aria-expanded="false" aria-controls="eb-raw-'+c.id+'">查看规则原文</button><span class="eb-raw-refs">'+examEnc(examRef(c))+'</span></div><div class="eb-raw-panel" id="eb-raw-'+c.id+'" hidden></div></div>'+examDecision(c)+examQuizBack(c)+'</div></section>';
}
function examMindmap(g){
  return '<section class="eb-map" aria-label="本章思维导图"><div class="eb-maphead"><small>本章路线 · 先读后答</small><h2>'+examEnc(g.title)+'</h2><p>顺着箭头回忆规则对象与判断次序，点节点直接读该知识点。</p></div><div class="eb-mapbranches">'+g.mindmap.map(([label,ids])=>'<div class="eb-branch"><h3>'+examEnc(label)+'</h3><div class="eb-nodes">'+ids.map((id,i)=>(i?'<span class="eb-arrow" aria-hidden="true">→</span>':'')+'<a href="#exam/'+g.id+'/'+id+'">'+examEnc(examById[id].title)+'</a>').join('')+'</div></div>').join('')+'</div></section>';
}
function examIndexEntry(x){
  return '<div><div class="eb-indexhead"><b>'+examEnc(x.title)+'</b><span>PDF '+x.page+' 页</span></div><p>'+x.cards.map(id=>'<a href="#exam/'+examChapterOf(id).id+'/'+id+'">'+examEnc(examById[id].title)+'</a>').join('<span class="eb-indexdot" aria-hidden="true">·</span>')+'</p></div>';
}
function examReadPercent(){return Math.round(examDone.size/examAll.length*100);}
function examNav(active){
 return '<aside class="eb-toc"><strong>目录 / 复习路线</strong><a href="#exam" '+(active==='home'?'aria-current="page"':'')+'>阅读说明与计划</a>'+examBook.chapters.map(g=>'<a href="#exam/'+g.id+'" data-cls-match="'+(rushClasses[examClassFilter]?.exclude?.includes(g.id)?'opt':'req')+'" '+(g.id===active?'aria-current="page"':'')+'><span>'+g.no+'　'+g.title+'</span><small>'+g.cards.filter(c=>examDone.has(c.id)).length+'/'+g.cards.length+'</small></a>').join('')+'<a href="#exam/quiz" '+(active==='quiz'?'aria-current="page"':'')+'>闭卷模拟 <small>'+examBook.quiz.length+'题</small></a><a href="#exam/rush" '+(active==='rush'?'aria-current="page"':'')+'>模拟抢车号 <small>竞速</small></a><a href="mech-rules.html"><span>机械全条款精学</span><small>757条</small></a><a href="#exam/index" '+(active==='index'?'aria-current="page"':'')+'>原规则目录速查</a></aside>';
}
function renderExam(num, anchor) {
 const g=examBook.chapters.find(x=>x.id===num);
 const current=g?g.id: ['quiz','index','search','rush'].includes(num)?num:'home';
 const saved=storeGet('exam48.last','A'),lastCard=storeGet('exam48.lastCard',''),resume=examById[lastCard]&&examChapterOf(lastCard).id===saved?'/'+lastCard:'';
 const common='<div class="eb-toolbar"><label class="eb-search">全书检索<input id="eb-search" type="search" placeholder="例如 75 mm、T4.4、雨胎" aria-label="复习内容搜索"><button type="button" data-eb-search>搜索</button></label><div class="eb-font"><button type="button" data-eb-font="-1" aria-label="缩小正文">A−</button><button type="button" data-eb-font="1" aria-label="放大正文">A+</button></div><div class="eb-cls-bar">'+['ALL',...Object.keys(rushClasses)].map(k=>'<button data-eb-cls="'+k+'" aria-pressed="'+(k===examClassFilter)+'">'+(k==='ALL'?'全部':k)+'</button>').join('')+'<button type="button" data-eb-mask aria-pressed="'+examMaskOn+'">遮罩背诵</button></div><details class="eb-mobile-toc"><summary>章节目录</summary>'+examNav(current)+'</details></div>';
 const downloads='<div class="eb-download"><a class="btn-pill solid" href="FSC2026_抢车号规则复习.epub" download="FSC2026_抢车号规则复习.epub">下载 EPUB 电子书</a><a class="btn-pill" href="FSC2026_抢车号规则复习.txt" download="FSC2026_抢车号规则复习.txt">纯文本 TXT</a></div>';
 let content='';
 if(g){
  const i=examBook.chapters.indexOf(g);
  if(anchor&&examById[anchor]||storeGet('exam48.last','')!==g.id)examModFilter='all';
  const n={all:g.cards.length,dim:0,mat:0,proc:0};
  for(const c of g.cards)n[examModuleOf(c)]++;
  const bar=n.dim&&n.mat?'<div class="eb-mod-bar" role="group" aria-label="按要求类型筛选">'+Object.entries({all:'全部',dim:'尺寸约束',mat:'材料要求',proc:'检验流程'}).map(([k,t])=>n[k]?'<button data-eb-mod-filter="'+k+'" aria-pressed="'+(examModFilter===k)+'">'+t+' ('+n[k]+')</button>':'').join('')+'</div>':'';
  const atlasLink={
   TS:'<a href="atlas.html">📐 尺寸约束图谱 · 35图 →</a>',
   TT:'<a href="tt-atlas.html">📐 制动/空套/紧固图谱 · 17图 →</a>',
   TL:'<a href="vehicle-atlas.html">📐 整车尺寸图谱 · 17图 →</a>'
  }[g.id]||'';
  const mechHref={TL:'mech-rules.html?chap=T2',TS:'mech-rules.html?chap=T4',TT:'mech-rules.html?chap=T7',M:'mech-rules.html?part=M',CV:'mech-rules.html?part=CV'}[g.id]||'mech-rules.html';
  const banner=['TS','TL','TT','M','CV'].includes(g.id)?'<div class="eb-mod-banner">'+atlasLink+
   (g.id==='CV'?'<a href="cv-anim.html">🎬 油车动力5幕影院 →</a>':'<a href="materials.html">🧪 材料与等效专馆 · 5模块 →</a>')+
   '<a href="'+mechHref+'">📘 机械全条款精学 (T/M/CV 100%) →</a></div>':'';
  const visCount=g.cards.filter(examVisualTag).length;
  content='<div class="eb-chapterhead"><small>CHAPTER '+g.no+' / '+g.scope+'</small><h1>'+examEnc(g.title)+'</h1><p>'+examEnc(g.desc)+'</p></div>'+'<div class="eb-logic"><b>'+examEnc(examChapterLogic[g.id][0])+'</b><p>'+examEnc(examChapterLogic[g.id][1])+'</p></div>'+banner+examMindmap(g)+examChassisAtlas(g).replace(/^.*?<\/h2>/,'<details class="eb-atlas"><summary>车架尺寸图解索引 · 19 条 / 26 幅图（展开按条款直达）</summary>').replace('</section>','</details>')+examVehicleAtlas(g)+examDataTable(g)+
   (visCount?'<div class="eb-collapse-bar"><span>本章 <b>'+visCount+'</b> 张卡片已用图解释，默认折叠 · 点击展开查看</span><div class="eb-collapse-btns"><button type="button" data-eb-expand-all="1">全部展开</button><button type="button" data-eb-expand-all="0">全部折叠</button></div></div>':'')+
   bar+g.cards.map(c=>examCard(c,anchor,['TS','TL','TT'].includes(g.id))).join('')+'<div class="eb-next">'+(i?'<a href="#exam/'+examBook.chapters[i-1].id+'">← 上一章</a>':'<a href="#exam">← 复习路线</a>')+'<a href="#exam/'+(examBook.chapters[i+1]?.id||'quiz')+'">下一章 '+(examBook.chapters[i+1]?.title||'闭卷模拟')+' →</a></div>';
 } else if(current==='quiz'){
  const subset=examBook.quiz.map((q,i)=>({q,i})).filter(({q,i})=>!examOnlyWrong || (Array.isArray(examAnswers[i])&&!examCorrect(q,i)));
  const answered=examBook.quiz.filter((q,i)=>Array.isArray(examAnswers[i])).length, right=examBook.quiz.filter(examCorrect).length;
  content='<div class="eb-chapterhead"><small>ACTIVE RECALL</small><h1>闭卷模拟</h1><p>自编题，非官方真题。先作答再检查，逐题回到原条款补漏。</p></div><div class="eb-score" aria-live="polite">已检查 '+answered+' / '+examBook.quiz.length+' · 正确 '+right+' <button data-eb-wrong aria-pressed="'+examOnlyWrong+'">'+(examOnlyWrong?'显示全部':'只看错题')+'</button><button data-eb-reset>清空本轮答题</button></div>'+ (subset.length?subset.map(({q,i})=>{
   const done=Array.isArray(examAnswers[i]);const right=done&&examCorrect(q,i);const draft=Object.hasOwn(examDrafts,i)?examDrafts[i]:examAnswers[i]||[];const pending=Object.hasOwn(examDrafts,i);const card=examById[q.card];
   return '<section class="eb-question" id="eb-q'+i+'"><h2>'+(i+1)+'. '+examEnc(q.question)+' <small>'+(q.correct.length>1?'多选':'单选')+'</small></h2><fieldset><legend class="eb-sr">选择答案</legend>'+q.options.map((o,j)=>'<label><input type="'+(q.correct.length>1?'checkbox':'radio')+'" name="eb-q'+i+'" value="'+j+'" '+(draft.includes(j)?'checked':'')+'>'+String.fromCharCode(65+j)+'. '+examEnc(o)+'</label>').join('')+'</fieldset><button type="button" data-eb-check="'+i+'">检查答案</button><span class="eb-pending" data-draft-status="'+i+'">'+(pending?'已修改，待检查':'')+'</span>'+(done?'<p class="'+(right?'eb-right':'eb-trap')+'"><b>'+(right?'正确':'需要回读')+'</b> · 答案 '+q.correct.map(j=>String.fromCharCode(65+j)).join('、')+'。'+examEnc(q.explain)+' <a href="#exam/'+examChapterOf(q.card).id+'/'+q.card+'">回读 '+examEnc(card.title)+'</a><br><small>'+examEnc(examRef(card))+'</small></p>'+examReviewRaw(q.card,'q'+i):'')+'</section>';
  }).join(''):'<p>当前没有已答错题。继续完成未检查的题目。</p>');
 } else if(current==='rush')content=renderExamRush();
 else if(current==='index'){
  content='<div class="eb-chapterhead"><small>RULE INDEX</small><h1>原规则目录速查</h1><p>全部75个原规则主题均有关联精读。链接用于定位，不意味着主题内每个细则已完全覆盖；答题版全文仍是最终检索依据。</p></div><div class="eb-mod-banner"><a href="mech-rules.html">📘 打开机械类全条款精学（T1–T15 / M1–M7 / CV1–CV6 · 757条全文） →</a></div><div class="eb-index">'+examBook.index.map(examIndexEntry).join('')+'</div>';
 } else if(current==='search'){
  content='<div class="eb-chapterhead"><small>SEARCH</small><h1>全书检索</h1><p id="eb-result-note">输入关键词，定位知识点和原文条款。</p></div><div id="eb-results"></div>';
 } else {
  content='<div class="eb-cover"><div><small>FORMULA LAB · 规则备考 2026</small><h1>抢车号<br>规则复习手册</h1><p>每章先用思维导图建立整体逻辑，再用本章数据速查表对照数值、适用边界和例外，最后做模拟题查漏。</p><div class="eb-cover-meta">'+examBook.chapters.length+' 章 · '+examAll.length+' 知识点 · '+examBook.quiz.length+' 原创模拟题 · '+examBook.index.length+' / 75 目录主题关联</div><a class="btn-pill solid" href="#exam/'+(examBook.chapters.some(x=>x.id===saved)?saved+resume:'A')+'">继续阅读 →</a> <a class="btn-pill" href="#exam/rush">进入模拟抢车号 →</a> <a class="btn-pill" href="mech-rules.html">机械全条款精学（757条） →</a></div><div class="eb-cover-mark" aria-hidden="true">规<br>则</div></div>'+downloads+'<p class="eb-note"><b>考核依据</b> '+examEnc(examBook.notice)+' <a href="'+examBook.official+'" target="_blank" rel="noopener noreferrer">2026官方公告</a>。<br>'+examEnc(examBook.source)+'</p><h2>六轮复习路线</h2><div class="eb-route">'+examBook.route.map(([t,d,m],i)=>'<div><span class="eb-num">0'+(i+1)+'</span><div><h3>'+examEnc(t)+'</h3><p>'+examEnc(d)+'</p></div><small>'+m+'</small></div>').join('')+'</div><h2>按车型阅读</h2><p>共同章：01–04、09、10；油车额外06；电车额外07；无人车额外07、08。05按车架方案选学。目录每一主题均能跳转到本书知识点；每个章末仍建议核对原规则例外、图表和未逐条展开的细节。</p><div class="eb-next"><a href="#exam/A">开始第一章 →</a><a href="#exam/quiz">直接闭卷模拟 →</a></div><p class="eb-note">微信读书导入：将EPUB保存到设备，在支持本地导入的微信读书版本中添加文件；TXT为兼容备用。如浏览器阻止保存，直接使用网站目录里的同名电子书即可。本站不需要登录，阅读和答题记录仅存当前浏览器。</p>';
 }
 return '<div class="wrap page-wrap eb-page"><a class="crumb" href="#home">← 返回工坊首页</a>'+common+'<div class="eb-progress"><div><strong>知识点掌握进度</strong>　<span id="eb-progress-label">'+examDone.size+'/'+examAll.length+' · '+examReadPercent()+'%</span></div><progress id="eb-progress" max="'+examAll.length+'" value="'+examDone.size+'"></progress></div><div class="eb-layout"><div class="eb-desktop-toc">'+examNav(current)+'</div><article class="eb-reader'+(examMaskOn?' eb-masked':'')+'" style="--eb-font:'+examTextSize+'px">'+(g&&examMaskOn?'<button class="eb-mask-reset">重新遮罩</button>':'')+content+'</article></div></div>';
}
let examReadObserver;function mountExam(num,anchor,jumpOnMount=true){
 const page=$('.eb-page');if(!page)return; examReadObserver?.disconnect();
 if(examBook.chapters.some(g=>g.id===num)){
  storeSet('exam48.last',num);if(anchor&&examById[anchor])storeSet('exam48.lastCard',anchor);
  if(typeof IntersectionObserver!=='undefined'){
   examReadObserver=new IntersectionObserver(entries=>{
    if(!page.isConnected)return;const vis=entries.filter(e=>e.isIntersecting).sort((a,b)=>Math.abs(a.boundingClientRect.top-innerHeight*.4)-Math.abs(b.boundingClientRect.top-innerHeight*.4));
    const id=vis[0]?.target.id.slice(3);if(id&&examById[id]&&storeGet('exam48.lastCard','')!==id)storeSet('exam48.lastCard',id);
   },{rootMargin:'-18% 0px -55% 0px'});page.querySelectorAll('.eb-lesson').forEach(el=>examReadObserver.observe(el));
  }
 }
 if(num==='quiz'&&/^q\d+$/.test(anchor||'')&&examOnlyWrong&&!document.getElementById('eb-'+anchor)){
  examOnlyWrong=false;$('main').innerHTML=renderExam(num,anchor);return mountExam(num,anchor,jumpOnMount);
 }
 function setCardOpen(id,open){
  const body=document.getElementById('eb-body-'+id),btn=page.querySelector('[data-eb-card-toggle="'+id+'"]');
  if(!body||!btn)return;
  body.hidden=!open;btn.setAttribute('aria-expanded',String(open));btn.textContent=open?'收起详解':'展开详解';
 }
 if(anchor&&examById[anchor])setCardOpen(anchor,true);
 const jump=anchor&&document.getElementById('eb-'+anchor);if(jump&&jumpOnMount)setTimeout(()=>jump.scrollIntoView({block:'start'}),50);

 function rerender(restore){
  const y=window.scrollY;
  $('main').innerHTML=renderExam(num,anchor);
  mountExam(num,anchor,false);
  if(restore)window.scrollTo(0,y);
 }
 if(num==='rush')mountExamRush(()=>rerender(false));
 if(examMaskOn)page.querySelectorAll('.fl-rule-value,.eb-key b').forEach(el=>{
  el.tabIndex=0;
  el.onclick=()=>el.classList.toggle('eb-revealed');
  el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};
 });
 function search(q) {
  q=q.trim();if(!q)return;
  if(num!=='search'){
   storeSet('exam48.query',q);location.hash='#exam/search';return;
  }
  const results=examAll.filter(c=>examMatch(c,q.toLowerCase())); const topics=examBook.index.filter(x=>examNorm(x.title+' '+x.code).includes(examNorm(q)));
  $('#eb-result-note').textContent='关键词“'+q+'” · '+results.length+'个知识点 · '+topics.length+'个目录主题';
  $('#eb-results').innerHTML=results.map(c=>{
   const snip=examRawSnippet(c,q);
   return '<div class="eb-searchresult"><a href="#exam/'+examChapterOf(c.id).id+'/'+c.id+'">'+examEnc(c.title)+' →</a><p>'+examEnc(c.key)+'</p><small>'+examEnc(examRef(c))+'</small>'+
    (snip?'<div class="eb-search-raw"><b>命中原文 · '+examEnc(snip.id)+'（PDF '+snip.page+'页）</b>：'+examSnippetHtml(snip)+'</div>':'')+'</div>';
  }).join('')+(topics.length?'<h2>相关原目录主题</h2><div class="eb-index">'+topics.map(examIndexEntry).join('')+'</div>':'')||'<p>未搜到已精读知识点，可查看<a href="#exam/index">原规则目录</a>。</p>';
  storeSet('exam48.query',q);
 }
 if(num==='search'){const query=storeGet('exam48.query','');$('#eb-search').value=query;search(query);}
 page.addEventListener('keydown',e=>{if(e.target.id==='eb-search'&&e.key==='Enter'){e.preventDefault();search(e.target.value);}});
 page.addEventListener('change',e=>{
  const el=e.target;if(!el.matches('input[name^="eb-q"]'))return;const i=Number(el.name.slice(4));if(!examBook.quiz[i])return;
  examDrafts[i]=[...page.querySelectorAll('input[name="eb-q'+i+'"]:checked')].map(x=>Number(x.value)).sort((a,b)=>a-b);storeSet('exam48.drafts',examDrafts);
  const pending=page.querySelector('[data-draft-status="'+i+'"]');if(pending)pending.textContent='已修改，待检查';
 });
 page.addEventListener('click',e=>{
  function filter(k){
   examModFilter=k;
   page.querySelectorAll('[data-eb-mod-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.ebModFilter===k));
   page.querySelectorAll('[data-eb-mod]').forEach(s=>s.hidden=k!=='all'&&s.dataset.ebMod!==k);
  }
  const a=e.target.closest('a[href^="#exam/"]');
  if(a){const parts=a.getAttribute('href').split('/');const id=parts[2],el=document.getElementById('eb-'+id);
   if(parts[1]===num&&examById[id]&&el&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
    e.preventDefault();filter('all');setCardOpen(id,true);storeSet('exam48.lastCard',id);
    if(location.hash!==a.hash)history.pushState(null,'',a.hash);
    el.scrollIntoView({behavior:'smooth',block:'start'});
   }}
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ebModFilter)return filter(b.dataset.ebModFilter);
  if(b.dataset.ebCardToggle){
   const id=b.dataset.ebCardToggle,body=document.getElementById('eb-body-'+id);
   if(body)setCardOpen(id,body.hidden);
   return;
  }
  if(b.dataset.ebExpandAll!==undefined){
   const open=b.dataset.ebExpandAll==='1';
   page.querySelectorAll('.eb-lesson:not([hidden]) [data-eb-card-toggle]').forEach(btn=>setCardOpen(btn.dataset.ebCardToggle,open));
   return;
  }
  if(b.dataset.ebRaw||b.dataset.ebQraw){
   const id=b.dataset.ebRaw||b.dataset.ebQraw,panel=document.getElementById(b.getAttribute('aria-controls'));
   if(!panel)return;
   const open=panel.hidden;
   panel.hidden=!open;
   b.setAttribute('aria-expanded',String(open));
   b.textContent=open?'收起规则原文':'查看规则原文';
   if(open&&!panel.dataset.loaded){
    panel.innerHTML=examRenderRaw(examById[id]);
    panel.dataset.loaded='1';
   }
   return;
  }
  if(b.dataset.ebRawJump){
   const btn=page.querySelector('[data-eb-raw="'+b.dataset.ebRawJump+'"]');
   if(btn){
    if(btn.getAttribute('aria-expanded')!=='true')btn.click();
    btn.closest('.eb-raw-wrap').scrollIntoView({behavior:'smooth',block:'nearest'});
   }
   return;
  }
  if(b.hasAttribute('data-dim-zoom'))return examDimensionZoom(b);
  if(b.dataset.ebCls){
   examClassFilter=b.dataset.ebCls;storeSet('exam52.cls',examClassFilter);
   if(rushState.phase==='lobby')rushState.boardCls=rushState.cls=rushClass();
   return rerender(true);
  }
  if(b.hasAttribute('data-eb-mask')){examMaskOn=!examMaskOn;return rerender(true)}
  if(b.matches('.eb-mask-reset'))$$('.eb-revealed').forEach(x=>x.classList.remove('eb-revealed'));
  if(b.hasAttribute('data-eb-search')){search($('#eb-search').value);return;}
  if(b.dataset.ebMark){
   const id=b.dataset.ebMark;if(examDone.has(id))examDone.delete(id);else examDone.add(id);
   storeSet('exam48.done',[...examDone]);b.setAttribute('aria-pressed',examDone.has(id));b.textContent=examDone.has(id)?'✓ 已掌握':'标记掌握';
   $('#eb-progress').value=examDone.size;$('#eb-progress-label').textContent=examDone.size+'/'+examAll.length+' · '+examReadPercent()+'%';
   const g=examChapterOf(id);
   page.querySelectorAll('.eb-toc a[href="#exam/'+g.id+'"] small').forEach(el=>el.textContent=g.cards.filter(c=>examDone.has(c.id)).length+'/'+g.cards.length);
  }
  if(b.dataset.ebFont){examTextSize=Math.min(24,Math.max(15,examTextSize+Number(b.dataset.ebFont)));storeSet('exam48.font',examTextSize);$('.eb-reader').style.setProperty('--eb-font',examTextSize+'px');}
  if(b.dataset.ebCheck!==undefined){
   const i=Number(b.dataset.ebCheck);const selected=[...page.querySelectorAll('input[name="eb-q'+i+'"]:checked')].map(x=>Number(x.value)).sort((a,b)=>a-b);
   if(!selected.length){toast('请先选择答案');return;}
   examAnswers[i]=selected;delete examDrafts[i];storeSet('exam48.answers',examAnswers);storeSet('exam48.drafts',examDrafts);rerender(true);
  }
  if(b.hasAttribute('data-eb-wrong')){examOnlyWrong=!examOnlyWrong;rerender(true);}
  if(b.hasAttribute('data-eb-reset')){
   if(b.dataset.confirm!=='yes'){b.dataset.confirm='yes';b.textContent='确认清空本轮？';return;}
   examAnswers={};examDrafts={};storeSet('exam48.drafts',examDrafts);storeSet('exam48.answers',examAnswers);examOnlyWrong=false;rerender(false);
  }
 });
}
