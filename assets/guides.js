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
 const languages=['en','zh'];
 const tool={
   name:'get_method_guide',
   description:'Read a method question, answer, evidence, measurement units, limitations and source DOIs. Omit the guide ID to read all four guides. 读取方法专题、证据、单位、适用范围及原刊 DOI。',
   annotations:{readOnlyHint:true,untrustedContentHint:false},
   inputSchema:{type:'object',additionalProperties:false,properties:{guide:{type:'string',enum:ids},lang:{type:'string',enum:languages}}},
   async execute(args={}){
     if(!args||typeof args!=='object'||Array.isArray(args)||Object.keys(args).some(k=>k!=='guide'&&k!=='lang'))return {error:'Invalid arguments.'};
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