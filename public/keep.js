import {share} from './share.js'
import {LEVELS,medalHint,medalLevel,paintMedal} from './levels.js'
// Guides a reader saved for later or finished. The list stays on this device. If they sign in, account.js saves it to their account too.
const KEY='uav.guides.v1',ok=/^[a-z0-9-]{1,60}$/
// Each guide keeps two times: s for saved, d for finished. A plus time means yes, a minus time means they changed their mind.
// Two devices can then agree on the newest answer.
export const keep={
 all(){try{const v=JSON.parse(localStorage.getItem(KEY));return v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).filter(([k,x])=>ok.test(k)&&x&&typeof x==='object')):{}}catch{return {}}},
 is(slug,what){return this.all()[slug]?.[what]>0},
 // Newest first
 list(what){const v=this.all();return Object.keys(v).filter(k=>v[k][what]>0).sort((a,b)=>v[b][what]-v[a][what])},
 set(slug,what,on){
  const v=this.all(),now=Date.now(),x=v[slug]||{}
  x[what]=on?now:-now
  // A finished guide leaves the Read Later list.
  if(what==='d'&&on&&x.s>0)x.s=-now
  v[slug]=x
  try{localStorage.setItem(KEY,JSON.stringify(v))}catch{return false}
  dispatchEvent(new Event('uav-progress'));if(what==='d'&&on)dispatchEvent(new CustomEvent('uav-done',{detail:'guide/'+slug}))
  return true
 }
}

// What to read next: the newest guide they saved, or the next one in the topic they last finished a guide in. null means they haven't started.
export function upNext(guides){
 const find=s=>guides.find(g=>g.slug===s),saved=keep.list('s').map(find).find(Boolean),read=new Set(keep.list('d')),last=keep.list('d').map(find).find(Boolean)
 if(saved)return {...saved,why:'From your Read Later list'}
 if(!last)return null
 const next=guides.find(g=>g.cat===last.cat&&!read.has(g.slug))||guides.find(g=>!read.has(g.slug))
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

// The buttons on each guide
const save=document.querySelector('[data-keep=s]'),done=document.querySelector('[data-keep=d]')
if(save&&done){
 const slug=location.pathname.split('/')[2],look=document.querySelector('.keep a'),say=document.querySelector('.keep [role=status]'),end=document.querySelector('.finish'),medal=end.querySelector('.medal'),team=end.dataset.slugs.split(' ')
 let was
 const paint=()=>{
  const s=keep.is(slug,'s'),d=keep.is(slug,'d')
  save.setAttribute('aria-pressed',String(s));save.querySelector('span').textContent=s?'Saved':'Save for later'
  done.setAttribute('aria-pressed',String(d));done.querySelector('span').textContent=d?'Finished':'Mark as finished'
  look.hidden=!s;
  // The topic's medal, with a piece for this guide
  let score;try{score=JSON.parse(localStorage.getItem('uav.quiz.v1'))?.[end.dataset.key]}catch{}
  const n=team.filter(x=>keep.is(x,'d')).length,took=Number.isInteger(score),level=medalLevel(n,team.length,score),hint=medalHint(n,team.length,score)
  paintMedal(medal,n+(took?1:0),team.length+1,level)
  end.querySelector('b').textContent=was!==undefined&&level>was?'You earned '+LEVELS[level]+'!':(level?LEVELS[level]+' ':'')+end.dataset.topic+' medal'
  end.querySelector('p span').textContent=d?hint||'That’s the top level.':'Finish this guide to fill in a piece.'
  if(was!==undefined&&d&&!medal.classList.contains('pop'))medal.classList.add('pop');if(!d)medal.classList.remove('pop')
  was=level;document.querySelector('#guide-save').hidden=!d
 }
 const flip=(b,what)=>b.addEventListener('click',()=>{
  const on=!keep.is(slug,what)
  say.textContent=keep.set(slug,what,on)?'':'Your browser couldn’t save this.'
  paint()
 })
 const send=document.querySelector('[data-share]');send.addEventListener('click',()=>share(send,{url:location.pathname}))
 flip(save,'s');flip(done,'d');paint()
 for(const b of [save.parentElement,end])b.hidden=false
 for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,paint)
}
