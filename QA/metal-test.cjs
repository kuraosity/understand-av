// The metals above Gold for topic badges: what opens them, what the page says, and that the last one shows only to people with Platinum.
// Needs a server on port 8640: python3 -m http.server 8640 -d dist
const {chromium}=require('playwright'),assert=require('assert/strict'),U='http://127.0.0.1:8640',W=864e5
;(async()=>{const b=await chromium.launch(),me=await fetch(U+'/me.json').then(r=>r.json()),audio=me.topics.find(t=>t.key==='audio').guides
 const open=async(badges,q)=>{const c=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});await c.route(x=>x.hostname!=='127.0.0.1',r=>r.abort());const p=await c.newPage();p.on('pageerror',e=>{throw e});await p.goto(U+'/about/');await p.evaluate(([a,b,q])=>{localStorage.setItem('uav.crew.v1',JSON.stringify(a));localStorage.setItem('uav.quiz.v1',JSON.stringify({audio:q}));if(b)localStorage.setItem('uav.badges.v1',JSON.stringify(b))},[audio.slice(0,7),badges,q]);return p}
 const spot=p=>p.locator('.me-medals [data-medal=audio]'),quiz=await fetch(U+'/quiz.json').then(r=>r.json()),right=new Map(quiz.flatMap(x=>x.list.map(l=>[l[1],l[2]])))
 const perfect=async p=>{await p.goto(U+'/quiz/?topic=audio');const v=p.locator('av-quiz');await v.locator('.big').click();for(let i=0;i<10;i++){const q=await v.locator('.q').innerText();await v.locator('.pick',{has:p.locator('span',{hasText:new RegExp('^'+right.get(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')})}).click();await v.locator('.dock .main').click()}await v.locator('.gains').waitFor();return v.locator('.gains').innerText()}
 // Gold asks for a 10. A 10 is Platinum, with the day the last one opens.
 let p=await open(null,9);await p.goto(U+'/badges/');await p.locator('.me-medals .won[data-medal=audio]').waitFor();assert.match(await spot(p).innerText(),/Gold[^]*Score 10 on the quiz for Platinum/)
 assert.match(await perfect(p),/You earned Platinum: Audio badge[^]*Iridium opens/)
 assert.match(await perfect(p),/Platinum Audio badge/);assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('uav.badges.v1'))['medal/audio'][0]),4,'a second 10 on the same day changes nothing')
 p=await open(null,9)
 for(const u of ['/','/learn/','/learn/run-sound/','/badges/','/profile/']){await p.goto(U+u);await p.waitForTimeout(250);assert(!/iridium/i.test(await p.locator('body').innerText()),u+' names it too early');assert(!/iridium/i.test(await (await fetch(U+u)).text()),u+' has it in the page')}
 // A week later one more 10 earns the last metal, and it stays.
 p=await open({'medal/audio':[4,Date.now()-8*W]},10);await p.goto(U+'/badges/');await p.locator('.me-medals .won[data-medal=audio]').waitFor();assert.match(await spot(p).innerText(),/Iridium is open\. Score another 10/)
 assert.match(await p.locator('[data-near]').innerText(),/Audio badge/)
 assert.match(await perfect(p),/You earned Iridium: Audio badge/);await p.goto(U+'/badges/');await p.locator('.me-medals .won[data-medal=audio]').waitFor();assert.equal(await spot(p).getAttribute('data-level'),'5');assert.equal(await spot(p).locator('.extra').count(),2)
 if(process.env.SHOTS){await p.evaluate(()=>localStorage.setItem('uav.badges.v1',JSON.stringify({rank:[3,1],...Object.fromEntries(['run-sound','join-a-crew','light-a-stage','run-the-screens','plan-an-event'].map((s,i)=>['path/'+s,[i+1,Date.now()]])),...Object.fromEntries(['fundamentals','audio','video','lighting','production'].map((s,i)=>['medal/'+s,[i+1,Date.now()]]))})));await p.reload();await p.waitForTimeout(700);await p.screenshot({path:process.env.SHOTS+'/case.png',fullPage:true})
  await p.goto(U+'/learn/plan-an-event/');await p.waitForTimeout(500);const [d]=await Promise.all([p.waitForEvent('download'),p.locator('[data-badge-pic]').click()]);await d.saveAs(process.env.SHOTS+'/keep.png');await p.goto(U+'/learn/');await p.waitForTimeout(600);await p.screenshot({path:process.env.SHOTS+'/cards.png'})}
 console.log('The metals above Gold passed');await b.close()
})().catch(e=>{console.error(e);process.exit(1)})
