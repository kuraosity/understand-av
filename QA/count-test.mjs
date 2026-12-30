// Tests the visit counter: what it accepts, that nothing gets lost or linked, the nightly totals, and who may read them.
// Uses a pretend Netlify storage on this computer and a made-up signing key. Nothing touches the live site.
import assert from 'node:assert/strict'
import {tmpdir} from 'node:os'
import {execFileSync} from 'node:child_process'
import {createSign} from 'node:crypto'
import {mkdtempSync,readFileSync} from 'node:fs'
import {BlobsServer} from '@netlify/blobs/server'
import {setEnvironmentContext} from '@netlify/blobs'
const dir=mkdtempSync(tmpdir()+'/count-'),srv=new BlobsServer({directory:dir+'/store',token:'t'}),{port}=await srv.start(),at='http://127.0.0.1:'+port
setEnvironmentContext({siteID:'site',token:'t',edgeURL:at,uncachedEdgeURL:at,apiURL:at})
const {store,names,add,read,tidy,today}=await import('../netlify/shared/counts.mjs'),count=(await import('../netlify/functions/count.mjs')).default,totals=await import('../netlify/functions/totals.mjs')
const UA='Mozilla/5.0 (iPhone) Safari/604.1',post=(body,h={})=>count(new Request('https://understandav.com/api/count',{method:'POST',headers:{origin:'https://understandav.com','user-agent':UA,...h},body:typeof body==='string'?body:JSON.stringify(body)})).then(r=>r.status)
const s=store(),view={page:'/guides/feedback/',device:'phone',from:'search'}

assert.deepEqual(names(view),['view','page:/guides/feedback/','visit','from:search','device:phone']);assert.deepEqual(names({page:'/',device:'computer'}),['view','page:/'])
for(const bad of [null,[],{},{page:'/x'},{page:'//evil/',device:'phone'},{page:'/a?b=me@x.com',device:'phone'},{page:'/A/',device:'phone'},{page:'/',device:'watch'},{done:'tool/<b>'},{done:'other/x'},{done:{}},{done:'step/a'}])assert.equal(names(bad),null,JSON.stringify(bad))
for(const ok of ['tool/feedback','step/run-sound/final','guide/pa-system','quiz/audio','game/gaff-roll','file/av-stage-plot.pdf'])assert(names({done:ok}))
assert.deepEqual(names({start:{why:'event',level:'new',topic:'sound'}}),['start','start:why/event','start:level/new','start:topic/sound','start:who/event-new']);for(const bad of [{start:{}},{start:{why:'event',level:'new'}},{start:{why:'event',level:'new',topic:'<b>'}},{start:'event'},{done:'start/x'},{done:'start/signin'},{done:'start/go/x'},{done:'join/x'}])assert.equal(names(bad),null,JSON.stringify(bad));for(const d of ['join/tool','join/guide','start/signin/plan','start/go/speak'])assert.deepEqual(names({done:d}),['done:'+d])
console.log('ok   only known names count')

assert.equal(await post('not json'),400);assert.equal(await post('x'.repeat(500)),400);assert.equal(await count(new Request('https://understandav.com/api/count')).then(r=>r.status),405)
for(const h of [{origin:'https://other.example'},{'user-agent':'Googlebot/2.1'},{'sec-gpc':'1'}])assert.equal(await post(view,h),204)
assert.deepEqual(await read(s,today()),{},'other sites, bots, and people who opted out aren’t counted')
// Forty visitors at the same moment
assert((await Promise.all(Array.from({length:40},(_,i)=>post(i%2?view:{done:'tool/feedback'})))).every(x=>x===204))
assert.deepEqual(await read(s,today()),{'done:tool/feedback':20,view:20,'page:/guides/feedback/':20,visit:20,'from:search':20,'device:phone':20});console.log('ok   nothing lost when everyone arrives at once')
// The records hold a day and what happened, and nothing else
for await(const page of s.list({prefix:'raw/',paginate:true}))for(const {key} of page.blobs){
 const [kind,day,rest]=key.split('/'),[what,mix]=rest.split('.');assert(kind==='raw'&&day===today()&&/^[0-9a-f]{12}$/.test(mix));assert(JSON.parse(Buffer.from(what,'base64url')).every(n=>/^(view|visit|(page|from|device|done):[a-z0-9/.-]+)$/.test(n)));assert.equal(await s.get(key),'1')
}
console.log('ok   records hold no address, browser, or time')

