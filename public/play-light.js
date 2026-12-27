// Light the Host: turn on one light at a time and see what it does. Used by the learning paths.
import {game,steps,shuffle} from './play-kit.js'
const KINDS=[['front','Front light'],['back','Back light'],['side','Side light'],['house','House lights']]
// What each light shows when it isn't the one he needs.
const NO={front:'That one is for the face, and we can see it now.',back:'It makes a bright edge, but his face is still dark.',side:'That lights one side of him.',house:'Those light the audience, not the stage.'}
const ROUNDS=[
 ['front','Nobody can see his face','Try a light and see what it does.'],
 ['height','It’s right in his eyes, and look at that shadow','The front light is too low. Raise it.','The shadow falls behind him now, not on the curtain.'],
 ['back','He blends into the curtain','What would make him stand out?','That bright edge pulls him forward.'],
 ['side','Clear, but a little flat','One more light gives him some shape.','A touch from the side adds shape.']]
const LOW=40,HIGH=50
const bear=c=>'<img class="b '+c+'" src="/cast-stage.svg" width="400" height="420" alt="">'
export function mount(host){
 const ui=game(host,{title:'Light the Host',intro:'The show starts soon, and the stage is dark. Turn on the light he needs.',
  style:`.scene{position:relative;aspect-ratio:1.9;overflow:hidden;background:linear-gradient(#0000 79%,#0f1b36 79%,#4a5a7566),repeating-linear-gradient(90deg,#0843b333 0 3%,#0f1b36 5%,#0843b326 8%),#0f1b36}.scene::before{content:"";position:absolute;inset:0;background:#dae5f3;opacity:0;transition:opacity .4s}.house .scene::before{opacity:.13}
.b{position:absolute;left:50%;bottom:7%;width:33%;height:auto;translate:-50% 0;transition:opacity .4s,transform .25s}.dim{filter:brightness(.17)}.lit,.edge,.half,.cast{opacity:0}.lit{filter:brightness(1.04)}.front .lit{opacity:1}
.half{-webkit-mask:linear-gradient(90deg,#000 34%,#0000 52%);mask:linear-gradient(90deg,#000 34%,#0000 52%);filter:brightness(1.4)}.side .half{opacity:1}
.edge{filter:brightness(0) invert(1) blur(2px);transform:scale(1.035);transform-origin:50% 60%;-webkit-mask:linear-gradient(#000 80%,#0000 92%);mask:linear-gradient(#000 80%,#0000 92%)}.back .edge{opacity:.95}
.cast{filter:brightness(0) blur(3px)}.front .cast{opacity:var(--cast,0)}
.brow{position:absolute;left:50%;bottom:42.5%;width:17%;height:11%;translate:-50% 0;border-radius:50%;background:#0f1b36;filter:blur(7px);opacity:0}.front .brow{opacity:var(--brow,0)}
.beams{position:absolute;inset:0;width:100%;height:100%}.beams path{opacity:0;transition:opacity .4s}.beams path{filter:blur(5px)}.front .f{opacity:.5}.side .s,.back .k{opacity:.55}.pool{position:absolute;left:50%;bottom:4%;width:44%;height:11%;translate:-50% 0;border-radius:50%;background:#ffd27a;filter:blur(9px);opacity:0;transition:opacity .4s}.front .pool{opacity:.42}
.view{position:absolute;right:2.5%;top:5%;width:27%;border-radius:12px;background:var(--white)}.view svg{display:block;width:100%;height:auto}
.kinds{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}.kinds button{min-height:64px;padding:10px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:15px;color:var(--ink);font-size:17px}.kinds button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}.kinds button.on{background:var(--signal);border-color:var(--deep);color:var(--white)}
.set{margin-top:14px;min-height:64px}@media(max-width:600px){.kinds{grid-template-columns:1fr 1fr}}`,
  html:'<div class="steps"></div><div class="board"><div class="scene" role="img"><svg class="beams" viewBox="0 0 950 500" aria-hidden="true"><defs>'+[['f','#ffd27a',0,0,0,1],['k','#ffffff',0,0,0,1],['s','#7ccaff',0,0,1,0]].map(([k,c,a,b,x,y])=>'<linearGradient id="'+k+'" x1="'+a+'" y1="'+b+'" x2="'+x+'" y2="'+y+'"><stop stop-color="'+c+'" stop-opacity=".8"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></linearGradient>').join('')+'</defs><path class="k" d="M450 -10H500L640 460H310Z" fill="url(#k)"/><path class="f" d="M60 -10H120L620 460H330Z" fill="url(#f)"/><path class="f" d="M890 -10H830L330 460H620Z" fill="url(#f)"/><path class="s" d="M-10 190V260L560 440V130Z" fill="url(#s)"/></svg><div class="pool"></div>'+bear('cast')+bear('edge')+bear('dim')+bear('lit')+bear('half')+'<div class="brow"></div><div class="view" hidden><svg viewBox="60 0 230 200" aria-hidden="true"></svg></div></div></div><div class="kinds">'+shuffle(KINDS).map(([k,n])=>'<button type="button" data-k="'+k+'">'+n+'</button>').join('')+'</div><div class="set" hidden><label>Height of the front light<input type="range" min="10" max="80" step="5"></label></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,board=$('.board'),range=$('input');let at=0
 const lights=()=>['front','height','back','side'].slice(0,at).filter(k=>k!=='height')
 // The front light's height: low throws a tall shadow behind him, and high puts his eyes in the dark.
 const aim=()=>{
  const a=+range.value,r=a*Math.PI/180,x=205-95*Math.cos(r),y=128-95*Math.sin(r),low=Math.max(0,(LOW-a)/30),high=Math.max(0,(a-HIGH)/30)
  board.style.setProperty('--cast',Math.min(.75,low*1.1));board.style.setProperty('--brow',Math.min(.85,.35+high)*(high>0))
  $('.cast').style.transform='translate('+(-15-low*7)+'%,'+(-3-low*9)+'%) scale('+(1.05+low*.22)+')'
  // Seen from the side: the lamp, the host, and the curtain behind him
  const drop=Math.min(200,128+70*Math.tan(r))
  $('.view svg').innerHTML='<rect x="266" y="16" width="12" height="172" fill="#0843b3"/><path d="M74 188H280" stroke="#7488a6" stroke-width="4"/><path d="M'+x.toFixed(0)+' '+y.toFixed(0)+'L'+(drop<188?'266 '+drop.toFixed(0):(205+60/Math.tan(r)).toFixed(0)+' 188')+'" stroke="#ffbe50" stroke-width="5" stroke-dasharray="9 7"/><image href="/cast-bear.svg" x="160" y="98" width="90" height="94"/><g transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+') rotate('+a+')"><rect x="-24" y="-13" width="32" height="26" rx="6" fill="#0f1b36"/><rect x="6" y="-11" width="7" height="22" rx="2" fill="#ffbe50"/></g>'
  range.setAttribute('aria-valuetext',a<LOW?'Too low':a>HIGH?'Too high':'About halfway up')
 }
 const paint=trial=>{
  const on=[...lights(),...(trial?[trial]:[])];board.className='board night '+on.join(' ')
  $('.scene').setAttribute('aria-label','The bear on stage. '+(on.length?'Lights on: '+on.map(k=>KINDS.find(x=>x[0]===k)[1].toLowerCase()).join(', ')+'.':'All the lights are off.'))
  $('.view').hidden=$('.set').hidden=at!==1;$('.kinds').hidden=at===1
  $$('.kinds button').forEach(b=>{b.disabled=lights().includes(b.dataset.k);b.classList.toggle('on',b.disabled)});steps($('.steps'),Array(at).fill('ok'),4);aim()
 }
 const go=()=>{
  const why=ROUNDS[at][3]||'';at++;$$('.kinds button').forEach(b=>b.classList.remove('nope'));paint()
  if(at<4){say(ROUNDS[at][1],at===1?ROUNDS[1][2]:why+' '+ROUNDS[at][2]);return at===1&&range.focus({preventScroll:true})}
  $$('.kinds button').forEach(b=>{if(b.dataset.k==='house')b.disabled=true});say('He’s ready',why);$('.next').hidden=false;ui.win('Now that’s a host.','Front for the face, back to stand out, side for shape.')
 }
 const begin=()=>{at=0;range.value=15;$('.next').hidden=true;ui.unwin();$$('.kinds button').forEach(b=>b.classList.remove('nope'));paint();say(ROUNDS[0][1],ROUNDS[0][2])}
 $$('.kinds button').forEach(b=>b.onclick=()=>{
  const k=b.dataset.k;if(k===ROUNDS[at][0])return go()
  $$('.kinds button').forEach(x=>x.classList.toggle('nope',x===b));paint(k);say(ROUNDS[at][1],NO[k]+' Try another.',true)
 })
 range.oninput=aim
 range.onchange=()=>{const a=+range.value;if(a>=LOW&&a<=HIGH)return go();say(a<LOW?'Still in his eyes':'Now his eyes are in shadow',a<LOW?'Keep raising it.':'That’s too high. Bring it down a little.',true)}
 $('.next').onclick=()=>{begin();$('.kinds button').focus({preventScroll:true})}
 begin()
}
