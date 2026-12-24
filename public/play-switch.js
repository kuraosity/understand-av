// Cut a Live Show: three short rounds. Tap a picture, get the next one ready, then cut or fade.
import {game,steps,calm} from './play-kit.js'
const SRC={wide:['Whole stage','the whole stage'],close:['Close-up','the close-up'],slides:['Slides','the slides'],film:['Film','the film']}
const src=k=>'/shot-'+k+'.webp'
// Each step: what the host says, the hint, the right picture, and what to say after.
const ROUNDS=[
 {name:'Tap a picture',start:'soon',steps:[
  ['Please welcome our speaker!','Show the whole stage.','wide','There’s our speaker.'],
  ['Look at that face!','Get closer.','close','Hello, face.'],
  ['This chart says it all.','Show the slides.','slides','Now everyone can read it.'],
  ['Roll the film!','Play the film.','film','Great film.']]},
 {name:'Get the next one ready',start:'film',steps:[
  ['Thank you! Back to the stage.','Tap a picture to get it ready. Then press Cut.','wide','You checked it first. That’s the habit.'],
  ['Let’s see that chart again.','Get it ready, then check it.','slides','You waited, and nobody saw the pop-up.'],
  ['And that face, one more time!','Get it ready, then cut.','close','Clean.']]},
 {name:'Cut or fade?',start:'close',steps:[
  ['And now, sit back for a film.','The mood is changing. Cut or fade?','film','Smooth. A fade suits a change of mood.','fade'],
  ['As I was saying . . .','The speaker is already talking. Cut or fade?','close','Quick and clean. Cut when someone is talking.','cut'],
  ['Good night, everybody!','That’s the end of the show. Cut or fade?','night','A lovely ending.','fade']]}]
