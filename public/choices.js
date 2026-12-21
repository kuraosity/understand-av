(()=>{
const panel=document.querySelector('#choices')
if(!panel)return
const demo=location.protocol==='file:'
const id=panel.dataset.ga||''
const enabled=demo||(/^G-[A-Z0-9]{5,20}$/.test(id)&&location.origin==='https://understandav.com')
const key='uav.privacy.v1', ttl=180*86400000
const q=s=>panel.querySelector(s)
const gpc=()=>navigator.globalPrivacyControl===true
let running=false,timer,temporary=false
function read(){
 try{
 const r=JSON.parse(localStorage.getItem(key))
 if(r&&r.service===(demo?'preview':id)&&['yes','no'].includes(r.choice)&&Number.isSafeInteger(r.at)&&r.at<=Date.now()&&Date.now()-r.at<ttl)return r
 if(r)localStorage.removeItem(key)
 }catch{}
 return null
}
function clearCookies(){
 if(demo)return
 for(const pair of document.cookie.split(';')){
 const name=pair.split('=')[0].trim()
 if(/^_ga(?:_[A-Za-z0-9]+)?$/.test(name))for(const domain of ['', '; Domain=understandav.com'])
 document.cookie=name+'=; Path=/; Max-Age=0; Secure; SameSite=Lax'+domain
 }
}
function stop(){
 clearTimeout(timer)
 if(!demo&&id)window['ga-disable-'+id]=true
 clearCookies()
 if(running&&!demo)location.reload()
 running=false
}
function start(){
 if(running||demo||!enabled||gpc()||read()?.choice!=='yes')return
 running=true
 window['ga-disable-'+id]=false
 window.dataLayer=window.dataLayer||[]
 function tag(){window.dataLayer.push(arguments)}
 tag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
 tag('consent','update',{analytics_storage:'granted'})
 tag('js',new Date())
 tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_expires:15552000,cookie_update:false,page_location:location.origin+location.pathname,page_referrer:''})
 const script=document.createElement('script')
 script.async=true
 script.src='https://www.googletagmanager.com/gtag/js?id='+id
 document.head.append(script)
}
function refresh(){
 const r=enabled?read():null
 const on=enabled&&!gpc()&&r?.choice==='yes'&&!temporary
 q('[data-status]').textContent=!enabled?'Analytics and advertising are off. There are no optional cookies to manage.':temporary?'Analytics is off. We could not save a preference. Check your browser storage settings.':gpc()?'Global Privacy Control detected. Analytics stays off.':on?'Analytics allowed. Choose Reject analytics to withdraw.':r?'Analytics rejected.':'Analytics is off until you choose.'
 q('[data-actions]').hidden=!enabled||gpc()
 q('[data-copy]').hidden=!enabled
 q('[data-demo]').hidden=!demo
 q('[data-open]').hidden=!enabled||gpc()||!!r||temporary
 if(on){
 start()
 clearTimeout(timer)
 timer=setTimeout(refresh,Math.min(86400000,Math.max(1,r.at+ttl-Date.now())))
 }else if(enabled||running)stop();else clearCookies()
}
function choose(choice){
 if(!enabled||gpc())return
 temporary=true
 try{
 localStorage.removeItem(key)
 localStorage.setItem(key,JSON.stringify({at:Date.now(),choice,service:demo?'preview':id}))
 temporary=read()?.choice!==choice
 }catch{}
 refresh()
 if(!temporary)panel.hidden=true
}
q('[data-yes]').onclick=()=>choose('yes')
q('[data-no]').onclick=()=>choose('no')
function close(){panel.hidden=true;document.querySelector('[data-privacy]')?.focus({preventScroll:true})}
q('[data-close]').onclick=close
q('a').onclick=()=>panel.hidden=true
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)close()})
document.addEventListener('click',e=>{
 if(e.target.closest('[data-privacy]')){refresh();panel.hidden=false;q('h2').focus({preventScroll:true})}
})
addEventListener('storage',e=>{if(e.key===key||e.key===null)refresh()})
addEventListener('pageshow',refresh)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
refresh()
if(!q('[data-open]').hidden&&!location.pathname.startsWith('/privacy/'))panel.hidden=false
})()
