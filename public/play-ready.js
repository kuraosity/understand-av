// Get the Bear Stage-Ready: find five things to fix before he walks on.
import {game,steps} from './play-kit.js'
// x, y and size are percentages of the picture. A thing that's already fine has no "fix".
const THINGS=[
 {id:'badge',name:'Name badge',at:[37.6,53.6,13.2,17.2],fix:'Badge off','why':'It would knock against the microphone, and it shines in photos.'},
 {id:'mic',name:'Clip-on microphone',at:[46.0,70.8,10.6,15.8],fix:'Microphone moved up','why':'It was down by his belt. It belongs on his chest, about a hand’s width below the chin.'},
 {id:'phone',name:'Phone in his pocket',at:[54.5,74.7,11.9,17.2],fix:'Phone away','why':'It could buzz or ring in the middle of a sentence.'},
 {id:'cable',name:'Dangling cable',at:[60.0,51.0,11.9,22.4],fix:'Cable tucked in','why':'A loose microphone cable swings, rubs, and catches on things.'},
 {id:'spot',name:'Where he’s standing',at:[40,93,20,7],fix:'Into the light','why':'If he can feel the light on his face, people can see him.'},
 {id:'clicker',name:'Clicker',at:[77.4,52,8,16],ok:'The clicker is ready. He tried it on the big screen earlier.'},
 {id:'water',name:'Glass of water',at:[86,52,9,17],ok:'Water is a good idea. It’s on the table, away from the electronics.'},
 {id:'notes',name:'Screen on the floor',at:[7,78,20,18],ok:'That’s his confidence monitor. It shows his notes, and only he can see it.'}]
