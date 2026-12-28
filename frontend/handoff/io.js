function stage(data,message){
 pending=data;
 $('#notice').textContent=message;
 $('#apply').hidden=$('#cancel').hidden=!data;
}
function latestDraft(){
 const data=readRelay();
 for(const key of Object.keys(data).reverse()){
  if(key!=='layout'&&key!=='wheel')continue;
  try{
   const result=decode(JSON.stringify(data[key]));
   if(result.name===key)return [result];
  }catch{}
 }
 return [];
}
watchRelay($('#syncRelay'),latestDraft,([result])=>{
 if($('#load').disabled)return;
 const target=result.name==='layout'?'总布置参数及当前选杆':'车轮参数';
 stage(result,'本机草稿已校验。确认将替换'+target+'，如要保留请先导出。');
});
$('#load').onclick=()=>$('#upload').click();
$('#cancel').onclick=()=>stage(null,'已取消，原记录不变。');
$('#upload').onchange=async({target:e})=>{
 const file=e.files[0];e.value='';
 if(!file)return;
 stage(null,'正在检查…');$('#load').disabled=true;
 try{
  check(file.size>0&&file.size<=262144&&/\.json$/i.test(file.name));
  const result=decode(await file.text());
  const target={all:'全部进度和本页实测记录',layout:'总布置参数及当前选杆',wheel:'车轮参数'}[result.name];
  stage(result,'检查完成。确认将替换'+target+'，如要保留请先导出。');
 }catch{stage(null,'拒绝载入。请检查版本、JSON 字段、数值范围及计算结果，文件上限 256 KiB。原记录不变。')}
 finally{$('#load').disabled=false}
};
$('#apply').onclick=()=>{
 if(!pending||invalid)return;
 const {name,d}=pending;
 if(name==='all'){
  state.layout=d.layout;state.wheel=d.wheel;state.records=d.records;selected=d.selected;
 }else{
  state[name]=d;if(name==='layout')selected=d.id-1;
 }
 $('#filter').value='all';stage(null,'已载入。请核对交接条件。');show(0);
};
function download(type){
 if(invalid)return;
 const json=type==='json';
 const report={schema,selected,...state};
 if(json)saveRelay('all',report);
 const data=json?JSON.stringify(report,null,2):csv();
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([data],{type:json?'application/json':'text/csv;charset=utf-8'}));
 a.download='车架制造与验收-资料索引.'+type;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
$('#save').onclick=()=>download('json');
$('#csv').onclick=()=>download('csv');
function openStep(){
 const k=location.hash.slice(1);
 show(/^[0-5]$/.test(k)?Number(k):0);
}
openStep();

