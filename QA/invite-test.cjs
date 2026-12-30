// Offers to save in a guide: they come right after a win, one at a time, and never to someone who said not now. Run it while the built site is served on port 8640.
const {chromium}=require('playwright'),assert=require('assert'),U='http://127.0.0.1:8640/guides/feedback/'
;(async()=>{
 const b=await chromium.launch()
 await Promise.all([1280,390,320].map(async w=>{
  const c=await b.newContext({viewport:{width:w,height:844},reducedMotion:'reduce'}),p=await c.newPage(),asked=[];p.setDefaultTimeout(8000);p.on('pageerror',e=>{throw e});p.on('request',r=>asked.push(r.url()));await c.route(x=>x.hostname!=='127.0.0.1',r=>r.abort())
  const box=p.locator('.save-now'),fits=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'sideways at '+w),shot=async(k)=>process.env.SHOTS&&(await box.scrollIntoViewIfNeeded(),p.screenshot({path:process.env.SHOTS+'/invite-'+k+'-'+w+'.png'}))
  const kind=async k=>{await p.locator('.save-now[data-kind='+k+']').waitFor();assert.equal(await box.count(),1,'one at a time');await fits();await shot(k)}
  await p.goto(U);await p.waitForTimeout(600);assert.equal(await box.count(),0,'nothing before a win');assert(!asked.some(u=>u.includes('invite.js')),'nothing extra loads')
  // Quick Check, then saving the guide, then the tool
  for(const q of await p.locator('.check-q').all())await q.locator('button').nth(+await q.getAttribute('data-right')).click()
  await kind('check');await p.locator('[data-keep=s]').click();await kind('later')
  await p.evaluate(async()=>{const m=await import('/progress.js');m.crew.add('feedback')});await kind('tool');assert.match(await box.innerText(),/Audio badge/)
  assert(await p.evaluate(()=>document.querySelector('#workshop av-play').nextElementSibling.matches('.save-now')),'right under the tool')
  await p.locator('#guide-save',{hasText:'finished your first guide'}).waitFor()
  // The window opens on a new account, with Google first, and closing it comes back to the same button
  await box.getByRole('button',{name:'Save it free'}).click();await p.locator('.ac h2',{hasText:'Create an Account'}).waitFor();assert.equal(await p.locator('.ac button:not(.ac-x)').first().innerText(),'Continue with Google')
  const y=await p.evaluate(()=>scrollY);await p.locator('.ac-x').click();assert.equal(await p.evaluate(()=>scrollY),y);assert.equal(await p.evaluate(()=>document.activeElement.textContent),'Save it free')
  // Signing in clears it, and counts the moment once
  assert.deepEqual(await p.evaluate(()=>{const said=[];addEventListener('uav-done',e=>said.push(e.detail));document.documentElement.dataset.account='in';dispatchEvent(new Event('uav-account-changed'));dispatchEvent(new Event('uav-account-changed'));return said}),['join/tool']);assert.equal(await box.count(),0);assert(!await p.locator('#guide-save').isVisible())
  // Not now lasts a week, on every guide
  const again=async()=>{await p.goto('http://127.0.0.1:8640/guides/sound-check/');await p.locator('[data-keep=s]').click();await p.waitForTimeout(400)}
  await again();await box.getByRole('button',{name:'Not now'}).click();assert.equal(await box.count(),0);await p.evaluate(()=>import('/progress.js').then(m=>m.crew.add('sound-check')));await p.waitForTimeout(400);assert.equal(await box.count(),0,'it stays away');await p.locator('#guide-save',{hasText:'finished 2 guides'}).waitFor()
  await p.evaluate(()=>{localStorage.setItem('uav.later.v1',String(Date.now()-7*864e5-1));localStorage.removeItem('uav.guides.v1')});await again();assert.equal(await box.count(),1,'a week later it can come back')
  await c.close();console.log('ok   '+w+' wide')
 }))
 await b.close();console.log('invite passed')
})().catch(e=>{console.error(e);process.exit(1)})
