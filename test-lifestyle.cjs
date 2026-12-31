const assert=require('node:assert/strict');
require('./public/lifestyle.js');const L=globalThis.EarnLoopLifestyle;
(async()=>{
 let p={focus:'strength',place:'gym',level:'starter',days:3,weight:65,height:165},r=L.routine(p);assert.equal(r.length,7);assert.equal(r.filter(x=>x.type!=='rest').length,3);assert.equal(r[0].type,'gymLower');assert.deepEqual(r,L.routine({...p,weight:30,height:100}));assert.equal(L.routine({...p,days:2}).filter(x=>x.type!=='rest').length,2);
 assert.deepEqual(L.dayRange('2027-01-03','week'),['2026-12-28','2027-01-03']);assert.deepEqual(L.dayRange('2027-02-20','month'),['2027-02-01','2027-02-28']);
 const entries=[{title:'PRIVATE MEDICAL APPOINTMENT',date:'2027-01-03',time:'11:00',notes:'SECRET'},{title:'Goal',category:'Goal',date:'2027-01-03'},{title:'Meeting',date:'2027-01-04'}];
 assert.equal(L.wallpaperRows(entries,'2027-01-03','day').length,1);
 let texts=[];const c=new Proxy({measureText:s=>({width:s.length*18}),fillText:s=>texts.push(s)},{get(o,k){return o[k]??(()=>{})}});
 L.drawWallpaper({getContext:()=>c},entries,{date:'2027-01-03',privateTitles:true});assert(!texts.some(x=>x.includes('PRIVATE')||x.includes('SECRET')));assert(texts.some(x=>x.includes('Scheduled activity')));
 const salt=L.b64(crypto.getRandomValues(new Uint8Array(16))),key=await L.vaultKey('synthetic-passphrase',salt),photo={date:'2027-01-03',photo:'data:image/jpeg;base64,AAAA'};let sealed=await L.sealPhoto(photo,key,salt);assert(!sealed.ciphertext.includes(photo.photo));assert.deepEqual(await L.openPhoto(sealed,key),photo);let wrong=await L.vaultKey('incorrect-passphrase',salt);await assert.rejects(L.openPhoto(sealed,wrong));
 console.log('PASS: routine personalization, rest days, date filters, wallpaper privacy, AES-GCM photo encryption and wrong-passphrase rejection');
})().catch(e=>{console.error(e);process.exit(1)})
// Formula only; no distance recommendation based on body weight.
assert.deepEqual(L.runMath(6,36,1.5),{pace:6,loops:4});
assert.equal(L.runMath(0,36,1.5).pace,null);
require('./public/personal-touch.js');
assert.equal(globalThis.EarnLoopPersonal.prompts.length,7);
assert.equal(globalThis.EarnLoopPersonal.moodMessages.length,5);
