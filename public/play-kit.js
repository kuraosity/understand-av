// Shared parts for the hands-on tools: layout, sound switch, progress, and the moment you solve one.
export const calm=matchMedia('(prefers-reduced-motion:reduce)')
export const TOTAL=36
const KEY='uav.crew.v1'
const RANKS=[[0,'First Day'],[4,'Stagehand'],[10,'Technician'],[18,'Operator'],[27,'Show Caller'],[36,'Crew Chief']]
// Solved tools stay on this device. Nothing is written until a visitor solves one.
export const crew={
 list(){try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?[...new Set(v.filter(x=>/^[a-z0-9-]{1,60}$/.test(x)))].slice(0,TOTAL):[]}catch{return []}},
 add(slug){const v=this.list();if(v.includes(slug))return false;v.push(slug);try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}return true},
 clear(){try{localStorage.removeItem(KEY)}catch{}},
 rank(n=this.list().length){const at=RANKS.findLastIndex(r=>n>=r[0]);return {name:RANKS[at][1],next:RANKS[at+1]}}
}
export const slug=location.pathname.split('/')[2]||''

// Sound is off until a visitor turns it on. Everything is made in the browser, so there are no files to load.
let ctx,master,on=false
const heard=new Set()
export const sound={
 get on(){return on},get ctx(){return ctx},get out(){return master},
 watch(f){heard.add(f)},
 async set(v){
  if(v&&!ctx){
   try{ctx=new (window.AudioContext||window.webkitAudioContext)()}catch{return}
   const limit=ctx.createDynamicsCompressor();limit.threshold.value=-16;limit.ratio.value=12
   master=ctx.createGain();master.gain.value=.42;master.connect(limit).connect(ctx.destination)
  }
  on=v
  heard.forEach(f=>f(v))
  if(ctx)await (v?ctx.resume():ctx.suspend()).catch(()=>{})
 },
 note(freq,at=0,length=.18,level=.12,type='sine'){
  if(!on||!ctx)return
  const t=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain()
  o.type=type;o.frequency.value=freq
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(level,t+.012);g.gain.exponentialRampToValueAtTime(.0004,t+length)
  o.connect(g).connect(master);o.start(t);o.stop(t+length+.03)
 },
 click(){this.note(1250,0,.04,.05,'triangle')},
 good(){this.note(659,0,.16);this.note(988,.09,.24)},
 bad(){this.note(196,0,.2,.12,'triangle')},
 win(){[523,659,784,1047].forEach((f,i)=>this.note(f,i*.085,.5,.1))}
}
document.addEventListener('visibilitychange',()=>{if(ctx&&on)document.hidden?ctx.suspend():ctx.resume()})