const TOTAL=ROUNDS.reduce((n,r)=>n+r.steps.length,0)
export function mount(host){
 const ui=game(host,{title:'Run the Big Screen',intro:'The host talks. You choose what the crowd sees.',
  style:`.views{display:grid;grid-template-columns:1fr;gap:12px;align-items:end}.views.two{grid-template-columns:1fr 1.75fr}
.view{position:relative;margin:0;border:4px solid var(--ink);border-radius:14px;overflow:hidden;background:var(--ink);aspect-ratio:16/9}
.view img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.view.next-up{border-color:var(--mid)}
.view .top{opacity:0}.view.fading .top{opacity:1;transition:opacity 1s linear}
.tag{position:absolute;left:10px;top:10px;padding:5px 11px;border-radius:8px;background:#b4401f;color:var(--white);font-size:14px;font-weight:650;line-height:1.2}.next-up .tag{background:var(--signal)}
.empty{position:absolute;inset:0;display:grid;place-items:center;padding:12px;color:var(--white);font-weight:600;text-align:center}
.host{display:flex;gap:14px;align-items:center;margin:14px 0}.host img{flex:none;width:58px;height:62px}.host p{position:relative;flex:1;padding:12px 18px;border-radius:16px;background:var(--mist);border:2px solid #b9dcf8;min-height:76px;display:flex;flex-direction:column;justify-content:center}
.host strong{font-size:20px;line-height:1.3;letter-spacing:-.02em;font-weight:680}.host span{color:var(--slate)}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.tiles button{position:relative;padding:0 0 9px;border:3px solid var(--line);border-radius:14px;overflow:hidden;background:var(--white);color:var(--ink);font-size:15px;box-shadow:0 4px 0 var(--line)}
.tiles img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;margin-bottom:9px}
.tiles button.live{border-color:#b4401f;box-shadow:0 4px 0 #b4401f}.tiles button.ready{border-color:var(--signal);box-shadow:0 4px 0 var(--signal)}
.tiles button:active:enabled{translate:0 3px;box-shadow:0 1px 0 var(--line);scale:none}
@media(hover:hover){.tiles button:enabled:hover{background:var(--mist);border-color:var(--mid);color:var(--ink)}}
.go{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}.go:has([hidden]){grid-template-columns:1fr}.go button{min-height:56px;font-size:18px}
@media(max-width:560px){.tiles{grid-template-columns:1fr 1fr}.host img{width:46px;height:50px}.host{gap:9px}.view{border-width:3px}.tag{left:0;top:0;padding:3px 8px;border-radius:0 0 8px 0;font-size:13px}.views.two{grid-template-columns:1fr 1.35fr;gap:8px}}`,
  html:'<div class="steps"></div><div class="views"><div class="view next-up" hidden><div class="empty">Tap a picture</div><img class="base" alt="" hidden><span class="tag">Next</span></div><div class="view on"><img class="base" alt=""><img class="top" alt="" hidden><span class="tag">Live</span></div></div><div class="host"><img src="/cast-host.svg" alt="" width="58" height="62"><p aria-live="polite"><strong></strong><span></span></p></div><div class="tiles" role="group" aria-label="Pictures">'+Object.entries(SRC).map(([k,[n]])=>'<button type="button" data-k="'+k+'"><img src="'+src(k)+'" alt="" width="480" height="270">'+n+'</button>').join('')+'</div><div class="go" hidden><button type="button" class="main cut">Cut</button><button type="button" class="main fade">Fade</button></div><button type="button" class="main next" hidden></button>'})
 const {$,$$,say}=ui,views=$('.views'),on=$('.on'),ahead=$('.next-up'),keys=$$('.tiles button'),go=$('.go'),cut=$('.cut'),fade=$('.fade'),next=$('.next')
 let round=0,step=0,marks=[],live='soon',ready=null,slip=false,busy=false,pop=0,clock=0
 const now=()=>ROUNDS[round].steps[step]
 const label=k=>k==='soon'?'a “Starting Soon” slide':k==='night'?'a “Good Night” slide':SRC[k][1]
 const show=(k,soft)=>{
  const base=on.querySelector('.base'),top=on.querySelector('.top')
  live=k
  if(soft&&!calm.matches){top.hidden=false;top.src=src(k);on.classList.remove('fading');void on.offsetWidth;on.classList.add('fading');setTimeout(()=>{base.src=src(live);on.classList.remove('fading');top.hidden=true},1050)}
  else base.src=src(k)
  on.querySelector('.base').alt='The big screen shows '+label(k)
 }
 const line=()=>{
  const two=round>0&&!(round===2&&!next.hidden);views.classList.toggle('two',two);ahead.hidden=!two
  const img=ahead.querySelector('.base'),shot=ready&&(pop?'popup':ready)
  img.hidden=!shot;ahead.querySelector('.empty').hidden=!!shot
  if(shot){img.src=src(shot);img.alt='Next up: '+label(ready)+(pop?', with a pop-up over it':'')}
  $('.tiles').hidden=round===2
  keys.forEach(b=>{const k=b.dataset.k;b.classList.toggle('live',k===live);b.classList.toggle('ready',two&&k===ready);if(round)b.setAttribute('aria-pressed',String(k===ready));else b.removeAttribute('aria-pressed')})
  go.hidden=!round||!next.hidden;fade.hidden=round!==2;cut.disabled=!ready
  steps($('.steps'),marks,TOTAL)
 }
 const ask=()=>{
  busy=false;slip=false;ready=round===2?now()[2]:null
  $('.host strong').textContent='“'+now()[0]+'”';$('.host span').textContent=now()[1];line()
 }
 const open=n=>{
  round=n;step=0;next.hidden=true;ui.unwin();clearTimeout(pop);pop=0
  if(!n)marks=[]
  show(ROUNDS[n].start);ask()
  const [a,b]=[['Tap the picture the host is talking about','It goes straight to the big screen.'],['Now you can look before the crowd does','A tap puts the picture in Next. Only you can see it there. Press Cut to send it live.'],['Two ways to change the picture','A cut is instant. A fade melts slowly from one picture to the other.']][n]
  say(a,b)
 }
 const good=soft=>{
  const s=now();busy=true;show(s[2],soft);marks.push(slip?'miss':'ok');ready=null
  const last=step===ROUNDS[round].steps.length-1
  if(!last){say(s[3],'');line();step++;clock=setTimeout(ask,soft?1500:1100);return}
  if(round===0)say('That’s round one',s[3]+' Next, look at a picture before the crowd sees it.')
  if(round===1)say('That’s how the pros do it',s[3]+' On a switcher, Next is called preview and Live is called program.')
  if(round===2){say('That’s the show',s[3]+' On a switcher, the fade button is often marked Auto.');ui.win('You ran the big screen.','Look first, then change it. That’s the whole job.')}
  next.textContent=['Start round two','Start round three','Run it again'][round];next.hidden=false;line()
 }
 const wrong=(a,b)=>{slip=true;say(a,b,true)}
 keys.forEach(b=>b.onclick=()=>{
  if(busy)return
  const k=b.dataset.k,s=now()
  if(round===0){
   if(k===s[2])return good()
   show(k);line();return wrong('Now the crowd sees '+label(k),'Listen to the host and tap a different picture.')
  }
  clearTimeout(pop);pop=0;ready=k
  if(k==='slides'&&s[2]==='slides'&&round===1){pop=setTimeout(()=>{pop=0;line();say('It’s gone','The slide is clean now. Press Cut.')},3200);line();return say('Wait! A pop-up','Only you can see it. Give it a moment to close.')}
  line();say(SRC[k][0]+' is ready','Check it, then press Cut.')
 })
 cut.onclick=()=>{
  if(busy||!ready)return
  const s=now()
  if(round===2)return s[4]==='cut'?good():wrong('That would feel sudden','Nothing went out yet. Try the softer one.')
  if(pop)return wrong('Not yet','I stopped you. The whole crowd would’ve seen that pop-up.')
  if(ready===s[2])return good()
  const k=ready;ready=null;show(k);line();wrong('Now the crowd sees '+label(k),'Get the right picture ready, then cut to it.')
 }
 fade.onclick=()=>{if(busy)return;now()[4]==='fade'?good(true):wrong('Too slow for this','Nothing went out yet. The speaker is already talking, so be quick.')}
 next.onclick=()=>{open(round===2?0:round+1);(round===2?fade:keys[0]).focus({preventScroll:true})}
 open(0)
}
