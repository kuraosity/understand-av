// Hide the Notes: choose what each screen shows until the right people see the right thing. Used by the learning paths.
import {game,steps} from './play-kit.js'
const I='#0f1b36',S='#0b5ae8',B='#7ccaff',P='#c2e0ff',W='#ffffff',G='#7488a6',O='#ffbe50'
const NAMES={slides:'the slides',notes:'private notes',timer:'a timer'}
const word=(x,y,t,s,c)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="'+s+'" font-weight="700" fill="'+c+'">'+t+'</text>'
const SHOW={
 slides:'<rect width="320" height="180" fill="'+S+'"/>'+word(160,80,'Big News',40,W)+'<rect x="90" y="104" width="140" height="14" rx="7" fill="'+B+'"/>',
 notes:'<rect width="320" height="180" fill="#fff1dc"/>'+word(160,52,'My notes',32,I)+word(160,98,'Thank the team.',24,I)+word(160,132,'Don’t mention the cake!',24,'#b4401f'),
 timer:'<rect width="320" height="180" fill="#02040b"/>'+word(160,118,'4:32',84,O)}
// Where each screen is, drawn around its picture
const FRAME={
 room:'<path d="M20 214h280" stroke="'+G+'" stroke-width="5" stroke-linecap="round"/>'+[50,94,138,182,226,270].map(x=>'<circle cx="'+x+'" cy="226" r="13" fill="'+I+'"/><path d="M'+(x-22)+' 262c0-18 9-26 22-26s22 8 22 26z" fill="'+I+'"/>').join(''),
 stage:'<path d="M110 196h100l26 26H84z" fill="'+I+'"/><path d="M10 250h300" stroke="'+G+'" stroke-width="6" stroke-linecap="round"/><path d="M84 222h152v10H84z" fill="'+G+'"/>',
 record:'<circle cx="124" cy="230" r="13" fill="#ff5a50"/>'+word(192,241,'REC',32,I)}
const pic=(at,what)=>'<svg viewBox="0 0 320 264" aria-hidden="true"><rect x="0" y="0" width="320" height="196" rx="10" fill="'+I+'"/><svg x="10" y="9" width="300" height="177" viewBox="0 0 320 180" preserveAspectRatio="none">'+SHOW[what]+'</svg>'+FRAME[at]+'</svg>'
const LABEL={room:'Big screen',stage:'Speaker’s screen',record:'Recording'}
// Each round: the moment, what's needed, what a screen can show, how it starts, how it should end, and why.
const ROUNDS=[
 ['Oh no. The crowd can read the notes','Tap a screen to change it. The speaker needs those notes.',['slides','notes'],{room:'notes',stage:'slides'},{room:'slides',stage:'notes'},'The crowd sees slides. The speaker sees notes.'],
 ['The laptop came unplugged. Now it’s back','Check every screen, even the one nobody looks at.',['slides','notes'],{room:'notes',stage:'slides',record:'notes'},{room:'slides',stage:'notes',record:'slides'},'The recording gets watched later, so it matters too.'],
 ['Next is a panel. They only need the time left','Put the timer where only the panel can see it.',['slides','notes','timer'],{room:'timer',stage:'notes',record:'slides'},{room:'slides',stage:'timer',record:'slides'},'They’ll finish on time, and nobody else knows.']]
export function mount(host){
 const ui=game(host,{title:'Hide the Notes',intro:'One laptop, a few screens. Make sure each one shows the right thing.',
  style:`.screens{display:flex;justify-content:center;gap:16px}.screens button{flex:1;min-width:0;max-width:300px;padding:12px 12px 14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:18px;background:var(--white);color:var(--ink);font-size:18px;line-height:1.3}.screens svg{display:block;width:100%;height:auto;margin:0 0 8px}.screens button.nope{border-color:#b4401f}.screens button.yes{border-color:var(--signal);opacity:1;background:var(--mist);color:var(--ink)}@media(max-width:560px){.screens{gap:8px}.screens button{padding:7px 6px 10px;font-size:15px;border-radius:14px}}`,
  html:'<div class="steps"></div><div class="screens"></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui,next=$('.next');let at=0
 const open=()=>{
  const [name,goal,can,start,end,why]=ROUNDS[at],now={...start};say(name,goal);next.hidden=true;steps($('.steps'),Array(at).fill('ok'),3)
  const draw=()=>$$('.screens button').forEach(b=>{const k=b.dataset.at;b.innerHTML=pic(k,now[k])+'<span></span>';b.lastChild.textContent=LABEL[k];b.setAttribute('aria-label',LABEL[k]+', showing '+NAMES[now[k]])})
  $('.screens').replaceChildren(...Object.keys(start).map(k=>{const b=document.createElement('button');b.type='button';b.dataset.at=k;b.onclick=()=>{
   now[k]=can[(can.indexOf(now[k])+1)%can.length];draw()
   const left=Object.keys(end).filter(x=>now[x]!==end[x])
   if(left.length){const open=['room','record'].find(x=>now[x]&&now[x]!=='slides');return say(open?(open==='room'?'The crowd can see '+NAMES[now.room]:'The recording has '+NAMES[now.record]):'Almost',open?'That one should show the slides.':can.includes('timer')?'What does the panel need?':'What does the speaker need?')}
   $$('.screens button').forEach(x=>{x.disabled=true;x.className='yes'});at++;steps($('.steps'),Array(at).fill('ok'),3);say('Everyone sees the right thing',why)
   next.hidden=false;next.textContent=at<3?'Next':'Play again';if(at===3)ui.win('Your secret is safe.','Check every screen again whenever something gets unplugged.');else next.focus({preventScroll:true})
  };return b}));draw()
 }
 next.onclick=()=>{if(at===3){at=0;ui.unwin()}open();$('.screens button').focus({preventScroll:true})}
 open()
}
