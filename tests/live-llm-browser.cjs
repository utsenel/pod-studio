'use strict';
// Real mobile Chromium + real loopback backend, entirely synthetic upstream.
// No credentials from the environment and no paid/external network calls.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {createServer}=require('../backend/server.cjs');
const address='http://127.0.0.1:8787/';
async function main(){
 let clock=0,fail=false,calls=[];
 const server=createServer({token:null,llmEnv:{POD_OPENAI_API_KEY:'fixture-key',POD_OPENAI_MODEL:'fixture-model'},now:()=>clock+=4000,fetchImpl:async(url,opts)=>{
  assert.equal(url,'https://api.openai.com/v1/chat/completions');
  assert.equal(opts.headers.Authorization,'Bearer fixture-key');
  const prompt=JSON.parse(opts.body).messages[1].content;calls.push(prompt);
  if(fail)return Response.json({}, {status:401});
  let content;
  if(prompt==='POD_JSON_PROBE_V1. Connection test only. Return exactly this JSON object: {"status":"POD_OK"}. No markdown or other keys.')content=JSON.stringify({status:'POD_OK'});
  else if(prompt.includes('POD_VECTOR_ART_V1'))content=JSON.stringify({idea:{name:'Vector garden fixture',text:'GROW AND BLOOM',style:'bold',ink:'#ffffff',base:'#123456'},motif:[{kind:'ellipse',x:50,y:25,rx:13,ry:14,color:'#22aa44'},{kind:'line',x1:50,y1:37,x2:50,y2:90,width:4,color:'#995511'},{kind:'polygon',points:[[50,70],[20,40],[30,70]],color:'#22aa44'}]});
  else if(prompt.includes('POD_FLORA_DIRECTIONS_V1'))content=JSON.stringify({directions:[{layout:'specimen',color:0,flower:1,count:3,seed:112},{layout:'classic',color:1,flower:2,count:5,seed:488},{layout:'specimen',color:2,flower:0,count:7,seed:933}]});
  else if(prompt.includes('POD_SINGLE_LISTING_V1'))content=JSON.stringify({title:'Grow and bloom garden gift',description:'Garden theme with a geometric plant motif and lettering.',tags:['garden','plant gift']});
  else if(prompt.includes('exactly 1 NEW'))content=JSON.stringify({ideas:[{name:prompt.includes('SEED AND SUN')?'Fixture garden two':'Fixture garden',text:prompt.includes('SEED AND SUN')?'ROOT AND RAIN':'SEED AND SUN',style:'bold',ink:'#ffffff',base:'#123456'}]});
  else if(prompt.includes('numbered product'))content=JSON.stringify({listings:[{slot:1,title:prompt.includes('ROOT AND RAIN')?'Root and rain garden gift':'Seed and sun garden gift',description:'Original typography garden gift.',tags:['garden','gift']}]});
  else throw Error('unexpected test prompt');
  return Response.json({choices:[{message:{content}}],usage:{total_tokens:12}});
 }});
 await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(8787,'127.0.0.1',resolve)});
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  const ctx=await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  await ctx.route('**/*',r=>r.request().url().startsWith(address)?r.continue():r.abort());
  const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  const nav=id=>p.locator('.nav [data-go="'+id+'"]').click();
  const saved=()=>p.waitForFunction(()=>document.querySelector('#globalSaveStatus').textContent.includes('IndexedDB'));
  const status=pattern=>p.waitForFunction(pattern=>document.querySelector('#llmModelStatus').textContent.includes(pattern),pattern);
  await p.goto(address);await saved();await nav('connect');
  await p.locator('#llmPrompt').fill('Private draft fixture');
  await p.locator('#llmAnswer').fill('Previous answer fixture');
  await p.locator('#llmCheck').click();await p.locator('#llmProbe').waitFor({state:'visible'});
  assert.equal(calls.length,0);
  p.once('dialog',d=>d.dismiss());await p.locator('#llmProbe').click();assert.equal(calls.length,0);
  fail=true;p.once('dialog',d=>d.accept());await p.locator('#llmProbe').click();await status('Model testi başarısız');assert.equal(calls.length,1);
  fail=false;p.once('dialog',d=>d.accept());await p.locator('#llmProbe').click();await status('Bağlantı testi başarılı');assert.equal(calls.length,2);
  assert.ok(calls.every(c=>c==='POD_JSON_PROBE_V1. Connection test only. Return exactly this JSON object: {"status":"POD_OK"}. No markdown or other keys.'));
  assert.equal(await p.locator('#llmPrompt').inputValue(),'Private draft fixture');
  assert.equal(await p.locator('#llmAnswer').inputValue(),'Previous answer fixture');
  assert.ok(await p.locator('#llmSend').isDisabled());
  await p.locator('#llmPrompt').fill('');await p.locator('#llmAnswer').fill('');
  await nav('research');
  const observations=[{word:'Garden gift',searches:100,competition:20,source:'marketplace',scope:'US',date:'2026-11-30'}];
  p.once('dialog',d=>d.accept());await p.locator('#kwImport').setInputFiles({name:'research.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({schema:'pod-studio-research-v1',observations}))});
  await p.waitForFunction(()=>document.querySelector('#kwSummary').textContent.includes('1 / 1'));await saved();
  await p.locator('#keywords .listitem').filter({hasText:'Garden gift'}).getByRole('button',{name:'Fikir oluştur'}).click();
  await p.locator('#ideaAudience').fill('gardeners');await p.locator('#createIdea').click();await saved();
  await nav('research');await p.locator('#keywords .listitem').filter({hasText:'Garden gift'}).getByRole('button',{name:'Portföyü aç'}).click();
  const key=await p.locator('#portfolioFilter').inputValue();assert.ok(key);
  await p.locator('#campaignTarget').fill('1');await p.locator('#campaignSave').click();await saved();
  await p.locator('#campaignNext').click();
  assert.match(await p.locator('#llmPrompt').inputValue(),/exactly 1 NEW/);
  await p.locator('#llmConsent').check();await p.locator('#llmKeepBatch').check();await p.locator('#llmSend').click();
  await p.locator('#llmDesignPreview').waitFor({state:'visible'});
  await p.waitForFunction(()=>document.querySelector('#llmStatus').textContent.includes('bu cihazda kaydedildi'));
  assert.equal(calls.length,3);assert.ok(await p.locator('#llmApplyDesign').isDisabled());
  await p.locator('#llmDesignConfirm').check();await p.locator('#llmApplyDesign').click();await saved();
  assert.equal(await p.locator('#projects .listitem').filter({hasText:'Fixture garden'}).count(),1);
  p.once('dialog',d=>d.accept());await p.locator('#campaignWorkflowNext').click();
  assert.match(await p.locator('#llmPrompt').inputValue(),/SEED AND SUN/);
  await p.locator('#llmConsent').check();await p.locator('#llmKeepBatch').check();
  p.once('dialog',d=>d.accept());await p.locator('#llmSend').click();
  await p.locator('#llmBatchPreview').waitFor({state:'visible'});
  await p.waitForFunction(()=>document.querySelector('#llmStatus').textContent.includes('bu cihazda kaydedildi'));
  assert.equal(calls.length,4);assert.ok(await p.locator('#llmBatchApply').isDisabled());
  await p.reload();await saved();await nav('home');await p.locator('#portfolioFilter').selectOption(key);
  assert.match(await p.locator('#campaignWorkflowNext').textContent(),/Kayıtlı SEO/);
  await p.locator('#campaignWorkflowNext').click();
  assert.ok(await p.locator('#llmBatchPreview').isVisible());
  assert.match(await p.locator('#llmBatchCards').textContent(),/Seed and sun garden gift/);
  assert.equal(calls.length,4);assert.ok(await p.locator('#llmBatchApply').isDisabled());
  await p.locator('#llmBatchConfirm').check();await p.locator('#llmBatchApply').click();await saved();
  await nav('home');await p.locator('#portfolioFilter').selectOption(key);
  await p.locator('#campaignTarget').fill('2');await p.locator('#campaignSave').click();await saved();
  // Reconnect after reload; then one consent runs both stages with no prompt copying.
  await nav('connect');await p.locator('#llmCheck').click();await p.locator('#llmProbe').waitFor({state:'visible'});
  await nav('home');await p.locator('#portfolioFilter').selectOption(key);
  p.once('dialog',d=>d.dismiss());await p.locator('#campaignRun').click();assert.equal(calls.length,4);
  p.once('dialog',d=>d.accept());await p.locator('#campaignRun').click();
  await p.waitForFunction(()=>document.querySelector('#campaignRunStatus').textContent.includes('2/2 çağrı'));
  await saved();assert.equal(calls.length,6);
  assert.match(calls[4],/exactly 1 NEW/);assert.match(calls[5],/ROOT AND RAIN/);
  await p.reload();await saved();await nav('home');await p.locator('#portfolioFilter').selectOption(key);
  assert.match(await p.locator('#campaignStatus').textContent(),/2\/2/);
  assert.match(await p.locator('#campaignWorkflowStatus').textContent(),/0 SEO/);
  assert.equal(await p.locator('#projects .listitem').filter({hasText:'Fixture garden two'}).count(),1);
  
  // One direct product: private web auto-checks saved configuration after reload; no settings visit or manual LLM response.
  await p.reload();await saved();
  await nav('home');await p.locator('#newProject').click();
  await p.locator('[data-field=theme]').fill('Botanical garden');await p.locator('[data-field=audience]').fill('Garden lovers');await saved();
  const directDialog=async(id,accept)=>{
   await Promise.all([p.waitForEvent('dialog').then(async d=>{assert.match(d.message(),/Bir model çağrısı/);if(accept)await d.accept();else await d.dismiss()}),p.locator(id).click()]);
  };
  await directDialog('#directArt',false);
  await p.waitForFunction(()=>document.querySelector('#directArtStatus').textContent.includes('İstek iptal edildi'));
  assert.equal(calls.length,6);assert.ok(await p.locator('#directArtPreview').isHidden());
  await directDialog('#directArt',true);await p.locator('#directArtPreview').waitFor({state:'visible'});
  assert.equal(await p.evaluate(()=>document.activeElement.id),'directArtPreview');
  assert.ok(await p.locator('#directArtPreview').evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.top<innerHeight}));
  const beforeRepeatArt=calls.length;await p.locator('#directArt').click();assert.match(await p.locator('#directArtStatus').textContent(),/Yeni istek gönderilmedi/);assert.equal(calls.length,beforeRepeatArt);assert.ok(await p.locator('#directArtPreview').isVisible());
  assert.equal(calls.length,7);assert.match(calls[6],/Botanical garden/);
  assert.ok(await p.locator('#directArtCanvas').evaluate(c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>0)));
  await p.locator('#directArtSave').click();await saved();assert.equal(await p.locator('[data-field=name]').inputValue(),'Vector garden fixture');
  await p.locator('#vectorEditor > summary').click();await p.locator('#vectorShape').selectOption('1');assert.equal(await p.locator('#vectorColor').inputValue(),'#995511');await p.locator('#vectorColor').fill('#aa6633');await p.locator('#vectorColorApply').click();await saved();await p.locator('#vectorAdvanced > summary').click();const shapes=JSON.parse(await p.locator('#vectorEdit').inputValue());assert.equal(shapes.length,3);assert.equal(shapes[1].color,'#aa6633');shapes[0].color='#2277bb';
  await p.locator('#vectorEdit').fill(JSON.stringify(shapes));await p.locator('#vectorApply').click();await saved();
  await p.locator('#sizeDetails summary').click();await p.locator('#artWidth').fill('300');await p.locator('#artHeight').fill('360');await p.locator('#applySize').click();await saved();
  assert.ok(await p.locator('#artNext').isVisible());
  const pngPending=p.waitForEvent('download');await p.locator('#artPng').click();const png=fs.readFileSync(await (await pngPending).path());assert.equal(png.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(png.readUInt32BE(16),300);assert.equal(png.readUInt32BE(20),360);
  await p.waitForFunction(()=>!document.querySelector('#artMockup').disabled);const mockupPending=p.waitForEvent('download');await p.locator('#artMockup').click();const mockup=fs.readFileSync(await (await mockupPending).path());assert.equal(mockup.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(mockup.readUInt32BE(16),650);assert.equal(mockup.readUInt32BE(20),650);
  await p.locator('#artToSeo').click();assert.ok(await p.locator('#listing').isVisible());await directDialog('#directSeo',false);
  await p.waitForFunction(()=>document.querySelector('#directSeoStatus').textContent.includes('İstek iptal edildi'));
  assert.equal(calls.length,7);assert.ok(await p.locator('#directSeoPreview').isHidden());
  await directDialog('#directSeo',true);await p.locator('#directSeoPreview').waitFor({state:'visible'});
  assert.equal(await p.evaluate(()=>document.activeElement.id),'directSeoPreview');
  assert.ok(await p.locator('#directSeoPreview').evaluate(el=>{const r=el.getBoundingClientRect();return r.top>=0&&r.top<innerHeight}));
  const beforeRepeatSeo=calls.length;await p.locator('#directSeo').click();assert.match(await p.locator('#directSeoStatus').textContent(),/Yeni istek gönderilmedi/);assert.equal(calls.length,beforeRepeatSeo);assert.ok(await p.locator('#directSeoPreview').isVisible());
  assert.equal(calls.length,8);assert.match(calls[7],/GROW AND BLOOM/);assert.match(calls[7],/#2277bb/);assert.equal(await p.locator('[data-field=title]').inputValue(),'');
  await p.locator('#directSeoTags').fill('garden, GARDEN');await p.locator('#directSeoSave').click();
  assert.match(await p.locator('#directSeoValidation').textContent(),/Tekrarlanan/);assert.ok(await p.locator('#directSeoPreview').isVisible());assert.equal(await p.locator('[data-field=title]').inputValue(),'');assert.equal(calls.length,8);
  await p.locator('#directSeoTitle').fill('Edited garden gift');await p.locator('#directSeoDescription').fill('Reviewed garden design.');await p.locator('#directSeoTags').fill('garden, gift');
  await p.locator('#directSeoSave').click();await saved();assert.equal(await p.locator('[data-field=title]').inputValue(),'Edited garden gift');assert.equal(await p.locator('[data-field=description]').inputValue(),'Reviewed garden design.');assert.equal(await p.locator('[data-field=tags]').inputValue(),'garden, gift');
  await p.reload();await saved();await nav('studio');assert.ok(await p.locator('#artNext').isVisible());await p.waitForFunction(()=>!document.querySelector('#artMockup').disabled);await p.locator('#vectorEditor > summary').click();assert.equal(JSON.parse(await p.locator('#vectorEdit').inputValue())[0].color,'#2277bb');assert.equal(JSON.parse(await p.locator('#vectorEdit').inputValue())[1].color,'#aa6633');
  await nav('listing');assert.equal(await p.locator('[data-field=title]').inputValue(),'Edited garden gift');assert.equal(await p.locator('[data-field=description]').inputValue(),'Reviewed garden design.');assert.equal(await p.locator('[data-field=tags]').inputValue(),'garden, gift');assert.equal(calls.length,8);

  await nav('home');await p.click('#flora > summary');
  await p.fill('#floraName','Private buyer fixture');
  await p.fill('#floraDate','Private date fixture');
  await p.click('#floraDirections > summary');
  await p.selectOption('#floraDirection','vintage');
  await p.click('#floraDirectionLocal');
  const priorDirections=await p.locator('#floraDirectionCards canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL()));
  p.once('dialog',d=>d.dismiss());await p.click('#floraDirectionAI');
  assert.equal(calls.length,8);
  assert.deepEqual(await p.locator('#floraDirectionCards canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL())),priorDirections);
  p.once('dialog',d=>d.accept());await p.click('#floraDirectionAI');
  await p.waitForFunction(()=>document.querySelector('#floraDirectionStatus').textContent.includes('3 model önerisi'));
  assert.equal(calls.length,9);assert.match(calls[8],/POD_FLORA_DIRECTIONS_V1/);
  assert(!calls[8].includes('Private buyer fixture')&&!calls[8].includes('Private date fixture'));
  const newDirections=await p.locator('#floraDirectionCards canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL()));
  assert.equal(new Set(newDirections).size,3);
  fail=true;p.once('dialog',d=>d.accept());await p.click('#floraDirectionAI');
  await p.waitForFunction(()=>document.querySelector('#floraDirectionStatus').textContent.includes('Öneri alınamadı'));
  assert.equal(calls.length,10);fail=false;
  assert.deepEqual(await p.locator('#floraDirectionCards canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL())),newDirections);
  await p.locator('#floraDirectionCards button').first().click();
  assert.equal(await p.inputValue('#floraName'),'Private buyer fixture');
  assert.match(await p.inputValue('#floraSetListing'),/AI-assisted composition/);
  await p.click('#floraSetSave');await p.waitForFunction(()=>document.querySelector('#floraSetArchiveStatus').textContent.includes('Set kaydedildi'));
  await p.reload();await saved();await p.click('#flora > summary');await p.click('#floraSet > summary');
  await p.selectOption('#floraSetSaved','0');p.once('dialog',d=>d.accept());await p.click('#floraSetLoad');
  assert.match(await p.inputValue('#floraSetListing'),/AI-assisted composition/);
  assert.equal(calls.length,10);
  console.log('Creative directions mock upstream: consent, privacy, error retention and archived AI disclosure passed');

  assert.deepEqual(errors,[]);console.log('Mock upstream: existing campaign plus direct vector canvas/PNG, edit, single SEO and reload passed (8 synthetic upstream requests).');
  // Android HTML with a synthetic JS message bridge; no native runtime, key or live model.
  const nativeCtx=await browser.newContext({viewport:{width:360,height:800},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  try{
   const nativeAddress='https://appassets.androidplatform.net/assets/index.html';
   const nativeHtml=fs.readFileSync('android/app/src/main/assets/index.html','utf8');
   await nativeCtx.route('**/*',route=>route.request().url()===nativeAddress?route.fulfill({status:200,contentType:'text/html',body:nativeHtml}):route.abort());
   await nativeCtx.addInitScript(()=>{
    window.fixtureOps=[];window.fixtureReply=JSON.stringify({status:'POD_OK'});let configured=false;
    window.PodLlm={postMessage(raw){
     const req=JSON.parse(raw);window.fixtureOps.push(req.op);
     let result;
     if(req.op==='settings'){configured=true;result={message:'OpenRouter ücretsiz yapılandırıldı.'}}
     else if(req.op==='config')result=configured?{providers:[{id:'openrouter',label:'OpenRouter · ücretsiz',model:'openrouter/free'}]}:{error:'Mobil eşleştirme yok'};
     else if(req.op==='generate')result={provider:'openrouter',model:'openrouter/free',text:window.fixtureReply};
     else result={error:'unexpected'};
     queueMicrotask(()=>this.onmessage?.({data:JSON.stringify(result)}));
    }};
   });
   const n=await nativeCtx.newPage();await n.goto(nativeAddress);
   await n.waitForFunction(()=>document.querySelector('#globalSaveStatus').textContent.includes('IndexedDB'));
   await n.locator('.nav [data-go="connect"]').click();
   await n.locator('#llmNativeSettings').click();
   await n.waitForFunction(()=>document.querySelector('#llmStatus').textContent.includes('canlı model henüz denenmedi'));
   assert.deepEqual(await n.evaluate(()=>window.fixtureOps),['settings','config']);
   assert.ok(await n.locator('#llmProbe').isEnabled());
   assert.ok(await n.locator('#llmModelControls').isVisible());
   assert.ok(await n.evaluate(()=>!!(document.querySelector('#llmProbe').compareDocumentPosition(document.querySelector('#llmPrompt')) & Node.DOCUMENT_POSITION_FOLLOWING)));
   n.once('dialog',d=>d.accept());await n.locator('#llmProbe').click();
   await n.waitForFunction(()=>document.querySelector('#llmModelStatus').textContent.includes('Bağlantı testi başarılı'));
   assert.deepEqual(await n.evaluate(()=>window.fixtureOps),['settings','config','generate']);
   await n.evaluate(()=>{window.fixtureReply='Unexpected response'});
   n.once('dialog',d=>d.accept());await n.locator('#llmProbe').click();
   await n.waitForFunction(()=>document.querySelector('#llmModelStatus').textContent.includes('test komutunu doğrulamadı'));
   assert.ok(!(await n.locator('#llmModelStatus').textContent()).includes('Bağlantı testi başarılı'));
   assert.deepEqual(await n.evaluate(()=>window.fixtureOps),['settings','config','generate','generate']);
   await n.locator('#quickArt').click();await n.locator('[data-field=theme]').fill('Ocean');
   await n.locator('#setupArt').click();await n.locator('#llmProbe').waitFor({state:'visible'});
   assert.deepEqual(await n.evaluate(()=>window.fixtureOps),['settings','config','generate','generate','settings','config']);
   assert.match(await n.locator('#llmResumeProduct').textContent(),/grafiğine dön/);
   await n.locator('#llmResumeProduct').click();assert.ok(await n.locator('#directArt').isVisible());assert.equal(await n.locator('[data-field=theme]').inputValue(),'Ocean');
   assert.deepEqual(await n.evaluate(()=>window.fixtureOps),['settings','config','generate','generate','settings','config']);
   await n.locator('.nav [data-go="listing"]').click();await n.locator('#setupSeo').click();await n.locator('#llmProbe').waitFor({state:'visible'});
   assert.match(await n.locator('#llmResumeProduct').textContent(),/ilanına dön/);
   await n.locator('#llmResumeProduct').click();assert.ok(await n.locator('#directSeo').isVisible());assert.equal(await n.locator('[data-field=theme]').inputValue(),'Ocean');
   assert.deepEqual(await n.evaluate(()=>window.fixtureOps),['settings','config','generate','generate','settings','config','settings','config']);
   console.log('Android HTML + synthetic bridge: probe distinguishes an unexpected response; setup and return preserve draft without generation.');
  }finally{await nativeCtx.close()}
  const noBridge=await browser.newContext({viewport:{width:320,height:700},isMobile:true,hasTouch:true,serviceWorkers:'block'});
  try{
   const addr='https://appassets.androidplatform.net/assets/index.html';
   await noBridge.route('**/*',r=>r.request().url()===addr?r.fulfill({status:200,contentType:'text/html',body:fs.readFileSync('android/app/src/main/assets/index.html','utf8')}):r.abort());
   const n=await noBridge.newPage();await n.goto(addr);await n.waitForFunction(()=>document.querySelector('#globalSaveStatus').textContent.includes('IndexedDB'));
   assert.match(await n.locator('#quickProductMode').textContent(),/WebView/);
   await n.locator('.nav [data-go="connect"]').click();assert.match(await n.locator('#aiMode').textContent(),/WebView/);assert.ok(await n.locator('#llmNativeSettings').isHidden());assert.ok(await n.locator('#llmApiControls').isHidden());
   await n.locator('.nav [data-go="studio"]').click();assert.match(await n.locator('#directArt').textContent(),/ChatGPT/);
  }finally{await noBridge.close()}

 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
}
main().catch(e=>{console.error(e);process.exitCode=1});
