// The daily totals, for the owner only. The admin page passes along the owner's sign-in, and this checks it against Google's public keys.
import {createVerify,X509Certificate} from 'node:crypto'
import {store,read,today} from '../shared/counts.mjs'
export const config={path:'/api/totals',rateLimit:{windowSize:60,windowLimit:60,aggregateBy:['ip','domain']}}
// The address already on the site's contact page
const OWNER='kuraosity@gmail.com',PROJECT='understand-av',KEYS='https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com'
const answer=(status,body)=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json','cache-control':'no-store','x-robots-tag':'noindex'}})
export async function isOwner(token,now=Date.now()/1000){
 const parts=String(token||'').split('.');if(parts.length!==3)return false
 let head,who;try{[head,who]=parts.slice(0,2).map(p=>JSON.parse(Buffer.from(p,'base64url')))}catch{return false}
 if(head?.alg!=='RS256'||typeof head.kid!=='string')return false
 const r=await fetch(KEYS,{signal:AbortSignal.timeout(5000)});if(!r.ok)throw Error('keys '+r.status)
 const keys=await r.json();if(!Object.hasOwn(keys,head.kid))return false
 if(!createVerify('RSA-SHA256').update(parts[0]+'.'+parts[1]).verify(new X509Certificate(keys[head.kid]).publicKey,parts[2],'base64url'))return false
 // Only a Google sign-in proves the address. Anyone can type an email when they make a password account.
 return who.aud===PROJECT&&who.iss==='https://securetoken.google.com/'+PROJECT&&!!who.sub&&who.exp>now&&who.iat<=now+300&&who.auth_time<=now+300&&who.firebase?.sign_in_provider==='google.com'&&who.email_verified===true&&String(who.email).toLowerCase()===OWNER
}
export default async req=>{
 if(req.method!=='GET')return answer(405,{error:'method'})
 try{
  if(!await isOwner(/^Bearer (.+)$/.exec(req.headers.get('authorization')||'')?.[1]))return answer(403,{error:'not-allowed'})
  const n=Math.min(181,Math.max(1,Number(new URL(req.url).searchParams.get('days'))||1)),s=store(),list=Array.from({length:n},(_,i)=>today(n-1-i)),days=[]
  for(let i=0;i<n;i+=30)days.push(...await Promise.all(list.slice(i,i+30).map(async d=>[d,await read(s,d)])))
  return answer(200,{days})
 }catch(e){console.error('totals',e?.message?.slice(0,200));return answer(502,{error:'read'})}
}
