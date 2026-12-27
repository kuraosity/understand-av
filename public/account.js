// Saved progress: guides, quiz scores, solved tools, and the games. Everything works as a guest. People who sign in keep it on every device.
// Nothing here contacts Google until someone opens the sign-in window, or has signed in on this device before.
// These values are public by design. The rules in account/firestore.rules decide who can read what.
const CONFIG={apiKey:'AIzaSyBl-r7Kb69eSJr12A79viTNsE9Nj2e22Co',authDomain:'understand-av.firebaseapp.com',projectId:'understand-av',appId:'1:453229545738:web:77946d53cd92ced573d2f3'}
const COURSES=['av-golf:patch-bay','av-golf:dry-run','av-golf:white-balance'],GAFF='uav.gaff.v1',GUIDES='uav.guides.v1',QUIZ='uav.quiz.v1',CREW='uav.crew.v1',LEARN='uav.learn.v1',KEYS=[...COURSES,'av-golf:course',GAFF,GUIDES,QUIZ,CREW,LEARN]
const NOTE='uav.account.v1',MINOR='uav.account.guest',NEXT='uav.account.next',LEAST=8
const bar=document.querySelector('.save-bar'),stage=document.querySelector('.golf-stage')
// This file runs in three places: on every page for the header button, on the two game pages, and inside the games, where the build adds it.
const profile=location.pathname==='/profile/'
const inGame=/^\/(mini-golf|gaff-roll)\/play\//.test(location.pathname),framed=self!==top
const outer=()=>{try{return inGame&&framed&&parent.document.querySelector('.golf-stage')?parent:null}catch{return null}}
const host=outer(),alone=inGame&&!framed
const store={get(k,s=localStorage){try{return s.getItem(k)}catch{return null}},set(k,v,s=localStorage){try{s.setItem(k,v);return true}catch{return false}},cut(k){try{localStorage.removeItem(k)}catch{}}}
const parse=t=>{try{const v=JSON.parse(t);return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch{return null}}

// ---- The progress on this device, always written in the same order so two copies can be compared.
const pack=o=>JSON.stringify(Object.fromEntries(KEYS.filter(k=>o?.[k]&&typeof o[k]==='object').map(k=>[k,o[k]])))
// Solved tools and learning paths are lists. Everything else is a set of named values.
const list=t=>{try{const v=JSON.parse(t);return Array.isArray(v)?v:null}catch{return null}}
const local=()=>pack(Object.fromEntries(KEYS.map(k=>[k,([CREW,LEARN].includes(k)?list:parse)(store.get(k))])))
const has=t=>t!=='{}'
const count=o=>Object.keys(o||{}).length
// Two devices played apart. Keep the best of both.
export function merge(aText,bText){
 const a=parse(aText)||{},b=parse(bText)||{},out={...b,...a}
 for(const k of COURSES){
  const x=a[k],y=b[k]
  if(!x||!y)continue
  const best={...y.best}
  for(const [h,n] of Object.entries(x.best||{}))best[h]=best[h]?Math.min(best[h],n):n
  const rounds=[x.bestRound,y.bestRound].filter(Boolean).sort((p,q)=>(q.holes||0)-(p.holes||0)||p.strokes-q.strokes)
  out[k]={...x,round:count(x.round)>=count(y.round)?x.round||{}:y.round,best,bestRound:rounds[0]||null}
 }
 const c='av-golf:course'
 if(a[c]&&b[c])out[c]={...a[c],met:[...new Set([...(b[c].met||[]),...(a[c].met||[])])]}
 // Coins get spent, so a mix of two saves would not add up. Keep the one that has been played more.
 const played=s=>[].concat(s?.shows||[]).reduce((n,x)=>n+(x?.runs||0),0),gx=a[GAFF],gy=b[GAFF]
 if(gx&&gy){const [more,less]=played(gx)>=played(gy)?[gx,gy]:[gy,gx];out[GAFF]={...more,notes:[...new Set([...(more.notes||[]),...(less.notes||[])])]}}
 // Guides keep the newest answer, quizzes the best score, and tools and learning paths everything that was finished.
 const g=GUIDES,q=QUIZ
 if(a[g]&&b[g]){const all={};for(const s of new Set([...Object.keys(a[g]),...Object.keys(b[g])])){const x=a[g][s]||{},y=b[g][s]||{};all[s]={};for(const w of ['s','d']){const n=Math.abs(x[w]||0)>=Math.abs(y[w]||0)?x[w]:y[w];if(n)all[s][w]=n}}out[g]=all}
 if(a[q]&&b[q]){out[q]={...b[q]};for(const [k,n] of Object.entries(a[q]))if(!(out[q][k]>=n))out[q][k]=n}
 for(const k of [CREW,LEARN])if(Array.isArray(a[k])&&Array.isArray(b[k]))out[k]=[...new Set([...b[k],...a[k]])]
 return pack(out)
}
const mark=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h+'.'+t.length}
// An open game holds its progress in memory, so it closes while the saved copy changes. The note goes last, so a half-finished change never counts as saved.
async function put(text,note){
 const o=parse(text)||{},write=()=>{for(const k of KEYS)o[k]?store.set(k,JSON.stringify(o[k])):store.cut(k);if(local()!==text)throw Error('storage');note&&store.set(NOTE,note)}
 if(alone){
  // The game fills the window, so load it again. The line the build adds to the game puts this in place before it starts.
  write();store.set(NEXT,JSON.stringify(Object.fromEntries([...KEYS.map(k=>[k,o[k]?JSON.stringify(o[k]):null]),...note?[[NOTE,note]]:[]])),sessionStorage)
  location.reload();return new Promise(()=>{})
 }
 const f=stage?.querySelector('iframe'),src=f?.getAttribute('src'),onload=f?.onload
 if(f){f.onload=null;await new Promise(done=>{f.addEventListener('load',done,{once:true});f.src='about:blank';setTimeout(done,1500)})}
 try{write()}finally{if(f){f.onload=onload;f.src=src}}
}

