'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
for(const file of ['index.html','android/app/src/main/assets/index.html'])test(file+' AI design parser and new draft isolation',()=>{
 const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8'),src=html.slice(html.indexOf('function parseLlmDesign('),html.indexOf('function designFingerprint('));
 const {parseLlmDesign:parse,makeLlmDesign:make}=new Function('sample',src+';return {parseLlmDesign,makeLlmDesign}')(()=>({id:'new',feePct:14.67,listingFee:.2}));
 const idea={name:'Garden design',text:'GROW\nSLOW',style:'bold',ink:'#ffffff',base:'#123456'},valid={ideas:[idea]};
 assert.deepEqual(parse(JSON.stringify(valid)),[idea]);assert.deepEqual(parse('\x60\x60\x60json\n'+JSON.stringify(valid)+'\n\x60\x60\x60'),[idea]);
 for(const bad of ['invalid',JSON.stringify({ideas:[]}),JSON.stringify({ideas:[{...idea,text:'x'.repeat(161)}]}),JSON.stringify({ideas:[{...idea,style:'other'}]}),JSON.stringify({ideas:[{...idea,ink:'red'}]}),JSON.stringify({ideas:[idea,{...idea,text:'grow slow'}]}),JSON.stringify({ideas:[{...idea,extra:true}]}),JSON.stringify({ideas:[{...idea,base:'#ffffff'}]}),JSON.stringify({ideas:[{...idea,text:'a\nb\nc\nd\ne\nf\ng\nh\ni'}]})])assert.throws(()=>parse(bad));
 const source={id:'original',type:'mug',audience:'garden',theme:'flowers',price:20,production:9,image:'old',rights:true,reviewed:true,partner:true,title:'original',quote:{source:'old'}},before=JSON.stringify(source),p=make(source,idea);
 assert.equal(JSON.stringify(source),before);assert.equal(p.id,'new');assert.equal(p.type,'mug');assert.equal(p.text,idea.text);assert.equal(p.ai,true);assert.equal(p.price,0);assert.equal(p.production,0);assert.equal(p.image,null);assert.equal(p.rights,false);assert.equal(p.reviewed,false);assert.equal(p.partner,false);assert.equal(p.title,'');assert.equal(p.quote,undefined);
});
