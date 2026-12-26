// Saved progress for the games. Anyone can play as a guest. People who sign in keep their progress on every device.
// Nothing here contacts Google until someone opens the sign-in window, or has signed in on this device before.
// These values are public by design. The rules in account/firestore.rules decide who can read what.
const CONFIG={apiKey:'AIzaSyBl-r7Kb69eSJr12A79viTNsE9Nj2e22Co',authDomain:'understand-av.firebaseapp.com',projectId:'understand-av',appId:'1:453229545738:web:77946d53cd92ced573d2f3'}
const COURSES=['av-golf:patch-bay','av-golf:dry-run','av-golf:white-balance'],GAFF='uav.gaff.v1',KEYS=[...COURSES,'av-golf:course',GAFF]
const NOTE='uav.account.v1',MINOR='uav.account.guest',LEAST=8
const bar=document.querySelector('.save-bar'),stage=document.querySelector('.golf-stage')
const store={get(k,s=localStorage){try{return s.getItem(k)}catch{return null}},set(k,v,s=localStorage){try{s.setItem(k,v);return true}catch{return false}},cut(k){try{localStorage.removeItem(k)}catch{}}}
const parse=t=>{try{const v=JSON.parse(t);return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch{return null}}

// ---- The progress on this device, always written in the same order so two copies can be compared.
const pack=o=>JSON.stringify(Object.fromEntries(KEYS.filter(k=>o?.[k]&&typeof o[k]==='object').map(k=>[k,o[k]])))
const local=()=>pack(Object.fromEntries(KEYS.map(k=>[k,parse(store.get(k))])))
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
 return pack(out)
}
const mark=t=>{let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h+'.'+t.length}
// An open game holds its progress in memory, so it closes while the saved copy changes.
async function put(text){
 const o=parse(text)||{},f=stage?.querySelector('iframe'),src=f?.getAttribute('src'),onload=f?.onload
 if(f){f.onload=null;await new Promise(done=>{f.addEventListener('load',done,{once:true});f.src='about:blank';setTimeout(done,1500)})}
 for(const k of KEYS)o[k]?store.set(k,JSON.stringify(o[k])):store.cut(k)
 if(f){f.onload=onload;f.src=src}
}

// ---- Firebase
let sdk,auth,db,user=null,known,settled
const load=()=>sdk?Promise.resolve():known||(known=import('/account-sdk.js').then(m=>{
 const app=m.initializeApp(CONFIG)
 auth=m.initializeAuth(app,{persistence:[m.indexedDBLocalPersistence,m.browserLocalPersistence],popupRedirectResolver:m.browserPopupRedirectResolver})
 db=m.getFirestore(app);sdk=m
 return settled=new Promise(done=>m.onAuthStateChanged(auth,u=>{
  const before=user?.uid;user=u
  if(u){store.set('uav.account.seen','1');if(u.uid!==before)sync()}
  if(!u&&parse(store.get(NOTE)))store.cut(NOTE)
  paint();done()
 }))
}).catch(e=>{known=null;throw e}))

// ---- Saving. rev goes up by one with each save, so a device can tell when another one has played.
let state='idle',busy=null,timer=0,last=0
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
 if(text!==now)await put(text)
 store.set(NOTE,JSON.stringify({uid,rev,mark:mark(text)}))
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
addEventListener('storage',e=>{if(user&&KEYS.includes(e.key)&&differs())later(Math.max(4000,20000-(Date.now()-last)))})
document.addEventListener('visibilitychange',()=>{if(user&&!busy&&(document.visibilityState==='visible'||differs()))sync()})
addEventListener('pageshow',e=>{if(e.persisted&&user)sync()})
addEventListener('online',()=>{if(user)sync()})

// ---- The line under the game
const lead=bar.querySelector('b'),more=bar.querySelector('span'),open=bar.querySelector('button')
function paint(){
 lead.textContent=user?'Signed in':'Playing as a guest'
 more.textContent=!user?'Your progress stays on this device.':state==='bad'?'We couldn’t save just now. We’ll keep trying.':state==='saving'?'Saving your progress…':'Your progress is saved to your account.'
 open.textContent=user?'My account':'Sign in to save'
}

