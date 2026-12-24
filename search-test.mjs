import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const code=fs.readFileSync('public/search.js','utf8')
const records=JSON.parse(fs.readFileSync('dist/search-index.json','utf8'))
async function setup({offline=false,fail=false}={}){
 const requests=[],handlers={}
 const status={textContent:''},input={value:'',focus(){}}
 const results={children:[],replaceChildren(){this.children=[]},append(node){this.children.push(node)}}
 const dialog={open:false,isConnected:true,showModal(){this.open=true},querySelector(q){return q==='[data-search-status]'?status:q==='[data-search-results]'?results:input}}
 const c={document:{addEventListener(k,f){handlers[k]=f},querySelector:()=>dialog,createElement:()=>({})},location:{href:'/'},fetch:async url=>{requests.push(url);return {ok:!fail,json:async()=>records}},console}
 c.window=c
 if(offline)c.UAV_PREVIEW_INDEX=records
 vm.runInNewContext(code,c)
 const delay=()=>new Promise(r=>setImmediate(r))
 const open=async()=>{handlers.click({target:{closest:s=>s==='[data-search-open]'}});await delay()}
 const search=async q=>{input.value=q;handlers.input({target:{matches:()=>true,closest:()=>dialog}});await delay()}
 return {requests,status,results,open,search}
}
const a=await setup()
assert.equal(a.requests.length,0)
await a.open()
assert.equal(a.requests.length,1)
assert.equal(a.requests[0],'/search-index.json')
assert.equal(a.results.children.length,records.length)
await a.search('MICROPHONE')
assert(a.results.children.some(n=>n.href.includes('microphone-choice')))
await a.search('240-pixel')
assert(a.results.children.some(n=>n.href.includes('slide-size')))
await a.search('impossiblezz zoekwoord')
assert.equal(a.results.children.length,0)
assert(a.status.textContent.includes('No matching'))
assert.equal(a.requests.length,1)
const b=await setup({offline:true})
await b.open();await b.search('signal flow')
assert.equal(b.requests.length,0)
assert(b.results.children.some(n=>n.href==='#/guides/signal-flow/'))
const c=await setup({fail:true})
await c.open()
assert(c.status.textContent.includes('temporarily unavailable'))
await c.search('audio')
assert.equal(c.requests.length,2)
console.log('Passed: deferred index, local search, ranking, full text, no matches, cache, offline preview and network-failure fallback')

for(const [term,slug] of [['mic','microphone-choice'],['foh','av-glossary'],['rfp','av-rfp'],['projector','projection-screen-size'],['a/v','what-is-av']]){
 await a.search(term)
 assert(a.results.children.some(n=>n.href.includes(slug)),term)
}
for(const [term,slug] of [['lav','microphone-choice'],['lapel','microphone-choice'],['ROS','run-of-show'],['beamer','led-vs-projection'],['throw ratio','led-vs-projection'],['p.a. system','pa-system'],['video wall','led-pixel-pitch']]){
 await a.search(term)
 assert(a.results.children.some(n=>n.href.includes(slug)),term)
}
