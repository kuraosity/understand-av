// Email updates: the links in the emails, the emails themselves, and the calls to Resend, which keeps the list and sends them.
// Nothing works until RESEND_API_KEY and MAIL_ADDRESS (the mailing address the law asks for) are set in Netlify. Never write either one here.
import {getStore} from '@netlify/blobs'
import {createHmac,randomBytes,timingSafeEqual} from 'node:crypto'
export const SITE='https://understandav.com'
// The name of the list in Resend. It isn't a secret.
const LIST='d76e21be-38b8-46d3-8891-55926d4db0f8',FROM='Understand AV <info@understandav.com>'
// Resend's free plan sends 100 emails a day, and password resets share it. Each sign-up takes up to four, so this leaves 20 to spare.
export const PER_DAY=20,PER_PERSON=2,CONFIRM_DAYS=3,ASK_DAYS=3,QUIZ_DAYS=8
export const store=()=>getStore({name:'updates',consistency:'strong'})
export const ready=()=>!!(process.env.RESEND_API_KEY&&process.env.MAIL_ADDRESS)
export const reply=(status,body={})=>new Response(JSON.stringify(body),{status,headers:{'content-type':'application/json','cache-control':'no-store','x-robots-tag':'noindex'}})
export const clean=v=>{const e=typeof v==='string'?v.trim().toLowerCase():'';return e.length<=254&&/^[^\s@<>"',;:\\()[\]]{1,64}@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/.test(e)?e:null}

// The key that signs the links is made once and kept in Netlify's storage, so a new Resend key never breaks an old unsubscribe link.
async function secret(s){
 let k=await s.get('key');if(k)return k
 await s.set('key',randomBytes(32).toString('hex'),{onlyIfNew:true});k=await s.get('key')
 if(!k)throw Error('no signing key');return k
}
const mark=(k,text)=>createHmac('sha256',k).update(text).digest('base64url')
export async function seal(s,kind,email,now=Date.now()){
 const body=Buffer.from(JSON.stringify([kind,email,kind==='confirm'?now+CONFIRM_DAYS*864e5:0])).toString('base64url')
 return body+'.'+mark(await secret(s),body)
}
// Gives back the address, or null if the link was changed, is too old, or is for something else.
export async function open(s,kind,token,now=Date.now()){
 const [body,sig,...more]=String(token||'').split('.');if(!sig||more.length||body.length>600)return null
 const a=Buffer.from(sig),b=Buffer.from(mark(await secret(s),body));if(a.length!==b.length||!timingSafeEqual(a,b))return null
 const [k,email,until]=JSON.parse(Buffer.from(body,'base64url'));return k===kind&&(!until||until>now)?email:null
}

// Counts today's sign-up emails. An address is saved only as a scrambled code, and the nightly job deletes finished days.
const day=now=>new Date(now).toISOString().slice(0,10)
export async function room(s,email,now=Date.now()){
 const who=mark(await secret(s),'who:'+email).slice(0,22);let all=0,own=0
 for await(const page of s.list({prefix:`sent/${day(now)}/`,paginate:true}))for(const {key} of page.blobs){all++;if(key.split('/')[2].startsWith(who+'.'))own++}
 if(own>=PER_PERSON)return 'enough'
 if(all>=PER_DAY)return 'full'
 await s.set(`sent/${day(now)}/${who}.${randomBytes(4).toString('hex')}`,'1');return 'ok'
}
export async function tidy(s,now=Date.now()){
 for await(const page of s.list({prefix:'sent/',paginate:true}))for(const {key} of page.blobs)if(key.split('/')[1]<day(now))await s.delete(key)
}

async function resend(method,path,body,extra={}){
 const r=await fetch('https://api.resend.com'+path,{method,headers:{authorization:'Bearer '+process.env.RESEND_API_KEY,'content-type':'application/json','user-agent':'understandav-site',...extra},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(8000)})
 if(r.status===404&&method!=='POST')return null
 if(!r.ok)throw Error(`resend ${method} ${path.split('/')[1]} ${r.status}`)
 return r.json()
}
const person=e=>'/contacts/'+encodeURIComponent(e)
// Adds the address to the list. True if it wasn't already on it.
export async function join(email){
 const had=await resend('GET',person(email))
 if(!had){await resend('POST','/contacts',{email,unsubscribed:false,segments:[{id:LIST}]});return true}
 if(!had.unsubscribed)return false
 await resend('PATCH',person(email),{unsubscribed:false});return true
}
export const leave=email=>resend('PATCH',person(email),{unsubscribed:true})

const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const FONT="font-family:Inter,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;"
const link=(href,text)=>`<a href="${href}" style="color:#0b5ae8;font-weight:600;text-decoration:none">${text}</a>`
// Plain on purpose, so it reads as a message and not as an ad.
export function confirmMail(token){
 const url=SITE+'/updates/#confirm='+token
 return {subject:'Confirm your email for Understand AV Updates',
  text:`Hi,\n\nYou asked for Understand AV Updates. Open this link to confirm:\n${url}\n\nThe link works for ${CONFIRM_DAYS} days. If you didn’t ask for this, ignore it and you won’t hear from us.\n\nUnderstand AV\n${process.env.MAIL_ADDRESS}`,
  html:`<!DOCTYPE html><html lang="en"><body style="margin:0;padding:28px 20px;${FONT}font-size:16px;line-height:26px;color:#0a1a40"><p style="margin:0 0 20px">Hi,</p><p style="margin:0 0 24px">You asked for Understand AV Updates. Press the button to confirm.</p><p style="margin:0 0 24px"><a href="${url}" style="display:inline-block;background:#0b5ae8;border-radius:999px;padding:13px 28px;font-weight:600;color:#ffffff;text-decoration:none">Confirm</a></p><p style="margin:0 0 24px;color:#4a5a75">The button works for ${CONFIRM_DAYS} days. If you didn’t ask for this, ignore it and you won’t hear from us.</p><p style="margin:0;font-size:13px;line-height:20px;color:#4a5a75">Understand AV<br>${esc(process.env.MAIL_ADDRESS)}</p></body></html>`}
}
const BUTTON='display:inline-block;background:#0b5ae8;border-radius:999px;padding:14px 28px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none'
const STARTS=[
 ['/guides/follow-spot/#workshop','tool-follow-spot.webp','A bear in a blue hoodie waving in a spotlight','Run a Spotlight','Keep your light on the bear while he crosses the stage.','Follow the bear'],
 ['/guides/what-is-av/','what-is-av-cover.webp','A small stage with its sound, video, and light labeled','New to AV?','Start with the short guide to what all the gear does and how it works together.','Read What Is AV?'],
 ['/downloads/','run-of-show-cover.webp','A laptop showing a run of show in front of a ballroom stage','Planning an Event?','Take the free templates: a run of show, a stage plot, a conference checklist, and more.','Get the templates']]
const bigLink=(u,pic,alt,t,d,go,top=0)=>`<tr><td style="padding:${top}px 32px 36px"><a href="${SITE+u}"><img src="${SITE}/${pic}" width="536" alt="${alt}" style="display:block;width:100%;height:auto;border:0;border-radius:18px"></a><h2 style="margin:20px 0 6px;font-size:22px;line-height:28px;letter-spacing:-.3px;color:#0a1a40">${t}</h2><p style="margin:0 0 10px;font-size:16px;line-height:25px;color:#4a5a75">${d}</p>${link(SITE+u,go+' &rsaquo;')}</td></tr>`
const band=(t,d,button='')=>`<tr><td align="center" style="background:#f1f7ff;padding:36px 32px"><h2 style="margin:0 0 8px;font-size:24px;line-height:31px;letter-spacing:-.4px;color:#0a1a40">${t}</h2><p style="margin:0;font-size:16px;line-height:25px;color:#4a5a75">${d}</p>${button}</td></tr>`
// The designed emails share one frame: the logo, a dark opening, then rows, and who we are at the end.
const frame=({title,peek,pic='',lead,button='',rows,bye})=>`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title></head><body style="margin:0;padding:0;background:#e9f1fb"><div style="display:none;max-height:0;overflow:hidden">${peek}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9f1fb"><tr><td align="center" style="padding:24px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden;${FONT}">
<tr><td style="background:#02040b;padding:24px 32px"><a href="${SITE}/" style="font-size:17px;font-weight:700;color:#ffffff;text-decoration:none"><img src="${SITE}/icon.png" width="32" height="32" alt="" style="vertical-align:middle;border:0;border-radius:8px;margin-right:10px">Understand AV</a></td></tr>
${pic}<tr><td align="center" style="background:#02040b;padding:28px 32px 44px"><h1 style="margin:0 0 14px;font-size:38px;line-height:43px;letter-spacing:-1px;color:#ffffff">${title}</h1><p style="margin:0;font-size:18px;line-height:28px;color:#c4d3ea">${lead}</p>${button}</td></tr>
${rows}
<tr><td align="center" style="padding:26px 32px;font-size:13px;line-height:21px;color:#4a5a75">You’re getting this because you signed up at understandav.com.<br>${link(bye,'Unsubscribe')} &nbsp;·&nbsp; ${link(SITE+'/privacy/#updates','Privacy')}<br>Understand AV, ${esc(process.env.MAIL_ADDRESS)}</td></tr>
</table></td></tr></table></body></html>`
const goButton=(u,t)=>`<p style="margin:26px 0 0"><a href="${SITE+u}" style="${BUTTON}">${t}</a></p>`
const leaving=token=>({'List-Unsubscribe':`<${SITE}/api/unsubscribe?t=${token}>`,'List-Unsubscribe-Post':'List-Unsubscribe=One-Click'})
const ending=bye=>`You’re getting this because you signed up at understandav.com.\nUnsubscribe: ${bye}\nUnderstand AV, ${process.env.MAIL_ADDRESS}`
export function welcomeMail(token){
 const bye=SITE+'/updates/#leave='+token,lead='Thanks for signing up. We’ll send a couple of emails to get you started. After that, expect an AV question and anything new on the site about once a month.'
 return {subject:'Welcome to Understand AV',
  text:`Welcome to the crew.\n\n${lead}\n\nThree good places to start:\n\n${STARTS.map(([u,,,t,d])=>`${t} ${d}\n${SITE+u}`).join('\n\n')}\n\nWhat would you like to learn? Reply and tell us. Requests help us pick the next guides.\n\n${ending(bye)}`,
  html:frame({title:'Welcome to the crew.',peek:'Three good places to start.',lead,bye,button:goButton('/learn/','Start learning'),
   pic:`<tr><td style="background:#02040b"><img src="${SITE}/home-show-1280.webp" width="600" alt="A stage lit in blue, seen from behind the sound desk" style="display:block;width:100%;height:auto;border:0"></td></tr>\n`,
   rows:STARTS.map((x,i)=>bigLink(...x,i?0:40)).join('\n')+band('What would you like to learn?','Reply and tell us. Requests help us pick the next guides.')}),
  headers:leaving(token)}
}
// Each question is from src/lib/quiz.ts: its guide, its place in that list, and its answers in the order shown here. The quiz page says who's right and why.
export const ROUND=[
 ['pa-system',1,'Sound','What does a delay speaker do?',[[1,'Records the show a few seconds late'],[0,'Helps the back of a long room hear clearly'],[2,'Adds an echo to the music as an effect']],'A loudspeaker facing a row of seats'],
 ['video-switchers',0,'Video','On a video switcher, what is “program”?',[[2,'The printed schedule for the day'],[1,'The picture coming up next'],[0,'The picture the audience sees now']],'A video switcher and its screen, with a bear on stage'],
 ['stage-lighting',1,'Lighting','What does back light do?',[[0,'Separates the speaker from the background'],[2,'Makes the speaker’s notes easier to read'],[1,'Helps the back row see the screen']],'Three stage lights above a lectern']]
const pickUrl=(slug,n,a)=>`${SITE}/quiz/?q=${slug}&n=${n}&a=${a}`
export function quizMail(token){
 const bye=SITE+'/updates/#leave='+token,lead='One question each about sound, video, and lighting. Tap an answer to see if you’re right, and why.'
 return {subject:'Can you get all three?',
  text:`Can You Get All Three?\n\nOne question each about sound, video, and lighting. Open an answer’s link to see if you’re right, and why.\n\n${ROUND.map(([g,n,topic,q,picks])=>`${topic}: ${q}\n${picks.map(([a,t])=>`- ${t}: ${pickUrl(g,n,a)}`).join('\n')}`).join('\n\n')}\n\nTake a break with Gaff Roll: ${SITE}/gaff-roll/\nEarn your first badge: ${SITE}/learn/\n\n${ending(bye)}`,
  html:frame({title:'Can You Get All Three?',peek:'One question each about sound, video, and lighting.',lead,bye,
   rows:ROUND.map(([g,n,topic,q,picks,alt],i)=>`<tr><td style="padding:${i?0:40}px 32px 34px"><img src="${SITE}/tool-${g}.webp" width="536" alt="${alt}" style="display:block;width:100%;height:auto;border:0;border-radius:18px"><p style="margin:20px 0 4px;font-size:15px;line-height:22px;font-weight:600;color:#0b5ae8">${topic}</p><h2 style="margin:0 0 16px;font-size:22px;line-height:29px;letter-spacing:-.3px;color:#0a1a40">${q}</h2>${picks.map(([a,t])=>`<a href="${esc(pickUrl(g,n,a))}" style="display:block;margin:0 0 10px;background:#f1f7ff;border-radius:14px;padding:15px 18px;font-size:16px;line-height:23px;font-weight:600;color:#0a1a40;text-decoration:none">${t}</a>`).join('')}</td></tr>`).join('\n')
    +bigLink('/gaff-roll/','gaff-roll-cover.webp','A roll of orange tape rolling toward a concert stage','Take a Break','Send a runaway roll of tape through load-in and see how far it goes.','Play Gaff Roll')
    +band('Ready to Run a Show?','Pick a learning path, play six quick games, then run a show of your own and earn your first badge.',goButton('/learn/','Choose a path'))}),
  headers:leaving(token)}
}
// One plain note from feedback@, three days after someone joins.
export function askMail(token){
 const bye=SITE+'/updates/#leave='+token,asks=['Was anything confusing or hard to find?','What did you like best?','What would you want to see added?']
 return {from:'Understand AV <feedback@understandav.com>',subject:'What do you think of Understand AV?',
  text:`Hi,\n\nYou signed up for Understand AV Updates a few days ago. If you’ve had a chance to look around ${SITE}/, we’d love to know what you think.\n\n${asks.map((q,i)=>`${i+1}. ${q}`).join('\n')}\n\nJust reply to this email. A sentence or two is plenty, and honest is better than nice.\n\nThank you,\nUnderstand AV\n\nUnsubscribe: ${bye}\n${process.env.MAIL_ADDRESS}`,
  html:`<!DOCTYPE html><html lang="en"><body style="margin:0;padding:28px 20px;${FONT}font-size:16px;line-height:26px;color:#0a1a40"><p style="margin:0 0 20px">Hi,</p><p style="margin:0 0 20px">You signed up for Understand AV Updates a few days ago. If you’ve had a chance to look around ${link(SITE+'/','the site')}, we’d love to know what you think.</p><p style="margin:0 0 20px">${asks.map((q,i)=>`${i+1}. ${q}`).join('<br>')}</p><p style="margin:0 0 20px">Just reply to this email. A sentence or two is plenty, and honest is better than nice.</p><p style="margin:0 0 28px">Thank you,<br>Understand AV</p><p style="margin:0;font-size:13px;line-height:20px;color:#4a5a75">${link(bye,'Unsubscribe')}<br>Understand AV, ${esc(process.env.MAIL_ADDRESS)}</p></body></html>`,
  headers:leaving(token)}
}
const later=async(s,email)=>'later/'+mark(await secret(s),'later:'+email).slice(0,22)
// Hands both follow-ups to Resend now, to deliver on their days. Each address gets them once, even if someone leaves and joins again.
export async function followUp(s,email,token,now=Date.now()){
 const key=await later(s,email);if(await s.get(key))return
 const ids=[]
 try{for(const [days,mail] of [[ASK_DAYS,askMail(token)],[QUIZ_DAYS,quizMail(token)]])ids.push((await send(email,{...mail,scheduled_at:new Date(now+days*864e5).toISOString()},key+'/'+days)).id)}
 finally{if(ids.length)await s.set(key,ids.join(' '))}
}
// Someone who leaves early doesn't get what's still waiting. One that was already sent can't be called off, so a refusal is fine.
export async function callOff(s,email){
 for(const id of (await s.get(await later(s,email))||'').split(' ').filter(Boolean))try{await resend('POST',`/emails/${id}/cancel`)}catch(e){console.log('not called off',e?.message)}
}
// The same key within a day is sent only once, even if someone presses the button twice.
export const send=(email,mail,once)=>resend('POST','/emails',{from:FROM,to:[email],...mail},once?{'idempotency-key':once}:{})
