'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
for(const file of ['index.html','android/app/src/main/assets/index.html'])test(file+' AI listing parser',()=>{
 const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8'),src=html.slice(html.indexOf('function parseLlmListing('),html.indexOf('function listingFingerprint('));
 const parse=new Function(src+';return parseLlmListing')();
 const valid={title:'Garden shirt',description:'Original design',tags:['garden','shirt']};
 assert.deepEqual(parse(JSON.stringify(valid)),{title:valid.title,description:valid.description,tags:'garden, shirt'});
 assert.equal(parse('```json\n'+JSON.stringify(valid)+'\n```').title,valid.title);
 for(const bad of ['invalid',JSON.stringify({...valid,extra:true}),JSON.stringify({...valid,title:'x'.repeat(141)}),JSON.stringify({...valid,title:'a\nb'}),JSON.stringify({...valid,description:''}),JSON.stringify({...valid,tags:['garden','Garden']}),JSON.stringify({...valid,tags:['two, tags']}),JSON.stringify({...valid,tags:[]}),JSON.stringify({...valid,tags:['x'.repeat(21)]}),JSON.stringify({...valid,tags:Array.from({length:14},(_,i)=>String(i))})])assert.throws(()=>parse(bad));
});
