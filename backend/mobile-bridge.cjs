'use strict';
// Native-only HTTPS entry point. Reuses the existing LLM handler; no web or shop routes.
const https=require('node:https');
const fs=require('node:fs');
const net=require('node:net');
const tls=require('node:tls');
const {X509Certificate}=require('node:crypto');
const {createLlm,configuredProviders}=require('./llm.cjs');
const ROUTES=new Set(['/api/mobile/llm/config','/api/mobile/llm/generate']);
function privateBind(ip){
 if(net.isIP(ip)!==4)return false;
 const [a,b]=ip.split('.').map(Number);
 return ip==='127.0.0.1'||a===10||a===172&&b>=16&&b<=31||a===192&&b===168||a===100&&b>=64&&b<=127;
}
function settings(env){
 let u;try{u=new URL(env.POD_PRIVATE_ORIGIN)}catch{throw Error('Geçerli HTTPS adresi gerekli.')}
 if(u.protocol!=='https:'||u.username||u.password||u.pathname!=='/'||u.search||u.hash||u.port==='0')throw Error('Yalnız kök HTTPS adresi gerekli.');
 const bind=env.POD_MOBILE_BIND;
 if(!privateBind(bind))throw Error('POD_MOBILE_BIND özel IPv4/VPN adresi olmalı; genel arayüz yasak.');
 if(!/^[a-f0-9]{64}$/.test(env.POD_MOBILE_TOKEN||''))throw Error('64 küçük hex karakterlik mobil eşleştirme kodu gerekli.');
 if(!configuredProviders(env).size)throw Error('Sunucuda en az bir geçerli LLM sağlayıcısı ve model tanımla.');
 if(!env.POD_TLS_CERT||!env.POD_TLS_KEY)throw Error('Mevcut güvenilir TLS sertifikası ve özel anahtar dosyası gerekli.');
 return {origin:u.origin,host:u.host,hostname:u.hostname,port:Number(u.port||443),bind};
}
function certificate(env,config){
 let cert,key;try{
  if(process.platform!=='win32'&&(fs.statSync(env.POD_TLS_KEY).mode&0o077)!==0)throw Error();
  cert=fs.readFileSync(env.POD_TLS_CERT);key=fs.readFileSync(env.POD_TLS_KEY);
 }catch{throw Error('TLS dosyaları okunamadı veya özel anahtar izinleri güvenli değil (0600).')}
 try{
  const x=new X509Certificate(cert),ip=net.isIP(config.hostname.replace(/^\[|\]$/g,''));
  const matches=ip?x.checkIP(config.hostname.replace(/^\[|\]$/g,'')):x.checkHost(config.hostname);
  if(!matches||Date.now()<Date.parse(x.validFrom)||Date.now()>Date.parse(x.validTo))throw Error();
  tls.createSecureContext({cert,key,minVersion:'TLSv1.2'});
 }catch{throw Error('TLS sertifikası adresle, tarihle veya özel anahtarla eşleşmiyor.')}
 return {cert,key,minVersion:'TLSv1.2'};
}
function createBridge({env=process.env,fetchImpl=globalThis.fetch,now=Date.now}={}){
 const config=settings(env),ssl=certificate(env,config),handle=createLlm({env,fetchImpl,now});
 const server=https.createServer({...ssl,headersTimeout:10000,requestTimeout:15000,keepAliveTimeout:3000,maxHeaderSize:8192},(req,res)=>{
  const send=(status,body)=>{
   if(res.headersSent||res.destroyed)return;
   res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});
   res.end(JSON.stringify(body));
  };
  if(req.headers.host!==config.host){req.resume();return send(403,{error:'HTTPS adresi eşleşmiyor.'})}
  if(!ROUTES.has(req.url)){req.resume();return send(404,{error:'Yalnız mobil LLM uç noktaları açık.'})}
  if(req.headers.origin||req.headers['sec-fetch-site']||Object.keys(req.headers).some(k=>k.startsWith('x-pod-')||k.startsWith('x-forwarded-'))){req.resume();return send(403,{error:'Yalnız doğrudan native mobil bağlantı.'})}
  Promise.resolve(handle(req,send,config.origin,true)).catch(()=>send(500,{error:'Mobil model isteği başarısız.'}));
 });
 server.maxConnections=32;server.maxHeadersCount=32;server.maxRequestsPerSocket=10;
 server.on('checkContinue',(req,res)=>{res.writeHead(417,{'Connection':'close'});res.end()});
 server.on('clientError',(_,socket)=>socket.destroy());
 return {server,config};
}
if(require.main===module){
 try{
  if(process.argv.slice(2).some(x=>x!=='--check'))throw Error('Yalnız --check desteklenir.');
  const {server,config}=createBridge();
  if(process.argv.includes('--check'))console.log('Yapılandırma ve TLS eşleşmesi geçerli. Model çağrısı yapılmadı; telefon güven zinciri henüz doğrulanmadı.');
  else{
   server.once('error',()=>{console.error('Mobil HTTPS dinleme başlatılamadı. Adres, port ve yetkiyi kontrol et.');process.exitCode=1});
   server.listen(config.port,config.bind,()=>console.log('POD Studio mobil köprüsü: '+config.origin+' (yalnız özel ağ; model testi henüz yapılmadı)'));
  }
 }catch(e){console.error(e.message);process.exitCode=1}
}
module.exports={privateBind,settings,certificate,createBridge};
