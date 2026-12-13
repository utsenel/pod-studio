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