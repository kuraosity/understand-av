// Build the Booth: six jobs, one right order, and a booth that grows as you go.
import {game,steps,shuffle} from './play-kit.js'
const JOBS=[
 ['Power and internet cables','They run under everything else.','',''],
 ['Carpet','It covers the cables, and everything stands on it.','The cables aren’t down yet.','Someone would have to lift the carpet later.'],
 ['Back wall','Now there’s something to hang the screen on.','There’s no floor under it yet.','Walls stand on the carpet, so lay that first.'],
 ['Lights and screen','Do this while there’s space for a ladder.','There’s nothing to hang them on.','The wall comes first.'],
 ['Counter and products','They go in last, so nobody has to climb over them.','You’d be climbing over it with a ladder.','Finish the lights and the screen first.'],
 ['Label the empty cases','They go to storage, and come back when the show closes.','You’re still unpacking.','Look inside before the label goes on.']]
const PART=[
 '<path d="M120 268H420V230M300 268V244" fill="none" stroke="#ffbe50" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="404" y="214" width="32" height="22" rx="4" fill="#0f1b36"/><rect x="284" y="228" width="32" height="22" rx="4" fill="#0f1b36"/>',
 '<path d="M150 214H590L650 300H90Z" fill="#7ccaff"/><path d="M150 214H590L596 222H144Z" fill="#3f9dff"/>',
 '<rect x="160" y="54" width="420" height="166" rx="6" fill="#ffffff" stroke="#0b5ae8" stroke-width="8"/>',
 '<rect x="280" y="84" width="180" height="104" rx="8" fill="#0f1b36"/><rect x="289" y="93" width="162" height="86" rx="4" fill="#0b5ae8"/><path d="M356 114l36 22-36 22z" fill="#ffffff"/><path d="M212 58l-14 30h28zM528 58l-14 30h28z" fill="#ffbe50"/><circle cx="212" cy="56" r="9" fill="#0f1b36"/><circle cx="528" cy="56" r="9" fill="#0f1b36"/>',
 '<path d="M452 206h130v70H452z" fill="#0843b3"/><path d="M440 194h154v18H440z" fill="#0f1b36"/><rect x="472" y="168" width="24" height="26" rx="4" fill="#ff5a36"/><rect x="506" y="160" width="24" height="34" rx="4" fill="#2fb57c"/><rect x="540" y="172" width="24" height="22" rx="4" fill="#ffbe50"/>',
 '']
const BOX='<g class="box"><rect x="24" y="210" width="86" height="70" rx="7" fill="#4a5a75"/><path d="M24 232h86" stroke="#0f1b36" stroke-width="4"/><rect x="636" y="196" width="92" height="84" rx="7" fill="#4a5a75"/><path d="M636 220h92" stroke="#0f1b36" stroke-width="4"/></g>'
export function mount(host){
 const ui=game(host,{title:'Build the Booth',intro:'The truck just left. What goes in first?',
  style:`.board svg{display:block;width:100%}.jobs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.jobs button{min-height:62px;border-radius:16px;font-size:17px;border-bottom-width:4px}.jobs button.nope{border-color:#b4401f;background:var(--blush);color:#b4401f}.jobs button.yes:disabled{border-color:#2fb57c;background:var(--white);color:var(--ink)}@media(max-width:600px){.jobs{grid-template-columns:1fr 1fr;gap:8px}.jobs button{font-size:16px;padding:10px 12px}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 740 310" role="img"></svg></div><div class="jobs" role="group" aria-label="What goes in next"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui;let at,marks,slip
 const draw=()=>{$('.board svg').innerHTML='<rect width="740" height="310" fill="#c2e0ff"/><rect y="200" width="740" height="110" fill="#dae5f3"/>'+(at>1?PART[1]+PART.slice(2,at).join(''):PART.slice(0,at).join(''))+(at<6?BOX:'');$('.board svg').setAttribute('aria-label',at?'The booth so far: '+JOBS.slice(0,at).map(j=>j[0].toLowerCase()).join(', '):'An empty booth space with two cases');steps($('.steps'),marks,6)}
 const begin=()=>{at=0;marks=[];slip=false;ui.unwin();$('.next').hidden=true;$('.jobs').replaceChildren(...shuffle(JOBS.map((_,i)=>i)).map(i=>{const b=document.createElement('button');b.type='button';b.textContent=JOBS[i][0];b.onclick=()=>pick(b,i);return b}));draw();say('What goes in first?','Think about what ends up at the bottom.')}
 const pick=(b,i)=>{
  $$('.jobs button').forEach(x=>x.classList.remove('nope'))
  if(i!==at){slip=true;b.classList.add('nope');return say(JOBS[i][2],JOBS[i][3],true)}
  marks.push(slip?'miss':'ok');slip=false;at++;b.disabled=true;b.className='yes';draw();say(JOBS[i][0]+': done.',JOBS[i][1])
  if(at===6){ui.win('The booth is ready.','Now walk the aisle, and see it the way a guest will.');$('.next').hidden=false;$('.next').focus({preventScroll:true})}else $$('.jobs button').find(x=>!x.disabled).focus({preventScroll:true})
 }
 $('.next').onclick=()=>{begin();$('.jobs button').focus({preventScroll:true})}
 begin()
}
