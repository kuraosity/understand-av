// Send It Home: the room sounds great, but the people watching at home miss something. Flip the right switch. Used by the stream sound guide and the Stream an Event path.
import {game,steps} from './play-kit.js'
import {avatar} from './avatars.js'
const i=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+k+'</svg>'
const SOURCES={
 mic:['Host’s mic',i('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>')],
 film:['Laptop sound',i('<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19.500h20M10.500 8.500v4l3.500-2z"/>'.replace(/\.500/g,'.5'))],
 crowd:['Audience mic',i('<circle cx="8" cy="9" r="3"/><circle cx="16.500" cy="10" r="2.500"/><path d="M2.500 19c0-3.500 2.500-5.500 5.500-5.500s5.500 2 5.500 5.500M16 14.500c3 0 5.500 1.500 5.500 4.500"/>'.replace(/\.500/g,'.5'))],
 drums:['Drum mic',i('<ellipse cx="12" cy="10" rx="8" ry="3.500"/><path d="M4 10v6c0 2 3.500 3.500 8 3.500s8-1.500 8-3.500v-6M9 7L4 2.500M15 7l5-4.500"/>'.replace(/\.500/g,'.5'))],
 crew:['Crew headset',i('<path d="M4 15v-3a8 8 0 0 1 16 0v3M20 18c0 2-3 3-6 3"/><rect x="2.500" y="13" width="4" height="6" rx="1.500"/><rect x="17.500" y="13" width="4" height="6" rx="1.500"/>'.replace(/\.500/g,'.5'))]
}
// What’s on at the start, the switches to flip, what the viewer says, and why it works.
const ROUNDS=[
 {on:['mic'],fix:['film'],ask:'A film is playing. The whole room is laughing.',home:'Is this a silent film?',ok:'Oh, it’s funny!',yes:'The laptop has its own path',why:'Send it to the stream as well as the room.'},
 {on:['mic','film'],fix:['crowd'],ask:'Every joke gets a big laugh in the room.',home:'Tough crowd. Nobody laughed.',ok:'Now it feels like a show.',yes:'Now they can hear the room',why:'One mic facing the audience does it. Keep it low.'},
 {on:['mic','crowd'],fix:['drums'],ask:'The band is on. The drums fill the room by themselves.',home:'Did they forget the drummer?',ok:'There’s the beat!',yes:'Loud in the room isn’t loud at home',why:'Home only hears what has a mic.'},
 {on:['mic','film','crew'],fix:['crew'],ask:'The host is talking. The crew is chatting on headset.',home:'Who ordered the pizza?',ok:'Ah, just the host.',yes:'Keep crew talk off the stream',why:'Listen on headphones, and you’ll catch it first.'},
 {on:['mic','crowd','film'],fix:['mic','crowd'],ask:'It’s the break. People are chatting on stage.',home:'I can hear private stuff...',ok:'Nice music. I’ll wait.',yes:'Mute every mic at the break',why:'Leave music playing, so viewers know it still works.'}
]
const OFF={mic:'They still need to hear the host.',film:'That isn’t the problem this time.',crowd:'The crowd isn’t the problem.',drums:'There’s no drummer in this one.',crew:'Never send the crew’s talk to viewers.'}
export function mount(host){
 const ui=game(host,{title:'Send It Home',intro:'It sounds great in the room. Fix what your viewer hears at home.',
  style:`.board{display:grid;grid-template-columns:1fr 1fr;gap:18px 26px;align-items:center;padding:20px}.src{display:grid;gap:9px}.src button{display:flex;gap:12px;align-items:center;min-height:54px;padding:8px 14px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;background:var(--white);color:var(--ink);text-align:left}.src svg{flex:none;width:26px;height:26px;color:var(--signal)}.src i{position:relative;flex:none;width:46px;height:26px;margin-left:auto;border-radius:20px;background:#7488a6;transition:background-color .2s}.src i::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--white);transition:translate .2s}.src [aria-pressed=true]{background:var(--white);color:var(--ink);border-color:var(--signal)}.src [aria-pressed=true] i{background:var(--signal)}.src [aria-pressed=true] i::after{translate:20px}@media(hover:hover){.src button[aria-pressed=true]:enabled:hover{background:var(--white);color:var(--ink)}}
.src button:disabled{background:var(--white);color:var(--ink)}.no{animation:shake .3s}@keyframes shake{25%{translate:-5px}75%{translate:5px}}
.home{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center}.home b{position:relative;display:grid;place-items:center;min-height:70px;width:100%;max-width:300px;padding:12px 16px;border-radius:18px;background:var(--ink);color:var(--white);font-size:19px;line-height:1.3;letter-spacing:-.02em;font-weight:650;text-wrap:balance}.home b::after{content:"";position:absolute;left:50%;bottom:-10px;width:22px;height:22px;translate:-50%;rotate:45deg;border-radius:4px;background:inherit}.home.ok b{background:var(--signal);animation:pop .35s cubic-bezier(.2,1.8,.4,1)}@keyframes pop{from{scale:.86}}.home .avatar{position:relative;z-index:1;width:min(150px,60%);margin-top:16px}.home.ok .avatar{animation:hop .5s}@keyframes hop{40%{translate:0 -12px}}.home small{margin-top:4px;color:var(--slate);font-size:15px;font-weight:600}
@media(max-width:600px){.board{grid-template-columns:1fr;gap:14px;padding:14px}.home{order:-1;flex-direction:row;gap:16px;text-align:left}.home small{display:none}.home .avatar{width:84px;margin:0;order:-1}.home b{min-height:62px;font-size:18px;place-items:center start}.home b::after{left:-7px;bottom:auto;top:50%;translate:0 -50%}.src{grid-template-columns:1fr 1fr}.src button{gap:7px;padding:7px 8px;font-size:15px}.src svg{display:none}.src i{scale:.8;transform-origin:right;margin-right:-4px}}`,
  html:'<div class="steps"></div><div class="board"><div class="src" role="group" aria-label="What goes to the stream">'+Object.entries(SOURCES).map(([k,[n,s]])=>'<button type="button" data-k="'+k+'" aria-pressed="false">'+s+'<span>'+n+'</span><i></i></button>').join('')+'</div><div class="home"><b></b>'+avatar('sloth','sky')+'<small>Watching at home</small></div></div><button type="button" class="main next" hidden>Next</button>'})
 const {$,$$,say}=ui;let n=0,left=[]
 const talk=(t,ok)=>{$('.home b').textContent=t;$('.home').classList.toggle('ok',ok)}
 const start=()=>{const q=ROUNDS[n];left=[...q.fix];$$('.src button').forEach(b=>{b.disabled=false;b.setAttribute('aria-pressed',String(q.on.includes(b.dataset.k)))});talk(q.home,false);steps($('.steps'),Array(n).fill('ok'),ROUNDS.length);$('.next').hidden=true;ui.unwin();say(q.ask,q.fix.length>1?'Flip two switches.':'Flip one switch.')}
 $$('.src button').forEach(b=>{b.onclick=()=>{
  const q=ROUNDS[n],k=b.dataset.k
  if(!left.includes(k)){if(q.fix.includes(k))return;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');return say('Not that one',OFF[k],true)}
  left=left.filter(x=>x!==k);b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))
  if(left.length)return say('Good. One more','Is anyone else still listening in?')
  $$('.src button').forEach(b=>{b.disabled=true});talk(q.ok,true);say(q.yes,q.why);n++;steps($('.steps'),Array(n).fill('ok'),ROUNDS.length);const go=$('.next');go.hidden=false;go.textContent=n<ROUNDS.length?'Next':'Play again'
  if(n===ROUNDS.length)ui.win('They heard the whole show.','The stream needs its own mix. Somebody has to listen to it.')
  go.focus({preventScroll:true})
 }})
 $('.next').onclick=()=>{if(n===ROUNDS.length)n=0;start();$('.src button').focus({preventScroll:true})}
 start()
}