// ---- Firebase
let sdk,auth,db,user=null,known,ready=false
const load=()=>known||(known=import('/account-sdk.js').then(m=>{
 const app=m.initializeApp(CONFIG)
 auth=m.initializeAuth(app,{persistence:[m.indexedDBLocalPersistence,m.browserLocalPersistence],popupRedirectResolver:m.browserPopupRedirectResolver})
 db=m.getFirestore(app);sdk=m
 return new Promise(done=>m.onAuthStateChanged(auth,u=>{
  const before=user?.uid;user=u
  // Remember the account right away, in case they leave before the first save is done.
  if(u){store.set('uav.account.seen','1');if(parse(store.get(NOTE))?.uid!==u.uid)store.set(NOTE,JSON.stringify({uid:u.uid}));if(u.uid!==before)sync()}
  if(!u&&parse(store.get(NOTE)))store.cut(NOTE)
  ready=true
  paint();done()
 }))
}).catch(e=>{known=null;throw e}))

// ---- Saving. rev goes up by one with each save, so a device can tell when another one has played.
let state='idle',busy=null,timer=0,last=0,held=false
// Loading a full-window game again would stop a round, so a newer save waits for the start screen.
const resting=()=>!alone||document.body.matches('.title,.at-home')
async function save(){
 const now=local(),uid=user.uid,saved=parse(store.get(NOTE)),same=saved?.uid===uid,ref=sdk.doc(db,'saves',uid)
 const [text,rev]=await sdk.runTransaction(db,async t=>{
  const d=await t.get(ref),cloud=d.exists()?pack(parse(d.data().data)):null,at=d.exists()?d.data().rev:0
  const next=cloud===null?now:same&&saved.rev===at?now:same&&saved.mark===mark(now)?cloud:merge(now,cloud)
  if(next===cloud||cloud===null&&!has(next))return [next,at]
  t.set(ref,{v:1,rev:at+1,at:sdk.serverTimestamp(),data:next})
  return [next,at+1]
 })
 if(user?.uid!==uid)return
 // The player kept going while this was on its way. Leave the device alone and go again.
 if(local()!==now)return later(1000)
 const note=JSON.stringify({uid,rev,mark:mark(text)})
 if(text===now)return void store.set(NOTE,note)
 if(!resting())return void(held=true)
 held=false;await put(text,note)
}
function sync(){
 if(!user)return Promise.resolve(false)
 if(busy)return busy.then(()=>state!=='bad'&&sync())
 clearTimeout(timer);timer=0;last=Date.now();state='saving';paint()
 return busy=save().then(()=>{state='saved';return true},()=>{state='bad';later(30000);return false}).finally(()=>{busy=null;paint()})
}
function later(wait){if(!timer)timer=setTimeout(()=>{timer=0;sync()},wait)}
const differs=()=>{const n=parse(store.get(NOTE));return !n||n.mark!==mark(local())}
// The game in the frame tells this page each time it saves. Wait a little, so a busy round makes one save and not twenty.
const soon=()=>later(Math.max(4000,20000-(Date.now()-last)))
addEventListener('storage',e=>{if(e.key===NOTE)paint();if(user&&KEYS.includes(e.key)&&differs())soon()})
document.addEventListener('visibilitychange',()=>{if(user&&!busy&&(document.visibilityState==='visible'||differs()))sync()})
addEventListener('pageshow',e=>{if(e.persisted&&user)sync()})
addEventListener('online',()=>{if(user)sync()})
// A guide, a quiz, or a tool on this page changed. Someone who is signed in gets it saved. For a guest, nothing is sent.
addEventListener('uav-progress',()=>{if(!user)paint();if(user)later(1200);else if(parse(store.get(NOTE)))load().catch(()=>{state='bad';paint()})})

