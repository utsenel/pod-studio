'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
for(const file of ['index.html','android/app/src/main/assets/index.html'])test(file+' selected batch and shared local compliance',()=>{
 const h=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
 const slice=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i+1);assert.ok(i>=0&&j>i,a);return h.slice(i,j)};
 const api=new Function('hasIdeaArt','quoteMatches','quoteDimensionsMatch','filename','outputDimensions','calc','numKeys',
 slice('function tagsOf(','function updateListing(')+slice('function listingFormatIssues(','function filteredProjects(')+slice('function buildBatch(','let batchExportIds=')+slice('function listingData(','function exportListing(')+';return {draftIssues,listingFormatIssues,selectedBatch,listingData}')(
 ()=>true,()=>true,()=>true,s=>s,()=>[100,100],()=>({profit:10}),['price']);
 const p={id:'a',name:'One',type:'shirt',image:null,text:'GROW',title:'Original shirt',description:'A description',tags:'garden, gift',price:20,buyerShipping:0,rights:true,reviewed:true,partner:true,ai:false};
 const q={...p,id:'b',name:'Two'},blocked={...p,id:'c',rights:false};
 assert.deepEqual(api.draftIssues(p),[]);assert.ok(api.draftIssues(blocked).includes('Tasarım hakları'));
 const batch=api.selectedBatch([p,q,blocked],['b']);assert.deepEqual(batch.items.map(x=>x.project_id),['b']);assert.equal(batch.artwork_included,false);assert.equal(batch.status,'drafts_not_published');assert.deepEqual(batch.artwork_name_collisions,[]);
 assert.deepEqual(api.selectedBatch([p,{...q,name:'One'}],['a','b']).artwork_name_collisions,['One-100x100.png']);
 for(const ids of [[],['a','a'],['c'],['missing'],['a','c']])assert.throws(()=>api.selectedBatch([p,q,blocked],ids));
 for(const next of [{text:''},{title:' '},{title:'a'.repeat(141)},{title:'two\nlines'},{description:''},{description:'a\u0000b'},{tags:'gift, GIFT'},{tags:'ｇｉｆｔ, gift'},{tags:'tag\nline'},{tags:'x'.repeat(21)},{tags:Array.from({length:14},(_,i)=>'t'+i).join(',')}]){const x={...p,...next};assert.ok(api.listingFormatIssues(x).length,JSON.stringify(next));assert.throws(()=>api.listingData(x));assert.throws(()=>api.selectedBatch([x],['a']))}
 assert.deepEqual(api.listingFormatIssues({...p,tags:''}),[]);
 assert.ok(api.draftIssues({...p,price:0}).includes('Pozitif fiyat'));assert.equal(api.listingData({...p,rights:false}).review.rights,false);
 assert.equal(api.listingData({...p,ai:true}).description.endsWith('AI-assisted design, guided and reviewed by the seller.'),true);
 assert.equal(p.title,'Original shirt');assert.equal(q.name,'Two');
});
