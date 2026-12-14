'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
for(const file of ['index.html','android/app/src/main/assets/index.html'])test(file+' batch SEO mapping and isolation',()=>{
 const h=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
 const slice=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b));
 const api=new Function('types',slice('function parseLlmListing(','let llmListingPending=')+slice('function designFingerprint(','let llmDesignPending=')+slice('function batchSeoFingerprint(','let batchSeoPrepared=')+';return {batchSeoTargets,batchSeoCurrent,batchSeoPrompt,parseBatchSeo}')({shirt:'T-Shirt'});
 const p={id:'local-secret-id',name:'One',type:'shirt',text:'GROW',title:'old',reviewed:true,price:20,image:'private-image'},q={...p,id:'other-id',name:'Two',text:'ROOT'},r={...p,id:'unselected',name:'Three'};
 const targets=api.batchSeoTargets([p,q,r],[q.id,p.id]);assert.equal(targets[0].target,q);
 const prompt=api.batchSeoPrompt(targets);assert.match(prompt,/"slot":1/);assert.match(prompt,/ROOT/);for(const secret of [p.id,q.id,r.id,p.image])assert.ok(!prompt.includes(secret));
 const item={slot:1,title:'Root shirt',description:'Review production details',tags:['root','gift']},second={...item,slot:2,title:'Grow shirt'};
 const raw=JSON.stringify({listings:[second,item]});const next=api.parseBatchSeo(raw,2);assert.equal(next[0].title,item.title);assert.equal(next[1].title,second.title);assert.equal(p.title,'old');assert.equal(r.title,'old');
 for(const value of [{listings:[item]},{listings:[item,item]},{listings:[item,{...second,slot:3}]},{listings:[item,{...second,tags:['x','X']}]},{listings:[item,{...second,price:100}]},{listings:[item,{...second,slot:'2'}]}])assert.throws(()=>api.parseBatchSeo(JSON.stringify(value),2));
 for(const ids of [[],[p.id,p.id],[p.id,'missing'],Array(6).fill(p.id)])assert.throws(()=>api.batchSeoTargets([p,q,r],ids));
 assert.ok(api.batchSeoCurrent(targets,[p,q,r]));assert.ok(!api.batchSeoCurrent(targets,[p,{...q},r]));q.text='changed';assert.ok(!api.batchSeoCurrent(targets,[p,q,r]));q.text='ROOT';q.image='new image';assert.ok(!api.batchSeoCurrent(targets,[p,q,r]));
});

