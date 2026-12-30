// Email updates, for visitors. /api/updates sends the confirm email, and /api/confirm adds the address to the list and welcomes them.
import {SITE,store,ready,reply,clean,seal,open,room,join,send,confirmMail,welcomeMail,followUp} from '../shared/mail.mjs'
export const config={path:['/api/updates','/api/confirm'],method:'POST',rateLimit:{windowSize:60,windowLimit:8,aggregateBy:['ip','domain']}}
export default async req=>{
 if(req.method!=='POST')return reply(405)
 if(req.headers.get('origin')!==SITE)return reply(403,{error:'origin'})
 if(!ready())return reply(503,{error:'off'})
 let body;try{const t=await req.text();body=t.length<2000?JSON.parse(t):null}catch{}
 if(!body||typeof body!=='object')return reply(400,{error:'body'})
 try{
  const s=store()
  if(new URL(req.url).pathname==='/api/confirm'){
   const email=await open(s,'confirm',body.token);if(!email)return reply(410,{error:'old'})
   if(await join(email)){
    // They're on the list by now, so a welcome that fails to send doesn't undo that.
    const bye=await seal(s,'leave',email)
    try{await send(email,welcomeMail(bye),'welcome/'+bye.split('.')[1])}catch(e){console.error('welcome',e?.message)}
    try{await followUp(s,email,bye)}catch(e){console.error('follow-up',e?.message)}
   }
   return reply(200)
  }
  const email=clean(body.email);if(!email)return reply(400,{error:'email'})
  // People never see this box. Programs that fill in every box do.
  if(body.company)return reply(200)
  const left=await room(s,email);if(left==='full')return reply(503,{error:'full'})
  // The answer is the same whether or not an address is on the list, so nobody can use this to find out.
  if(left==='ok')await send(email,confirmMail(await seal(s,'confirm',email)))
  return reply(200)
 }catch(e){console.error('updates',e?.message?.slice(0,200));return reply(502,{error:'send'})}
}
