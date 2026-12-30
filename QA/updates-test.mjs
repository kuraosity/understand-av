// Tests email updates from sign-up to unsubscribe. It uses pretend Netlify storage and a pretend Resend, so no email is ever sent.
import assert from 'node:assert/strict'
import {tmpdir} from 'node:os'
import {mkdtempSync,readFileSync} from 'node:fs'
import {BlobsServer} from '@netlify/blobs/server'
import {setEnvironmentContext} from '@netlify/blobs'
const dir=mkdtempSync(tmpdir()+'/updates-'),srv=new BlobsServer({directory:dir,token:'t'}),{port}=await srv.start(),at='http://127.0.0.1:'+port
setEnvironmentContext({siteID:'site',token:'t',edgeURL:at,uncachedEdgeURL:at,apiURL:at})
delete process.env.RESEND_API_KEY;delete process.env.MAIL_ADDRESS
const people=new Map(),sent=[],off=[],keys=new Set();let down=false
const net=globalThis.fetch
globalThis.fetch=async(url,o={})=>{
 if(!String(url?.url||url).startsWith('https://api.resend.com'))return net(url,o)
 assert.equal(o.headers.authorization,'Bearer test');if(down)return new Response('{}',{status:500})
 const path=decodeURIComponent(new URL(url).pathname),b=o.body?JSON.parse(o.body):null,json=(x,status=200)=>new Response(JSON.stringify(x),{status}),who=path.split('/')[2]
 if(path==='/emails'){const k=o.headers['idempotency-key'];if(!k||!keys.has(k))sent.push(b);if(k)keys.add(k);return json({id:'mail-'+sent.length})}
 if(/^\/emails\/.+\/cancel$/.test(path)){off.push(who);return json({})}
 if(path==='/contacts'){assert.equal(b.segments.length,1);people.set(b.email,b);return json({id:'x'},201)}
 if(!people.has(who))return json({},404)
 if(o.method==='PATCH')Object.assign(people.get(who),b)
 return json(people.get(who))
}
const M=await import('../netlify/shared/mail.mjs'),updates=(await import('../netlify/functions/updates.mjs')).default,bye=(await import('../netlify/functions/unsubscribe.mjs')).default
const O='https://understandav.com',post=(path,body,h={})=>updates(new Request(O+path,{method:'POST',headers:{origin:O,...h},body:typeof body==='string'?body:JSON.stringify(body)})),up=(email,x)=>post('/api/updates',{email,...x})
const linkIn=(m,kind)=>m.text.match(new RegExp(`#${kind}=(\\S+)`))[1],s=M.store()

assert.equal((await up('a@b.com')).status,503);process.env.RESEND_API_KEY='test';assert.equal((await up('a@b.com')).status,503);process.env.MAIL_ADDRESS='1 Main St & Co <x>'
console.log('ok   closed until both settings are there')
for(const bad of ['','x','a@b','a b@c.com','a@b.com,c@d.com','a@b..com','<a@b.com>','a@-b.com','a'.repeat(65)+'@b.com',null,{}])assert.equal((await up(bad)).status,400,String(bad))
assert.equal((await post('/api/updates','no')).status,400);assert.equal((await post('/api/updates',{email:'a@b.com'},{origin:'https://other.example'})).status,403)
assert.equal((await up('bot@b.com',{company:'x'})).status,200);assert.equal(sent.length,0);console.log('ok   bad addresses, other sites, and form-filling programs send nothing')