const checkpointChecks="\nconst p={id:'a',name:'Garden',type:'shirt',text:'GROW',title:'',description:'',tags:'',image:'',theme:'garden',audience:'fans'},q={...p,id:'b',text:'ROOT'},r={...p,id:'c',title:'Existing'};\nconst item={slot:1,title:'Grow shirt',description:'Garden gift',tags:['garden','gift']},second={...item,slot:2,title:'Root shirt'};\nconst raw=JSON.stringify({listings:[second,item]});let n=0;\nconst ck=(v,m)=>{if(!v)throw Error(m);n++};const reject=(fn,m)=>{let failed=false;try{fn()}catch{failed=true}ck(failed,m)};\nconst cp=makeSeoCheckpoint([p,q,r],['a','b'],raw);\nck(cp.rows[0].title==='Grow shirt'&&cp.rows[1].title==='Root shirt','slot order');\nck(p.title===''&&q.title===''&&r.title==='Existing','no mutation');\nck(!Object.hasOwn(cp,'raw')&&!Object.hasOwn(cp,'prompt'),'no raw');\nck(validSeoCheckpoint(JSON.parse(JSON.stringify(cp)),JSON.parse(JSON.stringify([p,q,r]))).ids.join()==='a,b','reopen');\nck(!validSeoCheckpoint(cp,[q,r]),'deleted');\nck(!validSeoCheckpoint(cp,[{...p,title:'New'},q,r]),'existing protected');\nck(!validSeoCheckpoint(cp,[{...p,text:'other'},q,r]),'changed design');\nck(!validSeoCheckpoint(cp,[{...p,image:'data'},q,r]),'changed image');\nck(!validSeoCheckpoint(cp,[{...p,rights:true},q,r]),'changed approval');\nck(!validSeoCheckpoint({...cp,fingerprints:['x','y']},[p,q,r]),'tamper fingerprint');\nck(!validSeoCheckpoint({...cp,rows:[item,item]},[p,q,r]),'duplicate slot');\nck(!validSeoCheckpoint({...cp,rows:[{...item,token:'x'},second]},[p,q,r]),'extra field');\nck(!validSeoCheckpoint({...cp,ids:['a','a']},[p,q,r]),'duplicate id');\nck(!Object.hasOwn(validSeoCheckpoint({...cp,extra:'drop'},[p,q,r]),'extra'),'drop extra');\nreject(()=>makeSeoCheckpoint([p,q,r],['a','c'],raw),'nonempty');\nreject(()=>makeSeoCheckpoint([{...p,image:'x'},q,r],['a','b'],raw),'image');\nreject(()=>makeSeoCheckpoint([p,q],['a','b'],JSON.stringify({listings:[item]})),'missing slot');\nreturn n;";
for(const file of ['index.html','android/app/src/main/assets/index.html'])test(file+' durable empty typography SEO checkpoint',()=>{const h=fs.readFileSync(path.join(__dirname,'..',file),'utf8'),cut=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)));const code=cut('function parseLlmListing(','let llmListingPending=')+cut('function designFingerprint(','let llmDesignPending=')+cut('function batchSeoFingerprint(','let batchSeoPrepared=');assert.equal(new Function(code+checkpointChecks)(),17)});


