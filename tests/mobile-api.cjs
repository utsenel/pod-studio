'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),http=require('node:http');
const {createServer}=require('../backend/server.cjs');
const {mobileAuthorized}=require('../backend/llm.cjs');
const token='a'.repeat(64),proxy='p'.repeat(40);
const env={POD_MOBILE_TOKEN:token,POD_PRIVATE_ORIGIN:'https://pod.example.test',POD_PROXY_SECRET:proxy,POD_OPENAI_API_KEY:'mock-private-provider-key',POD_OPENAI_MODEL:'mock-model'};
test('scoped token and browser rejection',()=>{
 const r={headers:{authorization:'Bearer '+token}};assert.equal(mobileAuthorized(r,env),true);
 assert.equal(mobileAuthorized(r,{}),false);assert.equal(mobileAuthorized({headers:{authorization:'Bearer '+'b'.repeat(64)}},env),false);
 assert.equal(mobileAuthorized({headers:{...r.headers,origin:'https://pod.example.test'}},env),false);
 assert.equal(mobileAuthorized({headers:{...r.headers,'sec-fetch-site':'same-origin'}},env),false);
});
test('authenticated native routes share bounded model handler; local and spoofed access denied',async()=>{
 let calls=0;
 const server=createServer({llmEnv:env,fetchImpl:async(url,opt)=>{calls++;assert.equal(url,'https://api.openai.com/v1/chat/completions');assert.equal(opt.headers.Authorization,'Bearer mock-private-provider-key');assert.equal(JSON.parse(opt.body).max_completion_tokens,1200);return Response.json({choices:[{message:{content:'mock answer'}}],usage:{total_tokens:5}})}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;
 const headers={Host:'pod.example.test','X-Forwarded-Proto':'https','X-POD-Private-Proxy':proxy,Authorization:'Bearer '+token};
 const request=(path,method='GET',extra={},body=null)=>new Promise((resolve,reject)=>{const q=http.request({hostname:'127.0.0.1',port,path,method,headers:{...headers,...extra,...(body?{'Content-Type':'application/json'}:{})}},r=>{let s='';r.on('data',x=>s+=x);r.on('end',()=>resolve({status:r.statusCode,body:JSON.parse(s)}))});q.on('error',reject);q.end(body?JSON.stringify(body):undefined)});
 try{
  let r=await request('/api/mobile/llm/config');assert.equal(r.status,200);assert.equal(r.body.providers[0].model,'mock-model');assert.ok(!JSON.stringify(r).includes('mock-private-provider-key'));assert.equal(calls,0);
  assert.equal((await request('/api/mobile/llm/config','GET',{Authorization:'Bearer '+'b'.repeat(64)})).status,403);
  assert.equal((await request('/api/mobile/llm/config','GET',{'X-POD-Private-Proxy':'wrong'})).status,403);
  assert.equal((await request('/api/mobile/llm/config','GET',{Host:'127.0.0.1:'+port})).status,403);
  assert.equal((await request('/api/mobile/llm/config','GET',{Origin:'https://pod.example.test'})).status,403);
  assert.equal((await request('/api/llm/config')).status,403);
  assert.equal((await request('/api/mobile/llm/generate','POST',{}, {provider:'openai',prompt:'x',url:'https://evil.test'})).status,400);
  assert.equal(calls,0);
  r=await request('/api/mobile/llm/generate','POST',{}, {provider:'openai',prompt:'original draft'});assert.equal(r.status,200);assert.equal(r.body.text,'mock answer');assert.equal(calls,1);
  assert.equal((await request('/api/mobile/llm/generate','POST',{}, {provider:'openai',prompt:'again'})).status,429);
  assert.equal((await request('/api/catalog/blueprints')).status,403);
 }finally{await new Promise(r=>server.close(r))}
});
test('native bridge credentials never enter web UI; secure networking source checks',()=>{
 const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..');
 const java=fs.readFileSync(path.join(root,'android/app/src/main/java/com/podstudio/mobile/MobileLlm.java'),'utf8');
 const activity=fs.readFileSync(path.join(root,'android/app/src/main/java/com/podstudio/mobile/MainActivity.java'),'utf8');
 const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
 for(const marker of ['AndroidKeyStore','AES/GCM/NoPadding','setInstanceFollowRedirects(false)','HttpsURLConnection','FLAG_SECURE','/api/mobile/llm/'])assert.ok(java.includes(marker),marker);
 assert.ok(activity.includes('!START.equals(v.getUrl())'));assert.ok(activity.includes('Collections.singleton(ORIGIN)'));
 assert.ok(!html.includes('POD_MOBILE_TOKEN'));assert.ok(html.includes("typeof window.PodLlm?.postMessage==='function'"));assert.ok(html.includes("!$('llmConsent').checked"));
 assert.ok(!java.includes('POD_OPENAI_API_KEY'));
});
