'use strict';
// Native bridge preflight: verifies live HTTPS + pairing without invoking a model.
const KNOWN=new Set(['openai','openrouter','groq','custom']);
const fail=message=>{throw Error(message)};
async function probeMobile({env=process.env,fetchImpl=globalThis.fetch}={}){
 let u;try{u=new URL(env.POD_PRIVATE_ORIGIN)}catch{fail('Geçerli HTTPS adresi gerekli.')}
 if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||u.port==='0')fail('Yalnız kök HTTPS adresi gerekli.');
 const token=env.POD_MOBILE_TOKEN;
 if(!/^[a-f0-9]{64}$/.test(token||''))fail('64 küçük hex karakterlik mobil eşleştirme kodu gerekli.');
 let response;
 try{response=await fetchImpl(new URL('/api/mobile/llm/config',u),{headers:{Authorization:'Bearer '+token,Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(10000)})}
 catch{fail('HTTPS bağlantısı doğrulanamadı. Sunucu, DNS, port ve güven zincirini kontrol et.')}
 if(!response.ok){await response.body?.cancel().catch(()=>{});fail(response.status===401||response.status===403?'Mobil eşleştirme reddedildi. Kod ve köprü ayarını kontrol et.':response.status===404?'Mobil LLM rotası bulunamadı. Güncel köprüyü kullan.':'HTTPS köprüsü başarısız yanıt verdi.')}
 let data;try{
  if(!/^application\/json\b/i.test(response.headers.get('content-type')||'')||!response.body)throw Error();
  const reader=response.body.getReader();let size=0;const chunks=[];
  try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>16384)throw Error();chunks.push(Buffer.from(value))}}finally{await reader.cancel().catch(()=>{});reader.releaseLock()}
  data=JSON.parse(Buffer.concat(chunks).toString('utf8'));
 }catch{await response.body?.cancel().catch(()=>{});fail('Köprü yapılandırma yanıtı geçersiz.')}
 const providers=data?.providers;
 if(!Array.isArray(providers)||!providers.length||providers.length>KNOWN.size||providers.some(p=>!KNOWN.has(p?.id)||typeof p.model!=='string'||!p.model.trim()||p.model.length>160)||new Set(providers.map(p=>p.id)).size!==providers.length)fail('Köprüde geçerli model yapılandırması yok.');
 return providers.map(p=>p.id);
}
if(require.main===module){
 probeMobile().then(ids=>console.log('HTTPS ve eşleştirme başarılı. Yapılandırılan sağlayıcılar: '+ids.join(', ')+'. Model çağrısı yapılmadı; telefon ve canlı model henüz doğrulanmadı.')).catch(e=>{console.error(e.message);process.exitCode=1});
}
module.exports={probeMobile};