// ---- The line under the game, and the buttons in the header, the phone menu, and the games
const inside=()=>!!user||!ready&&!!parse(store.get(NOTE))
const lead=bar?.querySelector('b'),more=bar?.querySelector('span'),open=bar?.querySelector('button'),doors=document.querySelectorAll('[data-account]'),mine=document.querySelectorAll('[data-mine]')
let pill
function paint(){
 const on=inside()
 if(bar){
  lead.textContent=on?'Signed in':'Playing as a guest'
  more.textContent=!on?'Your progress stays on this device.':state==='bad'?'We couldn’t save just now. We’ll keep trying.':!user||state==='saving'?'Saving your progress…':'Your progress is saved to your account.'
  open.textContent=on?'My account':'Sign in to save'
 }
 doors.forEach(d=>{d.textContent=on?'My Profile':'Sign in';on?d.removeAttribute('aria-haspopup'):d.setAttribute('aria-haspopup','dialog')})
 // Guests get a link to their profile too: always in the phone menu, and in the header once there's something in it. Signed in, the button is the link.
 mine.forEach(a=>{a.hidden=on||a.dataset.mine==='saved'&&!has(local())})
 document.documentElement.dataset.account=!on?'':state==='bad'?'bad':'in'
 pill?.()
 dispatchEvent(new Event('uav-account-changed'))
}

