/* Use Google consent mode where available. Local permission is only valid outside its scope. */
(()=>{
  const scriptTag=document.currentScript
  const preview=scriptTag?.dataset.preview==='true'
  const canonical=location.origin==='https://understandav.com'
  const production=canonical&&scriptTag?.dataset.analytics==='enabled'
  const cmp=canonical&&scriptTag?.dataset.cmp==='enabled'
  const key='uav.analytics.v1',failedKey='uav.analytics.stop',id='G-RET23VR5ZG',disable='ga-disable-'+id
  const ttl=180*24*60*60*1000
  let mode=preview?'local':'unknown', dismissed=false, stopped=false, ready=false
  function googleMode(){
    if(preview)return 'local'
    if(!cmp)return 'unconfigured'
    try{
      const fc=window.googlefc, status=fc.getGoogleConsentModeValues().analyticsStoragePurposeConsentStatus
      if(typeof status!=='number')return 'unknown'
      const e=fc.ConsentModePurposeStatusEnum
      if(status===e.CONSENT_MODE_PURPOSE_STATUS_NOT_CONFIGURED)return 'unconfigured'
      if(!ready)return 'unknown'
      if(status===e.CONSENT_MODE_PURPOSE_STATUS_GRANTED)return 'grant'
      if(status===e.CONSENT_MODE_PURPOSE_STATUS_DENIED)return 'deny'
      if(status===e.CONSENT_MODE_PURPOSE_STATUS_NOT_APPLICABLE)return 'local'
    }catch{}
    return 'unknown'
  }
  let choice=null,loaded=false,expanded=false,failure='',expiryTimer
  const gpc=()=>navigator.globalPrivacyControl===true
  function blockedSession(){
    try{return window.sessionStorage?.getItem(failedKey)==='1'}catch{return false}
  }
  function record(){
    try{
      if(blockedSession())return null
      const p=JSON.parse(localStorage.getItem(key))
      return p&&['yes','no'].includes(p.value)&&Number.isFinite(p.until)&&Date.now()<p.until&&p.until<=Date.now()+ttl?p:null
    }catch{return null}
  }
  function read(){return blockedSession()?'no':record()?.value||null}
  function save(v){
    if(preview)return true
    try{
      localStorage.setItem(key,JSON.stringify({value:v,until:Date.now()+ttl}))
      try{sessionStorage.removeItem(failedKey)}catch{}
      return true
    }catch{
      // Fail closed for this page/session if browser storage is unavailable.
      try{localStorage.removeItem(key)}catch{}
      try{sessionStorage.setItem(failedKey,'1')}catch{}
      return false
    }
  }
  function clearAnalytics(){
    try{
      for(const c of document.cookie.split(';')){
        const name=c.split('=')[0].trim()
        if(!/^_ga(?:_|$)/.test(name))continue
        for(const domain of ['', '; Domain=understandav.com', '; Domain=.understandav.com'])
          document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax; Secure'+domain
      }
    }catch{}
  }
  function gtag(){window.dataLayer.push(arguments)}
  function safeReferrer(){
    try{const r=new URL(document.referrer);if(!['https:','http:'].includes(r.protocol))return '';return r.origin===location.origin?r.origin+r.pathname:r.origin+'/'}catch{return ''}
  }
  // Define consent defaults in the head before sending any Google measurement command.
  // Our analytics control never grants advertising consent. Google's CMP owns those choices.
  if(canonical){
    window.dataLayer=window.dataLayer||[]
    window.gtag=window.gtag||gtag
    window[disable]=true
    window.gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'})
    try{localStorage.removeItem('uav.privacy.v1')}catch{}
    if(gpc()&&production)save('no')
  }
  function start(){
    if(!production||choice!=='yes'||gpc()||loaded||stopped||!['grant','local'].includes(mode))return
    loaded=true
    window[disable]=false
    window.gtag('consent','update',{analytics_storage:'granted'})
    window.gtag('js',new Date())
    window.gtag('config',id,{
      send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,
      cookie_expires:15552000,cookie_update:false,
      page_location:location.origin+location.pathname,page_referrer:safeReferrer()
    })
    const s=document.createElement('script')
    s.async=true
    s.onerror=()=>{failure='Analytics allowed, but measurement could not load. Reload to retry.';paint()}
    s.src='https://www.googletagmanager.com/gtag/js?id='+id
    document.head.appendChild(s)
  }
  function paint(){
    document.querySelectorAll('[data-analytics-open]').forEach(b=>b.hidden=!(production||preview))
    document.querySelectorAll('[data-analytics-panel]').forEach(p=>{
      p.hidden=!(production||preview)||(!expanded&&(dismissed||mode!=='local'||choice!==null||gpc()))
      const status=gpc()?'Analytics is off (Global Privacy Control).':mode==='unconfigured'?'Analytics is off. Google has no analytics consent setting for this site.':mode==='unknown'?(failure||'Analytics is off while we wait for Google’s consent status. Reopen these choices to check again.'):mode==='deny'?'Analytics is off. Use Google’s privacy and cookie settings to change consent.':choice==='yes'?'Analytics allowed.':'Analytics is off.'
      p.querySelector('[data-analytics-status]').textContent=failure||status
      const yes=p.querySelector('[data-analytics-yes]')
      yes.disabled=gpc()||!['grant','local'].includes(mode)
      yes.hidden=mode!=='local'&&!(mode==='grant'&&choice==='no')
      yes.textContent=mode==='grant'?'Remove local block':'Allow analytics'
      p.querySelector('[data-analytics-no]').textContent=choice==='yes'?'Turn off analytics':'Decline analytics'
      p.querySelector('[data-analytics-yes]').setAttribute('aria-pressed',String(choice==='yes'))
      p.querySelector('[data-analytics-no]').setAttribute('aria-pressed',String(choice==='no'||gpc()))
    })
  }
  function retire(reload){
    if(!production)return
    window[disable]=true
    window.gtag('consent','update',{analytics_storage:'denied'})
    clearAnalytics()
    if(loaded&&reload)location.reload()
  }
  function recheck(){
    if(!production)return
    mode=googleMode()
    const local=read()
    if(blockedSession())failure='Analytics is off. This browser could not save a previous choice. Choose again to retry.'
    const allowed=!stopped&&!gpc()&&local!=='no'&&(mode==='grant'||(mode==='local'&&local==='yes'))
    choice=allowed?'yes':(mode==='local'&&!local&&!gpc()?null:'no')
    if(allowed)start()
    else if(loaded)retire(true)
    else if(mode==='deny'||mode==='local'||local==='no'||gpc())clearAnalytics()
    if(expiryTimer)clearTimeout(expiryTimer)
    const until=record()?.until
    if(until)expiryTimer=setTimeout(recheck,Math.max(1,Math.min(until-Date.now(),86400000)))
    paint()
  }
  function close(){
    expanded=false
    dismissed=true
    paint()
    document.querySelector('[data-analytics-open]')?.focus?.({preventScroll:true})
  }
  function set(v){
    if(!production&&!preview)return
    if(v==='yes'&&(gpc()||!['grant','local'].includes(googleMode())))return
    failure=''
    if(!save(v)||blockedSession()){
      stopped=true
      choice='no'
      failure='Analytics off. Your browser could not save this choice.'
      retire(false)
      expanded=true
      paint()
      return
    }
    stopped=false
    if(preview)choice=v
    if(v==='no'&&production)clearAnalytics()
    close()
    recheck()
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-analytics-yes]'))set('yes')
    else if(e.target.closest('[data-analytics-no]'))set('no')
    else if(e.target.closest('[data-analytics-close]'))close()
    else if(e.target.closest('[data-analytics-open]')){
      expanded=true
      recheck()
      paint()
      document.querySelector('[data-analytics-no]')?.focus?.({preventScroll:true})
    }
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&document.querySelector('[data-analytics-panel]')?.hidden===false)close()
  })
  window.addEventListener('storage',e=>{if(e.key===key||e.key===null)recheck()})
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)recheck()})
  window.addEventListener('pageshow',recheck)
  window.addEventListener('hashchange',()=>setTimeout(paint,0))
  if(cmp&&production){
    // Re-read the documented API after slow initialization. Only a ready callback can authorize measurement.
    for(const ms of [1000,3500,10000])setTimeout(()=>{if(mode==='unknown'&&ready)recheck()},ms)
    const fc=window.googlefc=window.googlefc||{}
    fc.callbackQueue=fc.callbackQueue||[]
    fc.callbackQueue.push({CONSENT_MODE_DATA_READY:()=>{ready=true;failure='';recheck()}})
    fc.callbackQueue.push({CONSENT_API_READY:()=>{
      if(typeof window.__tcfapi==='function')window.__tcfapi('addEventListener',2,(data,ok)=>{
        if(ok&&data?.eventStatus==='useractioncomplete'){
          if(loaded){window[disable]=true;location.reload()}
          else setTimeout(recheck,0)
        }
      })
    }})
  }
  // Use the official publisher script URL, placed in the page head. This requests
  // Google's certified CMP on the primary domain; Auto ads are managed in AdSense.
  if(cmp){
    const s=document.createElement('script')
    s.async=true
    s.onerror=()=>{if(!ready){failure='Analytics is off. The consent service could not load. Reload to retry.';paint()}}
    s.crossOrigin='anonymous'
    s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4028590679673254'
    document.head.appendChild(s)
  }
  if(canonical&&(gpc()||read()==='no'))clearAnalytics()
  recheck()
  // The script runs in <head>, so initialize the interface after the document parses.
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint,{once:true})
  else paint()
})()
