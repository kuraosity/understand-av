// Takes an address off the list. The page calls it, and so do mail apps with their own Unsubscribe button.
import {SITE,store,reply,open,leave,callOff} from '../shared/mail.mjs'
export const config={path:'/api/unsubscribe',rateLimit:{windowSize:60,windowLimit:120,aggregateBy:['ip','domain']}}
export default async req=>{
 const token=new URL(req.url).searchParams.get('t')||''
 // Mail scanners open every link, so opening one never unsubscribes anybody. The page asks first.
 if(req.method==='GET')return new Response(null,{status:303,headers:{location:SITE+'/updates/#leave='+encodeURIComponent(token),'cache-control':'no-store'}})
 if(req.method!=='POST')return reply(405)
 try{
  const s=store(),email=await open(s,'leave',token);if(!email)return reply(410,{error:'old'})
  await leave(email);await callOff(s,email);return reply(200)
 }catch(e){console.error('unsubscribe',e?.message?.slice(0,200));return reply(502,{error:'send'})}
}