const old=today(1);for(let i=0;i<60;i++)await add(s,names(view),old)
const before=await read(s,old);assert.equal(before.view,60);await tidy(s);assert.deepEqual(await read(s,old),before,'the same total after tidying')
let left=0;for await(const page of s.list({prefix:'raw/'+old+'/',paginate:true}))left+=page.blobs.length;assert.equal(left,0);assert.equal((await read(s,today())).view,20,'today is left alone')
// The job stopped halfway last night: leftovers must not count twice
await add(s,names(view),old);assert.equal((await read(s,old)).view,60);await tidy(s);assert.equal((await read(s,old)).view,60);console.log('ok   nightly totals, even after a job that stopped halfway')
assert.equal(today(0,Date.parse('2026-03-09T03:30:00Z')),'2026-03-08');assert.equal(today(1,Date.parse('2027-01-01T12:00:00Z')),'2026-12-31')

// Who may read the totals
execFileSync('openssl',['req','-x509','-newkey','rsa:2048','-nodes','-keyout',dir+'/k.pem','-out',dir+'/c.pem','-days','2','-subj','/CN=test'],{stdio:'ignore'});execFileSync('openssl',['genrsa','-out',dir+'/other.pem','2048'],{stdio:'ignore'})
const live=globalThis.fetch;globalThis.fetch=async(u,o)=>String(u).startsWith('https://www.googleapis.com/')?Response.json({k1:readFileSync(dir+'/c.pem','utf8')}):live(u,o)
const now=Math.floor(Date.now()/1000),b=o=>Buffer.from(JSON.stringify(o)).toString('base64url')
const good={iss:'https://securetoken.google.com/understand-av',aud:'understand-av',sub:'u',iat:now,auth_time:now,exp:now+3600,email:'Kuraosity@gmail.com',email_verified:true,firebase:{sign_in_provider:'google.com'}}
const sign=(c={},h={},key='k')=>{const t=b({alg:'RS256',typ:'JWT',kid:'k1',...h})+'.'+b({...good,...c});return t+'.'+createSign('RSA-SHA256').update(t).sign(readFileSync(dir+'/'+key+'.pem'),'base64url')}
const ask=(t,q='')=>totals.default(new Request('https://understandav.com/api/totals'+q,{headers:t?{authorization:'Bearer '+t}:{}}))
for(const [why,t] of [['none',''],['nonsense','a.b.c'],['unsigned',b({alg:'none',kid:'k1'})+'.'+b(good)+'.'],['another key',sign({},{},'other')],['unknown key',sign({},{kid:'toString'})],['someone else',sign({email:'someone@example.com'})],['not confirmed',sign({email_verified:false})],['a password account',sign({firebase:{sign_in_provider:'password'}})],['another project',sign({aud:'other'})],['run out',sign({exp:now-1})]]){const r=await ask(t);assert.equal(r.status,403,why)}
const r=await ask(sign(),'?days=3'),d=await r.json();assert.equal(r.status,200);assert.deepEqual(d.days.map(x=>x[0]),[today(2),today(1),today()]);assert.equal(d.days[1][1].view,60);assert.equal(d.days[2][1].view,20);assert.equal((await (await ask(sign(),'?days=99999')).json()).days.length,181);console.log('ok   only the owner can read the totals')
await srv.stop();console.log('count passed');process.exit()