// ---- The window
let box,view
const WORDS={
 'invalid-credential':'That email and password don’t match. Try again, or reset your password.','wrong-password':'That password isn’t right. Try again.','user-not-found':'That email and password don’t match. Try again, or reset your password.',
 'email-already-in-use':'You already have an account with this email. Sign in instead.','invalid-email':'Check the email address.','weak-password':'Choose a longer password.','password-does-not-meet-requirements':'Choose a longer password.',
 'too-many-requests':'Too many tries. Wait a few minutes, then try again.','popup-blocked':'Your browser blocked the Google window. Allow pop-ups for this site, then try again.','network-request-failed':'We can’t reach the sign-in service. Check your connection.',
 'user-disabled':'This account is turned off. Contact us for help.','user-mismatch':'That’s a different account. Choose the one you signed in with.','operation-not-allowed':'Sign-in isn’t ready yet. You can carry on as a guest.','configuration-not-found':'Sign-in isn’t ready yet. You can carry on as a guest.','unauthorized-domain':'Sign-in isn’t ready yet. You can carry on as a guest.'
}
const said=e=>{const c=String(e?.code||'').replace('auth/','');return ['popup-closed-by-user','cancelled-popup-request'].includes(c)?'':WORDS[c]||'Something went wrong. Try again in a moment.'}
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December']
const field=(id,label,kind,auto)=>'<label for="ac-'+id+'">'+label+'</label><input id="ac-'+id+'" name="'+id+'" type="'+kind+'" autocomplete="'+auto+'" required>'
const google=t=>'<button type="button" class="ac-google" data-do="google"><img src="/google-g.svg" width="20" height="20" alt="">'+t+'</button>'
const back=()=>'<button type="button" class="ac-main" data-do="close">'+(bar||inGame?'Back to the game':'Done')+'</button>'
const usesGoogle=()=>user.providerData.some(p=>p.providerId==='google.com'),usesPassword=()=>user.providerData.some(p=>p.providerId==='password')
const VIEWS={
 age:()=>['When Were You Born?','We ask everyone, and we don’t keep your answer.','<form data-do="age"><div class="ac-two"><div><label for="ac-month">Month</label><select id="ac-month" name="month" required><option value="">Choose</option>'+MONTHS.map((m,i)=>'<option value="'+i+'">'+m+'</option>').join('')+'</select></div><div><label for="ac-year">Year</label><input id="ac-year" name="year" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="YYYY" autocomplete="off" required></div></div><button class="ac-main">Continue</button></form>'],
 guest:()=>['Keep Going as a Guest','Accounts aren’t available for you right now. Everything works the same without one, and your progress stays on this device.',back()],
 enter:()=>['Sign In to Save','Keep your saved guides, scores, and game progress on any device.',google('Continue with Google')+'<p class="ac-or"><span>or</span></p><form data-do="enter">'+field('email','Email','email','email')+field('password','Password','password','current-password')+'<button class="ac-main">Sign in</button></form><div class="ac-links"><button type="button" data-go="create">Create an account</button><button type="button" data-go="reset">Forgot password?</button></div>'],
 create:()=>['Create an Account','We’ll use your email only for your account.',google('Continue with Google')+'<p class="ac-or"><span>or</span></p><form data-do="create">'+field('email','Email','email','email')+field('password','Password, at least '+LEAST+' characters','password','new-password').replace('required>','minlength="'+LEAST+'" required>')+'<button class="ac-main">Create account</button></form><p class="ac-small">By creating an account, you agree to our <a href="/terms/">Terms</a>. Our <a href="/privacy/#game-accounts">Privacy page</a> explains what we keep.</p><div class="ac-links"><button type="button" data-go="enter">I already have an account</button></div>'],
 wait:()=>['One Moment','We’re opening your account.',''],
 reset:()=>['Reset Your Password','We’ll email you a link to choose a new one.','<form data-do="reset">'+field('email','Email','email','email')+'<button class="ac-main">Send the link</button></form><div class="ac-links"><button type="button" data-go="enter">Back to sign in</button></div>'],
 sent:()=>['Check Your Email','If that address has an account, a link is on its way. Look in your spam folder too.','<button type="button" class="ac-main" data-go="enter">Back to sign in</button>'],
 home:()=>['Your Account','<b class="ac-who"></b>'+(user.emailVerified||usesGoogle()?'':'<br>We sent a link to confirm your email. Open it when you can.'),(bar||inGame?'':profile?'':'<div class="ac-games"><a href="/profile/">Open my profile</a></div>')+back()+'<div class="ac-links"><button type="button" data-do="out">Sign out</button><button type="button" data-go="drop">Delete my account</button></div><p class="ac-small">Signing out removes your progress and saved guides from this device. They stay in your account.</p>'],
 drop:()=>['Delete Your Account?','This deletes your account and the progress saved in it. You can’t undo it. The progress on this device stays.',usesPassword()?'<form data-do="drop">'+field('password','Your password','password','current-password')+'<button class="ac-main ac-stop">Delete my account</button></form><div class="ac-links"><button type="button" data-go="home">Keep my account</button></div>':'<button type="button" class="ac-main ac-stop" data-do="drop">Confirm with Google and delete</button><div class="ac-links"><button type="button" data-go="home">Keep my account</button></div>'],
 gone:()=>['Account Deleted','You can keep using everything as a guest.',back()]
}
function show(name){
 // Every way to a new account goes through the age question first.
 if(name==='create'&&!passed)name='age'
 const email=box.querySelector('[name=email]')?.value||''
 view=name
 const [title,text,body]=VIEWS[name]()
 box.innerHTML='<div class="ac"><button type="button" class="ac-x" data-do="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2 id="ac-title" tabindex="-1">'+title+'</h2><p class="ac-text">'+text+'</p>'+body+'<p class="ac-say" role="alert"></p></div>'
 if(box.querySelector('.ac-who'))box.querySelector('.ac-who').textContent=user.email||''
 if(email&&box.querySelector('[name=email]'))box.querySelector('[name=email]').value=email
 if(inGame)box.querySelectorAll('a').forEach(a=>{a.target='_blank'})
 box.querySelector('h2').focus({preventScroll:true})
}
const tell=t=>{box.querySelector('.ac-say').textContent=t}
function wait(on){box.querySelectorAll('button:not(.ac-x),input,select').forEach(x=>{x.disabled=on});box.firstElementChild?.setAttribute('aria-busy',String(on))}
const old=(month,year)=>{const d=new Date();return (d.getFullYear()-year)*12+d.getMonth()-month}
const DO={
 close(){box.close()},
 async age(f){
  const month=+f.month,year=+f.year,months=old(month,year)
  if(!(months>=0&&months<1440))return tell('Check the year.')
  // Someone turns 13 at some point in month 156, so wait until that month is over.
  if(months<=156){store.set(MINOR,'1',sessionStorage);return show('guest')}
  passed=true;await load();show('create')
 },
 async google(){if(!passed)return show('age');await sdk.signInWithPopup(auth,new sdk.GoogleAuthProvider());show('home')},
 async enter(f){await sdk.signInWithEmailAndPassword(auth,f.email.trim(),f.password);show('home')},
 async create(f){const r=await sdk.createUserWithEmailAndPassword(auth,f.email.trim(),f.password);sdk.sendEmailVerification(r.user).catch(()=>{});show('home')},
 async reset(f){
  try{await sdk.sendPasswordResetEmail(auth,f.email.trim())}catch(e){if(e.code!=='auth/user-not-found')throw e}
  show('sent')
 },
 async out(){
  if(!await Promise.race([sync(),new Promise(r=>setTimeout(r,12000,false))]))return tell('We couldn’t save your latest progress, so you’re still signed in. Check your connection and try again.')
  const u=user;clearTimeout(timer);timer=0
  await sdk.signOut(auth);store.cut(NOTE);state='idle';held=false
  if(u)await put('{}')
  paint();box.close()
 },
 async drop(f){
  if(f)await sdk.reauthenticateWithCredential(user,sdk.EmailAuthProvider.credential(user.email,f.password))
  else await sdk.reauthenticateWithPopup(user,new sdk.GoogleAuthProvider())
  if(busy)await busy
  clearTimeout(timer);timer=0
  const u=user
  await sdk.deleteDoc(sdk.doc(db,'saves',u.uid));await sdk.deleteUser(u)
  store.cut(NOTE);state='idle';show('gone')
 }
}
async function run(name,data){
 tell('');wait(true)
 try{if(!['close','age'].includes(name))await load();await DO[name](data)}catch(e){tell(said(e))}
 finally{wait(false)}
}
let passed=false,room=document.body,from
async function start(door){
 from=door
 if(!box){
  box=document.createElement('dialog');box.className='ac-box';box.setAttribute('aria-labelledby','ac-title');room.append(box)
  box.addEventListener('click',e=>{
   if(e.target===box)return box.close()
   const b=e.target.closest('button');if(!b)return
   if(b.dataset.go)show(b.dataset.go);else if(b.dataset.do==='close')box.close();else if(b.dataset.do)run(b.dataset.do)
  })
  box.addEventListener('submit',e=>{e.preventDefault();run(e.target.dataset.do,Object.fromEntries(new FormData(e.target)))})
  box.addEventListener('close',()=>{box.replaceChildren();from?.focus({preventScroll:true})})
 }
 box.showModal()
 // Signed in before, but this page hasn’t asked Google yet.
 if(!user&&inside()){
  show('wait')
  try{await load()}catch{return tell('We can’t reach the sign-in service. Check your connection.')}
  if(!box.open||view!=='wait')return
 }
 show(user?'home':store.get(MINOR,sessionStorage)?'guest':passed||store.get('uav.account.seen')?'enter':'age')
 if(view==='enter')load().catch(()=>tell('We can’t reach the sign-in service. Check your connection.'))
}

