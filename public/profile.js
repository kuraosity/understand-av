// My Profile: everything a reader saved or finished, from this device. account.js brings in the rest when they sign in.
import {keep,pathNext,upNext} from './keep.js'
import {crew,career,TOTAL} from './play-kit.js'
import {emblem} from './rank-art.js'
import {standing} from './learn.js'
import {edit,me,picture} from './me.js'
const $=s=>document.querySelector(s),data=JSON.parse($('#profile-data').textContent),guides=new Map(data.guides.map(g=>[g.slug,g])),paths=JSON.parse($('#learn-data').textContent).paths
const read=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'?v:{}}catch{return {}}}
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
const many=(n,one,more=one+'s')=>n+' '+(n===1?one:more)
function row(g){
 const li=el('li'),a=el('a'),img=el('img'),words=el('span'),b=el('button','',null)
 a.href='/guides/'+g.slug+'/';img.src='/'+g.slug+'-card.webp';img.width=480;img.height=270;img.alt=''
 words.append(el('b','',g.title),el('small','',g.label+' · '+g.min+' min read'));a.append(img,words)
 b.type='button';b.textContent='Remove';b.setAttribute('aria-label','Remove '+g.title);b.dataset.slug=g.slug
 li.append(a,b);return li
}
// The rank, with one block for everything it takes to reach the next one
function rank(){
 const r=career(),box=$('#rank'),bar=$('.rank-bar'),total=r.next?r.need:12,full=r.next?r.into:12
 if(box.dataset.n===String(r.n))return
 box.dataset.n=r.n
 $('.rank-now').innerHTML=emblem(r.at);$('#rank-name').textContent=r.name
 $('.rank-words p').textContent=r.next?r.left+' more to '+r.next:'You’ve reached the top rank.'
 $('.rank-next').hidden=!r.next;if(r.next){$('.rank-next div').innerHTML=emblem(r.at+1);$('.rank-next b').textContent=r.next}
 bar.setAttribute('aria-label',r.next?full+' of '+total+' blocks filled':'All blocks filled')
 bar.replaceChildren(...Array.from({length:total},(_,i)=>{const b=el('i',i<full?'on':'');b.style.setProperty('--i',i);return b}))
}
// Their picture and name
let shown
function hello(){
 const v=me.get(),now=JSON.stringify(v);if(now===shown)return
 shown=now;$('#me-pic').innerHTML=picture();$('#me-name-top').textContent=v.n?v.n+'’s Profile':'My Profile'
}
const change=b=>edit(b,paths.map(p=>({slug:p.slug,badge:p.badge,earned:standing(p).earned})))
$('#me-edit').addEventListener('click',()=>change($('#me-edit')));$('#me-pic').addEventListener('click',()=>change($('#me-edit')))
addEventListener('uav-me',hello)
let opened=false
function paint(){
 rank();hello()
 const later=keep.list('s').map(s=>guides.get(s)).filter(Boolean),done=new Set(keep.list('d').filter(s=>guides.has(s)))
 // Up next: one guide, always the same one the homepage suggests
 const up=$('#up-next'),next=upNext(data.guides),g=next?.all?null:next||{...guides.get('what-is-av'),why:'New to AV? Start here'}
 up.href=g?'/guides/'+g.slug+'/':'/quiz/';const pic='/'+(g?g.slug:'what-is-av')+'-card.webp';if(up.querySelector('img').getAttribute('src')!==pic)up.querySelector('img').src=pic
 up.querySelector('small').textContent=g?g.why:'You’ve finished every guide';up.querySelector('b').textContent=g?g.title:'Take the Quiz';up.querySelector('em').textContent=g?g.label+' · '+g.min+' min read':'Ten quick questions'
 // A learning path in progress comes first
 const on=pathNext(paths)
 if(on){up.href=on.href;up.querySelector('img').src=on.pic;for(const [t,x] of [['small','Pick up where you left off'],['b',on.title],['em',on.why+' · '+on.meta]])up.querySelector(t).textContent=x}
 // Read Later
 $('#later-list').replaceChildren(...later.map(row));$('#later').hidden=!later.length;$('#later-none').hidden=later.length+done.size>0
 // Topics, each with its guides in order
 const best=read('uav.quiz.v1')
 $('#read-count').textContent=(done.size?many(done.size,'guide')+' finished out of '+data.guides.length+'. ':'')+'Finish a topic’s guides and its quiz to earn the medal.'
 for(const card of document.querySelectorAll('[data-topic-card]')){
  const key=card.dataset.topicCard,rows=[...card.querySelectorAll('[data-slug]')],n=rows.filter(r=>done.has(r.dataset.slug)).length,score=best[key],took=Number.isInteger(score)
  // The medal: one piece of its ring for each guide, and one for the quiz
  const got=n+(took?1:0),need=rows.length+1,medal=card.querySelector('.medal')
  medal.classList.toggle('won',got===need);medal.querySelector('.track').style.strokeDasharray='.8 .2';medal.querySelector('.got').style.strokeDasharray='.8 .2 '.repeat(got)+'0 '+need;medal.querySelector('.got').style.display=got?'':'none'
  card.querySelector('summary small').textContent=(got===need?'Medal earned':n?n+' of '+rows.length+' finished':rows.length+' guides')+(took?' · Quiz '+score+' of 10':n===rows.length?' · Take the quiz to earn the medal':'')
  for(const r of rows){const on=done.has(r.dataset.slug);r.classList.toggle('done',on);if(on)r.querySelector('a').setAttribute('aria-label',r.querySelector('span').textContent+', finished');else r.querySelector('a').removeAttribute('aria-label')}
  card.querySelector('[data-quiz]').classList.toggle('done',took);card.querySelector('[data-score]').textContent=took?'Best: '+score+' of 10':'10 questions'
 }
 // The topic they're on starts open
 if(!opened&&g&&next){opened=true;$('[data-topic-card="'+g.cat+'"]').open=true}
 // Tools and games, once there's something to show
 const solved=crew.list().length;$('#tools-count').textContent=solved?solved+' of '+TOTAL+' solved':'None solved yet'
 const holes=['patch-bay','dry-run','white-balance'].reduce((n,id)=>n+Object.keys(read('av-golf:'+id).best||{}).length,0)
 $('#golf-count').textContent=holes?many(holes,'hole')+' finished out of 54':'Not played yet'
 const far=Math.round(Math.max(0,...[].concat(read('uav.gaff.v1').shows||[]).map(s=>+s?.best||0)))
 $('#gaff-count').textContent=far?'Best roll: '+far.toLocaleString('en-US')+' ft':'Not played yet'
 $('#fun').hidden=!(solved||holes||far)
}
$('#later-list').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const at=[...$('#later-list').children].indexOf(b.parentElement);keep.set(b.dataset.slug,'s',false);paint()
 const rest=$('#later-list').querySelectorAll('button');(rest[Math.min(at,rest.length-1)]||$('#up-next')).focus()
})
// account.js says who is signed in, and whether the last save worked.
const who=()=>{
 const on=document.documentElement.dataset.account,b=$('#profile-door')
 $('#profile-who').textContent=on==='bad'?'We couldn’t save just now. We’ll keep trying.':on?'You’re signed in. Your progress is saved to your account.':'Everything here is saved on this device. Sign in free to keep your badges and progress on every device.'
 b.textContent=on?'Account settings':'Sign in';b.hidden=false
}
$('#profile-door').addEventListener('click',()=>dispatchEvent(new CustomEvent('uav-account-open',{detail:$('#profile-door')})))
paint();who();$('#profile').hidden=false;$('#me-head').classList.add('on');if(location.hash==='#rank')$('#rank').scrollIntoView()
for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,()=>{paint();who()})
