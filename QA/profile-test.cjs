// Saves and finishes guides as a guest, then checks My Profile. Run after npm run build: node QA/profile-test.cjs   (SHOTS=folder saves pictures.)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict')
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json'}
const srv=http.createServer((q,r)=>{let f=path.join('dist',decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f)){r.statusCode=404;return r.end()}r.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f))})
srv.listen(0,async()=>{const root='http://localhost:'+srv.address().port,b=await chromium.launch(),errors=[];let failed
 const run=async(w,name)=>{const c=await b.newContext({viewport:{width:w,height:900},hasTouch:w<500,isMobile:w<500}),p=await c.newPage(),out=[];p.on('pageerror',e=>errors.push(name+' '+e.message));await c.route(u=>u.origin!==root,r=>{out.push(r.request().url());r.abort()})
  const shot=n=>process.env.SHOTS&&p.screenshot({path:path.join(process.env.SHOTS,'me-'+name+'-'+n+'.png'),fullPage:n!=='guide'}),fits=async t=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+' '+t+' slides sideways')
  await p.goto(root+'/profile/');await p.locator('#later-none').waitFor();assert.match(await p.locator('#up-next').innerText(),/Start here/);assert(await p.locator('#fun').isHidden());await fits('empty');await shot('empty')
  assert.equal(await p.locator('#later-list li').count(),0);assert.equal(await p.evaluate(()=>localStorage.length),0,'looking saves nothing')
  for(const s of ['feedback','stage-plot','pa-system']){await p.goto(root+'/guides/'+s+'/');const k=p.locator('[data-keep=s]');assert.equal(await k.getAttribute('aria-pressed'),'false');await k.click();assert.equal((await k.innerText()).trim(),'Saved');assert(await p.locator('.keep a').isVisible());await p.waitForTimeout(5)}
  await fits('guide');await shot('guide')
  const d=p.locator('[data-keep=d]');await d.scrollIntoViewIfNeeded();await d.click();assert.equal((await d.innerText()).trim(),'Finished');assert.equal(await p.locator('[data-keep=s]').getAttribute('aria-pressed'),'false','a finished guide leaves the list');if(process.env.SHOTS)await p.screenshot({path:path.join(process.env.SHOTS,'me-'+name+'-finish.png')})
  await p.evaluate(()=>{localStorage.setItem('uav.quiz.v1','{"audio":8}');localStorage.setItem('uav.crew.v1','["feedback","pa-system","dmx-lighting","imag"]');localStorage.setItem('av-golf:patch-bay','{"best":{"a":3,"b":2}}');localStorage.setItem('uav.gaff.v1','{"v":3,"shows":[{"best":1240.4,"runs":3}]}')})
  await p.goto(root+'/profile/');await p.locator('#later-list li').first().waitFor();assert.deepEqual(await p.locator('#later-list b').allInnerTexts().then(x=>x.length),2);assert.match(await p.locator('#later-list b').first().innerText(),/Stage Plot/,'newest first')
  assert.match(await p.locator('#read-count').innerText(),/^1 guide finished out of 45/);assert.equal(await p.locator('[data-topic-card=audio] summary small').innerText(),'1 of 8 finished · Quiz 8 of 10');assert.equal(await p.locator('[data-topic-card=audio] li.done').count(),2);assert.match(await p.locator('#up-next').innerText(),/Stage Plot/);assert(await p.locator('[data-topic-card=production]').getAttribute('open')!==null,'the current topic is open')
  for(const [q,t] of [['#tools-count','4 of 45 solved'],['#rank-name','Stagehand'],['.rank-words p','4 more to Technician'],['.rank-next b','Technician'],['#golf-count','2 holes finished out of 54'],['#gaff-count','Best roll: 1,240 ft']])assert.equal(await p.locator(q).innerText(),t)
  await fits('full');await shot('full')
  await p.locator('#later-list button').first().click();assert.equal(await p.locator('#later-list li').count(),1);assert(await p.evaluate(()=>document.activeElement.matches('#later-list button')),'focus stays in the list')
  await p.locator('[data-topic-card=audio] summary').click();await p.locator('[data-score=audio]',{hasText:'Best: 8 of 10'}).waitFor();await p.locator('[data-topic-card=audio] li a').nth(1).click();await p.waitForURL('**/guides/microphone-choice/')
  // The homepage suggests the same guide
  await p.goto(root+'/');await p.locator('.up',{hasText:'Pick up where you left off'}).waitFor();assert.match(await p.locator('.up').innerText(),/Microphone Feedback/);await fits('home')
  if(name==='computer'){const v=p.locator('.ex-one').nth(2);await v.locator('.ex-topic').hover();await v.locator('.ex-go a').first().waitFor({state:'visible'});await v.locator('.ex-go a').last().click();await p.waitForURL('**/guides/led-pixel-pitch/#workshop')}
  else{await p.locator('.ex-topic').nth(1).click();await p.waitForURL('**/audio/')}
  // The Lighting medal: four guides and the quiz
  const light=p.locator('[data-topic-card=lighting]'),was=await p.evaluate(()=>[localStorage.getItem('uav.guides.v1'),localStorage.getItem('uav.quiz.v1')])
  await p.evaluate(()=>{const v=JSON.parse(localStorage.getItem('uav.guides.v1')||'{}');for(const g of ['stage-lighting','color-temperature','uplighting','dmx-lighting'])v[g]={d:1};localStorage.setItem('uav.guides.v1',JSON.stringify(v))});await p.goto(root+'/profile/')
  assert.equal(await light.locator('summary small').innerText(),'4 of 4 finished · Take the quiz to earn the medal');assert.equal(await light.locator('.medal.won').count(),0)
  await p.evaluate(()=>localStorage.setItem('uav.quiz.v1',JSON.stringify({...JSON.parse(localStorage.getItem('uav.quiz.v1')||'{}'),lighting:7})));await p.reload()
  assert.equal(await light.locator('summary small').innerText(),'Medal earned · Quiz 7 of 10');assert.equal(await light.locator('.medal.won').count(),1)
  await p.evaluate(([g,q])=>{for(const [k,v] of [['uav.guides.v1',g],['uav.quiz.v1',q]])v===null?localStorage.removeItem(k):localStorage.setItem(k,v)},was)
  // A learning path in progress comes before any guide
  await p.evaluate(()=>localStorage.setItem('uav.learn.v1','["run-sound/pa-system"]'));await p.goto(root+'/');await p.locator('.up[href="/learn/run-sound/#step-2"]',{hasText:'Pick the Right Mic'}).waitFor()
  await p.goto(root+'/profile/');assert.match(await p.locator('#up-next').innerText(),/Pick the Right Mic\s+Run Sound for a Small Event · Step 2 of 6/)
  await p.locator('#profile-door').click();await p.locator('.ac h2',{hasText:'When Were You Born?'}).waitFor();await p.keyboard.press('Escape')
  assert.deepEqual(out.filter(u=>/google|firebase/.test(u)),[],'a guest contacts nobody');console.log(name+' ok');await c.close()}
 try{await Promise.all([run(1280,'computer'),run(390,'phone')]);assert.deepEqual(errors,[]);console.log('profile passed')}catch(e){failed=1;console.error(e)}
 await b.close();srv.close();process.exit(failed||0)})
