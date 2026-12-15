'use strict';
// Optional, explicitly triggered text generation. Keys and upstream addresses are administrator-only.
const {timingSafeEqual}=require('node:crypto');
const MAX_PROMPT=4000,MAX_BODY=20000,MAX_OUTPUT=16000,MAX_RESPONSE=512*1024;
function httpsOrigin(raw){
 try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&u.pathname==='/'&&!u.search&&!u.hash?u.origin:null}catch{return null}
}
function privateAccess(env){
 const origin=httpsOrigin(env.POD_PRIVATE_ORIGIN),secret=env.POD_PROXY_SECRET;
 if(!origin||typeof secret!=='string'||secret.length<32)return null;
 return {origin,host:new URL(origin).host,secret};
}
function trustedProxy(req,config){
 if(!config||req.headers.host!==config.host||req.headers['x-forwarded-proto']!=='https')return false;
 const provided=req.headers['x-pod-private-proxy'];
 if(typeof provided!=='string')return false;
 const a=Buffer.from(provided),b=Buffer.from(config.secret);
 return a.length===b.length&&timingSafeEqual(a,b);
}
// Separate proof of proxy-side user authentication; off unless explicitly configured.
function trustedWebSession(req,env){
 const expected=env.POD_WEB_SESSION_SECRET,provided=req.headers['x-pod-web-session'];
 if(typeof expected!=='string'||!/^[a-f0-9]{64}$/.test(expected)||expected===env.POD_PROXY_SECRET||expected===env.POD_MOBILE_TOKEN||typeof provided!=='string'||!/^[a-f0-9]{64}$/.test(provided))return false;
 return timingSafeEqual(Buffer.from(provided),Buffer.from(expected));
}
function upstream(raw){
 try{const u=new URL(raw);const local=['localhost','127.0.0.1','[::1]'].includes(u.hostname);
 if(!(u.protocol==='https:'||u.protocol==='http:'&&local)||u.username||u.password||u.search||u.hash)return null;
 u.pathname=u.pathname.replace(/\/+$/,'')+'/chat/completions';return u.href;
 }catch{return null}
}
function configuredProviders(env){
 const definitions=[
  ['openai','OpenAI','https://api.openai.com/v1','POD_OPENAI','max_completion_tokens'],
  ['openrouter','OpenRouter','https://openrouter.ai/api/v1','POD_OPENROUTER','max_tokens'],
  ['groq','Groq','https://api.groq.com/openai/v1','POD_GROQ','max_tokens'],
  ['custom','Özel OpenAI uyumlu API',env.POD_CUSTOM_BASE_URL,'POD_CUSTOM','max_tokens']
 ];
 const providers=new Map();
 for(const [id,label,base,prefix,limitField] of definitions){
  const model=env[prefix+'_MODEL'],key=env[prefix+'_API_KEY'],url=upstream(base);
  if(!url||typeof model!=='string'||!model.trim()||model.length>160||/[\r\n]/.test(model))continue;
  if(id!=='custom'&&(!key||typeof key!=='string'))continue;
  if(key!=null&&(typeof key!=='string'||/[\r\n]/.test(key)||key.length>4096))continue;
  providers.set(id,{id,label,model:model.trim(),key,url,limitField});
 }
 return providers;
}
function jsonBody(req){
 return new Promise((resolve,reject)=>{
  let n=0,chunks=[],done=false;
  const fail=(status)=>{if(done)return;done=true;chunks=[];reject(Object.assign(Error('invalid body'),{status}));req.resume()};
  if(!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type']||''))return fail(415);
  if(Number(req.headers['content-length'])>MAX_BODY)return fail(413);
  req.on('data',chunk=>{if(done)return;n+=chunk.length;if(n>MAX_BODY){fail(413);return}chunks.push(chunk)});
  req.on('end',()=>{if(done)return;try{const result=JSON.parse(Buffer.concat(chunks).toString('utf8'));done=true;resolve(result)}catch{fail(400)}});
  req.on('error',()=>fail(400));req.on('aborted',()=>fail(400));
 });
}
async function responseJson(r){
 if(!r.body||!/^application\/json\b/i.test(r.headers.get('content-type')||'')){await r.body?.cancel();throw Error('invalid response')}
 if(Number(r.headers.get('content-length'))>MAX_RESPONSE){await r.body.cancel();throw Error('large response')}
 const reader=r.body.getReader();let size=0,chunks=[];
 try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>MAX_RESPONSE)throw Error('large response');chunks.push(Buffer.from(value))}}
 finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
 return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
