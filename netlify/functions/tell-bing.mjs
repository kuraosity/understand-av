// Each morning, tells Bing which pages changed, through IndexNow. Bing shares the news with the other search engines that take part.
// It sends page addresses and nothing about visitors. The key is public by design: it only proves the notice came from this site.
import {getStore} from '@netlify/blobs'
export const config={schedule:'40 10 * * *'}
const SITE='https://understandav.com',KEY='understand-av-indexnow-2026'
export async function tell(s,get=fetch){
 const r=await get(SITE+'/page-marks.json');if(!r.ok)return 'no page list'
 const now=await r.json(),was=await s.get('marks',{type:'json'})||{}
 const list=Object.keys(now).filter(u=>u.startsWith(SITE+'/')&&now[u]!==was[u]);if(!list.length)return 'nothing new'
 const sent=await get('https://api.indexnow.org/indexnow',{method:'POST',headers:{'Content-Type':'application/json; charset=utf-8'},body:JSON.stringify({host:'understandav.com',key:KEY,keyLocation:SITE+'/'+KEY+'.txt',urlList:list})})
 // If it doesn't go through, the same pages are tried again tomorrow.
 if(!sent.ok)return 'not accepted: '+sent.status
 await s.setJSON('marks',now);return list.length+' pages sent'
}
export default async()=>{console.log('IndexNow:',await tell(getStore('indexnow')))}