const css=`
:host{display:block;color:var(--ink);font:16px/1.5 Inter,Arial,sans-serif;letter-spacing:-.005em}
*{box-sizing:border-box}[hidden]{display:none!important}
h3,p{margin:0}
.kick{display:block;font-size:14px;color:var(--slate)}
.head{display:flex;gap:12px 20px;justify-content:space-between;align-items:flex-start;margin-bottom:16px}
.head h3{margin:4px 0 6px;font-size:clamp(23px,3.2vw,29px);line-height:1.18;letter-spacing:-.035em;font-weight:680;text-wrap:balance}
.head p{max-width:60ch;color:var(--slate);text-wrap:pretty}
button{font:600 16px/1.2 Inter,Arial,sans-serif;letter-spacing:-.01em;min-height:46px;padding:11px 20px;border:1px solid var(--signal);border-radius:100px;background:var(--white);color:var(--signal);cursor:pointer;touch-action:manipulation;transition:background-color .16s,border-color .16s,color .16s,scale .1s}
button:active:enabled{scale:.97}
button:focus-visible,input:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--signal);outline-offset:3px}
button.main,button[aria-pressed=true]{background:var(--signal);color:var(--white)}
button:disabled{border-color:var(--line);background:var(--mist);color:var(--slate);cursor:default}
@media(hover:hover){button:enabled:hover{background:var(--mist);border-color:var(--mid)}button.main:enabled:hover,button[aria-pressed=true]:enabled:hover{background:var(--deep);border-color:var(--deep);color:var(--white)}}
.sound{flex:none;display:flex;align-items:center;gap:8px;min-height:44px;padding:8px 16px 8px 12px;font-size:15px;white-space:nowrap}
.sound svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sound .off{opacity:0}.sound[aria-pressed=false] .wave{opacity:0}.sound[aria-pressed=false] .off{opacity:1}
.board{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:14px;background:var(--mist)}
.board.night{border-color:var(--ink);background:var(--ink);color:var(--white)}
canvas{display:block;width:100%}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px}
.say{margin-top:16px;padding:14px 18px;border:1px solid #b9dcf8;border-left:4px solid var(--signal);border-radius:14px;background:var(--mist);min-height:78px}
.say strong{display:block;font-size:19px;line-height:1.35;letter-spacing:-.02em;font-weight:660}
.say.no{background:var(--blush);border-color:#b4401f}
.steps{display:flex;gap:6px;align-items:center;font-size:15px;font-weight:600;color:var(--slate)}
.steps i{width:26px;height:6px;border-radius:9px;background:var(--line);transition:background-color .3s}
.steps i.ok{background:var(--signal)}.steps i.now{background:var(--beam)}.steps i.miss{background:#b4401f}
.steps span{margin-left:6px}
input[type=range]{appearance:none;width:100%;height:44px;margin:0;background:none;cursor:pointer}
input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:9px;background:var(--signal)}
input[type=range]::-moz-range-track{height:6px;border-radius:9px;background:var(--signal)}
input[type=range]::-webkit-slider-thumb{appearance:none;width:26px;height:26px;margin-top:-10px;border:3px solid var(--white);border-radius:50%;background:var(--signal);box-shadow:0 0 0 1px var(--signal)}
input[type=range]::-moz-range-thumb{width:22px;height:22px;border:3px solid var(--white);border-radius:50%;background:var(--signal);box-shadow:0 0 0 1px var(--signal)}
label{display:block;font-size:15px;font-weight:600}label b{float:right;color:var(--signal);font-variant-numeric:tabular-nums}
.won{display:flex;gap:16px;align-items:center;margin-top:16px;padding:16px 18px;border-radius:14px;background:var(--signal);color:var(--white)}
.won svg{flex:none;width:52px;height:52px;overflow:visible}
.won strong{display:block;font-size:19px;letter-spacing:-.02em}
.won a{color:var(--white);text-underline-offset:.2em}
.won p{line-height:1.45}
.won .ring{fill:none;stroke:var(--beam);stroke-width:2;transform-origin:32px 32px;opacity:0}
.won .ring{animation:ring 1.3s .05s cubic-bezier(.2,.6,.3,1) 2}.won .ring+.ring{animation-delay:.28s}
.won .arc{stroke-dasharray:110;animation:draw .7s cubic-bezier(.3,0,.2,1) both}.won .arc+.arc{animation-delay:.16s}
.won .dot{transform-origin:32px 32.5px;animation:pop .5s .4s cubic-bezier(.2,1.8,.4,1) both}
@keyframes ring{0%{opacity:.9;transform:scale(.35)}100%{opacity:0;transform:scale(1.45)}}
@keyframes draw{from{stroke-dashoffset:110}}
@keyframes pop{from{transform:scale(0)}}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(max-width:560px){.head{gap:8px}.sound{width:46px;padding:0;justify-content:center;gap:0}.sound span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.row button{flex:1 1 auto}}
@media(prefers-reduced-motion:reduce){*,.won *{animation:none!important;transition:none!important}.won .ring{opacity:.5}}
@media print{:host{display:none}}`
const mark='<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="ring" cx="32" cy="32" r="34"/><circle class="ring" cx="32" cy="32" r="34"/><g fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"><path class="arc" d="M8.5 8v24.5a23.5 23.5 0 0 0 47 0V15"/><path class="arc" d="M20 20v12.5a12 12 0 0 0 24 0V25"/></g><circle class="dot" cx="32" cy="32.5" r="4.5" fill="#ffffff"/></svg>'
let base
export function shell(host,extra=''){
 const root=host.shadowRoot||host.attachShadow({mode:'open'})
 try{
  if(!base){base=new CSSStyleSheet();base.replaceSync(css)}
  const own=new CSSStyleSheet();own.replaceSync(extra)
  root.adoptedStyleSheets=[base,own]
 }catch{const s=document.createElement('style');s.textContent=css+extra;root.append(s)}
 return root
}
// The banner for a solved tool. It also fills in the crew pass on the Tools page.
export function solved(box,title,text,which=slug){
 const fresh=crew.add(which),n=crew.list().length,rank=crew.rank(n),up=fresh&&n&&crew.rank(n-1).name!==rank.name
 const el=document.createElement('div')
 el.className='won';el.setAttribute('role','status')
 el.innerHTML=mark+'<p><strong></strong><span></span> <a href="/tools/#crew-pass"></a></p>'
 el.querySelector('strong').textContent=up?title+' You’re now: '+rank.name:title
 el.querySelector('span').textContent=text
 el.querySelector('a').textContent='Crew pass: '+n+' of '+TOTAL
 box.replaceChildren(el);box.hidden=false
 sound.win()
}
export function game(host,{title,intro,html,style='',noise=true,kick='Hands-on tool'}){
 const root=shell(host,style)
 const box=document.createElement('div')
 box.innerHTML='<div class="head"><div><small class="kick">'+kick+'</small><h3>'+title+'</h3><p>'+intro+'</p></div>'+(noise?'<button type="button" class="sound" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 19V5L7.5 9.500z"/><path class="wave" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/><path class="off" d="M16 9.500l5 5M21 9.500l-5 5"/></svg><span>Sound off</span></button>':'')+'</div>'+html+'<div class="say" role="status"></div><div class="prize" hidden></div>'
 root.append(box)
 const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],out=$('.say'),prize=$('.prize')
 const b=$('.sound')
 if(b){
  b.onclick=()=>sound.set(!sound.on).then(()=>sound.click())
  sound.watch(v=>{b.setAttribute('aria-pressed',String(v));b.lastElementChild.textContent=v?'Sound on':'Sound off'})
 }
 return {root,$,$$,
  say(head,text='',bad=false){const s=document.createElement('strong');s.textContent=head;out.replaceChildren(s,text);out.classList.toggle('no',bad)},
  win(head,text){solved(prize,head,text)},
  unwin(){prize.hidden=true}
 }
}
// Dots for rounds. marks holds 'ok' or 'miss' for each finished round.
export const steps=(box,marks,total,label='')=>{
 box.className='steps'
 box.innerHTML=Array.from({length:total},(_,i)=>'<i class="'+(marks[i]||(i===marks.length?'now':''))+'"></i>').join('')+'<span></span>'
 box.lastElementChild.textContent=label||(marks.length<total?marks.length+' of '+total+' done':'All '+total+' done')
}
// Draw only while the tool is on screen.
export function loop(el,draw){
 let frame=0,seen=false,last=0
 const run=t=>{frame=0;const dt=Math.min(.1,(t-last)/1000||0);last=t;if(!seen||document.hidden)return;draw(t/1000,dt);frame=requestAnimationFrame(run)}
 const wake=()=>{if(seen&&!frame&&!document.hidden){last=performance.now();frame=requestAnimationFrame(run)}}
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;wake()}).observe(el)
 document.addEventListener('visibilitychange',wake)
}
// Sharp canvas at any width. Returns the context and its size in CSS pixels.
export function sheet(c,height){
 const w=c.clientWidth||600,h=typeof height==='function'?height(w):height,d=Math.min(2,devicePixelRatio||1)
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d);c.style.height=h+'px'}
 const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 return [g,w,h]
}
export const pick=a=>a[Math.floor(Math.random()*a.length)]
export const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export const db=v=>Math.pow(10,v/20)
