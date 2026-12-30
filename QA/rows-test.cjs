// Checks the rows that open in place on guides and topic pages. Run after a build, with dist served on port 8640.
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),U=process.env.URL||'http://localhost:8640';let bad=0,n=0
const ok=(v,t)=>{if(!v){bad++;console.log('FAIL',t)}},guides=fs.readdirSync('dist/guides').filter(x=>fs.existsSync('dist/guides/'+x+'/index.html')).map(x=>'/guides/'+x+'/'),topics=['fundamentals','audio','video','lighting','production','concerts','event-planning'].map(x=>'/'+x+'/')
const jobs=[1440,390].flatMap(w=>[...guides,...topics].map(u=>[w,u]))
await Promise.all([0,1,2,3].map(async()=>{let job;while(job=jobs.shift()){const [w,u]=job,T=t=>w+' '+u+' '+t,p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>ok(0,T(e.message)))
 await p.goto(U+u);const total=await p.locator('details.row:not(.row-more .row)').count(),guide=u.startsWith('/guides/');ok(total>0,T('has rows'))
 ok(await p.locator('details.row[open]').count()===0,T('starts closed'));if(guide)ok(await p.locator('details.row:visible #common-questions').count()===1,T('common questions show'));ok(await p.locator('details.row:visible').count()===(guide&&total>8?7:total),T('rows showing '+await p.locator('details.row:visible').count()+'/'+total))
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),T('too wide'))
 await p.locator('details.row>summary').first().click();ok(await p.locator('.row-in').first().waitFor({timeout:12000}).then(()=>true,()=>false),T('opens'));await p.locator('details.row>summary').first().click()
 if(guide){
  await p.locator('[data-open-all]').click();await p.waitForTimeout(350);ok(await p.locator('details.row[open]:visible').count()===total,T('open all'));ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),T('too wide when open'))
  await p.locator('[data-open-all]').click();ok(await p.locator('details.row[open]').count()===0,T('close all'))
  // The row before Common Questions is folded away on long guides. A link to it must open it and show its heading.
  const id=await p.locator('details.row>summary h2').nth(total-2).getAttribute('id');await p.goto('about:blank');await p.goto(U+u+'#'+id);await p.waitForTimeout(500)
  const at=await p.evaluate(id=>{const h=document.getElementById(id);return {open:h.closest('details.row').open,y:h.getBoundingClientRect().top,end:innerHeight+scrollY>=document.documentElement.scrollHeight-4}},id);ok(at.open&&at.y>0&&(at.y<260||at.end&&at.y<900),T('link lands '+JSON.stringify(at)))
 }n++;await p.close()}}))
const c=await b.newContext({javaScriptEnabled:false}),q=await c.newPage();await q.goto(U+'/guides/av-technician/');ok(await q.locator('details.row:visible').count()===9,'without scripts');await q.locator('details.row>summary').last().click();await q.waitForTimeout(400);ok(await q.locator('.row-in').last().isVisible(),'opens without scripts')
// Glossary: one letter at a time, search looks everywhere, and a link to a word shows it.
const g=await b.newPage(),shown=()=>g.locator('.term-list li:visible').count();await g.goto(U+'/guides/av-glossary/');const a=await shown(),all=await g.locator('.term-list li').count();ok(a>0&&a<20,'one letter '+a)
await g.locator('.letters a',{hasText:'S'}).click();ok((await g.locator('.term-list li:visible').first().getAttribute('id')).startsWith('term-s'),'letter S');const letterS=await shown()
await g.locator('basics-lab input').fill('monitor');ok(await shown()>1,'search '+await shown());await g.locator('basics-lab button').first().click();ok(await shown()===letterS,'clear '+await shown())
await g.goto('about:blank');await g.goto(U+'/guides/av-glossary/#term-xlr');await g.waitForTimeout(500);ok(await g.locator('#term-xlr').isVisible()&&await g.evaluate(()=>{const y=document.getElementById('term-xlr').getBoundingClientRect().top;return y>40&&y<500}),'word link');console.log(all+' terms, '+n+' pages')
await b.close();console.log(bad?bad+' failed':'rows passed');process.exit(bad?1:0)})()
