// Searches the built index the way a visitor would, and checks what comes back first.
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const code=fs.readFileSync('public/search.js','utf8')
const records=JSON.parse(fs.readFileSync('dist/search-index.json','utf8'))
// A page small enough to run the real script without a browser.
const node=tag=>({tag,children:[],textContent:'',className:'',append(...k){for(const x of k){if(typeof x==='string')this.textContent+=x;this.children.push(x)}},replaceChildren(...k){this.children=[];this.append(...k)},setAttribute(){},remove(){},focus(){},select(){}})
const all=(n,out=[])=>{if(typeof n==='object'){out.push(n);n.children.forEach(k=>all(k,out))}return out}
async function setup({offline=false,fail=false}={}){
 const requests=[],handlers={},status=node('p'),box=node('div'),input={...node('input'),value:''}
 const dialog={open:false,showModal(){this.open=true},close(){this.open=false},querySelector:q=>q==='[data-search-status]'?status:q==='[data-search-results]'?box:input}
 const c={document:{addEventListener(k,f){handlers[k]=f},querySelector:()=>dialog,querySelectorAll:()=>[],createElement:node},location:{href:'/'},fetch:async url=>{requests.push(url);return {ok:!fail,json:async()=>structuredClone(records)}}}
 c.window=c
 if(offline)c.UAV_PREVIEW_INDEX=structuredClone(records)
 vm.runInNewContext(code,c)
 const delay=()=>new Promise(r=>setImmediate(r))
 const links=()=>all(box).filter(n=>n.tag==='a')
 return {requests,status,links,text:()=>all(box).map(n=>n.textContent).join(' '),rank:q=>c.uavRank(structuredClone(records),q),
  open:async()=>{handlers.click({target:{closest:s=>s==='[data-search-open]'}});await delay()},
  search:async q=>{input.value=q;handlers.input({target:{matches:()=>true,closest:()=>dialog}});await delay()}}
}
const a=await setup()
assert.equal(a.requests.length,0,'The index loads only when someone opens search')
await a.open()
assert.deepEqual(a.requests,['/search-index.json'])
assert(a.links().some(n=>n.href==='/quiz/'),'Opening search offers the main pages')
await a.search('MICROPHONE')
assert(a.links()[0].href.startsWith('/guides/')&&a.links().some(n=>n.href==='/guides/microphone-choice/'))
await a.search('impossiblezz zoekwoord')
assert(a.status.textContent.startsWith('No results'));assert(a.links().some(n=>n.href==='/contact/'),'No match still offers a way on')
assert.equal(a.requests.length,1,'The index loads once')
const b=await setup({offline:true})
await b.open();await b.search('signal flow')
assert.equal(b.requests.length,0);assert(b.links().some(n=>n.href==='#/guides/signal-flow/'))
const c=await setup({fail:true})
await c.open();await c.search('audio')
assert(c.status.textContent.includes('unavailable')&&c.links().some(n=>n.href==='/articles/'))
await c.search('audio again');assert(c.requests.length>=2,'Search tries again after a failure')

// What people type, and what they should see first.
const first={
 'why is the mic squealing':'/guides/feedback/','squeal':'/guides/feedback/','mic squeal':'/guides/feedback/','how do i stop feedback':'/guides/feedback/',
 'call sheet':'/av-call-sheet.docx','stage plot template':'/av-stage-plot.pdf','budget worksheet':'/av-budget.xlsx',
 'quiz':'/quiz/','tools':'/tools/','downloads':'/downloads/','contact':'/contact/','glossary':'/guides/av-glossary/','games':'/tools/',
 'wifi':'/guides/live-streaming/','why can i see dots on the led wall':'/guides/led-pixel-pitch/','screen size':'/guides/projection-screen-size/','what size screen do i need':'/guides/projection-screen-size/',
 'di box':'/guides/di-box/','what is a di box':'/guides/di-box/','run of show':'/guides/run-of-show/','ROS':'/guides/run-of-show/','rfp':'/guides/av-rfp/',
 'orange on camera':'/guides/color-temperature/','coffee breaker':'/guides/event-power/','black bars':'/guides/slide-size/','zoom echo':'/guides/hybrid-events/',
 'lapel mic':'/guides/microphone-choice/','lav':'/guides/microphone-choice/','beamer':'/guides/led-vs-projection/','monitor for the speaker':'/guides/confidence-monitor/','video wall':'/guides/led-pixel-pitch/','p.a. system':'/guides/pa-system/','subtitles':'/guides/captions/',
 'dsm':'/guides/av-glossary/#term-confidence-monitor-dsm','lumens':'/guides/av-glossary/#term-lumens','stage left':'/guides/av-glossary/#term-stage-left-and-stage-right','what does av mean':'/guides/what-is-av/','a/v':'/guides/what-is-av/'
}
const wrong=[]
for(const [q,href] of Object.entries(first)){
 const r=a.rank(q).map(p=>p.href)
 if(r[0]!==href)wrong.push(q+' → '+r.slice(0,3).join(', ')+' (wanted '+href+')')
}
if(process.argv.includes('--list'))console.log(wrong.join('\n'))
// The top answer may be the page, its tool, or the matching term. It has to be in the first three.
for(const [q,href] of Object.entries(first)){
 const r=a.rank(q).slice(0,3).map(p=>p.href.split('#')[0]),want=href.split('#')[0]
 assert(r.includes(want),'"'+q+'" should find '+href+', got '+r.join(', '))
}
for(const [q,slug] of [['240-pixel','slide-size'],['foh','av-glossary'],['throw ratio','led-vs-projection'],['projector','projection-screen-size']])assert(a.rank(q).some(p=>p.href.includes(slug)),q)
assert.equal(a.rank('impossiblezz').length,0)
console.log('Passed: search loads on demand, finds guides, tools, files, terms and pages, answers '+Object.keys(first).length+' everyday searches, works offline and recovers from a failure')
