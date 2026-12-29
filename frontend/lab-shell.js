;window.FormulaLabShell={mount(c){
 const {steps,presets,relayKey:key}=c
 const root=document.querySelector('#lab')||document.querySelector('main')||document.body
 function add(parent,tag,text='',id=''){
  const e=document.createElement(tag)
  e.textContent=text
  if(id)e.id=id
  parent.append(e)
  return e
 }
 const box=add(root,'section')
 box.style.cssText='overflow-wrap:anywhere;min-width:0'
 add(box,'style','#labShell :is(input,select,svg,button){max-width:100%;box-sizing:border-box}#labShell svg{height:auto}#labShell label{display:block}#labShell article{padding:.6em;border:1px solid;border-radius:6px}')
 add(box,'style','body.dark #labShell{--blue:#94caff;--bad:#ff9999;--ok:#80dfad}')
 box.id='labShell'
 add(box,'h1',c.title)
 if(!document.getElementById('theme')){
  const theme=add(box,'select','','theme')
  theme.ariaLabel='主题'
  ;['','blue','dark','dark blue'].forEach((v,i)=>theme.add(new Option(['明朱','明靛','暗朱','暗靛'][i],v)))
 }
 initLabTheme()
 const packs=add(box,'div','','presets'),kpis=add(box,'div','','kpis')
 kpis.style.cssText='display:flex;gap:.5em;flex-wrap:wrap'
 const tabs=add(box,'div','','steps')
 tabs.role='tablist'
 const status=add(box,'p','','status'),diagram=add(box,'div','','diagram')
 const fields=add(box,'aside'),cards=add(box,'div'),form=add(box,'div')
 let presetId,p,s,i,r
 function reset(id){
  presetId=id
  p=presets[id]
  s={...p.defaults}
  for(const b of packs.children)b.setAttribute('aria-pressed',b.dataset.preset===id)
  for(const e of form.querySelectorAll('input'))e.value=''
  show(0)
 }
 for(const [id,v] of Object.entries(presets)){
  const b=add(packs,'button',v.name)
  add(b,'span',v.sub)
  b.dataset.preset=id
  b.onclick=()=>reset(id)
 }
 add(box,'button','重置默认值','reset').onclick=()=>reset(presetId)
 steps.forEach((name,j)=>{
  const b=add(tabs,'button',name)
  b.role='tab'
  b.dataset.step=j
  b.onclick=()=>show(j)
  b.onkeydown=e=>{
   const n=steps.length,k={ArrowLeft:(j+n-1)%n,ArrowRight:(j+1)%n,Home:0,End:n-1}[e.key]
   if(Number.isInteger(k)){e.preventDefault();show(k);tabs.children[k].focus()}
  }
 })
 function show(j){
  i=j
  for(const b of tabs.children){
   b.tabIndex=+b.dataset.step===i?0:-1
   b.setAttribute('aria-selected',!b.tabIndex)
  }
  form.hidden=i!==steps.length-1
  fields.replaceChildren()
  for(const f of c.controls[i]||[]){
   const [k,lbl,lo,hi,inc]=Array.isArray(f)?f:[]
   const {id=f.key??k,label=lbl,type='range',options,min=lo,max=hi,step=inc}=f
   const l=add(fields,'label',label),o=add(l,'output')
   const x=add(l,type==='select'?'select':'input','',id)
   if(options)for(const v of options)x.add(new Option(v.label??v,v.value??v))
   else Object.assign(x,{type,min:min??'',max:max??'',step:step??1})
   x.value=o.value=s[id]
   x.oninput=()=>{
    if(!x.value||!x.validity.valid)return
    s[id]=typeof p.defaults[id]==='number'?+x.value:x.value
    o.value=x.value
    update()
   }
   x.onchange=()=>x.value=s[id]
  }
  update()
 }
 const people={}
 for(const [id,label] of Object.entries({owner:'负责人',reviewer:'复核人'})){
  for(const [suffix,name] of Object.entries({'':'姓名',Role:'角色',Note:'备注'})){
   const k=id+suffix
   people[k]=add(add(form,'label',label+name),'input','',k)
   people[k].oninput=validate
  }
 }
 const buttons=['sign','json','csv'].map((fmt,j)=>{
  const b=add(form,'button',['签核','JSON','CSV'][j],fmt)
  b.onclick=()=>save(fmt)
  return b
 })
 const msg=add(form,'p','','receipt')
 msg.role='status'
 function validate(){
  const {owner,reviewer}=people
  const ok=r.stages.every(Boolean)&&owner.value.trim()!==reviewer.value.trim()&&
   Object.entries(people).every(([k,x])=>k.endsWith('Note')||x.value.trim())
  for(const b of buttons)b.disabled=!ok
  msg.textContent=''
 }
 function update(){
  r=c.evaluate(s,p)
  diagram.innerHTML=c.renderStageSvg(i,r,s,p)
  status.textContent=(r.stages[i]?'通过 · ':'红线 · ')+steps[i]
  kpis.replaceChildren()
  for(const [k,v] of Object.entries(r.kpis))
   add(kpis,'article',(v.label??k)+' '+(v.value??v)+(v.unit??''))
  cards.replaceChildren()
  const at=v=>Array.isArray(v)?v[i]:v
  const a=at(r.explain)
  if(!form.hidden){
   const summary=add(cards,'div',r.summary,'summary')
   steps.forEach((name,j)=>add(summary,'div',name+' · '+(r.stages[j]?'通过':'未通过')))
  }
  ;[at(r.redline??a?.red),at(a?.logic??a?.blue??a),at(a?.plain??a?.green??r.summary)].forEach((v,j)=>{
   const card=add(cards,'article')
   add(card,'strong',['规则红线','工程逻辑','大白话'][j]).style.color=['var(--bad,#bf382e)','var(--blue,#2365ad)','var(--ok,#237049)'][j]
   add(card,'p',v)
  })
  validate()
 }
 function save(fmt){
  const report={presetId,...s,...r}
  for(const [k,x] of Object.entries(people))report[k]=x.value.trim()
  saveRelay(key,report)
  msg.textContent=JSON.stringify(readRelay()[key])===JSON.stringify(report)?'已签核 · '+report.owner:'保存失败'
  if(fmt==='sign')return
  function cell(v){
   let t=typeof v==='object'?JSON.stringify(v):String(v)
   if(typeof v==='string'&&/^\s*[=+@-]/.test(t))t="'"+t
   return '"'+t.replaceAll('"','""')+'"'
  }
  const data=fmt==='json'?JSON.stringify(report,null,2):
   [Object.keys(report),Object.values(report)].map(row=>row.map(cell).join(',')).join('\r\n')
  const link=document.createElement('a')
  link.href=URL.createObjectURL(new Blob(['\ufeff',data]))
  link.download=c.exportPrefix+'.'+fmt
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),1000)
 }
 reset(Object.keys(presets)[0])
}}
