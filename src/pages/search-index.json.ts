import {workshops} from '../lib/workshops'
import {posts} from '../lib/content'
// Data is fetched only when visitors open local search. No query goes to a server.
export function GET(){
 const records=posts.map(p=>({href:p.href,tool:workshops[p.slug][0],task:workshops[p.slug][1],title:p.title,desc:p.desc,label:p.label,body:p.body.replace(/\]\([^)]+\)/g,']').replace(/<[^>]*>/g,' ')}))
 return new Response(JSON.stringify(records),{headers:{'Content-Type':'application/json; charset=utf-8'}})
}
