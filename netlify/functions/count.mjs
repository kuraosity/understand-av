// Adds one anonymous count. It never saves an address, a browser, a time of day, or anything that links two visits.
import {store,names,add} from '../shared/counts.mjs'
export const config={path:'/api/count',method:'POST',rateLimit:{windowSize:60,windowLimit:60,aggregateBy:['ip','domain']}}
const BOT=/bot|crawl|spider|slurp|headless|lighthouse|preview|monitor|curl|wget|python|node/i,SITE='https://understandav.com'
export default async req=>{
 const done=status=>new Response(null,{status,headers:{'cache-control':'no-store'}})
 if(req.method!=='POST')return done(405)
 if(req.headers.get('origin')!==SITE||req.headers.get('sec-gpc')==='1'||BOT.test(req.headers.get('user-agent')||'bot'))return done(204)
 let list;try{const t=await req.text();list=t.length<400?names(JSON.parse(t)):null}catch{list=null}
 if(!list)return done(400)
 try{await add(store(),list);return done(204)}catch(e){console.error('count',e?.message?.slice(0,200));return done(503)}
}