const NEED=THINGS.filter(t=>t.fix).length
export function mount(host){
 const ui=game(host,{title:'Get the Bear Stage-Ready',intro:'He goes on in one minute, and five things aren’t right. Tap each one to fix it.',
  style:`.board{background:#0843b3}.board svg{display:block;width:100%;height:auto}.hot{position:absolute;min-height:44px;min-width:44px;padding:0;border:0;border-radius:14px;background:none}.hot:enabled:hover,.hot:active:enabled{background:#ffffff33;scale:1}.hot:focus-visible{outline:3px solid #ffd27a;outline-offset:0}.hot:disabled{background:none}
[data-t]{transition:opacity .35s,transform .5s cubic-bezier(.2,.9,.3,1)}.gone{opacity:0}.up{transform:translate(0,-92px)}.beam{opacity:0;transition:opacity .5s}.lit .beam{opacity:.55}
.list{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0;padding:0;list-style:none}.list li{padding:6px 14px;border-radius:100px;background:var(--mist);color:var(--slate);font-size:15px;font-weight:600}.list .ok{background:var(--signal);color:var(--white)}@media(prefers-reduced-motion:reduce){[data-t],.beam{transition:none}}`,
  html:'<div class="steps"></div><div class="board"><svg viewBox="0 0 1000 560" role="img" aria-label="The bear stands on a dark stage with a small microphone clipped to his shirt. Beside him are a table with water and a clicker, and a screen on the floor."><rect width="1000" height="560" fill="#0843b3"/><circle cx="500" cy="250" r="230" fill="#0b5ae8"/><rect y="462" width="1000" height="98" fill="#0f1b36"/><path class="beam" d="M452 0H548L700 510H300Z" fill="#ffd27a"/><ellipse class="beam" cx="500" cy="512" rx="200" ry="26" fill="#ffd27a"/>'
  +'<g><path d="M764 392H956" stroke="#c2e0ff" stroke-width="16" stroke-linecap="round"/><path d="M860 392V500M816 504H904" stroke="#7488a6" stroke-width="12" stroke-linecap="round"/><path d="M880 306H932L925 384H887Z" fill="#f1f7ff"/><path d="M883 336H929L925 384H887Z" fill="#7ccaff"/><rect x="796" y="300" width="36" height="84" rx="14" fill="#0f1b36" stroke="#c2e0ff" stroke-width="4"/><circle cx="814" cy="326" r="9" fill="#7ccaff"/><circle cx="814" cy="352" r="6" fill="#4a5a75"/></g>'
  +'<g><path d="M78 536L106 440H262L288 536Z" fill="#4a5a75"/><path d="M98 524L122 454H248L268 524Z" fill="#f1f7ff"/><path d="M136 476H226M130 500H200" stroke="#0b5ae8" stroke-width="8" stroke-linecap="round"/></g>'
  +'<g transform="translate(500 540) scale(1.32) translate(-500 -540)"><image href="/cast-stage.svg" x="300" y="120" width="400" height="420"/>'
  +'<g data-t="cable"><path d="M574 366C622 372 584 420 622 432S596 470 628 452" fill="none" stroke="#0f1b36" stroke-width="12" stroke-linecap="round"/><path d="M574 366C622 372 584 420 622 432S596 470 628 452" fill="none" stroke="#c2e0ff" stroke-width="6" stroke-linecap="round"/></g>'
  +'<g data-t="phone"><rect x="542" y="448" width="42" height="62" rx="8" fill="#0f1b36"/><rect x="547" y="455" width="32" height="44" rx="3" fill="#7ccaff"/><path d="M530 446l-12-10M563 438v-14M596 446l12-10" stroke="#ffd27a" stroke-width="6" stroke-linecap="round"/><rect x="532" y="484" width="62" height="30" rx="8" fill="#0843b3"/></g>'
  +'<g data-t="mic"><rect x="490" y="462" width="20" height="30" rx="5" fill="#7488a6"/><circle cx="500" cy="454" r="15" fill="#0f1b36"/><circle cx="495" cy="449" r="4.500" fill="#7488a6"/></g>'
  +'<g data-t="badge"><path d="M424 352L446 372L468 352" fill="none" stroke="#ff5a50" stroke-width="7"/><rect x="414" y="370" width="64" height="48" rx="7" fill="#ffffff"/><rect x="414" y="370" width="64" height="15" rx="7" fill="#ff5a50"/><path d="M426 398h40M426 408h26" stroke="#7488a6" stroke-width="5" stroke-linecap="round"/></g></g></svg>'.replace('4.500','4.5')+THINGS.map(t=>'<button type="button" class="hot" data-id="'+t.id+'" aria-label="'+t.name+'" style="left:'+t.at[0]+'%;top:'+t.at[1]+'%;width:'+t.at[2]+'%;height:'+t.at[3]+'%"></button>').join('')+'</div><ul class="list" aria-label="Fixed so far"></ul><button type="button" class="main next" hidden>Play again</button>'})
 const {$,$$,say}=ui,next=$('.next')
 let done=[]
 const paint=()=>{
  $('.list').innerHTML=Array.from({length:NEED},(_,i)=>'<li class="'+(done[i]?'ok':'')+'">'+(done[i]?.fix||'?')+'</li>').join('')
  steps($('.steps'),done.map(()=>'ok'),NEED)
 }
 const begin=()=>{done=[];$$('[data-t]').forEach(g=>g.classList.remove('gone','up'));$('.board').classList.remove('lit');$$('.hot').forEach(b=>b.disabled=false);next.hidden=true;ui.unwin();paint();say('What would you fix first?','Look at him from the back row, and through the camera.')}
 $$('.hot').forEach(b=>b.onclick=()=>{
  const t=THINGS.find(x=>x.id===b.dataset.id)
  if(!t.fix)return say('That’s fine',t.ok)
  done.push(t);b.disabled=true
  if(t.id==='spot')$('.board').classList.add('lit');else $('[data-t='+t.id+']').classList.add(t.id==='mic'?'up':'gone')
  paint()
  if(done.length<NEED){say(t.fix,t.why);$$('.hot').find(x=>!x.disabled).focus({preventScroll:true});return}
  $$('.hot').forEach(x=>x.disabled=true);say(t.fix,t.why+' That’s all five.');ui.win('He’s ready to go on.','You’d make a great stage manager.');next.hidden=false;next.focus({preventScroll:true})
 })
 next.onclick=()=>{begin();$('.hot').focus({preventScroll:true})}
 begin()
}