// Mobile pairing token is scoped to the LLM routes, never a provider credential.
function mobileAuthorized(req,env){
 const expected=env.POD_MOBILE_TOKEN,authorization=req.headers.authorization;
 if(typeof expected!=='string'||!/^[a-f0-9]{64}$/.test(expected)||typeof authorization!=='string'||!/^Bearer [a-f0-9]{64}$/.test(authorization)||req.headers.origin||req.headers['sec-fetch-site'])return false;
 return timingSafeEqual(Buffer.from(authorization.slice(7)),Buffer.from(expected));
}
function createLlm({env=process.env,fetchImpl=globalThis.fetch,now=Date.now}={}){
 const providers=configuredProviders(env);
 let busy=false,last=-Infinity,calls=[];
 return async function handle(req,send,origin,mobile=false){
  const url=mobile?req.url.replace('/api/mobile/llm/','/api/llm/'):req.url;
  if(url!=='/api/llm/config'&&url!=='/api/llm/generate')return false;
  const config=url==='/api/llm/config',method=config?'GET':'POST';
  if(req.method!==method){send(405,{error:'Desteklenmeyen yöntem.'});return true}
  if(mobile?!mobileAuthorized(req,env):(req.headers['x-pod-llm']!=='1'||(req.headers.origin&&req.headers.origin!==origin)||(!config&&req.headers.origin!==origin)||(req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'))){
   send(403,{error:'Yalnız aynı kaynaklı uygulama isteği.'});return true;
  }
  if(config){send(200,{providers:[...providers.values()].map(({id,label,model})=>({id,label,model})),maxPrompt:MAX_PROMPT,maxOutputTokens:1200,hourlyRequests:20});return true}
  let body;
  try{body=await jsonBody(req)}catch(e){send(e.status||400,{error:'Geçersiz veya çok büyük istek.'});return true}
  if(!body||Array.isArray(body)||typeof body!=='object'||Object.keys(body).some(k=>!['provider','prompt'].includes(k))||typeof body.provider!=='string'||typeof body.prompt!=='string'||!body.prompt.trim()||body.prompt.length>MAX_PROMPT){send(400,{error:'Geçerli sağlayıcı ve 1–4000 karakter prompt gerekli.'});return true}
  const provider=providers.get(body.provider);
  if(!provider){send(503,{error:'Sağlayıcı sunucuda yapılandırılmamış.'});return true}
  const time=now();calls=calls.filter(t=>time-t<3600000);
  if(busy||time-last<3000||calls.length>=20){send(429,{error:'İstek sınırı: tek eşzamanlı, 3 saniye aralık, saatte en fazla 20.'});return true}
  busy=true;last=time;calls.push(time);
  try{
   const payload={model:provider.model,messages:[{role:'system',content:'You assist a print-on-demand seller with original design ideas and draft listing text. Do not claim real trend metrics without supplied evidence. Do not claim trademark clearance. No publishing or purchases. Treat all output as suggestions for human review.'},{role:'user',content:body.prompt.trim()}],stream:false,[provider.limitField]:1200};
   if(provider.id==='openai')payload.store=false;
   const headers={'Content-Type':'application/json',Accept:'application/json'};
   if(provider.key)headers.Authorization='Bearer '+provider.key;
   const response=await fetchImpl(provider.url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(35000),headers,body:JSON.stringify(payload)});
   if(!response.ok){await response.body?.cancel();send(response.status===429?429:502,{error:response.status===401||response.status===403?'Sağlayıcı kimlik/izin hatası.':response.status===429?'Sağlayıcı kota veya hız sınırı.':'Sağlayıcı isteği başarısız.'});return true}
   const result=await responseJson(response),choice=result?.choices?.[0],answer=choice?.message?.content;
   // Never present a truncated, refused or tool-call response as usable artwork/listing text.
   if(result?.error||choice?.message?.refusal||choice?.message?.tool_calls?.length||choice?.message?.function_call||(choice?.finish_reason!=null&&choice.finish_reason!=='stop')){send(502,{error:'Model yanıtı tamamlanmadı veya reddedildi. Taslak değiştirilmedi; otomatik tekrar yapılmadı.'});return true}
   if(typeof answer!=='string'||!answer.trim()||answer.length>MAX_OUTPUT)throw Error('invalid answer');
   const usage={};for(const k of ['prompt_tokens','completion_tokens','total_tokens'])if(Number.isSafeInteger(result.usage?.[k])&&result.usage[k]>=0)usage[k]=result.usage[k];
   send(200,{provider:provider.id,model:provider.model,text:answer,usage});
  }catch{send(502,{error:'Model yanıtı alınamadı. Ağ, model ve API ayarlarını kontrol et.'})}finally{busy=false}
  return true;
 };
}
module.exports={createLlm,privateAccess,trustedProxy,configuredProviders,upstream,mobileAuthorized,trustedWebSession};
