// Edit Profile: picking a picture, a color, and a name, the pictures that open with a badge, and odd saved values.
const {chromium}=require('playwright'),assert=require('assert/strict'),U='http://127.0.0.1:8640',S=process.env.SHOTS
const steps=['pa-system','microphone-choice','how-to-use-a-microphone','feedback','wireless-microphones','how-to-mix-sound','final'].map(x=>'run-sound/'+x)
async function run(b,name,o){
 const c=await b.newContext(o),p=await c.newPage(),err=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>err.push(e.message))
 const shot=n=>S&&p.screenshot({path:S+'/me-'+name+'-'+n+'.png'}),get=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('uav.me.v1')))
 await p.goto(U+'/profile/');assert.equal(await p.locator('h1').innerText(),'My Profile');await p.locator('#me-pic svg').waitFor();await shot('start');assert.equal(await get(),null,'nothing saved before a choice')
 await p.locator('#me-edit').click();await p.locator('.me-box h2').waitFor();assert.equal(await p.locator('.me-pick input').count(),13);assert.equal(await p.locator('.me-shut').count(),11)
 await p.locator('input[value=platypus]').check();await p.locator('input[value=signal]').check();await p.locator('#me-name').fill('  <b>Sam</b> & the very long name');await shot('window')
 assert(await p.evaluate(()=>document.querySelector('.me-box').scrollWidth<=document.querySelector('.me-box').clientWidth))
 let v=await get();assert.deepEqual([v.a,v.c,v.n],['platypus','signal','<b>Sam</b> & the v']);await p.locator('#me-name').fill('Sam');await p.locator('.me-box .ac-main').click()
 assert.equal(await p.locator('h1').innerText(),'Sam’s Profile');assert(await p.locator('#me-edit').evaluate(e=>e===document.activeElement));await shot('done')
 await p.reload();assert.equal(await p.locator('h1').innerText(),'Sam’s Profile')
 // A badge opens its picture
 await p.evaluate(v=>localStorage.setItem('uav.learn.v1',JSON.stringify(v)),steps);await p.goto(U+'/learn/run-sound/#final');const z=p.locator('#badge-pic');await z.locator('svg').waitFor();await z.scrollIntoViewIfNeeded();await shot('prize');await z.locator('button').click();assert.equal((await get()).a,'gold-lion');assert.equal((await get()).n,'Sam');await z.locator('a').click();await p.waitForURL('**/profile/')
 await p.locator('#me-edit').click();assert.equal(await p.locator('.me-pick input').count(),14);assert(await p.locator('input[value=gold-lion]').isChecked());await p.locator('.me-shut').first().click();await p.waitForURL('**/learn/join-a-crew/')
 // Odd values never break the page
 for(const bad of ['nope','[]','{"a":"x","c":5,"n":{"y":1}}','{"a":"__proto__","n":"\\u202e\\u0000"}']){await p.evaluate(x=>localStorage.setItem('uav.me.v1',x),bad);await p.goto(U+'/profile/');await p.locator('#me-pic svg').waitFor();assert(await p.locator('h1').isVisible())}
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(err,[]);console.log('ok  ',name);await c.close()
}
async function main(){const b=await chromium.launch();try{await Promise.all([run(b,'pc',{viewport:{width:1280,height:860}}),run(b,'phone',{viewport:{width:390,height:844},isMobile:true,hasTouch:true}),run(b,'small',{viewport:{width:320,height:640}})]);console.log('me passed')}catch(e){console.log(e);process.exitCode=1}await b.close()}
main()
