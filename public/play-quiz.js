// The AV Quiz: ten questions, one at a time. Missed questions come back before the end.
import {shell,shuffle} from './play-kit.js'
import {share} from './share.js'
const KEY='uav.quiz.v1',LENGTH=10
const TOPICS=[['fundamentals','Fundamentals'],['audio','Audio'],['video','Video'],['lighting','Lighting'],['production','Production'],['concerts','Concerts'],['event-planning','Event Planning']]
// The best score for each topic stays on this device. Nothing is written until a visitor finishes a round.
const best={
 all(){try{const v=JSON.parse(localStorage.getItem(KEY));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}},
 get(k){const n=this.all()[k];return Number.isInteger(n)&&n>=0&&n<=LENGTH?n:null},
 set(k,n){const v=this.all();if(!(v[k]>=n)){v[k]=n;try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}dispatchEvent(new Event('uav-progress'));return true}return false},
 clear(){try{localStorage.removeItem(KEY)}catch{}dispatchEvent(new Event('uav-progress'))}
}
const icon={
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 tick:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 row:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3L5.5 13.5H11L10 21l8-11h-5.5z"/></svg>'
}
const css=`
:host{--edge2:#c2e0ff}
.card{overflow:clip;border:2px solid var(--line);border-radius:22px;background:var(--white)}
.start{padding:clamp(20px,3.4vw,36px)}
.start h2,.q,.end h2{margin:0;letter-spacing:-.035em;font-weight:680;text-wrap:balance}
.start h2{font-size:clamp(23px,3vw,28px);line-height:1.2}
.big{display:flex;gap:18px;align-items:center;justify-content:space-between;width:100%;margin:0 0 26px;padding:18px 22px;border:0;border-radius:18px;background:var(--signal);color:var(--white);text-align:left;box-shadow:0 5px 0 var(--deep)}
.big:active:enabled{scale:1;translate:0 4px;box-shadow:0 1px 0 var(--deep)}
.big b{display:block;font-size:clamp(21px,2.6vw,25px);letter-spacing:-.03em}.big small{display:block;margin-top:3px;font-size:16px;font-weight:500;color:var(--white)}
.big i{flex:none;display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--white);color:var(--signal)}.big i svg{width:24px;height:24px;margin-left:3px;fill:currentColor}
.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px}
.tile{display:block;padding:0;overflow:hidden;border:2px solid var(--edge2);border-bottom-width:5px;border-radius:18px;background:var(--white);color:var(--ink);text-align:left}
.tile:active:enabled{scale:1;translate:0 3px;border-bottom-width:2px;margin-bottom:3px}
.tile img{display:block;width:100%;height:auto;aspect-ratio:2.1;object-fit:cover}.tile span{display:flex;gap:4px 10px;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:12px 14px;font-size:17px}.tile small{font-size:14px;font-weight:600;color:var(--slate)}.tile small.has{color:var(--signal)}
.wipe{margin-top:18px;padding:0;min-height:44px;border:0;border-radius:6px;background:none;font-size:15px;text-decoration:underline;text-underline-offset:4px}
.bar{display:flex;gap:14px;align-items:center;padding:14px clamp(14px,2.6vw,26px) 0}
.quit{flex:none;width:44px;height:44px;min-height:0;padding:0;border:0;border-radius:50%;color:var(--slate)}.quit svg{width:24px;height:24px;margin:auto;display:block;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}
.track{flex:1;height:16px;border-radius:20px;background:var(--line);overflow:hidden}.track i{display:block;height:100%;width:0;border-radius:20px;background:var(--signal);transition:width .5s cubic-bezier(.3,1.2,.5,1)}
.streak{flex:none;display:flex;gap:4px;align-items:center;min-width:52px;justify-content:flex-end;font-size:18px;font-weight:700;color:var(--slate);font-variant-numeric:tabular-nums}.streak svg{width:24px;height:24px;fill:var(--line);transition:fill .3s}.streak.on{color:var(--signal)}.streak.on svg{fill:var(--signal)}.streak.bump svg{animation:bump .4s}
.body{display:grid;gap:18px;padding:18px clamp(18px,3.4vw,36px) 26px}
.shot{width:100%;height:auto;aspect-ratio:1.778;object-fit:cover;border-radius:16px;background:var(--mist)}
.tag{display:inline-block;margin-bottom:8px;padding:3px 11px;border-radius:20px;background:var(--mist);font-size:14px;font-weight:650;color:var(--signal)}
.q{font-size:clamp(23px,3vw,30px);line-height:1.24;outline:0}
.picks{display:grid;gap:12px;margin-top:20px}
.pick{display:flex;gap:14px;align-items:center;width:100%;min-height:62px;padding:12px 16px;border:2px solid var(--edge2);border-bottom-width:5px;border-radius:16px;color:var(--ink);font-size:18px;line-height:1.3;text-align:left}
.pick:active:enabled{scale:1;translate:0 3px;border-bottom-width:2px;margin-bottom:3px}
.pick kbd{flex:none;display:grid;place-items:center;width:32px;height:32px;border:2px solid var(--edge2);border-radius:9px;font:700 15px/1 Inter,Arial,sans-serif;color:var(--signal)}
.pick kbd svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}
.pick:disabled{background:var(--white);color:var(--slate);border-color:var(--line)}
.pick.yes{background:var(--signal);border-color:var(--deep);color:var(--white);animation:bump .35s}.pick.yes kbd{border-color:var(--white);background:var(--white);color:var(--signal)}
.pick.nope{background:var(--blush);border-color:#b4401f;color:#b4401f;animation:nudge .35s}.pick.nope kbd{border-color:#b4401f;color:#b4401f}
.dock{position:sticky;bottom:0;z-index:2;display:flex;gap:14px 24px;align-items:center;justify-content:space-between;min-height:124px;padding:18px clamp(18px,3.4vw,36px) 22px;border-top:2px solid var(--line);border-radius:0 0 20px 20px;background:var(--white)}
.dock.good{background:var(--mist);border-color:var(--edge2)}.dock.bad{background:var(--blush);border-color:#b4401f}
.dock strong{display:block;font-size:21px;line-height:1.3;letter-spacing:-.025em;color:var(--signal)}.dock.bad strong{color:#b4401f}.dock p{font-size:17px;line-height:1.45;text-wrap:pretty}.dock a{display:inline-block;padding:4px 0;color:var(--signal);font-weight:600;text-underline-offset:4px}
.idle{color:var(--slate)}
.dock button{flex:none;min-width:160px;min-height:56px;font-size:18px}
.end{padding:clamp(28px,4vw,48px) clamp(18px,3.4vw,36px);text-align:center;outline:0}.end h2{font-size:clamp(29px,4.4vw,42px);line-height:1.1}.end>p{margin:10px auto 0;max-width:44ch;font-size:18px;color:var(--slate)}
.ring{width:168px;height:168px;margin:0 auto 18px;display:block}.ring circle{fill:none;stroke-width:9}.ring .rail{stroke:var(--line)}.ring .fill{stroke:var(--signal);stroke-linecap:round;transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset 1s .15s cubic-bezier(.3,.8,.3,1)}.ring text{font:700 30px/1 Inter,Arial,sans-serif;letter-spacing:-.04em;fill:var(--ink);text-anchor:middle}.ring text+text{font-size:10px;letter-spacing:0;font-weight:600;fill:var(--slate)}
.facts{display:flex;gap:12px;justify-content:center;margin:24px 0}.facts div{min-width:128px;padding:12px 18px;border:2px solid var(--edge2);border-radius:16px}.facts b{display:block;font-size:24px;letter-spacing:-.03em;color:var(--signal)}.facts span{font-size:15px;color:var(--slate)}
.again{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}.again button{min-width:172px;min-height:56px;font-size:18px}
.read{max-width:560px;margin:4px auto 28px;text-align:left}.read h3{font-size:19px;letter-spacing:-.02em}.read a{display:flex;gap:14px;align-items:center;justify-content:space-between;margin-top:10px;padding:14px 16px;border:2px solid var(--edge2);border-radius:14px;color:var(--ink);font-weight:600;text-decoration:none}.read a::after{content:"→";color:var(--signal)}.read .first{padding:12px 18px 12px 12px;border-color:var(--mid);background:var(--mist);font-size:20px;line-height:1.25;letter-spacing:-.02em}.read .first img{flex:none;width:132px;height:auto;aspect-ratio:16/10;object-fit:cover;border-radius:10px}.read .first span{flex:1}.read .first small{display:block;margin-bottom:3px;font-size:15px;font-weight:600;letter-spacing:0;color:var(--signal)}.read p{margin:18px 0 0;font-size:16px;color:var(--slate)}@media(max-width:480px){.read .first{font-size:18px}.read .first img{width:92px;aspect-ratio:1}}
@media(hover:hover){.tile:enabled:hover,.pick:enabled:hover,.read a:hover{background:var(--mist);border-color:var(--mid)}.big:enabled:hover{background:var(--deep)}}
@keyframes bump{40%{transform:scale(1.035)}}@keyframes nudge{25%{transform:translateX(-6px)}60%{transform:translateX(5px)}}
@media(min-width:820px){.body.pic{grid-template-columns:1.05fr 1fr;gap:34px;align-items:center}.body{min-height:372px;align-content:center}}
@media(max-width:700px){.tiles{grid-template-columns:1fr 1fr;gap:12px}.tile span{padding:10px 12px;font-size:16px}.dock{display:block;min-height:0;padding-top:14px;padding-bottom:18px}.dock:not(.good,.bad){display:none}.dock button{width:100%;margin-top:12px}.shot{height:clamp(96px,18vh,150px);aspect-ratio:auto}.body{gap:14px;padding-top:12px;padding-bottom:18px}.picks{gap:10px;margin-top:14px}.pick{min-height:56px;font-size:17px}.facts div{min-width:0;flex:1;padding:12px 8px}.again button{width:100%}}
@media(hover:none){.keys{display:none}}
dialog{width:min(400px,calc(100vw - 32px));padding:26px;border:0;border-radius:22px;color:var(--ink);text-align:center}dialog::backdrop{background:#0f1b36aa}dialog h2{margin:0;font-size:25px;letter-spacing:-.035em}dialog p{margin:8px 0 20px;font-size:17px;color:var(--slate)}dialog button{display:block;width:100%;min-height:54px;margin-top:14px;font-size:18px}`
export function mount(host,data){
 const root=shell(host,css),card=document.createElement('div');card.className='card';root.append(card)
 const pool=data.flatMap(g=>g.list.map(([level,q,right,w1,w2,why,pic])=>({level,q,right,wrong:[w1,w2],why,pic,slug:g.slug,topic:g.topic,title:g.title})))
 const seen=new Set(),$=s=>card.querySelector(s)
 let topic='all',queue=[],done=0,first=0,row=0,top=0,missed=[],now=null,state='start'
 // Guides link here with their topic, so the big button starts that one.
 const asked=TOPICS.find(t=>t[0]===new URLSearchParams(location.search).get('topic'))?.[0]||'all'
 const name=k=>k==='all'?'All topics':TOPICS.find(t=>t[0]===k)[1]
 // Easy questions come first. Questions this visitor hasn't met yet are picked before repeats.
 const draw=()=>{
  const fresh=shuffle(pool.filter(x=>topic==='all'||x.topic===topic)).sort((a,b)=>seen.has(a.q)-seen.has(b.q)),out=[]
  const mix=topic==='all'?new Map():null
  for(const [level,n] of [[1,3],[2,5],[3,2]]){
   let left=n
   for(const x of fresh){if(!left)break;if(x.level!==level||mix&&(mix.get(x.slug)||0)>0)continue;out.push(x);mix?.set(x.slug,1);left--}
  }
  for(const x of fresh)if(out.length<LENGTH&&!out.includes(x))out.push(x)
  out.sort((a,b)=>a.level-b.level||(b.pic?1:0)-(a.pic?1:0));out.forEach(x=>seen.add(x.q))
  return out.map(x=>({...x,tries:0}))
 }
 // Phones hide the site header during a round, so each question starts at the same spot on the screen.
 const small=matchMedia('(max-width:700px)'),play=on=>document.documentElement.classList.toggle('quiz-on',on)
 const view=()=>{const r=host.getBoundingClientRect();if(r.top<0||r.top>(small.matches?16:innerHeight)||r.bottom>innerHeight)host.scrollIntoView({block:'start'})}
 const start=(focus=true)=>{
  state='start';play(false)
  const score=k=>{const n=best.get(k);return n===null?'':'<small class="has">Best '+n+'/'+LENGTH+'</small>'}
  const any=Object.keys(best.all()).length
  card.innerHTML='<div class="start"><button type="button" class="big" data-k="'+asked+'"><span><b>Start the '+(asked==='all'?'':name(asked)+' ')+'quiz</b><small>'+LENGTH+' questions, '+(asked==='all'?'all topics mixed':'easy ones first')+(best.get(asked)===null?'':'. Your best is '+best.get(asked)+'.')+'</small></span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg></i></button><h2 tabindex="-1">Or Pick One Topic</h2><div class="tiles">'+TOPICS.map(t=>t[0]===asked?['all','All Topics']:t).map(([k,n])=>'<button type="button" class="tile" data-k="'+k+'"><img src="/'+(k==='all'?'home-phone':k+'-thumb')+'.webp" alt="" width="640" height="360"><span>'+n+(score(k)||'<small>'+(k==='all'?pool.length:pool.filter(x=>x.topic===k).length)+' questions</small>')+'</span></button>').join('')+'</div>'+(any?'<button type="button" class="wipe">Clear my scores</button>':'')+'</div>'
  card.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{topic=b.dataset.k;begin()})
  const w=$('.wipe');if(w)w.onclick=()=>{best.clear();start()}
  if(focus){view();$('.big').focus({preventScroll:true})}
 }
 const begin=()=>{
  queue=draw();done=first=row=top=0;missed=[]
  card.innerHTML='<div class="bar"><button type="button" class="quit" aria-label="Quit this quiz">'+icon.x+'</button><div class="track" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="'+LENGTH+'"><i></i></div><div class="streak">'+icon.row+'<span><span class="sr">Right in a row: </span><b>0</b></span></div></div><div class="body"></div><div class="dock"></div><dialog aria-labelledby="leave"><h2 id="leave">Leave This Round?</h2><p>Your answers so far won’t count.</p><button type="button" class="main stay">Keep playing</button><button type="button" class="go">Leave</button></dialog>'
  const ask1=$('dialog')
  $('.quit').onclick=()=>done||missed.length?ask1.showModal():start()
  $('.stay').onclick=()=>ask1.close();$('.go').onclick=()=>{ask1.close();start()}
  play(true);ask()
 }
 const meter=()=>{
  $('.track').setAttribute('aria-valuenow',done);$('.track i').style.width=Math.max(4,done/LENGTH*100)+'%'
  const s=$('.streak');s.querySelector('b').textContent=row;s.classList.toggle('on',row>1);s.classList.remove('bump')
  if(row>1){void s.offsetWidth;s.classList.add('bump')}
 }
 const ask=()=>{
  now=queue.shift();state='ask';meter()
  const body=$('.body'),names=shuffle([now.right,...now.wrong])
  body.className='body'+(now.pic?' pic':'')
  body.innerHTML=(now.pic?'<img class="shot" src="/'+now.pic+'-card.webp" alt="Picture for this question" width="480" height="270">':'')+'<div>'+(now.tries?'<span class="tag">One more look</span>':'')+'<h2 class="q" tabindex="-1"></h2><div class="picks"></div></div>'
  $('.q').textContent=now.q
  names.forEach((n,i)=>{
   const b=document.createElement('button');b.type='button';b.className='pick';b.innerHTML='<kbd aria-hidden="true">'+(i+1)+'</kbd><span></span>';b.lastChild.textContent=n
   b.onclick=()=>answer(b,n);$('.picks').append(b)
  })
  const dock=$('.dock');dock.className='dock';dock.innerHTML='<div role="status"><p class="idle">Choose an answer.<span class="keys"> You can press 1, 2, or 3.</span></p></div>'
  $('.q').focus({preventScroll:true});view()
 }
 const answer=(b,n)=>{
  if(state!=='ask')return
  state='told'
  const ok=n===now.right
  card.querySelectorAll('.pick').forEach(x=>{
   x.disabled=true
   if(x.lastChild.textContent===now.right){x.classList.add('yes');x.firstChild.innerHTML=icon.tick}
  })
  if(ok){done++;if(!now.tries){first++;row++;top=Math.max(top,row)}}
  else{b.classList.add('nope');b.firstChild.innerHTML=icon.x;row=0;if(!now.tries)missed.push(now);queue.push({...now,tries:now.tries+1})}
  meter()
  const dock=$('.dock');dock.className='dock '+(ok?'good':'bad')
  dock.firstChild.innerHTML='<strong></strong><p><span></span> <a target="_blank" rel="noopener">Read the guide<span class="sr"> in a new tab</span></a></p>'
  dock.querySelector('strong').textContent=ok?(now.tries?'Now you’ve got it':row>2?row+' in a row':['Yes','That’s right','Exactly'][done%3]):'Not quite. We’ll come back to this one.'
  dock.querySelector('p span').textContent=now.why;dock.querySelector('a').href='/guides/'+now.slug+'/'
  const go=document.createElement('button');go.type='button';go.className='main';go.textContent=done===LENGTH?'See your score':'Continue'
  go.onclick=()=>done===LENGTH?finish():ask();dock.append(go);go.focus({preventScroll:true})
  // The panel sits at the bottom of a phone screen. Move up if it hides the right answer.
  const gap=card.querySelector('.yes').getBoundingClientRect().bottom+10-dock.getBoundingClientRect().top
  if(gap>0)scrollBy(0,gap)
 }
 const finish=()=>{
  state='end';play(false)
  dispatchEvent(new CustomEvent('uav-done',{detail:'quiz/'+topic}))
  const record=best.get(topic),fresh=best.set(topic,first)&&record!==null,C=2*Math.PI*52
  const [head,line]=first===LENGTH?['Perfect Show','Ten out of ten on the first try.']:first>7?['Great Show','You’d be welcome on any crew.']:first>4?['Good Rehearsal','You know a lot already. Another round will bring new questions.']:['Good Start','You answered all ten in the end, and that’s how it sticks.']
  const guides=[...new Map(missed.map(x=>[x.slug,x.title]))].slice(0,3),names=TOPICS.map(t=>t[0])
  // Nothing missed: suggest the topic they know least, one they haven't scored 8 on yet.
  const weak=guides.length?null:names.filter(k=>k!==topic&&!(best.get(k)>=8)).sort((a,b)=>(best.get(a)??-1)-(best.get(b)??-1))[0]
  card.innerHTML='<div class="end" tabindex="-1"><svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="rail" cx="60" cy="60" r="52"/><circle class="fill" cx="60" cy="60" r="52" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'"/>'+(first===LENGTH?'<image href="/bear.svg" x="20" y="20" width="80" height="80"/>':'<text x="60" y="66">'+first+'/'+LENGTH+'</text><text x="60" y="82">first try</text>')+'</svg><h2>'+head+'</h2><p><span class="sr">'+first+' of '+LENGTH+' right on the first try. </span>'+line+(fresh?' That’s a new best for you.':'')+'</p><div class="facts"><div><b>'+top+'</b><span>Best streak</span></div><div><b>'+Math.max(first,record??0)+'/'+LENGTH+'</b><span>Your best</span></div></div>'+(guides.length?'<div class="read"><h3>Read This Next</h3>'+guides.map(([k],i)=>'<a'+(i?'':' class="first"')+' href="/guides/'+k+'/">'+(i?'':'<img src="/'+k+'-card.webp" width="480" height="270" alt="">')+'<span></span></a>'+(i||guides.length<2?'':'<p>You also missed one from:</p>')).join('')+'</div>':weak?'<div class="read"><h3>Try This Next</h3><a class="first" href="/quiz/?topic='+weak+'"><img src="/'+weak+'-thumb.webp" width="640" height="360" alt=""><span>The '+name(weak)+' quiz</span></a></div>':'')+'<div class="again"><button type="button" class="'+(guides.length||weak?'':'main ')+'more">Play again</button><button type="button" class="other">Choose a topic</button><button type="button" class="send" aria-live="polite">Share your score</button></div></div>'
  if(guides.length)card.querySelectorAll('.read span').forEach((a,i)=>a.textContent=guides[i][1])
  $('.more').onclick=begin;$('.send').onclick=()=>share($('.send'),{url:'/quiz/'+(topic==='all'?'':'?topic='+topic),text:'I got '+first+' out of '+LENGTH+' on the '+(topic==='all'?'AV':name(topic))+' quiz. Can you beat that?'});$('.other').onclick=()=>start()
  // One topic: show its medal. Mixed quizzes are practice, so they don't fill in a badge.
  if(topic!=='all')import('./gains.js').then(async m=>{if(first===LENGTH)(await import('./progress.js')).crown('medal/'+topic);const g=await m.gains(topic),end=$('.end');if(!g||state!=='end'||!end)return;const s=document.createElement('style');s.textContent=m.css;end.querySelector('.facts').after(s,g)
   // Nothing missed: the next step is a guide that fills in this same medal.
   if(guides.length)return
   const [{lists,finished},{guides:list}]=await Promise.all([import('./progress.js'),import('./next.js')]),has=finished(),slug=(await lists()).topics.find(t=>t.key===topic)?.guides.find(x=>!has.has(x)),to=slug&&(await list()).find(x=>x.slug===slug);if(!to||!end.isConnected)return
   let read=end.querySelector('.read');if(!read){read=document.createElement('div');read.className='read';end.querySelector('.again').before(read)}
   read.innerHTML='<h3>Try This Next</h3><a class="first" href="/guides/'+slug+'/#workshop"><img src="/'+slug+'-card.webp" width="480" height="270" alt=""><span></span></a>';read.querySelector('span').textContent=to.title
  }).catch(()=>{})
  document.querySelector('#quiz-save')?.removeAttribute('hidden')
  $('.end').focus({preventScroll:true});view()
  requestAnimationFrame(()=>requestAnimationFrame(()=>$('.fill').style.strokeDashoffset=C*(1-first/LENGTH)))
 }
 document.addEventListener('keydown',e=>{
  if(state!=='ask'||$('dialog')?.open||e.ctrlKey||e.metaKey||e.altKey||!/^[123]$/.test(e.key)||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return
  card.querySelectorAll('.pick')[e.key-1]?.click();e.preventDefault()
 })
 start(false)
}
const host=document.querySelector('av-quiz')
if(host)fetch('/quiz.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>mount(host,d)).catch(()=>{host.textContent='The quiz didn’t load. Refresh the page to try again.'})
