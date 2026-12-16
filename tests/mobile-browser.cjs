'use strict';
// Real Chromium mobile viewport; synthetic data only. No external traffic or paid API calls.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),prefix='/pod-studio/';
const files={'':'index.html','index.html':'index.html','sw.js':'sw.js','version.json':'version.json','manifest.webmanifest':'manifest.webmanifest','icon-192.png':'icon-192.png','icon-512.png':'icon-512.png'};
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png'};
const version=JSON.parse(fs.readFileSync(path.join(root,'version.json'),'utf8')).version;
const nextVersion='0.'+(Number(version.slice(2))+1);
async function main(){
 let simulatedNext=false;
 const server=http.createServer((req,res)=>{const relative=new URL(req.url,'http://localhost').pathname.slice(prefix.length);if(!req.url.startsWith(prefix)||!Object.hasOwn(files,relative)){res.writeHead(404);return res.end()}const file=files[relative];res.writeHead(200,{'Content-Type':mime[path.extname(file)],'Cache-Control':'no-store'});let content=fs.readFileSync(path.join(root,file));if(simulatedNext&&file==='version.json')content=Buffer.from(JSON.stringify({version:nextVersion}));if(simulatedNext&&file==='index.html')content=Buffer.from(content.toString().replaceAll('Kişisel mağaza asistanı · v'+version,'Kişisel mağaza asistanı · v'+nextVersion).replace("const APP_VERSION='"+version+"'","const APP_VERSION='"+nextVersion+"'"));if(simulatedNext&&file==='sw.js')content=Buffer.from(content.toString().replace("PREFIX+'v"+version.slice(2)+"'","PREFIX+'v"+nextVersion.slice(2)+"'"));res.end(content)});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
 browser=await chromium.launch({headless:true});const address='http://127.0.0.1:'+server.address().port+prefix;
 // New mobile-first product entry: separate workspaces at three narrow widths.
 for(const width of [320,360,412]){
  const fresh=await browser.newContext({viewport:{width,height:800},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  try{
   let modelCalls=0;
   await fresh.route('**/*',r=>{if(r.request().url().includes('/api/llm/'))modelCalls++;return r.request().url().startsWith(address)?r.continue():r.abort()});
   const page=await fresh.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(address);await page.waitForFunction(()=>document.querySelector('#globalSaveStatus').textContent.includes('IndexedDB'));
   assert.match(await page.locator('#quickProductMode').innerText(),/Web: ChatGPT/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'quick entry overflow '+width);
   await page.locator('#startNewAi').click();assert.ok(await page.locator('#home').isVisible());
   await page.locator('#quickTheme').fill('  Botanical garden  ');await page.locator('#quickAudience').fill('Garden lovers');await page.locator('#quickType').selectOption('mug');
   await page.locator('#startNewAi').click();await page.locator('#studio').waitFor({state:'visible'});
   assert.equal(await page.locator('[data-field=theme]').inputValue(),'Botanical garden');
   assert.equal(await page.locator('[data-field=audience]').inputValue(),'Garden lovers');assert.equal(await page.locator('[data-field=type]').inputValue(),'mug');
   assert.equal(await page.locator('[data-field=text]').inputValue(),'');assert.ok(await page.locator('#artNext').isHidden());
   assert.equal(Number(await page.locator('[data-field=price]').inputValue()),0);assert.equal(Number(await page.locator('[data-field=production]').inputValue()),0);
   assert.ok(await page.locator('#directArt').isVisible());assert.equal(await page.evaluate(()=>document.activeElement.id),'directArt');assert.equal(modelCalls,0);
   await page.reload();await page.waitForFunction(()=>document.querySelector('#globalSaveStatus').textContent.includes('IndexedDB'));
   assert.equal(await page.locator('#projects .listitem').count(),2);assert.match(await page.locator('#projects').innerText(),/İlk ürünüm/);
   await page.locator('#start').click();assert.equal(await page.locator('[data-field=theme]').inputValue(),'Botanical garden');
   assert.ok(await page.locator('#artNext').isHidden());
   await page.locator('[data-field=text]').fill('GROW SLOW');await page.locator('#artNext').waitFor({state:'visible'});await page.waitForFunction(()=>!document.querySelector('#artMockup').disabled);
   await page.locator('[data-field=text]').fill('   ');assert.ok(await page.locator('#artNext').isHidden());
   assert.equal(modelCalls,0);
   assert.deepEqual(errors,[]);
  }finally{await fresh.close()}
 }
 console.log('Mobile quick product entry: 320/360/412px, empty draft, zero model requests, reload, source preservation passed.');
 const ctx=await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true,deviceScaleFactor:2,acceptDownloads:true});
 await ctx.route('**/*',route=>route.request().url().startsWith(address)?route.continue():route.abort());
 const p=await ctx.newPage();let errors=[];p.on('pageerror',e=>errors.push(e.message));
 const nav=id=>p.locator('.nav [data-go="'+id+'"]').click();
 const saved=()=>p.waitForFunction(()=>document.querySelector('#globalSaveStatus').textContent.includes('IndexedDB'));
 await p.goto(address);await saved();await p.waitForFunction(()=>!!navigator.serviceWorker.controller);assert.equal(await p.locator('#installAddress').inputValue(),address);assert.equal(await p.locator('#updateStatus').textContent(),'Sürüm v'+version+' · Henüz kontrol edilmedi.');
 // The expected URL and expiration come from the verified main artifact, not from the tested DOM.
 const verifiedApkUrl='https://github.com/utsenel/pod-studio/actions/runs/49711171267/artifacts/16959612567',verifiedApkExpiry='2026-12-23T03:37:45Z';
 assert.equal(await p.locator('#verifiedApk').getAttribute('href'),verifiedApkUrl);assert.equal(await p.locator('#verifiedApk').isVisible(),Date.now()<Date.parse(verifiedApkExpiry));
 assert.ok(fs.readFileSync(path.join(root,'README.md'),'utf8').includes(verifiedApkUrl),'README APK link is stale');
 assert.ok(fs.readFileSync(path.join(root,'android/app/src/main/assets/index.html'),'utf8').includes(verifiedApkUrl),'Android APK link is stale');
 assert.match(await p.locator('#verifiedApkNote').textContent(),/v0\.57 \(main, 97bfd74\)/);
 await nav('research');
 const observations=[{word:'Garden gift',searches:100,competition:20,source:'marketplace',scope:'US',date:'2026-10-31'},{word:'Garden gift',searches:300,competition:30,source:'marketplace',scope:'US',date:'2026-11-30'},{word:'Flower gift',searches:500,competition:100,source:'marketplace',scope:'US',date:'2026-11-30'}];
 p.once('dialog',d=>d.accept());await p.locator('#kwImport').setInputFiles({name:'research.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({schema:'pod-studio-research-v1',observations}))});await p.waitForFunction(()=>document.querySelector('#kwSummary').textContent.includes('2 / 2'));await saved();
 await p.locator('#kwSort').selectOption('opportunity');assert.match(await p.locator('#keywords .listitem').first().innerText(),/Garden gift/);assert.match(await p.locator('#keywords .listitem').first().innerText(),/Fırsat önceliği 1/);assert.match(await p.locator('#keywords .listitem').first().innerText(),/Maliyet kanıtı yok/);
 await p.locator('#kwFilter').fill('garden');assert.equal(await p.locator('#keywords .listitem').count(),1);
 await p.locator('#keywords details summary').click();assert.match(await p.locator('#keywords details').innerText(),/2026-10-31/);assert.match(await p.locator('#keywords').innerText(),/200\.0%/);
 await p.locator('#kwFilter').fill('');await p.locator('#kwSort').selectOption('searches');assert.match(await p.locator('#keywords .listitem').first().innerText(),/Flower gift/);
 // Explicit research context never sends an API call or includes another keyword.
 await p.locator('#keywords .listitem').filter({hasText:'Garden gift'}).getByRole('button',{name:'Fikir oluştur'}).click();
 await p.locator('#ideaAudience').fill('gardeners');await p.locator('#createIdea').click();await saved();
 assert.match(await p.locator('#briefTrend').textContent(),/200\.0%/);
 await p.locator('#briefSeoAI').click();assert.equal(await p.locator('#llmTask').inputValue(),'seo');
 const researchPrompt=await p.locator('#llmPrompt').inputValue();assert.match(researchPrompt,/Research context JSON:/);assert.match(researchPrompt,/"percentChange":200/);assert.ok(!researchPrompt.includes('Flower gift'));assert.ok(await p.locator('#llmApiControls').isHidden());
 await p.locator('#llmPrompt').fill('');await nav('studio');await p.locator('#briefDesignAI').click();assert.equal(await p.locator('#llmTask').inputValue(),'ideas');await p.locator('#llmPrompt').fill('');
 const portfolioDesign={ideas:[{name:'Portfolio garden',text:'ORIGINAL GARDEN',style:'minimal',ink:'#ffffff',base:'#123456'}]};
 await p.locator('#llmAnswer').fill(JSON.stringify(portfolioDesign));await p.locator('#llmPreviewDesign').click();await p.locator('#llmDesignConfirm').check();await p.locator('#llmApplyDesign').click();await saved();
 assert.ok(await p.locator('#home').isVisible());assert.match(await p.locator('#portfolioStatus').textContent(),/2 taslak · 1 tasarım var/);assert.equal(await p.locator('#projects .listitem').count(),2);
 const queueKey=await p.locator('#portfolioFilter').inputValue();assert.match(await p.locator('#portfolioQueueStatus').innerText(),/1 SEO bekliyor/);
 await p.locator('#campaignTarget').fill('6');await p.locator('#campaignSave').click();await saved();
 await p.reload();await saved();await p.locator('#portfolioFilter').selectOption(queueKey);assert.match(await p.locator('#portfolioQueueStatus').innerText(),/1 SEO bekliyor/);
 assert.equal(await p.locator('#campaignTarget').inputValue(),'6');assert.match(await p.locator('#campaignStatus').textContent(),/1\/6 benzersiz metin/);
 assert.match(await p.locator('#campaignWorkflowStatus').innerText(),/1 SEO/);await p.locator('#campaignWorkflowNext').click();assert.ok(await p.locator('#connect').isVisible());assert.match(await p.locator('#llmPrompt').inputValue(),/ORIGINAL GARDEN/);await p.locator('#llmPrompt').fill('');await nav('home');
 await p.locator('#campaignNext').click();assert.match(await p.locator('#llmPrompt').inputValue(),/exactly 5 NEW/);assert.match(await p.locator('#llmPrompt').inputValue(),/ORIGINAL GARDEN/);assert.ok(await p.locator('#llmApiControls').isHidden());await p.locator('#llmAnswer').fill(JSON.stringify({ideas:[{name:'Checkpoint only',text:'NEW GARDEN JOY',style:'bold',ink:'#ffffff',base:'#123456'}]}));await p.locator('#campaignCheckpointSave').click();await saved();await p.reload();await saved();await nav('home');await p.locator('#portfolioFilter').selectOption(queueKey);assert.ok(await p.locator('#campaignResume').isVisible());assert.match(await p.locator('#campaignWorkflowNext').textContent(),/Kayıtlı tasarım/);await p.locator('#campaignWorkflowNext').click();assert.ok(await p.locator('#llmDesignPreview').isVisible());assert.match(await p.locator('#llmAnswer').inputValue(),/NEW GARDEN JOY/);assert.ok(await p.locator('#llmApplyDesign').isDisabled());await p.locator('#llmPrompt').fill('');await nav('home');
 await p.locator('#portfolioNext').click();assert.ok(await p.locator('#connect').isVisible());assert.ok((await p.locator('#llmPrompt').inputValue()).includes('ORIGINAL GARDEN'));
 await p.locator('#llmPrompt').fill('');await nav('home');
 await p.locator('#portfolioSeo').click();assert.equal(await p.locator('#llmBatchChoices input:checked').count(),1);assert.match(await p.locator('#llmBatchChoices label').filter({has:p.locator('input:checked')}).textContent(),/Portfolio garden/);
 await p.locator('#llmBatchPrepare').click();await p.locator('#llmAnswer').fill(JSON.stringify({listings:[{slot:1,title:'Checkpoint garden',description:'Original typography garden gift',tags:['garden','gift']}]}));await p.locator('#llmBatchPreviewButton').click();assert.ok(await p.locator('#seoCheckpointSave').isVisible());await p.locator('#seoCheckpointSave').click();await saved();await p.reload();await saved();await nav('home');await p.locator('#portfolioFilter').selectOption(queueKey);assert.match(await p.locator('#campaignWorkflowNext').textContent(),/Kayıtlı SEO/);await p.locator('#campaignWorkflowNext').click();assert.ok(await p.locator('#connect').isVisible());assert.ok(await p.locator('#llmBatchPreview').isVisible());assert.match(await p.locator('#llmBatchCards').textContent(),/Checkpoint garden/);assert.ok(await p.locator('#llmBatchApply').isDisabled());p.once('dialog',d=>d.accept());await p.locator('#seoCheckpointDiscard').click();await saved();assert.ok(await p.locator('#seoCheckpointCard').isHidden());await p.locator('#llmPrompt').fill('');await p.locator('#llmAnswer').fill('');
 await nav('research');await p.locator('#keywords .listitem').filter({hasText:'Garden gift'}).getByRole('button',{name:'Portföyü aç'}).click();assert.equal(await p.locator('#projects .listitem').count(),2);
 await p.locator('#projects .listitem').filter({hasText:'Garden gift –'}).getByRole('button',{name:'Aç',exact:true}).click();await saved();await nav('connect');await p.locator('#llmAnswer').fill(JSON.stringify(portfolioDesign));await p.locator('#llmPreviewDesign').click();await p.locator('#llmDesignConfirm').check();await p.locator('#llmApplyDesign').click();assert.match(await p.locator('#llmDesignStatus').textContent(),/zaten kayıtlı/);
 await p.locator('#llmAnswer').fill('');await p.locator('#llmPrompt').fill('');
 await nav('home');await p.locator('#portfolioFilter').selectOption('');await p.locator('#newProject').click();await p.locator('[data-field=name]').fill('Mobil regresyon');await p.locator('[data-field=theme]').fill('Original garden theme');await saved();
 await p.locator('#designLlm').click();assert.equal(await p.locator('#llmTask').inputValue(),'ideas');assert.match(await p.locator('#llmPrompt').inputValue(),/Original garden theme/);assert.ok(await p.locator('#llmApiControls').isHidden());assert.ok(await p.locator('#llmCheck').isDisabled());assert.ok(await p.locator('#pwaApiGuide').isVisible());
 await p.locator('#llmPrompt').fill('Keep this manual prompt');await nav('listing');p.once('dialog',d=>d.dismiss());await p.locator('#seoLlm').click();assert.ok(await p.locator('#listing').isVisible());
 await nav('connect');assert.equal(await p.locator('#llmPrompt').inputValue(),'Keep this manual prompt');await p.locator('#llmPrompt').fill('');await nav('listing');await p.locator('#seoLlm').click();assert.equal(await p.locator('#llmTask').inputValue(),'seo');

 assert.match(await p.locator('#llmPrompt').inputValue(),/JSON object/);
 await p.locator('#llmAnswer').fill('invalid');await p.locator('#llmPreviewListing').click();assert.ok(await p.locator('#llmListingPreview').isHidden());
 const aiListing={title:'Garden AI draft',description:'Original garden design, review details.',tags:['garden','gift']};
 await p.locator('#llmAnswer').fill(JSON.stringify(aiListing));await p.locator('#llmPreviewListing').click();assert.ok(await p.locator('#llmApplyListing').isDisabled());assert.equal(await p.locator('#llmListingTitle').inputValue(),aiListing.title);
 await p.locator('#llmListingConfirm').check();await p.locator('#llmAnswer').fill(JSON.stringify({...aiListing,title:'Changed'}));assert.ok(await p.locator('#llmListingPreview').isHidden());
 await nav('listing');await p.locator('[data-field=reviewed]').check();await saved();await nav('connect');
 await p.locator('#llmAnswer').fill(JSON.stringify(aiListing));await p.locator('#llmPreviewListing').click();await p.locator('#llmListingConfirm').check();await p.locator('#llmApplyListing').click();await saved();
 assert.ok(await p.locator('#listing').isVisible());assert.equal(await p.locator('[data-field=title]').inputValue(),aiListing.title);assert.equal(await p.locator('[data-field=tags]').inputValue(),'garden, gift');assert.ok(!(await p.locator('[data-field=reviewed]').isChecked()));

 await nav('listing');await p.locator('[data-field=rights]').check();await saved();await nav('connect');
 const aiDesign={ideas:[{name:'AI garden variant',text:'GROW\nSLOW',style:'minimal',ink:'#ffffff',base:'#123456'},{name:'Alternative',text:'PLANT JOY',style:'bold',ink:'#123456',base:'#ffffff'}]};
 await p.locator('#llmAnswer').fill(JSON.stringify(aiDesign));await p.locator('#llmPreviewDesign').click();assert.ok(await p.locator('#llmApplyDesign').isDisabled());await p.locator('#llmDesignConfirm').check();await p.locator('#llmDesignChoice').selectOption('1');assert.ok(await p.locator('#llmApplyDesign').isDisabled());await p.locator('#llmDesignChoice').selectOption('0');await p.locator('#llmDesignConfirm').check();await p.locator('#llmApplyDesign').click();await saved();
 assert.ok(await p.locator('#studio').isVisible());assert.equal(await p.locator('[data-field=name]').inputValue(),'AI garden variant');assert.equal(await p.locator('[data-field=text]').inputValue(),'GROW\nSLOW');assert.ok(await p.locator('[data-field=ai]').isChecked());
 // Exercise real canvas exports for the new AI draft, not just the parser.
 const artInfo=await p.locator('#artInfo').textContent(),dims=artInfo.match(/PNG: (\d+) × (\d+) px/);assert.ok(dims);
 const png=async(id,w,h)=>{const pending=p.waitForEvent('download');await p.locator(id).click();const file=await pending;const b=fs.readFileSync(await file.path());assert.ok(b.length>100);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(b.readUInt32BE(16),w);assert.equal(b.readUInt32BE(20),h)};
 await png('#downloadArt',Number(dims[1]),Number(dims[2]));await png('#downloadMockup',650,650);
 await nav('listing');assert.ok(!(await p.locator('[data-field=rights]').isChecked()));
assert.equal(Number(await p.locator('[data-field=price]').inputValue()),0);
 await nav('home');const oldRow=p.locator('#projects .listitem').filter({hasText:'Mobil regresyon'});await oldRow.getByRole('button',{name:'Aç',exact:true}).click();await saved();assert.equal(await p.locator('[data-field=name]').inputValue(),'Mobil regresyon');await nav('listing');assert.ok(await p.locator('[data-field=rights]').isChecked());
 // Batch AI creation: review both designs, reset consent on selection, preserve the source.
 await nav('connect');const batchDesign={ideas:[{name:'Batch alpha',text:'SEED JOY',style:'minimal',ink:'#ffffff',base:'#123456'},{name:'Batch beta',text:'ROOT DEEP',style:'bold',ink:'#123456',base:'#ffffff'}]};
 await p.locator('#llmAnswer').fill(JSON.stringify(batchDesign));await p.locator('#llmPreviewDesign').click();await p.locator('#llmDesignConfirm').check();await p.locator('#llmDesignChoice').selectOption('all');assert.ok(await p.locator('#llmApplyDesign').isDisabled());assert.ok(await p.locator('#llmDesignBatchPreview').isVisible());assert.match(await p.locator('#llmDesignBatchPreview').textContent(),/Batch alpha.*Batch beta/s);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 await p.locator('#llmDesignConfirm').check();await p.locator('#llmApplyDesign').click();await saved();assert.ok(await p.locator('#home').isVisible());assert.equal(await p.locator('#projects .listitem').filter({hasText:'Batch alpha'}).count(),1);assert.equal(await p.locator('#projects .listitem').filter({hasText:'Batch beta'}).count(),1);
 await oldRow.getByRole('button',{name:'Aç',exact:true}).click();await saved();
 // Batch SEO: only selected drafts change; response order is not selection order.
 await nav('connect');await p.locator('#llmBatchSelect').click();
 await p.locator('#llmBatchChoices label').filter({hasText:'Mobil regresyon'}).locator('input').uncheck();
 await p.locator('#llmBatchChoices label').filter({hasText:'Batch alpha'}).locator('input').check();
 await p.locator('#llmBatchChoices label').filter({hasText:'Batch beta'}).locator('input').check();
 p.once('dialog',d=>d.accept());await p.locator('#llmBatchPrepare').click();assert.match(await p.locator('#llmPrompt').inputValue(),/"slot":1/);
 const batchListing={listings:[{slot:2,title:'Root draft',description:'Review details',tags:['root']},{slot:1,title:'Seed draft',description:'Review details',tags:['seed']}]};
 await p.locator('#llmAnswer').fill(JSON.stringify(batchListing));await p.locator('#llmBatchPreviewButton').click();assert.ok(await p.locator('#llmBatchPreview').isVisible());assert.ok(await p.locator('#llmBatchApply').isDisabled());assert.match(await p.locator('#llmBatchCards').textContent(),/Batch alpha.*Seed draft.*Batch beta.*Root draft/s);
 await p.locator('#llmBatchConfirm').check();await p.locator('#llmAnswer').fill(JSON.stringify(batchListing)+' ');assert.ok(await p.locator('#llmBatchPreview').isHidden());await p.locator('#llmBatchPreviewButton').click();await p.locator('#llmBatchConfirm').check();await p.locator('#llmBatchApply').click();await saved();assert.ok(await p.locator('#home').isVisible());
 for(const id of ['home','research','studio','listing','connect']){await nav(id);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'mobile overflow '+id)}
 await nav('home');const backupPromise=p.waitForEvent('download');await p.locator('#backup').click();const backup=await backupPromise;const original=JSON.parse(fs.readFileSync(await backup.path(),'utf8'));assert.ok(original.projects.some(x=>x.name==='Mobil regresyon'&&x.title==='Garden AI draft'&&!x.reviewed));assert.ok(original.projects.some(x=>x.name==='AI garden variant'&&x.ai&&!x.rights&&x.price===0&&x.text==='GROW\nSLOW'));
 assert.ok(['Batch alpha','Batch beta'].every(name=>original.projects.some(x=>x.name===name&&x.ai&&!x.rights&&!x.reviewed&&!x.partner&&x.price===0)));assert.equal(new Set(original.projects.map(x=>x.id)).size,original.projects.length);assert.ok(original.projects.some(x=>x.name==='Batch alpha'&&x.title==='Seed draft'&&!x.reviewed));assert.ok(original.projects.some(x=>x.name==='Batch beta'&&x.title==='Root draft'&&!x.reviewed));
 await ctx.setOffline(true);await p.reload();await saved();await nav('studio');assert.equal(await p.locator('[data-field=name]').inputValue(),'Mobil regresyon');await ctx.setOffline(false);
 await nav('home');const replacement={projects:[{...original.projects[0],id:'replacement',name:'Restore regression'}],current:'replacement',keywords:[]};p.once('dialog',d=>d.accept());await p.locator('#restore').setInputFiles({name:'restore.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(replacement))});await p.waitForFunction(()=>document.querySelector('#projects').textContent.includes('Restore regression'));await saved();
 await p.locator('details').filter({has:p.getByText('Yedek yükleme öncesi kurtarma',{exact:true})}).locator('summary').click();const recoveryPromise=p.waitForEvent('download');await p.locator('#recoveryExport').click();const recovery=await recoveryPromise;const prior=JSON.parse(fs.readFileSync(await recovery.path(),'utf8'));assert.ok(prior.projects.some(x=>x.name==='Mobil regresyon'));
 // Selected export: only ready, visible drafts; selection changes revoke confirmation.
 await nav('listing');await p.locator('[data-field=title]').fill('Export ready draft');await p.locator('[data-field=description]').fill('Verified draft details');await p.locator('[data-field=tags]').fill('garden, gift');await p.locator('[data-field=price]').fill('24');
 await p.locator('[data-field=rights]').check();if(await p.locator('[data-field=partner]').isVisible())await p.locator('[data-field=partner]').check();await p.locator('[data-field=reviewed]').check();await saved();assert.match(await p.locator('#listingReadiness').textContent(),/Yerel kontrol tamam/);await p.locator('#seoQualityCard summary').click();assert.match(await p.locator('#seoQualityNotes').textContent(),/2\/13 etiket/);assert.match(await p.locator('#listingReadiness').textContent(),/Yerel kontrol tamam/);
 await nav('home');await p.locator('#batchExport').click();assert.ok(await p.locator('#batchDownload').isDisabled());await p.locator('#batchSelectAll').click();assert.match(await p.locator('#batchExportStatus').textContent(),/1 taslak/);
 await p.locator('#batchExportConfirm').check();await p.locator('#batchClearAll').click();assert.ok(await p.locator('#batchDownload').isDisabled());await p.locator('#batchSelectAll').click();await p.locator('#batchExportConfirm').check();await p.locator('#draftSearch').fill('no match');assert.ok(await p.locator('#batchExportPanel').isHidden());await p.locator('#draftSearch').fill('');
 await p.locator('#batchExport').click();await p.locator('#batchSelectAll').click();await p.locator('#batchExportConfirm').check();
 const exportedPromise=p.waitForEvent('download');await p.locator('#batchDownload').click();const exported=await exportedPromise;const selected=JSON.parse(fs.readFileSync(await exported.path(),'utf8'));assert.equal(selected.items.length,1);assert.equal(selected.items[0].title,'Export ready draft');assert.equal(selected.artwork_included,false);assert.equal(selected.status,'drafts_not_published');
 // Version check remains accessible and never reloads on its own.
 await nav('home');await p.locator('#checkUpdate').click();await p.waitForFunction(()=>document.querySelector('#updateStatus').textContent.includes('Yayımdaki güncel sürüm'));assert.ok(await p.locator('#applyUpdate').isHidden());
 await ctx.setOffline(true);await p.locator('#checkUpdate').click();await p.waitForFunction(()=>document.querySelector('#updateStatus').textContent.includes('Yayın doğrulanamadı'));assert.ok(await p.locator('#applyUpdate').isHidden());await ctx.setOffline(false);
 simulatedNext=true;await p.locator('#checkUpdate').click();await p.waitForFunction(v=>document.querySelector('#updateStatus').textContent.includes('v'+v+' yayınlandı'),nextVersion);assert.ok(await p.locator('#applyUpdate').isVisible());
 p.once('dialog',d=>d.dismiss());await p.locator('#applyUpdate').click();assert.ok(await p.locator('#updateStatus').textContent().then(x=>x.startsWith('Sürüm v'+version+' ·')));
 // A pending direct AI preview must block an explicit reload without confirmation.
 await p.evaluate(()=>{directArtPending={fixture:true}});await p.locator('#applyUpdate').click();await p.waitForFunction(()=>document.querySelector('#updateStatus').textContent.includes('önizlemesi var'));await p.evaluate(()=>{directArtPending=null;directSeoPending={fixture:true}});await p.locator('#applyUpdate').click();await p.waitForFunction(()=>document.querySelector('#updateStatus').textContent.includes('önizlemesi var'));await p.evaluate(()=>{directSeoPending=null});
 // A failed save must block an explicit reload.
 await p.evaluate(()=>{setUnsaved(true)});await p.locator('#applyUpdate').click();await p.waitForFunction(()=>document.querySelector('#updateStatus').textContent.includes('Kayıt doğrulanamadı'));await p.evaluate(()=>{setUnsaved(false)});
 p.once('dialog',d=>d.accept());await Promise.all([p.waitForNavigation(),p.locator('#applyUpdate').click()]);await saved();assert.equal(await p.locator('#updateStatus').textContent(),'Sürüm v'+nextVersion+' · Henüz kontrol edilmedi.');await nav('studio');assert.equal(await p.locator('[data-field=name]').inputValue(),'Restore regression');
 assert.deepEqual(errors,[]);await ctx.close();console.log('Mobile Chromium: PWA scope, APK link expiry, draft persistence offline, LLM navigation/consent, layout, backup and real IndexedDB restore passed.');
 }finally{await browser?.close();await new Promise(r=>server.close(r))}
}
main().catch(e=>{console.error(e);process.exitCode=1});
