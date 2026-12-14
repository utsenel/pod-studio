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
