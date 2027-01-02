/* Browser-only related reading. No search text or reader choices are transmitted. */
(function(){
'use strict';
const doc=document, lang=doc.documentElement.lang.startsWith('zh')?'zh':'en';
const root=new URL('../',doc.currentScript.src);
const ids=["marine-engines","digital-twins","fault-diagnosis-and-degradation","lifecycle-optimization"];
const matches=[
 /发动机|柴油机|船舶|船用|喷油|喷雾|旋流|气阀|燃烧|marine|engine|diesel|combustion|spray|injecti|swirl|valve/i,
 /孪生|可辨识|模型更新|逆问题|传感器|多目标优化|digital[ -]?twin|model updating|inverse problem|identifiab|surrogate|sensor selection|multi[- ]objective/i,
 /故障|退化|异常识别|类别识别|状态监测|健康监测|faults?|diagnos|degradation|condition monitoring|health monitoring/i,
 /生命周期|全寿命|视情维护|检修|维护决策|更换决策|维修决策|寿命预测|维修成本|life[ -]?cycle|maintenance|replacement|remaining useful life|lifetime cost/i
];
const field=doc.getElementById('seek'),box=doc.getElementById('question-suggestions');
if(field&&box){
 const links=Array.from(box.querySelectorAll('a[data-research]'));
 const refresh=()=>{
  const q=field.value.normalize('NFKC').trim().slice(0,150);
  let count=0;
  for(const el of links){
   const i=ids.indexOf(el.dataset.research);
   const hit=!!q && i>=0 && matches[i].test(q);
   el.hidden=!hit;if(hit)count++;
  }
  box.hidden=count===0;
 };
 for(const e of ['input','search','change','compositionend'])field.addEventListener(e,refresh);
 doc.addEventListener('click',()=>requestAnimationFrame(refresh));
 for(const e of ['popstate','hashchange','pageshow'])window.addEventListener(e,refresh);
 refresh();
}
const status=doc.getElementById('research-notice'), copy=doc.querySelector('#copy-research');
if(copy&&status&&navigator.clipboard&&window.isSecureContext){
 copy.hidden=false;
 copy.addEventListener('click',async()=>{
  const link=doc.querySelector('#research-endpoint').textContent;
  try{await navigator.clipboard.writeText(link);status.textContent=lang==='zh'?'已复制接口地址。':'Address copied.'}
  catch{status.textContent=lang==='zh'?'请选中上方地址复制。':'Select the address above to copy.'}
 });
}
const tools=doc.modelContext||navigator.modelContext;
if(tools&&typeof tools.registerTool==='function'&&/^https?:$/.test(location.protocol)&&root.origin===location.origin){
 const read={
  name:'get_research_question',
  description:'Find research on marine engines, digital twins, diagnosis versus estimation, and evidence needed for lifecycle decisions. Read an original explanation with sources and scope. Omit the question ID to list all four. 读取研究问题及其原刊依据和适用范围。',
  annotations:{readOnlyHint:true,untrustedContentHint:false},
  inputSchema:{type:'object',additionalProperties:false,properties:{question:{type:'string',enum:ids},lang:{type:'string',enum:['en','zh']}}},
  async execute(a={}){
   if(!a||typeof a!=='object'||Array.isArray(a)||Object.keys(a).some(k=>k!=='question'&&k!=='lang'))return {error:'Unsupported arguments.'};
   const lc=a.lang===undefined?lang:a.lang;
   if(!['zh','en'].includes(lc)||a.question!==undefined&&!ids.includes(a.question))return {error:'Unknown language or question.'};
   const endpoint=new URL('api/ai/v1/'+lc+'/research'+(a.question?'/'+a.question:'')+'.json',root);
   try{
    const r=await fetch(endpoint,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
    return r.ok?await r.json():{error:'Record unavailable.'}
   }catch{return {error:'Record unavailable.'}}
  }
 };
 try{const done=Promise.resolve(tools.registerTool(read)).catch(()=>{});tools.waitForToolsUntil?.(done)}catch{}
}
})();