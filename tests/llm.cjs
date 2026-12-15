'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {createServer}=require('../backend/server.cjs');
const {configuredProviders,privateAccess,trustedProxy,upstream}=require('../backend/llm.cjs');
test('configuration is server-only, fixed provider URLs, custom scheme validation',()=>{
 const p=configuredProviders({POD_OPENAI_MODEL:'example',POD_OPENAI_API_KEY:'secret',POD_CUSTOM_MODEL:'local',POD_CUSTOM_BASE_URL:'http://127.0.0.1:8000/v1',POD_GROQ_MODEL:'missing key'});
 assert.equal(p.size,2);assert.equal(p.get('openai').url,'https://api.openai.com/v1/chat/completions');
 assert.equal(p.get('custom').url,'http://127.0.0.1:8000/v1/chat/completions');assert.equal(upstream('http://public.example/v1'),null);assert.equal(upstream('https://user:pass@example.com/v1'),null);assert.equal(upstream('https://example.com/v1?key=x'),null);
 assert.equal(privateAccess({POD_PRIVATE_ORIGIN:'https://example.com',POD_PROXY_SECRET:'short'}),null);
 const pxy=privateAccess({POD_PRIVATE_ORIGIN:'https://example.com',POD_PROXY_SECRET:'a'.repeat(32)});
 assert.ok(trustedProxy({headers:{host:'example.com','x-forwarded-proto':'https','x-pod-private-proxy':'a'.repeat(32)}},pxy));
 assert.ok(!trustedProxy({headers:{host:'example.com','x-forwarded-proto':'https','x-pod-private-proxy':'b'.repeat(32)}},pxy));
});
test('local LLM endpoint, explicit same-origin POST, bounds, no credential leak',async()=>{
 let calls=[],clock=0,fail=false;
 const env={POD_OPENAI_MODEL:'test-model',POD_OPENAI_API_KEY:'test-private-key',POD_GROQ_MODEL:'test-groq',POD_GROQ_API_KEY:'groq-private'};
 const server=createServer({llmEnv:env,now:()=>clock,fetchImpl:async(url,options)=>{calls.push({url,options});if(fail)return new Response('secret upstream error',{status:401});return Response.json({choices:[{message:{content:'Original idea <script>safe text</script>'}}],usage:{total_tokens:12},secret:'must not leak'})}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const root='http://127.0.0.1:'+server.address().port;
 const headers={'X-POD-LLM':'1',Origin:root,'Content-Type':'application/json'};
 const post=(body,extra={})=>fetch(root+'/api/llm/generate',{method:'POST',headers:{...headers,...extra},body:JSON.stringify(body)});
 try{
  let r=await fetch(root+'/api/llm/config',{headers:{'X-POD-LLM':'1'}});assert.equal(r.status,200);const config=await r.json();assert.equal(config.providers.length,2);assert.ok(!JSON.stringify(config).includes('private'));assert.equal(calls.length,0);
  assert.equal((await fetch(root+'/api/llm/config')).status,403);
  assert.equal((await post({provider:'openai',prompt:'x'},{Origin:'https://evil.test'})).status,403);
  assert.equal((await post({provider:'openai',prompt:'x'},{'Sec-Fetch-Site':'cross-site'})).status,403);
  assert.equal((await post({provider:'openai',prompt:'x',model:'evil'})).status,400);
  assert.equal((await post({provider:'openai',prompt:'x'.repeat(4001)})).status,400);
  assert.equal((await post({provider:'custom',prompt:'x'})).status,503);
  assert.equal(calls.length,0);
  r=await post({provider:'openai',prompt:'Design ideas'});assert.equal(r.status,200);const answer=await r.json();assert.equal(answer.usage.total_tokens,12);assert.equal(answer.text,'Original idea <script>safe text</script>');assert.ok(!JSON.stringify(answer).includes('secret'));
  assert.equal(calls[0].url,'https://api.openai.com/v1/chat/completions');assert.equal(calls[0].options.headers.Authorization,'Bearer test-private-key');assert.equal(calls[0].options.redirect,'error');const body=JSON.parse(calls[0].options.body);assert.equal(body.max_completion_tokens,1200);assert.equal(body.store,false);assert.equal(body.model,'test-model');
  assert.equal((await post({provider:'openai',prompt:'again'})).status,429);clock+=3000;fail=true;r=await post({provider:'groq',prompt:'x'});assert.equal(r.status,502);assert.ok(!(await r.text()).includes('secret upstream'));assert.equal(JSON.parse(calls[1].options.body).max_tokens,1200);
  assert.equal((await fetch(root+'/api/catalog/blueprints')).status,403);
 }finally{await new Promise(resolve=>server.close(resolve))}
});
test('web and Android source syntax, explicit consent and safe text output',()=>{
 const fs=require('node:fs'),path=require('node:path');for(const file of ['index.html','android/app/src/main/assets/index.html']){
  const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8');const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];new Function(js);
  assert.ok(js.includes("!$('llmConsent').checked"));assert.ok(js.includes("$('llmAnswer').value=value.text"));assert.ok(js.includes("location.hostname!=='appassets.androidplatform.net'"));assert.ok(!js.includes('POD_OPENAI_API_KEY'));assert.ok(!js.includes('POD_PROXY_SECRET'));
 }
});


test('connection probe distinguishes a real response from a validated marker on both platforms',()=>{
 const fs=require('node:fs'),path=require('node:path');
 for(const file of ['index.html','android/app/src/main/assets/index.html']){
  const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
  const start=html.indexOf('function connectionProbeStatus('),end=html.indexOf('// Explicit provider probe.',start);
  const probe=new Function(html.slice(start,end)+';return connectionProbeStatus')();
  const ok={provider:'groq',model:'fixture',text:' {"status":"POD_OK"} '};
  assert.match(probe(ok,'groq','fixture','Fixture'),/Bağlantı testi başarılı/);
  assert.match(probe(ok,'groq','fixture','Fixture'),/henüz denenmedi/);
  for(const text of ['Hello','POD_OK','POD_OK plus text','POD_OK.','{"status":"POD_OK","extra":true}','{"status":"wrong"}','["POD_OK"]','null','{"status":true}','```json\n{"status":"POD_OK"}\n```']){const status=probe({...ok,text},'groq','fixture','Fixture');assert.match(status,/doğrulamadı/);assert.doesNotMatch(status,/Bağlantı testi başarılı/)}
  for(const value of [null,{...ok,provider:'custom'},{...ok,model:'wrong'},{...ok,text:''},{...ok,text:'x'.repeat(16001)}])assert.throws(()=>probe(value,'groq','fixture','Fixture'));
 }
});

test('incomplete upstream output is never forwarded as a successful draft on web or native bridge',async()=>{
 const {Readable}=require('node:stream'),{createLlm}=require('../backend/llm.cjs');
 const variants=[['stop',{},false,200],[undefined,{},false,200],['length',{},false,502],['content_filter',{},false,502],['tool_calls',{},false,502],['error',{},false,502],['stop',{refusal:'fixture-refusal'},false,502],['stop',{tool_calls:[{}]},false,502],['stop',{function_call:{}},false,502],['stop',{},true,502],['unknown',{},false,502]];
 for(const mobile of [false,true])for(const [reason,extra,error,status] of variants){
  let calls=0;const token='a'.repeat(64),origin='http://127.0.0.1';
  const result={choices:[{finish_reason:reason,message:{content:'fixture content',...extra}}],...(error?{error:{message:'fixture secret'}}:{})};
  const handle=createLlm({env:{POD_OPENAI_MODEL:'fixture',POD_OPENAI_API_KEY:'fixture-key',POD_MOBILE_TOKEN:token},now:()=>10000,fetchImpl:async()=>{calls++;return Response.json(result)}});
  const req=Readable.from([Buffer.from(JSON.stringify({provider:'openai',prompt:'fixture'}))]);
  Object.assign(req,{url:mobile?'/api/mobile/llm/generate':'/api/llm/generate',method:'POST',headers:{'content-type':'application/json',...(mobile?{authorization:'Bearer '+token}:{'x-pod-llm':'1',origin})}});
  let reply;assert.equal(await handle(req,(code,body)=>{reply={code,body}},origin,mobile),true);
  assert.equal(reply.code,status,String(reason));assert.equal(calls,1);
  if(status===502){assert.match(reply.body.error,/otomatik tekrar yapılmadı/);assert.ok(!Object.hasOwn(reply.body,'text'));assert.ok(!JSON.stringify(reply.body).includes('fixture'));}
  else assert.equal(reply.body.text,'fixture content');
 }
});
