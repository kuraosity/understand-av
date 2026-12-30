// Counts visits with no cookies, no names, and no IDs. Nothing is saved on this device, and the server keeps only daily totals.
// It stays off when Global Privacy Control is on or someone has declined analytics.
const said=()=>{try{if(sessionStorage.getItem('uav.analytics.stop')==='1')return 'no';const p=JSON.parse(localStorage.getItem('uav.analytics.v2'));return p&&Date.now()<p.until?p.value:null}catch{return null}}
const off=()=>location.origin!=='https://understandav.com'||navigator.globalPrivacyControl===true||navigator.webdriver||said()==='no'
const send=m=>{if(!off())try{navigator.sendBeacon('/api/count',JSON.stringify(m))}catch{}}
// Only the kind of place someone came from, never which page
const KINDS=[['search',/(^|\.)(google|bing|duckduckgo|yahoo|ecosia|yandex|baidu|startpage|qwant)\.|^search\.brave\.com$/],['social',/(^|\.)(facebook|instagram|threads|reddit|youtube|tiktok|twitter|x|linkedin|pinterest|discord|snapchat|bsky)\.(com|net|app)$|^(t\.co|lnkd\.in|youtu\.be)$/],['ai',/(^|\.)(chatgpt|openai|claude|perplexity|copilot\.microsoft|gemini\.google)\.(com|ai)$/]]
function from(){
 if(performance.getEntriesByType('navigation')[0]?.type!=='navigate')return
 if(!document.referrer)return 'direct'
 let u;try{u=new URL(document.referrer)}catch{return 'other'}
 if(u.origin===location.origin)return
 return KINDS.findLast(([,r])=>r.test(u.hostname))?.[0]||'other'
}
const view=()=>send({page:location.pathname,device:matchMedia('(pointer:coarse)').matches?Math.min(screen.width,screen.height)<600?'phone':'tablet':'computer',from:from()})
document.prerendering?document.addEventListener('prerenderingchange',view,{once:true}):view()
addEventListener('uav-done',e=>send({done:e.detail}))
// Find Your Starting Point: three answers, added to the day's totals
addEventListener('uav-start',e=>send({start:e.detail}))
document.addEventListener('click',e=>{
 const a=e.target.closest?.('a[download],.golf-play');if(!a)return
 send({done:a.matches('.golf-play')?'game/'+location.pathname.split('/')[1]:'file/'+(a.download||a.pathname.split('/').pop()).toLowerCase()})
},true)
