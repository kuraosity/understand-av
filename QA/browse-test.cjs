// Checks the lists that show a few cards at a time. Run after a build, with dist served on port 8640.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),U=process.env.URL||'http://localhost:8640';let bad=0
const ok=(v,t)=>{if(!v){bad++;console.log('FAIL',t)}}
{const p=await b.newPage();await p.goto(U+'/');const on=await p.locator('.cue').waitFor({timeout:4000}).then(()=>true,()=>false);if(!on){bad++;console.log('homepage lights buttons are missing')}await p.close()}
// Round buttons with only a picture inside: the picture sits in the middle, on every kind of page and screen.
await Promise.all([1280,820,390,320].map(async w=>{const p=await b.newPage({viewport:{width:w,height:820}});for(const u of ['/','/audio/','/learn/','/guides/feedback/','/profile/','/games/']){await p.goto(U+u);const off=await p.evaluate(()=>[...document.querySelectorAll('a,button')].filter(a=>a.offsetWidth>30&&a.offsetWidth<60&&Math.abs(a.offsetWidth-a.offsetHeight)<3&&!a.innerText.trim()&&a.querySelector('svg')).flatMap(a=>{const r=a.getBoundingClientRect(),s=a.querySelector('svg').getBoundingClientRect(),x=s.x+s.width/2-r.x-r.width/2,y=s.y+s.height/2-r.y-r.height/2;return s.width&&Math.abs(x)+Math.abs(y)>2?[(a.ariaLabel||a.className)+' '+x.toFixed()+','+y.toFixed()]:[]}));ok(!off.length,w+' '+u+' off center: '+off)}await p.close()}))
await Promise.all([[1440,0],[390,1]].flatMap(([w,ph])=>[['/tools/','main '],['/articles/','.library '],['/articles/','#stories ']].map(async([u,B])=>{
 const open=B==='#stories '
 const c=await b.newContext({viewport:{width:w,height:820},hasTouch:!!ph,isMobile:!!ph}),p=await c.newPage(),T=t=>w+' '+u+' '+B+t;p.on('pageerror',e=>ok(0,T(e.message)))
 let loads=0;p.on('load',()=>loads++)
 await p.goto(U+u);const size=open?3:9,vis=()=>p.locator(B+'.browse-grid>*:visible').count(),say=()=>p.locator(B+'.browse [role=status]').textContent(),wait=()=>p.waitForTimeout(700)
 const total=await p.locator(B+'.browse-grid>*').count()
 if(!open){ok(await vis()===0,T('starts closed'));await p.click(B+'.browse-open');await wait();const y=await p.evaluate(()=>document.querySelector('.browse-body').getBoundingClientRect().top);ok(y>=0&&y<180,T('lands on list '+y))}
 ok(await vis()===size,T('first page '+await vis()));const before=loads
 await p.click(B+'.browse [data-step="1"]');await wait();ok((await say()).startsWith((size+1)+'–'),T('next '+await say()))
 // Fast clicks land on the last page and stop there.
 for(let i=0;i<Math.ceil(total/size)+2;i++)await p.locator(B+'.browse [data-step="1"]').click({force:true});await wait();ok((await say()).includes('–'+total+' of '+total),T('end '+await say()));ok(await vis()===(total%size||size),T('last page count'))
 for(let i=0;i<Math.ceil(total/size)+2;i++)await p.locator(B+'.browse [data-step="-1"]').click({force:true});await wait();ok((await say()).startsWith('1–'),T('back to start'))
 if(ph){const g=await p.locator(B+'.browse-grid').boundingBox();await p.evaluate(B=>{const g=document.querySelector(B+'.browse-grid'),t=(n,x)=>{const o=new Touch({identifier:1,target:g,clientX:x,clientY:300});g.dispatchEvent(new TouchEvent(n,{touches:n==='touchend'?[]:[o],changedTouches:[o],bubbles:true}))};t('touchstart',300);t('touchend',120)},B);await wait();ok((await say()).startsWith((size+1)+'–'),T('swipe'))}
 if(!open){
  await p.locator('.filter button',{hasText:'Video'}).click();await wait();const n=+(await say()).split(' of ')[1];ok(n>=8&&await vis()===Math.min(9,n),T('video '+await say()))
  await p.locator('.filter button',{hasText:'All'}).first().click();await wait();await p.locator('.browse-pages button').nth(2).click();await wait();ok((await say()).startsWith('19–'),T('page 3'))
  const y=await p.evaluate(()=>document.querySelector('.browse-body').getBoundingClientRect().top);ok(y>-5&&y<200,T('page click shows top '+y))}
 ok(loads===before,T('no refresh'))
 const was=await say(),card=p.locator(B+'.browse-grid>*:visible').nth(1);await card.scrollIntoViewIfNeeded();const sy=await p.evaluate(()=>scrollY);await card.click();await p.waitForLoadState();await p.waitForTimeout(400);ok(!p.url().endsWith(u),T('opened '+p.url()));await p.goBack();await wait();ok(await say()===was,T('back keeps page '+await say()));const s2=await p.evaluate(()=>scrollY);ok(Math.abs(s2-sy)<90,T('back keeps spot '+sy+' '+s2))
 const n=await b.newContext({javaScriptEnabled:false,viewport:{width:w,height:820}}),q=await n.newPage();await q.goto(U+u);ok(await q.locator(B+'.browse-grid>*:visible').count()===total,T('without scripts'));await n.close();await c.close()})))
await b.close();console.log(bad?bad+' failed':'browse passed');process.exit(bad?1:0)})()
