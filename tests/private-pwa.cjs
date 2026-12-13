'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),http=require('node:http');
const {createServer}=require('../backend/server.cjs');
const {trustedWebSession}=require('../backend/llm.cjs');
const web='c'.repeat(64),proxy='d'.repeat(64),mobile='e'.repeat(64),origin='https://pod.example.test';
const env={POD_WEB_SESSION_SECRET:web,POD_PROXY_SECRET:proxy,POD_PRIVATE_ORIGIN:origin,POD_MOBILE_TOKEN:mobile,POD_OPENAI_MODEL:'mock-model',POD_OPENAI_API_KEY:'mock-provider-secret'};
test('private web assertion is opt-in, distinct and constant-length',()=>{
 const req={headers:{'x-pod-web-session':web}};
 assert.equal(trustedWebSession(req,env),true);
 for(const invalid of [{},{...env,POD_WEB_SESSION_SECRET:proxy},{...env,POD_MOBILE_TOKEN:web},{...env,POD_PROXY_SECRET:web}])assert.equal(trustedWebSession(req,invalid),false);
 assert.equal(trustedWebSession({headers:{'x-pod-web-session':'bad'}},env),false);
});
test('private PWA HTTP routes fail closed, native remains isolated, browser requires same origin',async()=>{
 let calls=0;
 const server=createServer({llmEnv:env,fetchImpl:async(url,opts)=>{calls++;assert.equal(url,'https://api.openai.com/v1/chat/completions');assert.equal(opts.headers.Authorization,'Bearer mock-provider-secret');return Response.json({choices:[{message:{content:'Mock design suggestion'}}]})}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const port=server.address().port;
 const request=(path,extra={},method='GET',body)=>new Promise((resolve,reject)=>{
  const q=http.request({hostname:'127.0.0.1',port,path,method,headers:{Host:'pod.example.test','X-Forwarded-Proto':'https','X-POD-Private-Proxy':proxy,...extra,...(body?{'Content-Type':'application/json'}:{})}},r=>{let data='';r.on('data',d=>data+=d);r.on('end',()=>resolve({status:r.statusCode,headers:r.headers,data}))});q.on('error',reject);q.end(body?JSON.stringify(body):undefined);
 });
 const auth={'X-POD-Web-Session':web,'X-POD-LLM':'1','Sec-Fetch-Site':'same-origin'};
 try{
  for(const p of ['/','/sw.js','/version.json','/api/llm/config'])assert.equal((await request(p,{'X-POD-LLM':'1'})).status,403,p);
  assert.equal((await request('/',{'X-POD-Web-Session':web,'X-POD-Private-Proxy':'invalid'})).status,403);
  assert.equal((await request('/',auth)).status,200);
  assert.equal((await request('/sw.js',auth)).status,200);
  assert.equal((await request('/version.json',auth)).status,200);
  const config=await request('/api/llm/config',auth);assert.equal(config.status,200);assert.equal(config.headers['cache-control'],'no-store');assert.equal(JSON.parse(config.data).providers[0].model,'mock-model');for(const secret of [web,proxy,mobile,'mock-provider-secret'])assert.ok(!config.data.includes(secret));
  assert.equal((await request('/api/llm/config',{...auth,'Sec-Fetch-Site':'cross-site'})).status,403);
  assert.equal((await request('/api/mobile/llm/config',auth)).status,403);
  assert.equal((await request('/api/mobile/llm/config',{Authorization:'Bearer '+mobile})).status,200);
  assert.equal((await request('/api/catalog/blueprints',auth)).status,403);
  assert.equal((await request('/api/llm/generate',{...auth,Origin:'https://evil.test'},'POST',{provider:'openai',prompt:'x'})).status,403);
  assert.equal((await request('/api/llm/generate',{'X-POD-LLM':'1',Origin:origin},'POST',{provider:'openai',prompt:'x'})).status,403);
  assert.equal(calls,0);
  const result=await request('/api/llm/generate',{...auth,Origin:origin},'POST',{provider:'openai',prompt:'x'});assert.equal(result.status,200);assert.equal(JSON.parse(result.data).text,'Mock design suggestion');assert.equal(calls,1);
  assert.equal((await request('/api/llm/generate',{...auth,Origin:origin},'POST',{provider:'openai',prompt:'x'})).status,429);
 }finally{await new Promise(r=>server.close(r))}
});
test('provider and proxy secrets are not in the generated frontend',()=>{
 const fs=require('node:fs'),path=require('node:path');
 for(const file of ['index.html','android/app/src/main/assets/index.html']){
  const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
  for(const secret of ['POD_WEB_SESSION_SECRET','X-POD-Web-Session','POD_PROXY_SECRET','POD_OPENAI_API_KEY'])assert.ok(!html.includes(secret));
  assert.ok(html.includes("!location.hostname.endsWith('.github.io')"));
  assert.ok(html.includes("redirect:'error',signal:AbortSignal.timeout(42000)"));
 }
});
