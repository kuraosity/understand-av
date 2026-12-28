// Opens the built site as understandav.com and checks what each visit sends. Nothing leaves this computer.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('assert/strict'),U='https://understandav.com'
const T={html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',pdf:'application/pdf'}
async function visit(b,{setup,gpc,referer,mobile}={}){
 const c=await b.newContext(mobile?{viewport:{width:390,height:844},hasTouch:true,isMobile:true}:{viewport:{width:1280,height:900}}),sent=[],err=[]
 await c.addInitScript(gpc=>{Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false});if(gpc)Object.defineProperty(Navigator.prototype,'globalPrivacyControl',{get:()=>true})},!!gpc)
 if(setup)await c.addInitScript(setup)
 await c.route('**/*',r=>{const u=new URL(r.request().url());if(u.pathname==='/api/count'){sent.push(JSON.parse(r.request().postData()));return r.fulfill({status:204})}
  if(u.origin!==U)return r.fulfill({body:''});let f='dist'+u.pathname;if(f.endsWith('/'))f+='index.html';return fs.existsSync(f)?r.fulfill({body:fs.readFileSync(f),contentType:T[f.split('.').pop()]||'application/octet-stream'}):r.fulfill({status:404,path:'dist/404.html',contentType:'text/html'})})
 const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>err.push(e.message))
 const go=async path=>{await p.goto(U+path,{referer});await p.waitForTimeout(400)}
 return {c,p,sent,err,go}
}
async function main(){
 const b=await chromium.launch()
 const tests={
  async 'a visit, then another page'(){
   const v=await visit(b,{referer:'https://www.google.com/'});await v.go('/');assert.deepEqual(v.sent,[{page:'/',device:'computer',from:'search'}])
   await v.p.locator('a[href="/tools/"]').first().click();await v.p.waitForURL(U+'/tools/');await v.p.waitForTimeout(400);assert.deepEqual(v.sent[1],{page:'/tools/',device:'computer'})
   await v.p.reload();await v.p.waitForTimeout(400);assert.deepEqual(v.sent[2],{page:'/tools/',device:'computer'});assert.deepEqual(await v.c.cookies(),[]);assert.deepEqual(await v.p.evaluate(()=>Object.keys(localStorage)),[]);assert.deepEqual(v.err,[])
  },
  async 'where people come from, and phones'(){
   for(const [referer,from] of [[undefined,'direct'],['https://www.reddit.com/','social'],['https://chatgpt.com/','ai'],['https://gemini.google.com/','ai'],['https://school.example/','other']]){const v=await visit(b,{referer,mobile:true});await v.go('/quiz/');assert.deepEqual(v.sent,[{page:'/quiz/',device:'phone',from}]);await v.c.close()}
  },
  async 'finished things count once'(){
   const v=await visit(b);await v.go('/guides/feedback/');v.sent.length=0
   await v.p.evaluate(async()=>{const {crew}=await import('/play-kit.js'),{learn}=await import('/learn.js');crew.add('feedback');crew.add('feedback');learn.add('run-sound/feedback')})
   await v.p.locator('[data-keep=d],.finish button').first().click();await v.p.waitForTimeout(300);assert.deepEqual(v.sent.map(x=>x.done),['tool/feedback','step/run-sound/feedback','guide/feedback'])
   await v.go('/downloads/');v.sent.length=0;await v.p.locator('a[download$=".pdf"]').first().click();await v.go('/mini-golf/');await v.p.locator('.golf-play').click({noWaitAfter:true});await v.p.waitForTimeout(300);const done=v.sent.filter(x=>x.done).map(x=>x.done);assert.match(done[0],/^file\/[a-z0-9-]+\.pdf$/);assert.equal(done[1],'game/mini-golf')
  },
  async 'opting out'(){
   for(const o of [{gpc:true},{setup:()=>localStorage.setItem('uav.analytics.v2',JSON.stringify({value:'no',until:Date.now()+1e9}))}]){const v=await visit(b,o);await v.go('/');await v.go('/guides/feedback/');assert.deepEqual(v.sent,[])}
   const v=await visit(b);await v.go('/');assert.equal(v.sent.length,1);assert.equal(await v.p.locator('[data-analytics-status]').innerText(),'Google Analytics is off.');await v.p.locator('[data-analytics-no]').click();await v.go('/tools/');assert.equal(v.sent.length,1,'declining stops it straight away')
   const gone=await visit(b);await gone.go('/no-such-page/');assert.deepEqual(gone.sent,[])
  }
 }
 let bad=0;await Promise.all(Object.entries(tests).map(([n,f])=>f().then(()=>console.log('ok  ',n),e=>{bad=1;console.log('FAIL',n,e.message.slice(0,500))})))
 await b.close();console.log(bad?'count page failed':'count page passed');process.exit(bad)
}
main()
