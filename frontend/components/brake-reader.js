// Optional local companion. No frame data in the deployable build.
function brakeEvidence(index){
  const item=localBrake[index];
  const cards=item.frames.map(({t,caption})=>{
    const url='frames/f'+String(t).padStart(3,'0')+'.png';
    return `<figure style="margin:8px 0"><a href="${url}" target="_blank"><img style="width:100%" loading="lazy" src="${url}" alt="${caption}"></a><figcaption>${t} s · ${caption}</figcaption></figure>`;
  }).join('');
  return `<details><summary>核对原始抽帧与机器转录 · ${item.first}–${item.last}</summary>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:12px">${cards}</div>
  <small>机器转录原样保留，含识别错误。请以上方复核说明为准。点击抽帧查看原图。</small>
  ${item.cues.map(([a,b,t],j)=>`<div>${item.first+j} · ${clockStudy(a)}–${clockStudy(b)}　${escapeText(t)}
  <small>${item.cueChecks[j][1].length?' · 同段帧 '+item.cueChecks[j][1].join('、')+' s':' · 本句无同步帧'}</small>
  ${item.cueChecks[j][0]?`<p class="kcase">复核　${item.cueChecks[j][0]}</p>`:''}</div>`).join('')}</details>`;
}
