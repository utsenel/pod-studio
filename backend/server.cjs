'use strict';
// Optional single-user, loopback-only catalog bridge. No store/order/publish endpoints.
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const ROOT=path.resolve(__dirname,'..');
const {createLlm,privateAccess,trustedProxy,trustedWebSession}=require('./llm.cjs');
const MAX_BODY=8*1024*1024;
const ASSETS=new Map([['/',['index.html','text/html; charset=utf-8']],['/index.html',['index.html','text/html; charset=utf-8']],['/sw.js',['sw.js','application/javascript']],['/version.json',['version.json','application/json; charset=utf-8']],['/manifest.webmanifest',['manifest.webmanifest','application/manifest+json']],['/icon-192.png',['icon-192.png','image/png']],['/icon-512.png',['icon-512.png','image/png']]]);
function route(url){
 if(url==='/api/catalog/blueprints')return {kind:'blueprints',path:'/v1/catalog/blueprints.json'};
 let m=/^\/api\/catalog\/blueprints\/([1-9]\d{0,9})\/providers$/.exec(url);
 if(m)return {kind:'providers',path:`/v1/catalog/blueprints/${m[1]}/print_providers.json`};
 m=/^\/api\/catalog\/blueprints\/([1-9]\d{0,9})\/providers\/([1-9]\d{0,9})\/variants$/.exec(url);
 if(m)return {kind:'variants',path:`/v1/catalog/blueprints/${m[1]}/print_providers/${m[2]}/variants.json`};
 return null;
}
const validId=n=>Number.isSafeInteger(n)&&n>0&&n<=9999999999;
const label=s=>typeof s==='string'?s.trim().slice(0,240):'';
const positive=n=>Number.isSafeInteger(n)&&n>0&&n<=100000;
function normalize(kind,raw){
 const rows=kind==='variants'?raw?.variants:raw;
 if(!Array.isArray(rows)||rows.length>10000)throw Error('unexpected data');
 const ids=new Set();
 return rows.map(r=>{
  if(!validId(r?.id)||!label(r.title)||ids.has(r.id))throw Error('invalid row');
  ids.add(r.id);const row={id:r.id,title:label(r.title)};
  if(kind==='variants')row.areas=(Array.isArray(r.placeholders)?r.placeholders:[]).slice(0,100).filter(a=>positive(a?.width)&&positive(a?.height)&&label(a.position)).map(a=>({position:label(a.position),method:label(a.decoration_method),width:a.width,height:a.height}));
  return row;
 });
}
async function readBounded(response){
 if(!response.body||!/^application\/json\b/i.test(response.headers.get('content-type')||''))throw Error('unexpected response');
 if(Number(response.headers.get('content-length'))>MAX_BODY){await response.body.cancel();throw Error('too large')}
 const reader=response.body.getReader();let length=0,chunks=[];
 try{for(;;){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>MAX_BODY)throw Error('too large');chunks.push(Buffer.from(value))}}finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
 return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
function createServer({token=process.env.PRINTIFY_API_TOKEN,fetchImpl=globalThis.fetch,now=Date.now,llmEnv=process.env}={}){
 const proxy=privateAccess(llmEnv),handleLlm=createLlm({env:llmEnv,fetchImpl,now});
 let busy=false,last=-Infinity;
 return http.createServer(async(req,res)=>{
  const send=(status,body,type='application/json; charset=utf-8')=>{res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Cross-Origin-Resource-Policy':'same-origin','X-Frame-Options':'DENY'});res.end(type.startsWith('application/json')?JSON.stringify(body):body)};
  const host=req.headers.host,port=req.socket.localPort;
  const local=[`127.0.0.1:${port}`,`localhost:${port}`].includes(host),remote=trustedProxy(req,proxy);
  if(!local&&!remote)return send(403,{error:'Host reddedildi.'});
  const origin=remote?proxy.origin:`http://${host}`;
  if(req.url==='/api/mobile/llm/config'||req.url==='/api/mobile/llm/generate'){
   if(!remote)return send(403,{error:'Mobil bağlantı yalnız güvenilir HTTPS köprüsünden.'});
   await handleLlm(req,send,origin,true);return;
  }
  // Native routes above have their own pairing token. Browser assets and API require
  // an additional assertion inserted by the proxy only after user authentication.
  if(remote&&!trustedWebSession(req,llmEnv))return send(403,{error:'Özel web oturumu doğrulanmadı.'});
  if(await handleLlm(req,send,origin))return;
  if(req.method!=='GET')return send(405,{error:'Yalnız GET desteklenir.'});
  if(ASSETS.has(req.url)){try{const [file,type]=ASSETS.get(req.url);const content=await fs.readFile(path.join(ROOT,file));return send(200,type.startsWith('application/json')?JSON.parse(content.toString('utf8')):content,type)}catch{return send(500,{error:'Dosya okunamadı.'})}}
  if(!local)return send(403,{error:'Printify kataloğu yalnız yerel cihazda.'});
  const target=route(req.url);if(!target)return send(404,{error:'Uç nokta yok.'});
  if(req.headers['x-pod-catalog']!=='1'||(req.headers.origin&&req.headers.origin!==`http://${host}`)||(req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'))return send(403,{error:'Yalnız aynı kaynaklı uygulama isteği.'});
  if(typeof token!=='string'||!token.trim())return send(503,{error:'Sunucuda Printify anahtarı tanımlı değil.'});
  if(busy||now()-last<1000)return send(429,{error:'Bir saniye sonra yeniden dene.'});
  busy=true;last=now();
  try{
   const r=await fetchImpl('https://api.printify.com'+target.path,{method:'GET',redirect:'error',signal:AbortSignal.timeout(12000),headers:{Authorization:`Bearer ${token}`,Accept:'application/json','User-Agent':'POD-Studio/0.10'}});
   if(!r.ok){await r.body?.cancel();return send(r.status===429?429:r.status===404?404:502,{error:r.status===401||r.status===403?'Printify kimlik veya izin hatası.':`Printify katalog isteği başarısız (${r.status}).`})}
   const items=normalize(target.kind,await readBounded(r));return send(200,{source:'Printify catalog',kind:target.kind,fetched_at:new Date(now()).toISOString(),items});
  }catch{return send(502,{error:'Printify katalog verisi alınamadı veya doğrulanamadı.'})}finally{busy=false}
 });
}
if(require.main===module){const server=createServer();server.listen(8787,'127.0.0.1',()=>console.log('POD Studio: http://127.0.0.1:8787 (yalnız bu cihaz)'));}
module.exports={createServer,route,normalize,readBounded};
