// Pattern on the Wall: choose the light, turn the gobo the right way, focus it, ask first, then add haze.
import {game,steps} from './play-kit.js'
const S='#0b5ae8',D='#0843b3',B='#7ccaff',W='#ffffff',F='#f1f7ff',P='#c2e0ff',K='#0f1b36',Y='#ffd27a',T='#4a5a75',E='#7488a6',C='#ff5a50'
const rect=(x,y,w,h,f,r=0,k='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" '+k+'/>'
const LAMPS=[
 ['Wash light',rect(18,30,84,46,K,8)+[30,50,70,90].map(x=>'<circle cx="'+x+'" cy="53" r="8" fill="'+B+'"/>').join('')+'<path d="M34 30V14H86V30" fill="none" stroke="'+E+'" stroke-width="6"/>','It spreads color over a whole wall. It has nowhere to put a gobo.'],
 ['PAR can','<path d="M24 34H68L100 22V86L68 74H24Z" fill="'+K+'"/><ellipse cx="100" cy="54" rx="7" ry="32" fill="'+Y+'"/><path d="M46 34V14H62V34" fill="none" stroke="'+E+'" stroke-width="6"/>','It makes a soft pool of light. Without a lens, a pattern turns to mush.'],
 ['Ellipsoidal','<path d="M8 38Q8 26 24 26H52V82H24Q8 82 8 70Z" fill="'+K+'"/>'+rect(52,18,8,72,Y,2)+rect(60,32,50,44,K,4)+rect(104,28,8,52,B,3)+'<path d="M40 26V10H70V32" fill="none" stroke="'+E+'" stroke-width="6"/>','']]
const FOCUS=62
export function mount(host){
 const ui=game(host,{title:'Put a Pattern on the Wall',intro:'The party needs a “Hello” on the wall and some beams in the air. Get both working.',
  style:`.say{margin:0 0 14px}.board svg{display:block;width:100%;height:auto}.sign{transform-box:fill-box;transform-origin:center;transition:transform .6s cubic-bezier(.3,.9,.3,1),filter .15s,opacity .4s}.mist,.beams{transition:opacity .25s}@media(prefers-reduced-motion:reduce){.sign,.mist,.beams{transition:none}}
.lamps{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.lamps button{display:grid;justify-items:center;gap:8px;min-height:130px;padding:12px;border-width:2px;border-bottom-width:5px;border-radius:16px;color:var(--ink);font-size:17px}.lamps svg{width:100%;max-width:130px;height:auto}.nope{background:var(--blush)!important;border-color:#b4401f!important}
.tray{min-height:76px;margin-top:14px}.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.two button{min-height:62px;border-width:2px;border-bottom-width:5px;border-radius:16px;font-size:17px}.ends{display:flex;justify-content:space-between;font-size:15px;color:var(--slate)}@media(max-width:600px){.lamps{gap:8px}.lamps button{min-height:112px;padding:8px;font-size:15px}.two button{padding:8px;font-size:16px}}`,
  html:'<div class="steps"></div><div class="board night"><svg viewBox="0 0 1000 480" role="img"><defs><linearGradient id="air" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity=".1"/></linearGradient></defs>'
   +rect(0,0,1000,480,K)+rect(430,30,540,370,D)+rect(430,30,540,370,S,0,'opacity=".25"')+rect(0,400,1000,80,T)
   +'<g class="beams" opacity="0"><path d="M212 236L700 66V364L212 262Z" fill="url(#air)"/><path d="M284 0L236 400H364L316 0ZM564 0L516 400H644L596 0ZM854 0L806 400H934L886 0Z" fill="#7ccaff" opacity=".5"/></g>'
   +'<g class="lit" hidden><circle cx="700" cy="215" r="152" fill="#ffd27a" opacity=".16"/><g class="sign"><circle cx="700" cy="215" r="146" fill="none" stroke="#ffd27a" stroke-width="12" stroke-dasharray="70 14"/><text x="700" y="242" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="92" font-weight="800" letter-spacing="-3" fill="#ffd27a">Hello</text><path d="M655 286H745" stroke="#ffd27a" stroke-width="10" stroke-linecap="round"/><path transform="translate(700 122) scale(.62) translate(-662 -146)" d="M650 140l12 -24 12 24 24 6 -20 16 4 26 -20 -14 -20 14 4 -26 -20 -16z" stroke="#ffd27a" stroke-width="10" stroke-linecap="round" fill="#ffd27a"/></g></g>'
   +'<g class="lamp">'+rect(150,280,12,120,E)+'<path d="M96 400H216" stroke="'+E+'" stroke-width="12" stroke-linecap="round"/><path d="M68 222Q68 204 90 204H138V294H90Q68 294 68 276Z" fill="'+T+'"/>'+rect(138,192,12,114,Y,3)+rect(150,216,62,66,T,6)+rect(204,208,12,82,B,4)+'</g>'
   +rect(0,0,1000,480,W,0,'class="mist" opacity="0"')+'</svg></div><div class="tray"></div><button type="button" class="main next" hidden>Play again</button>'})
 const {$,say}=ui;$('.board').before($('.say'));const tray=$('.tray'),svg=$('.board svg'),sign=$('.sign');let at=0,flip,turn
 const mark=()=>steps($('.steps'),Array(at).fill('ok'),5)
 const pose=()=>{sign.style.transform='scale('+(turn?-1:1)+','+(flip?-1:1)+')'}
 const soft=n=>{sign.style.filter=n>.3?'blur('+n+'px)':'none'}
 const show=on=>{$('.lit').toggleAttribute('hidden',!on);$('.lit').style.display=on?'':'none'}
 const buttons=(cls,list)=>{const d=document.createElement('div');d.className=cls;d.append(...list.map(([html,go])=>{const b=document.createElement('button');b.type='button';b.innerHTML=html;b.onclick=()=>go(b);return b}));tray.replaceChildren(d);return d}
 const slider=(name,a,b,start,move,done)=>{tray.innerHTML='<label>'+name+'<input type="range" min="0" max="100" value="'+start+'"></label><div class="ends" aria-hidden="true"><span>'+a+'</span><span>'+b+'</span></div>';const r=tray.querySelector('input');r.oninput=()=>move(+r.value);r.onchange=()=>done(+r.value);move(start);return r}
 const go=()=>{at++;mark();[choose,load,focus,ask,haze][at]?.()}
 const choose=()=>{show(false);soft(0);$('.lamp').style.opacity=.25;svg.setAttribute('aria-label','A dark room with an empty wall');say('Which light can hold a gobo?','Look for a slot in the middle and a lens on the front.')
  buttons('lamps',LAMPS.map(([n,d,why])=>['<svg viewBox="0 0 120 100" aria-hidden="true">'+d+'</svg>'+n,b=>{if(why){b.classList.add('nope');return say('Not that one',why,true)}go();tray.querySelector('button').focus({preventScroll:true})}]))}
 const load=()=>{flip=turn=true;pose();soft(3);show(true);$('.lamp').style.opacity=1;svg.setAttribute('aria-label','The word Hello on the wall, upside down and backward');say('It’s upside down and backward','It went in the way you’d read it, and the lens flipped it. Two moves fix it.')
  const check=()=>{pose();if(!flip&&!turn){go();tray.querySelector('input').focus({preventScroll:true});return}say(flip?'Still upside down':turn?'Still backward':'','One more turn.')}
  buttons('two',[['Flip it top to bottom',()=>{flip=!flip;check()}],['Turn it around',()=>{turn=!turn;check()}]])}
 const focus=()=>{svg.setAttribute('aria-label','The word Hello on the wall, the right way up but blurry');say('That’s the right way up','Now slide the lens until the edges are sharp.')
  slider('Focus','Lens in','Lens out',12,v=>soft(Math.abs(v-FOCUS)*.22),v=>{if(Math.abs(v-FOCUS)<7){soft(0);go();tray.querySelector('button').focus({preventScroll:true})}else say(Math.abs(v-FOCUS)<20?'Almost':'Still soft',v<FOCUS?'Slide it out a little more.':'Too far. Bring it back.')})}
 const ask=()=>{svg.setAttribute('aria-label','The word Hello on the wall, sharp and easy to read');say('Sharp. Now for the beams','A haze machine is ready. What do you do first?')
  buttons('two',[['Turn it on',b=>{b.classList.add('nope');say('Wait','Haze can set off a smoke alarm, and everyone would have to leave.',true)}],['Ask the venue about the smoke alarm',()=>{go();tray.querySelector('input').focus({preventScroll:true})}]])}
 const haze=()=>{say('The venue said yes','They’ll watch the alarm. Add haze until you see beams and can still read the wall.')
  slider('Haze','None','A lot',0,v=>{$('.beams').setAttribute('opacity',Math.min(1,v/45));$('.mist').setAttribute('opacity',v>55?Math.min(.9,(v-55)/42):0)},v=>{
   if(v<30)return say('Not yet','You can hardly see the beams.');if(v>60)return say('Too much','Nobody can read the wall. Let it clear.',true)
   at++;mark();tray.querySelector('input').disabled=true;svg.setAttribute('aria-label','The word Hello on the wall, with beams of light showing in thin haze');say('There they are','Thin, even, and you can still read the wall.');$('.next').hidden=false;$('.next').focus({preventScroll:true});ui.win('The room looks finished.','The right light, the right way up, and nobody met the fire department.')})}
 const begin=()=>{at=0;mark();$('.next').hidden=true;ui.unwin();$('.beams').setAttribute('opacity',0);$('.mist').setAttribute('opacity',0);choose()}
 $('.next').onclick=()=>{begin();tray.querySelector('button').focus({preventScroll:true})}
 begin()
}
