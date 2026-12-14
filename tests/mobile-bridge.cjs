'use strict';
const {test,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const https=require('node:https');
const {execFileSync}=require('node:child_process');
const {once}=require('node:events');
const {createBridge,settings,privateBind}=require('../backend/mobile-bridge.cjs');
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'pod-bridge-'));
const cert=path.join(dir,'cert.pem'),key=path.join(dir,'key.pem');
execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-days','1','-keyout',key,'-out',cert,'-subj','/CN=localhost','-addext','subjectAltName=DNS:localhost'],{stdio:'ignore'});
after(()=>fs.rmSync(dir,{recursive:true,force:true}));
const token='a'.repeat(64),apiKey='test-upstream-secret';
const env={POD_PRIVATE_ORIGIN:'https://localhost',POD_MOBILE_BIND:'127.0.0.1',POD_MOBILE_TOKEN:token,POD_TLS_CERT:cert,POD_TLS_KEY:key,POD_GROQ_MODEL:'fixture-model',POD_GROQ_API_KEY:apiKey};
const auth={Authorization:'Bearer '+token};
function request(port,url,headers={},body,ca=fs.readFileSync(cert),method=body===undefined?'GET':'POST'){
 return new Promise((resolve,reject)=>{
  const req=https.request({hostname:'127.0.0.1',servername:'localhost',port,path:url,method,ca,headers:{Host:'localhost',...headers}},res=>{
   let data='';res.setEncoding('utf8');res.on('data',c=>data+=c);res.on('end',()=>resolve({status:res.statusCode,headers:res.headers,body:JSON.parse(data)}));res.on('error',reject);
  });req.on('error',reject);req.end(body);
 });
}
test('fail closed for public bind and incomplete configuration',()=>{
 for(const ip of ['0.0.0.0','8.8.8.8','172.32.0.1','100.128.0.1','::','localhost','127.0.0.2'])assert.equal(privateBind(ip),false,ip);
 for(const ip of ['127.0.0.1','10.0.0.2','172.16.0.1','192.168.1.3','100.64.0.5'])assert.equal(privateBind(ip),true,ip);
 for(const change of [{POD_PRIVATE_ORIGIN:'http://localhost'},{POD_PRIVATE_ORIGIN:'https://localhost/path'},{POD_PRIVATE_ORIGIN:'https://localhost:0'},{POD_MOBILE_TOKEN:'wrong'},{POD_GROQ_API_KEY:''},{POD_TLS_KEY:''},{POD_MOBILE_BIND:'0.0.0.0'}])assert.throws(()=>settings({...env,...change}));
});
test('TLS hostname and key files checked at startup',()=>{
 assert.throws(()=>createBridge({env:{...env,POD_PRIVATE_ORIGIN:'https://other.example'}}),/TLS/);
 assert.throws(()=>createBridge({env:{...env,POD_TLS_KEY:cert}}),/TLS/);
 assert.throws(()=>createBridge({env:{...env,POD_TLS_CERT:path.join(dir,'missing')}}),/TLS/);
 if(process.platform!=='win32'){fs.chmodSync(key,0o644);try{assert.throws(()=>createBridge({env}),/izinleri/)}finally{fs.chmodSync(key,0o600)}}
});
test('native TLS routes enforce authorization, isolation, and actual handler call with fixture upstream',async t=>{
 let calls=0,clock=0;
 const {server}=createBridge({env,now:()=>clock,fetchImpl:async(url,opts)=>{
  calls++;assert.equal(url,'https://api.groq.com/openai/v1/chat/completions');assert.equal(opts.headers.Authorization,'Bearer '+apiKey);assert.equal(JSON.parse(opts.body).model,'fixture-model');
  return new Response(JSON.stringify({choices:[{message:{content:'fixture answer'}}]}),{headers:{'Content-Type':'application/json'}});
 }});
 server.listen(0,'127.0.0.1');await once(server,'listening');t.after(()=>new Promise(r=>server.close(r)));const port=server.address().port;
 const config='/api/mobile/llm/config',generate='/api/mobile/llm/generate',payload=JSON.stringify({provider:'groq',prompt:'A design draft'}),json={...auth,'Content-Type':'application/json'};
 assert.equal((await request(port,config)).status,403);
 assert.equal((await request(port,config,{Authorization:'Bearer '+'b'.repeat(64)})).status,403);
 for(const headers of [{Origin:'https://localhost'},{'Sec-Fetch-Site':'same-origin'},{'X-POD-Private-Proxy':'spoof'},{'X-Forwarded-Proto':'https'},{Host:'other.example'}])assert.equal((await request(port,config,{...auth,...headers})).status,403);
 for(const url of ['/','/api/llm/config','/api/catalog/blueprints',config+'?x=1','/api/mobile/llm/publish'])assert.equal((await request(port,url,auth)).status,404);
 assert.equal((await request(port,generate,auth)).status,405);
 assert.equal((await request(port,generate,json,'{}')).status,400);
 assert.equal(calls,0);
 const c=await request(port,config,auth);assert.equal(c.status,200);assert.equal(c.headers['cache-control'],'no-store');assert.deepEqual(c.body.providers,[{id:'groq',label:'Groq',model:'fixture-model'}]);assert.ok(!JSON.stringify(c.body).includes(apiKey));assert.equal(calls,0);
 const g=await request(port,generate,json,payload);assert.equal(g.status,200);assert.equal(g.body.text,'fixture answer');assert.ok(!JSON.stringify(g.body).includes(apiKey));assert.equal(calls,1);
 assert.equal((await request(port,generate,json,payload)).status,429);assert.equal(calls,1);
 clock+=3000;assert.equal((await request(port,generate,json,payload)).status,200);assert.equal(calls,2);
 await assert.rejects(request(port,config,auth,undefined,[]));
});
