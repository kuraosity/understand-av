import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
const source=fs.readFileSync('public/choices.js','utf8')
const key='uav.analytics.v2', disable='ga-disable-G-RET23VR5ZG'
function test({mode=3,initial=null,origin='https://understandav.com',active=true,cmp=true,gpc=false,preview=false,blocked=false,sessionStop=false}={}){
 const requests=[],handlers={},writes=[]
 let reload=0
 const storage=new Map(initial===null?[]:[[key,JSON.stringify(initial)]])
 const status={textContent:''},yes={disabled:false,setAttribute(k,v){this[k]=v}},no={focus(){},setAttribute(k,v){this[k]=v}},footer={hidden:true},panel={hidden:true,querySelector(q){return q==='[data-analytics-status]'?status:q==='[data-analytics-yes]'?yes:no},scrollIntoView(){}}
 const document={
  readyState:'loading',
  referrer:'https://example.org/private?email=test@example.org',
  currentScript:{dataset:{analytics:active?'enabled':'disabled',cmp:cmp?'enabled':'disabled',preview:String(preview)}},
  querySelectorAll:q=>q==='[data-analytics-open]'?[footer]:[panel],
  querySelector:()=>panel,
  addEventListener:(k,f)=>handlers[k]=f,
  createElement:()=>({}),
  head:{appendChild:s=>requests.push(s.src)},
  get cookie(){return '_ga=foo; _ga_ABC=bar; other=1'},
  set cookie(v){writes.push(v)}
 }
 const context={sessionStorage:{getItem:()=>sessionStop?"1":null,removeItem:()=>{sessionStop=false},setItem:()=>{sessionStop=true}},document,URL,navigator:{globalPrivacyControl:gpc},location:{origin,pathname:'/audio/',reload(){reload++}},localStorage:{getItem:k=>storage.get(k)??null,setItem(k,v){if(blocked)throw Error('blocked');storage.set(k,v)},removeItem:k=>storage.delete(k)},setTimeout:()=>1,clearTimeout:()=>{},addEventListener:(k,f)=>handlers[k]=f}
 context.window=context
 vm.runInNewContext(source,context)
 function respond(code){
   context.googlefc={getGoogleConsentModeValues:()=>({analyticsStoragePurposeConsentStatus:code})}
   handlers.pageshow()
 }
 if(mode!==null)respond(mode)
 handlers.DOMContentLoaded?.()
 const click=v=>handlers.click({target:{closest:q=>q==='[data-analytics-'+v+']'}})
 const count=()=>requests.filter(u=>u.includes('googletagmanager')).length
 const config=()=>Array.from(context.dataLayer||[],v=>Array.from(v)).filter(v=>v[0]==='config')
 return {respond,click,count,config,context,requests,writes,storage,handlers,panel,footer,status,reloads:()=>reload}
}
for(const mode of [null,0,1,2,3,4,99]){
 const t=test({mode})
 assert.equal(t.count(),0)
 assert.equal(t.panel.hidden,false)
 t.click('close');assert.equal(t.count(),0)
 t.click('open');t.click('yes');assert.equal(t.count(),1)
 t.click('no');assert.equal(t.context[disable],true)
}
const offline=test({cmp:false})
offline.click('yes');assert.equal(offline.count(),1)
const fresh=test()
assert.equal(fresh.count(),0);assert.equal(fresh.config().length,0);assert.equal(fresh.context[disable],true)
assert.deepEqual(JSON.parse(JSON.stringify(fresh.context.dataLayer[0][2])),{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'})
assert.equal(fresh.panel.hidden,false);assert.equal(fresh.footer.hidden,false)
fresh.click('no');assert.equal(fresh.count(),0);assert.equal(fresh.panel.hidden,true)
fresh.click('open');assert.equal(fresh.panel.hidden,false)
fresh.click('yes');assert.equal(fresh.count(),1);assert.equal(fresh.config().length,1);assert.equal(fresh.context[disable],false)
assert.equal(fresh.config()[0][2].allow_google_signals,false)
assert.equal(fresh.config()[0][2].allow_ad_personalization_signals,false)
assert.equal(fresh.config()[0][2].page_location,'https://understandav.com/audio/')
assert.equal(fresh.config()[0][2].page_referrer,'https://example.org/')
assert.equal(fresh.panel.hidden,true)
assert(!fresh.context.dataLayer.some(x=>x[0]==='consent'&&x[2]?.ad_storage==='granted'))
fresh.click('yes');assert.equal(fresh.count(),1)
fresh.click('no');assert.equal(fresh.context[disable],true);assert.equal(fresh.reloads(),1);assert(fresh.writes.some(x=>x.startsWith('_ga_ABC=')))
const future=Date.now()+60000
assert.equal(test({initial:{value:'yes',until:future}}).count(),1)
assert.equal(test({initial:{value:'no',until:future}}).count(),0)
assert.equal(test({initial:{value:'yes',until:0}}).count(),0)
for(const t of [test({gpc:true,initial:{value:'yes',until:future}}),test({origin:'https://understand-av.netlify.app'}),test({active:false}),test({preview:true,origin:'null'}),test({blocked:true})]){t.click('yes');assert.equal(t.count(),0);assert.equal(t.config().length,0)}
const expiry=test({initial:{value:'yes',until:future}})
expiry.storage.set(key,JSON.stringify({value:'yes',until:0}));expiry.handlers.pageshow();assert.equal(expiry.context[disable],true);assert.equal(expiry.reloads(),1)
const tabs=test({initial:{value:'yes',until:future}})
tabs.storage.delete(key);tabs.handlers.storage({key});assert.equal(tabs.context[disable],true);assert.equal(tabs.reloads(),1)
const clearTabs=test({initial:{value:'yes',until:future}})
clearTabs.storage.clear();clearTabs.handlers.storage({key:null});assert.equal(clearTabs.context[disable],true)
assert.equal(test({cmp:false}).requests.length,0)
// The AdSense code is in the page itself, so this file never asks for ads.
assert.equal(test().requests.filter(x=>x.includes('adsbygoogle')).length,0)
console.log('Passed: defaults, accept, reject, repeat, withdrawal, cookies, persistence, expiry, GPC, disabled build, other host, preview, blocked storage, tab sync, independent local opt-in')

const stoppedTab=test({sessionStop:true,mode:1})
assert.equal(stoppedTab.count(),0)
stoppedTab.click('yes')
assert.equal(stoppedTab.count(),1)
const delayed=test({mode:0})
delayed.respond(1);assert.equal(delayed.count(),0);delayed.click('yes');delayed.respond(1)
assert.equal(delayed.count(),1)
assert.equal(test({mode:3,initial:{value:'yes',until:Date.now()+365*86400000}}).count(),0)
assert.equal(test({mode:1,cmp:false}).count(),0)
console.log('Session block, retry, duplicate readiness, invalid lifetime and disabled CMP passed')
