/* Read-only publication resources. No free-text query, credential, or user input becomes a network URL. */
(function(){
 'use strict';
 const keys={"lang":["zh","en"],"id":["adaptive-twin","stride","swirl","dual-injection"],"finding":["adaptive-twin-1","adaptive-twin-2","stride-1","stride-2","stride-3","swirl-1","swirl-2","dual-injection-1","dual-injection-2"],"topic":["digital-twin","physics","condition","optimization","combustion","surrogate","inverse","calibration","learning","realtime","hil","spray","fuels","sensitivity"],"channel":["github-pages","zenodo","orcid","google-scholar","canyam","scholarmate"]};
 const types={
   get_profile:['profile','Author profile, research interests and public profile links. 作者简介与学术档案。'],
   get_evidence:['evidence','Read one finding with its experimental scope, source location and original article. 获取结论、验证范围和出处。','finding'],
   get_citation:['citations','Get CSL-JSON, BibTeX and RIS for a verified paper. Unverified entries return no citation. 获取已核实原刊引文。','id'],
   get_topic:['topics','List papers in a research topic. 按研究主题查找论文。','topic'],
   get_sources:['sources','Read journal, bibliographic and related-resource links with their roles. 区分原刊、录用稿和简报。','id'],
   get_channel:['channels','Find public records for one platform in the site directory. 查询本站整理的平台公开链接。','channel'],
   get_brief:['briefs','Read the question, short answer and limitations of a paper. 获取研究问题、简述与适用范围。','id']
 };
 function definitions(){
  return Object.entries(types).map(([name,[route,description,key]])=>{
   const properties={lang:{type:'string',enum:keys.lang,description:'English en, 中文 zh'}};
   if(key)properties[key]={type:'string',enum:keys[key]};
   return {name,description,inputSchema:{type:'object',properties,required:key?[key]:[],additionalProperties:false}};
  });
 }
 function resolve(name,args,defaultLang){
  if(!Object.hasOwn(types,name)||!args||typeof args!=='object'||Array.isArray(args))return null;
  const [route,,key]=types[name],lang=args.lang===undefined?defaultLang:args.lang;
  if(!keys.lang.includes(lang)||Object.keys(args).some(v=>v!=='lang'&&v!==key))return null;
  if(key&&!keys[key].includes(args[key]))return null;
  return 'api/ai/v1/'+lang+'/'+route+(key?'/'+args[key]:'')+'.json';
 }
 if(typeof module!=='undefined'&&module.exports){module.exports={definitions,resolve,keys};return}
 const ctx=document.modelContext||navigator.modelContext;
 if(!ctx||typeof ctx.registerTool!=='function'||!/^https?:$/.test(location.protocol))return;
 const site=new URL('../',document.currentScript.src);
 if(site.origin!==location.origin)return;
 const lang=document.documentElement.lang.startsWith('zh')?'zh':'en';
 const registrations=definitions().map(async d=>ctx.registerTool({...d,
  annotations:{readOnlyHint:true,untrustedContentHint:false},
  async execute(o={}){
   const route=resolve(d.name,o,lang);
   if(!route)return {error:'Invalid resource ID or language.'};
   try{
    const r=await fetch(new URL(route,site),{credentials:'omit',redirect:'error',referrerPolicy:'no-referrer'});
    if(!r.ok)return {error:'Resource unavailable.'};
    return await r.json();
   }catch{return {error:'Unable to read the site resource.'}}
  }
 }));
 const registration=Promise.allSettled(registrations);
 ctx.waitForToolsUntil?.(registration);
})();