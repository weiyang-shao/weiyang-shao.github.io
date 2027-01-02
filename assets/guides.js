/* A read-only method lookup. No network call until a client requests a guide. */
(function () {
 'use strict';
 const root = new URL('../',document.currentScript.src);
 const current = document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
 const copy=document.getElementById('method-copy');
 const status=document.getElementById('method-feedback');
 if (copy && status && navigator.clipboard && window.isSecureContext) {
   copy.hidden=false;
   copy.addEventListener('click', async function(){
     const address=document.getElementById('method-endpoint').textContent;
     try {
       await navigator.clipboard.writeText(address);
       status.textContent=current==='zh'?'已复制 JSON 地址。':'JSON address copied.';
     } catch {
       status.textContent=current==='zh'?'请选中上方地址并复制。':'Select the address above and copy it.';
     }
   });
 }
 const context=document.modelContext||navigator.modelContext;
 if(!context || typeof context.registerTool!=='function' || root.origin!==location.origin || !/^https?:$/.test(location.protocol))return;
 const ids=["parameter-identifiability","sensor-sensitivity","model-updating","event-time-validation"];

/* Method lookup runs locally. Only a fixed guide URL can reach the server. */
const names=[{"id":"parameter-identifiability","terms":["parameter identifiability","equifinality","multi-source degradation","degradation decoupling","identifiability of parameters","inverse problem","coupled degradation","参数可辨识性","参数可识别性","多解性","多解现象","多组参数","多源退化","退化解耦","逆问题","异参同效","physics-informed digital twin","物理信息数字孪生","multi-source degradation decoupling","多源退化解耦","decoupling multiple degradation sources"]},{"id":"sensor-sensitivity","terms":["sensor selection","sensor removal","sensor ablation","sensor sensitivity","sensitivity to sensor loss","missing sensor","measurement sensitivity","sensor importance","sensor loss","removing a sensor","brake power","sensor availability","sensor omission","传感器选择","测点选择","传感器消融","信号剔除","单信号剔除","移除传感器","去掉传感器","传感器缺失","制动功率","传感器敏感性","测量敏感性","传感器重要性","sensor ablation test","单信号剔除试验"]},{"id":"model-updating","terms":["multi-objective optimization","multiobjective optimization","multi objective","NSGA-III","NSGA 3","model updating","inverse parameter estimation","parameter recovery","multi-objective parameter estimation","output fit","surrogate assisted optimization","多目标优化","多目标寻优","多目标参数估计","模型更新","参数反演","输出拟合","代理模型优化","多目标辨识","多目标反演","参数恢复","model-in-the-loop simulation","模型在环仿真"]},{"id":"event-time-validation","terms":["event time","event timing","wall impingement","spray impingement","spray impact","wall impact","喷雾碰壁","碰壁时刻","事件时刻","模型验证","fuel spray trajectory","燃油喷雾轨迹","spray impingement timing","喷雾碰壁时刻","in-cylinder swirl","缸内旋流","quasi-dimensional spray modeling","准维喷雾建模","combustion model validation","燃烧模型验证"]}];
const fold=v=>v.normalize('NFKC').toLowerCase()
 .replace(/\bnsga[\s‐‑–—-]*(iii|3)\b/g,'nsga3').replace(/optimisation/g,'optimization')
 .replace(/[^a-z0-9\u3400-\u9fff]+/gu,' ')
 .replace(/\b(twin|sensor|problem|condition|parameter|guide|method|signal)s\b/g,'$1').trim();
function resolveTopic(q){
 const s=' '+fold(q)+' ';
 const hits=names.map(a=>{
  const match=a.terms.map(fold).filter(t=>t&&(/[\u3400-\u9fff]/.test(t)?s.includes(t):s.includes(' '+t+' ')));
  const general=['model updating','inverse problem','inverse parameter estimation','parameter recovery','output fit','模型更新','逆问题','参数反演','参数恢复','输出拟合'];
  return {id:a.id,score:Math.max(0,...match.map(w=>w.length+(general.includes(w)?0:40)))};
 }).filter(a=>a.score>0).sort((a,b)=>b.score-a.score);
 if(hits.length===0)return {error:'No matching guide.'};
 if(hits.length>1 && hits[0].score===hits[1].score)return {error:'Multiple guides match. Choose a guide ID.',guide_ids:hits.map(a=>a.id)};
 return {id:hits[0].id};
}

 const languages=['en','zh'];
 const tool={
   name:'get_method_guide',
   description:'Read a method question, answer, evidence, measurement units, limitations and source DOIs. Use a guide ID or one English or Chinese method term, such as sensor selection. Omit both to read all guides. 可用中英文方法术语或专题编号查找研究结果、适用范围与原刊 DOI。',
   annotations:{readOnlyHint:true,untrustedContentHint:false},
   inputSchema:{type:'object',additionalProperties:false,properties:{query:{type:'string',minLength:1,maxLength:200,description:'A method term in Chinese or English. Use query or guide, not both.'},guide:{type:'string',enum:ids},lang:{type:'string',enum:languages}}},
   async execute(args={}){
     if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>k!=='guide'&&k!=='lang'&&k!=='query'))return {error:'Invalid arguments.'};
     if(args.query!==undefined){
      if(args.guide!==undefined||typeof args.query!=='string'||!args.query.trim()||args.query.length>200)return {error:'Invalid query.'};
      const match=resolveTopic(args.query);if(match.error)return match;
      args={lang:args.lang,guide:match.id};
     }
     const lang=args.lang===undefined?current:args.lang;
     if(!languages.includes(lang)||(args.guide!==undefined&&!ids.includes(args.guide)))return {error:'Unknown method or language.'};
     const target='api/ai/v1/'+lang+'/guides'+(args.guide?'/'+args.guide:'')+'.json';
     try {
       const r=await fetch(new URL(target,root),{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'});
       if(!r.ok)return {error:'Guide unavailable.'};
       return await r.json();
     } catch {return {error:'Guide unavailable.'}}
   }
 };
 try{
   const registration=Promise.resolve(context.registerTool(tool)).catch(()=>{});
   context.waitForToolsUntil?.(registration);
 } catch { /* Direct JSON links remain available. */ }
})();