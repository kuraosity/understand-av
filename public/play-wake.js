// Wake Up the Screen: five dark screens. Look at the picture, then pick the part that needs attention.
import {game,steps,shuffle} from './play-kit.js'
const PARTS=['Laptop','Adapter','Cable','TV']
// [name, part to fix, what the room sees, what fixed it]
const FAULTS=[
 ['input',3,'The TV says No Signal on HDMI 2.','The TV was waiting on HDMI 2, and the cable is in HDMI 1. You matched them.'],
 ['loose',1,'Everything looks connected. Almost.','The adapter had slipped out. HDMI and USB-C are held in by friction, so push them in all the way.'],
 ['share',0,'The TV is on the right input, and every plug is in.','The laptop was set to its own screen only. On Windows, press the Windows key and P, then choose Duplicate.'],
 ['floor',2,'The laptop is ready. The TV is waiting.','The cable had fallen out and was on the floor. Check both ends, not just the one near you.'],
 ['off',3,'There’s no message on the TV at all.','The TV was off. No message and no light means you check the power first.']]
const FINE=['The laptop is awake and sharing its screen.','The adapter is pushed in all the way.','Both ends of the cable are plugged in.','The TV is on, and it’s listening to HDMI 1. That’s where the cable goes.']
const HINT={input:'Compare the name on the TV with the label by the socket.',loose:'Look closely at the plugs near the laptop.',share:'Read what the laptop’s own screen says.',floor:'Follow the cable all the way to the TV.',off:'Is there a light on the TV?'}
const K='#0f1b36',S='#0b5ae8',D='#0843b3',B='#7ccaff',M='#3f9dff',P='#c2e0ff',W='#ffffff',G='#7488a6',L='#dae5f3'
const t=(x,y,s,c,v)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-weight="680" letter-spacing="-.02em">${v}</text>`
const r=(x,y,w,h,c,q=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"/>`
const scene=(k,done)=>{
 const bad=x=>k===x&&!done,off=bad('off'),gap=bad('loose')?20:0,floor=bad('floor')
 const from='M'+(298+gap)+' 260',cable=floor?from+'C336 262 326 324 374 322':from+'C350 262 350 336 398 332S440 300 440 262'
 return r(0,0,720,360,'#f1f7ff')+r(0,286,720,74,P)
 // TV, its light, and its two sockets
 +`<g data-part="3">${r(362,28,330,212,K,12)}${r(374,40,306,176,off?K:S,4)}${done?`<svg x="374" y="40" width="306" height="176" viewBox="0 0 306 176"><circle cx="153" cy="100" r="86" fill="${B}"/><image class="hop" href="/cast-bear.svg" x="68" y="8" width="176" height="184"/></svg>`:off?'':t(527,126,38,W,'No Signal')+t(527,164,24,B,k==='input'?'HDMI 2':'HDMI 1')}
 <circle cx="676" cy="228" r="5" fill="${off?'#4a5a75':'#3cd296'}"/>${r(400,240,130,26,G,5)}${r(424,246,32,14,K,3)}${r(480,246,32,14,K,3)}${r(600,240,20,44,K)}${r(560,280,100,8,K,4)}</g>`
 +`<g data-part="0">${r(40,118,176,122,K,10)}${r(50,128,156,100,bad('share')?W:S,3)}${bad('share')?t(128,166,16,K,'Show on:')+r(62,176,132,30,S,15)+t(128,196,15,W,'PC screen only'):t(128,184,22,W,done?'Hello!':'My slides')}<path d="M24 240H232L246 262H10Z" fill="${G}"/>${r(10,262,236,8,'#4a5a75',4)}</g>`
 +`<g data-part="2"><path d="${cable}" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/>${floor?`<g transform="translate(372 322) rotate(-6)">${r(0,-13,34,26,K,5)}${r(34,-9,18,18,'#ffbe50')}</g>`:r(428,240,24,30,K,5)}</g>`
 +`<g data-part="1" transform="translate(${gap})">${r(230,254,22,11,L,2)}${r(248,246,54,28,S,7)}${t(275,265,13,W,'HDMI')}</g>`
 +t(412,259,14,K,'1')+t(468,259,14,K,'2')
}
export function mount(host){
 const ui=game(host,{title:'Wake Up the Screen',intro:'Five rooms, five dark screens. Look at the picture and pick the part that needs attention.',
  style:`.board svg{display:block;width:100%;height:auto;font-family:Inter,Arial,sans-serif}[data-part]{cursor:pointer}.over [data-part]{cursor:default}@media(hover:hover){.board:not(.over) [data-part]:hover{filter:brightness(1.12)}}
.parts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:14px}.parts button{min-height:58px;padding:10px;border:2px solid #c2e0ff;border-bottom-width:5px;border-radius:14px;color:var(--ink);font-size:17px}.parts button:active:enabled{scale:1;translate:0 3px;border-bottom-width:2px;margin-bottom:3px}.parts button.yes{background:var(--signal);border-color:var(--deep);color:var(--white)}.parts button.nope{background:var(--blush);border-color:#b4401f;color:#b4401f}
.hop{animation:hop .5s cubic-bezier(.2,1.6,.4,1) both}@keyframes hop{from{transform:translateY(90px)}}@media(max-width:560px){.parts{grid-template-columns:1fr 1fr}}`,
  html:'<div class="steps"></div><div class="board"></div><div class="parts" role="group" aria-label="Parts to check">'+PARTS.map(p=>'<button type="button">'+p+'</button>').join('')+'</div><button type="button" class="main next" hidden>Next screen</button>'})
 const {$,$$,say}=ui,keys=$$('.parts button'),board=$('.board')
 let deck,at,marks,tries
 const draw=done=>{
  const f=deck[at],see={input:'The TV says No Signal, HDMI 2. The cable is in HDMI 1.',loose:'There’s a gap between the laptop and the adapter.',share:'The laptop shows a menu set to PC screen only.',floor:'The end of the cable is on the floor by the TV.',off:'The TV is black, and its light is off.'}[f[0]]
  board.innerHTML='<svg viewBox="0 0 720 360" role="img" aria-label="'+(done?'The bear is on the TV. The picture works.':see)+'">'+scene(f[0],done)+'</svg>';board.classList.toggle('over',done)
 }
 const deal=()=>{tries=0;$('.next').hidden=true;ui.unwin();keys.forEach(b=>{b.disabled=false;b.className=''});draw(false);steps($('.steps'),marks,5);say(deck[at][2],'What would you check?')}
 const check=i=>{
  const [k,part,,why]=deck[at]
  if(keys[i].disabled||!$('.next').hidden)return
  if(i!==part){tries++;keys[i].disabled=true;keys[i].className='nope';say(PARTS[i]+' is fine',FINE[i]+' '+HINT[k],true);keys.find(b=>!b.disabled).focus({preventScroll:true});return}
  marks.push(tries?'miss':'ok');keys.forEach(b=>b.disabled=true);keys[i].className='yes';draw(true);steps($('.steps'),marks,5)
  say(tries?'There it is':'Picture’s up!',why)
  const n=marks.filter(m=>m==='ok').length,over=marks.length===5
  $('.next').textContent=over?'Play again':'Next screen';$('.next').hidden=false
  if(over){if(n>=4)ui.win('Screens on.',n+' of 5 on the first look.');else say(n+' of 5 on the first look',why+' Get 4 to finish this one.')}
  $('.next').focus({preventScroll:true})
 }
 keys.forEach((b,i)=>b.onclick=()=>check(i))
 board.onclick=e=>{const g=e.target.closest('[data-part]');if(g)check(+g.dataset.part)}
 const begin=()=>{deck=shuffle(FAULTS);at=0;marks=[];deal()}
 $('.next').onclick=()=>{if(marks.length===5)begin();else{at++;deal()}keys[0].focus({preventScroll:true})}
 begin()
}
