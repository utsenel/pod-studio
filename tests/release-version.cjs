'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
test('version metadata, HTML, APK and PWA cache agree; mobile update check stays web-only',()=>{
 const v=JSON.parse(read('version.json')).version;assert.match(v,/^0\.\d+$/);
 const html=read('index.html'),android=read('android/app/src/main/assets/index.html'),sw=read('sw.js');
 assert.ok(html.includes("const APP_VERSION='"+v+"'"));assert.ok(html.includes('Kişisel mağaza asistanı · v'+v));
 assert.ok(android.includes('Kişisel mağaza asistanı · v'+v));assert.ok(!android.includes('const APP_VERSION='));
 assert.ok(read('android/app/build.gradle').includes("versionName '"+v+"'"));assert.ok(sw.includes("PREFIX+'v"+v.slice(2)+"'"));assert.ok(!sw.includes('version.json'));assert.ok(sw.includes("cache:'reload'"));
});
test('optional backend serves real version JSON without cache or credentials',async()=>{
 const {createServer}=require('../backend/server.cjs');const server=createServer({llmEnv:{}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const r=await fetch('http://127.0.0.1:'+server.address().port+'/version.json');assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-store');assert.deepEqual(await r.json(),JSON.parse(read('version.json')))}finally{await new Promise(r=>server.close(r))}
});

test('initial update status is derived from APP_VERSION, not stale static markup',()=>{
 const html=read('index.html'),version=JSON.parse(read('version.json')).version;
 assert.match(html,/<p class="status" id="updateStatus" role="status">Sürüm bilgisi hazırlanıyor…<\/p>/);
 const begin=html.indexOf('const APP_VERSION='),end=html.indexOf("$('pwaUpdateCard').hidden",begin);
 assert.ok(begin>=0&&end>begin);
 const state={textContent:''};new Function('$',html.slice(begin,end))(id=>{assert.equal(id,'updateStatus');return state});
 assert.equal(state.textContent,'Sürüm v'+version+' · Henüz kontrol edilmedi.');
 const mobile=read('tests/mobile-browser.cjs');assert.ok(mobile.includes("const nextVersion='0.'+(Number(version.slice(2))+1)"));assert.ok(mobile.includes("version=JSON.parse(fs.readFileSync(path.join(root,'version.json')"));
});


test('verified Android artifact expires even when the PWA stays open',()=>{
 const html=read('index.html');const start=html.indexOf('function refreshVerifiedApk('),end=html.indexOf('\nrefreshVerifiedApk();',start);
 const nodes={verifiedApk:{},verifiedApkNote:{}};const refresh=new Function('$',html.slice(start,end)+';return refreshVerifiedApk')(id=>nodes[id]);
 const expiry=Date.parse('2026-12-23T03:37:45Z');
 for(const [now,valid] of [[expiry-1,true],[expiry,false],[expiry+1,false]]){assert.equal(refresh(now),valid);assert.equal(nodes.verifiedApk.hidden,!valid);assert.equal(nodes.verifiedApkNote.hidden,!valid)}
 assert.ok(html.includes("document.addEventListener('visibilitychange',()=>refreshVerifiedApk())"));assert.ok(html.includes("window.addEventListener('focus',()=>refreshVerifiedApk())"));assert.ok(html.includes("event.preventDefault();$('apkBuildLink').focus()"));
});

test('installed Android manual PWA retains the APK route without suggesting PWA reinstallation',()=>{
 const html=read('index.html'),start=html.indexOf('function showInstallStatus(){'),end=html.indexOf("window.addEventListener('beforeinstallprompt'",start);
 assert.ok(start>=0&&end>start);
 const source=html.slice(start,end);
 for(const [active,manual,ua,hidden] of [[true,true,'Android',false],[true,true,'iPhone',true],[true,false,'Android',true],[false,true,'Android',false],[false,false,'Android',false]]){
  const nodes={},$=id=>nodes[id]??={};
  new Function('$','installed','manualOnly','navigator','window','location','pwaStatus','installOutcome','installBusy','deferred','workerState',source+';showInstallStatus()')($,()=>active,manual,{userAgent:ua},{isSecureContext:true},{protocol:'https:'},$('pwaStatus'),'',false,null,'etkin');
  assert.equal(nodes.homeInstallCard.hidden,hidden);assert.equal(nodes.homeInstallHelp.hidden,active);assert.equal(nodes.homeInstallTitle.textContent,active&&manual&&ua==='Android'?'Android uygulamasına geç':'Telefonuna yükle');assert.equal(nodes.homeInstall.hidden,true);
 }
 const android=read('android/app/src/main/assets/index.html');assert.ok(android.includes("$('homeInstallCard').hidden=true"));assert.ok(!android.includes('function showInstallStatus'));
});

test('specific native product return is one-shot, preserves the task and refuses a changed draft',()=>{
 const html=read('index.html'),begin=html.indexOf('let resumeProduct=null;'),end=html.indexOf("if(nativeLlm){\\n for(const kind".replace('\\n','\n'),begin);
 assert.ok(begin>=0&&end>begin);
 for(const kind of ['Art','Seo'])for(const changed of [false,true]){
  const project={id:1},button={hidden:true},opened=[],messages=[];let active=project;
  const offer=new Function('$','current','openProductTool','llmStatus',html.slice(begin,end)+';return offerProductResume')(()=>button,()=>active,k=>opened.push(k),m=>messages.push(m));
  offer(kind,project);assert.equal(button.hidden,false);assert.match(button.textContent,kind==='Art'?/grafiğine/:/ilanına/);
  if(changed)active={id:2};button.onclick();assert.equal(button.hidden,true);assert.deepEqual(opened,changed?[]:[kind]);assert.equal(messages.length,changed?1:0);button.onclick();assert.deepEqual(opened,changed?[]:[kind]);
 }
});

test('connection recovery offers a return even before a provider is configured',()=>{
 const html=read('index.html'),start=html.indexOf('function directModel('),end=html.indexOf('function hideDirectArt',start);
 assert.ok(start>=0&&end>start);
 for(const kind of ['Art','Seo'])for(const native of [false,true])for(const ready of [false,true]){
  const project={id:1},status={},calls=[],option={value:'openrouter',dataset:{model:'fixture'},textContent:'Fixture'};
  const nodes={llmProvider:{selectedOptions:ready?[option]:[]},llmSettings:{scrollIntoView:()=>calls.push('scroll')}};
  const model=new Function('$','llmReady','nativeLlm','llmEligible','llmStatus','offerProductResume','go',html.slice(start,end)+';return directModel')(id=>nodes[id],ready,native,!native,m=>calls.push('status'),(k,p)=>{assert.equal(k,kind);assert.equal(p,project);calls.push('resume')},p=>{assert.equal(p,'connect');calls.push('go')});
  const result=model(status,kind,project);
  if(ready){assert.deepEqual(result,{provider:'openrouter',model:'fixture',label:'Fixture'});assert.deepEqual(calls,[])}
  else{assert.equal(result,null);assert.deepEqual(calls,['status','resume','go','scroll']);assert.ok(status.textContent)}
 }
 assert.match(html,/<\/div><\/div><button class="btn primary" id="llmResumeProduct" type="button" hidden><\/button><label>Görev/);
 assert.ok(html.includes("directModel(status,'Art',source)"));
 assert.ok(html.includes("directModel(status,'Seo',target)"));
});

test('PWA update never discards an unapproved direct AI preview',async()=>{
 const html=read('index.html'),start=html.indexOf("$('applyUpdate').onclick="),end=html.indexOf('const pwaStatus=',start);
 assert.ok(start>=0&&end>start);
 for(const kind of ['art','seo'])for(const phase of ['before','save','worker','none']){
  const nodes={applyUpdate:{},llmPrompt:{value:''},llmAnswer:{value:''}},messages=[];let reloads=0,confirmations=0;
  const run=new Function('$','phase','kind','updateMessage','location','confirm',`
   let updateBusy=false,updateAvailable=true,llmBusy=false,llmListingSaving=false,llmDesignSaving=false,catalogBusy=false,unsaved=false,blockedStore=false,db={},directArtPending=null,directSeoPending=null;
   const document={querySelector:()=>({inert:false})},updateButtons=()=>{};
   const preview=()=>{if(kind==='art')directArtPending={};else directSeoPending={}};
   let saveTail=phase==='save'?Promise.resolve().then(()=>{preview();saveTail=null}):null;
   if(phase==='before')preview();
   const navigator={serviceWorker:{getRegistration:async()=>({update:async()=>{if(phase==='worker')preview()}})}};
   `+html.slice(start,end)+`;return $('applyUpdate').onclick()`);
  await run(id=>nodes[id],phase,kind,m=>messages.push(m),{reload:()=>reloads++},()=>{confirmations++;return true});
  assert.equal(reloads,phase==='none'?1:0);
  assert.equal(confirmations,['worker','none'].includes(phase)?1:0);
  if(phase!=='none')assert.match(messages.at(-1),/önizlemesi var/);
 }
});
