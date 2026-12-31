// The AV Quiz: ten questions, one at a time. Missed questions come back before the end.
import {shell,shuffle} from './play-kit.js'
import {share} from './share.js'
import {S,D,B,W,K,Y,O,T,E,N,rect,dot,line,fill,word} from './play-art.js'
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
// One light on the rig. It's gold for a right answer on the first try, and pale for one that took another look.
const lamp='<svg viewBox="0 0 30 44" aria-hidden="true"><path class="beam" d="M10 20H20L29 44H1Z"/><path d="M0 4H30" stroke="'+E+'" stroke-width="3"/><path d="M15 4V9" stroke="'+E+'" stroke-width="3"/><path class="can" d="M9 8H21L22.500 20H7.500Z"/><path class="lens" d="M8 20H22" stroke-width="4" stroke-linecap="round"/></svg>'
// The stage at the end: a light for each question, and the score on the screen
const X=i=>62+i*75.1
const show=(marks,first)=>{const perfect=first===LENGTH,lit=k=>k==='yes'||k==='late'
 return '<svg class="show" viewBox="0 0 800 380" aria-hidden="true"><defs>'+[['y',Y],['l',B]].map(([id,c])=>'<linearGradient id="ray-'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c+'" stop-opacity=".95"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></linearGradient>').join('')+'</defs>'+rect(0,0,800,380,N)+rect(0,300,800,80,D)+fill('M0 300H800V306H0Z',B)
  +marks.map((k,i)=>lit(k)?'<path class="ray '+k+'" style="animation-delay:'+(.12*i+.2).toFixed(2)+'s" d="M'+(X(i)-9)+' 62H'+(X(i)+9)+'L'+(400+(X(i)-400)*.78+52).toFixed(0)+' 326H'+(400+(X(i)-400)*.78-52).toFixed(0)+'Z"/>':'').join('')
  +rect(perfect?320:235,104,perfect?380:330,176,K,10)+rect(perfect?328:243,112,perfect?364:314,160,S,5)+word(perfect?510:400,perfect?222:214,first+'/'+LENGTH,W,92,'class="num"')+(perfect?'':word(400,250,'on the first try',W,25))
  +(perfect?'<image href="/cast-stage.svg" x="82" y="92" width="238" height="250"/>':'')
  +line('M20 26H780M20 44H780M'+Array.from({length:39},(_,i)=>(20+i*20)+' '+(i%2?44:26)).join('L'),E,3)
  +marks.map((k,i)=>'<g class="'+k+'">'+fill('M'+(X(i)-13)+' 42H'+(X(i)+13)+'L'+(X(i)+17)+' 64H'+(X(i)-17)+'Z',T)+line('M'+(X(i)-14)+' 64H'+(X(i)+14),k==='yes'?Y:k==='late'?B:E,6)+'</g>').join('')+'</svg>'}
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
.rig{flex:1;display:flex;justify-content:center;height:52px;padding:0 8px;overflow:hidden;border-radius:12px;background:linear-gradient(var(--edge),var(--edge)) 0 5px/100% 3px no-repeat var(--night)}.rig i{flex:1;overflow:hidden}.rig svg{display:block;width:100%;height:100%;overflow:visible}.rig .can{fill:var(--slate)}.rig .lens{stroke:var(--edge)}.rig .beam{fill:none}.rig .now .can{fill:var(--mid)}.rig .now .lens{stroke:var(--white)}.rig .yes .lens{stroke:#ffd27a}.rig .yes .beam{fill:#ffd27ad9}.rig .late .lens{stroke:var(--beam)}.rig .late .beam{fill:#7ccaff8c}.rig .fresh .beam{animation:on .5s both}
.about{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center;margin:0 0 10px;font-size:15px;font-weight:600;color:var(--slate)}.about i{width:11px;height:11px;border-radius:50%;background:var(--tone)}.about .tag{margin:0}
.streak{flex:none;display:flex;gap:4px;align-items:center;min-width:52px;justify-content:flex-end;font-size:18px;font-weight:700;color:var(--slate);font-variant-numeric:tabular-nums}.streak svg{width:24px;height:24px;fill:var(--line);transition:fill .3s}.streak.on{color:var(--signal)}.streak.on svg{fill:var(--signal)}.streak.bump svg{animation:bump .4s}
.body{display:grid;gap:18px;padding:18px clamp(18px,3.4vw,36px) 26px}
.shot{width:100%;height:auto;aspect-ratio:1.778;object-fit:cover;border-radius:16px;background:var(--mist)}
.tag{display:inline-block;margin-bottom:8px;padding:3px 11px;border-radius:20px;background:var(--mist);font-size:14px;font-weight:650;color:var(--signal)}
.q{font-size:clamp(23px,3vw,30px);line-height:1.24;outline:0}
.src{margin:0 0 8px;font-size:15px;line-height:1.4;color:var(--slate)}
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
.show{display:block;width:100%;height:auto}.ray{opacity:.8;fill:url(#ray-y);mix-blend-mode:screen;animation:ray .45s both}.ray.late{fill:url(#ray-l);opacity:.5}@keyframes ray{from{opacity:0}}@keyframes on{0%,40%{opacity:0}20%,60%{opacity:1}}
.end{padding:clamp(22px,3vw,34px) clamp(18px,3.4vw,36px) clamp(28px,4vw,44px);text-align:center;outline:0}.end h2{font-size:clamp(29px,4.4vw,42px);line-height:1.1}.end>p{margin:10px auto 0;max-width:44ch;font-size:18px;color:var(--slate)}
.next{display:grid;gap:18px;max-width:640px;margin:24px auto 0;padding:20px;border-radius:18px;background:var(--mist);text-align:left}.next .gains{padding:0;background:none}.next>.main{justify-self:stretch;display:grid;place-items:center;min-height:58px;padding:10px 24px;border-radius:100px;background:var(--signal);color:var(--white);font-size:19px;font-weight:650;text-align:center;text-decoration:none}.next>.main:hover{background:var(--deep)}.tip{display:flex;gap:18px;align-items:center}.tip svg{flex:none;width:92px;height:auto;overflow:visible}.tip b{display:block;font-size:20px;letter-spacing:-.02em;line-height:1.25}.tip span{display:block;margin-top:4px;font-size:17px;line-height:1.45;color:var(--slate)}
.facts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0 0;padding:0;list-style:none}.facts li{padding:6px 14px;border-radius:100px;background:var(--mist);font-size:16px;font-weight:600;color:var(--ink)}
.again{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;margin-top:28px}.again button{min-width:172px;min-height:56px;font-size:18px}
.miss{max-width:640px;margin:30px auto 0;text-align:left}.miss h3{margin:0;font-size:21px;letter-spacing:-.02em}.miss ul{margin:12px 0 0;padding:0;list-style:none}.miss li{padding:14px 0;border-top:1px solid var(--line)}.miss li b{display:block;font-size:17px;line-height:1.35}.miss li span{display:block;margin-top:5px;font-size:17px;line-height:1.4;color:var(--slate)}.miss a{color:var(--signal);font-weight:600;text-underline-offset:4px}.miss summary{display:inline-block;padding:10px 0;color:var(--signal);font-size:17px;font-weight:600;cursor:pointer}
@media(hover:hover){.tile:enabled:hover,.pick:enabled:hover{background:var(--mist);border-color:var(--mid)}.big:enabled:hover{background:var(--deep)}}
@keyframes bump{40%{transform:scale(1.035)}}@keyframes nudge{25%{transform:translateX(-6px)}60%{transform:translateX(5px)}}
@media(min-width:820px){.body.pic{grid-template-columns:1.05fr 1fr;gap:34px;align-items:center}.body{min-height:372px;align-content:center}}
@media(max-width:700px){.tiles{grid-template-columns:1fr 1fr;gap:12px}.tile span{padding:10px 12px;font-size:16px}.dock{display:block;min-height:0;padding-top:14px;padding-bottom:18px}.dock:not(.good,.bad){display:none}.dock button{width:100%;margin-top:12px}.shot{height:clamp(96px,18vh,150px);aspect-ratio:auto}.body{gap:14px;padding-top:12px;padding-bottom:18px}.picks{gap:10px;margin-top:14px}.pick{min-height:56px;font-size:17px}.bar{gap:8px;padding:10px 12px 0}.rig{height:44px;padding:0 4px}.streak{min-width:40px}.tip svg{width:72px}.next{padding:16px}.again button{width:100%}}
@media(hover:none){.keys{display:none}}
dialog{width:min(400px,calc(100vw - 32px));padding:26px;border:0;border-radius:22px;color:var(--ink);text-align:center}dialog::backdrop{background:#0f1b36aa}dialog h2{margin:0;font-size:25px;letter-spacing:-.035em}dialog p{margin:8px 0 20px;font-size:17px;color:var(--slate)}dialog button{display:block;width:100%;min-height:54px;margin-top:14px;font-size:18px}`
export function mount(host,data){
 const root=shell(host,css),card=document.createElement('div');card.className='card';root.append(card)
 const pool=data.flatMap(g=>g.list.map(([level,q,right,w1,w2,why,pic])=>({level,q,right,wrong:[w1,w2],why,pic,slug:g.slug,topic:g.topic,title:g.title})))
 const seen=new Set(),$=s=>card.querySelector(s)
 let topic='all',queue=[],marks=[],done=0,first=0,row=0,top=0,missed=[],now=null,state='start',asks=[]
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
  return out.map((x,at)=>({...x,at,tries:0}))
 }
 // Phones hide the site header during a round, so each question starts at the same spot on the screen.
 const small=matchMedia('(max-width:700px)'),play=on=>document.documentElement.classList.toggle('quiz-on',on)
 const view=()=>{const r=host.getBoundingClientRect();if(r.top<0||r.top>(small.matches?16:innerHeight)||r.bottom>innerHeight)host.scrollIntoView({block:'start'})}
 const start=(focus=true)=>{
  state='start';play(false)
  const score=k=>{const n=best.get(k);return n===null?'':'<small class="has">Best '+n+'/'+LENGTH+'</small>'}
  const any=Object.keys(best.all()).length
  card.innerHTML='<div class="start"><button type="button" class="big" data-k="'+asked+'"><span><b>Start the '+(asked==='all'?'':name(asked)+' ')+'quiz</b><small>'+LENGTH+' questions, '+(asked==='all'?'all topics mixed':'easy ones first')+(best.get(asked)===null?'':'. Your best is '+best.get(asked)+'.')+'</small></span><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg></i></button><h2 tabindex="-1">Or Pick One Topic</h2><div class="tiles">'+TOPICS.map(t=>t[0]===asked?['all','All Topics']:t).map(([k,n])=>'<button type="button" class="tile" data-k="'+k+'"><img src="/'+(k==='all'?'home-phone':k+'-thumb')+'.webp" alt="" width="640" height="360"><span>'+n+(score(k)||'<small>'+(k==='all'?'For practice':'7 of 10 passes')+'</small>')+'</span></button>').join('')+'</div>'+(any?'<button type="button" class="wipe">Clear my scores</button>':'')+'</div>'
  card.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{topic=b.dataset.k;begin()})
  const w=$('.wipe');if(w)w.onclick=()=>{best.clear();start()}
  if(focus){view();$('.big').focus({preventScroll:true})}
 }
 const begin=tried=>{
  queue=draw();done=first=row=top=0;missed=[];marks=Array(LENGTH).fill('')
  // A question someone already answered on another page goes first.
  if(tried)queue=[tried.q,...queue.filter(x=>x.q!==tried.q.q)].slice(0,LENGTH).map((x,at)=>({...x,at,tries:0}))
  card.innerHTML='<div class="bar"><button type="button" class="quit" aria-label="Quit this quiz">'+icon.x+'</button><div class="rig" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="'+LENGTH+'">'+('<i>'+lamp+'</i>').repeat(LENGTH)+'</div><div class="streak">'+icon.row+'<span><span class="sr">Right in a row: </span><b>0</b></span></div></div><div class="body"></div><div class="dock"></div><dialog aria-labelledby="leave"><h2 id="leave">Leave This Round?</h2><p>Your answers so far won’t count.</p><button type="button" class="main stay">Keep playing</button><button type="button" class="go">Leave</button></dialog>'
  const ask1=$('dialog')
  $('.quit').onclick=()=>done||missed.length?ask1.showModal():start()
  $('.stay').onclick=()=>ask1.close();$('.go').onclick=()=>{ask1.close();start()}
  asks=[...queue];play(true);ask()
  if(tried)[...card.querySelectorAll('.pick')].find(b=>b.lastChild.textContent===tried.pick)?.click()
 }
 const meter=()=>{
  $('.rig').setAttribute('aria-valuenow',done);card.querySelectorAll('.rig i').forEach((x,i)=>{x.className=marks[i]+(i===now.at?state==='ask'?' now':' fresh':'')})
  const s=$('.streak');s.querySelector('b').textContent=row;s.classList.toggle('on',row>1);s.classList.remove('bump')
  if(row>1){void s.offsetWidth;s.classList.add('bump')}
 }
 const ask=()=>{
  now=queue.shift();state='ask';meter();const kind=TOPICS.find(t=>t[0]===now.topic)
  const body=$('.body'),names=shuffle([now.right,...now.wrong])
  body.className='body'+(now.pic?' pic':'')
  body.innerHTML=(now.pic?'<img class="shot" src="/'+now.pic+'-card.webp" alt="Picture for this question" width="480" height="270">':'')+'<div><p class="about" style="--tone:var(--'+(now.topic==='event-planning'?'planning':now.topic==='fundamentals'?'signal':now.topic)+')"><i></i>'+kind[1]+' · '+(now.tries?'One more look at question '+(now.at+1):(now.at+1)+' of '+LENGTH)+'</p><p class="src" hidden></p><h2 class="q" tabindex="-1"></h2><div class="picks"></div></div>'
  $('.q').textContent=now.q
  // The guide's title sets the scene. It stays hidden if it would give the answer away.
  const clue=now.right.toLowerCase().match(/[a-z0-9]{4,}/g)||[],from=$('.src');from.textContent='From the guide: '+now.title;from.hidden=clue.some(w=>now.title.toLowerCase().includes(w.replace(/s$/,'')))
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
  if(ok)marks[now.at]=now.tries?'late':'yes';if(ok){done++;if(!now.tries){first++;row++;top=Math.max(top,row)}}
  else{b.classList.add('nope');b.firstChild.innerHTML=icon.x;row=0;if(!now.tries)missed.push(now);queue.push({...now,tries:now.tries+1})}
  meter()
  const dock=$('.dock');dock.className='dock '+(ok?'good':'bad')
  dock.firstChild.innerHTML='<strong></strong><p><span></span> <a target="_blank" rel="noopener">Read the guide<span class="sr"> in a new tab</span></a></p>'
  dock.querySelector('strong').textContent=ok?(now.tries?'Now you’ve got it':row>2?row+' in a row':['Yes','That’s right','Exactly'][done%3]):now.tries?'Not quite. We’ll try it once more.':'Not quite. You’ll see it again after question ten.'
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
  const record=best.get(topic),fresh=best.set(topic,first)&&record!==null
  const [head,line]=first===LENGTH?['Perfect Show','Ten out of ten on the first try.']:first>7?['Great Show','You’d be welcome on any crew.']:first>4?['Good Rehearsal','You know a lot already. Another round will bring new questions.']:['Good Start','You answered all ten in the end, and that’s how it sticks.']
  const names=TOPICS.map(t=>t[0]),turn=(k,text)=>{const b=document.createElement('button');b.type='button';b.className='main';b.textContent=text;b.onclick=()=>{topic=k;begin()};return b}
  // The topic to try next: one with a miss in this round first, then the one with the lowest best score.
  const weak=names.filter(k=>k!==topic&&!(best.get(k)>=9)).sort((a,b)=>missed.some(x=>x.topic===b)-missed.some(x=>x.topic===a)||(best.get(a)??-1)-(best.get(b)??-1))[0]
  const item=x=>'<li><b></b><span><span class="sr">Answer: </span></span></li>',fillIn=(li,x)=>{li.querySelector('b').textContent=x.q;const a=document.createElement('a');a.href='/guides/'+x.slug+'/';a.textContent='Read the guide';li.lastChild.append(x.right+'. ',a)}
  card.innerHTML=show(marks,first)+'<div class="end" tabindex="-1"><h2>'+head+'</h2><p><span class="sr">'+first+' of '+LENGTH+' right on the first try. </span>'+line+(fresh?' That’s a new best for you.':'')+'</p><ul class="facts"><li>'+top+' in a row</li><li>Your best: '+Math.max(first,record??0)+'/'+LENGTH+'</li></ul><div class="next" hidden></div>'+(missed.length?'<div class="miss"><h3>'+(missed.length===1?'The One You Missed':'What You Missed')+'</h3><ul>'+missed.slice(0,3).map(item).join('')+'</ul>'+(missed.length>3?'<details><summary>Show '+(missed.length-3)+' more</summary><ul>'+missed.slice(3).map(item).join('')+'</ul></details>':'')+'</div>':'')+'<div class="again"><button type="button" class="more">Play again</button><button type="button" class="other">Choose a topic</button><button type="button" class="send" aria-live="polite">Share your score</button></div></div>'
  card.querySelectorAll('.miss li').forEach((li,i)=>fillIn(li,missed[i]))
  $('.more').onclick=()=>begin();$('.send').onclick=()=>share($('.send'),{url:'/quiz/'+(topic==='all'?'':'?topic='+topic),text:'I got '+first+' out of '+LENGTH+' on the '+(topic==='all'?'AV':name(topic))+' quiz. Can you beat that?'});$('.other').onclick=()=>start()
  badge(topic,missed,weak,turn).catch(()=>{})
  document.querySelector('#quiz-save')?.removeAttribute('hidden')
  $('.end').focus({preventScroll:true});view()
 }
 // What the score did for a badge, and one button for the next step toward it. Mixed rounds are practice, so they point to a topic quiz that counts.
 const badge=async(k,missed,weak,turn)=>{
  const [m,p,{PASS,medalPieces,paintMedal}]=await Promise.all([import('./gains.js'),import('./progress.js'),import('./levels.js')]),box=$('.next'),style=document.createElement('style');style.textContent=m.css
  if(k==='all'){
   if(!weak)return
   const t=(await p.lists()).topics.find(t=>t.key===weak);if(state!=='end'||!box.isConnected)return
   // The strongest topic needs at least two questions, all right.
   const tally=TOPICS.map(([key,n])=>[n,asks.filter(x=>x.topic===key).length,missed.filter(x=>x.topic===key).length]).filter(([,n,no])=>n>1&&!no).sort((a,b)=>b[1]-a[1])[0],x=p.medal(t),tip=document.createElement('div')
   tip.className='tip';tip.innerHTML=t.art+'<p><b></b><span></span></p>';paintMedal(tip.querySelector('.medal'),medalPieces(x.n,x.score),x.level)
   tip.querySelector('b').textContent='Next, the '+name(weak)+' quiz';tip.querySelector('p span').textContent=(tally?'You got every '+tally[0]+' question right. ':'')+((x.score??0)<PASS?'Score '+PASS+' or more on this one to add a piece to your '+name(weak)+' badge.':x.hint+'.')
   box.append(style,tip,turn(weak,'Take the '+name(weak)+' quiz'));box.hidden=false;return
  }
  if(first===LENGTH)p.crown('medal/'+k)
  const g=await m.gains(k);if(!g||state!=='end'||!box.isConnected)return
  g.querySelector('a')?.remove();box.append(style,g);box.hidden=false
  const t=(await p.lists()).topics.find(t=>t.key===k),has=p.finished(),x=p.medal(t),list=await (await import('./next.js')).guides()
  // A guide from this topic fills in the same badge. One they just missed a question from comes first.
  const slug=/guide/.test(x.hint)&&([...missed.map(x=>x.slug),...t.guides].find(s=>t.guides.includes(s)&&!has.has(s))),to=slug&&list.find(x=>x.slug===slug)
  if(state!=='end'||!box.isConnected)return
  if(to?.tool){const a=document.createElement('a');a.className='main';a.href='/guides/'+slug+'/#workshop';a.textContent='Next: '+to.tool;box.append(a)}
  else if(x.hint&&!x.wait)box.append(turn(k,'Try again'))
  else if(weak)box.append(turn(weak,'Take the '+name(weak)+' quiz'))
 }
 document.addEventListener('keydown',e=>{
  if(state!=='ask'||$('dialog')?.open||e.ctrlKey||e.metaKey||e.altKey||!/^[123]$/.test(e.key)||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return
  card.querySelectorAll('.pick')[e.key-1]?.click();e.preventDefault()
 })
 start(false)
 // The banner on the homepage and the Games page asks one question. Its answer arrives in the address, and the round carries on from there.
 const from=new URLSearchParams(location.search),q=pool.filter(x=>x.slug===from.get('q'))[+from.get('n')],pick=q&&[q.right,...q.wrong][+from.get('a')]
 if(pick){history.replaceState(null,'','/quiz/');begin({q,pick})}
}
const host=document.querySelector('av-quiz')
if(host)fetch('/quiz.json').then(r=>r.ok?r.json():Promise.reject()).then(d=>{mount(host,d);host.classList.add('ready')}).catch(()=>{host.textContent='The quiz didn’t load. Refresh the page to try again.'})
