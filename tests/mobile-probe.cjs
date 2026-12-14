'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {probeMobile}=require('../backend/mobile-probe.cjs');
const env={POD_PRIVATE_ORIGIN:'https://pod.example:8443',POD_MOBILE_TOKEN:'a'.repeat(64),POD_GROQ_API_KEY:'fixture-provider-secret'};
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
test('probe uses the native config route only; no provider key or model call',async()=>{
 let calls=0;const result=await probeMobile({env,fetchImpl:async(url,opts)=>{calls++;assert.equal(url.href,'https://pod.example:8443/api/mobile/llm/config');assert.equal(opts.headers.Authorization,'Bearer '+env.POD_MOBILE_TOKEN);assert.equal(opts.redirect,'error');assert.equal(opts.body,undefined);assert.ok(!JSON.stringify(opts).includes(env.POD_GROQ_API_KEY));return json({providers:[{id:'groq',model:'fixture-model',key:'fixture-provider-secret'}]})}});
 assert.deepEqual(result,['groq']);assert.equal(calls,1);
});
test('invalid origin or pairing token is rejected before network',async()=>{
 for(const change of [{POD_PRIVATE_ORIGIN:'http://pod.example'},{POD_PRIVATE_ORIGIN:'https://pod.example/path'},{POD_PRIVATE_ORIGIN:'https://user:password@pod.example'},{POD_MOBILE_TOKEN:'wrong'}])await assert.rejects(probeMobile({env:{...env,...change},fetchImpl:()=>assert.fail('network')}),/gerekli/);
});
test('transport, pairing and route errors never echo upstream secrets',async()=>{
 await assert.rejects(probeMobile({env,fetchImpl:async()=>{throw Error('fixture-provider-secret')}}),{message:/HTTPS bağlantısı doğrulanamadı/});
 for(const [status,expected] of [[403,/eşleştirme reddedildi/],[404,/rotası bulunamadı/],[500,/başarısız yanıt/]])await assert.rejects(probeMobile({env,fetchImpl:async()=>json({error:'fixture-provider-secret'},status)}),{message:expected});
});
test('missing, unknown, or repeated provider configuration fails',async()=>{
 for(const providers of [[],[{id:'groq',model:''}],[{id:'other',model:'fixture'}],[{id:'groq',model:'x'},{id:'groq',model:'y'}]])await assert.rejects(probeMobile({env,fetchImpl:async()=>json({providers})}),/geçerli model/);
});
test('non-JSON, invalid JSON and oversized config response fail closed',async()=>{
 for(const response of [new Response('secret'),new Response('{',{headers:{'Content-Type':'application/json'}}),json({junk:'x'.repeat(17000)})])await assert.rejects(probeMobile({env,fetchImpl:async()=>response}),/yanıtı geçersiz/);
});
