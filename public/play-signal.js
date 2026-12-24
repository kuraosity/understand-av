// Find the Dead Link: listen at points along the chain until the break has nowhere to hide.
import {game,sound,steps,pick} from './play-kit.js'
const CHAIN=['Host mic','Stage box','Long cable','Mixer','Processor','Amplifier','Speaker']
const WHY=['The microphone battery died.','A loose plug on the stage box.','Someone rolled a cart over the cable.','The channel was muted at the mixer.','The processor was on the wrong preset.','The amplifier was switched off.','The speaker cable came loose.']
export function mount(host){
 const ui=game(host,{title:'Find the Dead Link',
  intro:'The host is talking and the room hears nothing. One thing in the chain is broken. Listen at any point, and find it in three checks or fewer.',
  style:`.chain{display:grid;grid-template-columns:repeat(7,1fr);gap:14px;padding:24px 14px}.chain button{position:relative;min-width:0;min-height:92px;padding:8px 2px;border-radius:12px;border-color:var(--line);font-size:14px;color:var(--ink);line-height:1.25}
.chain button::before{content:"";position:absolute;left:-15px;top:50%;width:14px;height:3px;margin-top:-1.5px;background:var(--line)}.chain button:first-child::before{display:none}.chain button b{display:block;margin-top:6px;font-size:14px;color:var(--slate);font-weight:600}
.chain .live{border-color:var(--signal);background:var(--white)}.chain .live b{color:var(--signal)}.chain .live::before{background:linear-gradient(90deg,var(--signal) 50%,var(--beam) 50%) 0 0/11px 3px;animation:flow .5s linear infinite}.chain .dead{border-color:#b4401f;background:var(--blush)}.chain .dead b{color:#b4401f}.chain .found{background:#b4401f;color:var(--white);opacity:1}.chain .found b{color:var(--white)}.chain .out{opacity:.55}
@keyframes flow{to{background-position:11px 0}}
@media(max-width:760px){.chain{grid-template-columns:1fr;gap:12px;padding:14px}.chain button{display:flex;justify-content:space-between;align-items:center;min-height:50px;padding:6px 16px;font-size:16px}.chain button b{margin:0}.chain button::before{left:28px;top:-13px;width:3px;height:12px;margin:0}.chain .live::before{background:var(--signal)}}`,
  html:'<div class="board"><div class="chain" role="group" aria-label="Signal chain from microphone to speaker">'+CHAIN.map(c=>'<button type="button">'+c+'<b></b></button>').join('')+'</div></div><div class="row"><div class="steps"></div><button type="button" class="main next" hidden>Next fault</button></div>'})
 const {$,$$,say}=ui,nodes=$$('.chain button')
 let bad,good,dead,checks,marks=[],last=-1,over
 const paint=()=>{
  nodes.forEach((n,i)=>{
   n.className=over&&i===bad?'found':i<=good?'live':i>=dead?'dead':''
   if(over&&i>bad)n.className='out'
   n.lastElementChild.textContent=over&&i===bad?'Broken':i<=good?'Sound':i>=dead?'Silent':'Listen';n.disabled=over||i<=good||i>=dead
  })
  steps($('.steps'),marks,3)
 }
 const begin=()=>{
  do bad=pick([0,1,2,3,4,5,6]);while(bad===last);last=bad
  good=-1;dead=7;checks=0;over=false;$('.next').hidden=true;ui.unwin();paint()
  say('The room is silent','Choose a point to listen. Where would one check tell you the most?')
 }
 nodes.forEach((n,i)=>n.onclick=()=>{
  checks++
  const works=i<bad,left=()=>dead-good-1
  if(works){good=i;sound.good()}else{dead=i;sound.bad()}
  if(left()===0){
   // Everything before works and this point is silent, so the fault is right here.
   over=true;const ok=checks<=3;marks.push(ok?'ok':'miss')
   say('Found it: '+CHAIN[bad].toLowerCase(),WHY[bad]+' You used '+checks+(checks===1?' check.':' checks.')+(ok?'':' Try starting in the middle. Each check then rules out half the chain.'))
   paint();$('.next').hidden=false
   if(marks.length===3){$('.next').textContent='Hunt again';const n=marks.filter(m=>m==='ok').length;if(n>=2)ui.win('Fault hunter.',n+' of 3 found in three checks or fewer. Halving the chain works on any system.')}
   else $('.next').textContent='Next fault'
   $('.next').focus({preventScroll:true});return
  }
  paint()
  const open=nodes.findIndex((b,k)=>k>good&&k<dead)
  say(works?'Sound here':'Silent here',(works?'Everything up to the '+CHAIN[i].toLowerCase()+' works. ':'The break is here or earlier. ')+left()+(left()===1?' place':' places')+' left to check.',!works)
  nodes[Math.min(dead-1,Math.max(open,Math.floor((good+dead)/2)))].focus({preventScroll:true})
 })
 $('.next').onclick=()=>{if(marks.length===3)marks=[];begin();nodes[0].focus({preventScroll:true})}
 begin()
}
