// Shared parts for the hands-on tools: layout, progress, and the moment you solve one.
import {arcs,dot,weight,white} from './logo.js'
export const calm=matchMedia('(prefers-reduced-motion:reduce)')
export const TOTAL=52
const KEY='uav.crew.v1'
// How many finished things each rank takes. Every solved tool, finished guide, topic quiz, and step on a learning path counts once. A game played as a step counts as the step. Badge levels and the two arcade games don't count: a level is its own reward, and the arcade games are for breaks.
export const RANKS=[[0,'First Day'],[4,'Stagehand'],[10,'Technician'],[18,'Operator'],[27,'Show Caller'],[38,'Crew Chief'],[60,'Technical Director']]
// Solved tools stay on this device. Nothing is written until a visitor solves one.
export const crew={
 list(){try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)?[...new Set(v.filter(x=>/^[a-z0-9-]{1,60}$/.test(x)))].slice(0,TOTAL):[]}catch{return []}},
 add(slug){const v=this.list();if(v.includes(slug))return false;v.push(slug);try{localStorage.setItem(KEY,JSON.stringify(v))}catch{}dispatchEvent(new Event('uav-progress'));dispatchEvent(new CustomEvent('uav-done',{detail:'tool/'+slug}));return true},
 clear(){try{localStorage.removeItem(KEY)}catch{}dispatchEvent(new Event('uav-progress'))}
}
const saved=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
export function career(){
 const v=saved('uav.learn.v1'),steps=Array.isArray(v)?[...new Set(v)].filter(x=>!/\/(clean|gold)$/.test(x)):[],n=steps.length+crew.list().filter(s=>!steps.some(x=>String(x).endsWith('/'+s))).length+Object.values(saved('uav.guides.v1')).filter(x=>x?.d>0).length+['fundamentals','audio','video','lighting','production','event-planning'].filter(t=>Number.isInteger(saved('uav.quiz.v1')[t])).length
 const at=RANKS.findLastIndex(r=>n>=r[0]),next=RANKS[at+1]
 return {n,at,name:RANKS[at][1],next:next&&next[1],into:n-RANKS[at][0],need:next?next[0]-RANKS[at][0]:0,left:next?next[0]-n:0}
}
export let slug=location.pathname.split('/')[2]||''
// A learning path opens one tool at a time on its own page. A tool made only for a path doesn't count on the crew pass.
let guest=null
export const playAs=(name,counts)=>{slug=name;guest={counts}}

