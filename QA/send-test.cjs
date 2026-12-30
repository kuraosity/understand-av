// The Badge Case: only an earned badge can be sent, and the picture is made on the device.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs'),U=process.env.URL||'http://127.0.0.1:8640'
;(async()=>{
 const me=await (await fetch(U+'/me.json')).json(),audio=me.topics.find(t=>t.key==='audio').guides.slice(0,4),run=me.paths[0],b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{})
 await Promise.all([[1280,false],[390,true]].map(async([w,touch])=>{
  const c=await b.newContext({viewport:{width:w,height:900},reducedMotion:'reduce',hasTouch:touch,isMobile:touch}),p=await c.newPage();p.setDefaultTimeout(9000);p.on('pageerror',e=>{throw e});await c.route(x=>x.hostname!=='127.0.0.1',r=>r.abort())
  await p.goto(U+'/badges/');await p.waitForTimeout(500);assert.equal(await p.locator('.case-send').count(),0,'nothing to send before a badge is earned')
  await p.evaluate(([a,l])=>{localStorage.setItem('uav.crew.v1',JSON.stringify(a));localStorage.setItem('uav.learn.v1',JSON.stringify(l));localStorage.setItem('uav.quiz.v1','{"audio":9}')},[audio,[...run.steps.map(s=>run.slug+'/'+s),run.slug+'/final']]);await p.reload();await p.locator('.case-send').nth(1).waitFor()
  for(const x of await p.locator('.case-send').all())assert.equal(await x.evaluate(e=>e.parentElement.querySelector('a').classList.contains('won')),true)
  if(touch){
   await p.evaluate(()=>{window.sent=[];navigator.canShare=()=>true;navigator.share=async d=>{sent.push([d.files[0].name,d.files[0].size])}});await p.locator('#run-sound .case-send').tap();await p.waitForFunction(()=>sent.length);const [n,s]=(await p.evaluate(()=>sent))[0];assert.equal(n,'sound-ready-badge.png');assert(s>30000)
  }else for(const id of ['run-sound','audio']){const [d]=await Promise.all([p.waitForEvent('download'),p.locator('#'+id+' .case-send').click()]);const f=(process.env.SHOTS||'/tmp')+'/send-'+id+'.png';await d.saveAs(f);assert(fs.statSync(f).size>30000)}
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/case-'+w+'.png'});await c.close()
 }));await b.close();console.log('send passed')
})().catch(e=>{console.error(e);process.exit(1)})
