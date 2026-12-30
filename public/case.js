// The Badge Case, and every small badge around the site: My Profile, topic pages, and guide lists. Any element with data-badge or data-medal shows where the reader stands.
import {career,closest,finished,lists,medal,settle,standing,wonOn} from './progress.js'
import {LEVELS,dress,medalPieces,paintMedal} from './levels.js'
import {emblem} from './rank-art.js'
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const day=t=>new Date(t).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
function tell(spot,id,name,{level,hint},begun){
 spot.classList.toggle('won',level>0);spot.dataset.level=level
 const small=$('small',spot),em=$('em',spot),t=wonOn(id)
 if(small)small.textContent=LEVELS[level]+(level&&t?' · '+day(t):'')
 // In the Badge Case, a badge nobody has started shows only its name
 if(em){em.textContent=hint||'That’s the top level.';if(em.closest('.me-case'))em.hidden=!begun}
 else spot.setAttribute('aria-label',name+': '+(level?LEVELS[level]:'not earned yet'))
}
// In the Badge Case, a badge someone has earned gets a button that makes a picture of it. A phone opens its share sheet, and a computer saves the file.
const touch=matchMedia('(pointer:coarse)').matches
function send(all){
 for(const li of $$('li[data-send]')){
  const spot=$('a',li),won=spot.classList.contains('won');let b=$('button',li)
  if(!won){b?.remove();continue}
  if(b)continue
  const topic=all.topics.find(t=>t.key===spot.dataset.medal),name=topic?topic.label:$('b',spot).textContent,word=touch?'Share':'Save picture'
  b=document.createElement('button');b.type='button';b.className='case-send';b.textContent=word;b.setAttribute('aria-label',word+': '+name+' badge')
  b.onclick=async()=>{
   const say=t=>{b.textContent=t;setTimeout(()=>b.textContent=word,2600)}
   try{
    const [{save},{me}]=await Promise.all([import('./badge-picture.js'),import('./me.js')]),x=topic&&medal(topic),lines=topic?[x.n+' '+name+' guide'+(x.n===1?'':'s'),...x.score==null?[]:['My best quiz score: '+x.score+' of 10']]:JSON.parse(li.dataset.send)
    if(await save($('svg',spot),{badge:name,level:LEVELS[+spot.dataset.level],name:me.get().n,lead:topic?'I finished':lines[0],can:topic?lines:lines.slice(1)})==='saved')say('Saved')
   }catch{say('Try again')}
  }
  li.append(b)
 }
}
export function paint(all){
 for(const p of all.paths)for(const spot of $$('[data-badge="'+p.slug+'"]')){
  const x=standing(p),art=$('svg',spot)
  $$('.rim',spot).forEach((q,i)=>q.classList.toggle('on',!!(x.steps[i]||x.earned)));$('.face',spot).classList.toggle('on',x.final||x.earned)
  dress(art,x.level);tell(spot,'path/'+p.slug,p.badge,x,x.started||x.earned)
 }
 for(const t of all.topics)for(const spot of $$('[data-medal="'+t.key+'"]')){const x=medal(t);paintMedal($('.medal',spot),medalPieces(x.n,x.score),x.level);tell(spot,'medal/'+t.key,t.label+' badge',x,x.n>0||x.score!=null||x.level>0)}
 send(all)
 // The badge that's nearest, and one tap to work on it
 const near=$('[data-near]'),b=near&&closest(all)
 if(near)near.hidden=!b
 if(b){
  const [kind,key]=b.id.split('/')
  near.href=b.href;$('span',near).replaceChildren($((kind==='medal'?'[data-medal="':'[data-badge="')+key+'"] svg').cloneNode(true))
  $('small',near).textContent=b.begun?'Closest badge':'A good first badge';$('b',near).textContent=b.name;$('em',near).textContent=b.x.hint
  $('i',near).textContent=!b.begun?'Start':b.guide?'Play the next one':/quiz/.test(b.href)?'Take the quiz':'Keep going'
 }
 const ladder=$('.ladder')
 if(ladder){
  const r=career(),spot=$('.case-rank')
  $('span',spot).innerHTML=emblem(r.at);$('b',spot).textContent=r.name;$('em',spot).textContent=r.next?r.left+' more to '+r.next:'You’ve reached the top rank.'
  $('.crew-bar i',spot).style.width=(r.next?100*r.into/r.need:100)+'%'
  // The ranks someone has, and the next one
  $$('li',ladder).forEach((x,i)=>{
   x.classList.toggle('on',i<=r.at);x.hidden=i>r.at+1;x.toggleAttribute('data-now',i===r.at)
   $('small',x).textContent=i<r.at?'Reached':i===r.at?'You’re here':r.left+' more to go'
  })
 }
 // Guides in a list get a check once they're finished
 const done=finished()
 for(const a of $$('.guideRow,.hero[href^="/guides/"]')){
  const on=done.has(a.getAttribute('href').split('/')[2]);let mark=$('.did',a)
  if(on&&!mark){mark=document.createElement('span');mark.className='did';mark.textContent='Finished';$('div',a).append(mark)}
  if(mark)mark.hidden=!on
 }
}
// Every page but My Profile, which paints its own numbers too
if(!$('#profile')){
 const show=()=>lists().then(async all=>{paint(all);if((await settle()).length)paint(all)}).catch(()=>{})
 show();for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,show)
}
