// Find Your Starting Point: every set of answers gives a plan, the site follows it, the counts match, and guests can clear it.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),U=process.env.URL||'http://127.0.0.1:8640'
;(async()=>{
 const {ASK,plan,mine}=await import('../public/start-plan.js'),{START}=await import('../netlify/shared/counts.mjs')
 for(const [k,,l] of ASK)assert.deepEqual(START[k],l.map(x=>x[0]),'the counter knows every answer to '+k)
 let n=0;for(const [w] of ASK[0][2])for(const [l] of ASK[1][2])for(const [t] of ASK[2][2]){const p=plan({why:w,level:l,topic:t});assert(p.path&&p.guides.length>=6&&new Set(p.guides).size===p.guides.length);n++}
 assert.equal(n,144);console.log('ok   all 144 sets of answers give a plan')
 // The reason someone came changes what they see, even when the topic is the same.
 for(const [l] of ASK[1][2])for(const [t] of ASK[2][2]){const top=ASK[0][2].map(([w])=>plan({why:w,level:l,topic:t}).guides.slice(0,3).sort().join());assert.equal(new Set(top).size,6,l+' '+t+' looks the same to two kinds of visitor: '+top.join(' | '));for(const [w] of ASK[0][2]){const y=plan({why:w,level:l,topic:t}).why;assert(y.length>40&&y.length<190&&!/undefined/.test(y),y)}}
 console.log('ok   all six kinds of visitor get different guides on every topic')
 const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{})
 await Promise.all([[1280,900],[390,844],[320,640]].map(async([w,h])=>{
  const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'}),p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>{throw e});await c.route(x=>x.hostname!=='127.0.0.1',r=>r.abort())
  const fits=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no sideways scrolling at '+w),shot=async k=>process.env.SHOTS&&p.screenshot({path:process.env.SHOTS+'/start-'+k+'-'+w+'.png',fullPage:true})
  await p.goto(U+'/');assert.equal(await p.locator('.show-go a').first().getAttribute('href'),'/start/');await p.locator('.show-go a').first().click();await p.waitForURL('**/start/')
  await p.evaluate(()=>{window.said=[];addEventListener('uav-start',e=>said.push(e.detail))})
  const pick=t=>p.locator('.start-set button',{hasText:t}).click(),q=()=>p.locator('#start-box h2').first().innerText()
  assert.equal(await q(),'What Brings You Here?');await fits();await shot('ask');await pick('helping at an event');assert.equal(await q(),'How Much AV Have You Done?');assert.equal(await p.evaluate(()=>localStorage.getItem('uav.start.v1')),null,'nothing is saved before the last answer')
  await p.locator('.start-back').click();assert.equal(await p.locator('.was').innerText(),'I’m helping at an event');await pick('helping at an event');await pick('None yet');await pick('Sound');await p.locator('.start-path').waitFor()
  assert.deepEqual(await p.evaluate(()=>said),[{why:'event',level:'new',topic:'sound'}]);assert.equal(await p.locator('.start-path').getAttribute('href'),'/learn/run-sound/');assert.equal(await p.locator('.start-read li').count(),3);assert.equal(await p.locator('h1:visible').count(),1);assert.equal(await p.evaluate(()=>document.activeElement.tagName),'H1')
  assert.equal(await p.locator('.start-badge .on').count(),0,'the badge is blank until someone earns it');assert.equal(await p.evaluate(()=>localStorage.getItem('uav.badges.v1')),null,'answering earns nothing');await p.waitForTimeout(250);await fits();await shot('plan')
  assert.match(await p.locator('.start-why').innerText(),/helping at an event/);assert(await p.evaluate(()=>document.querySelector('.start-read').compareDocumentPosition(document.querySelector('.start-save'))&4),'the guides come before the account')
  await p.evaluate(()=>{window.done=[];addEventListener('uav-done',e=>done.push(e.detail));document.addEventListener('click',e=>{if(e.target.closest('.start-path,.start-read a'))e.preventDefault()})});await p.locator('.start-path').click();await p.locator('.start-read a').first().click();assert.deepEqual(await p.evaluate(()=>done),['start/go/event'],'opening the plan counts once')
  // The invitation opens the right window
  await p.locator('.start-join').click();await p.locator('.ac h2',{hasText:'Create an Account'}).waitFor();await p.locator('.ac-x').click();await p.locator('.start-in').click();await p.locator('.ac h2',{hasText:'Sign In to Save'}).waitFor();await p.locator('.ac-x').click()
  // The site follows the plan
  await p.goto(U+'/');await p.locator('.show-go a[href="/learn/run-sound/"]',{hasText:'Start your path'}).waitFor();await p.locator('.up[href="/learn/run-sound/"]',{hasText:'Your starting point'}).waitFor();await fits()
  await p.goto(U+'/profile/');await p.locator('#up-next[href="/learn/run-sound/"]').waitFor();await p.goto(U+'/learn/');await p.locator('[data-start-link]',{hasText:'Run Sound for a Small Event'}).waitFor();await fits()
  await p.goto(U+'/badges/');await p.locator('[data-near]:visible',{hasText:'Sound Ready badge'}).waitFor()
  // Finished guides leave the list, and a path in progress takes over the button
  await p.evaluate(()=>{localStorage.setItem('uav.learn.v1','["run-sound/pa-system"]')});await p.goto(U+'/start/');await p.locator('.start-earn',{hasText:'1 of 6 steps done'}).waitFor();assert.equal(await p.locator('.start-read a[href="/guides/pa-system/"]').count(),0);await p.goto(U+'/');await p.locator('.show-go a',{hasText:'Keep learning'}).waitFor()
  // Change and clear
  await p.goto(U+'/start/');await p.evaluate(()=>{window.said=[];addEventListener('uav-start',e=>said.push(e.detail))});await p.locator('.start-back',{hasText:'Change'}).click();await pick('helping at an event');await pick('None yet');await pick('Sound');assert.equal(await p.evaluate(()=>said.length),0,'the same answers aren’t counted twice')
  await p.locator('.start-back',{hasText:'Change'}).click();await pick('already work');await pick('all the time');await pick('Pick one');assert.equal(await p.locator('.start-path').getAttribute('href'),'/learn/run-a-big-show/');assert.equal(await p.evaluate(()=>said.length),1)
  await p.locator('.start-back',{hasText:'Change'}).click();await pick('planning an event');await pick('None yet');await pick('Sound');assert.match(await p.locator('.start-why').innerText(),/planner’s side/);assert(await p.evaluate(()=>document.querySelector('.start-read').compareDocumentPosition(document.querySelector('.start-path'))&4),'planners see guides first');await fits()
  await p.locator('.start-back',{hasText:'Clear'}).click();assert.equal(await q(),'What Brings You Here?');await p.reload();assert.equal(await q(),'What Brings You Here?');assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('uav.start.v1')).why),undefined)
  // Broken storage never breaks the page
  await p.evaluate(()=>localStorage.setItem('uav.start.v1','{"why":"<b>"}'));await p.reload();await p.locator('.start-set button').first().waitFor({state:'visible'});await c.close();console.log('ok   '+w+' wide')
 }))
 await b.close();console.log('start passed')
})().catch(e=>{console.error(e);process.exit(1)})