async function apiBatchChecks(html,assert){
 const start=html.indexOf('function captureBatchRequest('),end=html.indexOf('\nllmHint();',start);assert.ok(start>=0&&end>start);
 const code=html.slice(start,end);
 const setup=`
 const state={calls:0,previews:[],status:'',mutated:false},fields=new Map();
 const $=id=>{if(!fields.has(id))fields.set(id,{value:'',checked:false,hidden:true,classList:{contains:()=>true},scrollIntoView(){},click(){state.previews.push(id);if(!scenario.invalid){if(id==='llmPreviewDesign')$('llmDesignPreview').hidden=false;if(id==='llmBatchPreviewButton')$('llmBatchPreview').hidden=false}}});return fields.get(id)};
 const source={id:'one',text:'original'},data={projects:[source],campaignGoals:[]},plan={source,target:5,count:2};
 let campaignPrepared=scenario.kind==='design'?{key:'k',id:'one',target:5,count:2,prompt:'batch'}:null;
 let batchSeoPrepared=scenario.kind==='seo'?[{target:source}]:null;
 let llmBusy=false,llmReady=true,nativeLlm=true,llmDesignSaving=false,llmListingSaving=false,blockedStore=!!scenario.blocked,db={};
 const current=()=>source,designFingerprint=p=>p.text,campaignPlan=()=>plan,campaignPrompt=()=>({prompt:'batch'}),batchSeoCurrent=()=>!scenario.stale&&source.text==='original',batchSeoPrompt=()=> 'batch';
 const llmHint=()=>{},llmStatus=s=>state.status=s,clearLlmListing=()=>{},clearLlmDesign=()=>{},clearBatchSeo=()=>{},confirm=()=>true;
 const parseLlmDesign=()=>[{}],validateCampaignResponse=()=>{},makeCampaignCheckpoint=()=>({key:'k',ideas:[{}]}),makeSeoCheckpoint=()=>{if(scenario.ineligible)throw Error('ineligible');return {ids:['one'],rows:[{}]}},renderCampaignProgress=()=>{},renderSeoCheckpoint=()=>{},save=async()=>{state.saves=(state.saves||0)+1;return !scenario.saveFail};
 if(scenario.existing)data[scenario.kind==='design'?'campaignCheckpoint':'seoCheckpoint']={original:true};
 $('llmKeepBatch').checked=!!scenario.keep;
 const nativeLlmCall=async()=>{state.calls++;if(scenario.changed)source.text='modified';if(scenario.error)throw Error('mock');return {text:'valid model response',model:'fixture'}};
 $('llmPrompt').value='batch';$('llmProvider').value='custom';$('llmConsent').checked=!scenario.noConsent;$('llmAnswer').value='old response';
 if(scenario.stale&&scenario.kind==='design')plan.target=6;
 `;
 const finish=`return (async()=>{await $('llmSend').onclick();return {...state,answer:$('llmAnswer').value,consent:$('llmConsent').checked,keep:$('llmKeepBatch').checked,busy:llmBusy,checkpoint:data.campaignCheckpoint||data.seoCheckpoint,locked:llmDesignSaving||llmListingSaving}})();`;
 const run=scenario=>new Function('scenario',setup+code+finish)(scenario);
 for(const kind of ['design','seo']){
  let r=await run({kind});assert.equal(r.calls,1);assert.deepEqual(r.previews,[kind==='design'?'llmPreviewDesign':'llmBatchPreviewButton']);assert.equal(r.answer,'valid model response');assert.equal(r.consent,false);assert.equal(r.busy,false);assert.match(r.status,/ayrı onay/);
  r=await run({kind,noConsent:true});assert.equal(r.calls,0);assert.deepEqual(r.previews,[]);
  r=await run({kind,stale:true});assert.equal(r.calls,0);assert.deepEqual(r.previews,[]);assert.equal(r.answer,'old response');assert.match(r.status,/gönderilmedi/);
  r=await run({kind,changed:true});assert.equal(r.calls,1);assert.deepEqual(r.previews,[]);assert.equal(r.answer,'old response');assert.match(r.status,/önceki yanıt korundu/);
  r=await run({kind,error:true});assert.equal(r.calls,1);assert.deepEqual(r.previews,[]);assert.equal(r.answer,'old response');assert.equal(r.busy,false);
  r=await run({kind,invalid:true});assert.equal(r.calls,1);assert.equal(r.previews.length,1);assert.match(r.status,/önizleme doğrulanamadı/);
  r=await run({kind,keep:true});assert.equal(r.calls,1);assert.equal(r.saves,1);assert.equal(r.keep,false);assert.equal(r.locked,false);assert.match(r.status,/bu cihazda kaydedildi/);
  r=await run({kind,keep:true,existing:true});assert.equal(r.saves,undefined);assert.deepEqual(r.checkpoint,{original:true});
  r=await run({kind,keep:true,invalid:true});assert.equal(r.saves,undefined);assert.equal(r.checkpoint,undefined);
  r=await run({kind,keep:true,changed:true});assert.equal(r.saves,undefined);
  r=await run({kind,keep:true,blocked:true});assert.equal(r.saves,undefined);
  r=await run({kind,keep:true,saveFail:true});assert.equal(r.saves,1);assert.equal(r.locked,false);assert.match(r.status,/kalıcı kayıt doğrulanmadı/);
 }
 const ineligible=await run({kind:'seo',keep:true,ineligible:true});assert.equal(ineligible.saves,undefined);assert.match(ineligible.status,/uygun değil/);
 const manual=await run({kind:'other',keep:true});assert.equal(manual.saves,undefined);assert.equal(manual.calls,1);assert.deepEqual(manual.previews,[]);assert.equal(manual.answer,'valid model response');
}

for(const file of ['index.html','android/app/src/main/assets/index.html'])test(file+' explicit paid batch request auto-preview and stale isolation',async()=>{await apiBatchChecks(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),assert)});
