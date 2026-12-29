// The four drawings on the Tools page, and the level filter on All Guides. Needs a server on port 8640.
const {chromium}=require('playwright'),assert=require('assert/strict');(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROME}),U='http://127.0.0.1:8640'
 for(const width of [1280,390]){const p=await b.newPage({viewport:{width,height:900}});p.on('pageerror',e=>{throw e});await p.goto(U+'/tools/')
  const set=(id,n,v)=>p.locator('#'+id+' [name='+n+']').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))},v)
  const say=id=>p.locator('#'+id+' output').innerText(),pic=id=>p.locator('#'+id+' .calc-pic').innerHTML()
  for(const [id,moves] of [['power-load',[['watts',2400,'no room to spare'],['watts',2500,'trips'],['amps',30,'fits'],['watts',0,'Nothing']]],['speaker-delay',[['dist',300,'Wait 266'],['temp',110,'Wait 256']]],['projector-lens',[['dist',48,'long-throw'],['wide',24,'2.0 to 1'],['dist',10,'short-throw']]],['wide-screen',[['lap',40,'4,224'],['count',1,'no seam'],['count',5,'6,528'],['lap',0,'a line at every join']]]])
   for(const [n,v,want] of moves){const was=await pic(id);await set(id,n,v);assert((await say(id)).includes(want),id+' '+n+' '+v+': '+await say(id));assert.notEqual(await pic(id),was,id+' draws the change')}
  await p.locator('#power-load input').first().focus();await p.keyboard.press('ArrowRight');assert.match(await say('power-load'),/fits/)
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.close()}
 const p=await b.newPage({viewport:{width:1280,height:900}});await p.goto(U+'/articles/#all');const box=p.locator('.browse').first(),count=async()=>+(await box.locator('[role=status]').innerText()).split(' of ')[1],key=(n)=>box.getByRole('button',{name:n,exact:true}),all=await count();let sum=0
 for(const n of ['Basics','Working Crew','Professional']){await key(n).click();await p.waitForTimeout(600);const c=await count();assert(c>9);sum+=c;assert((await box.locator('.guideRow:visible small').allInnerTexts()).every(t=>t.endsWith(n)))}
 assert.equal(sum,all);await key('Concerts').click();await p.waitForTimeout(600);const few=await count();assert(few>0&&few<9)
 await box.locator('.guideRow:visible').first().click();await p.goBack();await p.waitForTimeout(500);assert.equal(await count(),few,'coming back keeps both filters')
 await b.close();console.log('Sliders and level filter passed')})().catch(e=>{console.error(e);process.exit(1)})
