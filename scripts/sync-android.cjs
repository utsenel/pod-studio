'use strict';
// The web HTML is the single source of truth. Keep the native file-export bridge separate.
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const BRIDGE="let androidExportBusy=false;async function download(blob,name){if(!window.PodAndroid){toast('Dosya kaydı için Android System WebView güncellemesi gerekli.');return;}if(androidExportBusy){toast('Önceki dosya hazırlanıyor.');return;}androidExportBusy=true;let started=false;const send=(obj)=>new Promise((resolve,reject)=>{let timer=setTimeout(()=>{window.PodAndroid.onmessage=null;reject(Error('Dosya bağlantısı zaman aşımı'));},10000);window.PodAndroid.onmessage=e=>{clearTimeout(timer);window.PodAndroid.onmessage=null;if(e.data==='ok')resolve();else reject(Error('Dosya kaydı başlatılamadı.'));};try{window.PodAndroid.postMessage(JSON.stringify(obj));}catch(e){clearTimeout(timer);window.PodAndroid.onmessage=null;reject(e);}});try{await send({op:'start',name,mime:blob.type,size:blob.size});started=true;for(let offset=0;offset<blob.size;offset+=98304){const b=new Uint8Array(await blob.slice(offset,offset+98304).arrayBuffer());let str='';for(let i=0;i<b.length;i++)str+=String.fromCharCode(b[i]);await send({op:'chunk',data:btoa(str)});}await send({op:'finish'});started=false;}catch(e){if(started)try{await send({op:'cancel'});}catch{}toast(e.message||'Dosya kaydedilemedi.');}finally{androidExportBusy=false;}}";
function once(s,a,b){if(s.split(a).length!==2)throw Error('Android sync anchor changed: '+a.slice(0,100));return s.replace(a,b)}
function generate(web){
 let s=once(web,'<div class="card" id="homeInstallCard"','<div hidden class="card" id="homeInstallCard"');
 s=s.replaceAll(' target="_blank"','');
 const start=s.indexOf('function download(blob,name){'),end=s.indexOf('function jsonDownload',start);
 if(start<0||end<0||s.indexOf('function download(blob,name){',start+1)!==-1)throw Error('Browser download anchor changed');
 s=s.slice(0,start)+BRIDGE+s.slice(end);
 s=once(s,'<p class="muted">HTTPS üzerinden yayınlandığında Android Chrome → ⋮ → Ana ekrana ekle / Uygulamayı yükle.</p>','<p class="muted">Android yerel uygulaması. Taslaklar cihazda saklanır; JSON yedeğini güvenli bir yerde tut.</p>');
 const begin=s.indexOf("let deferred,installBusy=false"),finish=s.indexOf('bootStorage();',begin);
 if(begin<0||finish<0||s.indexOf('bootStorage();',finish+1)!==-1)throw Error('Installation anchor changed');
 s=s.slice(0,begin)+"$('pwaStatus').textContent='Android uygulaması · yerel çalışma';$('install').hidden=true;$('homeInstallCard').hidden=true;$('mode').textContent='Android / çevrimdışı';\n"+s.slice(finish);
 return s;
}
if(require.main===module){
 const output=path.join(root,'android/app/src/main/assets/index.html');
 const generated=generate(fs.readFileSync(path.join(root,'index.html'),'utf8'));
 if(process.argv.includes('--check')){
  if(fs.readFileSync(output,'utf8')!==generated)throw Error('Android HTML out of date: node scripts/sync-android.cjs');
 }else fs.writeFileSync(output,generated);
}
module.exports={generate};
