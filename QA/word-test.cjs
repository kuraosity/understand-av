// The word "Explained" on the homepage: it moves with the stage lights, takes the color picked on the desk, and stays still when asked.
const {chromium,devices}=require('playwright'),assert=require('assert/strict');(async()=>{
 const {defaultBrowserType,...phone}=devices['iPhone 13'],b=await chromium.launch(),U=process.env.BASE||'http://127.0.0.1:8640/'
 const open=async o=>{const c=await b.newContext(o);await c.route(u=>u.hostname!=='127.0.0.1',r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>{throw e});await p.goto(U);return p}
 const look=p=>p.locator('.show h1 em').evaluate(e=>({one:e.style.getPropertyValue('--w0'),at:e.style.getPropertyValue('--ax'),text:e.textContent,clip:getComputedStyle(e).webkitBackgroundClip}))
 const until=async(p,ok,t)=>{for(let i=0;i<80;i++){if(ok(await look(p)))return;await p.waitForTimeout(100)}assert.fail(t+' '+JSON.stringify(await look(p)))}
 const green=v=>{const [r,g,b]=v.one.split(' ').map(Number);return g>r+60&&g>b+30},blue=v=>{const [r,g,b]=v.one.split(' ').map(Number);return b>g+50}
 for(const [n,o] of [['computer',{viewport:{width:1440,height:810}}],['phone',phone]]){
  const p=await open(o);await p.waitForSelector('.show.moving',{state:'attached'});await until(p,blue,'starts blue')
  const a=await look(p);assert.equal(a.text,'Explained.');assert.equal(a.clip,'text');await until(p,v=>v.at!==a.at,'moves')
  const pick=i=>p.locator('.tint button').nth(i).click()
  await pick(4);await until(p,green,'turns green')
  await p.locator('.hold').click();await p.waitForTimeout(400);const still=await look(p);await p.waitForTimeout(500);assert.deepEqual(await look(p),still,'pause stops it')
  await pick(0);await until(p,blue,'paused, a new color still shows')
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));console.log('ok  ',n);await p.context().close()
 }
 const p=await open({reducedMotion:'reduce'});await p.waitForTimeout(2500);const v=await look(p);assert.equal(v.at,'');assert.equal(v.clip,'text');console.log('ok   less motion')
 await b.close();console.log('word passed')
})().catch(e=>{console.error(e);process.exit(1)})
