// The site's own counter. It keeps daily totals and nothing about who visited.
// Each count is its own small record named only by its day and what happened, so two visitors at once can't overwrite each other.
// A nightly job adds a finished day's records into one total, then deletes them.
import {getStore} from '@netlify/blobs'
import {randomBytes} from 'node:crypto'
export const store=()=>getStore({name:'counts',consistency:'strong'})
const DAY=864e5,MOST=400
// Days follow Eastern time, like the site's Google Analytics reports.
export const today=(back=0,now=Date.now())=>new Date(Date.parse(new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(now))-back*DAY).toISOString().slice(0,10)
const PAGE=/^\/(?:[a-z0-9-]{1,80}\/){0,3}$/,DONE=/^(?:(?:tool|guide|quiz|game)\/[a-z0-9-]{1,60}|file\/[a-z0-9.-]{1,80}|step\/[a-z0-9-]{1,40}\/[a-z0-9-]{1,60})$/
const DEVICES=['phone','tablet','computer'],SOURCES=['direct','search','social','ai','other']
// Turns a message from the page into the names to count, or null if it isn't one we know.
export function names(m){
 if(!m||typeof m!=='object')return null
 if(typeof m.done==='string')return DONE.test(m.done)?['done:'+m.done]:null
 if(typeof m.page!=='string'||!PAGE.test(m.page)||!DEVICES.includes(m.device))return null
 return ['view','page:'+m.page,...(SOURCES.includes(m.from)?['visit','from:'+m.from,'device:'+m.device]:[])]
}
export const add=(s,list,day=today())=>s.set(`raw/${day}/${Buffer.from(JSON.stringify(list)).toString('base64url')}.${randomBytes(6).toString('hex')}`,'1')
async function raw(s,day){
 const total=new Map(),keys=[]
 for await(const page of s.list({prefix:`raw/${day}/`,paginate:true}))for(const {key} of page.blobs){
  keys.push(key)
  try{for(const n of JSON.parse(Buffer.from(key.split('/')[2].split('.')[0],'base64url')))total.set(n,(total.get(n)||0)+1)}catch{}
 }
 // Made-up addresses can't grow a day without end: only the most counted names are kept.
 return {keys,sums:Object.fromEntries([...total].sort((a,b)=>b[1]-a[1]).slice(0,MOST))}
}
export async function read(s,day){return await s.get('day/'+day,{type:'json'})||(await raw(s,day)).sums}
export async function tidy(s,now=Date.now()){
 const days=new Set(),end=today(0,now)
 for await(const page of s.list({prefix:'raw/',paginate:true}))for(const {key} of page.blobs)days.add(key.split('/')[1])
 for(const day of days){
  if(day>=end)continue
  const {keys,sums}=await raw(s,day)
  // If a total is already there, last night's job stopped halfway through deleting.
  await s.setJSON('day/'+day,sums,{onlyIfNew:true})
  for(let i=0;i<keys.length;i+=50)await Promise.all(keys.slice(i,i+50).map(k=>s.delete(k)))
 }
 return days.size
}
