// The morning notice to Bing, with a pretend network: node QA/indexnow-test.mjs
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {tell} from '../netlify/functions/tell-bing.mjs'
let marks={'https://understandav.com/':'a','https://understandav.com/tools/':'b'},ok=true,posts=[],kept=null
const s={get:async()=>kept,setJSON:async(_,v)=>{kept=structuredClone(v)}}
const net=async(u,o)=>u.endsWith('page-marks.json')?{ok:true,json:async()=>marks}:(posts.push(JSON.parse(o.body)),{ok,status:ok?202:429})
assert.equal(await tell(s,net),'2 pages sent');assert.equal(await tell(s,net),'nothing new')
marks={...marks,'https://understandav.com/tools/':'c'};ok=false;assert.equal(await tell(s,net),'not accepted: 429')
ok=true;assert.equal(await tell(s,net),'1 pages sent','a failed notice is tried again');assert.deepEqual(posts.at(-1).urlList,['https://understandav.com/tools/'])
const {key,keyLocation}=posts[0];assert.equal(fs.readFileSync('public/'+keyLocation.split('/').at(-1),'utf8'),key)
console.log('indexnow passed')
