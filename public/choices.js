/* Google advertising messages and first-party analytics opt-in are independent. */
(()=>{
  const scriptTag=document.currentScript
  const preview=scriptTag?.dataset.preview==='true'
  const canonical=location.origin==='https://understandav.com'
  const production=canonical&&scriptTag?.dataset.analytics==='enabled'
  const cmp=canonical&&scriptTag?.dataset.cmp==='enabled'
  const key='uav.analytics.v1',failedKey='uav.analytics.stop',id='G-RET23VR5ZG',disable='ga-disable-'+id
  const ttl=180*24*60*60*1000
  let choice=null,loaded=false,expanded=false,failure='',expiryTimer
  const gpc=()=>navigator.globalPrivacyControl===true
  function record(){
    try{
      try{if(sessionStorage.getItem(failedKey)==='1')return null}catch{}
      const p=JSON.parse(localStorage.getItem(key))
      return p&&['yes','no'].includes(p.value)&&Number.isFinite(p.until)&&Date.now()<p.until?p:null
    }catch{return null}
  }
  function read(){return record()?.value||null}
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
    choice=production?(gpc()?'no':read()):null
  }
  function start(){
    if(!production||choice!=='yes'||gpc()||loaded)return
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
    s.src='https://www.googletagmanager.com/gtag/js?id='+id
    document.head.appendChild(s)
  }
  function paint(){
    document.querySelectorAll('[data-analytics-open]').forEach(b=>b.hidden=!(production||preview))
    document.querySelectorAll('[data-analytics-panel]').forEach(p=>{
      p.hidden=!(production||preview)||(!expanded&&choice!==null&&!failure)
      p.querySelector('[data-analytics-status]').textContent=failure||(gpc()?'Analytics is off (Global Privacy Control).':choice==='yes'?'Analytics allowed.':choice==='no'?'Analytics off.':'Analytics off until you allow it.')
      p.querySelector('[data-analytics-yes]').disabled=gpc()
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
  function schedule(){
    if(expiryTimer)clearTimeout(expiryTimer)
    if(!production||choice!=='yes')return
    const remaining=(record()?.until||Date.now())-Date.now()
    // Browsers clamp long timeout values. Recheck at least once a day.
    expiryTimer=setTimeout(recheck,Math.max(0,Math.min(remaining,86400000)))
  }
  function recheck(){
    if(!production)return
    if(choice==='yes'&&(gpc()||read()!=='yes')){
      choice=gpc()?'no':read()
      retire(true)
    }
    schedule()
    paint()
  }
  function set(v){
    if(!production&&!preview)return
    if(gpc())v='no'
    failure=''
    const persisted=save(v)
    if(!persisted){
      choice='no'
      failure='Analytics is off. Your browser did not save this choice.'
      retire(false)
      paint()
      return
    }
    choice=v
    expanded=false
    if(v==='no')retire(true)
    else start()
    schedule()
    paint()
  }
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-analytics-yes]'))set('yes')
    else if(e.target.closest('[data-analytics-no]'))set('no')
    else if(e.target.closest('[data-analytics-open]')){
      expanded=true
      paint()
      const panel=document.querySelector('[data-analytics-panel]')
      panel?.scrollIntoView({block:'center'})
      panel?.querySelector('[data-analytics-no]')?.focus({preventScroll:true})
    }
  })
  window.addEventListener('storage',e=>{
    if(production&&(e.key===key||e.key===null)){
      const next=gpc()?'no':read()
      if(next!=='yes'){choice=next;retire(true)}
      else if(!loaded){choice='yes';start()}
      schedule()
      paint()
    }
  })
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)recheck()})
  window.addEventListener('pageshow',recheck)
  window.addEventListener('hashchange',()=>setTimeout(paint,0))
  // Use the official publisher script URL, placed in the page head. This requests
  // Google's certified CMP on the primary domain; Auto ads stay off in AdSense.
  if(cmp){
    const s=document.createElement('script')
    s.async=true
    s.crossOrigin='anonymous'
    s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4028590679673254'
    document.head.appendChild(s)
  }
  if(canonical&&(!production||choice!=='yes'))clearAnalytics()
  start()
  schedule()
  // The script runs in <head>, so initialize the interface after the document parses.
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint,{once:true})
  else paint()
})()
