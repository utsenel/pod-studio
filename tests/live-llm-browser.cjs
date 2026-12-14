'use strict';
// Real mobile Chromium + real loopback backend, entirely synthetic upstream.
// No credentials from the environment and no paid/external network calls.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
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
  if(prompt==='Connection test only. Reply with POD_OK.')content='POD_OK';
  else if(prompt.includes('exactly 1 NEW'))content=JSON.stringify({ideas:[{name:'Fixture garden',text:'SEED AND SUN',style:'bold',ink:'#ffffff',base:'#123456'}]});
  else if(prompt.includes('numbered product'))content=JSON.stringify({listings:[{slot:1,title:'Seed and sun garden gift',description:'Original typography garden gift.',tags:['garden','gift']}]});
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
  assert.ok(calls.every(c=>c==='Connection test only. Reply with POD_OK.'));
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
  assert.deepEqual(errors,[]);console.log('Mock upstream: config, cancel, auth failure, retry, design and SEO checkpoints passed (4 upstream requests).');
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r))}
}
main().catch(e=>{console.error(e);process.exitCode=1});