// ---- Inside a game: one button on its start screen. It lives in its own shadow root, so the game’s styles and keys don’t reach it.
function join(){
 const home=document.querySelector('#title,#home'),exit=document.querySelector('#back,.back.corner')
 if(!home)return
 const spot=document.createElement('span'),root=spot.attachShadow({mode:'open'})
 root.innerHTML='<link rel="stylesheet" href="/game-account.css"><button type="button" class="ac-pill" hidden></button>'
 const b=root.querySelector('button')
 for(const k of ['keydown','keyup','keypress'])spot.addEventListener(k,e=>e.stopPropagation())
 // Beside the way back to the site, or in its corner when the game doesn’t show one.
 let words=['Sign in to save','Sign in']
 const place=()=>{
  if(!document.body.matches('.title,.at-home'))return
  // Small phones get the shorter words, so both buttons fit in one row.
  const r=exit?.getBoundingClientRect(),seen=r?.width>0,fits=()=>r.left-8-b.offsetWidth>=8
  b.textContent=words[0];if(seen&&!fits())b.textContent=words[1]
  const beside=seen&&fits()
  if(exit)b.style.backgroundColor=getComputedStyle(exit).backgroundColor
  b.style.top=(!seen?14:beside?r.top:r.bottom+8)+'px';b.style.right=(beside?innerWidth-r.left+8:16)+'px'
 }
 pill=()=>{const now=host?host.document.documentElement.dataset.account:document.documentElement.dataset.account;words=now==='bad'?['Not saved yet','Not saved']:now?['Progress saved','Saved']:['Sign in to save','Sign in'];place()}
 home.append(spot)
 root.querySelector('link').addEventListener('load',()=>{b.hidden=false;place()})
 addEventListener('resize',place)
 new MutationObserver(()=>{place();if(held&&user&&resting())sync()}).observe(document.body,{attributes:true,attributeFilter:['class']})
 if(host){
  host.addEventListener('uav-account-changed',pill);host.document.addEventListener('fullscreenchange',()=>setTimeout(place,60))
  addEventListener('pagehide',()=>host.removeEventListener('uav-account-changed',pill))
  b.addEventListener('click',()=>host.dispatchEvent(new Event('uav-account-open')));pill()
 }else{
  // The game doesn’t announce its saves in its own window, so look now and then.
  room=root;b.addEventListener('click',()=>start(b));setInterval(()=>{if(user&&!document.hidden&&!held&&differs())soon()},5000)
 }
}

if(inGame){if(host||alone)join()}
else{
 if(bar){open.addEventListener('click',()=>start(open));addEventListener('uav-account-open',()=>start(stage.querySelector('iframe')));bar.hidden=false}
 // The phone menu closes first, so its button isn’t left behind the window.
 if(profile)addEventListener('uav-account-open',e=>start(e.detail))
 // Signed in, the header button leads to the profile. On a game page it opens the window, so a game in progress stays open.
 doors.forEach(d=>d.addEventListener('click',()=>{if(inside()&&!bar&&!profile)return void(location.href='/profile/');const m=d.closest('details.menu');if(m)m.open=false;start(m?m.querySelector('summary'):d)}))
}
if(!host){
 paint()
 // The games and the profile keep in step on their own. Other pages wait for a click, unless this device has something new to save.
 if((bar||alone||profile)&&parse(store.get(NOTE))||!inGame&&parse(store.get(NOTE))&&differs())load().catch(()=>{state='bad';paint()})
}
