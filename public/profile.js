// My Profile: everything a reader saved or finished, from this device. account.js brings in the rest when they sign in.
import {keep,pathNext,upNext} from './keep.js'
import {crew,career,TOTAL} from './play-kit.js'
import {emblem} from './rank-art.js'
import {standing} from './learn.js'
import {LEVELS,medalHint,medalLevel,paintMedal,pathHint,pathLevel} from './levels.js'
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
 const r=career(),box=$('.rank'),bar=$('.rank-bar'),total=r.next?r.need:12,full=r.next?r.into:12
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
 shown=now;$('#me-pic').innerHTML=picture();$('#me-name-top').textContent=v.n?v.n+'’s Profile':'My Profile';$('#me-name-top').className=v.n.length>15?'long longer':v.n.length>10?'long':''
}
const change=b=>edit(b,paths.map(p=>({slug:p.slug,badge:p.badge,earned:standing(p).earned})))
$('#me-edit').addEventListener('click',()=>change($('#me-edit')));$('#me-pic').addEventListener('click',()=>change($('#me-edit')))
addEventListener('uav-me',hello)
// A big number that counts up the first time it shows
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches
function stat(k,n,of,note){
 const a=$('[data-stat='+k+']'),b=a.querySelector('b');a.querySelector('small').textContent=note||'of '+of;a.querySelector('i i').style.width=100*n/of+'%';a.setAttribute('aria-label',n+' '+(note||'of '+of)+', '+a.lastElementChild.previousElementSibling.textContent)
 if(b.dataset.n===String(n))return
 b.dataset.n=n;if(calm||n<2||document.hidden){b.textContent=note&&!n?note==='of 10'?0:'–':n;return}
 const t0=performance.now(),tick=t=>{if(b.dataset.n!==String(n))return;const k=Math.min(1,Math.max(0,(t-t0)/700));b.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(tick)};b.textContent=0;requestAnimationFrame(tick)
}
// A badge's level, and what the next one takes
const badge=(spot,level,hint)=>{spot.classList.toggle('won',level>0);spot.dataset.level=level;spot.querySelector('small').textContent=LEVELS[level];spot.querySelector('em').textContent=hint}
let allLater=false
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
 const shown=allLater||later.length<6?later:later.slice(0,4)
 $('#later-list').replaceChildren(...shown.map(row));$('#later-none').hidden=later.length>0;$('#later-all').hidden=shown.length===later.length;$('#later-all').textContent='Show all '+later.length;$('#me-next').classList.toggle('solo',!later.length)
 // Topics, each with its guides in order
 const best=read('uav.quiz.v1');let won=0
 $('#read-count').textContent=(done.size?many(done.size,'guide')+' finished out of '+data.guides.length+'. ':'')+'Choose a topic to see its guides.'
 for(const card of document.querySelectorAll('[data-topic-card]')){
  const key=card.dataset.topicCard,rows=[...card.querySelectorAll('[data-slug]')],n=rows.filter(r=>done.has(r.dataset.slug)).length,score=best[key],took=Number.isInteger(score)
  // The medal: one piece of its ring for each guide, and one for the quiz
  const got=n+(took?1:0),need=rows.length+1,spot=$('[data-medal="'+key+'"]'),level=medalLevel(n,rows.length,score)
  paintMedal(spot.querySelector('.medal'),got,need,level)
  if(level)won++
  badge(spot,level,medalHint(n,rows.length,score))
  card.querySelector('.me-bar i').style.width=100*got/need+'%'
  card.querySelector('summary small').textContent=(level?LEVELS[level]+' medal · ':'')+(n?n+' of '+rows.length+' finished':rows.length+' guides')+(took?' · Quiz '+score+' of 10':n===rows.length?' · Take the quiz for Silver':'')
  for(const r of rows){const on=done.has(r.dataset.slug);r.classList.toggle('done',on);if(on)r.querySelector('a').setAttribute('aria-label',r.querySelector('span').textContent+', finished');else r.querySelector('a').removeAttribute('aria-label')}
  card.querySelector('[data-quiz]').classList.toggle('done',took);card.querySelector('[data-score]').textContent=took?'Best: '+score+' of 10':'10 questions'
 }
 // Learning path badges, one piece of the rim for each step
 for(const p of paths){
  const x=standing(p),spot=$('[data-badge="'+p.slug+'"]'),level=pathLevel(x),art=spot.querySelector('svg');if(level)won++
  spot.querySelectorAll('.rim').forEach((q,i)=>q.classList.toggle('on',x.steps[i]));spot.querySelector('.face').classList.toggle('on',x.final);art.dataset.level=level;art.classList.toggle('lit',level>0);badge(spot,level,pathHint(x))
 }
 // Tools and games, once there's something to show
 const solved=crew.list().length,scores=Object.values(best).filter(Number.isInteger),top=Math.max(0,...scores)
 stat('guides',done.size,data.guides.length);stat('tools',solved,TOTAL);stat('badges',won,paths.length+document.querySelectorAll('[data-medal]').length);stat('quiz',top,10,scores.length?'of 10':'not tried yet')
 const holes=['patch-bay','dry-run','white-balance','wavelength'].reduce((n,id)=>n+Object.keys(read('av-golf:'+id).best||{}).length,0)
 $('#golf-count').textContent=holes?many(holes,'hole')+' of 72 finished':'Not played yet'
 const far=Math.round(Math.max(0,...[].concat(read('uav.gaff.v1').shows||[]).map(s=>+s?.best||0)))
 const rug=read('uav.rugroll.v1')
 $('#rug-count').textContent=rug.n?many(+rug.wins||0,'win')+' in '+many(+rug.n,'round'):'Not played yet'
 $('#gaff-count').textContent=far?'Best roll: '+far.toLocaleString('en-US')+' ft':'Not played yet'
 // Someone brand new gets three first wins in place of a row of zeros
 const fresh=!career().n;$('#first').hidden=!fresh;$('#stats').hidden=fresh;$('#me-next').hidden=fresh&&!later.length
}
$('#later-list').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const at=[...$('#later-list').children].indexOf(b.parentElement);keep.set(b.dataset.slug,'s',false);paint()
 const rest=$('#later-list').querySelectorAll('button');(rest[Math.min(at,rest.length-1)]||$('#up-next')).focus()
})
// account.js says who is signed in, and whether the last save worked.
const who=()=>{
 const on=document.documentElement.dataset.account,b=$('#profile-door')
 $('#profile-who').textContent=on==='bad'?'We couldn’t save just now. We’ll keep trying.':on?'You’re signed in. Your progress is saved to your account.':'Everything here is saved on this device. Sign in free to keep it on every device.'
 b.textContent=on?'Account settings':'Sign in';b.hidden=false
}
$('#later-all').addEventListener('click',()=>{allLater=true;paint();$('#later-list').children[4]?.querySelector('a').focus({preventScroll:true})})
// A medal opens its topic
$('#badges').addEventListener('click',e=>{const a=e.target.closest('[data-medal]');if(a)$('#topic-'+a.dataset.medal).open=true})
$('#profile-door').addEventListener('click',()=>dispatchEvent(new CustomEvent('uav-account-open',{detail:$('#profile-door')})))
paint();who();$('#profile').hidden=false;$('#me-head').classList.add('on');if(location.hash==='#rank')$('#rank').scrollIntoView()
for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,()=>{paint();who()})