// ---- The window
let box,view
const WORDS={
 'invalid-credential':'That email and password don’t match. Try again, or reset your password.','wrong-password':'That password isn’t right. Try again.','user-not-found':'That email and password don’t match. Try again, or reset your password.',
 'email-already-in-use':'You already have an account with this email. Sign in instead.','invalid-email':'Check the email address.','weak-password':'Choose a longer password.','password-does-not-meet-requirements':'Choose a longer password.',
 'too-many-requests':'Too many tries. Wait a few minutes, then try again.','popup-blocked':'Your browser blocked the Google window. Allow pop-ups for this site, then try again.','network-request-failed':'We can’t reach the sign-in service. Check your connection.',
 'user-disabled':'This account is turned off. Contact us for help.','user-mismatch':'That’s a different account. Choose the one you signed in with.','operation-not-allowed':'Sign-in isn’t ready yet. You can keep playing as a guest.','configuration-not-found':'Sign-in isn’t ready yet. You can keep playing as a guest.','unauthorized-domain':'Sign-in isn’t ready yet. You can keep playing as a guest.'
}
const said=e=>{const c=String(e?.code||'').replace('auth/','');return ['popup-closed-by-user','cancelled-popup-request'].includes(c)?'':WORDS[c]||'Something went wrong. Try again in a moment.'}
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December']
const field=(id,label,kind,auto)=>'<label for="ac-'+id+'">'+label+'</label><input id="ac-'+id+'" name="'+id+'" type="'+kind+'" autocomplete="'+auto+'" required>'
const google=t=>'<button type="button" class="ac-google" data-do="google"><img src="/google-g.svg" width="20" height="20" alt="">'+t+'</button>'
const usesGoogle=()=>user.providerData.some(p=>p.providerId==='google.com'),usesPassword=()=>user.providerData.some(p=>p.providerId==='password')
const VIEWS={
 age:()=>['When Were You Born?','We ask everyone, and we don’t keep your answer.','<form data-do="age"><div class="ac-two"><div><label for="ac-month">Month</label><select id="ac-month" name="month" required><option value="">Choose</option>'+MONTHS.map((m,i)=>'<option value="'+i+'">'+m+'</option>').join('')+'</select></div><div><label for="ac-year">Year</label><input id="ac-year" name="year" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" placeholder="YYYY" autocomplete="off" required></div></div><button class="ac-main">Continue</button></form>'],
 guest:()=>['Keep Playing as a Guest','Accounts aren’t available for you right now. Both games work the same without one, and your progress stays on this device.','<button type="button" class="ac-main" data-do="close">Back to the game</button>'],
 enter:()=>['Sign In to Save','Keep your progress in both games, on any device.',google('Continue with Google')+'<p class="ac-or"><span>or</span></p><form data-do="enter">'+field('email','Email','email','email')+field('password','Password','password','current-password')+'<button class="ac-main">Sign in</button></form><div class="ac-links"><button type="button" data-go="create">Create an account</button><button type="button" data-go="reset">Forgot password?</button></div>'],
 create:()=>['Create an Account','We’ll use your email only for your account.',google('Continue with Google')+'<p class="ac-or"><span>or</span></p><form data-do="create">'+field('email','Email','email','email')+field('password','Password, at least '+LEAST+' characters','password','new-password').replace('required>','minlength="'+LEAST+'" required>')+'<button class="ac-main">Create account</button></form><p class="ac-small">By creating an account, you agree to our <a href="/terms/">Terms</a>. Our <a href="/privacy/#game-accounts">Privacy page</a> explains what we keep.</p><div class="ac-links"><button type="button" data-go="enter">I already have an account</button></div>'],
 reset:()=>['Reset Your Password','We’ll email you a link to choose a new one.','<form data-do="reset">'+field('email','Email','email','email')+'<button class="ac-main">Send the link</button></form><div class="ac-links"><button type="button" data-go="enter">Back to sign in</button></div>'],
 sent:()=>['Check Your Email','If that address has an account, a link is on its way. Look in your spam folder too.','<button type="button" class="ac-main" data-go="enter">Back to sign in</button>'],
 home:()=>['Your Account','<b class="ac-who"></b>'+(user.emailVerified||usesGoogle()?'':'<br>We sent a link to confirm your email. Open it when you can.'),'<button type="button" class="ac-main" data-do="close">Back to the game</button><div class="ac-links"><button type="button" data-do="out">Sign out</button><button type="button" data-go="drop">Delete my account</button></div><p class="ac-small">Signing out removes your game progress from this device. It stays in your account.</p>'],
 drop:()=>['Delete Your Account?','This deletes your account and the progress saved in it. You can’t undo it. The progress on this device stays.',usesPassword()?'<form data-do="drop">'+field('password','Your password','password','current-password')+'<button class="ac-main ac-stop">Delete my account</button></form><div class="ac-links"><button type="button" data-go="home">Keep my account</button></div>':'<button type="button" class="ac-main ac-stop" data-do="drop">Confirm with Google and delete</button><div class="ac-links"><button type="button" data-go="home">Keep my account</button></div>'],
 gone:()=>['Account Deleted','You can keep playing as a guest.','<button type="button" class="ac-main" data-do="close">Back to the game</button>']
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
  await sdk.signOut(auth);if(u)await put('{}')
  store.cut(NOTE);state='idle';paint();box.close()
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
let passed=false
function start(){
 if(!box){
  box=document.createElement('dialog');box.className='ac-box';box.setAttribute('aria-labelledby','ac-title');document.body.append(box)
  box.addEventListener('click',e=>{
   if(e.target===box)return box.close()
   const b=e.target.closest('button');if(!b)return
   if(b.dataset.go)show(b.dataset.go);else if(b.dataset.do==='close')box.close();else if(b.dataset.do)run(b.dataset.do)
  })
  box.addEventListener('submit',e=>{e.preventDefault();run(e.target.dataset.do,Object.fromEntries(new FormData(e.target)))})
  box.addEventListener('close',()=>{box.replaceChildren();open.focus({preventScroll:true})})
 }
 box.showModal()
 show(user?'home':store.get(MINOR,sessionStorage)?'guest':passed||store.get('uav.account.seen')?'enter':'age')
 if(view==='enter')load().catch(()=>tell('We can’t reach the sign-in service. Check your connection.'))
}
open.addEventListener('click',()=>start())
paint();bar.hidden=false
if(parse(store.get(NOTE)))load().catch(()=>{state='bad'})
