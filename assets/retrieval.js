// Identical lexical retrieval in browsers, HTTP and MCP. No network calls or third-party model.
const PaperSearch=(()=>{
 const concepts=[
 ['fuel spray trajectory','spray trajectory','燃油喷雾轨迹','油束轨迹','喷雾轨迹'],
 ['combustion model validation','燃烧模型验证'],['spray impingement timing','喷雾碰壁时刻'],
 ['quasi dimensional spray modeling','quasi dimensional spray model','准维喷雾建模','准维喷雾模型'],
 ['degradation parameter estimation','退化参数估计'],['physics informed modeling','物理信息建模'],
 ["parameter identifiability","identifiability of parameters","equifinality","参数可辨识性","参数可识别性","多解现象","多解性","异参同效"],
 ["multi-source degradation","decoupling multiple degradation sources","degradation decoupling","coupled degradation","多源退化","退化解耦","复合退化"],
 ["sensor selection","sensor ablation","sensor removal","measurement sensitivity","sensor importance","sensor sensitivity","传感器选择","传感器消融","信号剔除","传感器重要性","传感器敏感性","测点选择","测量敏感性","传感器筛选"],
 ["brake power","制动功率"],
 ["multi objective optimization","multiobjective optimization","多目标优化","多目标寻优","多目标参数估计","多目标反演"],
 ["inverse parameter estimation","parameter recovery","参数反演","参数恢复"],
 ['digital twin','digital twins','数字孪生','数字孪生体','數位分身'],
 ['condition monitoring','health monitoring','状态监测','健康监测'],
 ['physics informed','physics-based','物理信息','机理融合','物理引导'],
 ['model updating','updating a model','adaptive modeling','自适应建模','模型更新'],
 ['parameter identification','parameter estimation','参数反演','参数估计','参数辨识'],
 ['inverse problem','inverse modeling','逆问题','反演'],
 ['surrogate model','surrogate modeling','metamodel','代理模型','代理建模'],
 ['response surface','响应面','rsm'],
 ['radial basis','径向基函数','径向基','rbf'],
 ['neural network','神经网络'],
 ['hardware in the loop','hil','硬件在环'],
 ['software in the loop','sil','软件在环'],
 ['model in the loop','mil','模型在环'],
 ['real time','realtime','实时'],
 ['sensitivity analysis','敏感性分析'],
 ['missing sensor','sensor loss','sensor availability','signal loss','传感器缺失','传感器可用性'],
 ['multi objective','multiobjective','多目标'],
 ['genetic algorithm','遗传算法'],
 ['spray impingement','wall impingement','spray wall','spray impact','喷雾碰壁','油束碰壁'],
 ['two stroke','二冲程'],['four stroke','四冲程'],['dual fuel','双燃料'],
 ['cylinder pressure','缸内压力','缸压'],['fuel mass','fuel delivery','循环喷油量'],
 ['injection timing','喷油时刻','喷油正时'],['methanol','甲醇'],
 ['degradation','deterioration','退化','劣化'],['combustion','燃烧'],
 ['marine engine','marine diesel engine','船舶发动机','船机','船用发动机','船用柴油机'],
 ['valve','valves','配气','气阀'],['swirl','涡流','旋流','缸内旋流'],['torque','扭矩'],
 ['calibration','标定'],['optimization','优化'],['reconstruction','重构']
 ];
 const stop=new Set('a an of for to with what how via are or in which can is by the this using and from who on do does show me techniques methods article articles find studies research paper papers study about give that it into as we these estimate system systems application test data model models use uses used at when during between its than i having'.split(' '));
 const basic=x=>String(x).normalize('NFKC').toLowerCase().replace(/\bnsga[\s‐‑–—-]*(iii|3)\b/g,'nsga3').replace(/\bnsga[\s‐‑–—-]*(ii|2)\b/g,'nsga2')
    .replace(/\boptimisation/g,'optimization').replace(/\bmodelling\b/g,'modeling')
    .replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\b(engine|network|twin|model|sensor|algorithm|problem|signal|jet|measurement|estimate|valve)s\b/g,'$1').trim();
 const pairs=concepts.map(group=>group.map(basic));
 const synonyms=new Map(pairs.flatMap(group=>group.map(member=>[member,group[0]])));
 function terms(v){
   const txt=' '+basic(v)+' ', tokens=new Set();
   for(const variants of pairs){
     if(variants.some(w=>/[\u3400-\u9fff]/.test(w)?txt.includes(w):txt.includes(' '+w+' ')))tokens.add(variants[0]);
   }
   for(const word of txt.match(/[a-z0-9]+|[\u3400-\u9fff]+/g)||[]){
     if(/[\u3400-\u9fff]/.test(word)){
       for(let j=0;j+1<word.length;j++) tokens.add(word.slice(j,j+2));
     }else if(word.length>1&&!stop.has(word))tokens.add(word);
   }
   return tokens;
 }
 const allText=obj=>typeof obj==='string'?obj:!obj?'':Array.isArray(obj)?obj.map(allText).join(' '):typeof obj==='object'?Object.values(obj).map(allText).join(' '):String(obj);
 function contextPath(query,lang){
  const q=basic(query||'');
  const k=/(?:全?生命周期|全寿命周期|预测性?维护|寿命周期优化|预测与健康管理|剩余使用寿命|\blife ?cycle\b|\bpredictive maintenance\b|\bphm\b|\bprognostics and health management\b|\bremaining useful life\b)/i.test(q)?'lifecycle-optimization':
   /(?:故障诊断|故障分类|故障类别识别|\bfault (?:diagnosis|diagnostics|classification)\b)/i.test(q)?'fault-diagnosis-and-degradation':null;
  return k?'research/'+k+(lang==='zh'?'.zh':'')+'.html':null;
 }
 function build(rows){
   // Supplement the term index with the topics of the bilingual method guides.
   const guideTopics={"stride-1":"parameter identifiability equifinality multi-source degradation 参数可辨识性 退化解耦 Degradation parameter estimation 退化参数估计 Physics-informed modeling 物理信息建模 多解现象 Multi-source degradation decoupling 多源退化解耦","stride-2":"sensor selection sensor ablation measurement sensitivity sensor removal brake power 传感器选择 测量敏感性 单信号剔除 制动功率 传感器消融","adaptive-twin-1":"multi objective optimization NSGA-III inverse parameter estimation model updating 多目标优化 参数反演 模型更新 Degradation parameter estimation 退化参数估计 Model-in-the-loop simulation 模型在环仿真","stride-3":"Hardware-in-the-loop 硬件在环","adaptive-twin-2":"Model updating 模型更新 Surrogate modeling 代理模型 Model-in-the-loop simulation 模型在环仿真","swirl-1":"Phenomenological combustion modeling 现象学燃烧建模 Quasi-dimensional spray modeling 准维喷雾建模 In-cylinder swirl 缸内旋流 Fuel spray trajectory 燃油喷雾轨迹 Spray impingement timing 喷雾碰壁时刻 Combustion model validation 燃烧模型验证"};
   const docs=rows.map(p=>{
    let fields=[[5,[p.title,p.title_zh_translation]],[4,[p.acronyms,p.methods,p.topics.map(t=>[t.en,t.zh])]],
       [2.5,[p.question,p.summary,p.journal,p.year,p.authors.map(a=>a.name)]],
       [1.2,[p.overview,p.scope,p.evidence.map(e=>e.finding)]]];
    const related=p.evidence.map(e=>guideTopics[e.id]||'');
    fields.push([4,related]);
    const weights=new Map();
    for(const [w,v] of fields)for(const term of terms(allText(v)))weights.set(term,Math.max(w,weights.get(term)||0));
    const passages=p.evidence.map((e,i)=>terms(allText([e.label,e.finding,related[i]])));
    return {p,weights,passages,guideTopics:related.map(terms)};
   });
   const gain=new Map();
   for(const d of docs)for(const key of d.weights.keys())gain.set(key,(gain.get(key)||0)+1);
   const idf=k=>Math.log(1+(docs.length+.5)/(1+(gain.get(k)||0)));
   const product=(keys,set)=>keys.reduce((s,t)=>s+(set.has(t)?idf(t):0),0);
   function resolve(id){
    const norm=String(id||'').trim().toLowerCase().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i,'');
    if(!norm)return null;
    return rows.find(p=>[p.id,p.doi?.toLowerCase(),p.citation_key.toLowerCase()].includes(norm))||null;
   }
   function search(options={}){
    const raw=String(options.q||'').trim(), norm=basic(raw);
    const literal=resolve(raw),doi=raw.match(/\b10\.\d{4,9}\/[a-z0-9._;()/:+-]+/i);
    const exact=doi?resolve(doi[0].replace(/[.;]+$/,'')):literal;
    if(!exact && !doi && contextPath(raw,'en'))return [];
    const keys=[...terms(synonyms.get(norm)||raw)].filter(k=>gain.has(k));
    const results=[];
    for(const d of docs){
      const p=d.p;
      if(options.topic&&!p.topics.some(n=>n.slug===options.topic))continue;
      if(options.year&&Number(options.year)!==p.year)continue;
      if(options.registered_only&&p.doi_status!=='registered')continue;
      if(options.role&&((options.role==='first')!==(p.author_position===1)))continue;
      if((doi||literal)&&exact!==p)continue;
      const phrase=!!norm&&[p.title,p.title_zh_translation,p.journal,p.year,...p.authors.map(a=>a.name),...p.authors.map(a=>a.orcid||'')].some(s=>basic(s)===norm);
      const matching=keys.filter(t=>d.weights.has(t));
      if(raw&&!exact&&!phrase&&!matching.length)continue;
      const coverage=keys.length?product(keys,d.weights)/keys.reduce((s,k)=>s+idf(k),0):0;
      const score=(exact?1000:phrase?250:0)+(0.25+coverage*.75)*matching.reduce((s,k)=>s+idf(k)*d.weights.get(k)*(k.includes(' ')?1.65:1),0);
      const ev=d.passages.map((set,i)=>[product(keys,set)+product(keys.filter(t=>t.includes(' ')||t==='equifinality'||t==='nsga3'),d.guideTopics[i]),i]).sort((a,b)=>b[0]-a[0])[0];
      results.push({paper:p,score,matched:matching.sort((x,y)=>d.weights.get(y)*idf(y)-d.weights.get(x)*idf(x)).slice(0,12),evidence:p.evidence[ev[1]]});
    }
    results.sort((a,b)=>b.score-a.score);
    const lead=results[0]?.score||0;
    return results.filter(hit=>!raw||hit.score>=lead*.35).slice(0,options.limit||rows.length);
   }
   return {resolve,search};
 }
 return {build,contextPath};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=PaperSearch;
