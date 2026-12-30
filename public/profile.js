// My Profile: everything a reader saved or finished, from this device. account.js brings in the rest when they sign in.
import {keep,pathNext,planNext,upNext} from './keep.js'
import {emblem} from './rank-art.js'
import {career,clear,finished,lists,medal,settle,standing,totals} from './progress.js'
import {LEVELS} from './levels.js'
import {paint as badges} from './case.js'
import {edit,me,picture} from './me.js'
import {paintGames} from './game-stats.js'
const $=s=>document.querySelector(s),data=JSON.parse($('#profile-data').textContent),guides=new Map(data.guides.map(g=>[g.slug,g])),paths=JSON.parse($('#learn-data').textContent).paths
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
function stat(k,[n,of]){
 const a=$('[data-stat='+k+']'),b=a.querySelector('b');a.querySelector('small').textContent='of '+of;a.querySelector('i i').style.width=100*n/of+'%';a.setAttribute('aria-label',n+' of '+of+', '+a.lastElementChild.previousElementSibling.textContent)
 if(b.dataset.n===String(n))return
 b.dataset.n=n;if(calm||n<2||document.hidden){b.textContent=n;return}
 const t0=performance.now(),tick=t=>{if(b.dataset.n!==String(n))return;const k=Math.min(1,Math.max(0,(t-t0)/700));b.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(tick)};b.textContent=0;requestAnimationFrame(tick)
}
// The polls they voted in, newest first
function votes(){
 let v={};try{v=JSON.parse(localStorage.getItem('uav.polls.v1'))||{}}catch{}
 const list=data.polls.filter(p=>p.answers['abcde'.indexOf(v[p.id]?.[0])]).sort((a,b)=>(v[b.id][1]||0)-(v[a.id][1]||0))
 const next=data.polls.find(p=>!list.includes(p)),go=$('#mv-next'),bar=$('.mv-count')
 bar.querySelector('p').textContent=list.length+' of '+data.polls.length+' polls answered';bar.querySelector('i i').style.width=100*list.length/data.polls.length+'%'
 $('.mv-note').hidden=!list.length;go.hidden=!next;if(next){go.href='/polls/#'+next.at;go.dataset.tone=next.tone;go.querySelector('small').textContent=list.length?'Next Poll':'Your First Poll';go.querySelector('b').textContent=next.q}
 $('.me-votes').replaceChildren(...list.map(p=>{const li=el('li'),a=el('a');a.href='/polls/#'+p.at;a.append(el('span','',p.q),el('b','',p.answers['abcde'.indexOf(v[p.id][0])]));li.append(a);return li}))
}
let allLater=false
function paint(){
 rank();hello();votes()
 const later=keep.list().map(s=>guides.get(s)).filter(Boolean),done=new Set([...finished()].filter(s=>guides.has(s)))
 // Up next: one guide, always the same one the homepage suggests
 const up=$('#up-next'),next=(!keep.list().length&&planNext([],data.guides))||upNext(data.guides),g=next?.all?null:next||{...guides.get('what-is-av'),why:'New to AV? Start here'}
 up.href=g?'/guides/'+g.slug+'/':'/quiz/';const pic='/'+(g?g.slug:'what-is-av')+'-card.webp';if(up.querySelector('img').getAttribute('src')!==pic)up.querySelector('img').src=pic
 up.querySelector('small').textContent=g?g.why:'You’ve finished every guide';up.querySelector('b').textContent=g?g.title:'Take the Quiz';up.querySelector('em').textContent=g?g.label+' · '+g.min+' min read':'Ten quick questions'
 // A learning path in progress comes first
 const on=pathNext(paths)
 const plan=!on&&planNext(paths)
 if(plan){up.href=plan.href;up.querySelector('img').src=plan.pic;for(const [t,x] of [['small',plan.why],['b',plan.title],['em',plan.meta]])up.querySelector(t).textContent=x}
 if(on){up.href=on.href;up.querySelector('img').src=on.pic;for(const [t,x] of [['small','Pick up where you left off'],['b',on.title],['em',on.why+' · '+on.meta]])up.querySelector(t).textContent=x}
 // Read Later
 const shown=allLater||later.length<6?later:later.slice(0,4)
 $('#later-list').replaceChildren(...shown.map(row));$('#later-none').hidden=later.length>0;$('#later-all').hidden=shown.length===later.length;$('#later-all').textContent='Show all '+later.length;$('#me-next').classList.toggle('solo',!later.length)
 // Topics, each with its guides in order
 $('#read-count').textContent=(done.size?many(done.size,'guide')+' finished out of '+data.guides.length+'. ':'')+'Choose a topic to see its guides.'
 const topics=[...document.querySelectorAll('[data-topic-card]')].map(card=>({card,key:card.dataset.topicCard,label:card.querySelector('b').textContent,rows:[...card.querySelectorAll('[data-slug]')]})).map(t=>({...t,guides:t.rows.map(r=>r.dataset.slug)}))
 for(const t of topics){
  const {card,rows}=t,{n,total,score,level,hint}=medal(t),took=score!==null
  card.querySelector('.me-bar i').style.width=100*(n+(took?1:0))/(total+1)+'%'
  card.querySelector('summary small').textContent=(level?LEVELS[level]+' · ':'')+(n?n+' of '+total+' finished':total+' guides')+(n&&hint?' · '+hint:'')
  for(const r of rows){const on=done.has(r.dataset.slug);r.classList.toggle('done',on);if(on)r.querySelector('a').setAttribute('aria-label',r.querySelector('span').textContent+', finished');else r.querySelector('a').removeAttribute('aria-label')}
  card.querySelector('[data-quiz]').classList.toggle('done',took);card.querySelector('[data-score]').textContent=took?'Best: '+score+' of 10':'10 questions'
 }
 // Four numbers and the badges
 const t=totals({topics,paths});for(const k in t)stat(k,t[k])
 lists().then(async all=>{badges(all);if((await settle()).length){badges(all);rank()}}).catch(()=>{})
 paintGames()
 // Someone brand new gets three first wins in place of a row of zeros
 const fresh=!career().n;$('#first').hidden=!fresh;$('#stats').hidden=fresh;$('#me-next').hidden=fresh&&!later.length&&!plan;$('.me-over').hidden=fresh
}
$('#later-list').addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const at=[...$('#later-list').children].indexOf(b.parentElement);keep.set(b.dataset.slug,false);paint()
 const rest=$('#later-list').querySelectorAll('button');(rest[Math.min(at,rest.length-1)]||$('#up-next')).focus()
})
// account.js says who is signed in, and whether the last save worked.
const who=()=>{
 const on=document.documentElement.dataset.account,b=$('#profile-door')
 $('#profile-who').textContent=on==='bad'?'We couldn’t save just now. We’ll keep trying.':on?'You’re signed in. Your progress is saved to your account.':'Everything here is saved on this device. Sign in free to keep it on every device.'
 b.textContent=on?'Account settings':'Sign in';b.hidden=false
}
$('#later-all').addEventListener('click',()=>{allLater=true;paint();$('#later-list').children[4]?.querySelector('a').focus({preventScroll:true})})
// Start over: a second tap means it, and anything else calls it off.
const again=$('#start-over');let sure=0
const calmDown=()=>{clearTimeout(sure);sure=0;again.textContent='Start over'}
again.addEventListener('click',()=>{if(sure){clear();calmDown();delete $('.rank').dataset.n;paint();$('.me-over').hidden=false;$('#over-note').textContent='Cleared. Your next badge is waiting.';return}again.textContent='Tap again to erase your badges';sure=setTimeout(calmDown,6000)})
again.addEventListener('blur',calmDown)
$('#profile-door').addEventListener('click',()=>dispatchEvent(new CustomEvent('uav-account-open',{detail:$('#profile-door')})))
paint();who();$('#profile').hidden=false;$('#me-head').classList.add('on');if(['#rank','#badges','#games'].includes(location.hash))$(location.hash).scrollIntoView()
for(const e of ['pageshow','storage','uav-account-changed'])addEventListener(e,()=>{paint();who()})
