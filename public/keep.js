import {share} from './share.js'
import {finished,learn,medal} from './progress.js'
import {mine} from './start-plan.js'
import {LEVELS,medalPieces,paintMedal} from './levels.js'
// Guides a reader saved for later. The list stays on this device. If they sign in, account.js saves it to their account too.
const KEY='uav.guides.v1',ok=/^[a-z0-9-]{1,60}$/
// Each guide keeps a time in s. A plus time means saved, a minus time means they changed their mind, so two devices can agree on the newest answer. d is a finished guide from before progress.js.
export const keep={
 all(){try{const v=JSON.parse(localStorage.getItem(KEY));return v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).filter(([k,x])=>ok.test(k)&&x&&typeof x==='object')):{}}catch{return {}}},
 is(slug){return this.all()[slug]?.s>0},
 // Newest first
 list(){const v=this.all();return Object.keys(v).filter(k=>v[k].s>0).sort((a,b)=>v[b].s-v[a].s)},
 set(slug,on){
  const v=this.all(),now=Date.now();v[slug]={...v[slug],s:on?now:-now}
  try{localStorage.setItem(KEY,JSON.stringify(v))}catch{return false}
  dispatchEvent(new Event('uav-progress'));return true
 }
}

// What to do next: the newest guide they saved, or the next one in the topic they last finished a guide in. null means they haven't started.
export function upNext(guides){
 const find=s=>guides.find(g=>g.slug===s),done=finished(),saved=keep.list().map(find).find(Boolean),last=[...done].reverse().map(find).find(Boolean)
 if(saved)return {...saved,why:'From your Read Later list'}
 if(!last)return null
 const next=guides.find(g=>g.cat===last.cat&&!done.has(g.slug))||guides.find(g=>!done.has(g.slug))
 return next?{...next,why:'Next in '+next.label}:{all:true}
}

// The learning path they last played, if it isn't finished. It comes before any guide, on the homepage and My Profile.
export function pathNext(paths){
 let list;try{list=JSON.parse(localStorage.getItem('uav.learn.v1'))}catch{}
 if(!Array.isArray(list))return null
 for(const id of list.filter(x=>typeof x==='string').reverse()){
  const p=paths.find(p=>id.startsWith(p.slug+'/'));if(!p)continue
  const at=[...p.steps,'final'].findIndex(s=>!list.includes(p.slug+'/'+s));if(at<0)continue
  const last=at===p.steps.length
  return {href:'/learn/'+p.slug+'/#'+(last?'final':'step-'+(at+1)),pic:'/'+p.cover+'-card.webp',why:p.title,title:last?p.final:p.names[at],meta:last?'One challenge left':'Step '+(at+1)+' of '+p.steps.length}
 }
 return null
}

// Their starting point, for someone with no path in progress: the path that fits their answers, then the guides picked for them.
export function planNext(paths,guides){
 const a=mine.plan();if(!a)return null
 const p=paths.find(p=>p.slug===a.path),done=finished(),v=learn.list()
 if(p&&!v.some(x=>x.startsWith(p.slug+'/')))return {href:'/learn/'+p.slug+'/',pic:'/'+p.cover+'-card.webp',why:'Your starting point',title:p.title,meta:p.steps.length+' quick games and a badge'}
 const g=guides&&a.guides.filter(s=>!done.has(s)).map(s=>guides.find(g=>g.slug===s)).find(Boolean)
 return g?{...g,why:'Picked for you'}:null
}

// The end of a guide loads a little more only for readers who have finished one.
if(document.querySelector('[data-next-guide]')){if(finished().size)import('./next.js');else addEventListener('uav-progress',()=>import('./next.js'),{once:true})}
// Save for later, and whether this guide is finished
const save=document.querySelector('[data-keep=s]')
if(save){
 const slug=location.pathname.split('/')[2],look=document.querySelector('.keep a[href^="/profile"]'),say=document.querySelector('.keep [role=status]'),chip=document.querySelector('.keep .done'),end=document.querySelector('.finish'),art=end.querySelector('.medal'),topic={key:end.dataset.key,guides:end.dataset.slugs.split(' ')},ask=end.querySelector('b').textContent,how=end.querySelector('p span').textContent
 const paint=()=>{
  const s=keep.is(slug),d=finished().has(slug),m=medal(topic)
  save.setAttribute('aria-pressed',String(s));save.querySelector('span').textContent=s?'Saved':'Save for later';look.hidden=!s;chip.hidden=!d
  paintMedal(art,medalPieces(m.n,m.score),m.level)
  end.querySelector('b').textContent=d?'You finished this guide':ask
  end.querySelector('p span').textContent=d?(m.level?LEVELS[m.level]+' ':'')+end.dataset.topic+' badge: '+(m.hint||'that’s the top level')+'.':how
  end.querySelector('[data-play]').hidden=d;end.querySelector('[data-case]').hidden=!d;if(d&&ending.hidden)offer(m=>m.total(ending.querySelector('p')));ending.hidden=!d
 }
 // A guest gets a small offer to save, right after something worth saving. The code loads only then.
 const root=document.documentElement,offer=go=>{if(root.dataset.account==='')import('./invite.js').then(go).catch(()=>{})},ending=document.querySelector('#guide-save'),tool=document.querySelector('#workshop'),check=document.querySelector('.check')
 save.addEventListener('click',()=>{const on=!keep.is(slug),kept=keep.set(slug,on);say.textContent=kept?'':'Your browser couldn’t save this.';paint();if(on&&kept)offer(m=>m.invite('later',save.parentElement))})
 addEventListener('uav-done',e=>{if(e.detail==='tool/'+slug&&tool)offer(m=>m.invite('tool',document.querySelector('.reading av-play,.reading av-goal')||tool))})
 check?.addEventListener('click',()=>{if(!check.dataset.done&&!check.querySelector('.check-q:not(.right)')){check.dataset.done='';offer(m=>m.invite('check',check))}})
 ending.querySelector('button').addEventListener('click',()=>offer(m=>m.track('guide')))
 const send=document.querySelector('[data-share]');send.addEventListener('click',()=>share(send,{url:location.pathname}))
 paint();for(const b of [save.parentElement,end])b.hidden=false
 for(const e of ['pageshow','storage','uav-progress','uav-account-changed'])addEventListener(e,paint)
}
