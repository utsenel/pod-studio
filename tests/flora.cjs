const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined});
 try{
 const page=await browser.newPage({viewport:{width:360,height:800},isMobile:true,hasTouch:true,acceptDownloads:true});
 const errors=[];page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
 page.setDefaultTimeout(6000);
 await page.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({path:path.join(__dirname,'../index.html'),contentType:'text/html'}):r.abort());
 const open=async()=>{
  await page.goto('https://example.github.io/pod-studio/');
  await page.waitForFunction(()=>!document.querySelector('main').inert);
  await page.click('#flora>summary')
 };
 await open();
 await page.fill('#floraName','Ada & Deniz');
 await page.fill('#floraDate','14  •  06  •  2026');
 for(const width of [320,360,412]){
  await page.setViewportSize({width,height:800});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 if(process.env.PREVIEW)await page.locator('#floraView').screenshot({path:'poster.png'});
 await page.click('#floraScene');
 await page.selectOption('#floraColor','1');await page.selectOption('#floraFlower','1');
 await page.click('#floraMix');
 if(process.env.PREVIEW)await page.locator('#floraView').screenshot({path:'scene.png'});
 const meta=await page.inputValue('#floraListing');assert.equal(meta.split('\n').at(-1).split(', ').length,13);
 const downloads=['#floraSizes button:nth-child(1)','#floraSizes button:nth-child(2)','#floraSizes button:nth-child(3)','#floraCover','#floraGuide'];
 for(const [i,selector] of downloads.entries()){
  const [d]=await Promise.all([page.waitForEvent('download'),page.click(selector)]);
  const b=fs.readFileSync(await d.path());
  assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[[2400,3600],[2700,3600],[2400,3000],[2400,2400],[2400,2400]][i]);
  assert(b.length<20000000&&b.length>10000);
  console.log(d.suggestedFilename(),b.length);
  if(process.env.PREVIEW)await d.saveAs('check'+i+'.png')
 }
 const [bundle]=await Promise.all([page.waitForEvent('download'),page.click('#floraBundle')]);
 const zip=await bundle.path();
 assert(fs.statSync(zip).size<20000000);
 const {execFileSync}=require('node:child_process');
 execFileSync('unzip',['-t',zip]);
 assert.deepEqual(execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n'),['Botanical-8x12in.png','Botanical-9x12in.png','Botanical-8x10in.png','Print-guide.txt']);
 await page.click('#floraSet > summary');
 for(const width of [320,360,412]){
  await page.setViewportSize({width,height:800});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'set overflow '+width)
 }
 await page.selectOption('#floraSetSize','2');
 const setMeta=await page.inputValue('#floraSetListing');
 assert.match(setMeta,/2400 x 3000 pixels/);
 assert.equal(setMeta.split('\n').at(-1).split(', ').length,13);
 const [setFile]=await Promise.all([page.waitForEvent('download'),page.click('#floraSetBundle')]);
 const setZip=await setFile.path();assert(fs.statSync(setZip).size<20000000);
 execFileSync('unzip',['-t',setZip]);
 const entries=execFileSync('unzip',['-Z1',setZip],{encoding:'utf8'}).trim().split('\n');
 assert.deepEqual(entries,['Botanical-1-Daisy-8x10in.png','Botanical-2-Cosmos-8x10in.png','Botanical-3-Poppy-8x10in.png','Print-guide.txt']);
 const images=entries.slice(0,3).map(name=>execFileSync('unzip',['-p',setZip,name],{maxBuffer:20000000}));
 for(const b of images){assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[2400,3000]);assert(b.length>10000)}
 assert(!images[0].equals(images[1])&&!images[1].equals(images[2])&&!images[2].equals(images[0]));
 const [cover]=await Promise.all([page.waitForEvent('download'),page.click('#floraSetCover')]);
 const cb=fs.readFileSync(await cover.path());assert.deepEqual([cb.readUInt32BE(16),cb.readUInt32BE(20)],[2400,2400]);
 if(process.env.PREVIEW)await cover.saveAs('triptych.png');
 const galleryShots=[];
 for(let slot=0;slot<3;slot++){
  await page.selectOption('#floraSetGalleryChoice',String(slot));
  assert.match(await page.locator('#floraSetView').getAttribute('aria-label'),new RegExp(['Daisy','Cosmos','Poppy'][slot]));
  galleryShots.push(await page.locator('#floraSetView').evaluate(c=>c.toDataURL()));
  assert(await page.locator('#floraSetDetailDownload').isVisible());
  const [detail]=await Promise.all([page.waitForEvent('download'),page.click('#floraSetDetailDownload')]);
  const bytes=fs.readFileSync(await detail.path());
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],[2400,2400]);
  assert(bytes.length>10000&&bytes.length<20000000);
  assert.match(detail.suggestedFilename(),new RegExp('detail-'+(slot+1)+'-'+['Daisy','Cosmos','Poppy'][slot]));
  if(process.env.PREVIEW)await detail.saveAs('gallery-detail-'+slot+'.png');
 }
 assert.equal(new Set(galleryShots).size,3);
 const detailBefore=galleryShots[2];await page.selectOption('#floraSetSize','0');
 assert.notEqual(await page.locator('#floraSetView').evaluate(c=>c.toDataURL()),detailBefore);
 await page.selectOption('#floraSetSize','2');
 assert.equal(await page.locator('#floraSetView').evaluate(c=>c.toDataURL()),detailBefore);
 await page.selectOption('#floraSetGalleryChoice','all');
 assert(await page.locator('#floraSetDetailDownload').isHidden());
 const [afterGallery]=await Promise.all([page.waitForEvent('download'),page.click('#floraSetBundle')]);
 assert(fs.readFileSync(await afterGallery.path()).equals(fs.readFileSync(setZip)));
 console.log('Gallery: three distinct 2400px detail files, exact slot labels, size switch, buyer ZIP unchanged passed');
 // Personal order proof: independent fields, watermark export, approval reset, exact final artwork.
 await page.click('#floraProof > summary');
 const sourceBefore=await page.inputValue('#floraName'),listingBefore=await page.inputValue('#floraListing');
 assert(await page.locator('#floraProofFinal').isDisabled());assert(await page.locator('#floraProofDownload').isDisabled());
 await page.fill('#floraProofName','Sample Order');await page.fill('#floraProofNote','14 June 2026');
 await page.selectOption('#floraProofSize','2');
 for(const width of [320,360,412]){await page.setViewportSize({width,height:800});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'proof overflow '+width)}
 const [proof]=await Promise.all([page.waitForEvent('download'),page.click('#floraProofDownload')]);
 const pb=fs.readFileSync(await proof.path());assert.deepEqual([pb.readUInt32BE(16),pb.readUInt32BE(20)],[1200,1200]);assert.match(proof.suggestedFilename(),/PROOF/);
 if(process.env.PREVIEW)await proof.saveAs('order-proof.png');
 await page.check('#floraProofApproved');assert(await page.locator('#floraProofFinal').isEnabled());
 await page.fill('#floraProofNote','Updated date');assert(await page.locator('#floraProofFinal').isDisabled());
 await page.check('#floraProofApproved');await page.selectOption('#floraColor','2');assert(await page.locator('#floraProofFinal').isDisabled());
 await page.selectOption('#floraColor','1');await page.fill('#floraProofNote','14 June 2026');await page.check('#floraProofApproved');
 const [final]=await Promise.all([page.waitForEvent('download'),page.click('#floraProofFinal')]);const fb=fs.readFileSync(await final.path());
 assert.deepEqual([fb.readUInt32BE(16),fb.readUInt32BE(20)],[2400,3000]);assert.match(final.suggestedFilename(),/final-2400x3000/);
 const exact=await page.evaluate(async()=>{const order=floraOrderRecipe({name:'',note:'',flower:1,color:1,count:5,seed:1},'Sample Order','14 June 2026',2);const c=floraCanvas(order.recipe,2400,3000);return Array.from(new Uint8Array(await (await new Promise(r=>c.toBlob(r,'image/png'))).arrayBuffer()))});
 assert(fb.equals(Buffer.from(exact)),'final is same artwork at selected dimensions');
 assert.equal(await page.inputValue('#floraName'),sourceBefore);assert.equal(await page.inputValue('#floraListing'),listingBefore);
 const [privateBackup]=await Promise.all([page.waitForEvent('download'),page.click('#backup')]);assert(!fs.readFileSync(await privateBackup.path(),'utf8').includes('Sample Order'));
 await page.click('#floraProofClear');assert.equal(await page.inputValue('#floraProofName'),'');assert(await page.locator('#floraProofFinal').isDisabled());
 await page.click('#floraProof > summary');
 console.log('Order proof: 320/360/412px, approval reset, final PNG and source isolation passed');
 assert.equal(await page.inputValue('#floraListing'),meta);
 const preview=await page.locator('#floraSetView').evaluate(c=>c.toDataURL());
 await page.click('#floraSetSave');
 await page.waitForFunction(()=>document.querySelector('#floraSetArchiveStatus').textContent.includes('Set kaydedildi'));
 await page.click('#floraSetSave');
 await page.waitForFunction(()=>document.querySelector('#floraSetArchiveStatus').textContent.includes('zaten arşivde'));
 assert.equal(await page.locator('#floraSetSaved option').count(),2);
 const [archiveBackup]=await Promise.all([page.waitForEvent('download'),page.click('#backup')]);
 const archive=JSON.parse(fs.readFileSync(await archiveBackup.path(),'utf8'));
 assert.equal(archive.floraSets.length,1);assert.equal(archive.floraSets[0].index,2);
 assert.equal(archive.floraSets[0].recipe.name,'Ada & Deniz');
 assert.equal(archive.projects.length,1);
 await open();await page.click('#floraSet > summary');
 await page.selectOption('#floraSetSaved','0');
 await page.fill('#floraName','Other design');await page.selectOption('#floraSetSize','0');
 page.once('dialog',d=>d.accept());await page.click('#floraSetLoad');
 assert.equal(await page.inputValue('#floraSetSize'),'2');
 assert.equal(await page.inputValue('#floraSetListing'),setMeta);
 assert.equal(await page.locator('#floraSetView').evaluate(c=>c.toDataURL()),preview);
 const [reopened]=await Promise.all([page.waitForEvent('download'),page.click('#floraSetBundle')]);
 assert(fs.readFileSync(await reopened.path()).equals(fs.readFileSync(setZip)));
 page.once('dialog',d=>d.accept());await page.click('#floraSetDelete');
 await page.waitForFunction(()=>document.querySelector('#floraSetArchiveStatus').textContent.includes('silindi'));
 assert.equal(await page.locator('#floraSetSaved option').count(),1);
 await open();assert.equal(await page.locator('#floraSetSaved option').count(),1);
 // Restore the archive with the existing atomic backup operation.
 page.once('dialog',d=>d.accept());await page.locator('#restore').setInputFiles({name:'archive.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(archive))});
 await page.waitForFunction(()=>document.querySelector('#floraSetSaved').options.length===2);
 if(!await page.locator('#floraSet').evaluate(e=>e.open))await page.click('#floraSet > summary');await page.selectOption('#floraSetSaved','0');
 page.once('dialog',d=>d.accept());await page.click('#floraSetLoad');
 assert.equal(await page.inputValue('#floraListing'),meta);
 assert.equal(await page.inputValue('#floraSetListing'),setMeta);
 console.log('Set archive: duplicate protection, persisted recipe, identical ZIP, backup and restore passed');
 console.log('Triptych: mobile layout, 3 distinct full size PNG, ZIP integrity, cover, listing and single poster isolation passed');
 await page.click('#floraSave');
 await page.waitForFunction(()=>document.querySelector('#floraInfo').innerText.includes('Kaydedildi'));
 await open();page.once('dialog',d=>d.accept());await page.click('#floraLoad');
 assert.equal(await page.inputValue('#floraName'),'Ada & Deniz');assert.equal(await page.inputValue('#floraListing'),meta);
 // New style: actual rendering, original style compatibility, recipe persistence and full-size exports.
 const modern=await page.locator('#floraView').evaluate(c=>c.toDataURL());
 await page.selectOption('#floraLayout','specimen');
 assert.notEqual(await page.locator('#floraView').evaluate(c=>c.toDataURL()),modern);
 assert.match(await page.inputValue('#floraListing'),/Vintage/);
 await page.selectOption('#floraLayout','classic');
 assert.equal(await page.locator('#floraView').evaluate(c=>c.toDataURL()),modern);
 await page.selectOption('#floraLayout','specimen');
 if(!await page.locator('#floraSet').evaluate(e=>e.open))await page.click('#floraSet > summary');
 await page.selectOption('#floraSetSize','1');
 const vintagePreview=await page.locator('#floraSetView').evaluate(c=>c.toDataURL());
 const [vintageFile]=await Promise.all([page.waitForEvent('download'),page.click('#floraSetBundle')]);
 const vintageZip=await vintageFile.path();assert(fs.statSync(vintageZip).size<20000000);
 execFileSync('unzip',['-t',vintageZip]);
 const vintageEntries=execFileSync('unzip',['-Z1',vintageZip],{encoding:'utf8'}).trim().split('\n').slice(0,3);
 assert.equal(vintageEntries.length,3);
 const vintagePng=vintageEntries.map(name=>execFileSync('unzip',['-p',vintageZip,name],{maxBuffer:20000000}));
 for(const b of vintagePng)assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[2700,3600]);
 assert(!vintagePng[0].equals(vintagePng[1])&&!vintagePng[1].equals(vintagePng[2])&&!vintagePng[0].equals(vintagePng[2]));
 await page.click('#floraSetSave');await page.waitForFunction(()=>document.querySelector('#floraSetArchiveStatus').textContent.includes('Set kaydedildi'));
 await open();await page.click('#floraSet > summary');await page.selectOption('#floraSetSaved','1');
 page.once('dialog',d=>d.accept());await page.click('#floraSetLoad');
 assert.equal(await page.inputValue('#floraLayout'),'specimen');
 assert.equal(await page.locator('#floraSetView').evaluate(c=>c.toDataURL()),vintagePreview);
 await page.selectOption('#floraSetSaved','0');page.once('dialog',d=>d.accept());await page.click('#floraSetLoad');
 assert.equal(await page.inputValue('#floraLayout'),'classic');
 console.log('Vintage style: distinct output, 3 full-size PNGs, archive reload and legacy style passed');

 // New creative directions: no network, three real distinct previews, apply without overwriting lettering.
 await page.click('#floraDirections > summary');
 assert(await page.locator('#floraDirectionAI').isDisabled());
 await page.selectOption('#floraDirection','vintage');
 await page.click('#floraDirectionLocal');
 assert.equal(await page.locator('#floraDirectionCards canvas').count(),3);
 const directionShots=await page.locator('#floraDirectionCards canvas').evaluateAll(cs=>cs.map(c=>c.toDataURL()));
 assert.equal(new Set(directionShots).size,3);
 const oldName=await page.inputValue('#floraName'),oldDate=await page.inputValue('#floraDate');
 await page.locator('#floraDirectionCards button').first().click();
 assert.equal(await page.inputValue('#floraLayout'),'specimen');
 assert.equal(await page.inputValue('#floraName'),oldName);
 assert.equal(await page.inputValue('#floraDate'),oldDate);
 assert(!/AI-assisted composition/.test(await page.inputValue('#floraSetListing')));
 for(const width of [320,360,412]){
  await page.setViewportSize({width,height:800});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'direction overflow '+width);
 }
 if(process.env.PREVIEW)await page.locator('#floraDirectionCards').screenshot({path:'directions.png'});
 const [directionFile]=await Promise.all([page.waitForEvent('download'),page.click('#floraSetBundle')]);
 const directionZip=await directionFile.path();execFileSync('unzip',['-t',directionZip]);
 const directionEntries=execFileSync('unzip',['-Z1',directionZip],{encoding:'utf8'}).trim().split('\n').slice(0,3);
 const directionImages=directionEntries.map(n=>execFileSync('unzip',['-p',directionZip,n],{maxBuffer:20000000}));
 for(const b of directionImages)assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[2400,3000]);
 assert.equal(new Set(directionImages.map(b=>require('node:crypto').createHash('sha256').update(b).digest('hex'))).size,3);
 console.log('Creative directions: three distinct canvases, lettering preserved, mobile widths, full-size set export passed');

 assert.deepEqual(errors,[]);console.log('Poster exports and saved recipe passed')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
