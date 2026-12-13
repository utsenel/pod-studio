'use strict';
const fs=require('node:fs');
const path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..',process.argv.includes('--android')?'android/app/src/main/assets/index.html':'index.html'),'utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(js);
const extract=(a,b)=>js.slice(js.indexOf(a),js.indexOf(b,js.indexOf(a)));
async function verify(writeSource,readSource,filenameSource){
const assert=(v,m)=>{if(!v)throw Error(m)};let n=0;
const ok=(v,m)=>{assert(v,m);n++};
function fake(initial,failKey){const records=new Map(Object.entries(initial));return {records,transaction(){const staged=new Map(records),tx={error:null,aborted:false,abort(){this.aborted=true;this.onabort?.()},objectStore(){return {get(key){const req={result:staged.get(key)};Promise.resolve().then(()=>{req.onsuccess?.();if(!tx.aborted){for(const [k,v] of staged)records.set(k,v);tx.oncomplete?.()}});return req},put(value,key){if(key===failKey)throw Error('quota');staged.set(key,value)}}}};return tx}}}
function bind(db){return new Function('db',"const SNAPSHOT='workspace',RESTORE_RECOVERY='restore-recovery';"+writeSource+readSource+filenameSource+";return {writeSnapshot,readRestoreRecovery,backupFilename}")(db)}
const old={revision:3,data:{projects:[{id:'a'}]}};const prior={data:{projects:[{id:'old'}]},savedAt:'2026-12-13T00:00:00.000Z'};
const recovery={data:{projects:[{id:'unsaved',image:'data:image/png;base64,AA'}]},savedAt:'2026-12-13T12:00:00.000Z'};const next={projects:[{id:'new'}]};
let db=fake({workspace:old,'restore-recovery':prior}),f=bind(db);
ok(await f.writeSnapshot(next,3,recovery)===4,'revision');ok(db.records.get('workspace').data===next,'new primary');ok(await f.readRestoreRecovery()===recovery,'recovery includes unsaved image');
await f.writeSnapshot(next,4);ok(db.records.get('restore-recovery')===recovery,'ordinary save keeps recovery');
let conflict;try{await f.writeSnapshot(next,3,prior)}catch(e){conflict=e}ok(conflict?.conflict===true,'CAS conflict');ok(db.records.get('restore-recovery')===recovery,'conflict retains recovery');ok(db.records.get('workspace').revision===5,'conflict retains primary');
for(const key of ['workspace','restore-recovery']){db=fake({workspace:old,'restore-recovery':prior},key);f=bind(db);let failed=false;try{await f.writeSnapshot(next,3,recovery)}catch{failed=true}ok(failed,'write failure '+key);ok(db.records.get('workspace')===old,'rollback primary '+key);ok(db.records.get('restore-recovery')===prior,'rollback recovery '+key)}
f=bind(fake({}));ok(await f.readRestoreRecovery()===undefined,'no previous backup');ok(f.backupFilename('pod',new Date('2026-12-13T12:34:56.789Z'))==='pod-2026-12-13T12-34-56-789Z.json','dated name');return n;
}
verify(extract('function writeSnapshot(','function readRestoreRecovery('),extract('function readRestoreRecovery(','function cloneData('),js.match(/function backupFilename\([^}]+\}/)[0]).then(n=>console.log(n+' recovery checks passed')).catch(e=>{console.error(e);process.exitCode=1});
