// One clear next step after a tool, a guide, and a quiz; topic colors; and what each badge means. Run it while the built site is served on port 8640.
const {chromium}=require('playwright'),assert=require('assert'),fs=require('fs'),U='http://localhost:8640'
const RUN=['pa-system','microphone-choice','how-to-use-a-microphone','feedback','wireless-microphones','how-to-mix-sound'].map(s=>'run-sound/'+s)
;(async()=>{
 const b=await chromium.launch(),errors=[]
 const open=async(w,seed={})=>{const c=await b.newContext({viewport:{width:w,height:w<700?844:860},isMobile:w<700,hasTouch:w<700,reducedMotion:'reduce',acceptDownloads:true});await c.addInitScript(s=>{for(const k in s)if(!localStorage.getItem(k))localStorage.setItem(k,s[k])},seed);const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));return p}
 const fits=async p=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'the page slides sideways: '+p.url())
 // Solve a stand-in tool with the shared kit, the way every tool does.
 const win=async(p,slug)=>{await p.goto(U+'/guides/'+slug+'/');await p.evaluate(async()=>{const m=await import('/play-kit.js'),h=document.createElement('div');h.id='t';document.querySelector('#workshop').before(h);const g=m.game(h,{title:'T',intro:'I',html:'<button class="main next">Play again</button>'});g.win('Nice work!','Done.')});await p.waitForFunction(()=>!/More tools/.test(document.querySelector('#t').shadowRoot.querySelector('.go').textContent),null,{timeout:8000}).catch(()=>{});return p.evaluate(()=>{const r=document.querySelector('#t').shadowRoot,a=r.querySelector('.go');return {href:a.getAttribute('href'),text:a.textContent,tall:a.offsetHeight,again:r.querySelector('.next').classList.contains('after'),links:r.querySelectorAll('.won .go').length}})}
 const jobs={
  async tool(){for(const w of [1280,390]){
   let p=await open(w),r=await win(p,'feedback');assert.equal(r.href,'/guides/how-to-mix-sound/#workshop');assert(/^Next: /.test(r.text)&&r.tall>=52&&r.again&&!r.profile);await fits(p)
   p=await open(w,{'uav.crew.v1':JSON.stringify(['how-to-mix-sound','sound-check'])});r=await win(p,'feedback');assert.equal(r.href,'/guides/panel-microphones/#workshop','solved tools are skipped')
   const all=JSON.stringify(await (await p.request.get(U+'/guides.json')).json().then(v=>v.map(g=>g.slug)))
   p=await open(w,{'uav.crew.v1':all});r=await win(p,'feedback');assert.equal(r.href,'/tools/','all solved: back to the tools')
  }},
  async path(){const p=await open(1280);await p.goto(U+'/learn/run-sound/#step-4');const l=p.locator('#step-4 .curious a');await l.click();await p.waitForURL('**/guides/feedback/');const r=await p.evaluate(async()=>{const m=await import('/play-kit.js'),h=document.createElement('div');document.body.append(h);m.game(h,{title:'T',intro:'I',html:''}).win('A','B');const a=h.shadowRoot.querySelector('.go');return a.getAttribute('href')+a.textContent});assert.equal(r,'/learn/run-sound/#step-4Back to your path')},
  async guide(){
   let p=await open(1280);const asked=[];p.on('request',r=>asked.push(r.url()));await p.goto(U+'/guides/feedback/');await p.waitForTimeout(900);assert.equal(await p.locator('.next-card').getAttribute('href'),'/guides/how-to-mix-sound/');assert.equal(await p.locator('.also>div:last-child a').count(),2);assert.equal(await p.locator('.also>div:first-child a').count(),3);assert(!asked.some(u=>/guides\.json|next\.js/.test(u)),'first-time readers load nothing extra')
   p=await open(390,{'uav.guides.v1':JSON.stringify({'how-to-mix-sound':{d:5},'sound-check':{d:6}})});await p.goto(U+'/guides/feedback/');await p.waitForFunction(()=>document.querySelector('.next-card').getAttribute('href')==='/guides/panel-microphones/');assert(/Panel/.test(await p.locator('.next-card b').innerText()));await fits(p)
  },
  async colors(){
   const p=await open(1280),tone=(s,k)=>p.locator(s).first().evaluate((e,k)=>getComputedStyle(e,k[0]||null)[k[1]],k),want={audio:'rgb(255, 201, 40)',video:'rgb(255, 90, 54)',concerts:'rgb(240, 80, 158)',lighting:'rgb(22, 184, 212)',production:'rgb(47, 181, 124)','event-planning':'rgb(139, 108, 240)',fundamentals:'rgb(11, 90, 232)'}
   for(const t in want){await p.goto(U+'/'+t+'/');assert.equal(await tone('.topic-head',['::after','backgroundColor']),want[t],t);assert.equal(await tone('main .guideRow',['','color']).catch(()=>0)!==want[t]||t==='fundamentals',true)}
   await p.goto(U+'/guides/feedback/');assert.equal(await tone('.answer',['','borderLeftColor']),want.audio)
   await p.goto(U+'/articles/');assert.equal(await tone('.filter [data-topic=video]',['::before','backgroundColor']),want.video)
  },
  async badges(){for(const w of [1280,390]){
   let p=await open(w);await p.goto(U+'/learn/');assert(await p.locator('main a[href="/badges/"]').count()>0);await fits(p);await p.goto(U+'/learn/run-sound/');assert(!await p.locator('.badge-do').isVisible());assert(/run sound for a small event/.test(await p.locator('.learn-badge').innerText()))
   p=await open(w,{'uav.learn.v1':JSON.stringify([...RUN,'run-sound/final'])});await p.goto(U+'/learn/run-sound/');await p.locator('[data-badge-pic]').waitFor();await fits(p)
   if(w>700){const [d]=await Promise.all([p.waitForEvent('download'),p.locator('[data-badge-pic]').click()]);assert.equal(d.suggestedFilename(),'sound-ready-badge.png');assert(fs.statSync(await d.path()).size>40000,'the picture has something in it')}
   await p.goto(U+'/badges/');await p.locator('[data-badge="run-sound"].won').waitFor();assert(/Sound Ready/.test(await p.locator('[data-badge="run-sound"]').innerText()));await fits(p)
  }},
  // How badges are kept as the site grows, and how each one leads to the next
  async keeping(){
   const G=async(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),k),me=await (await fetch(U+'/me.json')).json(),audio=me.topics.find(t=>t.key==='audio').guides
   // Someone from before, who marked every Audio guide and scored 9, had Gold. They keep it, and the guides.
   let p=await open(1280,{'uav.guides.v1':JSON.stringify(Object.fromEntries(audio.map((g,i)=>[g,{d:i+1}]))),'uav.quiz.v1':'{"audio":9}'});await p.goto(U+'/badges/');await p.locator('[data-medal=audio].won').waitFor();assert.equal(await p.locator('[data-medal=audio]').getAttribute('data-level'),'3');assert.equal(await p.locator('[data-medal=audio] em').innerText(),'Score 10 on the quiz for Platinum');await p.waitForFunction(()=>localStorage.getItem('uav.badges.v1'));assert.equal((await G(p,'uav.badges.v1'))['medal/audio'][0],3)
   // The site grows: forty new Audio guides, and ranks that take more. Nothing drops.
   p=await open(1280,{'uav.badges.v1':'{"medal/audio":[3,5],"path/run-sound":[2,5],"rank":[4,5]}','uav.crew.v1':JSON.stringify([audio[0]])});await p.route('**/me.json',r=>r.fulfill({json:{...me,topics:me.topics.map(t=>t.key==='audio'?{...t,guides:[...audio,...Array.from({length:40},(_,i)=>'new-'+i)]}:t)}}));await p.goto(U+'/badges/');await p.locator('[data-medal=audio].won').waitFor()
   assert.deepEqual(await p.evaluate(()=>[document.querySelector('[data-medal=audio]').dataset.level,document.querySelector('[data-badge=run-sound]').dataset.level,document.querySelector('.case-rank b').textContent]),['3','2','Show Caller'])
   // A new topic nobody has touched starts at the beginning
   assert.equal(await p.locator('[data-medal=video] em').innerText(),'3 guides for Bronze')
   // One tap from the closest badge to a game that counts
   p=await open(390,{'uav.crew.v1':JSON.stringify(audio.slice(0,2))});await p.goto(U+'/badges/');const near=p.locator('[data-near]');await near.locator('b',{hasText:'Audio badge'}).waitFor();assert.equal(await near.locator('em').innerText(),'1 more guide for Bronze');assert.equal(await near.getAttribute('href'),'/guides/'+audio[2]+'/#workshop');await near.click();await p.waitForURL('**/guides/'+audio[2]+'/#workshop')
   // Winning there says what was earned, with the next thing to play. No link drops anyone on their profile.
   await p.goto(U+'/about/');await win(p,audio[2]);const said=await p.evaluate(async()=>{for(let i=0;i<40;i++){const g=[...document.querySelectorAll('*')].map(e=>e.shadowRoot).find(r=>r?.querySelector('.gains'));if(g)return {text:g.querySelector('.gains').textContent,to:[...g.querySelectorAll('.gains a')].map(a=>a.getAttribute('href'))};await new Promise(r=>setTimeout(r,100))}});assert(/You earned Bronze: Audio badge/.test(said.text),said.text);assert(said.to.includes('/badges/')&&!said.to.some(h=>h.startsWith('/profile/')))
   await fits(p);assert.deepEqual((await G(p,'uav.badges.v1'))['medal/audio'][0],1)
   // Looking at the Badge Case saves nothing
   p=await open(1280);await p.goto(U+'/badges/');await p.waitForTimeout(900);assert.equal(await p.evaluate(()=>localStorage.length),0)
  }
 }
 const want=process.argv.slice(2);await Promise.all((want.length?want:Object.keys(jobs)).map(async k=>{await jobs[k]();console.log('ok   '+k)}))
 assert.deepEqual(errors,[]);await b.close();console.log('Next step, topic colors, and badge meanings passed')
})().catch(e=>{console.error(e.stack.slice(0,900));process.exit(1)})
