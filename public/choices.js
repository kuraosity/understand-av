/* Google Privacy & Messaging owns advertising consent. No custom CMP or GA4. */
(()=>{
  const enabled=document.currentScript?.dataset.cmp==='enabled'
  // Retire the site's old, analytics-only preference. Do not change Google consent cookies.
  try{localStorage.removeItem('uav.privacy.v1')}catch{}
  if(!enabled||location.origin!=='https://understandav.com')return
  const script=document.createElement('script')
  script.async=true
  script.crossOrigin='anonymous'
  script.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4028590679673254'
  document.head.appendChild(script)
})()
