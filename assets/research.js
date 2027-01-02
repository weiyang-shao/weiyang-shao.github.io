/* Browser-only related reading. No search text or reader choices are transmitted. */
(function(){
'use strict';
const doc=document, lang=doc.documentElement.lang.startsWith('zh')?'zh':'en';
const root=new URL('../',doc.currentScript.src);
const ids=["marine-engines","digital-twins","fault-diagnosis-and-degradation","lifecycle-optimization"];
const matches=[
 /发动机|柴油机|准维|油束|quasi.dimensional|船舶|船用|喷油|喷雾|旋流|气阀|燃烧|marine|engine|diesel|combustion|spray|injecti|swirl|valve/i,
 /孪生|可辨识|多解|equifinality|sensor ablation|模型更新|逆问题|传感器|多目标优化|digital[ -]?twin|model updating|inverse problem|identifiab|surrogate|sensor selection|multi[- ]objective/i,
 /故障|退化|异常识别|类别识别|状态监测|健康监测|faults?|diagnos|degradation|condition monitoring|health monitoring/i,
 /生命周期|全寿命|视情维护|预测性维护|预测与健康管理|PHM|prognostics|检修|维护决策|更换决策|维修决策|寿命预测|维修成本|life[ -]?cycle|maintenance|replacement|remaining useful life|lifetime cost/i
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
 // Static GET with bilingual local filtering. Never place a reader query in the URL.
 const normalTerm=s=>String(s).normalize('NFKC').toLowerCase().replace(/optimisation/g,'optimization').replace(/modelling/g,'modeling').replace(/\bnsga[\s‐‑–—-]*(iii|3)\b/g,'nsga3').replace(/[^a-z0-9\u3400-\u9fff]/g,'').trim();
 const keywordTool={
  name:'get_research_keywords',
  description:'Look up a research term in English or Chinese. Return the study and evidence for a method, or a separate comparison or potential application. Omit query for the index. 按中英文关键词查论文及证据，区分论文方法、概念对照和下游应用。',
  annotations:{readOnlyHint:true,untrustedContentHint:false},
  inputSchema:{type:'object',additionalProperties:false,properties:{query:{type:'string',minLength:1,maxLength:180},lang:{type:'string',enum:['en','zh']}}},
  async execute(a={}){
   if(!a || typeof a!=='object'||Array.isArray(a)||Object.keys(a).some(k=>k!=='query'&&k!=='lang'))return {error:'Unsupported arguments.'};
   const lc=a.lang===undefined?lang:a.lang;
   if(!['en','zh'].includes(lc)||a.query!==undefined&&(typeof a.query!=='string'||a.query.length>180||!normalTerm(a.query)))return {error:'Invalid language or query.'};
   try{
    const r=await fetch(new URL('api/ai/v1/'+lc+'/keywords.json',root),{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
    if(!r.ok)return {error:'Index unavailable.'};
    const all=await r.json();if(a.query===undefined)return all;
    const q=normalTerm(a.query),weight=t=>[t.term,t.translation,...t.aliases].map(normalTerm).reduce((score,w)=>Math.max(score,q===w?1000:q.includes(w)?w.length:0),0);
    const terms=all.terms.filter(t=>weight(t)>0).sort((a,b)=>weight(b)-weight(a));
    const best=terms.length?weight(terms[0]):0;
    const matched=terms.filter(t=>weight(t)===best);
    return {language:lc,count:matched.length,terms:matched,scope:all.scope};
   }catch{return {error:'Unable to read keyword index.'}}
  }
 };
 const registration=Promise.resolve(tools.registerTool(keywordTool)).catch(()=>{});
 tools.waitForToolsUntil?.(registration);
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