const css=`
:host{display:block;color:var(--ink);font:16px/1.5 Inter,Arial,sans-serif;letter-spacing:-.005em}
*{box-sizing:border-box}[hidden]{display:none!important}
h3,p{margin:0}
.kick{display:block;font-size:14px;color:var(--slate)}
.head{margin-bottom:16px}
.head h3{margin:4px 0 6px;font-size:clamp(23px,3.2vw,29px);line-height:1.18;letter-spacing:-.035em;font-weight:680;text-wrap:balance}
:host([data-path]) .head :is(.kick,h3){display:none}:host([data-path]) .head p{font-size:18px}
.head p{max-width:60ch;color:var(--slate);text-wrap:pretty}
button{font:600 16px/1.2 Inter,Arial,sans-serif;letter-spacing:-.01em;min-height:46px;padding:11px 20px;border:1px solid var(--signal);border-radius:100px;background:var(--white);color:var(--signal);cursor:pointer;touch-action:manipulation;transition:background-color .16s,border-color .16s,color .16s,scale .1s}
button.main{box-shadow:0 4px 0 var(--deep)}button.main:active:enabled{translate:0 3px;box-shadow:0 1px 0 var(--deep)}button:active:enabled{scale:.98}
button.main:disabled{box-shadow:none}
button:focus-visible,input:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--signal);outline-offset:3px}
button.main,button[aria-pressed=true]{background:var(--signal);color:var(--white)}
button:disabled{border-color:var(--line);background:var(--mist);color:var(--slate);cursor:default}
@media(hover:hover){button:enabled:hover{background:var(--mist);border-color:var(--mid)}button.main:enabled:hover,button[aria-pressed=true]:enabled:hover{background:var(--deep);border-color:var(--deep);color:var(--white)}}
.board{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:14px;background:var(--mist)}
.board.night{border-color:var(--ink);background:var(--ink);color:var(--white)}
canvas{display:block;width:100%}
.row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px}.row:not(:has(>:not([hidden]))){display:none}
.say{display:flex;gap:12px 20px;align-items:center;justify-content:space-between;margin-top:16px;padding:14px 18px;border:2px solid #c2e0ff;border-radius:16px;background:var(--mist);min-height:92px}.say .next{flex:none;min-width:132px;min-height:52px;font-size:17px;margin-bottom:4px}
.say strong{display:block;font-size:19px;line-height:1.35;letter-spacing:-.02em;font-weight:660}
.say.no{background:var(--blush);border-color:#b4401f}
.steps{display:flex;gap:6px;align-items:center;margin:0 0 14px;font-size:15px;font-weight:600;color:var(--slate)}
.steps i{flex:1;height:10px;border-radius:9px;background:var(--line);transition:background-color .3s}
.steps i.ok{background:var(--signal)}.steps i.now{background:var(--beam)}.steps i.miss{background:#b4401f}
.steps span{margin-left:8px;min-width:84px;text-align:right;white-space:nowrap}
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
@media(max-width:560px){.row button{flex:1 1 auto}.say{display:block}.say .next{width:100%;margin-top:14px}}
@media(prefers-reduced-motion:reduce){*,.won *{animation:none!important;transition:none!important}.won .ring{opacity:.5}}
@media print{:host{display:none}}`
const mark='<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="ring" cx="32" cy="32" r="34"/><circle class="ring" cx="32" cy="32" r="34"/><g fill="none" stroke="'+white+'" stroke-width="'+weight+'" stroke-linecap="round">'+arcs.map(d=>'<path class="arc" d="'+d+'"/>').join('')+'</g><circle class="dot" cx="'+dot[0]+'" cy="'+dot[1]+'" r="'+dot[2]+'" fill="'+white+'"/></svg>'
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
// The blue banner. Learning paths use it too.
export function banner(box,title,text,href,label){
 const el=document.createElement('div')
 el.className='won';el.setAttribute('role','status')
 el.innerHTML=mark+'<p><strong></strong><span></span></p>'
 el.querySelector('strong').textContent=title
 el.querySelector('span').textContent=text
 if(href){const a=document.createElement('a');a.href=href;a.textContent=label;el.querySelector('p').append(' ',a)}
 box.replaceChildren(el);box.hidden=false
}
// The banner for a solved tool. It also fills in the crew pass on the Tools page. Readers who came from a learning path get a way back to it.
export function solved(box,title,text,which=slug){
 if(guest){if(guest.counts)crew.add(which);banner(box,title,text);return void dispatchEvent(new CustomEvent('uav-solved',{detail:which}))}
 const was=career().at;crew.add(which)
 const rank=career(),up=rank.at>was
 const back=document.referrer.startsWith(location.origin+'/learn/')&&document.querySelector('.on-path')
 banner(box,up?title+' You’re now: '+rank.name:title,text,back?back.getAttribute('href'):'/profile/#rank',back?'Back to your path':rank.next?rank.left+' more to '+rank.next:'See your rank')
}
export function game(host,{title,intro,html,style='',kick='Hands-on tool'}){
 const root=shell(host,style)
 const box=document.createElement('div')
 box.innerHTML='<div class="head"><small class="kick">'+kick+'</small><h3>'+title+'</h3><p>'+intro+'</p></div>'+html+'<div class="say"><div class="txt" role="status"></div></div><div class="prize" hidden></div>'
 root.append(box)
 const $=s=>root.querySelector(s),$$=s=>[...root.querySelectorAll(s)],out=$('.say'),text=$('.txt'),prize=$('.prize')
 // Progress always sits at the top, and Next always sits beside the answer.
 const steps=$('.steps'),next=$('.next')
 if(steps)$('.head').after(steps)
 if(next)out.append(next)
 return {root,$,$$,
  say(head,more='',bad=false){const s=document.createElement('strong');s.textContent=head;text.replaceChildren(s,more);out.classList.toggle('no',bad)},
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