assert.equal((await up(' Ann@Example.com ')).status,200);assert.deepEqual(sent[0].to,['ann@example.com']);assert.equal(people.size,0,'not on the list before confirming')
const c=linkIn(sent[0],'confirm'),confirm=t=>post('/api/confirm',{token:t})
for(const t of ['',c+'x',c.replace(/^./,'X'),c.split('.')[0],await M.seal(s,'leave','ann@example.com'),await M.seal(s,'confirm','ann@example.com',Date.now()-4*864e5)])assert.equal((await confirm(t)).status,410)
assert.equal(people.size,0);console.log('ok   changed, old, and wrong links are refused')
assert.equal((await confirm(c)).status,200);assert.equal(people.get('ann@example.com').unsubscribed,false)
assert.deepEqual(sent.slice(1).map(m=>m.from),['Understand AV <info@understandav.com>','Understand AV <feedback@understandav.com>','Understand AV <info@understandav.com>'])
assert(!sent[1].scheduled_at);for(const [i,d] of [[2,3],[3,8]])assert(Math.abs((Date.parse(sent[i].scheduled_at)-Date.now())/864e5-d)<.1)
const bank=readFileSync(new URL('../src/lib/quiz.ts',import.meta.url),'utf8')
for(const [g,n,,q,picks] of M.ROUND){const row=bank.split(`'${g}':[`)[1].split('\n')[n+1],[,ask,...rest]=[...('['+row.trim().slice(1)).matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1]).reduce((a,x)=>[...a,x],['']);assert.equal(ask,q);for(const [a,t] of picks)assert.equal(rest[a],t);assert.deepEqual(picks.map(x=>x[0]).sort(),[0,1,2])}
for(const m of sent)assert(m.html.includes('1 Main St &amp; Co &lt;x&gt;')&&m.text.includes('1 Main St & Co <x>'))
for(const m of sent.slice(1))assert(m.headers['List-Unsubscribe'].includes('/api/unsubscribe?t=')&&m.headers['List-Unsubscribe-Post'])
assert.equal((await confirm(c)).status,200);assert.equal(sent.length,4,'a second press sends nothing');console.log('ok   confirm, one welcome from info@, a note after three days, a quiz after eight, and the quiz matches the site')

const l=linkIn(sent[1],'leave'),leave=(t,method='POST')=>bye(new Request(O+'/api/unsubscribe?t='+t,{method}))
const look=await leave(l,'GET');assert.equal(look.status,303);assert.equal(look.headers.get('location'),O+'/updates/#leave='+l);assert.equal(people.get('ann@example.com').unsubscribed,false,'opening the link changes nothing')
assert.equal((await leave(c)).status,410);assert.equal((await leave(l)).status,200);assert.equal(people.get('ann@example.com').unsubscribed,true);assert.deepEqual(off,['mail-3','mail-4'])
assert.equal((await leave(await M.seal(s,'leave','gone@example.com'))).status,200);console.log('ok   unsubscribing works and calls off what’s waiting')
assert.equal((await confirm(c)).status,200);assert.equal(people.get('ann@example.com').unsubscribed,false);assert.equal(sent.filter(m=>m.scheduled_at).length,2);console.log('ok   joining again never repeats the follow-ups')

const n=sent.length;for(let i=0;i<4;i++)assert.equal((await up('bob@example.com')).status,200);assert.equal(sent.length,n+2,'two confirm emails a day for one address')
let full=0;for(let i=0;i<35;i++)if((await up(`p${i}@example.com`)).status===503)full++;assert.equal(sent.length,n+2+M.PER_DAY-3);assert.equal(full,35-(M.PER_DAY-3));console.log('ok   daily limits hold')
let kept='';for await(const page of s.list({paginate:true}))for(const {key} of page.blobs)kept+=key+'\n';assert(!/@|example|ann|bob/.test(kept.replace(/\/[^/\n]*$/gm,m=>m.includes('@')?m:'')),'no address in storage')
await M.tidy(s,Date.now()+864e5);let left=0;for await(const page of s.list({prefix:'sent/',paginate:true}))left+=page.blobs.length;assert.equal(left,0);console.log('ok   storage holds no addresses and clears the next day')
down=true;assert.equal((await up('new@example.com')).status,502);assert.equal((await confirm(await M.seal(s,'confirm','new@example.com'))).status,502);console.log('ok   says so when Resend is down')
await srv.stop();console.log('Email updates passed')
