'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
for(const file of ['index.html','android/app/src/main/assets/index.html']){
 const h=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
 const cut=(a,b)=>h.slice(h.indexOf(a),h.indexOf(b,h.indexOf(a)));
 const f=new Function('types',cut('function cleanVectorMotif(','function cleanProject(')+cut('function parseLlmDesign(','function makeLlmDesign(')+';return {cleanVectorMotif,recolorVectorMotif,parseSingleArtwork,drawVectorMotif,singleArtPrompt}')({shirt:'T-Shirt'});
 const idea={name:'Garden',text:'GROW SLOW',style:'bold',ink:'#ffffff',base:'#123456'};
 const motif=[{kind:'ellipse',x:50,y:35,rx:12,ry:15,color:'#22AA44'},{kind:'line',x1:50,y1:45,x2:50,y2:90,width:3,color:'#995511'},{kind:'polygon',points:[[50,70],[25,50],[35,75]],color:'#22aa44'}];
 test(file+' actual bounded geometry and normalization',()=>{
  const raw=JSON.stringify({idea,motif}),out=f.parseSingleArtwork(raw);
  assert.equal(out.motif.length,3);assert.equal(out.motif[0].color,'#22aa44');assert.deepEqual(out.idea,idea);
  assert.deepEqual(f.parseSingleArtwork('\x60\x60\x60json\n'+raw+'\n\x60\x60\x60'),out);
  const calls=[],ctx=new Proxy({}, {get:(o,k)=>o[k]??((...args)=>calls.push([k,...args]))});f.drawVectorMotif(ctx,out.motif,0,0,300);
  for(const method of ['ellipse','stroke','fill','clip','restore'])assert.ok(calls.some(x=>x[0]===method),method);
  assert.match(f.singleArtPrompt({type:'shirt',theme:'Garden',audience:'Gardeners',text:'GROW'}),/Theme: Garden/);
 });
 test(file+' mobile shape recoloring preserves geometry, source, and contrast',()=>{
  const p={base:'#123456',motif},before=JSON.stringify(p);
  const next=f.recolorVectorMotif(p,1,'#ABCDEF');
  assert.equal(next[1].color,'#abcdef');assert.deepEqual(next[0],f.cleanVectorMotif(motif)[0]);assert.equal(next[1].x1,motif[1].x1);assert.equal(JSON.stringify(p),before);
  for(const [index,color] of [[-1,'#123456'],[3,'#123456'],[0,'red'],[0.5,'#abcdef']])assert.throws(()=>f.recolorVectorMotif(p,index,color));
  const two=[{...motif[0],color:p.base},motif[1]];
  assert.throws(()=>f.recolorVectorMotif({...p,motif:two},1,p.base));
 });
 test(file+' rejects unsafe, malformed, degenerate and invisible geometry',()=>{
  const bad=[null,[],Array(9).fill(motif[0]),[{...motif[0],url:'https://example.com'},motif[1]],[{...motif[0],x:0},motif[1]],[{...motif[0],color:'url(x)'},motif[1]],[motif[0],{...motif[1],width:50}],[motif[0],{...motif[2],points:[[1,1],[2,2],[3,3]]}]];
  for(const x of bad)assert.throws(()=>f.cleanVectorMotif(x));
  for(const x of ['<svg onload=alert(1)>',JSON.stringify({idea,motif:motif.map(s=>({...s,color:idea.base}))}),JSON.stringify({idea,motif,script:'x'})])assert.throws(()=>f.parseSingleArtwork(x));
 });
}

// Run the actual entry points; an outstanding preview must stop a repeat before any model or storage access.
for(const file of ['index.html','android/app/src/main/assets/index.html']){
 const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
 for(const kind of ['Art','Seo'])test(file+' '+kind+' repeat keeps pending preview in manual and direct modes',async()=>{
  const start=html.indexOf('async function run'+kind+'(reply){'),end=html.indexOf("\n$('direct"+kind+"Save').onclick=",start);
  assert.ok(start>=0&&end>start);
  const run=new Function('$','llmBusy','llmDesignSaving','llmListingSaving','directArtPending','directSeoPending','manualOnly','blockedStore',html.slice(start,end)+';return run'+kind);
  for(const manual of [false,true])for(const hasReply of [false,true])for(const pending of [false,true]){
   const status={},preview={scrollIntoView:()=>scrolled++},proposal={unchanged:true};let scrolled=0;
   const fn=run(id=>{if(id==='direct'+kind+'Status')return status;if(id==='direct'+kind+'Preview')return preview;throw Error('Unexpected access: '+id)},false,false,false,kind==='Art'&&pending?proposal:null,kind==='Seo'&&pending?proposal:null,manual,true);
   await fn(hasReply?'fixture':undefined);
   if(pending){assert.match(status.textContent,/Yeni istek gönderilmedi/);assert.equal(scrolled,1);assert.deepEqual(proposal,{unchanged:true})}
   else{assert.match(status.textContent,/Yerel kayıt kapalı/);assert.equal(scrolled,0)}
  }
 });
}

for(const file of ['index.html','android/app/src/main/assets/index.html']){
 const html=fs.readFileSync(path.join(__dirname,'..',file),'utf8');
 test(file+' direct preview focus is visible-only and does not open keyboard',()=>{
  const start=html.indexOf('function revealDirectPreview('),end=html.indexOf('function hideDirectArt(',start);
  assert.ok(start>=0&&end>start);
  for(const kind of ['Art','Seo'])for(const hidden of [false,true])for(const active of [false,true]){
   const calls=[],preview={hidden,closest:s=>{assert.equal(s,'.page');return {classList:{contains:s=>s==='active'&&active}}},scrollIntoView:o=>calls.push(['scroll',o]),focus:o=>calls.push(['focus',o])};
   const reveal=new Function('$',html.slice(start,end)+';return revealDirectPreview')(id=>{assert.equal(id,'direct'+kind+'Preview');return preview});
   reveal(kind);assert.deepEqual(calls,!hidden&&active?[['scroll',{block:'start'}],['focus',{preventScroll:true}]]:[]);
   assert.match(html,new RegExp('id="direct'+kind+'Preview" hidden tabindex="-1" role="region"'));
  }
 });
}
